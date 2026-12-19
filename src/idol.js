// Nia: a short ocean-blue bob, a shooting-star hairpin and oversized headphones.
function idol(g){
 const {x,y,t,face}=g,run=g.run||0,step=Math.sin(g.stride||0)*run;
 const bounce=Math.sin(t*4)*2-4*Math.abs(step),swing=Math.max(0,(g.swing||0)/.26);
 const look=tour[g.stage].look,moon=look==='moon',sun=look==='sun';
 const hair=moon?'#81343a':sun?'#a46734':'#124269',light='#1ad2c8';
 const peach=moon?'#de996c':sun?'#ffe2c9':'#ffd9b9',blue=moon?'#1d867f':sun?'#da437b':'#5457bd';
 const jacket=moon?'#41dfc5':sun?'#f4edff':pink,trim=moon?'#ffcd66':sun?'#fa739e':mint;
 oval(x,y+3,72,13,'#28184a55');
 local(x,y,()=>{
 c.scale(face,1);
 if(g.safe>0)oval(0,-100,103,114,'#a5fff329',milk,3);
 for(let side of [-1,1])local(side*15,-68,()=>{
   path('M-12 0H11L9 51H-10Z',ink,ink,4);box(-11,14,22,9,2,jacket);
   path('M-12 36L11 35L14 47Q35 48 30 63H-14Z',milk,ink,4);
   line(-12,57,27,57,blue,4);line(9,43,15,43,pink,4);
 },1,-side*(.21+step*.48));
 if(moon)local(-41,-185,()=>{
  path('M17 7Q-34 -12 -47 30Q-77 86 -102 75Q-92 112 -43 101Q8 91 19 41Z',grad(0,103,'#ffb254','#e96033','#a63940'),ink,5);
  path('M-34 40Q-41 70 -76 86Q-32 84 -19 47Z','#ffad64');
 },1,.06*Math.sin(t*4)+.09*step);
 if(sun)for(const side of [-1,1])local(side*46,-166,()=>{
  c.scale(side,1);path('M-22 -8Q34 -32 37 10T50 70Q32 86 13 61Q3 45 -16 47Z',grad(-10,80,'#ffd85c','#f6946e'),ink,4);
  path('M18 5Q17 31 37 53L27 25Z','#fff2ab')
 },1,.12*Math.sin(t*4));
 const pose=attackPose(look,swing);
 local(pose.lunge,bounce,()=>{
   path('M-12 -104Q-57 -90 -98 -127L-91 -105L-112 -101Q-59 -70 -13 -88Z',jacket,ink,4);
   path('M-29 -77L-40 -53Q-12 -43 34 -55L25 -79Z',blue,ink,4);
   line(-19,-64,-21,-52,trim,4);line(3,-64,4,-51,trim,4);
   path('M-28 -114L22 -112L28 -70L-29 -68Z',ink,ink,5);
   path('M-36 -76L-30 -117L23 -116L32 -78L18 -73L9 -109H-7L-14 -73Z',jacket,ink,4);
   star(1,-88,11,gold,5);box(-28,-73,56,8,2,trim,ink,2);
   local(-25,-102,()=>{line(0,0,-28,20,ink,28);line(0,0,-28,20,jacket,20);oval(-32,24,11,10,peach,ink,4)},1,step*.44);
   local(0,-155,()=>{
    path('M-66 37Q-83 -53 -22 -64Q60 -82 65 -9Q66 25 78 39Q63 52 41 48L-56 49L-76 41Z',hair,ink,5);
    oval(7,3,56,48,peach,ink,4);
    path('M-39 16Q-13 57 42 34Q-5 65 -39 28Z',moon?'#b86450':'#f0a08a');
    for(let i of [-1,1])local(14+i*23,8,()=>{
     oval(-2,17,10,4,'#ff9b95');
     if(t%3.8>3.64){path('M-9 4Q0 -2 9 4',null,ink,4);return}
     oval(0,0,10,14,milk);oval(2,0,9,14,ink);oval(2,6,7,6,moon?'#35dfc4':sun?'#ff8b67':'#7463db');oval(2,0,5,9,ink);oval(5,-5,4,4,'white');oval(-1,6,2,2,'white');
     path('M-11 -7Q-4 -18 10 -11',null,ink,4);
    });
    path('M10 24Q17 29 24 22Q20 36 10 24Z',pink,ink,2.4);
    if(moon){
     path('M-67 4Q-63 -71 3 -66Q60 -68 66 -4Q32 -8 19 -38Q-3 -5 -34 0L-39 30L-52 10L-50 37Q-68 23 -67 4Z',grad(-68,15,'#ffad52','#e4512a','#9f3841'),ink,5);
     path('M-43 -22Q-27 -56 19 -51Q-7 -45 -19 -28Z','#ffca72');
     local(-46,-43,()=>{
      path('M0 0Q-43 -4 -38 -28Q-11 -31 0 0Q23 -41 34 -20Q32 -3 0 0Z',jacket,ink,4);star(0,0,16,gold,5,0,ink)
     });
     path('M-53 2Q-72 -7 -61 14Q-58 24 -48 19',peach,ink,3);oval(-57,27,6,10,gold,ink,2);
    }else if(sun){
     path('M-66 4Q-64 -67 -5 -68Q55 -69 69 11L43 -13L35 -8L24 -23L12 -11L-6 -22L-18 -9L-35 -13L-49 32Z',grad(-62,32,'#fff5b5','#ffd55e','#f39a63'),ink,4);
     path('M-40 -28Q-19 -55 24 -49L12 -40L-5 -43L-14 -34Z',milk);
     path('M-47 -50L-56 -78L-35 -68L-26 -91L-13 -70L4 -78L-5 -54Z',gold,ink,4);star(-26,-69,9,pink,5);
     for(const a of [-1,1]){star(60*a,-12,15,pink,5,.3,ink);star(60*a,-12,6,milk)}
     star(-50,29,11,gold,4,0,ink);
    }else{
    path('M-64 6Q-75 -51 -22 -62Q40 -77 63 -23L66 -4Q49 -7 33 -33Q30 -17 0 -12L7 -25Q-5 -10 -27 -4L-35 33L-46 17L-47 41Q-65 33 -64 6Z',grad(-59,36,'#176999','#14426c','#14b6bd'),ink,4);
    path('M-51 -30Q-20 -66 24 -48Q-9 -51 -31 -28L-31 -37Z',light);
    path('M-28 -17Q1 -28 6 -44Q3 -26 -28 -17M42 -38L58 -17Q48 -20 42 -38','#53e5de');
    path('M-63 2Q-72 -66 -4 -69Q24 -69 44 -49',null,ink,12);path('M-63 2Q-72 -66 -4 -69Q24 -69 44 -49',null,'#fb82ac',6);
    oval(-57,6,18,24,pink,ink,4);oval(-56,6,12,17,ink);star(-56,6,10,mint,4);
    star(-37,-31,19,gold,5,-.3,ink);star(-17,-44,8,milk);oval(-38,38,5,7,gold,ink,2);
    }
    path('M-55 21Q-46 42 -14 33',null,ink,3);oval(-12,33,7,5,ink);
   },1,.025*Math.sin(t*3)+.09*swing);
   local(21,-91,()=>{
    line(0,0,46,9,ink,25);line(0,0,46,9,jacket,17);line(32,0,30,15,milk,4);
    local(47,9,()=>{local(0,0,()=>weapon(g),1,pose.tilt);oval(0,0,11,11,peach,ink,4)});
   },1,-.12+pose.angle-step*.18);
 });
 },g.mode==='intro'?1.16: .93+(y-410)*.0007);
}
