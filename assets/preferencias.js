(()=>{
 const key='argos.preferencias.v1';
 const url=new URL('../legal/cookies.html',document.currentScript.src).href;
 const dialog=document.createElement('dialog');
 dialog.className='consentBox';
 dialog.setAttribute('aria-labelledby','privacyTitle');
 dialog.innerHTML='<h2 id="privacyTitle">Preferencias de privacidad</h2><p>Puede usar la web sin seguimiento opcional. La medición y la publicidad están inactivas en esta versión.</p><label><input type="checkbox" disabled checked> Guardar su elección en este navegador</label><label><input type="checkbox" id="statsChoice"> Medición de visitas</label><label><input type="checkbox" id="adsChoice"> Publicidad</label><p><a href="'+url+'">Política de cookies</a></p><div><button data-pref="none">Rechazar opcionales</button><button data-pref="all">Aceptar todas</button><button data-pref="custom">Guardar selección</button><button data-pref="exit">Cerrar</button></div>';
 document.body.append(dialog);
 const button=document.createElement('button');
 button.className='preferencesLink';button.textContent='Preferencias de cookies';
 (document.querySelector('footer .base,footer .in,footer')||document.body).append(button);
 const stats=dialog.querySelector('#statsChoice'),ads=dialog.querySelector('#adsChoice');
 function open(){
   let saved={};
   try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
   stats.checked=saved.stats===true;ads.checked=saved.ads===true;
   dialog.showModal();
 }
 try{const old=JSON.parse(localStorage.getItem(key));if(old&&!(old.expires>Date.now()))localStorage.removeItem(key)}catch{}
 button.onclick=open;
 document.querySelectorAll('[data-choices]').forEach(b=>b.onclick=open);
 dialog.querySelectorAll('button').forEach(b=>b.onclick=()=>{
   const action=b.dataset.pref;
   if(action!=='exit'){
     const choice={expires:Date.now()+180*86400000,stats:action==='all'||(action==='custom'&&stats.checked),ads:action==='all'||(action==='custom'&&ads.checked)};
     try{localStorage.setItem(key,JSON.stringify(choice));button.textContent='Preferencias guardadas · Cambiar'}catch{button.textContent='Preferencias sin guardar · Reintentar'}
   }
   dialog.close();
 });
})();
