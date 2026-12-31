import pg from 'pg';
import {createService} from '../service.mjs';
let run;
export default async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store');
 const reject=(status,message)=>res.status(status).json({ok:false,error:message});
 if(req.method!=='POST')return reject(405);
 if(!process.env.DATABASE_URL)return reject(503,'DATABASE_URL 설정을 확인하세요.');
 if(!/^application\/json\b/i.test(req.headers['content-type']||''))return reject(415);
 const b=req.body||{};
 const browser=!req.headers.authorization;
 const sso=['ssoCheck','ssoLogin'].includes(b.action);
 const name=sso?'__Host-etech_sso':b.app==='profile'?'__Host-etech_profile':'__Host-etech_admin';
 if(browser&&req.headers.origin!=='https://'+req.headers.host)return reject(403);
 const cookie=req.headers.cookie?.split(';').map(x=>x.trim()).find(x=>x.startsWith(name+'='))?.slice(name.length+1);
 try{
   run??=createService(new pg.Pool({connectionString:process.env.DATABASE_URL,max:3,idleTimeoutMillis:10000,connectionTimeoutMillis:8000}),process.env);
   const result=await run(b,{browser,cookie,key:req.headers.authorization?.match(/^Bearer (.+)$/)?.[1]});
   if(browser&&['login','logout','password','ssoLogin'].includes(b.action)){
     res.setHeader('Set-Cookie',name+'='+(result.token||'')+'; Path=/; HttpOnly; Secure; SameSite='+ (sso?'Lax':'Strict') +'; Max-Age='+(result.token?(sso?259200:3600):0));
     delete result.token;
   }
   return res.json(result);
 }catch(e){
   if(e.code==='23505')return reject(409,'중복된 계정 또는 서비스입니다.');
   if(e.status)return reject(e.status,e.message||'계정 또는 접근 권한을 확인하세요.');
   console.error('account request failed',e.code||'internal');
   return reject(503,'인증 DB 연결과 설정을 확인하세요.');
 }
}
