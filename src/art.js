const $=id=>document.getElementById(id),screenCanvas=document.querySelector('canvas'),ctx=screenCanvas.getContext('2d');
let c=ctx;const ink='#271e49',milk='#fff9ee',gold='#ffda54',mint='#53f6df',pink='#ff517f';
function local(x,y,fn,z=1,angle=0){c.save();c.translate(x,y);c.rotate(angle);c.scale(z,z);fn();c.restore()}
function paint(p,f,s,w=3){if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke(p)}}
const cache=new Map();function path(d,f,s,w){if(!cache.has(d))cache.set(d,new Path2D(d));paint(cache.get(d),f,s,w)}
function oval(x,y,r,h,f,s,w){let p=new Path2D();p.ellipse(x,y,r,h,0,0,Math.PI*2);paint(p,f,s,w)}
function box(x,y,a,b,r,f,s,w){const p=new Path2D();p.roundRect(x,y,a,b,r);paint(p,f,s,w)}
function line(x,y,a,b,col,w){let p=new Path2D();p.moveTo(x,y);p.lineTo(a,b);paint(p,null,col,w)}
function grad(y,a,...colors){const g=c.createLinearGradient(0,y,0,a);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function star(x,y,r,col=milk,num=4,spin=0,edge=null){const p=new Path2D();for(let i=0;i<2*num;i++){const a=i*Math.PI/num+spin,b=i%2?r*(num===4?.29:.52):r;p.lineTo(x+b*Math.sin(a),y-b*Math.cos(a))}p.closePath();paint(p,col,edge,2)}
function text(v,x,y,size,col=milk,align='center',border=0,slant=false){c.font=`${slant?'italic ':''}900 ${size}px "Arial Black", "Trebuchet MS", Arial, sans-serif`;c.textAlign=align;c.textBaseline='middle';c.lineJoin='round';if(border){c.lineWidth=border;c.strokeStyle=ink;c.strokeText(v,x,y)}c.fillStyle=col;c.fillText(v,x,y)}
function brand(){local(601,227,()=>{
 text('LAURAS',0,-44,72,milk,'center',16,true);text('SPIEL',0,37,110,'#ff649c','center',19,true);text('SPIEL',0,30,110,gold,'center',0,true);
 star(-183,-24,25,mint,4,.2,ink);star(170,5,28,pink,5,.3,ink);star(199,-34,11,gold,4,0,ink);
},1,-.068)}
