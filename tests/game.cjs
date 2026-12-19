// Deterministic checks for gameplay; real gestures are exercised in play.mjs.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');const canvas={getContext:()=>({})};
const el=()=>({addEventListener(){},pause(){},classList:{toggle(){}}});
const scope={performance:{now:()=>0},document:{querySelector:()=>canvas,getElementById:el,addEventListener(){}},window:el(),requestAnimationFrame(){},assert};
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0],scope);
const check=js=>vm.runInNewContext(`{${js}}`,scope);
check(`assert.ok(Array.isArray(game.foes),'missing foes');const g={foes:[],spawnIn:0,serial:0,x:320,y:480};approach(g,.01);const x=g.foes[0].x;assert.ok(x>1200);approach(g,1);assert.ok(g.foes[0].x<x)`);
check(`const g={x:200,y:500,foes:[{x:560,y:480},{x:320,y:510}]};assert.equal(nearest(g),g.foes[1]);g.foes=[{x:1100,y:500}];assert.equal(nearest(g),undefined)`);
check(`const g={...game,mode:'play',foes:[],shots:[]};fire(g);for(let i=0;i<60;i++)flight(g,1/60);assert.equal(g.shots.length,0);g.foes=[{x:600,y:450}];fire(g);for(let i=0;i<60;i++)flight(g,1/60);assert.equal(g.foes.length,0)`);
check(`const g={...game,foes:[],mode:'play',shots:[]};fire(g);assert.equal(g.power,0);for(let i=0;i<11;i++){let f={x:420,y:510};g.foes.push(f);defeat(g,f,false);assert.equal(g.power,Math.min(10,i+1))}`);
check(`assert.equal(powerLabel(0),'POWER   0 / 10');assert.equal(powerLabel(4),'POWER   4 / 10');assert.ok(powerLabel(10).includes('TIPP'))`);
check(`const g={...game,mode:'play',power:9,foes:[{x:500,y:480},{x:1050,y:500},{x:1250,y:534}]};wave(g);assert.equal(g.foes.length,3);g.power=10;wave(g);assert.equal(g.foes.length,1);assert.equal(g.power,0);assert.ok(g.burst>0)`);
check(`const g={...game,foes:[{x:510,y:430},{x:850,y:510}],drops:[],mode:'play',power:10};wave(g);assert.equal(g.drops.length,2);const f={x:499,y:470};g.foes.push(f);defeat(g,f,false);assert.equal(g.drops.length,3);notes(g,.15);assert.ok(g.drops[0].y>353);for(let i=0;i<80;i++)notes(g,1/60);assert.equal(g.notes,3);assert.equal(g.drops.length,0)`);
check(`assert.equal(game.hp,Infinity);const g={...game,foes:[{x:game.x+25,y:game.y}]};damage(g,1/60);assert.ok(g.safe>0);assert.equal(g.hp,Infinity);for(let i=0;i<99;i++){g.foes[0].x=g.x;damage(g,4);assert.equal(g.hp,Infinity)}`);
check(`
 for(const playing of [true,false]){
  Object.assign(game,fresh());begin();let points=0;
  for(let stage=0;stage<3;stage++){
   assert.equal(game.stage,stage);assert.equal(game.time,180);
   if(playing)held.set('test','fire');
   for(let i=0;i<10799;i++)advance(1/60);
   assert.equal(game.mode,'play');assert.equal(game.hp,Infinity);advance(1/60);
   assert.equal(game.mode,stage<2?'dialog':'win');assert.equal(held.size,0);
   if(playing)assert.ok(game.notes>points);points=game.notes;
   if(stage<2){
    const frozen=JSON.stringify(game);advance(10);assert.equal(JSON.stringify(game),frozen);
    assert.equal(game.line,0);continueStory();assert.equal(game.mode,'dialog');continueStory();assert.equal(game.mode,'play');
   }
  }
  continueStory();assert.equal(game.stage,0);assert.equal(game.notes,0);
 }
`);
check(`Object.assign(game,fresh());begin();held.set('test','fire');for(let i=1;i<=900;i++)tick(i*200);assert.equal(game.mode,'dialog');assert.equal(game.stage,1);assert.equal(game.time,180)`);
check(`assert.equal(typeof paintHotel,'function');assert.equal(painters[1],paintHotel)`);
check(`assert.equal(typeof paintStage,'function');assert.equal(painters[2],paintStage)`);
check(`assert.equal(new Set(tour.map(h=>h.look)).size,3);for(let n=0;n<3;n++){const g=fresh(n);move(g,1,0,.1);assert.ok(g.x>300);assert.ok(tour[g.stage].look)}`);
check(`for(const [i,kind] of ['star','moon','sun'].entries()){const g=fresh(i);g.mode='play';g.foes=[{x:500,y:490},{x:525,y:500}];fire(g);assert.equal(g.shots[0].kind,kind);for(let f=0;f<60;f++)flight(g,1/60);assert.equal(g.foes.length,i===1?0:1)}`);
check(`assert.equal(new Set(tour.map(h=>attackPose(h.look,.5).angle)).size,3);for(const h of tour)assert.equal(attackPose(h.look,0).angle,0)`);
check(`const plane=fresh(),hotel=fresh(1),show=fresh(2);
 for(const g of [plane,hotel,show]){for(let i=0;i<60;i++)approach(g,1/60)}
 assert.ok(plane.foes[0].x>hotel.foes[0].x);assert.ok(hotel.foes[0].x>show.foes[0].x);
 const v=[];for(let i=0;i<180;i++){const y=hotel.foes[0].y;approach(hotel,1/60);v.push(hotel.foes[0].y-y)}assert.ok(Math.min(...v)<0&&Math.max(...v)>0);
 const target=show.foes[0];assert.ok(target.shield);defeat(show,target,false);assert.equal(target.shield,false);assert.equal(show.drops.length,0);assert.equal(show.power,1);defeat(show,target,false);assert.equal(show.drops.length,1);
 show.foes=[{shield:true,x:470,y:480}];show.mode='play';show.power=10;wave(show);assert.equal(show.foes.length,0);`);
check(`for(let i=0;i<3;i++){const g=fresh(i);approach(g,.01);assert.ok(g.foes[0].x>1200);for(let f=0;f<50;f++)approach(g,1/60);assert.ok(g.foes[0].x<1200&&g.foes[0].x>1000)}`);
check(`for(let n=0;n<3;n++){Object.assign(game,fresh(n));begin();for(let j=0;j<5400;j++)advance(1/60);assert.equal(game.hp,Infinity);assert.equal(game.stage,n);assert.equal(game.mode,'play');assert.ok(game.foes.length>0)}`);
check(`for(let i=0;i<3;i++){
 Object.assign(game,fresh(i));begin();tick(100000);assert.ok(Math.abs(game.time-80)<1e-6);
 halt();advance(35);assert.ok(Math.abs(game.time-80)<1e-6);begin();tick(79980);
 assert.equal(game.mode,'play');tick(80000);assert.equal(game.mode,i===2?'win':'dialog');
}`);
check(`for(let n=0;n<3;n++){
 Object.assign(game,fresh(n));begin();tick(179990);assert.ok(game.foes.length>0);tick(180000);
 assert.equal(game.foes.length,0);assert.equal(game.mode,n<2?'dialog':'win');
}`);
// next
