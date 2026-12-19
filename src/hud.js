function powerLabel(v){return v===10?'MUSIKWELLE • TIPP!':'POWER   '+v+' / 10'}
function hearts(hp){
 if(hp===Infinity){
  box(286,14,144,56,28,'#191837','#5c538a',2);
  path('M371 42C385 19 402 27 402 42S385 65 371 42S340 19 340 42S357 65 371 42',null,milk,5);
  local(311,42,()=>path('M0 17L-15 3C-28 -11 -9 -24 0 -12C8 -24 27 -12 15 3Z',pink,'#ffd3cb',2.5),.9);
  return;
 }
 for(let i=0;i<5;i++)local(275+i*44,42,()=>{
 path('M0 17L-15 3C-28 -11 -9 -24 0 -12C8 -24 27 -12 15 3Z',i<hp?pink:'#494171',i<hp?'#ffd3cb':'#6d6495',2.5);
 if(i<hp)line(-12,-7,-9,-10,milk,3)
})}
function meter(g){
 if(g.mode!=='play')return;
 const full=g.power===10;
 text(powerLabel(g.power),600,684,29,full?gold:milk,'center',0,true);
 box(349,712,502,41,20,'#13122a',full?gold:'#786fa7',3);
 for(let i=0;i<10;i++)box(359+i*49,720,41,25,9,i>=g.power?'#3a355f':full?gold:mint);
 for(let x of [330,870])star(x,733,full?22+3*Math.sin(g.t*7):13,full?gold:mint,4);
}