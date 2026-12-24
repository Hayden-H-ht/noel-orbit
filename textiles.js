// Pure drawing routines shared by the OffscreenCanvas worker and fallback.
import {giftPaper} from './gift-paper.js'
const {sin,cos,PI}=Math,tau=PI*2
export function dice(seed=161225){
 let n=seed>>>0
 const generator=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)
 generator.state=()=>n
 // Compose powers of the same 32-bit affine transform when a worker
 // consumes a known part of the sequence. Keep every later texel identical.
 generator.skip=steps=>{
  let a=1664525,b=1013904223
  for(;steps>0;steps>>>=1){
   if(steps&1)n=(Math.imul(a,n)+b)>>>0
   b=Math.imul(a+1,b)>>>0
   a=Math.imul(a,a)>>>0
  }
 }
 return generator
}
export function starPath(c,x,y,r,n=4,t=.31,a=0){
 c.beginPath()
 for(let i=0;i<2*n;i++){
  const q=PI*i/n+a,h=(i%2?t:1)*r
  c.lineTo(x+h*sin(q),y-h*cos(q))
 }
 c.closePath()
}
export function circle(c,x,y,r){c.beginPath();c.arc(x,y,r,0,tau)}
export function round(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
export function flake(c,x,y,s,color,thick=1){
 c.save();c.translate(x,y);c.scale(s,s)
 c.strokeStyle=color;c.lineWidth=thick;c.lineCap='round'
 for(let k=0;k<6;k++){
  c.rotate(PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(0,-10)
  for(const a of [-1,1]){
   c.moveTo(0,-5);c.lineTo(a*2.8,-8)
   c.moveTo(0,-2);c.lineTo(2.1*a,-3.5)
  }
  c.stroke()
 }
 c.restore()
}
export function weave(c,w,h,contrast=.16,gap=5){
 c.save()
 c.globalAlpha=contrast
 for(let y=0;y<h;y+=gap){c.fillStyle='#fff1c7';c.fillRect(0,y,w,1.7);c.fillStyle='#190610';c.fillRect(0,y+2,w,1.5)}
 for(let x=0;x<w;x+=gap){c.fillStyle='#fffff7';c.fillRect(x,0,1,h);c.fillStyle='#1d100d';c.fillRect(x+2.5,0,1,h)}
 c.restore()
}

export function paintGrain(c,W,H,rng,vertical=false){
  const d=c.createImageData(W,H),data=d.data
  // Three overlapping cuts of figured wood, long pores and a few pin knots.
  const grain=Array.from({length:1024},()=>rng())
  const f=x=>grain[Math.floor(x)&1023]
  const noise=x=>{
   const v=x-Math.floor(x),t=v*v*(3-2*v)
   return f(x)*(1-t)+f(x+1)*t
  }
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const u=vertical?y/H:x/W,t=vertical?x/W:y/H,a=t*tau,b=u*tau
   const warp=.042*sin(.9*a+.58*sin(b))+.011*sin(a*4+sin(b))+.0032*sin(a*18+b)+.0019*sin(b*7+a*9)
   const k=(t+warp)*1024
   const body=18*noise(k*.039)+22*noise(k*.139+.43*noise(b*4))+13*noise(k*.68)
   const pores=19*noise(k*2+.5*noise(b*27))*(.54+.58*noise(k+b*8))
   const ripple=6*sin(.26*k+noise(k*.38)*2)+4*sin(1.5*k+sin(a*8))*(.43+noise(t*44))
   const shade=152+body+pores+ripple+13*rng(),i=(y*W+x)*4
   data[i]=shade+8;data[i+1]=shade;data[i+2]=shade*.92;data[i+3]=255
  }
  c.putImageData(d,0,0)
  if(vertical){c.translate(W,0);c.rotate(PI/2);[W,H]=[H,W]}
  for(let i=0;i<900;i++){
   const x=rng()*W,y=rng()*H
   c.strokeStyle=rng()<.55?'#fff9e31a':'#2710041d';c.lineWidth=.35+rng()
   c.beginPath();c.moveTo(x,y);c.lineTo(x+W*(.012+rng()*.09),y+2*rng()-1);c.stroke()
  }
}
export function paintRug(c,W,H,rng){
  c.translate(W/2,H/2)
  const dye=c.createRadialGradient(0,0,180,0,0,1024)
  dye.addColorStop(0,'#983740');dye.addColorStop(.55,'#882733');dye.addColorStop(1,'#551c27')
  c.fillStyle=dye;c.fillRect(-1024,-1024,W,H)
  function stroke(r,col,w,dash=[]){
   c.setLineDash(dash);circle(c,0,0,r);c.strokeStyle=col;c.lineWidth=w;c.stroke();c.setLineDash([])
  }
  for(const [r,col,w,dash] of [[985,'#e4ad69',53],[979,'#72342a',29],[978,'#f3c384',12,[4,6]],[939,'#9f673b',12],[907,'#134143',56],[906,'#dbad77',8,[4,12]],[874,'#f2c696',9],[794,'#611427',127],[728,'#ce8943',8],[714,'#f5cf98',4],[693,'#d5965d',4,[10,11]],[647,'#d49c655b',3],[505,'#d49c657f',3],[354,'#df9f58',3],[240,'#763224',4],[210,'#e5ac76',5]])stroke(r,col,w,dash)
  for(let j=0;j<48;j++){
   c.rotate(tau/48)
   if(j%2===0)flake(c,0,-797,4.3,'#f4cf9b',1.04)
   else {starPath(c,0,-797,30,4,.44);c.fillStyle='#c59760';c.fill()}
   starPath(c,0,-908,22,4,.45);c.fillStyle='#fce2ae';c.fill()
   if(j%3===0){
    c.fillStyle='#d89d5d';starPath(c,0,-617,j%6?15:31);c.fill()
    c.fillStyle='#d89d5d';circle(c,0,-503,8);c.fill()
   }
  }
  for(let k=0;k<16;k++){
   c.rotate(PI/8)
   const len=k%2===0?570:367
   for(const a of [-1,1]){
    c.beginPath();c.moveTo(0,-15);c.lineTo(0,-len);c.lineTo(a*44,-224);c.lineTo(a*15,-109);c.closePath()
    c.fillStyle=a===1?'#db9764':'#f2c78b';c.fill()
   }
  }
  for(let i=0;i<340;i++){
   const r=180+rng()*495,a=rng()*tau
   c.fillStyle=rng()<.5?'#f9d69c73':'#631627c4'
   starPath(c,r*cos(a),r*sin(a),1+rng()*6);c.fill()
  }
  circle(c,0,0,89);c.fillStyle='#183f40';c.fill();stroke(86,'#efc185',8)
  starPath(c,0,0,62,8,.31);c.fillStyle='#f7ce8f';c.fill()
  c.setTransform(1,0,0,1,0,0);weave(c,W,H,.175,4)
  const d=c.getImageData(0,0,W,H)
  for(let j=0;j<d.data.length;j+=4){
   const v=1+.3*(rng()-.5)
   for(let i=0;i<3;i++)d.data[j+i]*=v
  }
  c.putImageData(d,0,0)
}
function paintRibbon(c,w,h,rng){
 c.fillStyle='#e6e6e6';c.fillRect(0,0,w,h)
 for(let j=-1;j<128;j++)for(let i=-1;i<64;i++){
  let x=i*8+4*(j%2),y=j*4
  c.fillStyle='#9f9f9f';c.fillRect(x,y,4,2)
  c.fillStyle='#fff';c.fillRect(x,y+1.4,4,2)
  c.fillStyle='#c4c4c4';c.fillRect(x+4,y,4,4)
 }
 const d=c.getImageData(0,0,w,h)
 for(let i=0;i<d.data.length;i+=4){
  const f=(rng()-.5)*52
  for(let j=0;j<3;j++)d.data[i+j]+=f
 }
 c.putImageData(d,0,0)
}
function paintNeedles(c,rand){
 const shades=['#0c3021','#0c4c2d','#2f6939','#376237','#739248','#688247','#174428']
 c.scale(2,2)
 c.lineCap='round'
 function line(x,y,X,Y,color,w){c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
 function twig(x,y,angle,len){
 const dx=sin(angle)*len,dy=-cos(angle)*len
 line(x,y,x+dx,y+dy,'#495123',4)
 for(let j=0;j<112;j++){
 let t=rand(),a=angle+(rand()>.5?1:-1)*(.25+rand()*.88),l=(18+rand()*27)*(1-.46*t)
 line(x+t*dx,y+t*dy,x+t*dx+sin(a)*l,y+t*dy-cos(a)*l,shades[Math.floor(rand()*shades.length)],2+rand()*2)
 }}
 line(256,512,256,44,'#644b29',9)
 for(let j=0;j<38;j++)twig(256,493-j*11.6,(j%2?-1:1)*(.45+rand()*.61),216-j*4.95)
}
export function paintSurface(ctx,key,seed){
 if(key.startsWith('wrapping-'))return giftPaper(ctx,seed)
 const rng=dice(seed),w=ctx.canvas.width,h=ctx.canvas.height
 if(key==='spruce')paintNeedles(ctx,rng)
 else if(key==='rug')paintRug(ctx,w,h,rng)
 else if(key==='ribbon')paintRibbon(ctx,w,h,rng)
 else paintGrain(ctx,w,h,rng,key==='cross')
}
