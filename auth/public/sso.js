const $=id=>document.getElementById(id);
const form=$('login'),signup=$('signup'),statusEl=$('notice'),pw=$('pw'),users=$('users'),toggle=$('show');
const submit=form.querySelector('[type=submit]');
let selected='',message='';
const lastKey='etech.sso.lastUserId';
function lastUser(){try{return localStorage.getItem(lastKey)}catch{return null}}
toggle.onclick=()=>{pw.type=pw.type==='password'?'text':'password';toggle.textContent=pw.type==='password'?'보기':'숨김'};
const pending=$('pending'),flow=new URLSearchParams(location.search).get('flow');
async function send(action,extra={}){
 const r=await fetch('/api/account',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,flow,...extra})});
 const data=await r.json();
 if(!r.ok)throw Error(r.status===401?'계정과 비밀번호를 확인하세요.':data.error||'인증 서버를 확인하세요.');
 if(data.redirect){
   if(action==='ssoLogin'){try{localStorage.setItem(lastKey,extra.id)}catch{}}
   const view=document.querySelector('.pa-header-wrap')?.dataset.destination;
   const destination=new URL(data.redirect);
   if(view==='projects'||view==='members')destination.hash='team-'+view;
   location.replace(destination.href);return}
 return data;
}
function mode(create){
 form.hidden=create;signup.hidden=!create;signup.reset();pw.value='';pw.type='password';toggle.textContent='보기';
 statusEl.textContent=create?'':message;
 if(create)$('new-name').focus();
}
$('add').onclick=()=>mode(true);
$('back').onclick=()=>mode(false);
send('ssoCheck').then(data=>{
 if(!data)return;
 document.body.dataset.loginApp = data.app;
 renderLoginHeader(data.app);
 for(const tag of $('targets').children)if(tag.dataset.app===data.app)tag.setAttribute('aria-current','page');
 const remembered=lastUser();
 let previous;
 for(const u of data.users){
   const btn=document.createElement('button');
   btn.type='button';btn.textContent=u.name;btn.setAttribute('aria-pressed','false');
   btn.onclick=()=>{
     for(const item of users.children)item.setAttribute('aria-pressed',String(item===btn));
     selected=u.id;submit.disabled=false;pw.value='';pw.type='password';toggle.textContent='보기';statusEl.textContent=message;pw.focus();
   };
   users.append(btn);
   if(u.id===remembered)previous=btn;
 }
 if(data.denied)message='현재 계정에 접근 권한이 없습니다. 다른 계정으로 로그인하면 이전 계정이 로그아웃됩니다.';
 if(!data.users.length)message='접근이 승인된 계정이 없습니다.';
 pending.hidden=true;$('account-form').hidden=false;mode(false);
 if(previous&&!data.denied){
   previous.click();
   previous.title='마지막 로그인 사용자';
   users.scrollTop=Math.max(0,previous.offsetTop-8);
 }
}).catch(e=>pending.textContent=e.message);
form.onsubmit=async e=>{
 e.preventDefault();if(!selected||submit.disabled)return;submit.disabled=true;
 try{await send('ssoLogin',{id:selected,password:pw.value})}
 catch(err){statusEl.textContent=err.message;submit.disabled=false}
 finally{pw.value=''}
};
signup.onsubmit=async e=>{
 e.preventDefault();
 if($('new-pw').value!==$('verify').value){statusEl.textContent='비밀번호가 일치하지 않습니다.';return}
 const btn=signup.querySelector('[type=submit]');btn.disabled=true;$('back').disabled=true;
 try{
   await send('ssoSignup',{name:$('new-name').value.trim(),password:$('new-pw').value});
   mode(false);statusEl.textContent='계정을 신청했습니다. 관리자 승인 후 해당 페이지를 다시 열어 주세요.';
 }catch(err){statusEl.textContent=err.message}
 finally{btn.disabled=false;$('back').disabled=false}
};
