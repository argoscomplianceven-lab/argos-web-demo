const cases = {
  clientes: {
    title: 'Un cliente solicita abrir una cuenta',
    story: 'Una empresa quiere abrir una cuenta y su representante entrega los documentos. ¿Cómo comprueba su equipo quién firma y si una noticia corresponde a esa empresa?',
    subject: 'La empresa que solicita la apertura',
    identity: 'Compare el nombre y el RIF de la empresa con los documentos de apertura.',
    relation: 'Identifique a quien firma, revise sus facultades y distinga a los accionistas que figuran en los documentos.',
    source: 'Una noticia menciona una empresa de nombre parecido, pero dedicada a otra actividad.',
    contrast: 'Compare el RIF, la actividad y la ubicación con los datos de la empresa solicitante.',
    factors: 'Actividad declarada, ubicación y canal de vinculación del cliente.',
    decision: 'Antes de abrir la cuenta, deje constancia de lo que verificó y de los datos que faltan.',
    reason: 'La empresa declaró una actividad distinta de la que figura en uno de los documentos aportados.'
  },
  empleados: {
    title: 'Un empleado asume nuevas responsabilidades',
    story: 'Un empleado pasará a autorizar pagos. Su nombre aparece en una publicación oficial. ¿Qué necesita confirmar antes de actualizar el expediente?',
    subject: 'La persona que asumirá la autorización de pagos',
    identity: 'Contraste el nombre completo y el documento de identidad con el expediente laboral.',
    relation: 'Compruebe la fecha del cambio, las facultades del cargo y el alcance de la autorización.',
    source: 'Una gaceta recoge un nombramiento a nombre de una persona que comparte los dos apellidos del empleado.',
    contrast: 'Revise los identificadores disponibles y las fechas del nombramiento antes de asociarlo al empleado.',
    factors: 'Responsabilidades del cargo, acceso a fondos y facultades para autorizar pagos.',
    decision: 'Documente la revisión y remita las dudas al responsable del cambio de funciones.',
    reason: 'La nueva función incluye autorización de pagos y aún falta confirmar el alcance de esa facultad.'
  },
  proveedores: {
    title: 'Un proveedor cambia la cuenta de cobro',
    story: 'El proveedor pide pagar la próxima factura a otra empresa. ¿Cómo identifica al destinatario y comprueba que el cambio está autorizado?',
    subject: 'El proveedor contratado y la empresa que recibirá el pago',
    identity: 'Identifique por separado al proveedor y al titular de la nueva cuenta.',
    relation: 'Solicite respaldo de la relación entre ambas empresas y confirme la instrucción por un canal conocido.',
    source: 'Una noticia menciona una empresa cuyo nombre coincide parcialmente con el de la receptora del pago.',
    contrast: 'Compare los identificadores de la empresa mencionada con los de la titular de la cuenta.',
    factors: 'Servicio contratado, ubicación del receptor y participación de terceros en el pago.',
    decision: 'Documente el cambio solicitado y lo que sigue pendiente antes de decidir sobre el pago.',
    reason: 'Se solicitó pagar a un tercero y queda pendiente acreditar su relación con el proveedor.'
  }
};
const dialog = document.querySelector('dialog');
const params = new URLSearchParams(location.search);
let role = Object.hasOwn(cases,params.get('caso')) ? params.get('caso') : 'clientes';
let current = Number(document.body.dataset.card);
function choose(value){
  role=value;
  document.querySelectorAll('[data-role]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.role===role)));
  document.querySelector('#story').textContent=cases[role].story;
  document.querySelector('#case').textContent=cases[role].title;
  if(dialog.open)openCard(current);
}
function openCard(i){
  current=i;
  const player=dialog.querySelector('video');
  if(player && i!==0){player.pause();player.hidden=true;}
  if(i===0){
    if(player)player.hidden=false;
    else dialog.querySelector('h2').insertAdjacentHTML('afterend','<video class="argos-video" controls playsinline preload="metadata" poster="../assets/que-es-argos.jpg" aria-label="Conozca Argos en 44 segundos" src="../assets/que-es-argos.mp4"><track kind="subtitles" srclang="es" label="Español · Resumen visual" src="../assets/que-es-argos.vtt"><a href="../assets/que-es-argos.mp4">Abrir video</a></video>');
  }
  const c=cases[role];
  const cards=[
    ['De la consulta al informe',c.story,{'Identificar':c.identity,'Contrastar':c.contrast,'Documentar':c.decision}],
    ['¿A quién va a consultar?',c.subject,{'Identidad':c.identity,'Vínculo y facultades':c.relation,'Expediente':c.decision}],
    ['¿Qué dicen las fuentes?',c.source,{'Sanciones':'Compare los identificadores de la lista con los del expediente. Un nombre similar requiere revisión.','Gacetas':'Revise el cargo, el organismo y la fecha que constan en la publicación.','Prensa':c.contrast,'TSJ':'Compruebe en qué condición intervino la persona y qué decidió el tribunal.'}],
    ['Su metodología en Argos','La revisión parte de la matriz que utiliza su organización.',{'Matriz actual':'Revise qué criterios utiliza hoy su equipo para evaluar a sus '+role+'.','Factores del caso':c.factors,'Aplicación':'Identifique con su equipo qué datos respaldan cada criterio y cuáles necesitan actualización.'}],
    ['¿La coincidencia corresponde a la misma persona?',c.source,{'Contraste':c.contrast,'Si faltan datos':'Registre la duda y solicite la información necesaria antes de atribuir la mención.','Decisión':c.decision}],
    ['Informe de evaluación','Ejemplo ficticio de una evaluación de '+role+'.',{'Sujeto':c.subject,'Resultado':'Moderado en la escala ilustrativa bajo, moderado y alto. '+c.reason,'Cobertura':'El informe identifica las fuentes revisadas, la fecha y los datos que no pudieron contrastarse.','Decisión':c.decision}]
  ];
  const [title,summary,items]=cards[i];
  dialog.querySelector('h2').textContent=title;
  dialog.querySelector('p').textContent=summary;
  const nav=dialog.querySelector('nav');
  nav.replaceChildren();
  for(const [name,text] of Object.entries(items)){
    const b=document.createElement('button');
    b.textContent=name;
    b.onclick=()=>{for(const el of nav.children) el.setAttribute('aria-pressed',String(b===el));document.querySelector('#detail').textContent=text};
    nav.append(b);
  }
  nav.firstChild.click();
  document.querySelector('#demo').href='https://wa.me/584241250468?text='+encodeURIComponent('Hola, quisiera una demostración de Argos para la revisión de '+role+'. Me interesa el caso «'+c.title+'».');
  document.querySelector('#link').href=(i+1)+'.html?caso='+role;
  if(!dialog.open)dialog.showModal();
}
document.querySelectorAll('[data-role]').forEach(b=>b.onclick=()=>choose(b.dataset.role));
dialog.addEventListener('close',()=>dialog.querySelector('video')?.pause());
dialog.addEventListener('close',()=>history.replaceState(null,'','./?caso='+role));
choose(role);
if(current>=0)openCard(current);
