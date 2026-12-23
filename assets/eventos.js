// El sitio funciona sin receptor. Solo emite eventos locales con permiso de medición.
(()=>{
 const page=location.pathname.split('/').pop().replace(/\.html$/,'')||'index';
 function measure(event){
   let consent;
   try{consent=JSON.parse(localStorage.getItem('argos.preferencias.v1'))}catch{return}
   if(!consent?.stats||consent.expires<=Date.now())return;
   const detail={event,page};
   window.dispatchEvent(new CustomEvent('argos:medicion',{detail}));
   const endpoint=document.querySelector('meta[name="argos-medicion"]')?.content;
   if(endpoint&&/^\/[^/]/.test(endpoint)&&new URL(endpoint,location.origin).origin===location.origin){
     fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',body:JSON.stringify(detail),keepalive:true}).catch(()=>{});
   }
 }
 measure('visita');
 document.addEventListener('click',e=>{
   const a=e.target.closest('a');
   if(!a)return;
   if(a.hostname==='wa.me')measure('clic_whatsapp');
   else if(a.pathname.endsWith('/contacto.html'))measure('abrir_contacto');
   else if(a.pathname.endsWith('.pdf'))measure('abrir_documento');
   else if(a.protocol==='mailto:')measure('clic_correo');
 });
 const form=document.querySelector('#reviewForm');
 if(form){
   form.addEventListener('change',()=>measure('iniciar_diagnostico'),{once:true});
   const result=document.querySelector('#summary6');
   new MutationObserver(()=>{if(!result.hidden)measure('completar_diagnostico')}).observe(result,{attributes:true,attributeFilter:['hidden']});
 }
 document.querySelectorAll('video').forEach(v=>{
  v.addEventListener('playing',()=>measure('video_iniciado'),{once:true});
  function finish(){if(v.duration&&v.currentTime/v.duration>=.95){measure('video_95');v.removeEventListener('timeupdate',finish)}}
  v.addEventListener('timeupdate',finish);
 });
})();
