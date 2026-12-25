import * as T from 'three'
import {texture,mesh,mat,clamp,smooth,PI} from './world.js'
const stamps=new Map(),uncut=new Map()
function ribbon(paper,ink,foil){
 const key=paper+ink+foil
 if(stamps.has(key))return stamps.get(key)
 const map=texture(768,64,(c,w,h)=>{
  c.fillStyle=paper;c.fillRect(0,0,w,h)
  c.strokeStyle=ink;c.lineWidth=1.5
  for(let y of [3,61]){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}
  if(foil){
   c.globalAlpha=.28
   for(let y=5;y<h-4;y+=4)c.fillRect(0,y,w,1)
   c.globalAlpha=1
  }
  c.fillStyle=c.strokeStyle=ink
  c.setLineDash([11,8]);c.lineWidth=2
  c.beginPath();c.moveTo(93,32);c.lineTo(675,32);c.stroke()
  c.setLineDash([])
  for(const side of [-1,1]){
   c.save();c.translate(side<0?68:w-68,32);c.scale(-side,1)
   c.lineWidth=4;c.lineJoin='round'
   for(let i=-36;i<=4;i+=19){
    c.beginPath();c.moveTo(i-6,-13);c.lineTo(i+6,0);c.lineTo(i-6,13);c.stroke()
   }
   c.restore()
  }
 })
 const m=mat(0xffffff,{map,side:T.DoubleSide,specular:foil?0x463931:0x2b2111,shininess:foil?28:13,
  emissiveMap:map,emissive:0xffffff,emissiveIntensity:.138})
 stamps.set(key,m);return m
}
// Progress moves a line of separation along the fixed edge. The lifted
// length curls toward the hand while the untouched end stays on the box.
export function peelStrip(parent,{width,height,ink='#694827',paper='#f5dfb8',foil=false}){
 const n=64,h=4,key=width+'x'+height,original=uncut.get(key)
 // Each player still pulls a completely independent dynamic sheet.
 const g=original?new T.BufferGeometry().copy(original):new T.PlaneGeometry(width,height,n,h)
 const strip=mesh(parent,g,ribbon(paper,ink,foil))
 strip.frustumCulled=false;strip.name=foil?'Heat-sealed rim':'Perforated paper pull'
 const a=g.attributes.position
 a.setUsage(T.DynamicDrawUsage);g.attributes.normal.setUsage(T.DynamicDrawUsage)
 let last=-1,dir=-1,old=-1
 function set(t,sign=1,fall=0){
  if(t===last&&dir===sign&&old===fall)return
  last=t;dir=sign;old=fall
  strip.visible=fall<1
  // Only the static, flat perforations use the cached sheet bounds.
  // A raised or detaching strip can curl far beyond that plane.
  strip.frustumCulled=t===0&&!fall
  if(!strip.visible)return
  const bend=smooth(t/.09)
  for(let i=0;i<=n;i++){
   const u=i/n,edge=sign===1?u:1-u,trail=Math.max(0,t-edge)
   const arc=Math.min(PI*.96,trail*18),r=.041*width
   const fold=smooth(trail/.181),stretch=clamp((trail-.167)*1.24)
   const frontier=-.5+t
   const x=trail>0?sign*(frontier*width-r*Math.sin(arc)+width*stretch*.292-width*.085*fold):width*(u-.5)
   const lift=fold*(.077+.073*Math.sin(trail*5))+.125*stretch+.17*fall
   const bulge=r*(1-Math.cos(arc))+.152*stretch+.21*fall
   const ripple=.009*Math.sin(12*trail+3*t)*fold
   for(let j=0;j<=h;j++){
    const v=.5-j/h,split=(j===h||j===0)?(i%2*.0032):0
    const theta=fold*(2.2*stretch+.28)+fall*1.8
    const y=v*height+split
    a.setXYZ(j*(n+1)+i,x+sign*(y*fold*.42+fall*.42),
     lift+y*Math.cos(theta)+ripple+.002*Math.sin(i*.66)*bend*fold,
     bulge+y*Math.sin(theta)+Math.sin(j*PI/h)*.003)
   }
  }
  a.needsUpdate=true;g.computeVertexNormals()
 }
 if(original){last=old=0;dir=1;strip.frustumCulled=true}
 else{
  set(0)
  if(uncut.size<10)uncut.set(key,new T.BufferGeometry().copy(g))
 }
 return {set,strip,dispose:()=>g.dispose()}
}
