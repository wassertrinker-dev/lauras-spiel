function notes(g,dt){
 for(const d of g.drops){
  d.age+=dt;
  if(d.age<.33)d.y+=dt*145;
  else{const k=Math.min(1,dt*6.8); d.x+=(g.x-d.x)*k;d.y+=(g.y-96-d.y)*k}
  if(d.age>.97){g.notes++;audioFX.play('note');d.done=true}
 }
 g.drops=g.drops.filter(d=>!d.done);
}
function noteIcon(x,y,z){local(x,y,()=>{
 path('M-16 13V-22L20 -30V12H12V-15L-8 -10V13Z',gold,ink,4);
 oval(-19,15,12,9,gold,ink,3);oval(10,11,12,9,gold,ink,3);line(-12,-19,16,-25,milk,3)
},z)}
function drawNotes(g){for(const d of g.drops){const r=Math.min(1,d.age*2.7);noteIcon(d.x,d.y,1.15-.62*r);
 for(let j=0;j<7;j++){const a=j*Math.PI*2/7;star(d.x+Math.cos(a)*r*98,d.y+Math.sin(a)*r*82,(1-r)*17,j%2?mint:milk,4,a)}
}}