
const cards=[["Conozca Argos","De la consulta<br>al informe","¿Cómo se documenta una decisión?","Siga la revisión de un proveedor, desde la identificación de la empresa hasta el informe que conserva su equipo.","Identificar al proveedor|Consultar las fuentes|Evaluar y documentar","La empresa figura en el contrato con su razón social, el equipo toma ese dato como punto de partida.|El equipo revisa las menciones encontradas y contrasta los identificadores disponibles.|Con la matriz de su organización, el equipo evalúa el riesgo y guarda el informe en el expediente."],["Debida diligencia","¿A quién está<br>contratando?","Personas y empresas","Consulte a la empresa y a las personas vinculadas que identifique en sus documentos.","Empresa|Representante|Accionista","Use la razón social del proveedor para iniciar la consulta.|Contraste el nombre y el documento de quien firma el contrato con los datos de la consulta.|Consulte por separado al accionista identificado en los documentos societarios."],["Fuentes de consulta","¿Dónde aparece<br>su proveedor?","Fuentes de consulta","Revise cada mención en su contexto antes de incorporarla a la evaluación.","Sanciones|Gacetas|Noticias|TSJ","Compare los identificadores publicados con los del expediente.|Revise el cargo y la fecha de una designación publicada en Gaceta Oficial.|Contraste la fecha de la noticia, la fuente y el papel que se atribuye a la empresa.|Lea en qué calidad intervino la empresa y qué decidió el tribunal."],["Su metodología en Argos","Su matriz<br>en Argos","Su metodología en Argos","Le acompañamos a adaptar su matriz a la plataforma según las características de su organización y las exigencias de su sector.","Metodología|Criterios|Evaluación","Partimos de la matriz que utiliza su equipo y de las guías aplicables a su sector.|Revisamos con usted qué factores corresponden al tipo de proveedor que evalúa.|Su equipo aplica los criterios acordados para determinar el nivel de riesgo del proveedor."],["Señales de alerta","¿Qué merece<br>otra revisión?","Señales de alerta","Una mención en prensa puede requerir una revisión más amplia. Explore qué conviene comprobar.","Mención|Contraste|Decisión","Una noticia menciona a una empresa con un nombre similar al del proveedor.|Compare la razón social, la localidad y otros datos disponibles antes de atribuirle la noticia.|Si los datos son insuficientes, documente la duda y solicite información adicional."],["Informe de evaluación","El respaldo de<br>su decisión","Informe de evaluación","Conserve en el expediente las fuentes revisadas, los hallazgos y el nivel de riesgo obtenido con su matriz.","Sujeto|Hallazgos|Nivel de riesgo","El informe identifica a la persona o empresa consultada.|Su equipo puede revisar qué fuentes sustentan los hallazgos de la consulta.|En este ejemplo ficticio la matriz del emisor indica riesgo moderado, la decisión corresponde a su organización."]];
function openCard(i){
 const dialog=document.querySelector('dialog'),card=cards[i],nav=dialog.querySelector('nav');
 dialog.querySelector('h2').textContent=card[2];
 dialog.querySelector('p').textContent=card[3];
 nav.replaceChildren();
 card[4].split('|').forEach((name,j)=>{
 const button=document.createElement('button');
 button.textContent=name;
 button.onclick=()=>{for(const option of nav.children)option.setAttribute('aria-pressed',option===button);document.querySelector('#detail').textContent=card[5].split('|')[j]};
 nav.append(button);
 });
 document.querySelector('#demo').href='https://wa.me/584241250468?text='+encodeURIComponent('Hola, quisiera una demostración de Argos sobre «'+card[0]+'».');
 document.querySelector('#link').href=slugs[i]+'.html';
 nav.firstChild.click();dialog.showModal();
}

const slugs=["conozca-argos", "debida-diligencia", "fuentes", "metodologia", "alertas", "informe"];
const active=Number(document.body.dataset.card);
if(active>=0)openCard(active);
document.querySelector('dialog').addEventListener('close',()=>{
 if(active>=0)history.replaceState(null,'','./');
});
