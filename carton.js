// One unit is the width of the carton. The seven photo quadrilaterals are
// measured on the individual boxes in pp.2–8, not the multi-box counter display.
import {T,PI,group,box,plane,mat,texture,mesh,combine,ready,smooth} from './world.js'
import {pictures} from 'noel:assets'
import {POP_MART_SERIES} from './pop-catalog.js'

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
  pins:[[291,259],[727,286],[725,998],[291,951],[469,201],[911,226],[907,856]]}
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
  let finish
  ready.push(new Promise(resolve=>{finish=resolve}))
  const map=new T.TextureLoader().load(pictures['packaging/0'+(s+1)+'.jpg'],finish,undefined,finish)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=8
  return mat(0xffffff,{map,specular:0x151414,shininess:16,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.16})
 })()
}
// No photo is available for the two reverse faces. Print a game-specific
// list of styles, visibly signed as a reconstruction, never a fake barcode.
function reverse(s,contents){
 const {ink,paper,trim,en}=packaging[s],series=POP_MART_SERIES[s]
 const map=texture(512,800,c=>{
  c.fillStyle=paper;c.fillRect(0,0,512,800)
  c.fillStyle=trim;c.globalAlpha=.13
  if(s===4)for(let x=0;x<512;x+=57)c.fillRect(x,0,30,800)
  else for(let y=0;y<800;y+=58)for(let x=0;x<550;x+=58){
   c.save();c.translate(x+((y/58)%2)*29,y);c.rotate(.7854);c.fillRect(-5,-5,10,10);c.restore()
  }
  c.globalAlpha=1
  c.strokeStyle=ink;c.lineWidth=2;c.strokeRect(23,22,466,756)
  c.fillStyle=ink;c.textAlign='center'
  c.font='bold 24px Georgia';c.fillText('N O Ë L   O R B I T',256,76)
  c.font='bold 37px Georgia';c.fillText(en,256,140,400)
  c.font='bold 26px "Microsoft YaHei",sans-serif';c.fillText(series.name,256,189,395)
  c.fillRect(69,222,374,2)
  if(contents){
   const n=series.regular.length
   for(const [j,m] of series.regular.entries()){
    const y=245+(j+.67)*356/n
    c.textAlign='left';c.font='bold 22px "Microsoft YaHei"';c.fillText(m.cn,69,y,150)
    c.textAlign='right';c.font='italic 21px Georgia';c.fillText(m.en,443,y,215)
   }
   c.textAlign='center';c.font='bold 24px Georgia'
   c.fillText('SECRET    ✧    1 / '+series.denominator,256,652)
  }else{
   c.strokeStyle=ink;c.lineWidth=3
   for(const r of [126,136]){c.beginPath();c.arc(256,411,r,0,2*PI);c.stroke()}
   c.font='bold 132px Georgia';c.fillText('0'+(s+1),256,451)
   c.font='bold 22px Georgia';c.fillText('✦   '+series.regular.length+'  STYLES   /   1  SECRET   ✦',256,642)
  }
  c.fillRect(69,695,374,2)
  c.font='19px "Microsoft YaHei"';c.fillText('星夜号   ·   补绘面',256,742)
 })
 return mat(0xffffff,{map,specular:0x161416,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.1})
}
function wing(parent,sign,h,d){
 const o=group(parent,sign*.489,h-.02,0)
 const path=new T.Shape()
 const q=d*.472,t=.32
 path.moveTo(0,-q);path.lineTo(.245,-q+.02);path.quadraticCurveTo(t,-q+.035,t,-q+.093)
 path.lineTo(t,q-.11);path.quadraticCurveTo(t,q-.048,t-.042,q-.034);path.lineTo(0,q);path.closePath()
 const piece=mesh(o,new T.ExtrudeGeometry(path,{depth:.012,bevelEnabled:false}),dust)
 piece.rotation.x=-PI*.5
 piece.scale.x=-sign
 return o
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
 mesh(walls,photoPlane(1,h,[A,B,C,D]),sheet,0,h/2,back+.0009)
 mesh(walls,photoPlane(d,h,[B,F,G,C]),sheet,.5009,h/2,0).rotation.y=PI/2
 plane(walls,reverse(s,true),1,h,0,h/2,-back-.0009).rotation.y=PI
 plane(walls,reverse(s,false),d,h,-.5009,h/2,0).rotation.y=-PI/2
 const bottom=group(walls,0,-.0014,0)
 box(bottom,mat(trim),1,.005,d,0,0,0)
 box(bottom,edge,.996,.002,.014,0,-.0035,0)
 combine(walls,true)
 const lid=group(carton,0,h,-back)
 lid.name='Top flap'
 box(lid,stock,1,.012,d,0,.006,back)
 mesh(lid,photoPlane(1,d,[E,F,B,A],3.5),sheet,0,.013,back).rotation.x=-PI/2
 const tuck=group(lid,0,.006,d-.027)
 box(tuck,dust,.89,.184,.009,0,-.084,0,.004)
 box(tuck,stock,.839,.048,.009,0,-.182,0,.004)
 const tabs=[wing(carton,-1,h,d),wing(carton,1,h,d)]
 const tear=group(carton,0,h,back)
 tear.name='Peelable seal'
 box(tear,adhesive,.212,.049,.004,0,-.013,.0035,.0018)
 box(tear,adhesive,.212,.004,.114,0,.015,-.053,.0018)
 const tape=texture(256,64,c=>{
  c.clearRect(0,0,256,64);c.strokeStyle='#795433';c.lineWidth=4;c.setLineDash([10,8])
  c.beginPath();c.moveTo(3,29);c.lineTo(198,29);c.stroke()
  c.setLineDash([]);c.beginPath();c.moveTo(211,11);c.lineTo(244,29);c.lineTo(211,47);c.stroke()
 })
 plane(tear,mat(0xffffff,{map:tape,transparent:true,depthWrite:false}),.197,.042,0,-.015,.007)
 return {wrap,carton,lid,tuck,tabs,tear,boxHeight:h,boxDepth:d}
}
export function openLid(p,t){
 const peel=smooth(t/.5),unfold=smooth((t-.36)/.64),sides=smooth((t-.66)/.46)
 p.tear.position.set(.28*peel,p.boxHeight+.075*peel,.5*p.boxDepth+.093*peel)
 p.tear.rotation.y=peel*1.58
 p.tear.rotation.z=peel*.63
 p.tear.scale.setScalar(1-.998*peel)
 p.tear.visible=peel<1
 p.lid.rotation.x=-2.22*unfold
 p.tuck.rotation.x=-1.43*smooth((t-.42)/.43)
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
 openLid(p,0)
}
