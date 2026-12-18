// Report Quebra de Agenda: GitHub OAuth, sessoes Bearer e publicacao atomica.
// Secrets: GITHUB_CLIENT_SECRET, SESSION_SECRET. KV: SESSIONS.
const te=new TextEncoder();
const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('');
const j=(v,status=200,headers={})=>new Response(JSON.stringify(v),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',...headers}});
const keyFor=async env=>crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',te.encode(env.SESSION_SECRET)),{name:'AES-GCM'},false,['encrypt','decrypt']);
const b64u=bytes=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const from64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-s.length%4)%4)),c=>c.charCodeAt(0));
async function seal(env,obj){const iv=crypto.getRandomValues(new Uint8Array(12));const encrypted=await crypto.subtle.encrypt({name:'AES-GCM',iv},await keyFor(env),te.encode(JSON.stringify(obj)));return b64u(iv)+'.'+b64u(new Uint8Array(encrypted));}
async function unseal(env,blob){const [iv,data]=blob.split('.');const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:from64(iv)},await keyFor(env),from64(data));return JSON.parse(new TextDecoder().decode(raw));}
function cors(req,env){const origin=req.headers.get('Origin');return origin===env.ALLOWED_ORIGIN?{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'Authorization,Content-Type','Vary':'Origin'}:{};}
function originOK(req,env){return req.headers.get('Origin')===env.ALLOWED_ORIGIN;}
function landing(env,requested){const fallback=env.ALLOWED_ORIGIN+'/Report/';try{const u=new URL(requested||fallback);return u.origin===env.ALLOWED_ORIGIN&&['/Report/','/Report/index.html'].includes(u.pathname)?u.origin+u.pathname:fallback;}catch{return fallback;}}
function ghPath(env){return `/repos/${encodeURIComponent(env.GITHUB_OWNER)}/${encodeURIComponent(env.GITHUB_REPO)}`;}
async function github(path,token,opts={}){const r=await fetch('https://api.github.com'+path,{...opts,headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','User-Agent':'Report-Quebra-Worker',...(opts.headers||{})}});return {status:r.status,ok:r.ok,data:await r.json().catch(()=>({}))};}
async function allowedUser(env,token){const repo=await github(ghPath(env),token);if(!repo.ok||repo.data.permissions?.push!==true)return null;const who=await github('/user',token);return who.ok?{login:who.data.login,id:who.data.id}:null;}
async function bodyJSON(req,maxBytes=25*1024*1024){const size=Number(req.headers.get('Content-Length')||0);if(size>maxBytes)throw Object.assign(new Error('Corpo excede o limite'),{status:413});const text=await req.text();if(te.encode(text).length>maxBytes)throw Object.assign(new Error('Corpo excede o limite'),{status:413});try{return JSON.parse(text);}catch{throw Object.assign(new Error('JSON invalido'),{status:400});}}
async function session(req,env){const h=req.headers.get('Authorization')||'';const m=/^Bearer ([a-f0-9]{64})$/.exec(h);if(!m)return null;const raw=await env.SESSIONS.get('session:'+m[1]);if(!raw)return null;try{return {key:m[1],...await unseal(env,raw)};}catch{return null;}}
function validate(rows){if(!Array.isArray(rows)||rows.length===0||rows.length>300000)throw Object.assign(new Error('Base vazia ou maior que 300 mil registros'),{status:422});for(const r of rows){if(!r||typeof r!=='object'||Array.isArray(r)||!String(r.Contrato??'').trim()||!String(r.numero_os??'').trim()||!String(r.id_os??'').trim())throw Object.assign(new Error('Registro sem Contrato, numero_os ou id_os'),{status:422});}}
function validateMetadata(meta,login){
 const bad=message=>{throw Object.assign(new Error(message),{status:422});};
 if(!meta||meta.schemaVersion!==1||!Array.isArray(meta.files)||meta.files.length<1||meta.files.length>100)bad('Metadados dos Excel ausentes');
 const files=meta.files.map(f=>{if(typeof f?.name!=='string'||f.name.length>255||!/^Atividades.*\.xlsx?$/i.test(f.name))bad('Nome de Excel invalido');if(typeof f.sourceModifiedAt!=='string')bad('Data de origem ausente');const t=Date.parse(f.sourceModifiedAt);if(!Number.isFinite(t)||t<=0||new Date(t).toISOString()!==f.sourceModifiedAt)bad('Data de origem invalida');return {name:f.name,sourceModifiedAt:f.sourceModifiedAt};});
 const max=new Date(Math.max(...files.map(f=>Date.parse(f.sourceModifiedAt)))).toISOString();if(meta.maxSourceModifiedAt!==max)bad('Data maxima nao corresponde aos arquivos');
 const dataAtualizacao=new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date(max)).replace(',','');
 return {schemaVersion:1,maxSourceModifiedAt:max,dataAtualizacao,files,publishedBy:login,publishedAt:new Date().toISOString()};
}
function gitError(response,message){throw Object.assign(new Error(message),{status:response.status===409||response.status===422?409:502});}
async function publishTogether(env,token,rows,metadata,login){
 const basePath=(env.GITHUB_BASE_PATH||'data/base.json').replace(/^\/+/, '');
 if(basePath!=='data/base.json')throw Object.assign(new Error('GITHUB_BASE_PATH deve apontar para data/base.json'),{status:422});
 const branch=env.GITHUB_BRANCH||'main',repo=ghPath(env);
 const ref=await github(repo+'/git/ref/heads/'+encodeURIComponent(branch),token);if(!ref.ok)gitError(ref,'Falha ao consultar branch');
 const parent=ref.data.object?.sha;if(!parent)throw Error('SHA da branch ausente');
 const previous=await github(repo+'/git/commits/'+parent,token);if(!previous.ok)gitError(previous,'Falha ao consultar commit');
 const tree=await github(repo+'/git/trees',token,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({base_tree:previous.data.tree.sha,tree:[
 {path:basePath,mode:'100644',type:'blob',content:JSON.stringify(rows)},
 {path:'data/publication.json',mode:'100644',type:'blob',content:JSON.stringify(metadata,null,2)+'\n'}
 ]})});if(!tree.ok)gitError(tree,'Falha ao criar tree dos dois JSON');
 const commit=await github(repo+'/git/commits',token,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:`Atualiza base e data de origem por ${login}`,tree:tree.data.sha,parents:[parent]})});if(!commit.ok)gitError(commit,'Falha ao criar commit');
 const updated=await github(repo+'/git/refs/heads/'+encodeURIComponent(branch),token,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({sha:commit.data.sha,force:false})});if(!updated.ok)gitError(updated,'Conflito ao atualizar branch; nenhuma publicacao confirmada');
 return {ok:true,commit:commit.data.sha,metadataPublished:true,rows:rows.length};
}
export default {async fetch(req,env){const url=new URL(req.url),path=url.pathname,headers=cors(req,env);try{
 if(req.method==='OPTIONS')return originOK(req,env)?new Response(null,{status:204,headers:{...headers,'Access-Control-Max-Age':'600'}}):j({error:'Origem negada'},403);
 if(path==='/'&&req.method==='GET')return j({service:'report-quebra',status:'online',auth:'ticket-bearer',endpoints:['/login','/callback','/exchange','/session','/logout','/publish']});
 if(path==='/login'&&req.method==='GET'){
  const state=random(),ret=landing(env,url.searchParams.get('return'));await env.SESSIONS.put('oauth:'+state,JSON.stringify({ret}),{expirationTtl:600});
  const gh=new URL('https://github.com/login/oauth/authorize');gh.searchParams.set('client_id',env.GITHUB_CLIENT_ID);gh.searchParams.set('redirect_uri',url.origin+'/callback');gh.searchParams.set('scope','public_repo');gh.searchParams.set('state',state);
  return new Response(null,{status:302,headers:{Location:gh.toString(),'Cache-Control':'no-store'}});
 }
 if(path==='/callback'&&req.method==='GET'){
  const state=url.searchParams.get('state'),code=url.searchParams.get('code');if(!/^[a-f0-9]{64}$/.test(state||'')||!code)return j({error:'Callback OAuth invalido'},400);
  const pending=await env.SESSIONS.get('oauth:'+state);if(!pending)return j({error:'Autorizacao expirada ou ja utilizada'},400);await env.SESSIONS.delete('oauth:'+state);
  const resp=await fetch('https://github.com/login/oauth/access_token',{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({client_id:env.GITHUB_CLIENT_ID,client_secret:env.GITHUB_CLIENT_SECRET,code,state,redirect_uri:url.origin+'/callback'})});
  const oauth=await resp.json();if(!resp.ok||!oauth.access_token)return j({error:'Falha na troca OAuth',detail:oauth.error_description||oauth.error||'GitHub nao forneceu token'},401);
  const user=await allowedUser(env,oauth.access_token);if(!user)return j({error:'Conta sem permissao de escrita no repositorio'},403);
  const ticket=random();await env.SESSIONS.put('ticket:'+ticket,await seal(env,{token:oauth.access_token,login:user.login}),{expirationTtl:120});
  const ret=new URL(JSON.parse(pending).ret);ret.hash='auth_ticket='+ticket;return new Response(null,{status:302,headers:{Location:ret.toString(),'Cache-Control':'no-store','Referrer-Policy':'no-referrer'}});
 }
 if(path==='/exchange'&&req.method==='POST'){
  if(!originOK(req,env))return j({error:'Origem negada'},403,headers);const data=await bodyJSON(req,2048);if(!/^[a-f0-9]{64}$/.test(data.ticket||''))return j({error:'Ticket invalido'},400,headers);
  const raw=await env.SESSIONS.get('ticket:'+data.ticket);if(!raw)return j({error:'Ticket expirado ou ja utilizado'},401,headers);await env.SESSIONS.delete('ticket:'+data.ticket);const payload=await unseal(env,raw);
  const user=await allowedUser(env,payload.token);if(!user)return j({error:'Permissao de escrita nao confirmada'},403,headers);const bearer=random();await env.SESSIONS.put('session:'+bearer,await seal(env,{token:payload.token,login:user.login}),{expirationTtl:28800});return j({authorized:true,login:user.login,sessionToken:bearer,expiresIn:28800},200,headers);
 }
 if(path==='/visits'&&req.method==='GET'){
  if(!originOK(req,env))return j({error:'Origem negada'},403,headers);
  if(!env.SESSIONS||!env.SESSION_SECRET)return j({available:false},503,headers);
  const ip=req.headers.get('CF-Connecting-IP');if(!ip)return j({available:false},503,headers);
  const data=new TextEncoder().encode(env.SESSION_SECRET+':visits:'+ip);
  const digest=await crypto.subtle.digest('SHA-256',data);const id=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
  const key='visitor:'+id;const existing=await env.SESSIONS.get(key);
  if(!existing){await env.SESSIONS.put(key,'1');const old=Number(await env.SESSIONS.get('visits:total')||0);await env.SESSIONS.put('visits:total',String(old+1));}
  return j({available:true,visitors:Number(await env.SESSIONS.get('visits:total')||0),approximate:true},200,{...headers,'Cache-Control':'no-store'});
 }
 if(path==='/session'&&req.method==='GET'){
  const s=await session(req,env);if(!s)return j({authorized:false},401,headers);const user=await allowedUser(env,s.token);if(!user)return j({authorized:false},403,headers);return j({authorized:true,login:user.login},200,headers);
 }
 if(path==='/logout'&&req.method==='POST'){
  if(!originOK(req,env))return j({error:'Origem negada'},403,headers);const s=await session(req,env);if(s)await env.SESSIONS.delete('session:'+s.key);return j({ok:true},200,headers);
 }
 if(path==='/publish'&&req.method==='POST'){
  if(!originOK(req,env))return j({error:'Origem negada'},403,headers);const s=await session(req,env);if(!s)return j({error:'Sessao nao reconhecida'},401,headers);
  const user=await allowedUser(env,s.token);if(!user)return j({error:'Sem permissao de escrita'},403,headers);
  const payload=await bodyJSON(req);validate(payload.rows);const metadata=validateMetadata(payload.publicationMetadata,user.login);
  const result=await publishTogether(env,s.token,payload.rows,metadata,user.login);return j(result,200,headers);
 }
 return j({error:'Rota nao encontrada'},404,headers);
}catch(err){console.error('report-quebra:',err.message);return j({error:err.status?err.message:'Erro interno do Worker'},err.status||500,headers);}
}};
