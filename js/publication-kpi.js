// Fonte oficial: data/publication.json, sem sessao e sem localStorage.
const element=document.getElementById('dataFreshnessValue');
const timeFormat=new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
export function displayPublication(meta){
 const iso=meta?.maxSourceModifiedAt;
 const time=typeof iso==='string'?Date.parse(iso):NaN;
 if(!Number.isFinite(time))throw Error('maxSourceModifiedAt invalido');
 const computed=timeFormat.format(new Date(time)).replace(',','');
 // Formato unico pronto para exibir; ISO continua sendo o valor de auditoria.
 const ready=meta.dataAtualizacao;
 if(ready&&ready!==computed)console.warn('Data formatada divergente do ISO; prevalece ISO',ready,computed);
 if(element){element.textContent=ready===computed?ready:computed;element.title='Fonte: data/publication.json';}
 return computed;
}
export async function refreshPublication(){
 if(!element)return;
 const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),5000);
 try{
  const url=new URL('data/publication.json',document.baseURI);url.searchParams.set('v',String(Date.now()));
  const res=await fetch(url.href,{cache:'no-store',signal:controller.signal});
  if(!res.ok)throw Error('HTTP '+res.status);
  const meta=await res.json();displayPublication(meta);
 }catch(error){
  element.textContent='Não informada';element.title='Erro ao consultar publication.json: '+error.message;
  console.error('DATA ATUALIZACAO: falha na leitura do JSON publico',error);
 }finally{clearTimeout(timer)}
}
window.addEventListener('report-publication-updated',()=>{void refreshPublication()});
void refreshPublication();
