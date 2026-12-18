const $ = id => document.getElementById(id);
const app = $('app'), modal = $('modal');
const key = 'checkpoint.portfolio.v1';
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const byId = new Map(games.map(g => [g.id,g]));
const platforms = [...new Set(games.flatMap(g=>g.platforms))].sort();
function seed(){
  return {lists:[
    {name:'Pendientes',ids:[120,126,139,116,102,208]},
    {name:'En progreso',ids:[110,108,105,124]},
    {name:'Completados',ids:[101,111,103,123,125]},
    {name:'Favoritos',ids:[111,101,110]}],
    reviews:{111:{score:9,text:'Cada salto cuesta un poco menos en el siguiente intento.'},101:{score:10,text:'Me perdí explorando Hyrule antes de llegar al primer objetivo.'}}};
}
let data=seed(), list=-1, library=false, timer;
try { data=JSON.parse(localStorage.getItem(key)) || data; } catch {}
function save(){
  try { localStorage.setItem(key,JSON.stringify(data)); }
  catch { alert('El navegador ha bloqueado el almacenamiento. Los cambios solo durarán hasta recargar.'); }
}
function notify(text){
  clearTimeout(timer);
  $('notice').textContent=text;
  timer=setTimeout(()=>$('notice').textContent='',2400);
}
function show(html){
  modal.innerHTML='<button class="close" aria-label="Cerrar" id="close">✕</button>'+html;
  $('close').onclick=()=>modal.close();
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
}
function cover(id){
  return '<img src="'+byId.get(id).cover+'" alt="" loading="lazy">';
}
function route(){
  if(modal.open)modal.close();
  const page=location.hash.slice(1)||'inicio';
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+page));
  library=page==='biblioteca';
  list=-1;
  if(!library && page!=='explorar'){
    app.innerHTML=`<section class="hero"><h1>Checkpoint</h1><p>Track your progress, one checkpoint at a time.</p>
    <a class="primary" href="#biblioteca">Comenzar la demo →</a><br><small>Sin registro · Tus cambios se guardan en este navegador</small></section>
    <div class="strip">${[108,120,111,101,110,126,116].map(cover).join('')}</div>
    <section class="features"><article class="panel"><h3>Tu biblioteca</h3><p>Organiza tus juegos por estado y crea tus propias listas.</p></article>
    <article class="panel"><h3>Reseñas y notas</h3><p>Puntúa cada título del 1 al 10 y guarda tus impresiones.</p></article>
    <article class="panel"><h3>Explorar</h3><p>Encuentra tu próxima partida entre ${games.length} juegos y ${platforms.length} plataformas.</p></article></section>`;
    return;
  }
  app.innerHTML=`<div class="row"><h1>${library?'Mi biblioteca':'Explorar'}</h1>
    ${library?'<button class="primary" id="create">+ Nueva lista</button>':'<a href="#biblioteca">Ver mi biblioteca →</a>'}</div>
    <div id="tabs" class="tabs"></div>
    <div class="tools"><input type="search" aria-label="Buscar juego" id="query" placeholder="Buscar por título o plataforma">
    <select id="platform" aria-label="Plataforma"><option value="">Todas las plataformas</option>${platforms.map(p=>'<option>'+esc(p)+'</option>').join('')}</select>
    <select id="sort" aria-label="Orden"><option value="default">${library?'Orden de lista':'Orden del catálogo'}</option><option value="az">Título A-Z</option><option value="za">Título Z-A</option><option value="score">Mejor puntuados por mí</option></select></div>
    <small id="count" aria-live="polite"></small><div class="grid" id="grid"></div>`;
  if(library)$('create').onclick=createList;
  for(const id of ['query','platform','sort'])$(id).oninput=render;
  render();
}
function render(){
  if(!$('grid'))return;
  const all=[...new Set(data.lists.flatMap(l=>l.ids))];
  if(library){
    $('tabs').innerHTML=[{name:'Todos',ids:all},...data.lists].map((l,i)=>
      `<button data-list="${i-1}" class="${list===i-1?'selected':''}">${esc(l.name)} · ${l.ids.length}</button>`).join('')+
      (list>=3?'<button class="danger" id="removeList">Eliminar lista</button>':'');
    $('tabs').onclick=e=>{
      if(e.target.id==='removeList'){
        if(!confirm('¿Eliminar esta lista? Se conservarán las demás listas y tus reseñas.'))return;
        data.lists.splice(list,1);list=-1;save();
      }else if(e.target.dataset.list!==undefined)list=Number(e.target.dataset.list);
      render();
    };
  }
  const q=norm($('query').value.trim()), p=$('platform').value, order=$('sort').value;
  let results=library?(list===-1?all:data.lists[list].ids).map(id=>byId.get(id)):games;
  results=results.filter(g=>(!p||g.platforms.includes(p)) && norm(g.title+' '+g.platforms.join(' ')).includes(q));
  if(order==='score')results.sort((a,b)=>(data.reviews[b.id]?.score||0)-(data.reviews[a.id]?.score||0));
  if(['az','za'].includes(order))results.sort((a,b)=>a.title.localeCompare(b.title,'es')*(order==='az'?1:-1));
  $('count').textContent=results.length===1?'1 juego':results.length+' juegos';
  $('grid').innerHTML=results.map(g=>{
    const review=data.reviews[g.id];
    const state=data.lists.slice(0,3).find(l=>l.ids.includes(g.id));
    return `<button class="tile" data-game="${g.id}">${cover(g.id)}<span>${esc(g.title)}<small>${esc(g.platforms.slice(0,2).join(' · '))}${g.platforms.length>2?' +'+(g.platforms.length-2):''}</small><small>${state?.name||''} ${review?.score?'★ '+review.score+'/10':''}</small></span></button>`;
  }).join('')||'<p>Sin juegos en esta vista. Prueba otro filtro o <a href="#explorar">explora el catálogo</a>.</p>';
  $('grid').onclick=e=>{const b=e.target.closest('[data-game]');if(b)detail(Number(b.dataset.game));};
}
function createList(){
  show('<h2 id="modalTitle">Nueva lista</h2><form id="newList"><label for="name">Nombre de la lista</label><input id="name" maxlength="40" required> <button class="primary">Crear lista</button><p id="error" role="alert"></p></form>');
  $('name').focus();
  $('newList').onsubmit=e=>{
    e.preventDefault();
    const name=$('name').value.trim();
    if(!name||data.lists.some(l=>norm(l.name)===norm(name)))return $('error').textContent='Escribe un nombre nuevo.';
    list=data.lists.push({name,ids:[]})-1;save();modal.close();render();
  };
}
function detail(id){
  const g=byId.get(id), r=data.reviews[id];
  show(`<form id="edit" class="detail"><div>${cover(id)}
    <label for="state">Estado en mi biblioteca</label><select id="state"><option value="-1">Sin estado</option>
    ${data.lists.slice(0,3).map((l,i)=>`<option value="${i}" ${l.ids.includes(id)?'selected':''}>${l.name}</option>`).join('')}</select>
    ${data.lists.slice(3).map((l,i)=>`<label><input type="checkbox" id="custom${i+3}" ${l.ids.includes(id)?'checked':''}> ${esc(l.name)}</label>`).join('')}</div>
    <div><h2 id="modalTitle">${esc(g.title)}</h2><p>${esc(g.platforms.join(' · '))}</p><h3>Sinopsis</h3><p>${esc(g.description)}</p>
    <label for="score">Mi puntuación</label><select id="score"><option value="">Sin puntuar</option>${Array.from({length:10},(_,i)=>`<option value="${i+1}" ${r?.score===i+1?'selected':''}>${i+1} / 10</option>`).join('')}</select>
    <label for="review">Mi reseña</label><textarea id="review" maxlength="1500" placeholder="¿Qué te ha parecido?">${esc(r?.text||'')}</textarea>
    <div class="row"><button class="primary">Guardar cambios</button><button type="button" id="cancel">Cancelar</button></div></div></form>`);
  $('cancel').onclick=()=>modal.close();
  $('edit').onsubmit=e=>{
    e.preventDefault();
    data.lists.forEach((l,i)=>{
      const checked=i<3?Number($('state').value)===i:$('custom'+i).checked;
      if(checked&&!l.ids.includes(id))l.ids.push(id);
      if(!checked)l.ids=l.ids.filter(n=>n!==id);
    });
    const score=Number($('score').value),text=$('review').value.trim();
    if(text||score)data.reviews[id]={score,text};else delete data.reviews[id];
    save();modal.close();render();notify('Cambios guardados');
  };
}
$('profile').onclick=()=>{
  const scores=Object.values(data.reviews).map(r=>r.score).filter(Boolean);
  show(`<h2 id="modalTitle">Perfil demo</h2><p>Este perfil ficticio solo guarda los cambios en el navegador actual. No requiere cuenta ni contraseña.</p>
  <div class="features">${data.lists.slice(0,3).map(l=>`<div class="panel"><h2>${l.ids.length}</h2>${l.name}</div>`).join('')}</div>
  <p>Nota media · ${scores.length?(scores.reduce((a,b)=>a+b)/scores.length).toFixed(1)+' / 10':'Sin puntuaciones'}</p>
  <button id="reset">Restaurar datos de ejemplo</button>`);
  $('reset').onclick=()=>{if(confirm('¿Sustituir tus listas y reseñas locales por los ejemplos iniciales?')){data=seed();save();route();}};
};
window.onhashchange=route;
route();
