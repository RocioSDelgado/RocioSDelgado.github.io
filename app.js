const projects=[
['FrameFlow','frameflow','Herramienta de producción audiovisual','TypeScript,HTML Video,WebVTT,File API','¿Se puede revisar una pista de subtítulos sin salir del navegador?','En producción e-learning, un desfase de milisegundos cambia la lectura. FrameFlow reúne edición, reproducción y revisión en una misma pantalla. Los archivos se procesan en el dispositivo y se pueden exportar como SRT o VTT.','Activa Solo incidencias. Corrige el inicio del segundo subtítulo a 00:00:03.000 y comprueba el informe. También puedes abrir tu propio vídeo.'],
['CyberCase','cybercase','Simulación narrativa de ciberseguridad','TypeScript,Web Audio,SVG,LocalStorage','¿Cómo enseñar a reconocer un riesgo antes de tomar una decisión?','En una guardia ficticia de un estudio e-learning, cada incidente se resuelve buscando una prueba y eligiendo cómo actuar. Diseñé siete casos con puntuación independiente para la evidencia y la respuesta, tres desenlaces y un informe final.','Abre el expediente, consulta los mensajes y el manual. Marca la evidencia clave antes de confirmar tu decisión.'],
['Questline','questline','Juego de aprendizaje personalizable','TypeScript,SVG,LocalStorage,Node.js · tests','¿Cómo convertir mis apuntes en un juego que me ayude a repasar?','Combiné videojuegos y formación digital en un mapa de cinco islas. Los errores alimentan una lista de repaso y cada misión guarda la mejor marca. La experiencia se calcula a partir de esos resultados para evitar puntos duplicados.','Completa la primera misión o abre Crear ruta y carga el ejemplo de edición audiovisual para jugar con otro temario.'],
['Checkpoint','checkpoint','Biblioteca de videojuegos · Proyecto final de DAW','PHP,MySQL,JavaScript,Bootstrap','¿Cómo guardar un juego en varias listas sin perder de vista el progreso?','Separé el estado de cada título de sus listas personales. El modelo relacional conecta juegos y plataformas. La demo conserva los cambios en el navegador y permite explorar 100 juegos de 24 plataformas.','Busca Hollow Knight, márcalo como completado y añádelo a Favoritos. En la vista Todos solo aparecerá una vez.'],
['UNFORGIVEN','unforgiven','Registro y consulta de usuarios','PHP,MySQLi,JavaScript,HTML','¿Qué ocurre si un correo es válido pero ya está registrado?','En el ejercicio original, PHP comprueba el formato y consulta MySQL antes del alta. La demo reproduce ambas comprobaciones con datos ficticios de sesión y conserva los campos cuando hay que corregir un duplicado.','Pulsa Registrarse, Rellenar ejemplo y Suscribirse. Repite el alta para ver cómo se resuelve un correo duplicado.'],
['SamsungDevES','samsung','Validación accesible de formularios','JavaScript,DOM,HTML,CSS','¿Y si la clave cambia después de confirmarla?','La versión revisada compara los dos campos en cuanto cambia la clave. Los avisos se asocian a sus controles y, al enviar, el foco pasa al primer error para facilitar la corrección con el teclado.','Rellena el ejemplo y borra un carácter de la clave. La confirmación detectará el cambio al instante.'],
['Black Heart Festival','festival','Diseño interactivo y recuperación web · 2015','Flash CS6,ActionScript,SVG,JavaScript','¿Cómo volver a recorrer una web creada para Flash?','Laura Mateos del Pozo y yo desarrollamos la web original en 2015. La adaptación recupera las diez escenas en SVG, el vídeo y una galería controlada con JavaScript. Algunas animaciones y enlaces originales no están activos.','Explora las fotos de la galería o abre + Info para reproducir el vídeo del proyecto.']
];
const $=s=>document.querySelector(s), tabs=$('#tabs'),card=$('#project'),modal=$('#demo'),frame=$('#demo iframe');
const repositories = {
  frameflow: 'FrameFlow',
  cybercase: 'CyberCase',
  questline: 'Questline',
  checkpoint: 'Checkpoint',
  unforgiven: 'LaboratorioFinalDev',
  samsung: 'SamsungDevES',
  festival: 'black-heart-festival-2015',
};
function projectURL(slug){return slug+'/index.html'}
const scalePreview=new ResizeObserver(([entry])=>{
 const preview=entry.target.querySelector('iframe');
 if(preview)preview.style.transform='scale('+entry.target.clientWidth/1100+')';
});
projects.forEach(([name],i)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>select(i);tabs.append(b)});
function select(i){
 scalePreview.disconnect();
 [...tabs.children].forEach((el,j)=>el.setAttribute('aria-pressed',j===i));
 const [name,slug,sub,tech,question,desc,guide]=projects[i];
 const url=projectURL(slug);
 const github="https://github.com/RocioSDelgado/"+repositories[slug];
 card.innerHTML=`<div class="shot"><div class="screen"><iframe title="Vista previa de ${name}" src="${url}" tabindex="-1" aria-hidden="true" loading="lazy" inert></iframe><button class="preview" aria-label="Probar ${name}"></button></div></div>
 <div class="case"><b>${sub}</b><h3>${name}</h3><div class="tags">${tech.split(',').map(t=>'<span>'+t+'</span>').join('')}</div>
 <h4>${question}</h4><p>${desc}</p><details><summary>Qué probar en la demo</summary><p>${guide}</p></details>
 <div class="actions"><button class="primary launch"><svg viewBox="0 0 24 24"><path d="M6 4v16l13-8z"/></svg>Probar aplicación</button><a class="secondary" href="${github}" target="_blank" rel="noopener noreferrer" aria-label="Ver código de ${name} en GitHub (nueva pestaña)"><svg viewBox="0 0 24 24"><path d="M8 21v-3c-4 1-4-2-6-3m14 6v-4c0-1-.3-1.6-1-2 4-.5 6-2 6-6 0-1.4-.5-2.6-1.5-3.5.3-1 .4-2.4-.2-3.5-1.7 0-3.3 1-4 1.6a15 15 0 0 0-6.6 0C8 3 6.4 2 4.7 2c-.6 1.1-.5 2.5-.2 3.5C3.5 6.4 3 7.6 3 9c0 4 2 5.5 6 6-.7.4-1 1-1 2v1"/></svg>Ver código en GitHub</a></div></div>`;
 scalePreview.observe(card.querySelector(".screen"));
 for(const el of card.querySelectorAll('button'))el.onclick=()=>{
  $('#title').textContent=name;frame.src=url;modal.showModal();document.body.style.overflow='hidden';
 };
}
select(0);
$('#close').onclick=()=>modal.close();
modal.onclose=()=>{frame.src='about:blank';const preview=card.querySelector('iframe');preview.src=preview.getAttribute('src');document.body.style.overflow=''};
const menu=$('#menu');
function toggle(open){menu.setAttribute('aria-expanded',open);$('#links').classList.toggle('open',open)}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true');
$('nav').addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggle(false);if(modal.open)modal.close()}});
window.addEventListener('message',e=>{if(e.source===frame.contentWindow&&e.data==='back')modal.close()});
function current(){const i=projects.findIndex(p=>p[1]===location.hash.slice(1));if(i>=0){select(i);$('#proyectos').scrollIntoView()} }
current();window.onhashchange=current;
const observer=new IntersectionObserver(items=>items.forEach(item=>{if(item.isIntersecting)document.querySelectorAll('.links a').forEach(a=>a.classList.toggle('active',a.hash==='#'+item.target.id))}),{rootMargin:'-25% 0px -65% 0px'});
document.querySelectorAll('main>section,footer').forEach(s=>observer.observe(s));
