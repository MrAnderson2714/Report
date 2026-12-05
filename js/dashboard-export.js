// Render native table cells directly on a clean canvas. No foreignObject, no external images.
export async function exportDashboard(frame){
 const doc=frame.contentDocument;
 if(!doc||!frame.getAttribute('src')?.includes('painel.html'))throw Error('Selecione Painel geral antes de exportar.');
 const tables=['summaryTable','channelTable','responsibilityTable','breakTable'].map(id=>doc.getElementById(id));
 if(tables.some(t=>!t||t.rows.length<2))throw Error('Aguarde o carregamento das quatro tabelas.');
 const win=frame.contentWindow,scale=1.5,pad=20;
 const updated=document.getElementById('dataFreshnessValue')?.textContent?.trim()||'Não informada';
 const model=tables.map(table=>{
  const head=table.querySelector('thead tr');const n=head?.cells.length||0;
  const widths=Array.from({length:n},(_,i)=>i===0?(table.id==='breakTable'?280:160):43);
  if(table.id==='breakTable'){const descriptions=[...table.querySelectorAll('.break-description')].map(el=>el.textContent.trim());widths[0]=Math.max(280,Math.ceil(Math.max(0,...descriptions.map(t=>t.length))*6.5+16))}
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
  const max=Math.max(2,w-5);let str=String(t||'').trim();while(str.length>1&&ctx.measureText(str).width>max)str=str.slice(0,-2)+'…';ctx.fillText(str,align==='left'?x+5:align==='right'?x+w-5:x+w/2,y+h/2);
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
    if(metric){const values=[...metric.children].map(el=>el.textContent);for(let k=0;k<values.length;k++){const qx=x+(k%2)*w/2,qy=y+Math.floor(k/2)*row.height/2;text(values[k],qx,qy,w/2,row.height/2,values[k].trim()==='0'||values[k].trim()==='0%'?'#929ca7':foreground,8,true)}}
    else if(td.classList.contains('break-descriptions')){const descriptions=[...td.querySelectorAll('.break-description')];descriptions.forEach((el,k)=>{const ly=y+k*17;if(ly+17>y+row.height)return;text(el.textContent,x+2,ly,w-4,17,foreground,9,false,'left')})}
    else if(list.length){list.forEach((el,k)=>{const ly=y+k*17;if(ly+17>y+row.height)return;ctx.fillStyle=bg(el,fill);ctx.fillRect(x+1,ly+1,w-2,16);text(el.textContent,x+1,ly,w-2,17,'#171717',9,false,'center')})}
    else text(td.textContent,x,y,w,row.height,foreground,td.closest('thead')?9:10,td.closest('thead')!==null||col===0,col===0?'left':'center');
    x+=w;col+=span;
  }y+=row.height;}y+=14;
 }
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error('O navegador não conseguiu gerar o PNG.');
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`Quebra_Agenda_${new Date().toISOString().replace(/[:.]/g,'-')}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);
}
