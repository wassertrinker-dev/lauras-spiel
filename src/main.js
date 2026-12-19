const startingLives=Infinity;
const tour=[
 {place:'WOLKENFLUG',name:'NIA',look:'star',lines:['Hör mal! Wo sind die Noten?', 'Da! Die Dämonen haben sie!']},
 {place:'HOTEL',name:'JUNA',look:'moon',lines:['Wir sind im Hotel!', 'Da piepst es hinter dem Sofa!']},
 {place:'KONZERT',name:'KIKI',look:'sun',lines:['Die Bühne leuchtet schon!', 'Hol die letzten Noten zurück!']}
];
let levelSeconds=180;
function fresh(stage=0,notes=0){return {stage,line:0,hp:startingLives,safe:0,stride:0,run:0,drops:[],notes,burst:0,power:0,foes:[],spawnIn:0,serial:0,shots:[],throws:0,cool:0,swing:0,mode:'intro',time:levelSeconds,t:0,x:300,y:507,face:1}}
const game=fresh();
// null plays the whole tour; a number plays only that stage.
let selectedStage=null;
function resetRound(){Object.assign(game,fresh(selectedStage??0))}
function bindChoices(ids,select){
 ids.forEach((id,i)=>{
  $(id).onclick=()=>{
   if(game.mode!=='intro')return;
   select(i);
   for(const name of ids)$(name).setAttribute('aria-pressed',String(name===id));
   resetRound();
  };
 });
}
bindChoices(['allLevels','level0','level1','level2'],i=>{selectedStage=i===0?null:i-1});
const durations=[30,60,120,180,300,600];
bindChoices(durations.map(s=>'time'+s),i=>{levelSeconds=durations[i]});
$('menu').onclick=()=>{
 if(game.mode!=='paused'&&game.mode!=='win')return;
 if(song.src)song.currentTime=0;
 resetRound();$('choose').hidden=true;$('menu').hidden=true;$('setup').hidden=false;
 $('start').textContent='▶  SPIELEN';
};
function halt(){
 if(game.mode!=='play')return;
 song.pause();showTracks();$('menu').hidden=false;release();game.mode='paused';$('start').textContent='▶  WEITER';$('start').hidden=false;$('deck').hidden=true;
}
$('pause').onclick=halt;
document.addEventListener('visibilitychange',()=>{if(document.hidden)halt()});
window.addEventListener('blur',halt);
function finish(){
 song.pause();if(song.src)song.currentTime=0;release();$('start').hidden=false;$('deck').hidden=true;
 game.notes+=game.drops.length;game.drops=[];game.foes=[];game.shots=[];game.burst=0;game.safe=0;
 if(game.hp&&selectedStage===null&&game.stage+1<tour.length){
  audioFX.play('full');
  Object.assign(game,fresh(game.stage+1,game.notes));continueStory();return;
 }
 if(game.hp)audioFX.play('win');
 $('menu').hidden=!game.hp;
 game.mode=game.hp?'win':'retry';$('start').textContent='NOCH MAL';
}
function begin(){
 if(game.mode==='win')resetRound();
 else if(game.mode==='retry')Object.assign(game,fresh(game.stage));
 audioFX.unlock();$('choose').hidden=true;$('menu').hidden=true;$('setup').hidden=true;playTrack();
 last=performance.now();game.mode='play';$('start').hidden=true;$('deck').hidden=false;
}
function continueStory(){
 if(game.mode==='intro'){$('setup').hidden=true;game.line=0;game.mode='dialog';audioFX.unlock()}
 else if(game.mode==='dialog')game.line++;
 if(game.mode==='dialog'&&game.line<tour[game.stage].lines.length){$('start').textContent=game.line?'LOS GEHT’S!':'WEITER  ▸';return}
 begin();
}
$('start').onclick=continueStory;
// A held attack may release over the newly visible canvas. Only a fresh tap counts.
let storyTap;
screenCanvas.onpointerdown=e=>{if(game.mode==='dialog')storyTap={id:e.pointerId,stage:game.stage,line:game.line}};
screenCanvas.onpointercancel=()=>{storyTap=null};
screenCanvas.onpointerup=e=>{
 const tap=storyTap;storyTap=null;
 if(game.mode==='dialog'&&tap?.id===e.pointerId&&tap.stage===game.stage&&tap.line===game.line)continueStory();
};
function advance(dt){if(game.mode!=='play')return;game.t+=dt;game.time=Math.max(0,game.time-dt);
 move(game,active('right')-active('left'),active('down')-active('up'),dt);
 flight(game,dt);
 approach(game,dt);
 game.burst=Math.max(0,game.burst-dt);
 notes(game,dt);
 damage(game,dt);
 if(game.time<1e-8||game.hp===0)finish();
 // update
}
function draw(){c=ctx;c.setTransform(1.5,0,0,1.5,0,0);
 box(0,0,1200,800,0,grad(0,800,'#6797df','#f8cbca','#373465'));
 cabin(game.stage);if(game.stage===2)lightShow(game.t);
 rings(game);
 if(game.mode!=='win')cast(game);
 drawShots(game);
 drawNotes(game);
 // actors
 box(0,0,1200,84,0,ink);text(tour[game.stage].place,31,43,27,mint,'left',0,true);
 text((game.stage+1)+' / 3',482,43,23,milk);
 const t=Math.ceil(game.time);text(Math.floor(t/60)+':'+String(t%60).padStart(2,'0'),600,43,38);
 meter(game);
 noteIcon(787,40,.75);text(String(game.notes),822,44,32,gold,'left');
 hearts(game.hp);
 // hud
 if(game.mode==='intro'){
  local(60,0,brand,.9);box(0,583,1200,217,0,ink);
  text('Links laufen. Rechts „Angriff“ halten. Du zielst automatisch!',600,545,26,milk,'center',8);
 }
 if(game.mode==='paused'){
  box(0,84,1200,716,0,'#1c173ccc');text('PAUSE',600,218,78,gold,'center',8,true);
  text('Links bewegen. Rechts zum Angriff gedrückt halten.',600,319,32);
  text('Power voll? Tippe auf die Leiste!',600,379,29,mint);
 }
 if(game.mode==='win')finale(game);
 if(game.mode==='retry'){
  box(0,84,1200,716,0,'#1c173ccf');text('FAST GESCHAFFT!',600,248,65,gold,'center',11,true);
  text('Wir probieren es noch einmal!',600,347,34);
 }
 if(game.mode==='dialog'){
  local(600,214,()=>{
   path('M-234 60L-262 120L-169 60',milk,ink,6);
   box(-318,-57,636,129,34,milk,ink,6);box(-281,-77,115,41,20,pink,ink,4);
   text(tour[game.stage].name,-224,-55,24,milk,'center',0,true);text(tour[game.stage].lines[game.line],0,12,35,ink);
   star(285,-43,17,gold,5,.25,ink)
  });
 }
 // overlays
}
let last;
function tick(ms){
 // Keep all active elapsed time while limiting individual physics steps.
 let elapsed=Math.max(0,(ms-(last??ms))/1000);last=ms;
 while(elapsed>1e-10&&game.mode==='play'){
  const step=Math.min(1/60,elapsed);advance(step);elapsed-=step;
 }
}
function frame(ms){tick(ms);draw();requestAnimationFrame(frame)}
requestAnimationFrame(frame);
