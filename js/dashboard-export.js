// Render native table cells directly on a clean canvas. No foreignObject, no external images.
export async function exportDashboard(frame){
 const doc=frame.contentDocument;
 if(!doc)throw Error('O iframe ainda não está disponível.');
 if(!frame.getAttribute('src')?.includes('painel.html'))return exportIframe(frame);
 const tables=['summaryTable','channelTable','responsibilityTable','breakTable'].map(id=>doc.getElementById(id));
 if(tables.some(t=>!t||t.rows.length<2))throw Error('Aguarde o carregamento das quatro tabelas.');
 const win=frame.contentWindow,scale=1.5,pad=14;
 const updated=document.getElementById('dataFreshnessValue')?.textContent?.trim()||'Não informada';
 const model=tables.map(table=>{
  const head=table.querySelector('thead tr');const n=head?.cells.length||0;
  const widths=Array.from({length:n},(_,i)=>i===0?128:51); // largura ampliada e mesma grade nas quatro tabelas
  const rows=[...table.querySelectorAll('tr')].map(tr=>({cells:[...tr.cells],height:tr.classList.contains('channel-group')?24:tr.closest('thead')?29:tr.querySelector('.metric-cell')?39:tr.querySelector('.break-list')?Math.max(24,Math.max(0,...[...tr.querySelectorAll('.break-list')].map(list=>list.children.length))*18+6):26}));
  return{table,rows,widths,width:widths.reduce((a,b)=>a+b,0)};
 });
 const width=Math.ceil(Math.max(...model.map(m=>m.width))+pad*2);
 const height=Math.ceil(pad*2+model.reduce((a,m)=>a+44+m.rows.reduce((sum,r)=>sum+r.height,0)+14,0));
 if(width*height*scale*scale>85000000)throw Error('Imagem excede o limite do navegador. Recolha cidades para reduzir a largura.');
 const canvas=document.createElement('canvas');canvas.width=Math.ceil(width*scale);canvas.height=Math.ceil(height*scale);
 const ctx=canvas.getContext('2d',{alpha:false});ctx.scale(scale,scale);
 const dark=doc.body.classList.contains('dark-theme');ctx.fillStyle=dark?'#15191f':'#eef1f4';ctx.fillRect(0,0,width,height);
 function text(t,x,y,w,h,color,size=10,bold=false,align='center'){
  ctx.fillStyle=color;ctx.font=`${bold?'700':'400'} ${size}px Arial`;ctx.textAlign=align;ctx.textBaseline='middle';
  const max=Math.max(2,w-10);let str=String(t||'').trim();if(ctx.measureText(str).width>max){const original=str;let lo=0,hi=original.length;while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(ctx.measureText(original.slice(0,mid)+'...').width<=max)lo=mid;else hi=mid-1}str=lo?original.slice(0,lo).trimEnd()+'...':'...'}ctx.fillText(str,align==='left'?x+5:align==='right'?x+w-5:x+w/2,y+h/2);
 }
 function bg(element,fallback){const c=win.getComputedStyle(element).backgroundColor;return c&&c!=='rgba(0, 0, 0, 0)'&&c!=='transparent'?c:fallback}
 function cell(x,y,w,h,fill){ctx.fillStyle=fill;ctx.fillRect(x,y,w,h);ctx.strokeStyle=dark?'#5b6674':'#c5ccd4';ctx.lineWidth=.7;ctx.strokeRect(x+.35,y+.35,w-.7,h-.7)}
 let y=pad;
 const titles=['RESUMO OPERACIONAL','% QUEBRA POR CANAL','RESPONSABILIDADE DA QUEBRA','TOTAL DE QUEBRAS'];
 for(let index=0;index<model.length;index++){
  const m=model[index];ctx.fillStyle=dark?'#303b49':'#ffffff';ctx.fillRect(pad,y,m.width,38);text(titles[index],pad+5,y,m.width-10,38,dark?'#fff':'#af272f',12,true,'left');if(index===0)text('ATUALIZAÇÃO: '+updated,pad+5,y,m.width-10,38,dark?'#fff':'#af272f',11,true,'right');y+=44;
  for(const row of m.rows){let x=pad;let col=0;for(const td of row.cells){const span=Math.max(1,td.colSpan||1);const w=m.widths.slice(col,col+span).reduce((a,b)=>a+b,0);const fallback=dark?'#27313e':'#fff';const fill=bg(td,fallback);cell(x,y,w,row.height,fill);
    const computed=win.getComputedStyle(td);const foreground=td.classList.contains('good')||td.classList.contains('warn')||td.classList.contains('bad')?'#171717':computed.color;
    const metric=td.querySelector('.metric-cell');const list=td.querySelectorAll('.break-item');
    if(metric){const values=[...metric.children].map(el=>el.textContent);for(let k=0;k<values.length;k++){const qx=x+(k%2)*w/2,qy=y+Math.floor(k/2)*row.height/2;text(values[k],qx,qy,w/2,row.height/2,values[k].trim()==='0'||values[k].trim()==='0%'?'#929ca7':foreground,index===1?7.5:8,index!==1)}}
    else if(td.classList.contains('break-descriptions')){const descriptions=[...td.querySelectorAll('.break-description')];descriptions.forEach((el,k)=>{const ly=y+k*17;if(ly+17>y+row.height)return;text(el.textContent,x+2,ly,w-4,17,foreground,9,false,'left')})}
    else if(list.length){list.forEach((el,k)=>{const ly=y+k*17;if(ly+17>y+row.height)return;ctx.fillStyle=bg(el,fill);ctx.fillRect(x+1,ly+1,w-2,16);text(el.textContent,x+1,ly,w-2,17,'#171717',9,false,'center')})}
    else text(td.textContent,x,y,w,row.height,foreground,td.closest('thead')?9:10,td.closest('thead')!==null||col===0,col===0?'left':'center');
    x+=w;col+=span;
  }y+=row.height;}y+=14;
 }
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error('O navegador não conseguiu gerar o PNG.');
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`Quebra_Agenda_${new Date().toISOString().replace(/[:.]/g,'-')}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);
}

// Exportacao compacta dos demais iframes. O SVG preserva os graficos SVG
// existentes; o navegador rasteriza uma copia sem alterar a tela atual.
async function exportIframe(frame){
 const doc=frame.contentDocument;
 const page=(frame.getAttribute('src')||'').split('?')[0].split('/').pop();
 const names={'tecnico.html':'Visão técnica','comportamento.html':'Evolução','consulta.html':'Consulta'};
 if(!names[page])throw Error('Iframe não reconhecido.');
 const updated=document.getElementById('dataFreshnessValue')?.textContent?.trim()||'Não informada';
 const root=doc.body;
 const width=960;
 const copy=root.cloneNode(true);
 // Retira apenas elementos de interface que não pertencem ao relatório.
 copy.querySelectorAll('script,iframe,dialog').forEach(e=>e.remove());
 const source=[root,...root.querySelectorAll('*')];
 const target=[copy,...copy.querySelectorAll('*')];
 const view=frame.contentWindow;
 for(let i=0;i<Math.min(source.length,target.length);i++){
   const a=source[i],b=target[i];
   const st=view.getComputedStyle(a);
   const css=['color','background-color','font-family','font-size','font-weight','line-height','padding','margin','border','border-radius','display','grid-template-columns','gap','align-items','justify-content','width','max-width','height','min-height','overflow','text-align','white-space'];
   b.setAttribute('style',css.map(k=>k+':'+st.getPropertyValue(k)).join(';'));
   if(a instanceof view.HTMLInputElement)b.setAttribute('value',a.value);
   if(a instanceof view.HTMLSelectElement){const opt=b.querySelectorAll('option');opt.forEach((o,j)=>o.selected=j===a.selectedIndex)}
 }
 copy.style.cssText+=';width:'+width+'px;max-width:'+width+'px;height:auto;overflow:visible;box-sizing:border-box;';
 const shell=doc.createElement('div');shell.style.cssText='width:'+width+'px;background:#fff;color:#14223b;font:13px Arial;padding:0;margin:0;';
 const head=doc.createElement('div');head.style.cssText='background:#b3212b;color:#fff;padding:15px 18px;font:bold 16px Arial;display:flex;justify-content:space-between;';
 const left=doc.createElement('span');left.textContent='QUEBRA DE AGENDA | '+names[page];
 const right=doc.createElement('span');right.textContent='ATUALIZAÇÃO: '+updated;
 head.append(left,right);shell.append(head,copy);
 // Medicao fora da tela para manter graficos e tabela completos.
 const host=doc.createElement('div');host.style.cssText='position:absolute;left:-20000px;top:0;width:'+width+'px;pointer-events:none;';host.append(shell);doc.body.append(host);
 try{
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const height=Math.min(12000,Math.max(300,Math.ceil(shell.scrollHeight)));
  const xml=new XMLSerializer().serializeToString(shell);
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml">'+xml+'</div></foreignObject></svg>';
  const img=new Image();const src=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
  try{
   await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(Error('Falha ao renderizar a captura.'));img.src=src});
   const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
   const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,width,height);ctx.drawImage(img,0,0);
   const blob=await new Promise(r=>canvas.toBlob(r,'image/png'));
   if(!blob)throw Error('O navegador bloqueou a captura.');
   downloadImage(blob,page.replace('.html',''));
  }finally{URL.revokeObjectURL(src)}
 }finally{host.remove()}
}
function downloadImage(blob,name){const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='Quebra_Agenda_'+name+'_'+new Date().toISOString().replace(/[:.]/g,'-')+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),10000)}
