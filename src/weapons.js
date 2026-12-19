// Shared pivot in each singer’s right hand. Blade lengths stay inside the playfield.
function attackPose(look,swing){
 // The attack goes from 1 down to rest; each weapon follows a different arc.
 if(!swing)return {angle:0,tilt:0,lunge:0};
 const beat=Math.sin(swing*Math.PI);
 if(look==='moon')return {angle:.29*beat,tilt:.82*beat,lunge:9*beat};
 if(look==='sun')return {angle:-.23*beat,tilt:1.04*beat,lunge:16*beat};
 return {angle:.45*beat,tilt:-beat,lunge:6*beat};
}
function weapon(g){
 const look=tour[g.stage].look;
 if(look==='moon'){
  line(-43,47,45,-59,ink,12);line(-43,47,45,-59,'#18aa9e',6);line(-26,27,-6,3,gold,7);
  path('M18 -86Q68 -37 73 -96Q96 -60 65 -38Q27 -22 18 -86Z',gold,ink,4);
  path('M26 -70Q50 -42 75 -68Q55 -32 26 -70Z','#fff2bc');star(50,-77,14,mint,4,.1,ink);star(-43,47,10,gold,4,0,ink);
 }else if(look==='sun'){
  line(-13,15,15,-18,ink,12);line(-12,15,15,-18,pink,6);
  path('M2 -25L56 -88L83 -102L76 -72L24 -6Z','#ff86ca',ink,4);
  path('M12 -22L75 -92L68 -73L20 -13Z',milk);line(-5,-33,34,-2,ink,10);line(-5,-33,34,-2,gold,6);star(14,-17,13,'#fff37c',5,.1,ink);
 }else{
  local(29,-3,()=>{star(0,0,30,mint,4,.45,ink);star(0,0,17,milk,4,.45);oval(0,0,6,6,gold,ink,2)},1,g.t*.6);
 }
}
