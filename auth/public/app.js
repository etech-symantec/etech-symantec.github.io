const $=id=>document.getElementById(id);
let mode='admin',directory=[],snapshot,selected;
function notify(msg){$('msg').textContent=msg}
function safe(fn){return async e=>{e?.preventDefault();notify('');try{await fn(e)}catch(err){if($('editor').open)alert(err.message);else notify(err.message)}}}
async function call(action,data={}){
 const r=await fetch('/api/account',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({app:mode,action,...data})});
 const v=await r.json();
 if(!r.ok){if(r.status===401)reset();throw Error(v.error||'계정 또는 접근 권한을 확인하세요.')}
 return v;
}
function reset(){clearTeam();for(const k of ['exit','board','self'])$(k).hidden=true;$('gate').hidden=false;$('editor').close();$('users').replaceChildren();$('logs').replaceChildren();snapshot=null;selected=null;directory=[];$('init').reset();$('root').replaceChildren()}
$('file').onchange=safe(async()=>{
 directory=[];$('root').replaceChildren();
 const source=JSON.parse(await $('file').files[0].text());
 directory=source.users.map(({id,name,pwSalt,pwHash,pwIterations,isAdmin})=>({id:String(id??''),name,pwSalt,pwHash,pwIterations,isAdmin}));
 for(const u of directory.filter(x=>x.isAdmin===true))$('root').add(new Option(u.name+' · '+u.id,u.id));
 notify('계정 '+directory.length+'개를 확인했습니다. 관리자 이름과 ID를 확인하세요.');
});
$('init').onsubmit=safe(async e=>{
 if(!confirm(directory.length+'개 계정을 이관할까요? 기존 MA 접근만 허용합니다.'))return;
 const result=await call('init',{users:directory,id:$('root').value,secret:e.target.elements.secret.value});
 reset();notify(result.count+'명 이관 완료. 이관 키를 삭제하고 관리자 계정으로 로그인하세요.');
});
$('login').onsubmit=safe(async e=>{
 mode=e.submitter?.value==='profile'?'profile':'admin';
 const f=e.target.elements;
 try{await call('login',{id:f.username.value,password:f.password.value})}finally{f.password.value=''}
 $('gate').hidden=true;$('exit').hidden=false;
 if(mode==='profile')$('self').hidden=false;else await refresh();
});
$('change').onsubmit=safe(async e=>{
 const f=e.target.elements;if(f.password.value!==f.verify.value)throw Error('비밀번호가 일치하지 않습니다.');
 await call('password',{password:f.password.value});e.target.reset();reset();notify('변경 완료. 각 서비스에서 다시 로그인하세요.');
});
$('exit').onclick=safe(async()=>{await call('logout');location.replace('/admin')});
function row(parent,values){
 const tr=$(parent).insertRow();
 for(const value of values)tr.insertCell().textContent=value;
 return tr;
}
function button(cell,text,fn){const el=document.createElement('button');el.textContent=text;el.onclick=safe(fn);cell.append(el)}
const time=t=>t?new Date(t).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'}):'—';
const events={signup:'신규 계정 신청',login:'로그인',failure:'인증 실패',import:'최초 이관',reset:'비밀번호 초기화',edit:'계정 변경',create:'생성',delete:'삭제',revoke:'강제 로그아웃',password:'비밀번호 변경'};
function node(parent,tag,cls='',value=''){
 const el=document.createElement(tag);el.className=cls;el.textContent=value;parent.append(el);return el;
}
const filters=['findUser','stateFilter','roleFilter','serviceFilter'];
for(const id of filters)$(id).addEventListener('input',renderUsers);
$('clearFilters').onclick=()=>{for(const id of filters)$(id).value='';renderUsers()};
function renderUsers(){
 if(!snapshot)return;
 const {users,apps,me}=snapshot;
 const [q,state,role,service]=filters.map(id=>$(id).value.trim().toLowerCase());
 const list=$('users');list.replaceChildren();
 for(const u of users){
   const status=u.requested_app?'승인 대기':!u.enabled?'중지':u.password_source?'첫 로그인 대기':'활성';
   if(!u.name.toLowerCase().includes(q)||(state&&state!==status)||(role&&!u[role])||(service&&!u.apps.some(code=>code.toLowerCase()===service)))continue;
   const tr=list.insertRow();
   const identity=node(tr.insertCell(),'div','identity');
   const avatar=node(identity,'span','avatar',Array.from(u.name)[0]);
   avatar.setAttribute('aria-hidden','true');avatar.dataset.tone=u.name.codePointAt(0)%4;
   const info=node(identity,'div');
   node(info,'strong','',u.name);
   if(u.id===me)node(info,'small','mine','나');
   const roles=node(info,'div','chips');
   if(u.admin)node(roles,'span','role','통합 관리자');
   if(u.ma_admin)node(roles,'span','role','MA 마스터');
   if(u.ma_sensitive)node(roles,'span','sensitive','MA 민감정보');
   const st=tr.insertCell();
   node(st,'span','state '+(u.requested_app?'pending':!u.enabled?'off':u.password_source?'first':'active'),status);
   const source=u.requested_app||u.password_source;
   if(source)node(st,'small','origin',apps.find(a=>a.code===source)?.label||source);
   const chips=node(tr.insertCell(),'div','chips services');
   for(const a of apps)if(u.apps.includes(a.code))node(chips,'span','service',a.label);
   if(!chips.childElementCount)chips.textContent='미지정';
   const visits=tr.insertCell();visits.dataset.label='로그인 수';visits.textContent=Number(u.visits||0).toLocaleString('ko-KR');
   const last=tr.insertCell();last.dataset.label='최근 로그인 (KST)';
   if(u.last_login){
     const [day,clock]=new Date(u.last_login).toLocaleString('sv-SE',{timeZone:'Asia/Seoul'}).split(' ');
     node(last,'span','',day);node(last,'small','clock',clock);
   }else last.textContent='기록 없음';
   const sessions=tr.insertCell();sessions.dataset.label='세션';
   node(sessions,'span',Number(u.sessions)?'online':'',u.sessions||0);
   const cell=tr.insertCell();
   button(cell,u.requested_app?'승인 검토':'수정',()=>edit(u));
   cell.firstChild.className=u.requested_app?'primary':'editUser';
   const more=node(cell,'details','more');
   const summary=node(more,'summary','','•••');summary.setAttribute('aria-label',u.name+' 추가 관리');
   const actions=node(more,'div','actions');
   for(const [action,label] of [['revoke','강제 로그아웃'],['delete','삭제']])button(actions,label,async()=>{
     more.open=false;
     if(!confirm(u.name+' 계정을 '+label+' 처리할까요?'))return;
     await call(action,{id:u.id,revision:u.revision});if(me===u.id)reset();else await refresh();
   });
 }
 $('matched').textContent=list.rows.length+' / '+users.length+'명';
 $('noUsers').hidden=!!list.rows.length;
}
document.addEventListener('click',e=>{for(const m of document.querySelectorAll('.more[open]'))if(!m.contains(e.target))m.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const m of document.querySelectorAll('.more[open]')){m.open=false;m.firstChild.focus()}});
const loginPageNames={ma:'유지보수 자산내역',case:'Case 관리',elk:'ELK 자동 설치'};
function renderLoginPageOptions(apps){
 const list=$('loginPageOptions');list.replaceChildren();
 for(const app of apps){
   const label=node(list,'label','login-option');
   const name=node(label,'span','login-option-name',loginPageNames[app.code]||app.label);
   node(name,'small','',app.code);
   const input=document.createElement('input');
   input.type='checkbox';input.value=app.code;input.checked=app.login_visible===true;
   input.dataset.saved=String(input.checked);input.setAttribute('aria-label',name.firstChild.textContent+' 로그인 목록에 표시');
   label.append(input);node(label,'span','login-option-state');
   input.onchange=updateLoginPageOptions;
 }
 updateLoginPageOptions();
}
function updateLoginPageOptions(){
 const inputs=[...$('loginPageOptions').querySelectorAll('input')];
 for(const input of inputs){
   input.parentElement.classList.toggle('shown',input.checked);
   input.nextElementSibling.textContent=input.checked?'표시':'숨김';
 }
 $('loginPageCount').textContent=inputs.filter(i=>i.checked).length+' / '+inputs.length+'개 표시';
 $('saveLoginPages').disabled=!inputs.some(i=>String(i.checked)!==i.dataset.saved);
}
$('loginPageForm').onsubmit=safe(async()=>{
 const inputs=[...$('loginPageOptions').querySelectorAll('input')];
 const changes=inputs.filter(i=>String(i.checked)!==i.dataset.saved).map(i=>({code:i.value,visible:i.checked}));
 if(!changes.length)return;
 $('saveLoginPages').disabled=true;
 for(const input of inputs)input.disabled=true;
 try{
   await call('setLoginPages',{changes});
   for(const input of inputs)input.dataset.saved=String(input.checked);
   await refresh();
   notify('로그인 목록 표시 설정을 저장했습니다.');
 }finally{
   for(const input of inputs)input.disabled=false;
   updateLoginPageOptions();
 }
});
async function refresh(){
 snapshot=await call('dashboard');
 const {users,apps,logs,me}=snapshot;
 $('board').hidden=false;$('exit').hidden=false;$('gate').hidden=true;
 $('users').replaceChildren();$('logs').replaceChildren();
 $('counts').replaceChildren();
 for(const [label,value] of [['전체 계정',users.length],['활성 계정',users.filter(u=>u.enabled).length],['승인 대기',users.filter(u=>u.requested_app).length],['연결 세션',users.reduce((n,u)=>n+Number(u.sessions),0)]]){
   const card=node($('counts'),'div','metric');
   node(card,'span','',label);node(card,'strong','',value.toLocaleString('ko-KR'));
 }
 renderLoginPageOptions(apps);
 const filter=$('serviceFilter'),previous=filter.value;
 filter.replaceChildren(new Option('모든 서비스',''),...apps.map(a=>new Option(a.label,a.code)));
 if(apps.some(a=>a.code===previous))filter.value=previous;
 renderUsers();
 for(const l of logs)row('logs',[time(l.at),l.username,l.app,events[l.event]||l.event,l.actor||'—']);
}
function check(parent,name,label,checked){
 const el=document.createElement('label'),input=document.createElement('input');
 input.type='checkbox';input.value=name;input.checked=checked;el.append(input,label);$(parent).append(el);
}
function edit(u){
 $('edit').querySelector('h2').textContent=u?.requested_app?'승인 검토 · '+u.requested_app.toUpperCase():'계정 설정';
 selected=u;const f=$('edit').elements;f.username.value=u?.name||'';f.password.value='';f.password.required=!u;
 $('roles').replaceChildren();$('apps').replaceChildren();
 check('roles','enabled','활성',u?.enabled??true);check('roles','admin','통합 관리자',!!u?.admin);check('roles','ma_admin','MA 마스터',!!u?.ma_admin);
 for(const a of snapshot.apps)check('apps',a.code,a.label,u?.apps.includes(a.code)||false);
 check('roles','ma_sensitive','MA 민감정보 표시',!!u?.ma_sensitive);
 const ma=$('apps').querySelector('input[value="ma"]');
 const sensitive=$('roles').querySelector('input[value="ma_sensitive"]');
 function syncSensitive(){
   sensitive.disabled=!ma?.checked;
   if(sensitive.disabled)sensitive.checked=false;
 }
 ma?.addEventListener('change',syncSensitive);
 syncSensitive();
 $('editor').showModal();
}
$('edit').onsubmit=safe(async e=>{
 const f=e.target.elements;
 const roles=Object.fromEntries([...$('roles').querySelectorAll('input')].map(i=>[i.value,i.checked]));
 const apps=[...$('apps').querySelectorAll(':checked')].map(i=>i.value);
 if(selected?.requested_app&&roles.enabled&&!confirm('신청자 본인을 별도로 확인하셨나요? 선택한 권한으로 계정을 활성화합니다.'))return;
 await call('save',{id:selected?.id,revision:selected?.revision,name:f.username.value,password:f.password.value,apps,...roles});
 $('editor').close();e.target.reset();if(selected?.id===snapshot.me)reset();else await refresh();
});
$('add').onclick=()=>edit(null);$('refresh').onclick=safe(refresh);$('cancel').onclick=()=>$('editor').close();
$('register').onsubmit=safe(async e=>{const f=e.target.elements;await call('register',{id:f.code.value,name:f.label.value});e.target.reset();await refresh()});
call('check').then(refresh).catch(()=>reset());

let teamRow=null;
function closeTeam(){
 teamRow=null;$('teamForm').reset();$('teamForm').hidden=true;
 $('teamTarget').replaceChildren();$('teamTitle').textContent='';
}
function clearTeam(){closeTeam();$('teamRows').replaceChildren();$('teamCount').textContent=''}
$('teamSource').onchange=clearTeam;
$('teamCancel').onclick=closeTeam;
$('teamTarget').onchange=()=>{
 const create=$('teamTarget').value===':new';
 $('teamNew').hidden=!create;
 $('teamName').required=create;$('teamName').disabled=!create;
};
async function loadTeam(){
 clearTeam();
 const team=$('teamSource').value;
 const {rows}=await call('teamList',{team});
 if(!snapshot||team!==$('teamSource').value)return;
 $('teamCount').textContent='총 '+rows.length+'명';
 const known=new Set(rows.map(r=>r.uid).filter(Boolean));
 for(const r of rows){
   const account=snapshot.users.find(u=>u.id===r.uid);
   const cell=row('teamRows',[r.name,r.login,r.role,r.uid?(account?.name||'연결 확인 필요'):'미연결']).insertCell();
   if(r.uid){cell.textContent='연결됨';continue}
   if(!['engineer','admin'].includes(r.role)){cell.textContent='승인 대기 또는 중지';continue}
   button(cell,'가져오기',()=>{
     closeTeam();teamRow={...r,team};
     $('teamTitle').textContent=r.name+' · '+r.login+' ('+r.role+')';
     const choices=$('teamTarget');choices.add(new Option('직접 선택하세요',''));
     for(const u of snapshot.users.filter(u=>u.enabled&&!known.has(u.id))){
       const opt=new Option(u.name+' · '+u.id,u.id);opt.dataset.rev=u.revision;choices.add(opt);
     }
     choices.add(new Option('새 통합 계정 만들기 · 팀 비밀번호 유지',':new'));
     $('teamName').value=r.name;choices.onchange();
     $('teamForm').hidden=false;choices.focus();
   });
 }
}
$('teamLoad').onclick=safe(loadTeam);
$('teamForm').onsubmit=safe(async e=>{
 const r=teamRow,choice=$('teamTarget').selectedOptions[0];
 if(!r||!choice.value)return;
 const create=choice.value===':new';
 const dest=create?$('teamName').value.trim():choice.textContent;
 if(!confirm(r.team+' / '+r.login+' ('+r.role+') 계정을 '+dest+'에 연결할까요? 기존 팀 권한이 부여됩니다.'))return;
 const data={team:r.team,local:r.local,sourceName:r.name,login:r.login,role:r.role};
 if(create)data.name=dest;
 else Object.assign(data,{id:choice.value,revision:Number(choice.dataset.rev)});
 await call('teamImport',data);clearTeam();await refresh();await loadTeam();notify('팀 계정 연결 완료');
});
