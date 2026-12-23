'use strict';
const one = selector => document.querySelector(selector);
const menu = one('.hamb');
const topbar = one('.top');
function setNav(open) {
  menu.setAttribute('aria-expanded', String(open));
  topbar.classList.toggle('open',open);
}
topbar.classList.add('enhanced');
menu.onclick = () => setNav(!topbar.classList.contains('open'));
document.addEventListener('click', e => {
  if (!menu.contains(e.target) && (!topbar.contains(e.target) || e.target.closest('a'))) setNav(false);
  for(const group of topbar.querySelectorAll('.fly')) if(!group.contains(e.target)||e.target.closest('a')) group.open=false;
});
document.addEventListener('keydown', e => {
  const expanded=topbar.querySelector('.fly[open]');
  if(e.key==='Escape' && expanded){expanded.open=false;expanded.querySelector('summary').focus();return}
  if(e.key === 'Escape' && topbar.classList.contains('open')) {
    setNav(false);
    menu.focus();
  }
});
topbar.addEventListener('focusout',e=>{
  if(e.relatedTarget&&!topbar.contains(e.relatedTarget)){
    topbar.querySelectorAll('.fly').forEach(item=>item.open=false);
    setNav(false);
  }
});
const printBtn=one('#print');
if(printBtn) {
  printBtn.hidden=false;
  printBtn.onclick=()=>window.print();
}

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const film=one('.screen video');
if (film && reduce.matches){film.autoplay=false;film.pause();}
if(one('#wa')){
 const keys=['modo','sector','tema'];
 const args=new URLSearchParams(location.search);
 function compose(){
  const sector=one('#sector'), topic=one('#tema');
  const purpose=one('#modo').value==='demo'?'coordinar una demostración':'solicitar una consulta personalizada';
  const interest={consultas:'ver cómo consultar personas y empresas',matrices:'adaptar nuestra matriz de riesgo a Argos',senales:'revisar señales de alerta de nuestra actividad',informes:'conocer el informe de debida diligencia'};
  const text='Buen día, quisiera '+purpose+' de Argos'+(sector.value&&sector.value!=='otro'?' para el sector '+sector.selectedOptions[0].text:'')+(interest[topic.value]?', en particular para '+interest[topic.value]:'')+'. ¿Qué horarios tienen disponibles?';
  one('#mensaje').textContent=text;
  one('#wa').href='https://wa.me/584241250468?text='+encodeURIComponent(text);
 }
 keys.forEach(k=>{
  const field=one('#'+k);
  if([...field.options].some(o=>o.value===args.get(k)))field.value=args.get(k);
  field.onchange=compose;
 });
 compose();window.addEventListener('pageshow',compose);
}
