const projects=[
['Checkpoint','checkpoint','Biblioteca de videojuegos · Proyecto final de DAW','PHP,MySQL,JavaScript,Bootstrap','¿Cómo guardar un juego en varias listas sin perder de vista el progreso?','Separé el estado de cada título de sus listas personales. El modelo relacional conecta juegos y plataformas. La demo conserva los cambios en el navegador y permite explorar 100 juegos de 24 plataformas.','Busca Hollow Knight, márcalo como completado y añádelo a Favoritos. En la vista Todos solo aparecerá una vez.'],
['UNFORGIVEN','unforgiven','Registro y consulta de usuarios','PHP,MySQLi,JavaScript,HTML','¿Qué ocurre si un correo es válido pero ya está registrado?','En el ejercicio original, PHP comprueba el formato y consulta MySQL antes del alta. La demo reproduce ambas comprobaciones con datos ficticios de sesión y conserva los campos cuando hay que corregir un duplicado.','Pulsa Registrarse, Rellenar ejemplo y Suscribirse. Repite el alta para ver cómo se resuelve un correo duplicado.'],
['SamsungDevES','samsung','Validación accesible de formularios','JavaScript,DOM,HTML,CSS','¿Y si la clave cambia después de confirmarla?','La versión revisada compara los dos campos en cuanto cambia la clave. Los avisos se asocian a sus controles y, al enviar, el foco pasa al primer error para facilitar la corrección con el teclado.','Rellena el ejemplo y borra un carácter de la clave. La confirmación detectará el cambio al instante.'],
['Black Heart Festival','festival','Diseño interactivo y recuperación web · 2015','Flash CS6,ActionScript,SVG,JavaScript','¿Cómo volver a recorrer una web creada para Flash?','Laura Mateos del Pozo y yo desarrollamos la web original en 2015. La adaptación recupera las diez escenas en SVG, el vídeo y una galería controlada con JavaScript. Algunas animaciones y enlaces originales no están activos.','Explora las fotos de la galería o abre + Info para reproducir el vídeo del proyecto.']
];
const $=s=>document.querySelector(s), tabs=$('#tabs'),card=$('#project'),modal=$('#demo'),frame=$('#demo iframe');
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
 card.innerHTML=`<div class="shot"><div class="screen"><iframe title="Vista previa de ${name}" src="${url}" tabindex="-1" aria-hidden="true" loading="lazy" inert></iframe><button class="preview" aria-label="Probar ${name}"></button></div></div>
 <div class="case"><b>${sub}</b><h3>${name}</h3><div class="tags">${tech.split(',').map(t=>'<span>'+t+'</span>').join('')}</div>
 <h4>${question}</h4><p>${desc}</p><details><summary>Qué probar en la demo</summary><p>${guide}</p></details>
 <div class="actions"><button class="primary launch"><svg viewBox="0 0 24 24"><path d="M6 4v16l13-8z"/></svg>Probar demo</button><a class="direct" href="${url}" target="_blank" rel="noopener">Abrir en otra pestaña</a></div></div>`;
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
