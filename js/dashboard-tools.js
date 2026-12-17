const frame=document.getElementById('dashboardFrame');
const themeButton=document.getElementById('toggleTheme');
const exportButton=document.getElementById('exportPng');
let dark=localStorage.getItem('report-theme')==='dark';
function applyTheme(){document.body.classList.toggle('dark-theme',dark);themeButton.setAttribute('aria-pressed',String(dark));themeButton.textContent=dark?'☀️':'🌙';try{frame.contentDocument?.body.classList.toggle('dark-theme',dark);frame.contentDocument?.body.classList.toggle('dark',dark)}catch(e){console.warn('Tema do painel:',e)}}
themeButton.addEventListener('click',()=>{dark=!dark;localStorage.setItem('report-theme',dark?'dark':'light');applyTheme()});
frame.addEventListener('load',applyTheme);applyTheme();
import{exportDashboard}from'./dashboard-export.js?v=1.8.26';
exportButton.addEventListener('click',async()=>{exportButton.disabled=true;const original=exportButton.textContent;exportButton.textContent='Gerando PNG...';try{await exportDashboard(frame)}catch(e){alert(`Não foi possível exportar: ${e.message}`)}finally{exportButton.disabled=false;exportButton.textContent=original}});
