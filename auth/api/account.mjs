import {createHmac, pbkdf2, timingSafeEqual} from 'node:crypto';
import {promisify} from 'node:util';
const derive = promisify(pbkdf2);
const equal = (a,b) => a.length === b.length && timingSafeEqual(a,b);
const failures=new Map();
let users, until=0, pending;
async function directory(){
  if(Date.now()<until) return users;
  if(!pending) pending=(async()=>{
    const response=await fetch('https://api.github.com/repos/etech-2021-shin/ma/contents/data.json?ref=main',{
      headers:{Authorization:'Bearer '+process.env.MA_READ_TOKEN,Accept:'application/vnd.github.raw+json'},
      cache:'no-store',signal:AbortSignal.timeout(8000)
    });
    if(!response.ok) throw Error('directory');
    const data=await response.json();
    users=data.users.map(({id,name,pwSalt,pwIterations,pwHash})=>({id:String(id),name,pwSalt,pwIterations,pwHash}));
    until=Date.now()+30000;
    return users;
  })().finally(()=>{pending=null});
  return pending;
}
export default async function handler(req,res){
  res.setHeader('Cache-Control','private, no-store');
  const deny=(code=401)=>res.status(code).json({ok:false});
  if(req.method!=='POST') return deny(405);
  try {
    const {app,action,id,password,token}=req.body||{};
    if(!['ma','case','elk','jandi'].includes(app)) return deny();
    const key=process.env['CLIENT_'+app.toUpperCase()];
    const secret=process.env.ACCOUNT_SECRET;
    if(!key||key.length<32||!secret||secret.length<32||!process.env.MA_READ_TOKEN) return deny(503);
    if(!equal(Buffer.from(req.headers.authorization||''),Buffer.from('Bearer '+key))) return deny();
    const mac=value=>createHmac('sha256',secret).update(value).digest('base64url');
    const allowed=(process.env['ALLOW_'+app.toUpperCase()]||'').split(',').map(x=>x.trim());
    const list=(await directory()).filter(u=>u.pwHash && (app==='ma'||allowed.includes(u.id)));
    if(action==='list') return res.json({users:list.map(({id,name})=>({id,name}))});
    let uid=id, expires=Date.now()+259200000;
    if(action==='check'){
      const [body,sig,...extra]=String(token).split('.');
      if(extra.length||!sig||!equal(Buffer.from(sig),Buffer.from(mac(body))))return deny();
      const data=JSON.parse(Buffer.from(body,'base64url'));
      if(data.app!==app||!(data.exp>Date.now()))return deny();
      const u=list.find(u=>u.id===data.uid);
      if(!u||data.rev!==mac(u.pwHash))return deny();
      return res.json({ok:true,id:u.id,name:u.name});
    }
    const u=list.find(u=>u.id===uid);
    if(action!=='login'||!u||typeof password!=='string'||!password||password.length>512)return deny();
    if(!Number.isInteger(u.pwIterations)||u.pwIterations<1||u.pwIterations>2000000)return deny();
    const bucket=failures.get(uid);
    const attempt=bucket?.end>Date.now()?bucket:{count:0,end:Date.now()+300000};
    if(attempt.count>=10)return deny(429);
    attempt.count++;
    failures.set(uid,attempt);
    const hash=await derive(password,Buffer.from(u.pwSalt,'base64'),u.pwIterations,32,'sha256');
    if(!equal(hash,Buffer.from(u.pwHash,'base64')))return deny();
    failures.delete(uid);
    const body=Buffer.from(JSON.stringify({app,uid,exp:expires,rev:mac(u.pwHash)})).toString('base64url');
    return res.json({ok:true,token:body+'.'+mac(body)});
  }catch{return deny(503)}
}
