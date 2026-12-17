// Agrupamento sem duplicar o volume de OS: apenas rotulos distintos.
export function breakChannels(rows){return [...new Set(rows.filter(r=>r.isBreak).map(r=>String(r.channel||'Não Informado').trim()||'Não Informado'))].sort((a,b)=>a.localeCompare(b,'pt-BR'));}
export function channelMatches(row,channel){return !channel||(String(row.channel||'Não Informado').trim()||'Não Informado')===channel;}
