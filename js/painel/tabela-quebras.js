import{breakRanking}from'./metricas.js';
import{headerHtml}from'./colunas.js';
import{apply188,normalizeDescription,escapeHtml}from'./ajustes188.js';
export function renderBreaks(el,rows,cols,segment){
 apply188();
 const data=cols.map(c=>breakRanking(rows.filter(c.test)).slice(0,12));
 const first=data[0]||[];
 const labels=first.map(x=>normalizeDescription(x.description||`CODIGO ${x.code}`));
 const desc=`<div class="break-list">${labels.map(text=>`<span class="break-description" title="${escapeHtml(text)}">${escapeHtml(text)}</span>`).join('')}</div>`;
 const cells=data.map((list,i)=>`<td class="${i===0?'total-col ':''}${cols[i].kind==='uf'?'uf ':''}"><div class="break-list">${list.map(x=>`<span class="break-item ${x.responsible?.includes('TECN')?'technical':x.responsible?.includes('COMERCIAL')?'commercial':'other'}" title="${escapeHtml(normalizeDescription(x.description))}">${escapeHtml(x.code)} [${x.count}]</span>`).join('')}</div></td>`).join('');
 const header=headerHtml(cols,segment).replace('>INDICADOR</th>','>INDICADOR<br><small>QUEBRA [VOLUME]</small></th>');
 el.innerHTML=header+`<tbody><tr><td class="row-label break-descriptions">${desc}</td>${cells}</tr></tbody>`;
}
