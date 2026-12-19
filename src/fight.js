function damage(g,dt){
 g.safe=Math.max(0,g.safe-dt);if(g.safe>0)return;
 for(const f of g.foes){
  if(Math.abs(f.x-g.x)<72&&Math.abs(f.y-g.y)<55){
   if(Number.isFinite(g.hp))g.hp--;
   audioFX.play('hurt');g.safe=3.2;
   // Give the player space, even with several overlapping enemies.
   for(const other of g.foes){
    if(Math.abs(other.x-g.x)<130)other.x=Math.min(1256,g.x+330+(other.id??0)%3*72);
   }
   break;
  }
 }
}
function nearest(g){
 let best,distance=608;
 for(const f of g.foes){const d=Math.hypot(f.x-g.x,f.y-g.y);if(f.x<1200&&d<=distance){best=f;distance=d}}
 return best;
}
function fire(g){
 if(g.mode!=='play'||g.cool>0)return;
 const kind=tour[g.stage].look;
 g.cool=[.41,.56,.34][g.stage];g.swing=.26;g.throws++;audioFX.play('throw');
 const target=nearest(g);if(target)g.face=Math.sign(target.x-g.x)||1;
 g.shots.push({kind,x:g.x+72*g.face,y:g.y-98,dir:g.face,age:0,target});
}
function flight(g,dt){
 g.cool-=dt;g.swing=Math.max(0,g.swing-dt);if(active('fire'))fire(g);
 for(const a of g.shots){a.age+=dt;const f=a.target;
  if(f&&!g.foes.includes(f)){a.done=true;continue}
  if(!f){a.x+=dt*920*a.dir;continue}
  const dx=f.x-a.x,dy=f.y-77-a.y,d=Math.hypot(dx,dy),step=Math.min(1,dt*(a.kind==='sun'?1350:1020)/(d||1));
  a.x+=dx*step;a.y+=dy*step;
  if(d<34||step===1){
   a.done=true;defeat(g,f,false);
   if(a.kind==='moon')for(const nearby of [...g.foes]){
    if(nearby.x<=1200&&Math.hypot(nearby.x-f.x,nearby.y-f.y)<146)defeat(g,nearby,false);
   }
  }
 }
 g.shots=g.shots.filter(a=>!a.done&&a.age<(a.target?1.1:.61));
}
function defeat(g,f,wave){
 const index=g.foes.indexOf(f);if(index<0)return;
 if(!wave){audioFX.play('hit');if(g.power===9)audioFX.play('full');g.power=Math.min(10,g.power+1)}
 if(f.shield&&!wave){f.shield=false;f.x+=34;return}
 g.foes.splice(index,1);
 g.drops.push({x:f.x,y:f.y-77,age:0});
 // reward
}
function wave(g){
 if(g.mode!=='play'||g.power!==10)return;
 audioFX.play('wave');g.power=0;g.burst=.92;g.safe=2;g.shots=[];
 for(const f of [...g.foes])if(f.x<1240)defeat(g,f,true);
}
function rings(g){if(g.burst<=0)return;local(g.x,g.y-95,()=>{
 c.globalAlpha=Math.min(1,g.burst*3);
 const colors=[[mint,milk,gold],[gold,'#71e6a9',milk],[pink,milk,'#cc9dff']][g.stage];
 for(let i=0;i<3;i++){const r=(.92-g.burst)*1450-i*96;if(r<1)continue;
 oval(0,0,r,r*.44,null,colors[i],12-i*2);
 for(let j=0;j<20;j++)star(r*Math.cos(j*.314),r*.44*Math.sin(j*.314),21,colors[i],4+g.stage,j+g.burst)
 }
})}
function drawShots(g){for(const a of g.shots){
 local(a.x,a.y,()=>{c.scale(a.dir,1);
  if(a.kind==='moon'){
   path('M-28 -59Q78 0 -28 59Q29 0 -28 -59Z',gold,ink,3);path('M-35 -49Q21 0 -35 49Q0 0 -35 -49Z',mint);star(15,-13,13,milk);return;
  }
  if(a.kind==='sun'){
   path('M-105 27L-8 -21L40 -23L-2 4Z',pink,ink,3);path('M-78 16L-6 -16L27 -20L-8 -4Z',milk);star(5,-9,21,'#ffd6eb');return;
  }
  path('M-100 -4L-3 -15V13Z','#91fff48f');line(-62,0,0,0,milk,4);star(0,0,32,mint,4,a.age*14,ink);star(0,0,20,milk,4,a.age*14);oval(0,0,6,6,gold)})
}}
