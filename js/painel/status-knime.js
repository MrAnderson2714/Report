// Reproducao das expressoes do no KNIME (expressions.txt).
export const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().trim();
export function knimeStatus(x){
 const sa=norm(x['Status da Atividade']),mf=norm(x['Motivo de Fechamento Externo']),raw=String(x.id_baixa??'').trim(),st=norm(x.id_status);
 const id=st==='0'||st==='NAO EXECUTADA'||st==='NAO EXECUTADO'?0:st==='1'||st==='EXECUTADA'||st==='EXECUTADO'?1:null;
 let status;
 if(/CANCELAD.*|.*LIBERAD.*/.test(mf)&&sa==='CANCELADO'&&!raw)status='CANCELADA';
 else if(sa==='PENDENTE'&&!raw)status='PENDENTE';
 else if(id===null&&(sa==='INICIADO'||sa==='EM ROTA'))status='EM CAMPO';
 else if(sa==='NAO CONCLUIDO'||id===0)status='LIBERADA';
 else if(sa==='CONCLUIDO'||id===1||mf.startsWith('EXECUTADO'))status='FINALIZADA';
 else if(sa==='CANCELADO')status='CANCELADA';
 else status=sa||'ROTA';
 const desatrelada=sa==='NAO CONCLUIDO'&&!raw;
 const baixa=desatrelada?'DES':raw;
 const quebra=status==='LIBERADA'&&(sa==='NAO CONCLUIDO'||id===0);
 return{status,desatrelada,baixa,quebra,indicadorQuebra:quebra?1:status==='FINALIZADA'||(mf.includes('LIBERAD')&&sa==='CANCELADO')?0:null,motivoTratamento:quebra?'COM QUEBRA DE AGENDA':status==='FINALIZADA'?'SEM QUEBRA DE AGENDA':null};
}
