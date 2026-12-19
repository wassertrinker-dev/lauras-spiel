// Cache the cabin at display resolution; moving actors live on a second layer.
const painters=[paintCabin,paintHotel,paintStage];
function lightShow(t){
 // The stage lights move behind the cast and stop during dialogue and pause.
 for(const [i,x] of [145,365,600,835,1055].entries()){
  const side=Math.sin(.86*t+i*1.52),end=x+side*144+(600-x)*.15;
  const glow=grad(177,464,i%2?'#ff8cc75c':'#82fff955','#bdaaff09');
  const cone=new Path2D();cone.moveTo(x-9,177);cone.lineTo(x+9,177);cone.lineTo(end+97,464);cone.lineTo(end-97,464);cone.closePath();paint(cone,glow);
  oval(end,464,97,16,i%2?'#ff72b719':'#9dffff17');
 }
 for(let k=0;k<21;k++)star(65+k*54,305+19*Math.sin(k*7.3),3+2*Math.sin(t*2+k),k%2?mint:pink,4);
}
let interior,sceneId=-1;
function cabin(stage=0){
 if(!interior||sceneId!==stage){
  sceneId=stage;
  interior=document.createElement('canvas');interior.width=1800;interior.height=1200;
  c=interior.getContext('2d');c.scale(1.5,1.5);c.save();(painters[stage]||paintCabin)();c.restore();
  controlBase();c=ctx;
 }
 c.drawImage(interior,0,0,1200,800);
}
function paintCabin(){
 box(0,0,1200,800,0,grad(100,411,'#8b8fc1','#fcdfd4','#ffcbac','#817bb4'));
 for(let i=0;i<7;i++)local(60+180*i,0,()=>{
  line(90,117,90,392,'#73679c66',2);line(92,117,92,392,'#fff8df75',2);
  box(-74,148,148,201,60,'#ffecdb');box(-74,144,148,202,60,grad(145,355,'#656098','#ccc8e4','#fff4d5'), '#8375a4',2);
  box(-66,153,132,185,54,'#626598');c.save();c.beginPath();c.roundRect(-62,158,124,176,50);c.clip();drawSky(c,-62,158,124,176,i);
  path('M-65 239L-19 151H17L-65 305ZM-65 319L27 150H38L-65 339Z','#ffffff33');c.restore();
  box(-24,150,48,7,3,'#696491');box(-18,151,36,3,2,'#ede2ed');
 });
 box(0,84,1200,46,0,grad(84,131,'#fff9ee','#eab5bc','#78699b'));box(0,126,1200,5,0,'#fff2b0');
 for(let x=0;x<1200;x+=240){line(x,84,x+10,123,'#a681a3',3);box(x+90,96,60,9,4,'#886d96');box(x+96,96,48,5,2,'#fff0dc')}
 box(0,361,1200,42,0,grad(361,405,'#706496','#545183','#292952'));box(0,367,1200,5,0,'#ffa9b3');
 // Aisle, vanishing-point seams and window light.
 box(0,402,1200,398,0,grad(402,740,'#7166a4','#ac8abd','#39325f'));
 for(let x=-100;x<1400;x+=100)line(x,403,600+(x-600)*2.1,710,'#342b6640',2);
 for(let y of [424,458,508,578,676]){line(0,y,1200,y,'#50437677',2);line(0,y+2,1200,y+2,'#ffd7e433',2)}
 for(let i=0;i<7;i++)local(180*i,0,()=>path('M4 405H110L23 610H-157Z',grad(405,610,'#ffe9b637','#ffe9b600')));
 line(0,412,1200,412,'#ffdfba',4);line(0,590,1200,590,'#ffb8af',4);
 for(const flip of [1,-1])local(flip===1?0:1200,0,()=>{
  c.scale(flip,1);box(-32,296,141,148,29,'#474273',ink,4);
  box(-48,265,151,127,30,grad(265,392,'#52d7dc','#4792ca','#405092'),ink,4);
  box(-18,266,96,49,12,'#fff3cf','#584a7a',3);star(28,289,16,'#fc668c',5);
  box(-28,381,159,47,19,'#4ab6c6',ink,4);box(87,352,43,59,12,'#746598',ink,4);box(85,351,49,15,7,'#efc8bf',ink,3);
  box(6,425,31,34,4,'#323258');box(92,425,23,34,4,'#323258');
 });
}
function controlBase(){
 path('M0 560L205 601Q240 622 292 622H908Q955 622 995 601L1200 560V800H0Z',grad(572,800,'#373161','#211e43','#191930'),ink,6);
 path('M0 566L205 607Q240 628 292 628H908Q955 628 995 607L1200 566',null,'#7763a5',4);
 for(let i=0;i<50;i++){let h=5+17*(1+Math.sin(i*.65))*Math.abs(Math.cos(i*.32));box(306+i*12,794-h,6,h,3,'#66539955')}
}
