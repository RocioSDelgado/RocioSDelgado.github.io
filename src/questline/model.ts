export type Question=[string,string,string,string,string]
export type Route={name:string,questions:Question[]}
export type Hero={name:string,color:number,done:number[],missed:number[],best:number[],last:string}
export const hero=():Hero=>({name:'Exploradora',color:0,done:[],missed:[],best:[0,0,0,0,0],last:''})
export const islands=['Bosque del código','Puerto de datos','Cumbre de pruebas','Templo de la interfaz','Torre del guardián']
export const starter:Route={name:'Desarrollo web',questions:[
['¿Qué etiqueta agrupa enlaces de navegación?','nav','aside','footer','El elemento nav identifica una sección de navegación.'],
['¿Qué tipo devuelve una comparación estricta en JavaScript?','Booleano','Cadena','Número','Una comparación estricta devuelve true o false.'],
['¿Qué método permite crear una lista transformando cada elemento?','map','find','join','map aplica una función a cada elemento y devuelve un nuevo array.'],
['¿Qué clave identifica una fila de forma única?','Primaria','Foránea','De ordenación','Una clave primaria identifica cada registro de una tabla.'],
['¿Qué operación SQL combina filas relacionadas de dos tablas?','JOIN','ORDER BY','LIMIT','JOIN permite relacionar registros según una condición.'],
['¿Qué código HTTP suele indicar un recurso inexistente?','404','201','200','404 significa que el recurso solicitado no se ha encontrado.'],
['¿Qué comprueba una prueba unitaria?','Una unidad aislada','El sistema desplegado completo','La velocidad de una red','Una prueba unitaria verifica el comportamiento de una parte concreta.'],
['¿Qué herramienta permite escribir pruebas en Java?','JUnit','Figma','CSS Grid','JUnit permite definir y ejecutar pruebas automatizadas en Java.'],
['Tras corregir un fallo, ¿cómo detectas que vuelve a aparecer?','Con una prueba de regresión','Con una tipografía distinta','Con una nueva versión de la guía','La prueba reproduce el fallo y verifica el resultado esperado.'],
['¿Qué elemento activa una acción con ratón o teclado de forma nativa?','button','span','div','Un botón nativo incluye semántica y activación mediante teclado.'],
['¿Qué mejora un aviso de error indicado solo con color?','Añadir un mensaje explicativo','Aumentar la saturación','Ocultar el campo','El mensaje permite identificar y corregir el error sin depender del color.'],
['¿Cómo vinculas una etiqueta HTML con un campo por su identificador?','Con el atributo for','Con tabindex','Con un selector CSS','El valor de for debe coincidir con el id del campo.']
]}
export function readDeck(raw:string):Question[]{
 const rows=raw.trim().split(/\r?\n/).filter(s=>s.trim());
 if(rows.length<4||rows.length>40)throw Error('Escribe entre 4 y 40 preguntas.');
 const seen=new Set<string>();
 return rows.map((row,i)=>{
  const cells=row.split('|').map(s=>s.trim());
  if(cells.length!==5||cells.some(s=>!s||s.length>350)||new Set(cells.slice(1,4).map(s=>s.toLowerCase())).size!==3||seen.has(cells[0].toLowerCase()))throw Error('Revisa la fila '+(i+1)+'. Usa cinco campos, opciones distintas y una pregunta nueva.');
  seen.add(cells[0].toLowerCase());return cells as Question
 })
}
export function mission(size:number,index:number){
 const ids=Array.from({length:size},(_,i)=>i);
 if(index===4)return ids;
 return ids.slice(Math.floor(size*index/4),Math.floor(size*(index+1)/4))
}
export function finish(h:Hero,index:number,correct:number,size:number){
 const passed=correct>=Math.ceil(size*(index===4?.8:2/3));
 if(index>=0){
  h.best[index]=Math.max(h.best[index],correct);
  if(passed&&!h.done.includes(index))h.done.push(index)
 }
 return passed
}
export function xp(h:Hero){return h.best.reduce((a,b)=>a+b*10,0)+h.done.length*30}
