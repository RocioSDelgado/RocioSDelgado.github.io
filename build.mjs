import fs from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
for(const app of ['frameflow','cybercase','questline']){
 const read=p=>fs.readFileSync('src/'+p,'utf8');
 const file=p=>read(app+'/'+p);
 const script=stripTypeScriptTypes([read('shared.ts'),file('model.ts').replace(/^export /gm,''),file('ui.ts')].join('\n'));
 new Function(script);
 fs.mkdirSync('docs/'+app,{recursive:true});
 fs.writeFileSync('docs/'+app+'/index.html',file('template.html').replace('/*STYLE*/',()=>read('base.css')+file('app.css')).replace('/*LOGIC*/',()=>script));
}
