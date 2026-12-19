// End card: the three performers reunite. The score never gates a win.
function finale(g){
 box(0,84,1200,716,0,'#1c173c77');
 for(let k=0;k<95;k++){
  const x=(k*181+87)%1199,y=95+(k*71)%536;
  if(x>152&&x<1048&&y<232)continue;
  local(x,y,()=>box(-3,-8,6,16,2,[pink,mint,gold,milk][k%4]),1,k*2.7);
 }
 text('GESCHAFFT, LAURA!',600,153,67,gold,'center',11,true);
 text('Die Musik ist zurück!',600,214,33,milk,'center',7);
 for(const [stage,x,y,face] of [[0,293,502,1],[2,895,502,-1],[1,589,530,1]]){
  oval(x,y+3,134,25,'#ffc86221',stage===1?gold:mint,3);
  idol({...fresh(stage),mode:'win',x,y,face,t:1+stage*.42});
 }
 box(402,563,396,76,38,ink,'#786cae',3);noteIcon(459,602,.9);text(g.notes+(g.notes===1?' Note':' Noten'),634,603,42,mint);
}
