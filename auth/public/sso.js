// Check the shared session while the page's styles and navigation are still loading.
const flow=new URLSearchParams(location.search).get('flow');
async function requestAccount(action,extra={}){
 const r=await fetch('/api/account',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,flow,...extra})});
 const data=await r.json();
 if(!r.ok)throw Error(r.status===401?'계정과 비밀번호를 확인하세요.':data.error||'인증 서버를 확인하세요.');
 return data;
}
const initialCheck=requestAccount('ssoCheck').then(data=>{
 if(data.redirect){location.replace(data.redirect);return {data:null}}
 return {data};
}).catch(error=>({error}));
function initialize(){
const $=id=>document.getElementById(id);
const form=$('login'),signup=$('signup'),statusEl=$('notice'),pw=$('pw'),users=$('users'),toggle=$('show');
const submit=form.querySelector('[type=submit]');
const box=$('passwordBox'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
function feedback(state){
 form.dataset.state=state;
 const busy=state==='checking'||state==='success';
 for(const control of [submit,toggle,$('add'),...users.children])control.disabled=busy||(!selected&&control===submit);
 pw.readOnly=busy;
 submit.textContent=({checking:'🐾 확인 중',success:'✓ 로그인 성공!',failure:'다시 로그인'})[state]||'로그인';
}
function pop(el,frames){
 if(reduced.matches||!el.animate)return;
 el.getAnimations().forEach(a=>a.cancel());
 el.animate(frames.map(transform=>({transform})),{duration:420,easing:'ease-out'});
}
pw.oninput=()=>{if(form.dataset.state==='failure'){feedback('ready');statusEl.textContent=message}};
let selected='',message='';
const lastKey='etech.sso.lastUserId';
function lastUser(){try{return localStorage.getItem(lastKey)}catch{return null}}
toggle.onclick=()=>{pw.type=pw.type==='password'?'text':'password';toggle.textContent=pw.type==='password'?'보기':'숨김'};
const pending=$('pending');
async function send(action,extra={}){
 const data=await requestAccount(action,extra);
 if(data.redirect){
   if(action==='ssoLogin'){try{localStorage.setItem(lastKey,extra.id)}catch{}}
   const view=document.querySelector('.pa-header-wrap')?.dataset.destination;
   const destination=new URL(data.redirect);
   if(view==='projects'||view==='members')destination.hash='team-'+view;
   if(action==='ssoLogin'){
     pw.value='';
     feedback('success');
     if(!reduced.matches)await new Promise(resolve=>setTimeout(resolve,220));
   }
   location.replace(destination.href);return}
 return data;
}
function mode(create){
 feedback('ready');
 form.hidden=create;signup.hidden=!create;signup.reset();pw.value='';pw.type='password';toggle.textContent='보기';
 statusEl.textContent=create?'':message;
 if(create)$('new-name').focus();
}
$('add').onclick=()=>mode(true);
$('back').onclick=()=>mode(false);
initialCheck.then(({data,error})=>{
 if(error)throw error;

 if(!data)return;
 document.body.dataset.loginApp = data.app;
 if(typeof renderLoginHeader==='function')renderLoginHeader(data.app);
 const targets=$('targets');
 targets.replaceChildren();
 for(const app of data.loginPages||[]){
   const tag=document.createElement('span');
   tag.dataset.app=app.code;tag.textContent=app.label;
   if(app.code===data.app)tag.setAttribute('aria-current','page');
   targets.append(tag);
 }
 $('loginPageList').hidden=!targets.childElementCount;
 const remembered=lastUser();
 let previous;
 for(const u of data.users){
   const btn=document.createElement('button');
   btn.type='button';btn.textContent=u.name;btn.setAttribute('aria-pressed','false');
   btn.onclick=()=>{
     for(const item of users.children)item.setAttribute('aria-pressed',String(item===btn));
     selected=u.id;box.hidden=false;feedback('ready');
     pop(btn,['scale(1)','scale(.91,1.06)','scale(1.04,.95)','scale(1)']);
     pop(box,['translateY(-10px) scale(.86)','translateY(3px) scale(1.025)','translateY(-2px) scale(.99)','none']);
     pw.value='';pw.type='password';toggle.textContent='보기';statusEl.textContent=message;pw.focus();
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
 e.preventDefault();if(!selected||submit.disabled)return;
 statusEl.textContent='';feedback('checking');
 try{if(await send('ssoLogin',{id:selected,password:pw.value}))throw Error('로그인 응답을 확인할 수 없습니다.')}
 catch(err){feedback('failure');statusEl.textContent=err.message;
   pw.type='password';toggle.textContent='보기';pw.focus();
   pop(box,['none','translateX(-6px)','translateX(5px)','translateX(-3px)','none'])}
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

}
let initialized=false;
function startOnce(){if(!initialized){initialized=true;initialize()}}
if(document.readyState==='loading'||(document.readyState==='interactive'&&typeof renderLoginHeader!=='function')){
 document.addEventListener('DOMContentLoaded',startOnce,{once:true});
 window.addEventListener('load',startOnce,{once:true});
}else startOnce();
