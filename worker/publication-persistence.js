/** Persistencia atomica para integrar ao POST /publish do Worker OAuth existente.
 * Chamar SOMENTE apos autenticar e autorizar a sessao e validar rows.
 * env.GITHUB_TOKEN e segredo no Worker; nunca enviar ao navegador.
 */
export function validatePublicationMetadata(meta, login) {
 if (!meta || meta.schemaVersion !== 1 || !Array.isArray(meta.files) || !meta.files.length || meta.files.length > 100) throw Error('Metadados ausentes');
 if (typeof login !== 'string' || !/^[A-Za-z0-9-]{1,39}$/.test(login)) throw Error('Login invalido');
 const files=meta.files.map(f=>{
  if(typeof f.name!=='string'||f.name.length>255||!/^Atividades.*\.xlsx?$/i.test(f.name))throw Error('Nome de origem invalido');
  if(typeof f.sourceModifiedAt!=='string'||!/^\d{4}-\d{2}-\d{2}T/.test(f.sourceModifiedAt))throw Error('Data de origem invalida');
  const t=Date.parse(f.sourceModifiedAt);if(!Number.isFinite(t)||t<=0||new Date(t).toISOString()!==f.sourceModifiedAt)throw Error('Timestamp invalido');
  return {name:f.name,sourceModifiedAt:f.sourceModifiedAt};
 });
 const max=new Date(Math.max(...files.map(f=>Date.parse(f.sourceModifiedAt)))).toISOString();
 if(meta.maxSourceModifiedAt!==max)throw Error('Data maxima inconsistente');
 return {schemaVersion:1,maxSourceModifiedAt:max,files,publishedBy:login,publishedAt:new Date().toISOString()};
}
export async function commitBaseAndPublication({token,owner,repo,branch='main',rows,metadata,login}) {
 if(!token||!owner||!repo||!Array.isArray(rows))throw Error('Parametros de publicacao invalidos');
 const publication=validatePublicationMetadata(metadata,login);
 const url=`https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
 const headers={Authorization:`Bearer ${token}`,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','Content-Type':'application/json'};
 async function api(path,method='GET',body){const res=await fetch(url+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body)});const json=await res.json().catch(()=>({}));if(!res.ok)throw Error(`GitHub ${res.status}: ${json.message||'erro'}`);return json;}
 const ref=await api(`/git/ref/heads/${encodeURIComponent(branch)}`);
 const parent=ref.object.sha;const commit=await api(`/git/commits/${parent}`);
 const tree=await api('/git/trees','POST',{base_tree:commit.tree.sha,tree:[
 {path:'data/base.json',mode:'100644',type:'blob',content:JSON.stringify(rows)},
 {path:'data/publication.json',mode:'100644',type:'blob',content:JSON.stringify(publication,null,2)+'\n'}
 ]});
 const next=await api('/git/commits','POST',{message:'Atualizar base operacional e data de origem',tree:tree.sha,parents:[parent]});
 await api(`/git/refs/heads/${encodeURIComponent(branch)}`,'PATCH',{sha:next.sha,force:false});
 return {commit:next.sha,metadataPublished:true};
}
