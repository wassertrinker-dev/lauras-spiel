// No browser dependencies: drive an isolated headless Chrome via CDP. Node 22+.
import {spawn} from 'node:child_process';
import {readFileSync,writeFileSync,mkdirSync,existsSync,mkdtempSync,rmSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {setTimeout as wait} from 'node:timers/promises';
import assert from 'node:assert/strict';
const dir=process.env.QA_DIR||join(process.env.LOCALAPPDATA||process.cwd(),'hermes/cache/scratch/lauras-1');mkdirSync(dir,{recursive:true});
const profile=mkdtempSync(join(dir,'qa-'));
const chrome=spawn(process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',['--user-data-dir='+profile,'--headless=new','--mute-audio','--remote-debugging-port=0','--disable-background-networking','--no-default-browser-check','--no-first-run','about:blank'],{stdio:'ignore'});
let ws;
try{
 const fp=join(profile,'DevToolsActivePort');for(let i=0;i<100&&!existsSync(fp);i++)await wait(100);
 const port=readFileSync(fp,'utf8').trim().split(/\s/)[0];
 const targets=await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();ws=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 const handlers=new Map(),errors=[],external=[];let id=0;
 ws.onmessage=e=>{const x=JSON.parse(e.data);if(handlers.has(x.id)){handlers.get(x.id)(x);handlers.delete(x.id)}
 if(x.method==='Runtime.exceptionThrown')errors.push(x.params.exceptionDetails.exception?.description);
 if(x.method==='Network.requestWillBeSent'&&/^https?:/.test(x.params.request.url)&&!x.params.request.url.startsWith('http://127.0.0.1:'))external.push(x.params.request.url)};
 const call=(method,params={})=>new Promise((resolve,reject)=>{handlers.set(++id,msg=>msg.error?reject(Error(msg.error.message)):resolve(msg.result));ws.send(JSON.stringify({id,method,params}))});
 const js=async expression=>{const v=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(v.exceptionDetails)throw Error(v.exceptionDetails.exception.description);return v.result.value};
 const size=(width,height)=>call('Emulation.setDeviceMetricsOverride',{width,height,mobile:true,deviceScaleFactor:1});
 const shot=async n=>writeFileSync(join(dir,n+'.png'),Buffer.from((await call('Page.captureScreenshot')).data,'base64'));
 const point=async (name,id=1)=>js(`(()=>{const b=document.getElementById('${name}').getBoundingClientRect();return {x:b.left+b.width/2,y:b.top+b.height/2,id:${id}}})()`);
 const touch=(type,...touchPoints)=>call('Input.dispatchTouchEvent',{type,touchPoints});
 const press=async name=>touch('touchStart',await point(name));const up=()=>touch('touchEnd');const tap=async name=>{await press(name);await up();await wait(75)};
 await call('Runtime.enable');await call('Network.enable');await size(1024,768);await call('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});
 await call('Page.navigate',{url:process.env.GAME_URL||pathToFileURL(resolve('index.html')).href});await wait(400);
 assert.deepEqual(errors,[]);assert.ok(await js('!!document.querySelector("canvas")'),'REQ-001: no game canvas');
 // Draw onto a padded surface so we can detect actual clipped pixels, not just the pivot.
 const clipped=await js(`(()=>{
  const sheet=document.createElement('canvas');sheet.width=1500;sheet.height=800;
  const old=c;c=sheet.getContext('2d',{willReadFrequently:true});c.translate(150,0);
  const cuts=[];
  try{
   for(let stage=0;stage<3;stage++)for(const dir of [-1,1]){
    const actor=fresh(stage);move(actor,dir,1,6);
    c.clearRect(-150,0,1500,800);
    for(const stride of [-1,0,1])for(let i=0;i<=12;i++){
     actor.stride=stride*Math.PI/2;actor.run=1;actor.swing=.26*i/12;idol(actor);
    }
    const side=c.getImageData(dir<0?0:1350,200,150,410).data;
    if(side.some((v,i)=>i%4===3&&v>0))cuts.push([stage+1,dir]);
   }
  }finally{c=old}
  return cuts;
 })()`);
 assert.deepEqual(clipped,[],'Weapon crosses screen edge [level, direction]');
 assert.ok(await js(`!!$('levels')`),'REQ-048: Levelwahl fehlt');
 assert.ok(await js(`!!$('times')`),'REQ-043: Zeitwahl fehlt');
 await shot('start');await tap('start');assert.equal(await js('game.mode'),'dialog');
 const hold=await js('JSON.stringify(game)');await press('start');await wait(300);assert.equal(await js('JSON.stringify(game)'),hold);await up();await wait(120);assert.equal(await js('game.mode'),'dialog');assert.equal(await js('game.time'),180);await shot('dialog');await tap('start');assert.equal(await js('game.mode'),'play');await shot('play');
 assert.ok(await js(`typeof cabin==='function' && typeof drawSky==='function'`),'REQ-040: aircraft and sky missing');
 assert.ok(await js("typeof idol==='function' && game.x<450 && game.y<570"),"REQ-010");
 for(const [id,axis,sign] of [['up','y',-1],['down','y',1],['left','x',-1],['right','x',1]]){
  const from=await js('game.'+axis);await press(id);await wait(140);await up();const end=await js('game.'+axis);assert.ok((end-from)*sign>0,id);await wait(55);assert.equal(await js('game.'+axis),end);
 }
 assert.ok(await js(`(()=>{const a={x:170,y:428,stride:0};move(a,-1,-1,1);return a.x===154&&a.y===423})()`));
 assert.ok(await js(`!!document.getElementById('fire')`),'REQ-012');
 await tap('fire');assert.equal(await js('game.throws'),1);await wait(400);assert.equal(await js('game.throws'),1);await press('fire');await wait(690);await up();const total=await js('game.throws');assert.ok(total>=3);await wait(520);assert.equal(await js('game.throws'),total);
 const x0=await js('game.x');const right=await point('right'),fireBtn=await point('fire',2);await touch('touchStart',right);await touch('touchStart',right,fireBtn);await wait(300);assert.ok(await js(`game.x>${x0}&&game.throws>${total}&&active('right')&&active('fire')`));await touch('touchEnd');await wait(50);assert.equal(await js('held.size'),0);
 // Keep one contact down while the other taps and shifts on the attack button.
 const scaleBefore=await js('visualViewport.scale');
 await wait(450);const shotsBefore=await js('game.throws');
 await touch('touchStart',right);
 for(let i=0;i<4;i++){
  await touch('touchStart',fireBtn);
  await touch('touchMove',{...fireBtn,x:fireBtn.x+22});
  assert.ok(await js(`active('fire')&&active('right')`));
  await touch('touchEnd',fireBtn);
  assert.ok(await js(`!active('fire')&&active('right')`));
  assert.equal(await js('visualViewport.scale'),scaleBefore);
  await wait(100);
 }
 assert.ok(await js('game.throws')>shotsBefore);
 await touch('touchStart',fireBtn);await touch('touchEnd',right);
 assert.ok(await js(`active('fire')&&!active('right')`));
 await touch('touchEnd');assert.equal(await js('held.size'),0);
 console.log('PASS: independent release, repeated taps and stable viewport in Chrome');
 // Probe cancelable events, not a claim that Chrome implements Safari gestures.
 const zoomProbe=()=>js(`(()=>{
  const blocked=(target,type,count)=>{
   const event=new Event(type,{bubbles:true,cancelable:true});
   if(count)Object.defineProperty(event,'touches',{value:Array(count)});
   return !target.dispatchEvent(event);
  };
  return [blocked(document,'gesturestart'),blocked(screenCanvas,'gesturechange'),
   blocked($('fire').querySelector('path'),'touchstart',2),blocked($('right'),'touchmove',2),
   blocked($('fire'),'touchstart',1),blocked($('pause'),'touchstart',2),blocked($('power'),'touchstart',2)];
 })()`);
 assert.deepEqual(await zoomProbe(),[true,true,true,true,false,false,false],'Zoom guard during play');
 assert.ok(await js(`!!document.getElementById('pause')`),'REQ-017');
 await tap('pause');const paused=await js('JSON.stringify(game)');await wait(300);assert.equal(await js('JSON.stringify(game)'),paused);await shot('pause');
 assert.deepEqual(await zoomProbe(),Array(7).fill(false),'No gesture interception in pause');
 await tap('start');assert.equal(await js('game.mode'),'play');
 const advanceRound=async()=>js(`for(let i=0;i<11000&&game.mode==='play';i++)advance(1/60)`);
 const enter=async stage=>{
  assert.deepEqual(await js('[game.mode,game.stage,game.line,game.time]'),['dialog',stage,0,180]);
  await wait(100);await shot('story'+stage);await tap('start');assert.equal(await js('game.line'),1);await tap('start');
  assert.equal(await js('game.mode'),'play');await js('for(let i=0;i<154;i++)advance(1/60)');await wait(80);await shot('scene'+stage);
 };
 await js(`audioFX.mute(true);held.set('qa','fire')`);await advanceRound();await enter(1);
 const carried=await js('game.notes');assert.ok(carried>0);assert.ok(await js('song.paused&&!song.src'));
 await advanceRound();await enter(2);assert.equal(await js('game.notes'),carried);assert.ok(await js('song.paused&&!song.src'));await advanceRound();
 assert.equal(await js('game.mode'),'win');await wait(100);await shot('win');assert.equal(await js('typeof finale'),'function');await tap('start');assert.equal(await js('game.notes'),0);
 await js(`for(let i=0;i<5000&&game.mode==='play';i++)advance(1/60)`);assert.equal(await js('game.mode'),'play');assert.ok(await js('game.hp===Infinity'));await shot('infinite');
 const key=(type,code)=>call('Input.dispatchKeyEvent',{type,code,key:code==='Space'?' ':code});
 const before=await js('game.x');await key('keyDown','ArrowLeft');await key('keyDown','Space');await wait(190);await key('keyUp','ArrowLeft');assert.ok(await js(`game.x<${before}&&game.throws>0`),'REQ-003');
 await js(`for(let i=0;i<2400&&game.power<10;i++)advance(1/60)`);await key('keyUp','Space');assert.equal(await js('game.power'),10);await shot('power');await key('keyDown','KeyE');await key('keyUp','KeyE');await js('audioFX.mute(false)');assert.equal(await js('game.power'),0);assert.ok(await js('game.burst>0'));
 assert.ok(await js(`typeof audioFX==='object'`),'REQ-034');
 const freqs=await js(`(()=>{const original=AudioContext.prototype.createOscillator;const log=[];try{AudioContext.prototype.createOscillator=function(){const o=original.call(this);const fn=o.frequency.setValueAtTime.bind(o.frequency);o.frequency.setValueAtTime=(value,t)=>{log.push(value);return fn(value,t)};return o};for(const k of ['throw','hit','note','full'])audioFX.play(k)}finally{AudioContext.prototype.createOscillator=original}return log})()`);assert.equal(freqs.length,9);assert.equal(new Set([freqs[0],freqs[2],freqs[4],freqs[6]]).size,4);console.log('sound pitches:',freqs);
 await tap('pause');assert.ok(await js(`!!document.getElementById('track')`),'REQ-035');
 assert.ok(await js(`(()=>{const input=$('track');input.focus();const ev=new KeyboardEvent('keydown',{code:'Enter',bubbles:true,cancelable:true});return input.dispatchEvent(ev)&&game.mode==='paused'})()`),'Enter on audio picker must not resume play');
 const wav=join(dir,'silence.wav'),sound=Buffer.alloc(8044);sound.write('RIFF');sound.writeUInt32LE(8036,4);sound.write('WAVEfmt ',8);sound.writeUInt32LE(16,16);sound.writeUInt16LE(1,20);sound.writeUInt16LE(1,22);sound.writeUInt32LE(8000,24);sound.writeUInt32LE(8000,28);sound.writeUInt16LE(1,32);sound.writeUInt16LE(8,34);sound.write('data',36);sound.writeUInt32LE(8000,40);sound.fill(128,44);writeFileSync(wav,sound);
 const doc=await call('DOM.getDocument'),field=await call('DOM.querySelector',{nodeId:doc.root.nodeId,selector:'#track'});await call('DOM.setFileInputFiles',{nodeId:field.nodeId,files:[wav]});await wait(180);await tap('start');await wait(160);assert.ok(await js('!song.paused&&song.currentTime>0'));
 await tap('pause');
 const select=async(id,file)=>{const input=await call('DOM.querySelector',{nodeId:doc.root.nodeId,selector:'#'+id});assert.ok(input.nodeId,'Track slot missing: '+id);await call('DOM.setFileInputFiles',{nodeId:input.nodeId,files:[file]});await wait(100)};
 for(const n of [1,2]){const clip=join(dir,`clip${n}.wav`);writeFileSync(clip,sound);await select('track'+n,clip)}
 const oldURL=await js('tracks[0].url');const swapped=join(dir,'replacement.wav');writeFileSync(swapped,sound);await select('track',swapped);
 assert.notEqual(await js('tracks[0].url'),oldURL);
 await shot('songs');await tap('start');await wait(120);
 await tap('sound');assert.ok(await js('muted&&song.muted'));await tap('sound');assert.ok(await js('!muted&&!song.muted'));
 await js(`window.wraps=0;song.addEventListener('seeked',()=>window.wraps++)`);await wait(1450);assert.ok(await js(`song.loop&&!song.paused&&window.wraps>0`));console.log('Audio loop OK');
 await size(1180,820);await wait(140);
 const touchKeys=['left','right','up','down','fire','pause','power','sound'];
 for(const name of touchKeys){assert.ok(await js(`(()=>{const b=document.getElementById('${name}').getBoundingClientRect();return b.width>=44&&b.height>=44&&b.left>=0&&b.top>=0&&b.right<=innerWidth&&b.bottom<=innerHeight})()`),name)}
 await tap('pause');await tap('start');await press('fire');await js(`audioFX.mute(true);for(let i=0;i<2700&&game.power<10;i++)advance(1/60)`);await up();assert.equal(await js('game.power'),10);await tap('power');assert.equal(await js('game.power'),0);
 for(let i=0;i<3;i++){
  if(i){assert.ok(await js('song.paused'));await enter(i)}
  assert.ok(await js(`song.currentSrc===tracks[${i}].url&&!song.paused&&song.currentTime>0`),'stage audio '+i);
  await press('fire');await advanceRound();await up();
 }
 assert.equal(await js('game.mode'),'win');await tap('start');assert.ok(await js('game.hp===Infinity&&game.stage===0'));console.log('PASS: touch controls, special attack, touch win and replay');
 assert.ok(await js(`!song.paused&&song.src===tracks[0].url`));
 await js(`audioFX.mute(true);held.set('reload','fire')`);await advanceRound();assert.ok(await js(`game.stage===1&&game.notes>0`));
 await call('Page.reload',{ignoreCache:true});await wait(500);assert.ok(await js(`game.stage===0&&game.notes===0&&game.mode==='intro'&&tracks.every(t=>!t.url)`));console.log('PASS: clean restart after reload');
 const playSelection=async stage=>{
  assert.deepEqual(await js('[game.mode,game.stage,game.notes]'),['intro',stage,0]);
  await tap('start');assert.deepEqual(await js('[game.mode,game.stage,game.line,$("setup").hidden]'),['dialog',stage,0,true]);
  await tap('start');await tap('start');assert.equal(await js('game.mode'),'play');
 };
 for(const stage of [1,2,0]){
  await tap('level'+stage);await shot('preview'+stage);
  assert.ok(await js(`$('level${stage}').getAttribute('aria-pressed')==='true'`));
  await playSelection(stage);
  await js(`held.set('test','fire')`);await advanceRound();
  assert.ok(await js(`game.mode==='win'&&game.stage===${stage}&&game.notes>0`));
  await tap('start');assert.deepEqual(await js('[game.mode,game.stage,game.notes]'),['play',stage,0]);
  await tap('pause');await tap('menu');assert.equal(await js('game.mode'),'intro');
 }
 await tap('allLevels');await playSelection(0);await advanceRound();await enter(1);await advanceRound();await enter(2);await advanceRound();
 await tap('menu');assert.deepEqual(await js('[game.mode,game.stage,game.notes]'),['intro',0,0]);
 assert.ok(await js(`(()=>{const b=$('level1');b.focus();return ['Enter','Space'].every(code=>b.dispatchEvent(new KeyboardEvent('keydown',{code,bubbles:true,cancelable:true})))&&game.mode==='intro'})()`));
 console.log('PASS: single levels, replay, menu, full tour');
 for(const [w,h] of [[1024,631],[1180,725],[568,320],[390,844],[768,512]]){
  await size(w,h);await wait(100);await shot('options'+w);
  assert.ok(await js(`Array.from(document.querySelectorAll('#setup button,#start')).every(b=>{
   const r=b.getBoundingClientRect();return r.width>=44&&r.height>=44&&b.scrollWidth<=b.clientWidth+1&&r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth&&document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===b
  })`),'touch targets '+w);
 }
 for(const seconds of [60,120,180,300,600,30]){
  await tap('time'+seconds);
  assert.ok(await js(`game.mode==='intro'&&game.time===${seconds}&&$('time${seconds}').getAttribute('aria-pressed')==='true'`));
 }
 await tap('level1');await shot('quickHotel');await playSelection(1);
 await tap('pause');const remain=await js('game.time');assert.ok(remain>28&&remain<=30);
 await wait(150);assert.equal(await js('game.time'),remain);await tap('start');await advanceRound();
 assert.equal(await js('game.mode'),'win');await tap('start');assert.ok(await js('game.stage===1&&game.time<=30&&game.time>28'));
 await tap('pause');await tap('menu');await tap('allLevels');await playSelection(0);
 for(let stage=1;stage<3;stage++){
  await advanceRound();assert.deepEqual(await js('[game.mode,game.time,game.stage]'),['dialog',30,stage]);
  await tap('start');await tap('start');
 }
 await advanceRound();assert.equal(await js('game.mode'),'win');
 await call('Page.reload',{ignoreCache:true});await wait(450);
 assert.ok(await js(`game.time===180&&$('allLevels').ariaPressed==='true'&&$('time180').ariaPressed==='true'`));
 console.log('PASS: duration buttons, pause, replay, 30s tour and default reset');
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);console.log('PASS: start and play, no exceptions, no remote requests');
}finally{ws?.close();chrome.kill();await wait(350);try{rmSync(profile,{recursive:true,force:true,maxRetries:4})}catch{}}
