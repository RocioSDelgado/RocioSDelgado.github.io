const storage='rdc.questline.routes.v1';
type Book={route:Route,h:Hero}
const books=load<Book[]>(storage,[{route:starter,h:hero()}]);
let selected=0,level=0,ids:number[]=[],at=0,wins=0,locked=false;
const book=()=>books[selected],player=()=>book().h,world=el('world'),dialog=el('modal') as HTMLDialogElement;
const paints=['#ff7651','#7f6bec','#1ca48f','#e99a16'];
const gems=['Esmeralda','Zafiro','Amatista','Ámbar','Corona'];
const coords=[[16,63],[34,30],[54,59],[74,28],[85,70]];
function avatar(){
 return `<svg class="avatar" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path fill="${paints[player().color]}" d="M4 1h8v2h2v7h-2v2h2v4H2v-4h2v-2H2V3h2Z"/><path fill="#ffc996" d="M4 5h8v5H4Z"/><path fill="#26223a" d="M5 6h1v2H5zm5 0h1v2h-1zM4 4h8v1H4Z"/><path fill="#ffd95e" d="M7 11h2v2H7Z"/></svg>`
}
function landscape(){
 return `<svg viewBox="0 0 700 480" role="img" aria-label="Cinco islas conectadas por una ruta de exploración"><defs><linearGradient id="sea" x2="0" y2="1"><stop stop-color="#487fa9"/><stop offset="1" stop-color="#14476d"/></linearGradient>
 <g id="tree"><path d="M-3 0v-22h6V0Z" fill="#624133"/><path d="M-18-10L0-44 18-10Z" fill="#1e6860"/><path d="M-13-24L0-52 13-24Z" fill="#59ae75"/><path d="M0-52v41h18L9-24h4Z" fill="#206963"/></g>
 <path id="cloud" fill="#d2fff5" d="M0 0h110a20 20 0 0 0-23-20 27 27 0 0 0-53-4A26 26 0 0 0 0 0"/>
 </defs><rect width="700" height="480" fill="url(#sea)"/>
 ${Array.from({length:155},(_,i)=>`<path d="M${i*191%700} ${i*113%480}q6 5 12 0t12 0" fill="none" stroke="#77dbda" stroke-width="2" opacity=".29"/>`).join('')}
 <path d="M112 302 Q130 165 238 144T378 283Q470 310 518 134Q655 140 595 336" stroke="#ffe59e" stroke-dasharray="6 12" stroke-linecap="round" stroke-width="4" fill="none"/>
 ${coords.map(([x,y],i)=>`<g transform="translate(${x*7},${y*4.8})"><ellipse cy="28" rx="88" ry="43" fill="#67e4d3" opacity=".45"/><path d="M-76-3L-60 31-19 56H21L68 29 77-3Z" fill="#624350"/><path d="M-76-3l29 31 25 6 3 22-41-25Z" fill="#b26c48"/><ellipse rx="78" ry="39" fill="#ffc97b"/><ellipse cy="-6" rx="71" ry="35" fill="${['#79c878','#e9ba62','#99d4db','#b6a2ee','#e57264'][i]}"/>
 ${i===4?'<path d="M-33 0v-78h-6v-20h15v9h17v-9H8v9h17v-9h15v20h-7V0" fill="#4a3555"/><path d="M-8-50v-16h16v16Z" fill="#ffb632"/><path d="M0-90v-47h37l-12 11 12 11H2" fill="#fabc59"/>':'<path d="M-54-16L-13-90 31-14Z" fill="#484c70"/><path d="M-34-52L-13-90 8-53-11-62-20-54Z" fill="#fff6de"/><use href="#tree" x="-46"/><use href="#tree" x="42" y="-13"/><use href="#tree" x="56" y="6"/>'}
 </g>`).join('')}
 <g opacity=".8" class="floating"><use href="#cloud" x="34" y="79"/><use href="#cloud" x="295" y="405"/><use href="#cloud" x="570" y="58"/></g></svg>`
}
function mapView(){
 const h=player(),r=book().route;
 const count=mission(r.questions.length,level).length;
 el('profile').textContent=h.name+' · Nivel '+(1+Math.floor(xp(h)/60));
 world.innerHTML=`<div class="flex between"><div><div class="gold">ARCHIPIÉLAGO DEL SABER</div><h1>${text(r.name)}</h1></div><select id="routes" aria-label="Ruta de preguntas">${books.map((b,i)=>`<option value="${i}" ${i===selected?'selected':''}>${text(b.route.name)}</option>`).join('')}</select></div>
 <div class="grid"><div class="map">${landscape()}${coords.map(([x,y],i)=>`<button style="left:${x}%;top:${y}%" class="pin ${i===level?'active':''}" aria-label="${islands[i]}" title="${islands[i]}" onclick="level=${i};mapView()" ${i&&!h.done.includes(i-1)?'disabled':''}>${h.done.includes(i)?'✓':i&&!h.done.includes(i-1)?'·':i+1}</button>`).join('')}</div>
 <div class="panel"><div class="flex between">${avatar()}<span class="gold">${xp(h)} XP · ${h.done.length}/5 islas</span></div><progress max="5" value="${h.done.length}"></progress>
 <h2>${islands[level]}</h2><p>${level===4?'Duelo final. Repasa toda la ruta.':'Consigue la gema de esta isla para desbloquear la siguiente.'}</p>
 <div class="small">Objetivo · ${Math.ceil(count*(level===4?.8:2/3))} de ${count} aciertos<br>Mejor resultado · ${h.best[level]}/${count}</div>
 <button class="main" onclick="start(${level})">${h.done.includes(level)?'Mejorar mi marca':level===4?'Desafiar al guardián':'Iniciar misión'}</button>
 <div class="loot">Inventario · ${h.done.map(i=>gems[i]).join(' · ')||'Sin gemas todavía'}</div></div></div>
 <div class="bottom flex between"><div class="flex"><button onclick="start(-1)" ${h.missed.length?'':'disabled'}>Repasar fallos (${h.missed.length})</button><button onclick="start(-2)">Reto diario</button></div><button onclick="clearRoute()">Reiniciar progreso</button></div>
 <p class="small">La partida se guarda en este navegador. Crea una ruta para estudiar con tus propias preguntas.</p>`
 field('routes').onchange=()=>{selected=+field('routes').value;home()}
}
function home(){level=Math.min(player().done.length,4);mapView()}
function start(i:number){
 const r=book().route;
 ids=i===-1?[...player().missed]:i===-2?[Math.floor(Date.now()/86400000)%r.questions.length]:mission(r.questions.length,i);
 wins=at=0;round(i)
}
function round(i:number){
 locked=false;
 const q=book().route.questions[ids[at]],options=[1,2,3];
 for(let k=2;k>0;k--){const j=Math.floor(Math.random()*(k+1));[options[k],options[j]]=[options[j],options[k]]}
 world.innerHTML=`<div class="panel quiz">${i===4?guardian():''}<div class="flex between"><span class="gold">${i===-1?'REPASO':i===-2?'RETO DIARIO':islands[i]}</span><button onclick="home()">Salir al mapa</button></div>
 <progress value="${at}" max="${ids.length}"></progress><p>Pregunta ${at+1} de ${ids.length} · ${wins} aciertos</p><h2>${text(q[0])}</h2>
 ${options.map(n=>`<button class="answer" data-option="${n}" onclick="answer(${i},${n})">${text(q[n])}</button>`).join('')}
 <div id="feedback" aria-live="polite"></div></div>`
}
function answer(i:number,n:number){
 if(locked)return;locked=true;
 const h=player(),id=ids[at],q=book().route.questions[id],ok=n===1;
 if(ok){wins++;h.missed=h.missed.filter(k=>k!==id)}
 else if(!h.missed.includes(id))h.missed.push(id);
 save(storage,books);
 document.querySelectorAll<HTMLButtonElement>('.answer').forEach(b=>{b.disabled=true;if(b.dataset.option==='1')b.classList.add('good');else if(b.dataset.option===String(n))b.classList.add('bad')});
 el('feedback').innerHTML=`<h3>${ok?'¡Acierto!':'Respuesta correcta: '+text(q[1])}</h3><p>${text(q[4])}</p><button class="main" id="next">${at+1===ids.length?'Ver resultado':'Continuar'}</button>`;
 el('next').onclick=()=>{at++;if(at<ids.length)round(i);else result(i)};
 el('next').focus()
}
function result(i:number){
 const h=player(),before=xp(h),passed=finish(h,i,wins,ids.length);
 save(storage,books);
 world.innerHTML=`<div class="panel quiz">${avatar()}<div class="gold">${wins} DE ${ids.length} ACIERTOS · +${xp(h)-before} XP</div>
 <h1>${i<0?'Práctica terminada':passed?i===4?'¡Has conquistado la torre!':'¡Isla superada!':'Inténtalo de nuevo'}</h1>
 <p>${i>=0&&passed?'Recompensa en tu inventario: '+gems[i]+'. ':''}Los fallos quedan en tu lista de repaso. Solo sumas experiencia al mejorar marcas de misión o conquistar islas.</p>
 <div class="flex"><button class="main" onclick="home()">Volver al mapa</button><button onclick="start(${i})" ${i===-1&&!h.missed.length?'disabled':''}>Repetir</button></div></div>`
}
function clearRoute(){
 if(confirm('¿Borrar las marcas y gemas de esta ruta?')){const h=player();book().h={...hero(),name:h.name,color:h.color};save(storage,books);home()}
}
function profile(){
 const h=player();
 dialog.innerHTML=`<h2>Tu personaje</h2>${avatar()}<label>Alias<input id="alias" maxlength="24" value="${text(h.name)}"></label><label>Color de la capa <select id="cape">${['Coral','Violeta','Esmeralda','Ámbar'].map((v,i)=>`<option value="${i}" ${i===h.color?'selected':''}>${v}</option>`).join('')}</select></label><div class="flex"><button class="main" id="change">Guardar</button><button onclick="dialog.close()">Cancelar</button></div>`;
 el('change').onclick=()=>{h.name=field('alias').value.trim()||'Exploradora';h.color=+field('cape').value;save(storage,books);dialog.close();home()};dialog.showModal()
}
function edit(){
 dialog.innerHTML=`<h2>Crear ruta de estudio</h2><p>Escribe de 4 a 40 preguntas, una por línea. Se repartirán entre las cuatro islas. El guardián te retará con todas.</p><label>Nombre<input id="routeTitle" maxlength="40" placeholder="Mi asignatura"></label>
 <label>Pregunta | Correcta | Alternativa | Alternativa | Explicación<textarea rows="7" id="deck"></textarea></label>
 <div class="flex"><button onclick="exampleDeck()">Ver ejemplo</button><button onclick="exportDeck()">Descargar ruta actual</button></div><p id="error" role="alert"></p>
 <div class="flex"><button class="main" id="create">Crear y jugar</button><button onclick="dialog.close()">Cancelar</button></div>`;
 el('create').onclick=()=>{
  try{
   const name=field('routeTitle').value.trim();
   if(!name||books.some(b=>b.route.name.toLowerCase()===name.toLowerCase()))throw Error('Elige un nombre nuevo para la ruta.');
   const questions=readDeck(field('deck').value);
   books.push({route:{name,questions},h:{...hero(),name:player().name,color:player().color}});selected=books.length-1;
   save(storage,books);dialog.close();home()
  }catch(e){el('error').textContent=(e as Error).message}
 };dialog.showModal()
}
function exampleDeck(){
 field('routeTitle').value='Edición audiovisual';
 field('deck').value=['¿Qué extensión identifica subtítulos WebVTT?|.vtt|.png|.mp3|WebVTT almacena texto y tiempos.','¿Qué unidad mide la frecuencia de muestreo?|Hz|px|fps|Los hercios indican muestras por segundo.','¿Cuántos milisegundos dura un segundo?|1000|100|60|Un milisegundo es una milésima de segundo.','¿Qué es un fotograma?|Una imagen de la secuencia|Un canal de sonido|Un guion|La sucesión de fotogramas genera el movimiento.'].join('\n')
}
function exportDeck(){download('questline.txt',book().route.questions.map(q=>q.join('|')).join('\n'))}
home()

function guardian(){
 const hearts=Math.max(0,Math.ceil(ids.length*.8)-wins);
 return `<div class="flex between"><svg style="width:105px" viewBox="0 0 96 76" aria-label="Guardián de la torre" role="img">
 <g class="dragon" stroke="#18172d" stroke-width="3"><path fill="#894879" d="M37 50L4 10l5 39 15-6 7 11 17 2 19-4 9-9 13 6 4-39-33 40"/>
 <path fill="#f3b657" d="M28 34L21 6l22 21h10L74 6l-7 29"/>
 <path fill="#d46874" d="M21 25l26 7 27-7-8 22 3 12-10 10H36L26 59l3-12Z"/>
 <path stroke="#ffe67d" d="M32 40l10 4m12 0 10-4"/><path fill="#eda16b" d="M34 53h28v12H34z"/><path d="M41 57v4m14-4v4"/></g>
 </svg><b>Guardián · ${hearts} aciertos restantes</b></div>`
}
