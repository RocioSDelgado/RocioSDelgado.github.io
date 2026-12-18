export type Cue={a:number,b:number,line:string}
export function time(ms:number,srt=false){
 const n=Math.round(ms);
 return [Math.floor(n/3600000),Math.floor(n/60000)%60,Math.floor(n/1000)%60].map(x=>String(x).padStart(2,'0')).join(':')+(srt?',':'.')+String(n%1000).padStart(3,'0')
}
export function stamp(s:string){
 const m=s.trim().match(/^(?:(\d{2,}):)?([0-5]\d):([0-5]\d)[.,](\d{3})$/);
 if(!m)throw Error('Usa el formato 00:00:02.500');
 return ((+(m[1]||0)*60+ +m[2])*60+ +m[3])*1000+ +m[4]
}
export function parse(raw:string):Cue[]{
 const result:Cue[]=[];
 for(const part of raw.replace(/^\uFEFF/,'').replace(/\r/g,'').trim().split(/\n[ \t]*\n+/)){
  const lines=part.split('\n');
  if(/^(WEBVTT|NOTE|STYLE|REGION)(\s|$)/.test(lines[0]))continue;
  if(!lines[0].includes('-->'))lines.shift();
  const range=lines.shift()?.split('-->');
  if(range?.length!==2||!lines.length)throw Error('Revisa el bloque '+(result.length+1)+'. No se ha modificado la sesión.');
  result.push({a:stamp(range[0]),b:stamp(range[1].trim().split(/\s/)[0]),line:lines.join('\n')})
 }
 if(!result.length)throw Error('No se han encontrado subtítulos.');
 return result
}
export function encode(cues:Cue[],srt:boolean){
 return (srt?'':'WEBVTT\n\n')+cues.map((c,i)=>(srt?(i+1)+'\n':'')+time(c.a,srt)+' --> '+time(c.b,srt)+'\n'+c.line).join('\n\n')+'\n'
}
export function review(cues:Cue[],duration=Infinity,limit=17){
 let end=0;
 return cues.map((c,i)=>{
  const errors:string[]=[],seconds=(c.b-c.a)/1000;
  if(!c.line.trim())errors.push('Texto vacío');
  if(seconds<=0)errors.push('Duración no válida');
  if(i&&c.a<end)errors.push('Solapamiento o desorden');
  if(c.b>duration+1)errors.push('Fuera del vídeo');
  if(c.line.split('\n').length>2)errors.push('Más de dos líneas');
  if(c.line.split('\n').some(l=>l.length>42))errors.push('Línea de más de 42 caracteres');
  if(seconds>0&&c.line.replace(/\n/g,'').length/seconds>limit)errors.push('Lectura rápida');
  end=Math.max(end,c.b);
  return errors
 })
}
export function shift(cues:Cue[],delta:number){
 if(!Number.isFinite(delta)||cues.some(c=>c.a+delta<0||c.b+delta<0))throw Error('El ajuste dejaría tiempos negativos.');
 return cues.map(c=>({...c,a:c.a+delta,b:c.b+delta}))
}
