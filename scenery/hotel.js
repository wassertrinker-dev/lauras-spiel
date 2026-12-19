function paintHotel(){
 // Peach plaster, gilded mouldings and a quiet, softly shaded floor.
 box(0,84,1200,314,0,grad(84,398,'#ffe5cf','#f6bdab','#df9589'));
 box(0,84,1200,18,0,'#f8d49f');
 box(0,102,1200,6,0,'#b77950');
 box(0,109,1200,3,0,'#fff0c8');
 for(let x=28;x<1200;x+=190){
  box(x,128,160,230,14,'#f8c5b2','#df9c88',3);
  box(x+9,137,142,212,9,null,'#ffe1c1',2);
  line(x+15,145,x+15,338,'#fff0d055',3);
 }
 box(0,369,1200,29,0,grad(369,398,'#eeb59c','#bd786d'));
 box(0,369,1200,5,0,'#fbe0ad');
 box(0,393,1200,5,0,'#a8665d');
 box(0,398,1200,227,0,grad(398,625,'#e9b69e','#f2d2b7','#d99f91'));
 for(const y of [435,493,566,624])line(0,y,1200,y,'#b77f7755',2);
 for(let x=-600;x<=1800;x+=200)line(600+(x-600)*.28,398,x,625,'#b77f7738',2);
 // The rug stays low-contrast so moving characters remain easy to see.
 path('M365 410H835L1050 625H150Z','#cf9b91');
 path('M378 418H822L1018 625H182Z','#e7b6aa');
 path('M395 426H805L980 625H220Z','#eabfb2');
 path('M420 432H780L940 625H260Z',null,'#f5d6bd',3);
 line(600,442,600,625,'#f5d6bd55',2);
 // Elevator: symmetrical jade doors inside an art deco arch.
 path('M447 385V216Q447 156 507 145H693Q753 156 753 216V385Z','#956249','#805747',4);
 path('M457 384V218Q457 168 509 156H691Q743 168 743 218V384Z',grad(156,384,'#ffe3a0','#cd9555','#f7d185'),'#fff0bd',3);
 path('M474 384V220Q474 183 513 174H687Q726 183 726 220V384Z','#245f55','#865e43',3);
 box(483,207,234,177,1,grad(207,384,'#418b75','#246c60','#194e49'));
 box(492,218,101,157,2,null,'#a9d2a4',2);
 box(607,218,101,157,2,null,'#a9d2a4',2);
 line(600,207,600,384,'#e7c783',4);
 line(596,208,596,383,'#164c46',2);
 for(const flip of [1,-1])local(600,0,()=>{
  c.scale(flip,1);
  path('M15 369L15 245L95 215L95 369',null,'#8dc6a4',2);
  path('M25 354L25 255L82 233L82 354',null,'#b8d5a5',2);
  line(28,266,77,247,'#daf0c288',2);
  box(113,225,5,151,2,'#fce4a2');
  box(128,221,5,156,2,'#ad7747');
 });
 box(463,381,274,9,3,'#c38b50');
 box(473,383,254,4,2,'#ffe3a0');
 // Floor indicator and hotel sign.
 box(551,180,98,25,7,'#805d48','#f5d596',2);
 box(558,184,84,17,4,'#254f49');
 text('2',600,193,14,'#ffe1a0');
 path('M572 196L578 188L584 196Z','#e7bd77');
 // Chandelier, with restrained warm glass and small highlights.
 line(600,84,600,111,'#ac7649',4);
 oval(600,111,17,5,'#f9d99b','#ae774d',2);
 path('M529 88Q536 115 557 116Q573 116 578 100M671 88Q664 115 643 116Q627 116 622 100',null,'#bb8350',4);
 path('M550 108Q600 132 650 108L640 121Q600 142 560 121Z','#ffe4aa','#b77d4e',3);
 for(const x of [560,580,600,620,640]){
  line(x,120,x,130+Math.abs(600-x)*.12,'#d8a565',2);
  star(x,135+Math.abs(600-x)*.12,5,'#fff4d5',4);
 }
 local(0,39,()=>{
 box(519,115,162,28,12,'#ba7860','#ffe0a2',3);
 box(525,120,150,18,7,'#824f4c');
 text('HOTEL',600,129,15,'#ffe3a7');
 });
 // Matching couches, standing lamps and palms anchor the edges of the wall.
 for(const flip of [1,-1])local(flip===1?0:1200,0,()=>{
  c.scale(flip,1);
  // Palm behind the sofa.
  path('M306 359Q311 290 327 216',null,'#95754a',7);
  path('M326 240Q290 202 268 215Q285 218 307 245Z','#39866e');
  path('M326 235Q309 195 289 194Q299 213 316 242Z','#59a480');
  path('M328 233Q337 194 358 191Q350 214 335 242Z','#317c68');
  path('M330 242Q361 208 381 217Q364 223 339 250Z','#58a580');
  path('M307 349H344L338 382H313Z','#d58d70','#9f6b58',3);
  box(304,347,43,9,4,'#f2bd96');
  // Lamp and its warm shade.
  line(76,251,76,365,'#ae8054',5);
  oval(76,368,27,6,'#a86d55');
  path('M54 251L61 220H91L99 251Z','#ffe5af','#c28b5d',3);
  line(58,246,95,246,'#eec78f',2);
  star(76,234,6,'#fff8dd',4);
  // Upholstered teal velvet sofa and coral cushions.
  oval(183,388,116,9,'#a8746855');
  box(100,299,170,75,24,'#245e5a','#31524d',4);
  box(108,304,154,54,18,grad(304,359,'#69b0a1','#397e76'),'#d7c58c',2);
  box(117,312,65,41,12,'#4e968b','#a5c9ad',2);
  box(186,312,65,41,12,'#4e968b','#a5c9ad',2);
  box(151,319,37,29,9,'#ec9d91','#f7cbb0',2);
  star(169,333,5,'#ffe1b3',4);
  box(104,350,164,29,12,'#377b73','#274f4c',3);
  box(91,330,25,46,10,'#4b9488','#315b55',3);
  box(257,330,25,46,10,'#4b9488','#315b55',3);
  box(112,376,17,9,2,'#a87650');box(244,376,17,9,2,'#a87650');
  line(118,357,253,357,'#a8cbb1',2);
 });
}
