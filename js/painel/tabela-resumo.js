import{metrics,colorClass}from'./metricas.js';
import{headerHtml}from'./colunas.js';
import{pct,int}from'./formatters.js';
import{apply188}from'./ajustes188.js';
export function renderSummary(el,rows,cols,segment){
 apply188();
 const data=cols.map(c=>metrics(rows.filter(c.test)));
 const defs=[['ROTA','rota',int],['FINALIZADA','finalizada',int],['LIBERADA + DESATRELADA','liberadaDesatrelada',int],['CANCELADA','cancelada',int],['EM CAMPO','campo',int],['PENDENTE','pendente',int],['PREVISÃO','previsao',int],['% PRODUTIVIDADE','prod',pct],['% QUEBRA','qb',pct]];
 el.innerHTML=headerHtml(cols,segment)+`<tbody>${defs.map(([label,key,fmt])=>`<tr class="${key==='qb'?'break-row':key==='rota'?'highlight-rota':key==='finalizada'?'highlight-finalizada':key==='liberadaDesatrelada'?'highlight-liberada':'summary-normal'}"><td class="row-label">${label}</td>${data.map((m,i)=>`<td class="${i===0?'total-col ':''}${cols[i].kind==='uf'?'uf ':''}${key==='qb'?colorClass(m):''}"><span class="${Number(m[key])===0?'muted-zero':''}">${fmt(m[key])}</span></td>`).join('')}</tr>`).join('')}</tbody>`;
}
