export function statusOf(r){if(r.derivedStatus)return r.derivedStatus;const s=String(r.status??'');if(s.includes('DESATREL'))return'DESATRELADA';if(s.includes('LIBER'))return'LIBERADA';if(s.includes('CANCEL'))return'CANCELADA';if(s.includes('CAMPO')||s.includes('INICIAD')||s.includes('EXECUCAO'))return'EM CAMPO';if(s.includes('PEND')||s.includes('AGUARD'))return'PENDENTE';if(s.includes('FINAL')||s.includes('CONCLU')||s.includes('COMPLET'))return'FINALIZADA';return'ROTA'}export function metrics(rows){
 const unique=list=>new Set(list.map(r=>String(r.contract??'').trim()).filter(Boolean)).size;
 const byStatus=name=>rows.filter(r=>statusOf(r)===name);
 const finalRows=byStatus('FINALIZADA');
 const m={rota:unique(rows),finalizada:unique(finalRows),liberada:unique(byStatus('LIBERADA')),desatrelada:unique(byStatus('DESATRELADA')),cancelada:unique(byStatus('CANCELADA')),campo:unique(byStatus('EM CAMPO')),pendente:unique(byStatus('PENDENTE'))};
 // Cada contrato entra uma vez em LIBERADA + DESATRELADA, mesmo com varias OS.
 m.liberadaDesatrelada=unique(rows.filter(r=>['LIBERADA','DESATRELADA'].includes(statusOf(r))));
 // A quebra continua em OS distintas, apos deduplicacao Contrato + OS.
 const osKey=r=>`${String(r.contract??'').trim()}|${String(r.os??'').trim()}`;
 const osDistinct=list=>new Set(list.map(osKey)).size;
 m.breaks=osDistinct(rows.filter(r=>(r.breakCount??(r.isBreak===true||(!('isBreak' in r)&&['LIBERADA','DESATRELADA'].includes(statusOf(r)))?1:0))>0));
 m.finalizadaOS=osDistinct(finalRows);
 m.immediateFinalized=unique(rows.filter(r=>r.immediateFinalized));
 m.previsao=unique(rows.filter(r=>['FINALIZADA','EM CAMPO','PENDENTE'].includes(statusOf(r))));
 m.prod=m.rota?100*m.previsao/m.rota:0;
 m.qb=(m.finalizadaOS+m.breaks)?100*m.breaks/(m.finalizadaOS+m.breaks):0;
 return m;
}
export function colorClass(m){return!m.rota?'empty':m.qb>=25?'bad':m.qb>=20?'warn':'good'}export function responsibilities(rows){const broken=rows.filter(r=>(r.breakCount??(r.isBreak===true||(!("isBreak" in r)&&["LIBERADA","DESATRELADA"].includes(statusOf(r)))?1:0))>0),out={TECNICA:0,COMERCIAL:0,OUTROS:0,total:broken.length};for(const r of broken){const k=r.responsible.includes('TECN')?'TECNICA':r.responsible.includes('COMERCIAL')?'COMERCIAL':'OUTROS';out[k]++}return out}export function breakRanking(rows){const map=new Map;for(const r of rows.filter(x=>(x.breakCount??(x.isBreak===true||(!("isBreak" in x)&&["LIBERADA","DESATRELADA"].includes(statusOf(x)))?1:0))>0)){const k=`${r.low}|${r.description}`,v=map.get(k)||{code:r.low||'S/C',description:r.description,responsible:r.responsible,count:0};v.count++;map.set(k,v)}return[...map.values()].sort((a,b)=>b.count-a.count||a.code.localeCompare(b.code))}
