
const form=document.querySelector('form'),statusEl=form.querySelector('p'),pw=document.querySelector('#pw'),users=document.querySelector('#users'),toggle=document.querySelector('#show');
toggle.onclick=()=>{pw.type=pw.type==='password'?'text':'password';toggle.textContent=pw.type==='password'?'보기':'숨김'};
const pending=document.querySelector('#pending'),flow=new URLSearchParams(location.search).get('flow');
async function send(action,extra={}){
 const r=await fetch('/api/account',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,flow,...extra})});
 const data=await r.json();
 if(!r.ok)throw Error(r.status===401?'계정과 비밀번호를 확인하세요.':data.error||'인증 서버를 확인하세요.');
 if(data.redirect){location.replace(data.redirect);return}
 return data;
}
send('ssoCheck').then(data=>{
 if(!data)return;
 form.querySelector('b').textContent='ETECH SYSTEM · '+data.app.toUpperCase();
 for(const u of data.users)users.add(new Option(u.name,u.id));
 if(data.denied)statusEl.textContent='현재 계정에 접근 권한이 없습니다. 다른 계정으로 로그인하면 이전 계정이 로그아웃됩니다.';
 if(!users.length)statusEl.textContent='접근이 승인된 계정이 없습니다.';
 pending.hidden=true;form.hidden=false;
}).catch(e=>pending.textContent=e.message);
form.onsubmit=async e=>{
 e.preventDefault();const btn=form.querySelector('[type=submit]');btn.disabled=true;
 try{await send('ssoLogin',{id:users.value,password:pw.value})}
 catch(err){statusEl.textContent=err.message;btn.disabled=false}
 finally{pw.value=''}
};

