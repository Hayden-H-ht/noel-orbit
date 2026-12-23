import {T,PI,tau,smooth,clamp,group,box,mesh,plane,tube,ball,mat,v,texture} from './world.js'
import {packaging,boxPhoto} from './carton.js'
import {seriesOf,contentsOf} from './pop-catalog.js'

// The open sack, lining and gathered hem share the same cross-sections.
// A second shape key flattens only the empty cloth after the pendant rises.
const woven=new Map()
function print(index,cord){
 const key=index+'-'+cord
 if(woven.has(key))return woven.get(key)
 const {ink,paper,en}=packaging[index]
 const ground=cord?['#f4e9d9','#88202c','#a6ccc2','','','#d8c39d','#ff6623'][index]:['#e6e8e7','#f5f0df','#dae6eb','#dfdeda','#eee1d1','#cce1df','#ffe5bf'][index]
 const text=cord&&(index===1||index===6)?'#fff6d4':ink
 const map=texture(1536,748,(c,w,h)=>{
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
 })
 const m=mat(0xffffff,{map,side:T.DoubleSide,specular:cord?0x141210:0x464548,shininess:cord?10:28,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.065})
 woven.set(key,m)
 return m
}
const sp=(a,q)=>Math.sign(a)*Math.abs(a)**q
function shape(u,t,cord,loose,empty){
 const a=tau*(u-.5),x=sp(Math.sin(a),.68),z=sp(Math.cos(a),.68)
 const pleat=Math.sin(17*a+.58*t)+.4*Math.sin(27*a-1.1*t)+.3*Math.sin(8*a+14*t)
 const height=1.129
 const axis=1-.084*Math.pow(2*t-1,4)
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
 const crease=(.007+.017*neck+.008*empty)*pleat
 const r=.004*Math.sin(5.8*a+21*t)
 return [x*(w+crease)+r,y*(1-empty*.18)+empty*.13*(x*x-.6),z*(d+crease)*(1-.814*empty)+.029*empty*Math.sin(x*5.19)+r]
}
function clothGeometry(cord,patch=false){
 const n=patch?38:112,m=patch?26:47
 const g=new T.PlaneGeometry(1,1,n,m)
 const set=[],morphNormals=[]
 for(let state=0;state<3;state++){
  const a=g.attributes.position.clone(),uv=g.attributes.uv
  for(let i=0;i<a.count;i++){
   const u=uv.getX(i),t=uv.getY(i)
   const [x,y,z]=shape(patch?.391+.218*u:u,patch?.09+.588*t:t,cord,state?1:0,state===2?1:0)
   a.setXYZ(i,x,y,z+(patch?.0072:0))
  }
  g.setAttribute('position',a);g.computeVertexNormals();set.push(a);morphNormals.push(g.getAttribute('normal').clone())
 }
 g.setAttribute('position',set.shift());g.setAttribute('normal',morphNormals.shift())
 g.morphAttributes.position=set;g.morphAttributes.normal=morphNormals
 if(!patch){
  const uv=g.attributes.uv
  for(let i=0;i<uv.count;i++){
   const x=uv.getX(i)
   if(x>.25&&x<.75)uv.setX(i,.5+.25*sp(Math.sin(tau*(x-.5)),.68))
  }
 }
 if(patch){
  // The reference film shows the profile printed on an ivory bag on the Remy sample.
  const [A,B,C,D]=packaging[0].pins,uv=g.attributes.uv
  for(let i=0;i<uv.count;i++){
   const x=.5+.479*sp(Math.sin(tau*.218*(uv.getX(i)-.5))/Math.sin(tau*.109),.68)
   const y=.845-uv.getY(i)*.537
   const q=k=>(A[k]*(1-x)*(1-y)+B[k]*x*(1-y)+C[k]*x*y+D[k]*(1-x)*y)/1200
   uv.setXY(i,q(0),1-q(1))
  }
 }
 return g
}
const clothCache=new Map()
function sackMesh(parent,cord,index,patch=false){
 const k=patch?'woody':cord?'cotton':'sealed'
 if(!clothCache.has(k))clothCache.set(k,clothGeometry(cord,patch))
 return mesh(parent,clothCache.get(k),patch?boxPhoto(0):print(index,cord))
}
const cordColors=[0x935832,0xf3d694,0xfbf0d9,0xe9e8ca,0xa9442a,0x7c4637,0xfffefa].map(x=>mat(x))
const neutral=mat(0xf3e8ce,{side:T.DoubleSide})
const littlePacket=mat(0xffffff,{map:texture(192,279,c=>{
 c.fillStyle='#faf8ec';c.fillRect(0,0,192,279)
 c.fillStyle='#91a49e'
 for(let i=0;i<=192;i+=5)for(const y of [0,260])c.fillRect(i,y,2,18)
 c.fillStyle='#185556';c.font='bold 23px Arial';c.textAlign='center'
 c.fillText('DO NOT EAT',96,92)
 c.font='23px "Microsoft YaHei"';c.fillText('请勿食用',96,138)
 c.font='15px "Microsoft YaHei"';c.fillText('防护小包',96,180)
})})
function straps(bag,index){
 const knots=[],m=cordColors[index],belt=group(bag,0,.387,0)
 for(const k of [-1,1]){
  const l=group(bag,k*.159,.391,0)
  const pts=[v(0,.009,0),v(k*.099,.045,.022),v(k*.209,.044,.078),v(k*.26,-.059,.086),v(k*.237,-.084,.076),v(k*.155,-.024,.061),v(0,-.011,.009)]
  tube(l,m,pts,.0082,false,36)
  tube(l,m,[v(k*.235,-.08,.08),v(k*.23,-.15,.095),v(k*.257,-.214,.131)],.009)
  ball(l,m,.018,k*.242,-.086,.085)
  knots.push(l)
 }
 const path=Array.from({length:65},(_,i)=>v(.176*Math.sin(tau*i/65),.006*Math.cos(tau*i/13),.106*Math.cos(tau*i/65)))
 tube(belt,m,path,.009,true,136)
 return {belt,knots}
}
export function packContents(entry,model,art){
 const {cord,sachet}=contentsOf(entry),{index}=seriesOf(entry)
 const bag=new T.Group(),card=new T.Group(),packet=new T.Group()
 bag.name=cord?'Drawstring pouch':'Sealed sleeve'
 card.name='Collector card '+entry.id;packet.name='Protective packet'
 const fabric=group(bag),skins=[sackMesh(fabric,cord,index)]
 if(cord&&index===0)skins.push(sackMesh(fabric,cord,index,true))
 const hem=cord?straps(fabric,index):null
 const lip=group(fabric,0,.517,.008)
 if(!cord){
  box(lip,print(index,false),.864,.098,.014,0,0,0)
  for(const sign of [-1,1])box(lip,neutral,.836,.005,.003,0,sign*.024,.008)
 }
 // The pendant is a real child of the pouch, behind its opaque inner wall.
 const cradle=group(bag,0,-.053,0)
 cradle.name='Pendant in bag'
 cradle.scale.setScalar(.872)
 cradle.add(model)
 model.position.set(0,-model.userData.middle,0)
 box(card,neutral,.502,.696,.012,0,0,0,.005)
 const inks=art.map((canvas,i)=>{
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const ink=mat(0xffffff,{map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.15,specular:0x171512})
  const print=plane(card,ink,.498,.692,0,0,i?-.0069:.0069)
  if(i)print.rotation.y=PI
  return ink
 })
 if(sachet){
  box(packet,neutral,.17,.251,.034,0,0,0,.015)
  plane(packet,littlePacket,.162,.24,0,0,.018)
 }
 packet.visible=sachet
 function animate(open,flat){
  const eased=smooth(open),used=smooth(flat)
  for(const skin of skins){
   skin.morphTargetInfluences[0]=eased*(1-used)
   skin.morphTargetInfluences[1]=used
  }
  if(hem){
   hem.belt.scale.set(1+1.335*eased,1,1+1.94*eased)
   hem.belt.scale.z*=1-.82*used
   for(const l of hem.knots){
    const sign=Math.sign(l.position.x)
    l.position.x=sign*(.159+.242*eased)
    l.rotation.z=-sign*(.92*eased+.47*used)
    l.scale.setScalar(1-.29*eased)
   }
  }else{
   lip.position.x=-eased*.29;lip.position.y=.517+.139*eased;lip.position.z=.008+.046*eased
   lip.rotation.z=eased*-.53
   lip.scale.setScalar(1-smooth((open-.5)/.5));lip.visible=open<1
  }
 }
 function dispose(){
  if(model.parent===cradle)model.removeFromParent()
  for(const m of inks){m.map.dispose();m.dispose()}
  for(const o of [bag,card,packet])o.removeFromParent()
  // Card core, packet bevels and cord tubes are per-opening allocations.
  for(const g of [bag,card,packet])g.traverse(o=>{
   if(o.isMesh&&(o.geometry.type==='RoundedBoxGeometry'||o.geometry.isTubeGeometry||o.geometry.type==='TubeGeometry'))o.geometry.dispose()
  })
 }
 animate(0,0)
 return {bag,card,packet,cradle,model,animate,dispose}
}
