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
function reset(){for(const k of ['exit','board','self'])$(k).hidden=true;$('gate').hidden=false;$('editor').close();$('users').replaceChildren();$('logs').replaceChildren();snapshot=null;selected=null;directory=[];$('init').reset();$('root').replaceChildren()}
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
async function refresh(){
 snapshot=await call('dashboard');
 const {users,apps,logs,me}=snapshot;
 $('board').hidden=false;$('exit').hidden=false;$('gate').hidden=true;
 $('users').replaceChildren();$('logs').replaceChildren();
 $('counts').textContent='전체 '+users.length+'명　 활성 '+users.filter(u=>u.enabled).length+'명　 연결 세션 '+users.reduce((n,u)=>n+Number(u.sessions),0)+'개';
 for(const u of users){
   const cell=row('users',[u.name+(u.admin?' · 관리자':''),u.requested_app?'승인 대기 · '+u.requested_app.toUpperCase():u.enabled?'활성':'중지',apps.filter(a=>u.apps.includes(a.code)).map(a=>a.label).join(', '),u.visits,time(u.last_login),u.sessions]).insertCell();
   button(cell,u.requested_app?'승인 검토':'수정',()=>edit(u));
   for(const [action,label] of [['revoke','강제 로그아웃'],['delete','삭제']])button(cell,label,async()=>{
     if(!confirm(u.name+' 계정을 '+label+' 처리할까요?'))return;
     await call(action,{id:u.id,revision:u.revision});if(me===u.id)reset();else await refresh();
   });
 }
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
