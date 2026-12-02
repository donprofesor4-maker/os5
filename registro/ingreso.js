(()=>{'use strict';
const key='donprofesor.os5.alumno';
addEventListener('DOMContentLoaded',()=>{
const dialog=document.createElement('dialog');
dialog.innerHTML='<form><h2>Bienvenido a OS5</h2><p>Escribe tu nombre antes de comenzar.</p><label>Tu nombre y apellido<input name="nombre" required minlength="2" maxlength="80" autocomplete="off" placeholder="Nombre y apellido"></label><button>Entrar</button></form>';
const style=document.createElement('style');style.textContent='dialog.os5-ingreso{border:0;border-radius:22px;padding:32px;width:min(440px,80vw);background:white;color:#193b60;font:18px Arial;z-index:2147483647}dialog.os5-ingreso::backdrop{background:#132c50dd}dialog.os5-ingreso input{display:block;box-sizing:border-box;width:100%;padding:14px;margin:12px 0 20px;font:inherit;border:2px solid #9ab5d1;border-radius:12px}dialog.os5-ingreso button{padding:14px;border:0;border-radius:12px;background:#225d9a;color:white;font:inherit;cursor:pointer}.os5-persona{position:fixed;bottom:65px;right:12px;z-index:100000;background:white;color:#193b60;padding:10px;border-radius:12px;font:14px Arial}.os5-persona button{margin-left:10px;cursor:pointer}';document.head.append(style);dialog.className='os5-ingreso';document.body.append(dialog);
const badge=document.createElement('aside');badge.className='os5-persona';badge.hidden=true;const name=document.createElement('strong'),change=document.createElement('button');change.textContent='Cambiar alumno';badge.append(name,change);document.body.append(badge);
function showName(value){name.textContent=value;badge.hidden=false}
change.onclick=()=>{dialog.querySelector('input').value='';dialog.showModal()};dialog.addEventListener('cancel',e=>e.preventDefault());
dialog.querySelector('form').onsubmit=e=>{e.preventDefault();const value=dialog.querySelector('input').value.trim().replace(/\s+/g,' ');if(value.length<2)return;try{sessionStorage.setItem(key,value)}catch{}showName(value);dialog.close()};
let active='';try{active=sessionStorage.getItem(key)||''}catch{}
if(document.body.dataset.os5Entrada==='principal'||!active)dialog.showModal();else showName(active);
});
})();
