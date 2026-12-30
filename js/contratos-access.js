const button=document.getElementById('contratosTab');
const frame=document.getElementById('dashboardFrame');
const token=()=>sessionStorage.getItem('report_session_token')||'';
async function verify(){let allowed=false;try{const cfg=await(await fetch('config.json',{cache:'no-store'})).json();if(token()){const r=await fetch(String(cfg.workerUrl).replace(/\/$/,'')+'/session',{headers:{Authorization:'Bearer '+token()},cache:'no-store'});if(r.ok){const v=await r.json();allowed===false&&(allowed=!!v.authorized)}}}catch{}button.disabled=!allowed;button.setAttribute('aria-disabled',String(!allowed));button.title=allowed?'Consultar contratos':'Entre com GitHub para acessar Contratos';if(!allowed&&frame.src.includes('contratos.html'))document.querySelector('[data-view="painel.html"]')?.click();return allowed}
button.addEventListener('click',async e=>{if(!(await verify())){e.preventDefault();e.stopImmediatePropagation()}} ,true);
window.addEventListener('storage',verify);document.getElementById('logout')?.addEventListener('click',()=>{button.disabled=true;button.setAttribute('aria-disabled','true')},true);
verify();setInterval(verify,60000);
