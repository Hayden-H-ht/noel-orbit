import {vertexNormals} from './vertex-normals.js'
import {sweets,servings} from './pantry.js'

// Build in the surface worker. One indexed buffer per recipe is shared by
// every serving and its animated copy. Coordinates here are millimetres.
const {sin,cos,PI,abs,pow,sqrt}=Math,turn=2*PI
const pastry=0,ganache=1,glaze=2,foil=3,paper=4
const ivory=0xffedc4,white=0xfffaf0,milk=0xb65f39,cocoa=0x522420,gold=0xffc55e
const linear=Float32Array.from({length:256},(_,i)=>i<11?i/3294.6:pow((i/255+.055)/1.055,2.4))
function random(seed){
 return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
}
function batch(seed){
 const pos=[],tint=[],parts=[[],[],[],[],[]],rand=random(seed)
 function point(x,y,z,c,light=1){
  pos.push(x*.001,y*.001,z*.001)
  tint.push(linear[c>>16]*light,linear[c>>8&255]*light,linear[c&255]*light)
 }
 function sweep(finish,n,m,place,loop=true){
  const idx=parts[finish]
  for(let j=0;j<m;j++){
   const start=pos.length/3
   for(let i=0;i<n;i++){
    place(turn*i/n,j,i)
    if(j&&(loop||i)){
     const a=start+i-n,b=i?a-1:start-1
     idx.push(b,b+n,a,a,b+n,a+n)
    }
   }
  }
 }
 function profile(finish,n,rings,shape){
  sweep(finish,n,rings.length,(a,j,i)=>{
   const [r,y,c,l=1]=rings[j]
   if(shape)shape(a,r,y,c,l,j,i)
   else point(r*cos(a),y,r*sin(a),c,l)
  })
 }
 function bead(finish,c,x,y,z,rx,ry,rz,angle=0,n=9){
  const u=cos(angle),v=sin(angle),steps=Math.ceil(n*.57)
  sweep(finish,n,steps+1,(a,j)=>{
   const t=PI*(j/steps-.5),s=cos(t),dx=s*rx*cos(a),dz=s*rz*sin(a)
   point(x+dx*u-dz*v,y+ry*sin(t),z+dz*u+dx*v,c,.88+.12*sin(t))
  })
 }
 function pipe(finish,c,r,path,steps=20,n=7){
  sweep(finish,n,steps+1,(a,j)=>{
   const t=j/steps,[x,y,z]=path(t),[u,v,w]=path(t+.001)
   const l=Math.hypot(u-x,w-z)||1,k=sin(a)*r/l
   point(x+(w-z)*k,y+cos(a)*r,z-(u-x)*k,c)
  })
 }
 function finish(){
  const flat=[],ranges=[]
  parts.forEach((set,id)=>{
   if(!set.length)return
   ranges.push([flat.length,set.length,id])
   for(let i=0;i<set.length;i++)flat.push(set[i])
  })
  const position=new Float32Array(pos),color=new Float32Array(tint)
  const index=pos.length/3>65535?new Uint32Array(flat):new Uint16Array(flat)
  const normal=vertexNormals(position,index)
  return {position,normal,color,index,ranges}
 }
 return {rand,point,profile,bead,pipe,sweep,finish}
}

// Twist the pleats of each end through a pinched, gold-bound neck. The
// highlight and cream ribbons follow the folds all the way round the foil.
function bonbon(g,color){
 const rings=[
  [49,0,color],[48,11,color],[47,13,white],[46,18,white],[45,20,color],
  [44,23,color],[43,24,gold],[42,26,gold],[41,27,color],[38,34,color],
  [32,42,color],[23,49,color],[10,54,color],[9,57,color],[13,58,gold],
  [14,60,gold],[13,63,gold],[10,64,color],[15,70,color],[25,84,color],
  [32,94,color],[33,95,ivory],[35,98,ivory],[36,99,color],[39,105,color]
 ]
 const section=rings.slice(1).reverse().map(([r,z,c])=>[r,-z,c]).concat(rings)
 g.profile(foil,48,section,(a,r,z,c,light,j,i)=>{
  const d=abs(z),fold=Math.min(1,d/55),flare=Math.max(0,(d-64)/42)
  const twist=a+z*.005+Math.sign(z)*Math.min(.82,Math.max(0,(d-37)*.021))
  const displacement=1+(.009+.056*fold+.165*flare)*cos(12*a+.4*sin(a*3))+.017*sin(7*a+z*.06)
  const k=r*displacement,x=k*cos(twist),y=-k*sin(twist)
  g.point(x*(1+.09*flare),51+y*(1-.3*flare),z+cos(a)*5*(1-fold)+sin(3*a)*fold*1.8+(d===105?Math.sign(z)*(i%2)*3:0),c,.98+.05*sin(8*a))
 })
 for(let i=0;i<8;i++){
  const a=turn*i/8
  g.bead(glaze,white,17*cos(a),96.8,8*sin(a),2.1,2.4,1.9,0,6)
 }
 g.bead(glaze,gold,0,100,0,7,2,7)
}

function cup(g,round){
 const c=0xd99954
 g.profile(paper,96,[[.1,0,c],[58,0,0x924226],[64,5,c],[73,25,c],[74,28,gold],[73,30,ivory],[72,28,c],[61,6,c],[.1,5,c]],
 (a,r,y,c,l,j,i)=>{
  const fluting=j<2||j===8?0:(i%2?1:-1)*(y>10?3.6:1.4)
  const s=round?1:1/Math.pow(cos(a)**8+sin(a)**8,.125)
  g.point((s*r+fluting)*cos(a),y,(s*r+fluting)*sin(a),c,.83+.13*cos(48*a))
 })
}
function praline(g,shape){
 const square=shape==='dark'||shape==='white',pale=shape==='white'
 const c=pale?ivory:shape==='nut'?0xaa5134:shape==='almond'?0x8b3825:0x57251f
 cup(g,!square)
 const section=square?[[0,4],[51,4],[58,7],[60,11],[59,46],[57,52],[51,56],[31,57],[0,57]]:
  [[0,4],[49,4],[56,8],[62,18],[63,29],[61,43],[54,55],[44,65],[30,73],[16,77],[0,78]]
 g.profile(ganache,56,section.map(([r,y])=>[r,y,c,y<19?.68:1]),(a,r,y,col,l)=>{
  const scale=square?1/pow(cos(a)**8+sin(a)**8,.125):1+.004*cos(13*a)
  g.point(r*cos(a)*scale,y,r*sin(a)*scale,col,l)
 })
 if(square){
  // Crossing lines of tempered chocolate with a cocoa nib or dried fruit.
  for(let k=-1;k<=1;k++)g.pipe(glaze,pale?milk:ivory,2.35,t=>{
   const x=(t-.5)*109,z=x*.31+k*14+4*sin(t*7)
   return [x,58.4-3.8*(x/55)**8,z]
  })
  for(let i=0;i<12;i++){
   const x=(g.rand()-.5)*40,z=25+g.rand()*17
   g.bead(pastry,pale?0xd31d42:gold,x,57+g.rand()*3,z,1.8+3*g.rand(),1.5+2*g.rand(),2+3*g.rand(),i,6)
  }
  if(!pale)g.pipe(glaze,gold,2.4,t=>{
   const a=t*turn,r=11+4.7*cos(5*a)
   return [r*sin(a),63,r*cos(a)]
  },40)
 }else if(shape==='nut'){
  for(let i=0;i<38;i++){
   const a=i*2.4,r=27+27*sqrt(i/38)
   g.bead(pastry,i%3?0xe9aa56:ivory,r*cos(a),27+sqrt(51**2-(r*.795)**2),r*sin(a),4+g.rand()*3,3+g.rand()*2,4,g.rand()*3,6)
  }
  g.bead(pastry,0xbb6928,0,78,0,21,15,19,.4,17)
  g.pipe(ganache,0x733322,1.5,t=>[3*cos(3*t),78+15*cos(t*PI-PI/2),19*cos(t*PI)])
 }else if(shape==='almond'){
  for(let k=-2;k<=2;k++){
   g.pipe(ganache,ivory,2,t=>{
    const x=(t-.5)*91,z=k*13+sin(t*5)*4
    return [x,27+sqrt(51**2-(x*x+z*z)*.65),z]
   })
  }
  g.profile(pastry,18,[[0,-33,0xb16429],[10,-20,0xb26728],[16,0,0xd58538],[14,17,0xbf7029],[9,27,0xb66224],[0,31,0x8b4327]],(a,r,z,c)=>{
   const k=r*(1+.073*cos(8*a))
   g.point(k*cos(a),85-k*sin(a)*.7,z,c)
  })
 }else{
  for(let i=0;i<53;i++){
   const a=i*2.4,r=58*sqrt(i/53)
   g.bead(pastry,i%3?0xc73558:0xee7890,r*cos(a),28+sqrt(51**2-(r*.785)**2),r*sin(a),g.rand()*4+1.8,4,2.9,a,6)
  }
  for(let i=0;i<3;i++){
   const a=i*turn/3
   g.bead(glaze,i?0xc61132:0xf12e49,12*cos(a),81,12*sin(a),11.8,10,11.8,0,13)
  }
  g.bead(pastry,0x69a74a,22,80,18,8,2,19,.74)
  g.bead(pastry,0x327641,33,75,4,14,2,6,-.15)
 }
}

function cookie(g,jam){
 const biscuit=jam?0xffc869:0xce7f3f,toasted=jam?0xc3752f:0x8e4726
 function bake(y,h,hole){
  const rim=[[0,0,toasted],[70,0,toasted],[77,3,toasted],[80,h*.38,biscuit],[79,h*.78,biscuit],[75,h*.93,0xe49b4a],[69,h,biscuit]]
  const rings=hole?rim.slice(1).concat([[39,h,biscuit],[35,h-2,0xe7a354],[33,0,toasted],[70,0,toasted]]):rim.concat([[45,h+1,biscuit],[21,h+1,biscuit],[0,h,biscuit]])
  g.profile(pastry,96,rings,(a,r,b,c)=>{
   const q=jam?(r>40?3.2*cos(16*a):4.9*cos(6*a)):1.7*cos(7*a)+.86*cos(13*a)
   const d=r?q+r+g.rand()*1.4:0
   g.point(d*cos(a),y+b+g.rand()*1.1,d*sin(a),c,.86+.21*g.rand())
  })
 }
 bake(0,jam?15:28,false)
 if(jam){
  g.profile(ganache,56,[[62,15,ivory],[70,15,ivory],[72,20,white],[71,25,ivory],[60,28,ivory]])
  g.bead(glaze,0xc70f2c,0,25,0,46,14,46,0,28)
  bake(25,16,true)
  for(let j=0;j<16;j++){
   const a=turn*j/16,r=58
   g.bead(pastry,0xdc853c,r*cos(a),42,r*sin(a),3.4,1,3.5,a,6)
  }
 }else{
  for(let i=0;i<15;i++){
   const a=i*2.4,r=sqrt(i)*17.7
   g.bead(ganache,i%6===3?milk:cocoa,r*cos(a),28,r*sin(a),7+g.rand()*3,4+g.rand()*4,6+g.rand()*3,a,7)
  }
 }
 for(let i=0;i<66;i++){
  const a=i*2.4,r=(jam?41:4)+g.rand()*(jam?32:70)
  g.bead(pastry,i%3?toasted:ivory,r*cos(a),jam?42:29.7,r*sin(a),g.rand()*1.6+1,1.3,1.8,a,5)
 }
}

function macaron(g){
 const c=0x91bf54
 g.profile(ganache,72,[[55,28,ivory],[68,30,ivory],[73,34,white],[75,40,ivory],[71,45,ivory],[62,48,ivory]],(a,r,y,k)=>{
  const d=r+1.4*cos(a*21+y*.38)
  g.point(d*cos(a),y,d*sin(a),k)
 })
 for(const s of [-1,1]){
  const rings=[[0,0,0x5d7d30],[70,0,0x77a13d],[75,6,c],[77,9,c],[74,16,c],[64,24,c],[52,29,c],[33,32,c],[0,33,c]]
  g.profile(pastry,64,s===1?rings:rings.reverse(),(a,r,h,k)=>{
   const d=r*(1+.004*sin(7*a))
   g.point(d*cos(a),37+s*(8+h),d*sin(a),k,.94+.13*g.rand())
  })
  for(let i=0;i<92;i++){
   const a=i*turn/92,r=72+4*g.rand()
   g.bead(pastry,i%5?0x87b448:0x709733,r*cos(a),37+s*(10+3*g.rand()),r*sin(a),4.5,3+g.rand()*2.6,4,a,5)
  }
 }
 for(let k=0;k<3;k++){
  g.pipe(ganache,ivory,1.9,t=>{
   const x=(t-.5)*115,z=17+k*9-x*.31
   return [x,79.3-.0028*(x*x+z*z)-4.7*((x*x+z*z)/4050)**3,z]
  })
 }
}
function donut(g){
 const base=0xe68c34
 g.sweep(pastry,72,21,(a,j)=>{
  const t=(j/20-.5)*turn,r=57+32.5*cos(t)+.7*sin(a*9)
  g.point(r*cos(a),32+30.5*sin(t),r*sin(a),j<8?base:0xf7b658)
 })
 g.sweep(glaze,96,13,(a,j)=>{
  const low=.28-.64*pow(.5+.5*cos(11*a+.78*sin(a*4)),3)-.2*sin(5*a)
  const t=low+(PI-.27-low+.15*sin(9*a))*j/12
  const r=57+(j===0||j===12?32.2:34)*cos(t)
  g.point(r*cos(a),32+32.6*sin(t),r*sin(a),0xff7195,.98+.04*cos(a*7))
 })
 const colors=[white,0x4be9e0,0xffde44,0xbd2244,cocoa,0xffb6f6]
 for(let i=0;i<48;i++){
  const a=i*2.4,r=38+g.rand()*40
  g.bead(ganache,colors[i%6],r*cos(a),33+sqrt(32.6**2-(r-57)**2),r*sin(a),6,2,2,turn*g.rand(),7)
 }
}

function wafer(g){
 const dough=0xedb057
 for(let layer=0;layer<7;layer++){
  const h=8*layer,c=layer%2?0xfff1af:dough
  const rings=[[.01,h,c],[.95,h,c],[1,h+1,c],[1,h+7,c],[.97,h+8,c],[.01,h+8,c]]
  g.profile(layer%2?ganache:pastry,64,rings,(a,r,y,k)=>{
   const s=r/pow(cos(a)**20+sin(a)**20,.05)
   g.point(s*cos(a)*49,y,s*sin(a)*91,k,.86+.2*g.rand())
  })
 }
 // Diagonal baked lattice clipped to the rounded wafer edges.
 for(const s of [-1,1])for(let i=-8;i<=8;i++){
  const z=i*15,a=Math.max(-45,-87-z),b=Math.min(45,87-z)
  if(b>a)g.pipe(pastry,0xffd88b,2,t=>[s*(a+(b-a)*t),56.2,z+a+(b-a)*t],2,5)
 }
 for(let i=0;i<3;i++){
  g.pipe(glaze,ivory,2.6,t=>[92*t-46,58.6,50+i*10+14*sin(t*3)])
 }
}

function gummy(g,orange){
 if(!orange){
  for(let j=0;j<3;j++)for(let i=0;i<3-j;i++){
   const x=(i-1+j*.5)*38,z=j*39-29
   g.bead(glaze,i===1?0x9a48c2:0x7c35a3,x,30,z,27,29,28,0,20)
   g.bead(ganache,0xdb9cee,x-6,58,z-5,5,1.5,3,-.4)
  }
  g.bead(ganache,0x89c54b,18,43,-60,27,11,15,-.61,18)
  g.pipe(ganache,0x529241,5,t=>[0,38+15*t,-42-28*t],6)
 }else{
  const orange=0xff9427
  g.profile(glaze,52,[[0,0,ivory],[50,0,orange],[64,9,orange],[68,24,orange],[66,36,0xf77422],[60,42,ivory],[55,45,ivory],[52,45,orange],[0,46,orange]])
  for(let i=0;i<8;i++){
   const a=turn*i/8
   g.pipe(ganache,ivory,2,t=>[t*57*cos(a),46,57*t*sin(a)],3,6)
   g.bead(glaze,0xffb32f,32*cos(a+.39),46,32*sin(a+.39),19,3,6,a+.39)
  }
  g.bead(ganache,ivory,0,46,0,9,2,9)
 }
}

// One continuous strand. The first crossing goes above the second,
// leaving open windows between the two loops and the scored belly.
function pretzel(g){
 const path=[
  [-53,35,29,1],[-48,31,34,10],[-27,15,36,11],[2,-8,42,12],
  [20,-34,29,12],[39,-54,18,13],[59,-51,15,14],[75,-31,15,15],
  [77,-7,16,16],[66,19,17,17],[46,38,19,19],[25,49,21,21],
  [0,53,22,22],[-25,49,21,21],[-46,38,19,19],[-66,19,17,17],
  [-77,-7,16,16],[-75,-31,15,15],[-59,-51,15,14],[-39,-54,16,13],
  [-20,-33,15,12],[0,-7,13,12],[27,15,21,11],[48,31,33,10],[53,35,29,1]
 ]
 function sample(s,k){
  const i=Math.max(0,Math.min(23,Math.floor(s))),u=s-i
  const a=path[Math.max(i-1,0)][k],b=path[i][k],c=path[i+1][k],d=path[Math.min(24,i+2)][k]
  return b+.5*u*(c-a+u*(2*a-5*b+4*c-d+u*(3*(b-c)+d-a)))
 }
 function crust(s,a,extra=0){
  const dx=sample(s+.01,1)-sample(s-.01,1),dz=sample(s-.01,0)-sample(s+.01,0)
  const k=Math.hypot(dx,dz),q=sample(s,3)+extra+.24*sin(s*7+3*a)
  const offset=q*sin(a)/k
  return [sample(s,1)+dz*offset,sample(s,2)+q*.92*cos(a),-sample(s,0)-dx*offset]
 }
 g.sweep(ganache,24,169,(a,j)=>{
  const s=j/7,split=cos(a+.085*sin(s*3))>.94+.047*((s-12)/1.4)**2
  const p=crust(s,a,split?-1.6:0)
  g.point(...p,split?0xffcb76:cos(a)>.38?0xb34d12:0xcd681e,
   (.91+.11*sin(s*.8+a)+.12*g.rand())*(.84+.24*cos(a)))
 })
 for(let i=0;i<89;i++){
  const s=.8+g.rand()*22.4,a=2.16*(g.rand()-.5),r=.95+g.rand()*1.17
  if(abs(s-12)<1.4&&abs(a)<.4)continue
  const p=crust(s,a,.55)
  g.bead(pastry,i%3?white:0xffedce,...p,r*1.24,r,r*.85,turn*g.rand(),5)
 }
}

// A curved roll of laminated dough. Offset the seams around the long axis
// so the tapered ends carry the same overlapping flakes as the crown.
function croissant(g){
 const layers=192
 g.sweep(ganache,40,layers+1,(a,j)=>{
  const t=j*2/layers-1,b=abs(t),u=t*1.64
  const x=36-65*cos(u),z=-83*sin(u)
  const dx=65*sin(u),dz=-83*cos(u),len=Math.hypot(dx,dz)
  const r=(10+27.5*pow(cos(b*1.56),1.15))*Math.min(1,sqrt((1-b)*16))
  const seam=b*3.64+.42+.21*sin(a+t*.7)+.028*sin(a*5+t*3)
  const phase=seam-Math.floor(seam)
  const lift=.817+.232*pow(sin(PI*phase),.6)+.106*phase
  const folds=sin(phase*turn*6+.48*sin(a*4)+.3*t)
  const v=r*(lift+.012*folds+.009*(g.rand()-.5))
  const d=v*1.115*sin(a)/len
  const y=Math.max(.4,r*.76+6+v*.92*cos(a))
  const c=phase<.06?0x9c4618:phase>.91?0xffcc77:
   phase>.79?0xf6a347:cos(a)>.25?0xd57221:0xf3a34d
  g.point(x+dz*d,y,z-dx*d,c,(.93+.087*folds+.06*g.rand())*(.86+.17*cos(a)))
 })
}


function sweetMesh({shape,color},i){
 const g=batch(4353+i)
 if(shape==='twist')bonbon(g,color)
 else if(shape==='chip'||shape==='jam')cookie(g,shape==='jam')
 else if(shape==='macaron')macaron(g)
 else if(shape==='donut')donut(g)
 else if(shape==='wafer')wafer(g)
 else if(shape==='pretzel')pretzel(g)
 else if(shape==='croissant')croissant(g)
 else if(shape==='orange'||shape==='grape')gummy(g,shape==='orange')
 else praline(g,shape)
 return g.finish()
}

// Crimped strips in three overlapping layers, with tighter pleats at the
// edges. Each tray has a separate seed and uses one double-sided draw.
function shreddedPaper(poses,j){
 const g=batch(7743+j),{rand}=g
 const colors=[0xddae69,0xf5ca86,0xc78842,0xffdd9a,0xe5a854,0xffecbd,0xc88d4c,0xf4c178]
 for(let i=0;i<378;i++){
  let x=-584+rand()*500,z=-474+rand()*948,a=rand()*turn
  const layer=Math.floor(i/126),y=-98+layer*14+rand()*7
  const half=3.6+rand()*3.4,bend=(rand()-.5)*.54,step=14+rand()*20,c=colors[i%colors.length]
  const steps=13+(i%6),rise=4+rand()*8
  let u,v,h,dy
  g.sweep(paper,2,steps,(t,k,side)=>{
   if(side===0){
    a+=bend+(rand()-.5)*.52
    if(x+cos(a)*step> -83||x+cos(a)*step< -585)a=PI-a
    if(z+sin(a)*step>472||z+sin(a)*step< -472)a=-a
    x+=cos(a)*step;z+=sin(a)*step
    u=-half*sin(a);v=half*cos(a)
    // Lower nearby strands under snacks, retaining a few loose loops on top.
    let near=1
    for(const [,sx,sz] of poses)near=Math.min(near,((sx-x)**2+(sz-z)**2)/12500)
    h=y+rise*(k%2)+layer*near*(6+sin(i+k*.67)*6.3)
    dy=half*.62*sin(k*.67+i)
   }
   const s=side?1:-1
   g.point(x+s*u,h+s*dy,z+s*v,c,(.54+.19*layer)*(side?.88:1))
  },false)
 }
 return g.finish()
}
export function makeConfections(){
 return [...sweets.map(sweetMesh),...servings.map(shreddedPaper)]
}
