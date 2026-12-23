(()=>{
const el=id=>document.getElementById(id);
const form=el('reviewForm'), result=el('summary6');
const fields=[...form.querySelectorAll('fieldset')];
function progress(){
 const count=form.querySelectorAll('input:checked').length;
 el('done').textContent=count+' de 13 respondidas';
 form.querySelector('progress').value=count;
 el('reviewHint').textContent=count===13?'Ya puede ver su diagnóstico.':'Complete las preguntas del paso para avanzar.';
 return count;
}
const bounds=[0,5,9,13], titles=[...form.querySelectorAll('h2')];
let stage=0;
const next=form.querySelector('[type=submit]');
function paint(move){
 titles.forEach((h,i)=>h.hidden=i!==stage);
 fields.forEach((field,i)=>field.hidden=i<bounds[stage]||i>=bounds[stage+1]);
 el('stage7').textContent='Paso '+(stage+1)+' de 3';
 el('back7').hidden=!stage;
 next.textContent=stage===2?'Ver mi diagnóstico':'Continuar';
 progress();
 if(move){titles[stage].tabIndex=-1;titles[stage].focus({preventScroll:true});el('stage7').scrollIntoView({block:'start'})}
}
el('back7').onclick=()=>{stage--;paint(true)};
form.onchange=progress;
paint(false);
function list(id,items){
 const ul=el(id);ul.replaceChildren();
 for(const item of new Set(items)){const li=document.createElement('li');li.textContent=item;ul.append(li)}
}
function jump(node){
 node.querySelector('h1').focus({preventScroll:true});
 node.scrollIntoView({block:'start'});
}
form.onsubmit=e=>{
 e.preventDefault();
 const answered=progress();
 const missing=fields.findIndex((f,i)=>i<bounds[stage+1]&&!f.querySelector(':checked'));
 if(missing>=0){
   const first=missing<5?0:missing<9?1:2;
   if(stage!==first){stage=first;paint(false)}
   el('reviewHint').textContent='Falta responder la pregunta '+(missing+1)+'.';
   fields[missing].querySelector('input').focus({preventScroll:true});
   fields[missing].scrollIntoView({block:'center'});return;
 }
 if(stage<2){stage++;paint(true);return}
 const data=fields.map(f=>({value:Number(f.querySelector(':checked')?.value??2),...f.dataset}));
 const gap=Math.round(data.reduce((s,x)=>s+x.value,0)*100/26);
 const critical=data.slice(0,5).filter(x=>x.value===2).length;
 const level=gap>=60||critical>=3?2:gap>=30?1:0;
 const ring=result.querySelector('.circle6');
 ring.style.setProperty('--shade',['#126b50','#936008','#b22c3e'][level]);
 ring.style.setProperty('--arc',gap+'%');
 el('band').textContent=['Bajo','Moderado','Alto'][level];
 el('finding').textContent=['Su proceso tiene una base sólida','Hay revisiones que conviene reforzar','Priorice las brechas de su proceso'][level];
 el('counts').textContent=gap+' % de brecha · '+answered+' respuestas'+(critical>=3?' · '+critical+' brechas completas en gestión':'');
 const dimensions=[['Gestión de cumplimiento',[0,1,3,4]],['Debida diligencia',[5,6,7,12]],['Matriz y seguimiento',[2,8,9]],['Evidencia y trazabilidad',[10,11]]];
 const panel=el('dimensions11');
 panel.replaceChildren();
 for(const [label,indices] of dimensions){
   const count=indices.filter(i=>data[i].value===0).length;
   const row=document.createElement('div');
   const bar=document.createElement('meter');
   bar.min=0;bar.max=indices.length;bar.value=count;bar.setAttribute('aria-label',label);
   const caption=document.createElement('span');
   caption.textContent=count+' de '+indices.length+' prácticas completas';
   row.append(label,bar,caption);panel.append(row);
 }
 const gaps=data.filter(x=>x.value).sort((a,b)=>b.value-a.value);
 list('services6',gaps.length?gaps.slice(0,4).map(x=>x.service):['Revisar cómo integrar su matriz actual en Argos y reunir las evidencias de cada consulta.']);
 list('actions6',gaps.length?gaps.map(x=>x.tip):['Elija un expediente reciente y compruebe cuánto tarda en recuperar la evidencia de su revisión.']);
 form.hidden=true;result.hidden=false;jump(result);
};
el('edit6').onclick=()=>{result.hidden=true;form.hidden=false;stage=0;paint(true)};
el('pdf6').onclick=()=>window.print();
})();
