const key='rdc.cyber.faro.1';
type State={log:Decision[],mode:'cover'|'desk'|'feedback'|'end'}
const fresh=():State=>({log:[],mode:'cover'});
let state=load(key,fresh()),openFile=0,picked=-1,action=-1,hint=false;
let audio:AudioContext|undefined,muted=true;
function ping(freq:number){
 if(muted||!audio)return;
 const osc=audio.createOscillator(),gain=audio.createGain();osc.frequency.value=freq;osc.type='triangle';osc.connect(gain);gain.connect(audio.destination);
 gain.gain.setValueAtTime(.08,audio.currentTime);gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.38);osc.start();osc.stop(audio.currentTime+.4)
}
el('sound').onclick=()=>{audio??=new AudioContext();audio.resume();muted=!muted;el('sound').textContent=muted?'Audio desactivado':'Audio activado';ping(540)};
function restart(){if(confirm('¿Empezar una nueva guardia y borrar la partida anterior?')){state=fresh();go('cover')}}
function go(mode:State['mode']){
 state.mode=mode;openFile=0;picked=action=-1;hint=false;save(key,state);draw();window.scrollTo(0,0)
}
const art=`<div class="scene"><svg viewBox="0 0 520 490" xmlns="http://www.w3.org/2000/svg" aria-label="Faro sobre una costa de noche" role="img">
<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#08161c"/><stop offset="1" stop-color="#47b1a6"/></linearGradient><linearGradient id="ray"><stop stop-color="#baff70" stop-opacity="0"/><stop offset="1" stop-color="#dfffab"/></linearGradient></defs>
<path fill="url(#sky)" d="M0 0h520v330H0z"/><circle cx="363" cy="155" r="95" fill="#b9f4d0" opacity=".8"/>
${Array.from({length:75},(_,i)=>'<circle cx="'+i*179%520+'" cy="'+i*i%211+'" r="1" fill="#d2ffe3"/>').join('')}
<path fill="#377a7c" d="M0 270l75-32 40 14 55-32 130 66 91-50 67 19 62-30v110H0z"/>
<path class="beam" d="M-50 12L295 104v12L-50 202Z" fill="url(#ray)"/>
<path d="M286 124l-16 150h59l-17-150Z" fill="#142930"/><path d="M287 125l-16 148h21l4-148Z" fill="#c6efc1"/>
<path d="M281 98l18-15 19 15v20h6v10h-50v-10h7Z" fill="#071b20"/><path fill="#dbff77" d="M285 101h27v14h-27zm12 65h6v17h-6zm0 42h6v17h-6z"/>
<path fill="#092126" d="M520 255L383 270l-37-22-87 5-66 41-18 25-75 24h420Z"/>
${Array.from({length:52},(_,i)=>'<path d="M'+i*157%520+' '+(347+i*71%144)+'h'+(i*3%90)+'" stroke="#66cabb" opacity=".42"/>').join('')}
<path fill="#0b181e" d="M520 280l-80 23-22 60-65 9-71 51-65 14-30 53h333ZM0 420l53 20 57 50H0z"/>
<text x="23" y="34" fill="#b4ffc0" font-family="monospace" font-size="15">PRISMA // CANAL 07</text></svg></div>`;
function draw(){
 const n=state.log.length,stage=el('story');
 if(state.mode==='cover'){
  stage.innerHTML=`<div class="intro"><div><div class="signal">SIMULADOR DE INVESTIGACIÓN</div><h1>Expediente<br>Faro</h1><p>Primer día de guardia en Prisma. El curso Faro está a punto de publicarse y alguien ha pedido acceso en tu nombre.</p><p>Examina las pruebas, elige el indicio decisivo y toma una decisión en cada uno de los siete incidentes.</p><button class="main" onclick="go('desk')">Iniciar guardia</button></div>${art}</div>`;return
 }
 if(state.mode==='end'){
  stage.innerHTML=`<div class="log"><div class="signal">INFORME FINAL · ${total(state.log)} / 70 PUNTOS</div><h1>${ending(state.log)}</h1><p>${total(state.log)>=60&&state.log[6].action===1?'El equipo contiene la alerta y reanuda el servicio tras verificar los accesos.':total(state.log)>=38?'Prisma pospone el lanzamiento. Revisa las evidencias antes de volver a abrir el acceso.':'El equipo de apoyo toma el relevo. Lee las conclusiones y vuelve a practicar la guardia.'}</p>
  ${state.log.map((d,i)=>`<details><summary>${cases[i].skill} · ${score(d,i)}/10</summary><p>Tu decisión: ${cases[i].choices[d.action]}</p><p>${cases[i].reason}</p></details>`).join('')}
  <div class="flex"><button class="main" onclick="report()">Descargar informe</button><button onclick="restart()">Nueva partida</button></div></div>`;return
 }
 const i=state.mode==='feedback'?n-1:n,c=cases[i];
 const header=`<div class="flex between signal"><span>GUARDIA ${i+1} / 7 · ${c.skill.toUpperCase()}</span><span>${total(state.log)} / 70 PTS</span></div><div class="progress">${cases.map((_,j)=>'<i class="'+(j<n?'done':j===i?'current':'')+'"></i>').join('')}</div>`;
 if(state.mode==='feedback'){
  const d=state.log[i];
  stage.innerHTML=header+`<div class="log"><h1>${d.action===c.correct?'Decisión acertada':'Revisa tu decisión'}</h1><div class="panel"><div class="signal">${score(d,i)} / 10 PUNTOS</div><h2>${c.title}</h2><p>Indicio elegido: ${c.files[d.file][1]}. ${d.file===c.key?'Correcto.':'La prueba clave era «'+c.files[c.key][1]+'».'}</p><p>Acción recomendada: ${c.choices[c.correct]}</p><p>${c.reason}</p></div><button class="main" onclick="go('${n===7?'end':'desk'}')">${n===7?'Ver desenlace':'Siguiente incidente'}</button></div>`;return
 }
 const [type,title,content]=c.files[openFile];
 stage.innerHTML=header+`<h1>${c.title}</h1><p>${c.brief}</p><div class="grid"><section class="panel"><h2>1. Investiga el escritorio</h2><div class="flex">${c.files.map(([label],j)=>`<button class="${j===openFile?'selected':''}" onclick="openFile=${j};draw();ping(340)">${label}</button>`).join('')}</div>
 <div class="note"><b>${title}</b><p>${content}</p></div>
 <div class="flex"><button onclick="picked=openFile;draw();ping(580)">Marcar como prueba</button><button onclick="hint=true;draw()">Pista (−1)</button></div>
 <p class="small">${picked<0?'Aún no has marcado ninguna prueba.':'Prueba marcada: '+c.files[picked][1]}</p>${hint?'<span class="tip">Revisa la pestaña '+c.files[c.key][0]+'.</span>':''}</section>
 <section class="panel"><h2>2. Decide cómo actuar</h2>${c.choices.map((option,j)=>`<button class="choice ${j===action?'selected':''}" aria-pressed="${action===j}" onclick="action=${j};draw()">${option}</button>`).join('')}<p class="small">Hasta 4 puntos por la prueba y 6 por la decisión.</p><button class="main" onclick="commit()" ${picked<0||action<0?'disabled':''}>Confirmar decisión</button></section></div>`
}
function commit(){
 if(state.mode!=='desk'||picked<0||action<0)return;
 ping(action===cases[state.log.length].correct?680:155);state.log.push({file:picked,action,hint});go('feedback')
}
function report(){download('Expediente-Faro.txt',[ending(state.log),total(state.log)+' / 70',...state.log.map((d,i)=>[cases[i].title,score(d,i)+'/10',cases[i].choices[d.action],cases[i].reason].join('\n'))].join('\n\n'))}
draw()
