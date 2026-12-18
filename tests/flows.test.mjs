import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
function session(slug){
 const html=fs.readFileSync('docs/'+slug+'/index.html','utf8');
 const code=html.split('<script>')[1].split('</script>')[0];
 const fields={},data={};
 function node(id){
  return fields[id]??={value:id==='limit'?'17':'',style:{},textContent:'',addEventListener(){},showModal(){this.open=true},close(){this.open=false},focus(){},pause(){}}
 }
 const context=vm.createContext({cancelAnimationFrame(){},document:{getElementById:node,querySelectorAll:()=>[],querySelector:node,addEventListener(){}},window:{scrollTo(){}},structuredClone,localStorage:{getItem:k=>data[k],setItem:(k,v)=>data[k]=v},confirm:()=>true});
 const run=source=>vm.runInContext(source,context);
 run(code);
 return run
}
test('FrameFlow · montaje, informe de avisos y deshacer',()=>{
 const run=session('frameflow');
 assert.match(run("el('audit').textContent"),/^2 de 4/);
 run('removeCue(2)');assert.equal(run('cues.length'),3);run('undo()');
 assert.equal(run('cues.length'),4);
 run("seek(4000);sync();field('delay').valueAsNumber=200;el('apply').onclick()");
 assert.equal(run('cues[0].a'),200);
 run("exportMenu()");assert(run("dialog.innerHTML.includes('Descargar VTT')"))
});
test('CyberCase · del escritorio al informe final',()=>{
 const run=session('cybercase');run("go('desk')");
 for(let i=0;i<7;i++){
  run(`picked=cases[${i}].key;action=cases[${i}].correct;commit();commit()`);
  assert.equal(run('state.log.length'),i+1);run(i===6?"go('end')":"go('desk')")
 }
 assert.match(run("el('story').innerHTML"),/70 \/ 70/);
 run('restart()');assert.equal(run('state.log.length'),0)
});
test('Questline · crear ruta, superar las islas y repasar',()=>{
 const run=session('questline');
 run("edit();exampleDeck();el('create').onclick()");
 assert.equal(run('book().route.questions.length'),4);
 run('start(0);answer(0,2);answer(0,1)');assert.equal(run('wins'),0);
 run("el('next').onclick();start(-1);answer(-1,1);el('next').onclick()");
 assert.equal(run('player().missed.length'),0);
 for(let i=0;i<5;i++){
  run('start('+i+')');
  for(let j=0;j<(i===4?4:1);j++)run("answer("+i+",1);el('next').onclick()")
 }
 assert.equal(run('player().done.length'),5);assert.equal(run('xp(player())'),230)
});
