const $=id=>document.getElementById(id);
const key='unforgiven.demo.v1';
const seed=()=>[['Alba','Gil','Sol','alba@example.com','alba_demo'],['Leo','Vega','Ríos','leo@example.com','leo_demo']];
let records=seed();
try{records=JSON.parse(sessionStorage.getItem(key))||records}catch{}
function save(){
  try{sessionStorage.setItem(key,JSON.stringify(records))}
  catch{alert('Almacenamiento bloqueado. Los registros se perderán al recargar.')}
}
function render(){
  const query=$('search').value.toLowerCase().trim();
  $('rows').replaceChildren();
  let total=0;
  records.forEach((row,i)=>{
    if(!row.join(' ').toLowerCase().includes(query))return;
    const tr=document.createElement('tr');
    for(const value of [i+1,...row]){
      const cell=document.createElement('td');cell.textContent=value;tr.append(cell);
    }
    $('rows').append(tr);total++;
  });
  $('count').textContent=total?'Resultados: '+total:'Sin coincidencias.';
}
function route(){
  let page=location.hash.slice(1);
  if(!['alta','consulta','resultado'].includes(page)||page==='resultado'&&!$('message').textContent)page='inicio';
  document.querySelectorAll('section').forEach(el=>el.hidden=el.id!==page);
  document.querySelectorAll('nav a').forEach(el=>el.toggleAttribute('aria-current',el.hash==='#'+page));
  if(page==='consulta'){$('search').value='';render()}
  window.scrollTo(0,0);
}
const form=$('signup');
const fields=['nombre','apellido','apellido2','email','login'];
$('sample').onclick=()=>{
  ['Noa','Martín','Luna','noa@example.com','noa_demo'].forEach((value,i)=>form.elements[fields[i]].value=value);
  $('error').textContent='';
};
form.onreset=()=>{$('error').textContent=''};
form.onsubmit=e=>{
  e.preventDefault();
  const values=fields.map(k=>form.elements[k].value.trim());
  if(values.slice(0,3).some(s=>!/^\p{L}[\p{L}\p{M} ’'-]*$/u.test(s))||!values[4]){
    $('error').textContent='Revisa el nombre, los apellidos y el usuario.';return;
  }
  values[3]=values[3].toLowerCase();
  if(!/^[a-z0-9._+-]+@example\.com$/.test(values[3])){
    $('error').textContent='Utiliza un correo ficticio terminado en @example.com.';return;
  }
  const exists=records.some(r=>r[3]===values[3]);
  if(!exists){records.push(values);save();form.reset()}
  $('error').textContent='';
  $('message').textContent=exists?'Correo ya registrado':'Registro completado';
  $('detail').textContent=exists?'Prueba con otro correo de ejemplo o consulta la lista.':'El alta de prueba ya aparece en la lista de esta sesión.';
  $('back').textContent=exists?'Corregir correo':'Nueva alta';
  location.hash='resultado';
};
$('restart').onclick=()=>{
  if(confirm('¿Eliminar las altas de prueba y restaurar los dos ejemplos iniciales?')){
    records=seed();save();$('search').value='';render();
  }
};
$('search').oninput=render;
window.onhashchange=route;
route();
