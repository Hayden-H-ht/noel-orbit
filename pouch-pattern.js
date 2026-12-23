import {windPaper} from './wind-print.js'
const PI=Math.PI,tau=2*PI,clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))

export function printBag(c,w,h,{index,cord,colours}){
 const {ink,en}=colours
 const ground=cord?['#f4e9d9','#88202c','#a6ccc2','','','#d8c39d','#ff6623','','#293351'][index]:['#e6e8e7','#f5f0df','#dae6eb','#dfdeda','#eee1d1','#cce1df','#ffe5bf','#b18451'][index]
 const text=cord&&(index===1||index===6)?'#fff6d4':ink

  if(index===7){windPaper(c,w,h);return}
  c.fillStyle=ground;c.fillRect(0,0,w,h)
  c.save()
  c.globalAlpha=cord?.095:.047
  c.fillStyle=text
  for(let j=0;j<h;j+=4)c.fillRect(0,j,w,1)
  if(cord)for(let j=0;j<w;j+=3)c.fillRect(j,0,1,h)
  c.restore()
  c.save()
  c.globalAlpha=.36
  c.fillStyle=text;c.strokeStyle=text;c.lineWidth=3
  for(let j=0;j<6;j++)for(let i=0;i<12;i++){
   const x=i*128+(j%2)*64,y=90+j*120
   if(Math.abs(x-768)<222&&y>215&&y<525)continue
   c.save();c.translate(x,y);c.rotate(i*.3+j*.12)
   if(index===6){
    c.beginPath();c.arc(0,0,21,0,tau);c.stroke()
    for(let k=0;k<12;k++){c.rotate(PI/6);c.fillRect(-1.5,-37,3,11)}
   }else if(index===1){
    for(let k=0;k<6;k++){
     c.rotate(PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(0,30);c.moveTo(-7,15);c.lineTo(0,22);c.lineTo(7,15);c.stroke()
    }
   }else{
    c.beginPath()
    for(let k=0;k<10;k++){const a=k*PI/5,r=k%2?9:22;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}
    c.fill()
   }
   c.restore()
  }
  c.restore()
  if(cord&&index===0)return
  c.textAlign='center'
  c.fillStyle=text
  c.font='bold 42px Georgia';c.fillText(en,768,395,468)
  c.font='bold 20px Arial';c.fillText('N O Ë L    O R B I T',768,445)
  c.fillRect(681,335,174,2);c.fillRect(681,476,174,2)
  c.strokeStyle=text;c.globalAlpha=.67;c.setLineDash([7,6]);c.lineWidth=2
  for(const a of [18,cord?90:52,714,728]){c.beginPath();c.moveTo(0,a);c.lineTo(1536,a);c.stroke()}

}
const sp=(a,q)=>Math.sign(a)*Math.abs(a)**q
function shape(u,t,cord,loose,empty){
 const a=tau*(u-.5),x=sp(Math.sin(a),.68),z=sp(Math.cos(a),.68)
 const pleat=Math.sin(17*a+.58*t)+.4*Math.sin(27*a-1.1*t)+.3*Math.sin(8*a+14*t)
 const height=1.129
 const axis=1-.065*Math.pow(2*t-1,4)
 let w=.41*axis,d=.333*(.023+.977*smooth(t/.109))*axis
 const neck=smooth((t-.636)/.207)-.38*smooth((t-.86)/.14)
 let y=(t-.5)*height+.008*Math.sin(a*4+t*4)+.018*Math.sin(11*a)*smooth((t-.87)/.13)
 if(cord){
  const c=neck*(1-loose)
  w*=1-.595*c;d*=1-.76*c
  y+=.033*Math.sin(a*3+1.12)*neck
 }else{
  w+=.033*smooth((t-.695)/.231)
  d*=1-.995*smooth((t-.679)/.243)*(1-loose)
  y+=.0045*Math.sin(42*a)*smooth((t-.86)/.14)
 }
 // Long diagonal tension folds from the crimp, finer seam channels at
 // the rim, and an asymmetric bottom gusset under the weight of the toy.
 const seam=smooth((t-.885)/.107),bottom=1-smooth(t/.16)
 const pinch=1-loose
 const relax=cord?1:1-seam*pinch
 const diagonal=13*x+19*t+1.6*Math.sin(5*x-9*t)
 const squash=(.5+.5*Math.cos(8*a+16*t))**2
 const knot=Math.exp(-11*Math.abs(t-.23-.17*x))
 const stress=Math.exp(-20*Math.abs(t-.77+.079*Math.cos(x*6.24)))
 const pleats=(.022*Math.sin(diagonal)+.01*Math.sin(1.53*diagonal+3*x)+.0045*Math.cos(31*x-21*t))*squash
 const channel=.029*(knot+stress)*Math.sin(39*t+19*x)
 const ridge=Math.sin(7*a+14*t+.8*Math.sin(3*a-12*t))
 const hill=Math.sin(14*a-.7*Math.sin(11*t)+7*t)
 const crease=relax*((cord?.56:1)*(pleats+channel)+(.0037+.014*neck+.007*empty)*pleat+.006*hill+.004*ridge)
 const bias=.0043*Math.sin(4*a+21*t)*relax
 const flute=.018*Math.exp(-66*(1-Math.abs(x)))+bottom*.009
 const crushed=1-.91*empty,flat=.032*empty*Math.sin(x*5.19+1.2*t)
 const pressed=.006*Math.cos(169*t)*bottom+.003*Math.cos(214*t)*seam
 const lip=cord?.006*Math.cos(18*a)*neck:.004*seam
 if(!cord)y=y*(1-.045*seam*pinch)+seam*pinch*(.013-.004*Math.cos(77*a))
 return [x*(w+crease+lip)+bias+.042*empty*t*t,
  y*(1-empty*.21)+empty*(.114*(x*x-.6)-.035*Math.sin(a*3))+.007*ridge*relax,
  z*(Math.max(.003,d-flute*relax+crease+pressed*relax))*crushed+flat+bias]
}
// Packed arrays are transferred directly to WebGL. No engine bundle or
// per-vertex JS objects are loaded into the surface worker.
function clothGeometry(cord,patch,pins){
 const n=patch?48:154,m=patch?42:78,count=(n+1)*(m+1)
 const uv=new Float32Array(count*2),index=new Uint16Array(n*m*6)
 const sets=[],normals=[]
 let k=0
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const a=j*(n+1)+i,u=i/n,t=1-j/m
  if(j<m&&i<n){
   const b=a+n+1
   index[k++]=a;index[k++]=b;index[k++]=a+1
   index[k++]=b;index[k++]=b+1;index[k++]=a+1
  }
  if(patch){
   const [A,B,C,D]=pins
   const x=.5+.479*sp(Math.sin(tau*.218*(u-.5))/Math.sin(tau*.109),.68)
   const y=.845-t*.537
   const q=k=>(A[k]*(1-x)*(1-y)+B[k]*x*(1-y)+C[k]*x*y+D[k]*(1-x)*y)/1200
   uv[2*a]=q(0);uv[2*a+1]=1-q(1)
  }else{
   uv[2*a]=u>.25&&u<.75?.5+.25*sp(Math.sin(tau*(u-.5)),.68):u
   uv[2*a+1]=t
  }
 }
 for(let state=0;state<3;state++){
  const p=new Float32Array(count*3),r=new Float32Array(count*3)
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const id=j*(n+1)+i,u=i/n,t=1-j/m
   const [x,y,z]=shape(patch?.391+.218*u:u,patch?.09+.588*t:t,cord,state?1:0,state===2?1:0)
   p[3*id]=x;p[3*id+1]=y;p[3*id+2]=z+(patch?.0072:0)
  }
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const a=3*(j*(n+1)+i)
   const left=i?a-3:patch?a:a+(n-1)*3,right=i<n?a+3:patch?a:a-(n-1)*3
   const up=j?a-3*(n+1):a,down=j<m?a+3*(n+1):a
   const x=p[right]-p[left],y=p[right+1]-p[left+1],z=p[right+2]-p[left+2]
   const X=p[up]-p[down],Y=p[up+1]-p[down+1],Z=p[up+2]-p[down+2]
   const nx=y*Z-z*Y,ny=z*X-x*Z,nz=x*Y-y*X
   const f=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1)
   r[a]=nx*f;r[a+1]=ny*f;r[a+2]=nz*f
  }
  sets.push(p);normals.push(r)
 }
 const buffers=[index,uv,sets[0],normals[0]]
 for(const [base,open,flat] of [sets,normals]){
  if(cord)buffers.push(open)
  else for(let j=0;j<5;j++){
   // A sum of overlapping influence zones interpolates the tear
   // continuously, with the opposite sealed end still pressed together.
   const zone=base.slice()
   for(let i=0;i<base.length;i+=3){
    const mix=clamp(1-Math.abs((sets[0][i]+.445)*4/.89-j))
    for(let l=i;l<i+3;l++)zone[l]+=(open[l]-base[l])*mix
   }
   buffers.push(zone)
  }
  buffers.push(flat)
 }
 return buffers.map(a=>a.buffer)
}
export function makePattern(job){
 const {cord,patch,pins,build}=job
 const views=build?clothGeometry(cord,patch,pins):[]
 let bitmap=null
 if(!patch&&typeof OffscreenCanvas!=='undefined'){
  const canvas=new OffscreenCanvas(1536,748)
  printBag(canvas.getContext('2d',{willReadFrequently:true}),1536,748,job)
  bitmap=canvas.transferToImageBitmap()
 }
 return {views,bitmap}
}
