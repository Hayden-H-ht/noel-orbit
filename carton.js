// One unit is the carton width. Seven photographs are from pp.2–8.
// The eighth is the official Between Places single-carton photograph.
import * as T from 'three'
import {PI,batchIndexed,shared,group,box,plane,mat,mesh,combine,shipTexture,smooth} from './world.js'
import {surface} from './surface.js'
import {pictures} from 'noel:assets'
import {POP_MART_SERIES} from './pop-catalog.js'
import {peelStrip} from './tear-strip.js'
import {styles} from './wind.js'
const wind={name:'风止之处',regular:styles.slice(0,6).map(([cn,en])=>({cn,en})),denominator:72}

export const packaging=[
 {h:1.545,d:.923,ink:'#325280',paper:'#f7e8cc',trim:'#eeb339',en:'DIMOO WORLD × PIXAR',
  pins:[[306,246],[735,276],[735,1006],[307,958],[469,193],[897,225],[897,870]]},
 {h:1.815,d:1.022,ink:'#a6242c',paper:'#f8efd7',trim:'#225039',en:'WISHES COME TRUE',
  pins:[[379,302],[691,324],[688,938],[377,904],[514,264],[822,284],[818,834]]},
 {h:1.515,d:.873,ink:'#365342',paper:'#c1e5ea',trim:'#f06536',en:'FARM TALES',
  pins:[[296,239],[742,271],[743,1012],[296,962],[467,188],[903,219],[903,880]]},
 {h:1.535,d:.931,ink:'#514442',paper:'#e4e1de',trim:'#998883',en:'I’m Zsiga',
  pins:[[315,258],[729,282],[728,987],[315,940],[468,213],[885,240],[882,881]]},
 {h:1.291,d:.986,ink:'#965b4b',paper:'#f8e1c6',trim:'#c9836f',en:'Crush on Coffee',
  pins:[[266,285],[742,315],[740,991],[266,949],[463,211],[934,240],[932,846]]},
 {h:1.561,d:.822,ink:'#59352f',paper:'#b9d5d2',trim:'#edcf92',en:'THE SECRET THEATRE CLUB',
  pins:[[304,224],[750,255],[746,1023],[300,974],[448,179],[903,209],[897,905]]},
 {h:1.54,d:.996,ink:'#ab3413',paper:'#ffee61',trim:'#ee6429',en:'VACATION MODE ON',
  pins:[[291,259],[727,286],[725,998],[291,951],[469,201],[911,226],[907,856]]},
 {h:1.45,d:.978,ink:'#784226',paper:'#faf1e3',trim:'#598cac',en:'BETWEEN PLACES',
  pins:[[383,361],[699,383],[699,876],[383,843],[515,324],[818,346],[818,777]]},
 {h:.86,d:1,ink:'#faf0c6',paper:'#34517a',trim:'#e0ae62',en:'WISH UPON A STAR'}
]
// Map the unmodified photograph onto planar cardboard with a projective UV grid.
// A two-pixel bleed inside each face prevents white seams in distant mip levels.
export function photoPlane(w,h,points,inset=2.5){
 const [a,b,c,d]=points
 const ix=b[0]-c[0],iy=b[1]-c[1],jx=d[0]-c[0],jy=d[1]-c[1]
 const kx=a[0]-b[0]+c[0]-d[0],ky=a[1]-b[1]+c[1]-d[1],det=ix*jy-jx*iy
 const g=(kx*jy-jx*ky)/det,hp=(ix*ky-kx*iy)/det
 const xPad=inset/Math.hypot(a[0]-b[0],a[1]-b[1]),yPad=inset/Math.hypot(a[0]-d[0],a[1]-d[1])
 const geom=new T.PlaneGeometry(w,h,12,12),uv=geom.attributes.uv
 for(let i=0;i<uv.count;i++){
  const x=xPad+uv.getX(i)*(1-2*xPad),y=yPad+(1-uv.getY(i))*(1-2*yPad)
  const div=1+g*x+hp*y
  const map=k=>(a[k]*(1-x-y)+(1+g)*x*b[k]+(1+hp)*y*d[k])/div/1200
  uv.setXY(i,map(0),1-map(1))
 }
 return geom
}
const stock=mat(0xf9efd8,{specular:0x0e0a08})
const dust=mat(0xe6d3af,{specular:0x100b07})
const edge=mat(0xd4bea0,{specular:0x100904})
const adhesive=mat(0xf5e6c8,{specular:0xb99861,transparent:true,opacity:.69,depthWrite:false})
const shots=[]
export function boxPhoto(s){
 return shots[s]??=(()=>{
  // Each series shares one full-resolution photo. shipTexture joins the
  // existing request, and the first cabin frame waits for all eight.
  const map=shipTexture(pictures['packaging/0'+(s+1)+'.jpg'])
  map.colorSpace=T.SRGBColorSpace
  return mat(0xffffff,{map,specular:0x151414,shininess:16,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.16})
 })()
}
// No photo is available for the two reverse faces. Print a game-specific
// list of styles, visibly signed as a reconstruction, never a fake barcode.
const backs=new Map()
function reverse(s,contents){
 const key=s*2+Number(contents)
 if(backs.has(key))return backs.get(key)
 const {ink,paper,trim,en}=packaging[s],series=s===7?wind:POP_MART_SERIES[s]
 const map=surface('label-'+key,512,800,0,{s,contents,ink,paper,trim,en,series})
 const m=mat(0xffffff,{map,specular:0x161416,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.1})
 backs.set(key,m);return m
}
function wing(parent,sign,h,d){
 const o=group(parent,sign*.489,h-.02,0)
 // The two hinges move independently but bend the same cut of stock.
 const shape=shared('flap'+d,()=>{
  const path=new T.Shape()
  const q=d*.472,t=.32
  path.moveTo(0,-q);path.lineTo(.245,-q+.02);path.quadraticCurveTo(t,-q+.035,t,-q+.093)
  path.lineTo(t,q-.11);path.quadraticCurveTo(t,q-.048,t-.042,q-.034);path.lineTo(0,q);path.closePath()
  return new T.ExtrudeGeometry(path,{depth:.012,bevelEnabled:false})
 })
 const piece=mesh(o,shape,dust)
 piece.rotation.x=-PI*.5
 piece.scale.x=-sign
 return o
}
// The closed lid and the carton walls share the same paper and print.
// Each pair can use one draw until the hinge moves. Keep the original
// panels to open the lid and the independent hinges on every carton.
function foldedShell(carton,walls,lid,sheet,series){
 carton.updateWorldMatrix(true,true)
 const inverse=carton.matrixWorld.clone().invert()
 const pairs=[]
 for(const material of [stock,sheet]){
  const parts=[walls,lid].map(root=>root.children.find(o=>o.material===material))
  if(parts.includes(undefined))continue
  const together=shared('folded-'+series+'-'+material.id,()=>batchIndexed(parts,inverse))
  if(together)pairs.push({parts,batch:mesh(carton,together,material)})
 }
 let open
 return moving=>{
  if(open===moving)return
  open=moving
  for(const {parts,batch} of pairs){
   batch.visible=!moving
   for(const o of parts)o.visible=moving
  }
 }
}
export function makePopBox(parent,s,size){
 const {h,d,pins,trim}=packaging[s]
 const [A,B,C,D,E,F,G]=pins
 const wrap=group(parent),carton=group(wrap),walls=group(carton)
 wrap.scale.setScalar(size)
 wrap.name='Paper package 0'+(s+1)
 carton.name='Open carton';walls.name='Cardboard walls'
 const sheet=boxPhoto(s)
 const thickness=.012,back=d/2
 box(walls,stock,.99,h,thickness,0,h/2,back-.006)
 box(walls,stock,.99,h,thickness,0,h/2,-back+.006)
 for(const side of [-1,1])box(walls,stock,thickness,h,d-.012,side*.494,h/2,0)
 box(walls,dust,.996,.018,d-.016,0,.009,0)
 box(walls,edge,.956,.016,d-.03,0,.026,0)
 // Folded glue lap on inside edge.
 box(walls,dust,.091,h-.054,.004,-.436,h/2,-back+.015)
 mesh(walls,shared('photo0-'+s,()=>photoPlane(1,h,[A,B,C,D])),sheet,0,h/2,back+.0009)
 mesh(walls,shared('photo1-'+s,()=>photoPlane(d,h,[B,F,G,C])),sheet,.5009,h/2,0).rotation.y=PI/2
 plane(walls,reverse(s,true),1,h,0,h/2,-back-.0009).rotation.y=PI
 plane(walls,reverse(s,false),d,h,-.5009,h/2,0).rotation.y=-PI/2
 const bottom=group(walls,0,-.0014,0)
 box(bottom,mat(trim),1,.005,d,0,0,0)
 box(bottom,edge,.996,.002,.014,0,-.0035,0)
 combine(walls,true)
 const lid=group(carton,0,h,-back)
 lid.name='Top flap'
 box(lid,stock,1,.012,d,0,.006,back)
 mesh(lid,shared('photo2-'+s,()=>photoPlane(1,d,[E,F,B,A],3.5)),sheet,0,.013,back).rotation.x=-PI/2
 const tuck=group(lid,0,.006,d-.027)
 box(tuck,dust,.89,.184,.009,0,-.084,0,.004)
 box(tuck,stock,.839,.048,.009,0,-.182,0,.004)
 const tabs=[wing(carton,-1,h,d),wing(carton,1,h,d)]
 // These surfaces lie entirely inside the closed shell. When the
 // hinge starts to move the original paper meshes unfold as usual.
 const inner=[tuck,...tabs,...walls.children.filter(o=>o.isMesh&&o.material===dust)]
 for(const o of inner)o.visible=false
 const tear=group(carton,0,h-.037,back+.0056)
 tear.name='Peelable seal'
 const strip=peelStrip(tear,{width:.944,height:.066,ink:packaging[s].ink,paper:'#f9edcf'})
 const seal=group(tear)
 box(seal,adhesive,.207,.004,.111,0,.053,-.058,.0018)
 box(seal,adhesive,.207,.047,.005,0,.029,-.002,.0018)
 const panels=foldedShell(carton,walls,lid,sheet,s)
 panels(false)
 return {wrap,carton,lid,tuck,tabs,tear,strip,seal,inner,panels,boxHeight:h,boxDepth:d}
}
export function tearCarton(p,t,side=1,fall=0){
 p.strip.set(t,side,fall)
 p.seal.visible=t<.55
 if(p.seal.visible){
  p.seal.scale.x=Math.max(.03,1-smooth((t-.398)/.152))
  p.seal.position.x=side*(1-p.seal.scale.x)*.105
 }
}
export function openLid(p,t,side=1){
 p.panels(t>0)
 for(const o of p.inner)o.visible=t>0
 const unfold=smooth(t/.607),sides=smooth((t-.219)/.496)
 tearCarton(p,1,side,smooth(t/.361))
 p.lid.rotation.x=-2.22*unfold
 p.tuck.rotation.x=-1.43*smooth((t-.05)/.41)
 p.tabs[0].rotation.z=2.02*sides
 p.tabs[1].rotation.z=-2.02*sides
}
export function resetPopBox(p){
 p.o.visible=true
 p.o.add(p.wrap)
 p.wrap.scale.setScalar(p.s)
 for(const k of [p.wrap,p.carton]){k.position.setScalar(0);k.rotation.set(0,0,0);k.visible=true}
 p.carton.scale.setScalar(1)
 p.popOpening=null
 openLid(p,0);tearCarton(p,0)
}
