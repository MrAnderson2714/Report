/* Importador tolerante a ordem, colunas extras, acentos e cabecalhos deslocados. */
export const OUTPUT_FIELDS=['Login do Técnico','Data','Status da Atividade','Motivo de Fechamento Externo','Intervalo de Tempo','Tipo de Atividade','Contrato','Habilidade de Trabalho','Tempo de Reserva da Atividade','Categorias da Capacidade','Código IBGE','Segmentação','Produto','Recurso Pai','IMED','nr_atividade','numero_os','id_os','id_status','id_baixa','dsc_baixa'];
const clean=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
const aliases={
'Login do Técnico':['login do tecnico','login tecnico','login do recurso'],
'Data':['data','data da atividade','data agenda','data da agenda'],
'Status da Atividade':['status da atividade','situacao da atividade'],
'Motivo de Fechamento Externo':['motivo de fechamento externo'],
'Intervalo de Tempo':['intervalo de tempo','janela de atendimento'],
'Tipo de Atividade':['tipo de atividade'],
'Contrato':['contrato','nr contrato','numero do contrato'],
'Habilidade de Trabalho':['habilidade de trabalho'],
'Tempo de Reserva da Atividade':['tempo de reserva da atividade'],
'Categorias da Capacidade':['categorias da capacidade','categoria da capacidade'],
'Código IBGE':['codigo ibge','cod ibge','cd ibge'],
'Segmentação':['segmentacao','segmento'],
'Produto':['produto','produtos'],
'Recurso Pai':['recurso pai','recurso-pai'],
'IMED':['imed','imediata','os imediata'],
};
const osAliases={numero_os:['numero da os','numero os','nr os','n da os','numero da o s'],id_os:['tipo os','tipo da os','tipo de os'],id_status:['status da os','status os'],id_baixa:['cod de baixa','codigo de baixa','cod baixa','codigo baixa']};
const canonical=(s)=>clean(s);
function osHeader(h){const n=clean(h); const match=String(h??'').match(/(?:\s|_|-|\.)+(10|[1-9])\s*\*?\s*$/);if(!match)return null; const index=Number(match[1]);const root=n.replace(/(?:10|[1-9])$/,'');for(const [field,terms] of Object.entries(osAliases)){if(terms.some(t=>clean(t)===root))return {field,index};}return null;}
function findHeader(rows){let best={score:-1,index:-1,fields:{},os:{}};for(let i=0;i<Math.min(30,rows.length);i++){const fields={},os={};(rows[i]||[]).forEach((value,col)=>{const h=clean(value);for(const [field,names] of Object.entries(aliases))if(names.some(n=>clean(n)===h))fields[field]=col;const found=osHeader(value);if(found)(os[found.index]??={})[found.field]=col;});const score=Object.keys(fields).length+Object.values(os).reduce((a,x)=>a+Object.keys(x).length,0);if(score>best.score)best={score,index:i,fields,os};}return best;}
const blank=v=>v===null||v===undefined||String(v).trim()==='';
const str=v=>blank(v)?'':String(v).trim();
const numstr=v=>str(v).replace(/\.0$/,'');
const code=v=>{const m=numstr(v).match(/^([0-9]+)(?:\s*[-–]\s*.*)?$/);return m?m[1]:'';};
function dateText(v){if(v instanceof Date&&!Number.isNaN(v.getTime()))return v.toISOString().slice(0,10);if(typeof v==='number'&&v>20000&&v<100000){const d=new Date(Math.round((v-25569)*86400000));return d.toISOString().slice(0,10);}const t=str(v);const m=t.match(/^(\d{2})\/(\d{2})\/(\d{2}|\d{4})$/);if(m)return `${m[3].length===2?'20'+m[3]:m[3]}-${m[2]}-${m[1]}`;return t;}
function statusImed(v){const t=clean(v);return ['s','sim','1','true','imediata'].includes(t)?'S':'N';}
export function parseSheet(matrix,source='arquivo.xlsx'){
const h=findHeader(matrix);const required=['Contrato','Status da Atividade','Data'];const missing=required.filter(x=>h.fields[x]===undefined);if(!Object.keys(h.os).length)missing.push('conjuntos Cód de Baixa / Número da O.S / Status da O.S / Tipo O.S (1 a 10)');if(missing.length)throw Error(`${source}: cabeçalhos obrigatórios ausentes: ${missing.join(', ')}`);
const rows=[],stats={name:source,headerLine:h.index+1,sourceRows:0,suspended:0,missingContract:0,emptyOS:0,incompleteOS:0,imported:0,maxDate:'',warnings:[],createdAt:null};
for(let i=h.index+1;i<matrix.length;i++){const line=matrix[i];if(!line||line.every(blank))continue;stats.sourceRows++;const get=f=>line[h.fields[f]];if(clean(get('Status da Atividade'))==='suspenso'){stats.suspended++;continue;}if(blank(get('Contrato'))){stats.missingContract++;continue;}const common={};for(const f of Object.keys(aliases))common[f]=f==='Data'?dateText(get(f)):str(get(f));common.IMED=statusImed(get('IMED'));if(common.Data>stats.maxDate)stats.maxDate=common.Data;
let valid=0;for(let n=1;n<=10;n++){const cols=h.os[n];if(!cols)continue;const getOS=f=>cols[f]===undefined?'':str(line[cols[f]]);const os=code(getOS('numero_os')),tipo=code(getOS('id_os')),status=getOS('id_status'),baixa=code(getOS('id_baixa'));if([os,tipo,status,baixa].every(blank))continue;if(blank(os)||blank(tipo)){stats.incompleteOS++;continue;}const record={...common,nr_atividade:n,numero_os:numstr(os),id_os:numstr(tipo),id_status:status,id_baixa:baixa,dsc_baixa:''};rows.push(record);valid++;}if(!valid)stats.emptyOS++;}
stats.imported=rows.length;return {rows,stats};}
export function mergeFiles(parts){const rows=parts.flatMap(p=>p.rows);const stats=parts.map(p=>p.stats);return {rows,stats,summary:{files:stats.length,sourceRows:stats.reduce((s,x)=>s+x.sourceRows,0),suspended:stats.reduce((s,x)=>s+x.suspended,0),missingContract:stats.reduce((s,x)=>s+(x.missingContract||0),0),incompleteOS:stats.reduce((s,x)=>s+x.incompleteOS,0),emptyOS:stats.reduce((s,x)=>s+x.emptyOS,0),imported:rows.length,maxDate:stats.map(x=>x.maxDate).sort().at(-1)||''}};}
export function deduplicateForMetrics(rows){const selected=new Map();for(const r of rows){const key=`${numstr(r.Contrato)}|${numstr(r.numero_os)}`;const old=selected.get(key);if(!old||(old.IMED==='S'&&r.IMED!=='S'))selected.set(key,r);}return [...selected.values()];}
export function eligibleForBreak(rows){return deduplicateForMetrics(rows).filter(r=>r.IMED!=='S');}
export function isBreak(r){const code=clean(r.id_baixa);return Boolean(code)&&code!=='409';}
export function breakMetrics(rows){const eligible=eligibleForBreak(rows);const breaks=eligible.filter(isBreak);return {os:eligible.length,quebra:breaks.length,percentual:eligible.length?100*breaks.length/eligible.length:0};}
export function migrationAllowed(r,hasAgenda,products=[]){if(String(r.id_os)!=='24')return true;if(hasAgenda)return true;const segment=clean(r.NM_SEGMENTO_MUNICIPIO);const byActivity=clean(r['Tipo de Atividade'])===clean('INST GPON - INST CABO');const byCapacity=clean(r['Categorias da Capacidade']).includes(clean('Classe 15'));const hasHfc=products.some(p=>['INTERNET','FONE'].includes(String(p.DSC_TIPO_PRODUTO_ATUAL).toUpperCase())&&String(p.DSC_MEIO_FISICO_ATUAL).toUpperCase()==='HFC');const hasGpon=products.some(p=>['INTERNET','FONE'].includes(String(p.DSC_TIPO_PRODUTO_ATUAL).toUpperCase())&&String(p.DSC_MEIO_FISICO_ATUAL).toUpperCase()==='GPON');return !segment.includes('gpon')&&(byActivity||byCapacity||(hasHfc&&hasGpon));}
