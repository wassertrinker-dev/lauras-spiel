function approach(g,dt){
 const stage=g.stage??0;g.spawnIn-=dt;
 if(g.spawnIn<=0&&g.foes.length<5){
  const id=g.serial++;g.foes.push({x:1256,y:433+(id*73)%120,id,age:0,shield:stage===2&&id%3===0,weave:stage>0&&id%2===0});
  g.spawnIn=id%5===3?1.35:3.1-stage*.31;
 }
 for(const f of g.foes){
  f.age+=dt;const v=dt*(88+stage*16+f.id%3*6);
  f.x+=Math.sign(g.x-f.x)*Math.min(v,Math.abs(g.x-f.x));
  const sway=f.weave?Math.sin(f.age*2.7+f.id)*Math.min(66,Math.abs(g.x-f.x)*.18):0;
  const goal=Math.min(554,Math.max(423,g.y+sway));
  f.y+=Math.sign(goal-f.y)*Math.min(dt*(f.weave?106:32),Math.abs(goal-f.y));
 }
}
function demon(f){
 const tone=f.id%3,coral=['#b491ff','#ff7b99','#56edd9'][tone],base=['#6940c4','#ac3666','#0c858b'][tone];
 const flap=Math.sin(f.age*7+tone),s=f.size||.9;oval(f.x,f.y,50*s,10*s,'#28184a44');
 local(f.x,f.y-77+flap*7,()=>{
  if(f.shield){
   oval(0,0,81,78,'#66eaff35','#71f6ff',6);oval(0,0,74,72,null,'#ffffffaa',2);
   path('M-65 -20Q-62 -51 -27 -59',null,milk,5);star(-69,19,12,milk);star(72,-30,10,mint);
  }
  for(const a of [-1,1]){c.save();c.scale(a,1);
   local(34,7,()=>{path('M0 10Q11 -34 55 -38Q38 -20 48 -7Q24 -10 23 14Q13 4 0 23Z',base,ink,4);path('M6 4Q20 -20 43 -28Q27 -17 22 -6Q16 -7 6 4Z',coral)},1,flap*.24);
   path('M17 25Q39 35 33 49Q17 56 7 30',base,ink,4);
   path('M8 -24Q42 -39 39 -66Q60 -49 44 -15Z',gold,ink,4);line(37,-45,48,-42,'#e48060',4);c.restore();
  }
  path('M-51 -4Q-50 -43 -3 -46Q48 -43 50 -2Q53 41 1 43Q-53 40 -51 -4Z',grad(-46,36,coral,base),ink,5);
  path('M-42 1Q-41 -25 -15 -19Q-7 -16 2 -19Q36 -28 38 3Q36 28 -3 26Q-41 27 -42 1Z',ink);
  for(const a of [-1,1])local(a*19-3,0,()=>{oval(-2,0,8,11,'#ffec85');oval(-3,-4,4,4,milk);line(-10*a,-10,8*a,-16,ink,5);oval(6*a,14,7,3,'#ff7b96')},1,a*.22);
  path('M-14 11Q-5 16 6 10L0 19L-5 15L-9 20Z',milk);
  star(-4,-31,10,milk,4);oval(-28,-31,7,3,'#ffffff8c');
 },s,.07*flap);
}
function cast(g){
 if(g.mode==='intro'||g.mode==='dialog'){
  demon({x:900,y:511,id:0,shield:g.stage===2,age:.05,size:1.13});demon({x:1052,y:418,id:1,age:.42,size:.74});demon({x:759,y:550,id:2,age:.61,size:.67});idol(g);
 }else for(const actor of [g,...g.foes].sort((a,b)=>a.y-b.y))actor===g?idol(g):demon(actor);
}
