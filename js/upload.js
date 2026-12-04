// INTEGRACAO: substitua as funcoes session, login, logout e chamada fetch /publish em js/upload.js.
// Este arquivo e um GUIA de substituicao, nao deve ser carregado como script independente.
// 1) No topo de upload.js, apos `let prepared=null;let user=null;` adicione:
let sessionToken=sessionStorage.getItem('report_session_token')||'';
// 2) Substitua a funcao session() existente por:
async function session(){
try{
const r=await fetch('config.json',{cache:'no-store'});
if(!r.ok)throw Error('config.json indisponivel');
const cfg=await r.json();window.REPORT_WORKER=cfg.workerUrl;
if(!window.REPORT_WORKER)throw Error('workerUrl ausente');
const hash=new URLSearchParams(location.hash.slice(1));const ticket=hash.get('auth_ticket');
if(ticket){history.replaceState(null,'',location.pathname+location.search);const x=await fetch(window.REPORT_WORKER+'/exchange',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ticket})});const body=await x.json();if(!x.ok)throw Error(body.error||'Falha na troca OAuth');sessionToken=body.sessionToken;sessionStorage.setItem('report_session_token',sessionToken);}
if(sessionToken){const resp=await fetch(window.REPORT_WORKER+'/session',{headers:{Authorization:'Bearer '+sessionToken}});if(resp.ok){const s=await resp.json();user=s.authorized?s:null;}else{sessionToken='';sessionStorage.removeItem('report_session_token');user=null;}}
}catch(e){console.error('Autenticacao:',e);document.getElementById('status').textContent='Autenticacao: '+e.message;}
document.getElementById('identity').textContent=user?'Colaborador: '+user.login:'Consulta publica';
document.getElementById('login').hidden=!!user;document.getElementById('logout').hidden=!user;
document.getElementById('publish').disabled=!user||!prepared;
}
// 3) Substitua o handler login por:
document.getElementById('login').onclick=()=>{if(!window.REPORT_WORKER){alert('Worker nao configurado');return;}location.href=window.REPORT_WORKER+'/login?return='+encodeURIComponent(location.href.split('#')[0]);};
// 4) Substitua o handler logout por:
document.getElementById('logout').onclick=async()=>{if(sessionToken&&window.REPORT_WORKER)await fetch(window.REPORT_WORKER+'/logout',{method:'POST',headers:{Authorization:'Bearer '+sessionToken}}).catch(()=>{});sessionToken='';sessionStorage.removeItem('report_session_token');user=null;await session();};
// 5) No handler publish, substitua o fetch existente por:
// const r=await fetch(window.REPORT_WORKER+'/publish',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+sessionToken},body:JSON.stringify({rows:prepared.rows,summary:prepared.summary,files:prepared.stats})});
// 6) Mantenha `await session();await published();` no fim do modulo.
