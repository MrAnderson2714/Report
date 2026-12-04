import {parseSheet,mergeFiles} from './processor.js';
const $=id=>document.getElementById(id);let prepared=null;let user=null;let sessionToken=sessionStorage.getItem('report_session_token')||'';
const status=(text,error=false)=>{$('status').textContent=text;$('status').classList.toggle('error',error)};
const fmt=n=>Number(n||0).toLocaleString('pt-BR');
async function published(){try{const r=await fetch('data/base.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);const data=await r.json();$('published').textContent=`Base publicada: ${fmt(data.length)} registros. Última versão conforme GitHub Pages.`;}catch(e){$('published').textContent='Base ainda não disponível: '+e.message;}}
async function session(){
  try{
    const r=await fetch('config.json',{cache:'no-store'});
    if(!r.ok)throw Error('config.json indisponível (HTTP '+r.status+')');
    const cfg=await r.json();window.REPORT_WORKER=String(cfg.workerUrl||'').replace(/\/$/,'');
    if(!window.REPORT_WORKER)throw Error('workerUrl ausente em config.json');
    const params=new URLSearchParams(location.hash.slice(1));const ticket=params.get('auth_ticket');
    if(ticket){
      history.replaceState(null,'',location.pathname+location.search);
      const response=await fetch(window.REPORT_WORKER+'/exchange',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ticket})});
      const body=await response.json();if(!response.ok)throw Error(body.error||'Falha ao trocar ticket OAuth');
      sessionToken=body.sessionToken;sessionStorage.setItem('report_session_token',sessionToken);
    }
    if(sessionToken){
      const response=await fetch(window.REPORT_WORKER+'/session',{headers:{Authorization:'Bearer '+sessionToken}});
      if(response.ok){const body=await response.json();user=body.authorized?body:null;}
      else{sessionToken='';sessionStorage.removeItem('report_session_token');user=null;}
    }
  }catch(error){console.error('Falha de autenticação:',error);status('Autenticação: '+error.message,true);}
  $('identity').textContent=user?'Colaborador: '+user.login:'Consulta pública';
  $('login').hidden=!!user;$('logout').hidden=!user;$('publish').disabled=!user||!prepared;
}
$('login').onclick=()=>{
  if(!window.REPORT_WORKER){status('Worker não configurado: confira config.json e recarregue a página.',true);return;}
  location.assign(window.REPORT_WORKER+'/login?return='+encodeURIComponent(location.href.split('#')[0]));
};
$('logout').onclick=async()=>{
  if(sessionToken&&window.REPORT_WORKER)await fetch(window.REPORT_WORKER+'/logout',{method:'POST',headers:{Authorization:'Bearer '+sessionToken}}).catch(()=>{});
  sessionToken='';sessionStorage.removeItem('report_session_token');user=null;await session();
};
$('process').onclick=async()=>{const files=[...$('files').files];if(!files.length){status('Selecione ao menos um arquivo Excel.',true);return;}if(!window.XLSX){status('Biblioteca SheetJS indisponível. É necessário acesso à CDN ou uma cópia local da biblioteca.',true);return;}prepared=null;$('publish').disabled=true;$('download').disabled=true;status('Lendo e validando os arquivos...');try{const parts=[];for(const file of files){if(!/\.xlsx?$/i.test(file.name))throw Error('Extensão não suportada: '+file.name);const wb=XLSX.read(await file.arrayBuffer(),{type:'array',cellDates:true});let best=null;for(const sheet of wb.SheetNames){const matrix=XLSX.utils.sheet_to_json(wb.Sheets[sheet],{header:1,defval:'',raw:true});try{const parsed=parseSheet(matrix,`${file.name} / ${sheet}`);if(!best||parsed.stats.imported>best.stats.imported)best=parsed;}catch{}}if(!best)throw Error(`Não foi encontrada aba compatível em ${file.name}. Confira cabeçalhos e conjuntos de OS.`);best.stats.createdAt=file.lastModified?new Date(file.lastModified).toLocaleString('pt-BR'):'Indisponível';parts.push(best);}prepared=mergeFiles(parts);if(!prepared.rows.length)throw Error('Nenhuma OS válida encontrada. A publicação foi bloqueada.');$('details').replaceChildren();for(const s of prepared.stats){const tr=document.createElement('tr');for(const v of [s.name,s.sourceRows,s.suspended,s.incompleteOS,s.emptyOS,s.imported,s.maxDate]){const td=document.createElement('td');td.textContent=v;tr.append(td);}$('details').append(tr);}$('summary').textContent=`${prepared.summary.files} arquivo(s) | ${fmt(prepared.summary.sourceRows)} linhas lidas | ${fmt(prepared.summary.suspended)} suspensas | ${fmt(prepared.summary.missingContract)} sem contrato | ${fmt(prepared.summary.incompleteOS)} OS incompletas | ${fmt(prepared.summary.imported)} registros gerados | data máxima: ${prepared.summary.maxDate||'não identificada'}.`;$('download').disabled=false;$('publish').disabled=!user;status('Base preparada. Confira o resumo antes de publicar. A base pública ainda não foi alterada.');}catch(e){prepared=null;status(e.message,true);}};
$('download').onclick=()=>{if(!prepared)return;const blob=new Blob([JSON.stringify(prepared.rows)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='base.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
$('publish').onclick=async()=>{if(!prepared||!user||!window.REPORT_WORKER)return;const yes=confirm(`Substituir a base compartilhada por ${prepared.rows.length} registros? A versão anterior permanecerá no histórico do GitHub.`);if(!yes)return;$('publish').disabled=true;status('Enviando base para publicação...');try{const r=await fetch(window.REPORT_WORKER+'/publish',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+sessionToken},body:JSON.stringify({rows:prepared.rows,summary:prepared.summary,files:prepared.stats})});const body=await r.json().catch(()=>({}));if(!r.ok)throw Error(body.error||'Falha HTTP '+r.status);status(`Publicação confirmada. Commit: ${body.commit||'registrado'}. O GitHub Pages pode levar algum tempo para disponibilizar a nova versão.`);await published();}catch(e){status('Publicação não concluída: '+e.message,true);}finally{$('publish').disabled=!user;}};
await session();await published();
