import test from 'node:test';
import assert from 'node:assert/strict';
import {stamp,time,encode,parse,review,shift} from '../src/frameflow/model.ts';
import {hero,xp,mission,finish,readDeck,starter} from '../src/questline/model.ts';
import {total,ending,cases} from '../src/cybercase/model.ts';
const sample=[{a:5,b:2215,line:'¡Hola!\n¿Qué tal?'},{a:3661001,b:3667000,line:'Fin.'}];
test('Ida y vuelta con SRT y WebVTT multilínea y UTF-8',()=>{
 for(const srt of [true,false])assert.deepEqual(parse(encode(sample,srt).replaceAll('\n','\r\n')),sample)
});
test('WebVTT con notas e identificador',()=>assert.deepEqual(parse('WEBVTT\n\nNOTE\nKind: captions\nSource: Articulate\n\nu01\n00:01.887 --> 00:02.680 align:start\nEl valle'),[{a:1887,b:2680,line:'El valle'}]));
test('Precisión temporal',()=>{for(const t of [0,5,999,60001,3599999,3600000,369999999])assert.equal(stamp(time(t)),t)});
test('No se aceptan tiempos y bloques inválidos',()=>{assert.throws(()=>stamp('02:60.000'));assert.throws(()=>parse('WEBVTT'));assert.throws(()=>parse('1\nHola mundo'))});
test('Desplazamiento reversible y sin tiempos negativos',()=>{assert.throws(()=>shift(sample,-6));assert.deepEqual(shift(shift(sample,120),-120),sample)});
test('Detección de texto, duración, solapamiento y velocidad',()=>{
 const r=review([{a:0,b:200,line:'Instrucciones'},{a:199,b:100,line:''},{a:300,b:800,line:'x\ny\nz'}],750);
 assert(r[0].includes('Lectura rápida'));assert.equal(r[1].length,3);assert.equal(r[2].length,2)
});
test('Siete decisiones con pruebas y opciones existentes',()=>{assert.equal(cases.length,7);for(const c of cases){assert(c.files[c.key]);assert(c.choices[c.correct])}});
const log=cases.map(c=>({file:c.key,action:c.correct,hint:false}));
test('Pistas y puntuación',()=>{assert.equal(total(log),70);assert.equal(total(log.map(d=>({...d,hint:true}))),63)});
test('Desenlaces distintos',()=>{
 const fail=log.map(d=>({file:(d.file+1)%3,action:(d.action+1)%3,hint:false}));
 assert.equal(new Set([ending(log),ending(fail),ending([...log.slice(0,6),fail[6]])]).size,3)
});
test('Las cuatro islas cubren toda la ruta y la torre las reúne',()=>{
 for(let n=4;n<=40;n++)assert.deepEqual([0,1,2,3].flatMap(i=>mission(n,i)),mission(n,4))
});
test('Repetir una misión no duplica XP',()=>{const h=hero();finish(h,0,3,3);finish(h,0,3,3);assert.equal(xp(h),60);assert.deepEqual(h.done,[0])});
test('La torre exige al menos el 80 %',()=>{const h=hero();assert.equal(finish(h,4,9,12),false);assert.equal(finish(h,4,10,12),true)});
test('Editor de rutas y validación de duplicados',()=>{
 const raw=starter.questions.map(q=>q.join('|')).join('\n');assert.deepEqual(readDeck(raw),starter.questions);
 assert.throws(()=>readDeck(raw+'\n'+raw));assert.throws(()=>readDeck('Texto sin formato'))
});
