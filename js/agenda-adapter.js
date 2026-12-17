// Compatibilidade com agenda agrupada por contrato e ORDENS[].
export function flattenAgenda(agenda=[]){
 if(!Array.isArray(agenda))throw Error('agenda deve ser uma lista');
 return agenda.flatMap(item=>{
  if(!item||typeof item!=='object')return [];
  if(!Array.isArray(item.ORDENS))return item.NR_ORDEM_SERVICO!=null?[item]:[];
  return item.ORDENS.filter(order=>order&&order.NR_ORDEM_SERVICO!=null).map(order=>({NR_CONTRATO:item.NR_CONTRATO,...order}));
 });
}
