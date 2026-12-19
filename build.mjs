// Concatenate local sources so index.html also works from file://.
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
const read=name=>readFileSync('src/'+name,'utf8').replaceAll('\r\n','\n');
const files=readdirSync('src').filter(x=>x.endsWith('.js')&&x!=='main.js').sort();
const parts=['sound/effects.js','scenery/hotel.js','scenery/stage.js'];
const source=parts.map(file=>readFileSync(file,'utf8').replaceAll('\r\n','\n')).join('\n')+'\n'+[...files,'main.js'].map(x=>'// '+x+'\n'+read(x)).join('\n');
writeFileSync('index.html',read('game.html').replace('/* CODE */',()=>source));
