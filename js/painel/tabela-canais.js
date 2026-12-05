import{metrics,colorClass}from'./metricas.js';import{headerHtml}from'./colunas.js';
export const LOCAL=['Agente Autorizado','Canais Exclusivos Empresas','Lojas Próprias','Porta Porta Indireto','Porta Porta Exclusivo','Varejo','Outros','Não Informado'];
export const REMOTE=['Ativo','Canais Eletrônicos','DAC','Receptivo'];
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/\s+/g,' ').trim();
export function channelName(name){const n=norm(name);return[...LOCAL,...REMOTE].find(x=>norm(x)===n)||({'CANAIS EXCLUSIVO EMPRESAS':'Canais Exclusivos Empresas','LOJAS PROPRIAS':'Lojas Próprias','NAO INFORMADO':'Não Informado'}[n])||'Outros'}
export function renderChannels(el,rows,cols,segment){
 const grouped=new Map();
 for(const r of rows){const ch=channelName(r.channel);let group=grouped.get(ch);if(!group){group=new Map();grouped.set(ch,group)}
  for(const key of ['TOTAL',`UF:${r.uf}`,`SG:${r.uf}:${r.sigla}`]){let bucket=group.get(key);if(!bucket){bucket=[];group.set(key,bucket)}bucket.push(r)}
 }
 const cell=(ch,i)=>`<tr class="channel-alt-${i%2}"><td class="row-label">${ch}</td>${cols.map((c,i)=>{const m=metrics(grouped.get(ch)?.get(c.key)||[]);return`<td class="${i===0?'total-col ':''}${c.kind==='uf'?'uf ':''}${colorClass(m)}"><div class="metric-cell"><span class="${m.rota===0?'muted-zero':''}">${m.rota}</span><span class="${m.finalizada===0?'muted-zero':''}">${m.finalizada}</span><span class="${m.breaks===0?'muted-zero':''}">${m.breaks}</span><span class="${m.qb===0?'muted-zero':''}">${Math.round(m.qb)}%</span></div></td>`}).join('')}</tr>`;
 const group=(label,list)=>`<tr class="channel-group channel-alt-${label==='LOCAIS'?1:0}"><td class="row-label">${label}</td>${cols.map((c,i)=>`<td class="${i===0?'total-col ':''}${c.kind==='uf'?'uf ':''}"></td>`).join('')}</tr>`+list.map(cell).join('');
 el.innerHTML=headerHtml(cols,segment)+`<tbody>${group('LOCAIS',LOCAL)}${group('REMOTOS',REMOTE)}</tbody>`;
}
