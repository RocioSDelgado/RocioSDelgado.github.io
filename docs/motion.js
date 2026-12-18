(()=>{
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),pause=document.getElementById('play');
const {sin,cos,PI}=Math,turn=PI*2,reduced=matchMedia('(prefers-reduced-motion: reduce)');
let w,h,form=0,stopped=reduced.matches,visible=true,frame=0,last=0,t=0,yaw=-.16,pitch=-.36,drag,progress=1;
function geometry(kind){
 const pts=[];
 for(let i=0;i<164;i++){
  const u=turn*i/164;
  for(let j=0;j<68;j++){
   const v=turn*j/68;
   let x,y,z;
   if(kind===0){
    const a=1+.39*cos(3*u)+.33*cos(v);
    x=a*cos(2*u); y=a*sin(2*u); z=.65*sin(3*u)+.33*sin(v);
   }else if(kind===1){
    const lat=(j/67-.5)*PI,rad=1.27+.11*sin(6*lat+u*3);
    x=rad*cos(lat)*cos(u);y=rad*sin(lat);z=rad*cos(lat)*sin(u);
   }else{
    const a=1.12+.48*cos(v+u*3);
    x=a*cos(u);y=a*sin(u);z=.52*sin(v+3*u)+.34*sin(u*4);
   }
   pts.push([x,y,z]);
  }
 }
 return pts;
}
const forms=[0,1,2].map(geometry);
let from=forms[0];
function resize(){
 const d=Math.min(devicePixelRatio,2);
 w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);
 draw();
}
function draw(){
 const a=pitch+.21*sin(t*.4)+(form===2?.55:0),b=yaw+.28*sin(.55*t),c=t*.105-.22;
 const sa=sin(a),ca=cos(a),sb=sin(b),cb=cos(b),sc=sin(c),cc=cos(c);
 const size=Math.min(w*.245,h*.262),k=progress*progress*(3-2*progress);
 ctx.clearRect(0,0,w,h);
 ctx.save();ctx.translate(w*.5,h*.48);ctx.globalCompositeOperation='lighter';
 const grad=ctx.createLinearGradient(-size,-size,size,size);
 grad.addColorStop(0,'#32ffd1');grad.addColorStop(.33,'#43dfef');grad.addColorStop(.58,'#479aff');grad.addColorStop(.83,'#8e5aff');grad.addColorStop(1,'#da7bff');
 ctx.fillStyle=grad;ctx.strokeStyle=grad;ctx.lineWidth=.55;
 const dest=forms[form];
 for(let i=0;i<dest.length;i++){
  const p=dest[i],q=from[i],x=q[0]+(p[0]-q[0])*k,y=q[1]+(p[1]-q[1])*k,z=q[2]+(p[2]-q[2])*k;
  const X=x*cb+z*sb,Z=z*cb-x*sb,Y=y*ca-Z*sa,D=y*sa+Z*ca;
  const d=1/(1-D*.12),u=(X*cc-Y*sc)*size*d,v=(X*sc+Y*cc)*size*d;
  const light=Math.min(1,Math.max(.09,.55+.38*D+.16*cos(i%68*.093+t)));
  if(i%68===0)ctx.beginPath();
  ctx.lineTo(u,v);
  if(i%68===67){ctx.closePath();ctx.globalAlpha=.22*light;ctx.stroke()}
  const r=Math.max(.6,(.75+light*1.72)*Math.min(1.2,w/550));
  ctx.globalAlpha=light;ctx.fillRect(u-r/2,v-r/2,r,r);
 }
 ctx.restore();
}
function loop(now){
 frame=0;if(!visible||document.hidden||stopped)return;
 if(now-last>30){const dt=Math.min(.05,(now-last)/1000);t+=dt;last=now;progress=Math.min(1,progress+dt*1.35);draw()}
 frame=requestAnimationFrame(loop);
}
function resume(){if(!frame&&visible&&!document.hidden&&!stopped)frame=requestAnimationFrame(loop)}
function controls(){
 pause.innerHTML='<svg viewBox="0 0 24 24">'+(stopped?'<path d="M6 4v16l13-8z"/>':'<path stroke-width="4" d="M7 4v16M17 4v16"/>')+'</svg>';
 pause.setAttribute('aria-label',stopped?'Reanudar animación':'Pausar animación');
}
pause.onclick=()=>{stopped=!stopped;controls();resume()};
document.getElementById('shape').onclick=()=>{from=forms[form];form=(form+1)%3;progress=stopped?1:0;draw()};
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{if(!drag)return;yaw+=(e.clientX-drag[0])*.009;pitch+=(e.clientY-drag[1])*.009;drag=[e.clientX,e.clientY];draw()};
canvas.onlostpointercapture=()=>drag=null;
canvas.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();yaw+=e.key==='ArrowRight'?.2:e.key==='ArrowLeft'?-.2:0;pitch+=e.key==='ArrowDown'?.2:e.key==='ArrowUp'?-.2:0;draw()};
new ResizeObserver(resize).observe(canvas);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume()}).observe(canvas);
document.addEventListener('visibilitychange',resume);
controls();resize();resume();
})();
