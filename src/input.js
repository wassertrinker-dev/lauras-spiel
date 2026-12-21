const held=new Map(),directions=['left','up','right','down'];
const active=k=>[...held.values()].includes(k);
function highlight(){for(const id of directions)$(id).classList.toggle('on',active(id))}
function release(){held.clear();highlight()}
function bindPad(e){
 const r=$('pad').getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;
 const id=Math.max(Math.abs(dx),Math.abs(dy))<.095?'':Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down');
 held.set(e.pointerId,id);highlight();
}
$('pad').onpointerdown=e=>{e.preventDefault();$('pad').setPointerCapture(e.pointerId);bindPad(e)};
$('pad').onpointermove=e=>{if($('pad').hasPointerCapture(e.pointerId))bindPad(e)};
function lift(e){held.delete(e.pointerId);highlight()}
for(const type of ['pointerup','pointercancel','lostpointercapture'])$('pad').addEventListener(type,lift);
window.addEventListener('blur',release);
window.addEventListener('contextmenu',e=>e.preventDefault());
// Safari can claim a pinch even while the game has pointer capture.
// Keep single taps and click-driven buttons (pause, power, audio) native.
function preventPlayZoom(e){
 if(game.mode==='play'&&e.cancelable)e.preventDefault();
}
const gestureOptions={capture:true,passive:false};
for(const type of ['gesturestart','gesturechange']){
 document.addEventListener(type,preventPlayZoom,gestureOptions);
}
function preventMultiTouchZoom(e){
 if(e.touches.length>1)preventPlayZoom(e);
}
for(const type of ['touchstart','touchmove']){
 for(const id of ['pad','fire'])$(id).addEventListener(type,preventMultiTouchZoom,gestureOptions);
}
function move(g,x,y,dt){
 const v=280*dt/Math.max(1,Math.hypot(x,y)),px=g.x,py=g.y;
 // Leave space for the full staff and sword swing at the front of the stage.
 const margin=[154,242,264][g.stage??0];
 g.x=Math.max(margin,Math.min(1200-margin,g.x+x*v));
 g.y=Math.max(423,Math.min(558,g.y+y*v));
 const d=Math.hypot(g.x-px,g.y-py);g.stride=(g.stride||0)+d*.047;g.run=d>.01?1:0;if(x)g.face=Math.sign(x);
}
$('fire').onpointerdown=e=>{e.preventDefault();$('fire').setPointerCapture(e.pointerId);held.set(e.pointerId,'fire');fire(game)};
for(const type of ['pointerup','pointercancel','lostpointercapture'])$('fire').addEventListener(type,lift);
$('power').onclick=()=>wave(game);
const keys={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right',Space:'fire'};
window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.target?.type==='file')return;
 if(e.code==='Escape'){if(!e.repeat){if(game.mode==='paused')begin();else halt()}return}
 if(game.mode!=='play'){
  if(e.target?.closest?.('#setup, #menu, #sound'))return;
  if(e.code==='Enter'||e.code==='Space'){e.preventDefault();if(!e.repeat)$('start').click()}
  return;
 }
 if(e.code==='KeyE'){if(!e.repeat)wave(game);return}
 const k=keys[e.code];if(!k)return;e.preventDefault();if(e.repeat)return;
 held.set(e.code,k);highlight();if(k==='fire')fire(game);
});
window.addEventListener('keyup',e=>{held.delete(e.code);highlight()});
// controls
