// Injeta o CSS sem modificar painel.html, preservando o carregamento existente.
export function apply188(){
 if(document.querySelector('link[data-painel-188]'))return;
 const link=document.createElement('link');link.rel='stylesheet';link.href='css/painel/ajustes188.css?v=1.8.12';link.dataset.painel188='';document.head.append(link);
}
export function normalizeDescription(value){
 return String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/\s+/g,' ').trim();
}
export function escapeHtml(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
