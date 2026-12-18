const el=(id:string)=>document.getElementById(id) as HTMLElement;
const field=(id:string)=>el(id) as HTMLInputElement;
const text=(value:unknown)=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function load<T>(key:string,initial:T):T{
 try{return JSON.parse(localStorage.getItem(key)??'null')??initial}catch{return initial}
}
function save(key:string,value:unknown){
 try{localStorage.setItem(key,JSON.stringify(value))}catch{notice('No hay almacenamiento disponible. Los cambios durarán hasta recargar.')}
}
let timer=0;
function notice(message:string){
 const box=el('notice');box.textContent=message;
 clearTimeout(timer);timer=window.setTimeout(()=>box.textContent='',4000);
}
function download(name:string,data:string,type='text/plain'){
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob([data],{type:type+';charset=utf-8'}));
 link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),4000);
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!document.querySelector('dialog[open]')&&self!==top)parent.postMessage('back','*')
});
