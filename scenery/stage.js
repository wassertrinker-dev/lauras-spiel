// Static concert scenery; the caller owns caching and animated lights.
function paintStage(){
 c.save();
 c.beginPath();c.rect(0,84,1200,536);c.clip();
 box(0,84,1200,316,0,grad(84,400,'#111a42','#212453','#30204d','#171d3d'));
 // A recessed, faceted LED wall behind the performers.
 path('M180 151L600 112L1020 151L978 370H222Z','#151936','#4b4d80',5);
 path('M198 160L600 125L1002 160L961 358H239Z',grad(125,358,'#252259','#171943','#30204d'));
 for(let x=250;x<=950;x+=70)line(x,155,600+(x-600)*.91,351,'#76e4f014',1);
 for(let y=180;y<=330;y+=30)line(220,y,980,y,'#b67bc01a',1);
 star(600,241,113,'#b8236e',5,0,'#ff62ae');
 star(600,241,92,'#293c72',5,0,'#68e9f2');
 star(600,241,65,'#ef4e98',5,0,'#ffb1d1');
 star(600,241,43,'#3b85a8',5,0,'#b6faff');
 for(const x of [348,852]){
  star(x,235,41,'#294d78',5,0,'#52dce7');
  star(x,235,23,'#d33b83',5,0,'#ff92be');
 }
 for(const x of [280,420,780,920])star(x,285,8,'#75eaf1',4,.2);
 // Dimensional overhead truss and fixed projector housings.
 box(0,84,1200,19,0,'#10172f');
 box(0,103,1200,34,2,grad(103,137,'#657395','#283653','#151c38'),'#10152d',3);
 line(0,109,1200,109,'#a5b7cd',2);line(0,130,1200,130,'#10152d',3);
 for(let x=0;x<1200;x+=60){
  line(x,109,x+30,130,'#91a4bd',2);line(x+30,130,x+60,109,'#91a4bd',2);
 }
 for(const x of [145,365,600,835,1055]){
  line(x,136,x,145,'#0d1228',5);
  box(x-24,143,48,20,5,'#10162f','#657391',2);
  path(`M${x-19} 161H${x+19}L${x+14} 179H${x-14}Z`,'#1b2541','#73829d',2);
  oval(x,177,12,4,'#9babc0');oval(x,177,7,2,'#d1e4ee');
 }
 // Side speaker stacks frame the scene without entering the floor.
 for(const x of [42,1080]){
  box(x,192,78,177,9,'#0d142c','#506180',3);
  box(x+6,198,66,165,5,'#19223c','#080e22',2);
  for(const y of [228,284,337]){
   oval(x+39,y,22,22,'#0b1126','#485676',2);
   oval(x+39,y,13,13,'#242f4b','#344865',2);
   oval(x+39,y,5,5,'#10182d');
  }
 }
 // Two rows of audience silhouettes and glowsticks, confined to the rear.
 for(let row=0;row<2;row++){
  const base=373+row*18;
  for(let i=0;i<30;i++){
   const x=i*43+(row?18:-3), head=base-18-(i%3)*3;
   const shade=row?'#0c142b':'#222342';
   oval(x,head,10+row,11+row,shade);
   box(x-13,head+8,26,base-head,9,shade);
   if((i+row)%3===0){
    const dir=i%2?1:-1;
    line(x+dir*6,head+12,x+dir*19,head-6,shade,6);
    line(x+dir*19,head-6,x+dir*23,head-20,(i%2?'#ff67ad':'#75f4ef'),3);
    oval(x+dir*23,head-20,3,3,(i%2?'#ffb6d2':'#c6ffff'));
   }
  }
 }
 box(0,395,1200,7,0,'#697ba0');
 box(0,402,1200,218,0,grad(402,620,'#32355b','#252e50','#192441'));
 // Restrained, translucent reflections leave a calm play area.
 path('M365 402H493L458 570H272Z',grad(402,570,'#f0559a30','#f0559a00'));
 path('M707 402H835L928 570H742Z',grad(402,570,'#55d8ed28','#55d8ed00'));
 path('M535 402H665L710 596H490Z',grad(402,596,'#a879d71c','#a879d700'));
 for(const y of [425,466,520,590])line(0,y,1200,y,'#a0b6d21a',1);
 line(0,404,1200,404,'#9ddce079',2);
 c.restore();
}
