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

// Exportacao sem SVG foreignObject: somente primitivas locais no Canvas.
// Evita canvas contaminado (SecurityError em toBlob no Chromium).
async function exportIframe(frame){
 const doc=frame.contentDocument;
 const page=(frame.getAttribute('src')||'').split('?')[0].split('/').pop();
 const names={'tecnico.html':'Visão técnica','comportamento.html':'Evolução','consulta.html':'Consulta'};
 if(!doc||!names[page])throw Error('Iframe não disponível para exportação.');
 const root=doc.body,win=frame.contentWindow;
 const updated=document.getElementById('dataFreshnessValue')?.textContent?.trim()||'Não informada';
 const bounds=root.getBoundingClientRect();
 const fullWidth=Math.max(root.scrollWidth,doc.documentElement.scrollWidth,frame.clientWidth,1);
 const fullHeight=Math.min(12000,Math.max(root.scrollHeight,doc.documentElement.scrollHeight,300));
 const width=960,scale=width/fullWidth,header=54;
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=Math.ceil(fullHeight*scale+header);
 const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
 ctx.fillStyle='#b3212b';ctx.fillRect(0,0,width,header);
 ctx.fillStyle='#fff';ctx.font='bold 17px Arial';ctx.fillText('QUEBRA DE AGENDA | '+names[page],14,24);
 ctx.font='12px Arial';ctx.fillText('ATUALIZAÇÃO: '+updated,14,43);
 ctx.save();ctx.translate(0,header);ctx.scale(scale,scale);
 const baseX=bounds.left,baseY=bounds.top;
 const hidden=el=>{const st=win.getComputedStyle(el);return st.display==='none'||st.visibility==='hidden'||Number(st.opacity)===0};
 const rgb=c=>c&&c!=='transparent'&&!/^rgba\([^)]*,\s*0(?:\.0+)?\)$/.test(c);
 const box=el=>{const r=el.getBoundingClientRect();return {x:r.left-baseX,y:r.top-baseY,w:r.width,h:r.height}};
 function paint(el){
  if(hidden(el)||el.tagName==='SCRIPT'||el.tagName==='STYLE'||el.tagName==='IFRAME'||el.tagName==='DIALOG')return;
  const st=win.getComputedStyle(el),r=box(el);
  if(r.w<=0||r.h<=0||r.y>fullHeight||r.y+r.h<0)return;
  if(rgb(st.backgroundColor)){ctx.fillStyle=st.backgroundColor;ctx.fillRect(r.x,r.y,r.w,r.h)}
  const bw=parseFloat(st.borderTopWidth)||0;
  if(bw&&st.borderTopStyle!=='none'&&rgb(st.borderTopColor)){ctx.strokeStyle=st.borderTopColor;ctx.lineWidth=Math.min(2,bw);ctx.strokeRect(r.x,r.y,r.w,r.h)}
  const tag=el.tagName.toLowerCase();
  if(tag==='svg'){
   // SVGs locais podem ser rasterizados sem foreignObject, scripts ou recursos externos.
   svgTasks.push({el,r});return;
  }
  if(tag==='canvas'){
   // Canvas externo não é desenhado: pode estar contaminado.
   return;
  }
  if(tag==='input'||tag==='select'||tag==='button'){
   const value=tag==='select'?el.selectedOptions?.[0]?.textContent:(tag==='input'?el.value:el.textContent);
   drawText(value,r,st);return;
  }
  const direct=Array.from(el.childNodes).filter(n=>n.nodeType===3&&n.textContent.trim());
  if(direct.length){
   const text=direct.map(n=>n.textContent.trim()).join(' ');
   drawText(text,r,st);
  }
  for(const child of el.children)paint(child);
 }
 function drawText(value,r,st){
  if(!value)return;
  const size=Math.max(7,Math.min(26,parseFloat(st.fontSize)||12));
  ctx.font=`${st.fontWeight==='bold'||Number(st.fontWeight)>=600?'bold ':''}${size}px Arial`;
  ctx.fillStyle=st.color||'#17263b';ctx.textBaseline='top';
  const lines=String(value).replace(/\s+/g,' ').trim().split(' '),max=Math.max(1,r.w-8);
  let line='',y=r.y+Math.max(0,(r.h-size*1.25)/2);
  for(const word of lines){const next=line?line+' '+word:word;
   if(ctx.measureText(next).width>max&&line){ctx.fillText(line,r.x+4,y,max);y+=size*1.15;line=word;if(y>r.y+r.h-size)break}else line=next;
  }
  if(line&&y<=r.y+r.h)ctx.fillText(line,r.x+4,y,max);
 }
 const svgTasks=[];paint(root);
 // Desenho de primitivas SVG diretamente no Canvas, sem Image/drawImage.
 for(const {el,r} of svgTasks){
  const vb=el.viewBox?.baseVal;
  const sx=vb?.width?r.w/vb.width:1,sy=vb?.height?r.h/vb.height:1;
  ctx.save();ctx.beginPath();ctx.rect(r.x,r.y,r.w,r.h);ctx.clip();ctx.translate(r.x,r.y);ctx.scale(sx,sy);
  if(vb?.width)ctx.translate(-vb.x,-vb.y);
  function svgPaint(node){
   const tag=node.tagName?.toLowerCase();if(!tag)return;
   const style=win.getComputedStyle(node);
   if(style.display==='none'||style.visibility==='hidden')return;
   ctx.save();
   const transform=node.transform?.baseVal?.consolidate()?.matrix;
   if(transform)ctx.transform(transform.a,transform.b,transform.c,transform.d,transform.e,transform.f);
   const fill=style.fill,stroke=style.stroke;
   const num=(key,def=0)=>parseFloat(node.getAttribute(key))||def;
   ctx.beginPath();let drawn=true;
   if(tag==='rect')ctx.rect(num('x'),num('y'),num('width'),num('height'));
   else if(tag==='line'){ctx.moveTo(num('x1'),num('y1'));ctx.lineTo(num('x2'),num('y2'))}
   else if(tag==='circle'){ctx.arc(num('cx'),num('cy'),num('r'),0,Math.PI*2)}
   else if(tag==='ellipse'){ctx.ellipse(num('cx'),num('cy'),num('rx'),num('ry'),0,0,Math.PI*2)}
   else if(tag==='polyline'||tag==='polygon'){
    const pts=Array.from(node.points||[]);
    pts.forEach((pt,i)=>i?ctx.lineTo(pt.x,pt.y):ctx.moveTo(pt.x,pt.y));if(tag==='polygon')ctx.closePath();
   }else if(tag==='path'){
    try{const path=new Path2D(node.getAttribute('d')||'');if(fill!=='none'){ctx.fillStyle=fill;ctx.fill(path)}if(stroke!=='none'){ctx.strokeStyle=stroke;ctx.lineWidth=parseFloat(style.strokeWidth)||1;ctx.stroke(path)}}catch(e){}
    drawn=false;
   }else if(tag==='text'||tag==='tspan'){
    const size=parseFloat(style.fontSize)||12;
    ctx.font=`${style.fontWeight} ${size}px Arial`;ctx.fillStyle=fill==='none'?style.color:fill;
    // SVG text-anchor must be honored; otherwise Pareto labels invade bars.
    const anchor=node.getAttribute('text-anchor')||style.textAnchor||'start';
    ctx.textAlign=anchor==='end'?'right':anchor==='middle'?'center':'left';
    ctx.textBaseline='alphabetic';
    const value=Array.from(node.childNodes).filter(n=>n.nodeType===3).map(n=>n.textContent).join('')||(!node.querySelector('tspan')?node.textContent:'');
    ctx.fillText(value,num('x'),num('y'));
    drawn=false;
   }else drawn=false;
   if(drawn){if(fill&&fill!=='none'){ctx.fillStyle=fill;ctx.fill()}if(stroke&&stroke!=='none'){ctx.strokeStyle=stroke;ctx.lineWidth=parseFloat(style.strokeWidth)||1;ctx.stroke()}}
   if(tag!=='text')for(const child of node.children)svgPaint(child);
   ctx.restore();
  }
  svgPaint(el);ctx.restore();
 }
 ctx.restore();
 const blob=await new Promise((resolve,reject)=>{try{canvas.toBlob(resolve,'image/png')}catch(e){reject(e)}});
 if(!blob)throw Error('Falha ao gerar PNG.');
 downloadImage(blob,page.replace('.html',''));
}
function downloadImage(blob,name){const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='Quebra_Agenda_'+name+'_'+new Date().toISOString().replace(/[:.]/g,'-')+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),10000)}
