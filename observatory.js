import * as T from 'three'
import {PI,tau,cos,sin,clamp,v,group,mesh,box,ring,plane,cyl,tube,mat,lit,texture,glow,patch,combine} from './world.js'
import {grid,profile,rim,bezel,panel,platform,stud,ellipsoid,rod,lathe,polarRing,seal,cornerBolts,words,shade,dice,batchGlows} from './joinery.js'
import {walnut,rosewood,oak,flute,ebony,brass,champagne,copper,pewter,welt,porcelain,enamel,deepTeal,bottle,steel,gunmetal,rubber,claret,warm,milk,signal,chilly,ruby,leather,cognac,lagoon,railLight,vaultLight,accentLight,plankTexture} from './interior-finishes.js'
const rng=dice(110325)
const plateMat=mat(0x495361,{specular:0x3f484c,shininess:40})
const lightMetal=mat(0xc8c4b7,{specular:0xa2947b,shininess:48})
const arcGlass=lit(0x94c7f5,{side:T.DoubleSide,transparent:true,opacity:.035,depthWrite:false,blending:T.AdditiveBlending})
// A real hole in the pressure bulkhead, with continuous UV registration around the opening.
export function opening(p,m,W,H,w,h,r,z,offset=0,upper=0,lower=0,depth=0){
 const path=new T.Shape()
 // Match the pressure arch. The angular samples are shared by the face and its side wall.
 for(let j=0;j<4;j++)for(let i=0;i<=24;i++){
  const a=(j+i/24)*PI/2,rim=j<2?(Array.isArray(upper)?upper[j]:upper):lower
  if(i&&!rim)continue
  path[j||i?'lineTo':'moveTo']((j===1||j===2?-1:1)*(W/2-rim)+cos(a)*rim,offset+(j>1?-1:1)*(H/2-rim)+sin(a)*rim)
 }
 path.closePath()
 const cut=new T.Path()
 for(let j=0;j<4;j++)for(let i=0;i<=24;i++){
  const a=(j+i/24)*PI/2,x=(j===1||j===2?-1:1)*(w/2-r)+cos(a)*r,y=(j>1?-1:1)*(h/2-r)+sin(a)*r
  cut[j||i?'lineTo':'moveTo'](x,y)
 }
 cut.closePath();path.holes.push(cut)
 const g=depth?new T.ExtrudeGeometry(path,{depth,steps:1,bevelEnabled:false}):new T.ShapeGeometry(path)
 const uv=g.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/W+.5,uv.getY(i)/H+.5)
 return mesh(p,g,m,0,0,z)
}
import {surface} from './surface.js'
function rugMap(){
 return surface('rug',2048,2048,rng.state())
}
export function deck(root){
 const p=group(root);p.name='01 • Walnut deck'
 box(p,rubber,8.39,.23,8.42,0,-.164,0)
 const woods=[0xbd8053,0xb47b52,0xa16948,0xaa7754,0xae7048].map(color=>mat(color,{name:'Floor '+color.toString(16),map:plankTexture,bumpMap:plankTexture,bumpScale:.001,specular:0x5c402c,shininess:41}))
 // Quarter staggered walnut boards, laid in the direction of travel.
 for(let i=0;i<28;i++){
  const x=(i-13.5)*.262
  for(let z=-4;z<3.915;){
   const end=Math.min(4,z+(z===-4?.68+((i*3)%4)*.65:2.28+rng()*.86)),len=end-z
   const o=platform(p,woods[(i+Math.floor(rng()*4))%woods.length],len-.004,.259,.055,x,-.029,(z+end)*.5,.007,.003,1)
   o.rotation.y=PI*.5;o.rotation.order='YXZ'
   if((i%7===0||i%7===6)&&len>.25)for(const s of [-1,1])cyl(p,welt,.0105,.0105,.003,x+s*.073,-.001,z+.065,8)
   z=end
  }
 }
 for(const sign of [-1,1]){
  box(p,steel,.56,.085,8.18,3.93*sign,-.043,0)
  for(const [x,w,m] of [[3.5,.19,ebony],[3.455,.024,brass],[3.55,.026,railLight],[3.33,.015,champagne]])box(p,m,w,.004,7.99,sign*x,.001,0)
  for(let j=0;j<12;j++){
   const z=-3.64+j*.649
   platform(p,gunmetal,.23,.618,.033,sign*3.678,.005,z,.03,.007,3)
   for(let k=0;k<9;k++)box(p,pewter,.143,.008,.015,3.68*sign,.024,z-.24+.06*k)
  }
  for(const [z,w,m] of [[3.43,.045,brass],[3.54,.027,accentLight],[-2.89,.039,brass],[-2.94,.018,copper]])box(p,m,3.394,.005,w,1.696*sign,.002,z)
 }
 const runner=group(p,.045,0,.47);runner.scale.set(.833,1,.833)
 const rug=rugMap(),matRug=mat(0xfffaf4,{name:'Compass rug',map:rug,bumpMap:rug,bumpScale:.0014,specular:0x130b0a,shininess:8})
 const disc=mesh(runner,new T.CircleGeometry(1.778,164),matRug,0,.009,0);disc.rotation.x=-PI*.5;disc.rotation.z=PI/8
 cyl(runner,claret,1.78,1.782,.01,0,.002,0,164)
 for(const [r,m] of [[1.777,cognac],[1.762,leather]])polarRing(runner,m,r,.006,0,.008,0,164,5).rotation.x=PI/2
 // Fabric binding lies below the loose-object contact plane.
 for(let j=0;j<256;j++){
  const a=tau*j/256,l=j%2?.052:.034,r=1.778+l*.35
  const o=box(runner,j%3===0?cognac:enamel,.009,.0035,l,r*sin(a),.002,r*cos(a))
  o.rotation.y=a+.14*sin(j*7)
 }
 const gl=shade(p,5.89,1.88,0,.011,-2.65,.33,0x2e578c)
 gl.rotation.x=-PI/2;gl.material.blending=T.AdditiveBlending
 const gl2=shade(p,3.4,4.1,1.35,.011,-.47,.17,0xff9638)
 gl2.rotation.x=-PI/2;gl2.material.blending=T.AdditiveBlending
}
// Continuous arch, sampled at exactly matching tangent lines on walls and roof.
const path=[]
for(const s of [-1,1]){
 const side=[]
 side.push([s*3.93,-.08,-s,0],[s*3.93,2.77,-s,0])
 for(let j=1;j<=23;j++){
  const a=PI/2*j/23
  side.push([s*(2.65+1.28*cos(a)),2.77+1.28*sin(a),-s*cos(a),-sin(a)])
 }
 side.push([s*1.47,4.05,0,-1],[0,4.05,0,-1])
 if(s===1)side.reverse().shift()
 path.push(...side)
}
export function arch(p,m,z,shape,{both=false,left=false,right=false,band=false,edge=false}={}){
 const points=edge?(left?path.slice(band?1:0,13):path.slice(-13,band?-1:undefined)):left?path.slice(band?1:0,26):right?(band?path.slice(-26,-1):path.slice(-26)):band?path.slice(1,-1):path
 const o=grid(p,m,points.length-1,shape.length-1,(u,t,i,j)=>{
  const [x,y,nx,ny]=points[i],[d,h]=shape[j]
  return [x+d*nx,y+d*ny,z+h,u*6,t]
 })
 if(both)o.material.side=T.DoubleSide
 return o
}

