import {createHmac,randomBytes,randomUUID,createHash,timingSafeEqual,pbkdf2} from 'node:crypto';
import {promisify} from 'node:util';
const derive=promisify(pbkdf2);
const digest=s=>createHash('sha256').update(s).digest('hex');
const equal=(a,b)=>typeof a==='string'&&typeof b==='string'&&timingSafeEqual(Buffer.from(digest(a)),Buffer.from(digest(b)));
const fail=(status,message)=>{throw Object.assign(new Error(message),{status})};
const requireOk=(ok,msg='입력값을 확인하세요.')=>{if(!ok)fail(400,msg)};
const schema=[
'create table if not exists et_meta (id int primary key, imported timestamptz default now())',
'create table if not exists et_apps (code text primary key, label text not null)',
'alter table et_apps add column if not exists login_visible boolean',
"insert into et_apps(code,label) values ('paloalto','Palo Alto'),('cloudflare','Cloudflare'),('calendar','Calendar') on conflict(code) do nothing",
`create table if not exists et_users (id text primary key,name text unique not null,salt text not null,iterations int not null,hash text not null,
 admin boolean not null,ma_admin boolean not null,enabled boolean not null,apps text[] not null,revision int default 1 not null)`,
'create table if not exists et_team_links (team text not null,local_id text not null,uid text references et_users(id) on delete cascade,primary key(team,local_id),unique(team,uid))',
'create table if not exists et_sessions (sid text primary key,uid text references et_users(id) on delete cascade,app text not null,expires timestamptz not null)',
'alter table et_sessions add column if not exists parent text references et_sessions(sid) on delete cascade',
'create index if not exists et_sessions_parent on et_sessions(parent)',
'create table if not exists et_flows (flow text primary key,app text not null,origin text not null,path text not null,proof text not null,expires timestamptz not null,code text,parent text references et_sessions(sid) on delete cascade)',
'alter table et_flows add column if not exists requested boolean not null default false',
'alter table et_users add column if not exists ma_sensitive boolean not null default false',
'alter table et_users add column if not exists requested_app text',
'alter table et_users add column if not exists password_source text',
'create index if not exists et_flows_expiry on et_flows(expires)',
'create index if not exists et_sessions_uid on et_sessions(uid)',
'create table if not exists et_log (uid text, username text, app text, event text, actor text, at timestamptz default now())',
'create index if not exists et_log_uid on et_log(uid,at)',
'create table if not exists et_limit (uid text primary key, attempts int, until_at timestamptz)'
];
// Keep installation defaults until an administrator explicitly changes a service.
const visibleSql="coalesce(login_visible,code in ('ma','case','elk','jandi','paloalto','cloudflare'))";
const directorySql="select code,label,"+visibleSql+" as login_visible from et_apps order by code";
const loginPagesSql=`select code,case code when 'ma' then '유지보수 자산내역' when 'case' then 'Case 관리' when 'elk' then 'ELK 자동 설치' else label end as label
 from et_apps where ${visibleSql} order by case code when 'ma' then 1 when 'case' then 2 when 'elk' then 3 when 'jandi' then 4 when 'paloalto' then 5 when 'cloudflare' then 6 when 'calendar' then 7 else 8 end,code`;
async function fresh(password){
 requireOk(typeof password==='string'&&password.trim().length>=12&&password.length<=256,'새 비밀번호는 12~256자로 입력하세요.');
 const salt=randomBytes(16);
 return [salt.toString('base64'),600000,(await derive(password,salt,600000,32,'sha256')).toString('base64')];
}
function allowed(u,app){return u?.enabled&&(app==='admin'?u.admin:app==='profile'||u.apps.includes(app))}
const profile=u=>({ok:true,id:u.id,name:u.name,isAdmin:u.ma_admin});
export function createService(pool,env){
 let ready;
 return async function run(b,context={}){
 const db=await pool.connect();
 const query=async(sql,...params)=>(await db.query(sql,params)).rows;
 const one=async(...args)=>(await query(...args))[0];
 const log=(u,event,actor=null)=>query('insert into et_log(uid,username,app,event,actor) values($1,$2,$3,$4,$5)',u.id,u.name,app,event,actor);
 const {action,id,password}=b;
 let app=context.browser?(b.app==='profile'?'profile':'admin'):b.app;
 async function tx(fn){
   await query('begin');
   try{const value=await fn();await query('commit');return value}
   catch(e){await query('rollback');throw e}
 }
 try{
 if(!context.browser){
   if(!/^[a-z][a-z0-9_]{1,30}$/.test(app)||['admin','profile','sso'].includes(app))fail(401);
   const key=env['CLIENT_'+app.toUpperCase()];
   if(!key||key.length<32||!equal(context.key,key))fail(401);
 }
 // Run idempotent schema migrations in a single round trip on cold starts.
 if(!ready)ready=query('DO $etech$ BEGIN PERFORM pg_advisory_xact_lock(724901,1); '+schema.join(';\n')+'; END $etech$').catch(e=>{ready=null;throw e});
 await ready;
 if(context.browser&&action==='init'){
   if(!env.IMPORT_SECRET||env.IMPORT_SECRET.length<32||!equal(b.secret,env.IMPORT_SECRET))fail(403,'이관 키를 확인하세요.');
   requireOk(Array.isArray(b.users)&&b.users.length>0&&b.users.length<=2000);
   const root=b.users.find(u=>u.id===id);
   requireOk(root?.isAdmin===true,'기존 MA 관리자 한 명을 선택하세요.');
   return tx(async()=>{
     if(!await one('insert into et_meta(id) values(1) on conflict do nothing returning id'))fail(409,'이미 이관했습니다.');
     await query("insert into et_apps(code,label) values ('ma','MA'),('case','Case'),('elk','ELK'),('jandi','Jandi Search')");
     for(const u of b.users){
       requireOk(typeof u.id==='string'&&u.id.length&&u.id.length<=128&&typeof u.name==='string'&&u.name.trim()&&u.name.length<=100&&typeof u.pwHash==='string'&&Buffer.from(u.pwHash,'base64').length===32&&typeof u.pwSalt==='string'&&Buffer.from(u.pwSalt,'base64').length>=8&&Number.isInteger(u.pwIterations)&&u.pwIterations>0&&u.pwIterations<=2000000,'계정 필드가 누락되었거나 형식이 잘못되었습니다. 이관을 취소했습니다.');
       await query('insert into et_users(id,name,salt,iterations,hash,admin,ma_admin,enabled,apps) values($1,$2,$3,$4,$5,$6,$7,true,$8)',u.id,u.name,u.pwSalt,u.pwIterations,u.pwHash,u.id===id,u.isAdmin===true,['ma']);
     }
     await log(root,'import',root.name);
     return {ok:true,count:b.users.length};
   });
 }
 // The hot path checks service registration, session, permissions and team identity
 // in one database round trip. Never cache session or authorization decisions.
 if(!context.browser&&action==='check'){
   const u=await one(`select exists(select 1 from et_meta where id=1) as imported,
     exists(select 1 from et_apps where code=$2) as registered,
     u.id,u.name,u.enabled,u.apps,u.admin,u.ma_admin,u.ma_sensitive,t.local_id as team_id
     from (select 1) as base
     left join et_sessions s on s.sid=$1 and s.app=$2 and s.expires>now()
     left join et_users u on u.id=s.uid
     left join et_team_links t on t.team=$2 and t.uid=u.id`,digest(String(b.token)),app);
   if(!u.imported)fail(503,'최초 이관이 필요합니다.');
   if(!u.registered)fail(403);
   if(!allowed(u,app))fail(401);
   if(app==='ma')return {...profile(u),maSensitive:u.ma_sensitive===true};
   if(app==='case')return {...profile(u),isAccountAdmin:u.admin===true};
   if(['paloalto','cloudflare'].includes(app)&&u.team_id)return {...profile(u),teamId:u.team_id};
   return profile(u);
 }
 const status=await one('select exists(select 1 from et_meta where id=1) as imported, exists(select 1 from et_apps where code=$1) as registered',app);
 if(!status.imported)fail(503,'최초 이관이 필요합니다.');
 if(!context.browser&&!status.registered)fail(403);
 // The app keeps the verifier in a host-only cookie. Only its digest is stored.
 const origins={calendar:'https://etech-calendar.vercel.app',paloalto:'https://etech-sse-paloalto.vercel.app',cloudflare:'https://etech-sse-cloudflare.vercel.app',ma:'https://etech-sym-ma.vercel.app',case:'https://etech-sym-case.vercel.app',elk:'https://etech-elk.vercel.app',jandi:'https://jandi-search.vercel.app'};
 const valid=value=>typeof value==='string'&&/^[a-f0-9]{64}$/.test(value);
 const random=()=>randomBytes(32).toString('hex');
 if(!context.browser&&action==='begin'){
   const origin=env['SSO_ORIGIN_'+app.toUpperCase()]||origins[app];
   if(!origin||b.origin!==origin||!origin.startsWith('https://'))fail(403);
   requireOk(valid(b.verifier)&&typeof b.path==='string'&&b.path.length<8192&&b.path.startsWith('/')&&new URL(b.path,origin).origin===origin);
   const flow=random();
   await query("with expired as (delete from et_flows where expires<=now()) insert into et_flows(flow,app,origin,path,proof,expires) values($1,$2,$3,$4,$5,now()+interval '10 minutes')",flow,app,origin,b.path,digest(b.verifier));
   return {flow};
 }
 if(!context.browser&&action==='exchange'){
   if(!valid(b.code)||!valid(b.verifier)||!valid(b.flow))fail(401);
   return tx(async()=>{
     const f=await one('delete from et_flows where flow=$1 and code=$2 and proof=$3 and app=$4 and origin=$5 and expires>now() returning *',b.flow,digest(b.code),digest(b.verifier),app,b.origin);
     if(!f)fail(401);
     const root=await one("select u.*,s.expires from et_sessions s join et_users u on u.id=s.uid where s.sid=$1 and s.app='sso' and s.expires>now() for share of s",f.parent);
     if(!allowed(root,app))fail(401);
     const token=random();
     await query(`with child as (
       insert into et_sessions(sid,uid,app,expires,parent) values($1,$2,$3,$4,$5) returning uid,app
     ) insert into et_log(uid,username,app,event,actor) select uid,$6,app,'login',null from child`,digest(token),root.id,app,root.expires,f.parent,root.name);
     return {token,path:f.path};
   });
 }
 let flow;
 const issue=async(parent,token)=>{
   const code=random();
   if(!await one("update et_flows set code=$1,parent=$2,expires=now()+interval '60 seconds' where flow=$3 and code is null and expires>now() returning flow",digest(code),parent,flow.flow))fail(409,'인증 요청이 만료되었습니다.');
   return {token,redirect:flow.origin+'/_account/callback?flow='+flow.flow+'&code='+code};
 };
 if(context.browser&&['ssoCheck','ssoLogin','ssoSignup'].includes(action)){
   if(!valid(b.flow))fail(400);
   flow=await one('select * from et_flows where flow=$1 and code is null and expires>now()',b.flow);
   if(!flow)fail(409,'요청이 만료되었습니다. 서비스에서 다시 접속하세요.');
   app=flow.app;
   if(action==='ssoSignup'){
     const name=typeof b.name==='string'?b.name.trim().normalize('NFC'):'';
     requireOk(/^[\p{L}\p{M}\p{N} ._()-]{1,40}$/u.test(name)&&/\p{L}/u.test(name),'이름을 확인하세요.');
     const attempts=await one(`insert into et_limit values('signup:global',1,now()+interval '10 minutes')
       on conflict(uid) do update set attempts=case when et_limit.until_at<=now() then 1 else et_limit.attempts+1 end,
       until_at=case when et_limit.until_at<=now() then now()+interval '10 minutes' else et_limit.until_at end returning attempts`);
     if(attempts.attempts>30)fail(429,'신청이 많습니다. 잠시 후 다시 시도하세요.');
     const fields=await fresh(password);
     return tx(async()=>{
       if(!await one('update et_flows set requested=true where flow=$1 and not requested and code is null and expires>now() returning flow',flow.flow))fail(409,'이미 신청했거나 요청이 만료되었습니다.');
       const uid=randomUUID();
       await query('insert into et_users(id,name,salt,iterations,hash,admin,ma_admin,enabled,apps,requested_app) values($1,$2,$3,$4,$5,false,false,false,$6,$7)',uid,name,...fields,[],app);
       await log({id:uid,name},'signup');
       return {ok:true};
     });
   }
   if(action==='ssoCheck'){
     const parent=digest(context.cookie||'');
     const user=context.cookie?await one("select u.* from et_sessions s join et_users u on u.id=s.uid where s.sid=$1 and s.app='sso' and s.expires>now()",parent):null;
     if(allowed(user,app))return issue(parent);
     const lists=await one(`select
       coalesce((select json_agg(p) from (${loginPagesSql}) p),'[]'::json) as "loginPages",
       coalesce((select json_agg(u) from (select id,name from et_users where enabled and $1=any(apps) order by name) u),'[]'::json) as users`,app);
     return {app,denied:!!user,...lists};
   }
 }
 if(action==='list'&&!context.browser)return {users:await query('select id,name from et_users where enabled and $1=any(apps) order by name',app)};
 if(action==='login'||flow){
   requireOk(typeof password==='string'&&password.length>0&&password.length<=512&&typeof id==='string');
   const u=await one(context.browser&&!flow?'select * from et_users where name=$1':'select * from et_users where id=$1',id);
   if(!allowed(u,app))fail(401);
   const rate=await one(`insert into et_limit values($1,1,now()+interval '5 minutes') on conflict(uid) do update set
 attempts=case when et_limit.until_at<=now() then 1 else et_limit.attempts+1 end,
 until_at=case when et_limit.until_at<=now() then now()+interval '5 minutes' else et_limit.until_at end returning attempts`,u.id);
   if(rate.attempts>10)fail(429,'5분 후 다시 시도하세요.');
   let upgraded;
   if(u.password_source){
     const team=u.password_source;
     if(!['paloalto','cloudflare'].includes(team)||!u.apps.includes(team))fail(401);
     const link=await one('select local_id from et_team_links where team=$1 and uid=$2',team,u.id);
     const key=env['CLIENT_'+team.toUpperCase()];
     const origin=env['SSO_ORIGIN_'+team.toUpperCase()]||origins[team];
     if(!link||!key||key.length<32||!origin.startsWith('https://')||new URL(origin).origin!==origin)fail(503,'원본 팀 인증 설정을 확인하세요.');
     const local=link.local_id,uid=u.id,time=Date.now();
     const signature=createHmac('sha256',key).update(JSON.stringify(['team-import-v1',team,time,local,uid,password])).digest('hex');
     const response=await fetch(new URL('/api',origin),{method:'POST',headers:{'Content-Type':'application/json','X-Etech-Import':signature},body:JSON.stringify({action:'verifyTeamImport',time,local,uid,password}),redirect:'error',cache:'no-store',signal:AbortSignal.timeout(8000)});
     if(response.status===401){await log(u,'failure');fail(401)}
     if(response.status===409)fail(409,'원본 팀의 임시 비밀번호 변경 또는 계정 연결 상태를 확인하세요.');
     if(!response.ok)fail(503,'원본 팀 인증 서버를 확인하세요.');
     const {data}=await response.json();
     if(!data?.verified||data.uid!==uid||data.local!==local)fail(401);
     const salt=randomBytes(16);
     upgraded=[salt.toString('base64'),600000,(await derive(password,salt,600000,32,'sha256')).toString('base64')];
   }else{
     const hash=(await derive(password,Buffer.from(u.salt,'base64'),u.iterations,32,'sha256')).toString('base64');
     if(!equal(hash,u.hash)){await log(u,'failure');fail(401)}
   }
   return tx(async()=>{
     const current=await one('select * from et_users where id=$1 for update',u.id);
     if(!allowed(current,app)||current.revision!==u.revision)fail(401);
     if(upgraded){
       await query('update et_users set salt=$1,iterations=$2,hash=$3,password_source=null,revision=revision+1 where id=$4',...upgraded,u.id);
       await log(u,'팀 비밀번호 전환 완료');
     }
     const token=randomBytes(32).toString('hex');
     await query(`with reset_limit as (delete from et_limit where uid=$1)
       delete from et_sessions where expires<=now() or ($2::boolean and sid=$3 and app='sso')`,u.id,!!flow,digest(context.cookie||''));
     if(flow){
       await query("insert into et_sessions(sid,uid,app,expires) values($1,$2,'sso',now()+interval '72 hours')",digest(token),u.id);
       return issue(digest(token),token);
     }
     await query("insert into et_sessions(sid,uid,app,expires) values($1,$2,$3,now()+$4::int*interval '1 hour')",digest(token),u.id,app,context.browser?1:72);
     await log(u,'login');
     return {...profile(u),token};
   });
 }
 const sid=digest(String(context.browser?context.cookie:b.token));
 const session=lock=>one('select u.* from et_users u join et_sessions s on u.id=s.uid where s.sid=$1 and s.app=$2 and s.expires>now()'+(lock?' for update of u':''),sid,app);
 const me=await session(false);
 if(!allowed(me,app))fail(401);
 if(action==='check'){
   if(app==='ma')return {...profile(me),maSensitive:me.ma_sensitive===true};
   if(app==='case')return {...profile(me),isAccountAdmin:me.admin===true};
   if(['paloalto','cloudflare'].includes(app)){
     const link=await one('select local_id from et_team_links where team=$1 and uid=$2',app,me.id);
     if(link)return {...profile(me),teamId:link.local_id};
   }
   return profile(me);
 }
 if(action==='logout'){await query('delete from et_sessions where sid=(select coalesce(parent,sid) from et_sessions where sid=$1)',sid);return {ok:true}}
 if(!context.browser)fail(403);
 if(action==='password'){
   const fields=await fresh(password);
   return tx(async()=>{
     const u=await session(true);
     if(!allowed(u,app)||u.revision!==me.revision)fail(401);
     await query('update et_users set salt=$1,iterations=$2,hash=$3,password_source=null,revision=revision+1 where id=$4',...fields,u.id);
     await query('delete from et_sessions where uid=$1',u.id);await log(u,'password',u.name);return {ok:true};
   });
 }
 if(app!=='admin'||!me.admin)fail(403);
 if(action==='teamList'||action==='teamImport'){
   const team=b.team;
   requireOk(['paloalto','cloudflare'].includes(team));
   const key=env['CLIENT_'+team.toUpperCase()];
   if(!key||key.length<32)fail(503,'중앙 서버의 CLIENT_'+team.toUpperCase()+' 설정을 확인하세요.');
   const origin=env['SSO_ORIGIN_'+team.toUpperCase()]||origins[team];
   const time=Date.now();
   const signature=createHmac('sha256',key).update('directory-v1:'+team+':'+time).digest('hex');
   let list;
   try{
     const response=await fetch(new URL('/api',origin),{method:'POST',headers:{'Content-Type':'application/json','X-Etech-Directory':signature},body:JSON.stringify({action:'teamDirectory',time}),redirect:'error',cache:'no-store',signal:AbortSignal.timeout(10000)});
     if(response.ok)list=(await response.json()).data;
   }catch{}
   if(!Array.isArray(list))fail(503,'팀 서버의 배포 상태와 ETECH_CLIENT_KEY를 확인하세요.');
   const mappings=await query('select local_id,uid from et_team_links where team=$1',team);
   const mapped=new Map(mappings.map(x=>[x.local_id,x.uid]));
   if(action==='teamList')return {rows:list.map(r=>({local:r.id,login:r.login_id,name:r.name,role:r.role,uid:r.etech_uid||mapped.get(r.id)||null}))};
   const source=list.find(r=>r.id===b.local);
   requireOk(source&&source.login_id===b.login&&source.name===b.sourceName&&source.role===b.role&&['admin','engineer'].includes(source.role),'원본 계정의 상태가 변경되었습니다. 다시 조회하세요.');
   requireOk(!source.etech_uid&&!mapped.has(source.id),'이미 연결된 계정입니다.');
   // No usable local verifier until the original service confirms the first login.
   return tx(async()=>{
     await query('select id from et_meta where id=1 for update');
     const actor=await session(true);
     if(!allowed(actor,'admin'))fail(403);
     const uid=id||randomUUID();
     if(id){
       const u=await one('select * from et_users where id=$1 for update',id);
       requireOk(u?.enabled&&u.revision===b.revision,'대상 계정을 다시 확인하세요.');
       requireOk(!list.some(r=>r.etech_uid===id),'이 사용자는 해당 팀에 이미 연결되었습니다.');
       await query('update et_users set apps=$1,revision=revision+1 where id=$2',Array.from(new Set([...u.apps,team])),id);
     }else{
       const name=String(b.name||'').trim();
       requireOk(name.length>0&&name.length<=100&&!/[<>]/.test(name));
       await query("insert into et_users(id,name,salt,iterations,hash,admin,ma_admin,enabled,apps,password_source) values($1,$2,'',600000,'',false,false,true,$3,$4)",uid,name,[team],team);
     }
     await query('insert into et_team_links(team,local_id,uid) values($1,$2,$3)',team,source.id,uid);
     if(id)await query('delete from et_sessions where uid=$1 and app<>$2',uid,'admin');
     await log({id:uid,name:source.name},team+' 계정 이관 · '+source.login_id,actor.name);
     return {ok:true};
   });
 }
 if(action==='dashboard')return {me:me.id,apps:await query(directorySql),
 users:await query(`select id,name,admin,ma_admin,ma_sensitive,enabled,apps,revision,requested_app,password_source,
 (select count(*) from et_log where uid=id and event='login') as visits,
 (select max(at) from et_log where uid=id and event='login') as last_login,
 (select count(*) from et_sessions where uid=id and app<>'sso' and expires>now()) as sessions from et_users order by name`),
 logs:await query('select * from et_log order by at desc limit 100')};
 return tx(async()=>{
   await query('select id from et_meta where id=1 for update');
   const actor=await session(true);
   if(!allowed(actor,'admin'))fail(403);
   if(action==='setLoginPages'){
     const changes=b.changes;
     requireOk(Array.isArray(changes)&&changes.length>0&&changes.length<=500);
     const codes=new Set();
     for(const change of changes){
       requireOk(change&&typeof change.code==='string'&&typeof change.visible==='boolean'&&!codes.has(change.code));
       codes.add(change.code);
       const current=await one('select code,'+visibleSql+' as visible from et_apps where code=$1 for update',change.code);
       requireOk(current,'등록되지 않은 서비스입니다.');
       if(current.visible!==change.visible){
         await query('update et_apps set login_visible=$1 where code=$2',change.visible,change.code);
         await log(actor,'로그인 목록 '+(change.visible?'표시':'숨김')+' · '+change.code,actor.name);
       }
     }
     return {ok:true};
   }
   if(action==='register'){
     requireOk(typeof id==='string'&&/^[a-z][a-z0-9_]{1,30}$/.test(id)&&!['admin','profile','sso'].includes(id)&&typeof b.name==='string'&&b.name.trim()&&b.name.length<=60);
     await query('insert into et_apps(code,label) values($1,$2)',id,b.name.trim());await log(actor,'register '+id,actor.name);return {ok:true};
   }
   const old=id?await one('select * from et_users where id=$1 for update',id):null;
   if(id&&(!old||old.revision!==b.revision))fail(409,'목록을 새로고침하세요.');
   if(action==='save'){
     requireOk(typeof b.name==='string'&&b.name.trim()&&b.name.length<=100&&Array.isArray(b.apps)&&['admin','enabled','ma_admin'].every(k=>typeof b[k]==='boolean'));
     const apps=(await query('select code from et_apps')).map(a=>a.code);
     requireOk(b.apps.every(a=>apps.includes(a)));
     if(old?.requested_app&&b.enabled)requireOk(b.apps.length>0,'승인할 서비스를 선택하세요.');
     const fields=password||!old?await fresh(password):[old.salt,old.iterations,old.hash];
     const uid=old?.id||randomUUID();
     await query(`insert into et_users(id,name,salt,iterations,hash,admin,ma_admin,enabled,apps) values($1,$2,$3,$4,$5,$6,$7,$8,$9)
 on conflict(id) do update set name=$2,salt=$3,iterations=$4,hash=$5,admin=$6,ma_admin=$7,enabled=$8,apps=$9,requested_app=case when $8 then null else et_users.requested_app end,revision=et_users.revision+1`,uid,b.name.trim(),...fields,b.admin,b.ma_admin,b.enabled,b.apps);
     requireOk(b.ma_sensitive===undefined||typeof b.ma_sensitive==='boolean');
     const sensitive=b.apps.includes('ma')&&(b.ma_sensitive??old?.ma_sensitive??false);
     await query('update et_users set ma_sensitive=$1 where id=$2',sensitive,uid);
     if(old&&password)await query('update et_users set password_source=null where id=$1',uid);
     await log({id:uid,name:b.name},old?(password?'reset':'edit'):'create',actor.name);
   }else if(old&&['delete','revoke'].includes(action)){
     if(action==='delete')await query('delete from et_users where id=$1',id);
     await log(old,action,actor.name);
   }else fail(400);
   if(!await one('select id from et_users where admin and enabled limit 1'))fail(409,'활성 관리자가 한 명 이상 필요합니다.');
   if(old){await query('delete from et_sessions where uid=$1',id);await query('delete from et_limit where uid=$1',id)}
   return {ok:true};
 });
 }finally{db.release()}
 };
}