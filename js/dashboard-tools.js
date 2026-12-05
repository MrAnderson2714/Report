const frame=document.getElementById('dashboardFrame');
const themeButton=document.getElementById('toggleTheme');
const exportButton=document.getElementById('exportPng');
let dark=localStorage.getItem('report-theme')==='dark';
function applyTheme(){document.body.classList.toggle('dark-theme',dark);themeButton.setAttribute('aria-pressed',String(dark));themeButton.textContent=dark?'☀️ Modo claro':'🌙 Modo escuro';try{frame.contentDocument?.body.classList.toggle('dark-theme',dark)}catch(e){console.warn('Tema do painel:',e)}}
themeButton.addEventListener('click',()=>{dark=!dark;localStorage.setItem('report-theme',dark?'dark':'light');applyTheme()});
frame.addEventListener('load',applyTheme);applyTheme();
// Offline capture using SVG foreignObject; inline computed styles for a self-contained snapshot.
async function exportFullDashboard(){
 if(!frame.contentDocument||!frame.contentWindow)throw Error('Abra o painel na mesma origem para exportar.');
 const doc=frame.contentDocument;
 if(!frame.getAttribute('src')?.includes('painel.html'))throw Error('Selecione Painel geral antes de exportar.');
 const tables=[...doc.querySelectorAll('table')].filter(t=>t.offsetWidth&&t.rows.length);
 if(tables.length<4)throw Error('As quatro tabelas ainda não foram carregadas.');
 const width=Math.ceil(Math.max(...tables.map(t=>t.scrollWidth),doc.body.scrollWidth,1200))+40;
 const copy=doc.body.cloneNode(true);copy.querySelectorAll('script,iframe,button,select,input').forEach(e=>e.remove());
 copy.style.cssText=`display:block;width:${width}px;min-width:${width}px;height:auto;overflow:visible;margin:0;padding:18px;background:${dark?'#15191f':'#eef1f4'};`;
 const sourceElements=[doc.body,...doc.body.querySelectorAll('*')];const clonedElements=[copy,...copy.querySelectorAll('*')];
 // For controls removed above, style mapping is handled by traversal before removal instead.
 const live=doc.body.cloneNode(true);const pairs=[[doc.body,live]];
 for(let i=0;i<pairs.length;i++){const [orig,clone]=pairs[i];const style=frame.contentWindow.getComputedStyle(orig);clone.setAttribute('style',[...style].map(k=>`${k}:${style.getPropertyValue(k)};`).join(''));for(let j=0;j<orig.children.length;j++)pairs.push([orig.children[j],clone.children[j]])}
 live.querySelectorAll('script,iframe,button,select,input').forEach(e=>e.remove());
 live.style.cssText=`width:${width}px;min-width:${width}px;height:auto;max-height:none;overflow:visible;padding:18px;box-sizing:border-box;background:${dark?'#15191f':'#eef1f4'};`;
 live.querySelectorAll('*').forEach(e=>{if(e.style.overflowX==='auto'||e.style.overflowX==='scroll'){e.style.overflow='visible';e.style.width='max-content';e.style.maxWidth='none'}});
 const height=Math.ceil(Math.max(live.scrollHeight,doc.body.scrollHeight))+40;
 if(width*height>75000000)throw Error('Imagem muito grande para o navegador. Recolha cidades ou exporte com menos colunas.');
 const serialized=new XMLSerializer().serializeToString(live);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="width:${width}px;height:${height}px">${serialized}</div></foreignObject></svg>`;
 const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
 try{const image=new Image();image.src=url;await image.decode();const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;const ctx=canvas.getContext('2d');ctx.fillStyle=dark?'#15191f':'#eef1f4';ctx.fillRect(0,0,width,height);ctx.drawImage(image,0,0);const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error('O navegador não permitiu converter a captura para PNG.');const link=document.createElement('a');const fileUrl=URL.createObjectURL(blob);link.href=fileUrl;link.download=`Quebra_Agenda_${new Date().toISOString().replace(/[:.]/g,'-')}.png`;link.click();setTimeout(()=>URL.revokeObjectURL(fileUrl),5000)}finally{URL.revokeObjectURL(url)}
}
exportButton.addEventListener('click',async()=>{exportButton.disabled=true;const original=exportButton.textContent;exportButton.textContent='Gerando PNG...';try{await exportFullDashboard()}catch(e){alert(`Não foi possível exportar: ${e.message}`)}finally{exportButton.disabled=false;exportButton.textContent=original}});
