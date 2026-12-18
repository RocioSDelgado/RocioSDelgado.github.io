const example=()=>parse('1\n00:00:00,000 --> 00:00:03,000\nLa luz cambia antes de llegar al valle.\n\n2\n00:00:02,800 --> 00:00:06,000\nEn la ladera aparece un sendero.\n\n3\n00:00:06,200 --> 00:00:07,500\nSubimos hasta el último mirador.\n\n4\n00:00:09,000 --> 00:00:13,000\n[Se oye el viento entre los pinos]');
const film=el('film') as HTMLVideoElement,dialog=el('modal') as HTMLDialogElement;
let cues=example(),past:Cue[][]=[],position=0,playing=false,previous=0,media='',filename='Sierra',draft='';
const duration=()=>media&&Number.isFinite(film.duration)?Math.round(film.duration*1000):Math.max(15000,...cues.map(c=>c.b));
const check=()=>review(cues,media?duration():Infinity,+field('limit').value);
function remember(){
 verified=[];
 past.push(structuredClone(cues));if(past.length>40)past.shift()
}
function undo(){if(past.length){verified=[];cues=past.pop()!;render()}}
function reset(){
 if(!confirm('¿Sustituir el montaje actual por el ejemplo?'))return;
 stopPlayer();film.removeAttribute('src');film.load();if(media)URL.revokeObjectURL(media);media='';
 film.hidden=true;el('scene').hidden=false;cues=example();verified=[];past=[];filename='Sierra';el('filename').textContent='Primer montaje · Ejemplo';clearFilters();render();seek(0)
}
function clearFilters(){field('filter').value='';field('only').checked=false}
function render(keepRows=false){
 field('undo').disabled=!past.length;
 const errors=check(),endTime=duration(),n=errors.filter(e=>e.length).length,query=field('filter').value.toLowerCase();
 el('audit').textContent=n+' de '+cues.length+' subtítulos con avisos';
 el('marks').innerHTML=cues.map((c,i)=>'<span class="'+(errors[i].length?'warn':'')+'" style="left:'+100*c.a/endTime+'%;width:'+Math.max(0,100*(c.b-c.a)/endTime)+'%"></span>').join('');
 if(keepRows){
  document.querySelectorAll<HTMLElement>('.cue').forEach(row=>{
   const i=Number(row.dataset.id);
   row.querySelector('small')!.textContent=errors[i].join(' · ');
   row.querySelectorAll<HTMLInputElement>('.time').forEach(input=>input.value=time(input.dataset.k==='a'?cues[i].a:cues[i].b))
  })
 }else el('rows').innerHTML=cues.map((c,i)=>{
  if((field('only').checked&&!errors[i].length)||!c.line.toLowerCase().includes(query))return '';
  return `<div class="cue" data-id="${i}"><div class="flex"><button aria-label="Ir al subtítulo ${i+1}" onclick="seek(${c.a})">▶ ${i+1}</button><input class="time" aria-label="Inicio ${i+1}" data-k="a" value="${time(c.a)}"><input class="time" aria-label="Fin ${i+1}" data-k="b" value="${time(c.b)}"><button aria-label="Borrar subtítulo ${i+1}" onclick="removeCue(${i})">×</button></div><textarea data-k="line" aria-label="Texto ${i+1}">${text(c.line)}</textarea><small>${errors[i].join(' · ')}</small></div>`
 }).join('')||'<p>Sin resultados en esta vista.</p>';
 position=Math.min(position,duration());paint()
}
function removeCue(i:number){remember();cues.splice(i,1);render()}
function add(){
 remember();clearFilters();
 const cue={a:Math.round(position),b:Math.round(position)+2000,line:''};
 cues.push(cue);cues.sort((a,b)=>a.a-b.a);render();
 document.querySelector<HTMLTextAreaElement>('[data-id="'+cues.indexOf(cue)+'"] textarea')?.focus()
}
el('rows').addEventListener('change',e=>{
 const target=e.target as HTMLInputElement,k=target.dataset.k as keyof Cue,i=Number(target.closest<HTMLElement>('.cue')!.dataset.id);
 try{
  if(k==='line'){remember();cues[i].line=target.value.trim().replace(/\n\s*\n/g,'\n')}
  else{const num=stamp(target.value);remember();cues[i][k]=num}
 }catch(err){notice((err as Error).message)}
 render(!field('only').checked&&!field('filter').value)
});
function paint(){
 field('seek').max=String(duration());field('seek').value=String(position);
 el('clock').textContent=time(position)+' / '+time(duration());
 el('caption').textContent=cues.filter(c=>c.a<=position&&c.b>position).map(c=>c.line).join('\n');
 document.querySelectorAll<HTMLElement>('.cue').forEach(row=>{const c=cues[Number(row.dataset.id)];row.classList.toggle('on',c.a<=position&&c.b>position)});
 el('scene').style.backgroundPosition='center';
 document.querySelector<HTMLElement>('.sun')!.style.transform='translateY('+position/duration()*85+'%)';
}
function seek(t:number){position=Math.min(t,duration());if(media)film.currentTime=position/1000;paint()}
field('seek').oninput=()=>seek(+field('seek').value);
for(const id of ['filter','only','limit'])field(id).oninput=render;
let raf=0;
function stopPlayer(){playing=false;cancelAnimationFrame(raf);film.pause();el('play').textContent='▶ Reproducir'}
function tick(t:number){
 if(!playing)return;
 position=media?film.currentTime*1000:Math.min(duration(),position+t-previous);previous=t;paint();
 if(position>=duration()||film.ended)stopPlayer();else raf=requestAnimationFrame(tick)
}
async function play(){
 if(playing)return stopPlayer();
 if(position>=duration())seek(0);
 if(media)try{await film.play()}catch{return notice('No se puede reproducir este archivo. Prueba con MP4 compatible.')};
 playing=true;previous=performance.now();el('play').textContent='Ⅱ Pausar';raf=requestAnimationFrame(tick)
}
field('video').onchange=()=>{
 const f=field('video').files?.[0];if(!f)return;
 stopPlayer();if(media)URL.revokeObjectURL(media);verified=[];media=URL.createObjectURL(f);film.src=media;
 film.onloadedmetadata=()=>{film.hidden=false;el('scene').hidden=true;el('filename').textContent=f.name;seek(0);render()};
 film.onerror=()=>{media='';film.hidden=true;el('scene').hidden=false;notice('No se ha podido abrir el vídeo.');render()};
 field('video').value=''
};
field('subs').onchange=async()=>{
 const f=field('subs').files?.[0];if(!f)return;
 try{const parsed=parse(await f.text());if(parsed.length>5000)throw Error('Máximo de 5000 subtítulos por sesión.');remember();stopPlayer();cues=parsed;filename=f.name.replace(/\.[^.]+$/,'');el('filename').textContent=f.name;clearFilters();render();seek(cues[0].a)}
 catch(err){notice((err as Error).message)}
 field('subs').value=''
};
function pop(title:string,html:string){
 stopPlayer();dialog.innerHTML='<div class="flex between"><h2>'+title+'</h2><button onclick="dialog.close()">Cerrar</button></div>'+html+'<p id="msg" role="status"></p>';dialog.showModal()
}
function sync(){
 pop('Sincronizar pistas','<p>Desplaza todos los subtítulos. Usa un valor negativo para adelantarlos.</p><label>Milisegundos <input type="number" id="delay" value="200" step="50"></label><button class="main" id="apply">Aplicar ajuste</button>');
 el('apply').onclick=()=>{try{const next=shift(cues,Math.round(field('delay').valueAsNumber));remember();cues=next;render();dialog.close()}catch(err){el('msg').textContent=(err as Error).message}}
}
function checklist(){
 pop('Revisión de entrega','<p>Controles manuales para complementar los avisos automáticos.</p>'+checks.map((item,i)=>'<label><input type="checkbox" id="check'+i+'" '+(verified[i]?'checked':'')+'> '+item+'</label>').join('')+'<button onclick="report()">Descargar informe TXT</button>');
 checks.forEach((item,i)=>field('check'+i).onchange=()=>verified[i]=field('check'+i).checked)
}
const checks=['La lengua coincide con la locución','Los cambios de hablante se identifican','Los sonidos relevantes se describen','El texto respeta las pausas de la voz','La pista se ha probado en el reproductor de destino'];
let verified:boolean[]=[];
function report(){const issues=check();download(filename+'-revision.txt',[filename,...checks.map((msg,i)=>(verified[i]?'[x] ':'[ ] ')+msg),'Umbral: '+field('limit').value+' caracteres/s',...cues.map((c,i)=>(i+1)+' · '+time(c.a)+' · '+(issues[i].join(', ')||'Sin avisos'))].join('\n'))}
function exportMenu(){
 if(!cues.length||cues.some(c=>!c.line.trim()||c.b<=c.a))return notice('Añade texto y comprueba que cada fin sea posterior al inicio.');
 pop('Exportar subtítulos','<p>Texto y tiempos en UTF-8. No se conservan estilos, notas ni metadatos de la pista original.</p><p>'+text(el('audit').textContent)+'</p><div class="flex"><button class="main" id="srt">Descargar SRT</button><button id="vtt">Descargar VTT</button></div>');
 for(const ext of ['srt','vtt'])el(ext).onclick=()=>{download(filename+'.'+ext,encode(cues,ext==='srt'));dialog.close()}
}
function tools(){
 pop('Guion y locución','<p>Compara la duración estimada de la voz con la del montaje.</p><textarea id="scriptText" rows="8"></textarea><label>Palabras por minuto <input type="number" min="1" id="rate" value="145"></label><p id="calc"></p><div class="flex"><button id="copyText">Usar subtítulos</button><button id="out">Guardar guion TXT</button></div>');
 const calculate=()=>{draft=field('scriptText').value;const n=draft.trim().split(/\s+/).filter(Boolean).length,ms=n*60000/Number(field('rate').value);el('calc').textContent=ms>=0&&isFinite(ms)?n+' palabras · '+time(ms)+' · '+Math.round(Math.abs(duration()-ms)/1000)+' s '+(ms>duration()?'por encima':'por debajo')+' del montaje.':'Indica un ritmo positivo.'};
 field('scriptText').value=draft||cues.map(c=>c.line).join('\n');field('scriptText').oninput=field('rate').oninput=calculate;
 el('copyText').onclick=()=>{field('scriptText').value=cues.map(c=>c.line).join('\n');calculate()};el('out').onclick=()=>download(filename+'-guion.txt',draft);calculate()
}
render()
