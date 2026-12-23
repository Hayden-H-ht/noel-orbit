// Dimensioned in metres. Run with node concert-models.mjs to rebuild both props.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import fs from 'node:fs'
import {gzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'

globalThis.FileReader??=class{
 readAsArrayBuffer(blob){blob.arrayBuffer().then(d=>{this.result=d;this.onloadend?.()})}
}
const {PI,sin,cos,max,min,sqrt}=Math,tau=2*PI
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
function mat(name,color,metalness=.1,roughness=.3,opacity=1){
 const m=new T.MeshStandardMaterial({color,metalness,roughness,transparent:opacity<1,opacity,side:opacity<1?T.DoubleSide:T.FrontSide})
 m.name=name;return m
}
const gold=mat('Champagne',0xf2b057,.76,.19),honey=mat('Honey',0xdb8630,.58,.27),rose=mat('RoseGold',0xe38072,.68,.29)
const velvet=mat('Damper',0x542446,.04,.94),dark=mat('Graphite',0x231e2c,.25,.49),black=mat('Ebony',0x181022,.14,.28)
const satin=mat('Satin',0x6a1781,.71,.23),chrome=mat('Platinum',0xe7dcec,.78,.24),meshSilver=mat('Wire',0xbab3ca,.72,.37)
const diamond=mat('Amethyst',0x9229e8,.46,.16),gasket=mat('Gasket',0x251433,.22,.28),core=mat('Foam',0x25122e,.16,.79)
const pearl=mat('Ivory',0xfff4e7,.12,.25),rim=mat('Rim',0x9c51ce,.68,.19)
const glass=mat('Glass',0xb88ffa,.32,.13,.48),ice=mat('Ice',0xe1dfff,.41,.14,.72)
const crystal=mat('Iris',0xffffff,.34,.19,.82)
crystal.vertexColors=true
const colors=[0xd396ed,0xffbbec,0x9152db,0xb0edfc,0xffc886,0xb272ff,0xd3c7fe,0x9873d9,0xfdcfef,0x7f39b1].map(x=>new T.Color(x))
const one=new T.Quaternion(),up=V(0,1,0),unit=V(1,1,1)
const orient=(ax,ay,az)=>new T.Quaternion().setFromEuler(new T.Euler(ax,ay,az))
function parent(o,name,x=0,y=0,z=0){
 const p=new T.Group();p.name=name;p.position.set(x,y,z);o.add(p);return p
}
function put(p,name,g,m,x=0,y=0,z=0){
 const o=new T.Mesh(g,m)
 o.name=name;p.add(o);o.position.set(x,y,z);return o
}
function batch(p,name,g,m,poses){
 const o=new T.InstancedMesh(g,m,poses.length)
 o.name=name
 for(const [i,[v,r,s]]of poses.entries())o.setMatrixAt(i,new T.Matrix4().compose(v,r||one,s||unit))
 p.add(o);return o
}
function rod(p,name,a,b,r,m,n=18){
 const h=b.distanceTo(a)
 return batch(p,name,new T.CylinderGeometry(r,r,h,n),m,[[a.clone().lerp(b,.5),new T.Quaternion().setFromUnitVectors(up,b.clone().sub(a).normalize())]])
}
function tube(curve,steps,r,n,closed=false){
 const c=new T.Curve();c.getPoint=t=>curve(t)
 c.arcLengthDivisions=max(2*steps,240)
 return new T.TubeGeometry(c,steps,r,n,closed)
}
const box=(x,y,z,r=.002,k=2)=>new RoundedBoxGeometry(x,y,z,k,r)
const lathe=(rows,n=96)=>new T.LatheGeometry(rows.map(([x,y])=>new T.Vector2(x,y)),n)
const turn=(n,map)=>Array.from({length:n},(_,i)=>map(i*tau/n,i))
function hoop(p,name,y,r,wire,mat,n=104,segments=12){
 const o=put(p,name,new T.TorusGeometry(r,wire,segments,n),mat,0,y)
 o.rotation.x=PI/2
 return o
}
function count(root){
 let n=0
 root.traverse(o=>{if(o.isMesh)n+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)})
 return n
}
function facets(points){
 const pos=[],col=[]
 for(const [i,tri]of points.entries())for(let k=0;k<3;k++){
  const c=colors[(i*7+k*3)%colors.length]
  pos.push(...tri[k].toArray());col.push(c.r,c.g,c.b)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 g.computeVertexNormals();return g
}
// A circumferential row has a finite width. Spending more samples around
// the outside rim than the inside keeps the arc spacing uniform.
function polish(root,part,name,R,r,height,metal){
 const remaining=(2500000-count(root))/2
 if(!Number.isInteger(remaining)||remaining<240)throw Error(name+' allowance '+remaining)
 const n=max(12,Math.round(Math.sqrt(remaining*R/r))),steps=Math.floor(remaining/n)
 if(steps<4)throw Error('Insufficient profile steps')
 const pos=[],norm=[],ids=[],bands=[]
 let total=0
 for(let j=0;j<steps;j++){
  const angle=tau*j/steps,k=n+Math.floor((j+1)*(remaining-n*steps)/steps)-Math.floor(j*(remaining-n*steps)/steps)
  bands.push([total,k])
  for(let i=0;i<k;i++){
   const a=i*tau/k,x=cos(a),z=sin(a)
   pos.push(x*(R+r*cos(angle)),r*sin(angle),z*(R+r*cos(angle)))
   norm.push(x*cos(angle),sin(angle),z*cos(angle))
  }
  total+=k
 }
 for(let j=0;j<steps;j++){
  const [a,s]=bands[j],[b,t]=bands[(j+1)%steps]
  let k=0,l=0
  while(k<s||l<t){
   const u=a+k%s,v=b+l%t
   if((k+1)*t<=(l+1)*s){ids.push(u,v,a+(k+1)%s);k++}
   else{ids.push(u,v,b+(l+1)%t);l++}
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(norm,3));g.setIndex(ids)
 put(part,name,g,metal,0,height,0)
}
function mic(){
 const root=new T.Group();root.name='Winged violet microphone'
 const grille=parent(root,'Woven capsule',0,.2445,0)
 put(grille,'Violet acoustic foam',new T.SphereGeometry(.02649,128,98),core)
 // Two families of braided stainless wires, alternately over and under.
 for(const direction of [-1,1]){
  const path=t=>{
   const phi=(.012+t*.734)*PI,theta=direction*(phi-.75)*.624
   const r=.02699+.000209*direction*cos(64*theta*2)*Math.min(1,8*sin(phi))
   return V(r*sin(phi)*cos(theta),r*cos(phi),r*sin(phi)*sin(theta))
  }
  const geo=tube(path,644,.000187,14)
  batch(grille,direction===1?'Over braid':'Under braid',geo,direction===1?chrome:meshSilver,
    turn(64,a=>[V(),orient(0,a,0)]))
 }
 put(grille,'Crown cap',new T.SphereGeometry(.00116,36,16),meshSilver,0,.02645).scale.y=.46
 put(grille,'Seam band',new T.CylinderGeometry(.02748,.02748,.00265,176),chrome)
 for(const s of [-1,1])hoop(grille,'Rolled rim',s*.00125,.02732,.00032,chrome,160,12)
 put(root,'Satin violet tapered barrel',lathe([[.0097,.007],[.01012,.009],[.01046,.016],[.01052,.024],[.01161,.097],[.01283,.16],[.01391,.185],[.01602,.204],[.01645,.209],[.01646,.214],[.01645,.222]],224),satin)
 put(root,'Black antenna cap',lathe([[.000001,.00015],[.0078,.00015],[.0086,.0006],[.0095,.002],[.01032,.012],[.01045,.015],[.01052,.019]],160),dark)
 for(const y of [.0024,.007,.009,.012,.0164,.0188])hoop(root,'Antenna seam',y,.00949+.00105*y/.019,.000235,gasket)
 put(root,'Threaded collar',lathe([[.01612,.205],[.01656,.206],[.01697,.208],[.01697,.211],[.01642,.212],[.0165,.214],[.0175,.215],[.01832,.224],[.01832,.226]],160),chrome)
 for(const y of [.207,.211,.214,.218,.22,.224]){
  const r=.01648+(y-.206)*.104
  hoop(root,'Thread',y,r,.00055,chrome,150)
  hoop(root,'Thread recess',y+.00079,r-.0001,.000175,gasket,148,8)
 }
 batch(root,'Knurled lock',new T.CylinderGeometry(.000175,.00019,.00229,8,1),meshSilver,
  turn(220,a=>[V(.01703*cos(a),.209,.01703*sin(a)),orient(0,-a,0)]))
 put(root,'Switch housing',box(.0096,.022,.0023,.0011,4),gasket,0,.171,-.01399)
 put(root,'Rear power key',box(.0072,.017,.002,.00081,3),dark,0,.1711,-.01445)
 const trim=parent(root,'Silver wings',0,.194,.0154)
 put(trim,'Centre keel',lathe([[.00002,-.071],[.00035,-.042],[.00098,-.015],[.00165,-.006],[.0001,.0002]],64,4),chrome,0,0,-.00063).rotation.x=.051
 for(const s of [-1,1]){
  for(let j=0;j<8;j++){
   const width=.0146+.00057*(8-j),h=.0108-.00035*j
   const centre=t=>V(s*(.002+width*t),.0027-.00119*j+h*(.125*t+.875*t*t),.00037-.0098*t*t)
   const body=tube(centre,56,.000904,12)
   const pos=body.attributes.position
   for(let i=0;i<=56;i++){
    const t=i/56,pt=centre(t),k=.084+.975*sqrt(max(0,1-(2*t-1)**2))
    for(let l=0;l<=12;l++){
     const idx=i*13+l,v=V().fromBufferAttribute(pos,idx).sub(pt)
     v.y*=1.21;v.multiplyScalar(k);v.add(pt);pos.setXYZ(idx,v.x,v.y,v.z)
    }
   }
   body.computeVertexNormals()
   put(trim,'Engraved feather '+j,body,chrome)
   put(trim,'Barb',tube(t=>centre(t*.91+.05).add(V(0,-.00021,.00078*sin((t*.91+.05)*PI))),38,.00013,7),meshSilver)
  }
 }
 const bezel=put(trim,'Marquise seat',new T.OctahedronGeometry(1,4),chrome,0,.0009,.00135)
 bezel.scale.set(.00541,.0115,.00219)
 const gem=put(trim,'Amethyst',new T.OctahedronGeometry(1,1),diamond,0,.001,.00265)
 gem.scale.set(.00458,.01071,.0022)
 for(const f of [gem,bezel]){f.geometry.computeVertexNormals();f.rotation.y=.25}

 for(const side of [-1,1]){
  const g=tube(t=>V(side*.00488*sin(t*PI),.001+.01115*(2*t-1),.0029),70,.000381,12)
  put(trim,'Bezel trim',g,chrome)
 }
 console.log('Vocal head, casing and emblem',count(root))
 polish(root,root,'Polished neck bead',.01719,.00094,.20561,chrome)
 return root
}

// The keyboard lies on +Z. Length includes the front rail. The long
// bass side is on the player's left looking across the strings.
function piano(){
 const root=new T.Group();root.name='Iridescent grand'
 const rimPath=new T.Path()
 rimPath.moveTo(-.729,-.29)
 rimPath.lineTo(-.729,-1.823)
 rimPath.bezierCurveTo(-.729,-2.059,-.572,-2.10,-.414,-2.10)
 rimPath.bezierCurveTo(-.11,-2.10,.046,-1.96,.116,-1.607)
 rimPath.bezierCurveTo(.211,-1.129,.414,-1.046,.562,-.918)
 rimPath.bezierCurveTo(.68,-.82,.729,-.72,.729,-.57)
 rimPath.lineTo(.729,-.29)
 const contour=rimPath.getSpacedPoints(84)
 const at=(i,y,f=1)=>V(contour[i].x*f,y,contour[i].y)
 function casing(y,r,m,name){put(root,name,new T.TubeGeometry(new T.CatmullRomCurve3(contour.map(({x,y:z})=>V(x,y,z))),320,r,14,false),m)}
 function board(level,scale,thickness,m,name){
  const shape=new T.Shape(contour.map(p=>new T.Vector2(p.x*scale,-p.y)))
  shape.closePath()
  const g=new T.ExtrudeGeometry(shape,{depth:thickness,bevelEnabled:true,bevelThickness:.003,bevelSize:.002,bevelSegments:2})
  g.rotateX(-PI/2)
  return put(root,name,g,m,0,level,0)
 }
 board(.625,1,.026,glass,'Bottom rim')
 board(.733,.959,.021,honey,'Cast plate')
 for(const [y,r,m] of [[.621,.012,rim],[.649,.008,gold],[.898,.011,rim],[.924,.008,gold]])casing(y,r,m,'Shaped brass binding')
 const facetsBody=[]
 for(let i=0;i<84;i+=2){
  const a=at(i,.652),b=at(i+2,.652),c=at(i,.896),d=at(i+2,.896)
  const e=at(i+1,.765,1.012)
  e.z+=.013*sin(i*.116)
  facetsBody.push([a,b,e],[b,d,e],[d,c,e],[c,a,e])
 }
 put(root,'Faceted case',facets(facetsBody),crystal)
 const lid=parent(root,'Lid hinge',-.727,.924,0)
 lid.rotation.z=.451
 const upLid=board(.0,1,.024,glass,'Iridescent lid')
 lid.add(upLid);upLid.position.x=.727
 for(const m of [gold,ice]){
  const path=contour.map(({x,y})=>V(x+.727,m===gold?.025:0,y))
  put(lid,'Lid edge',new T.TubeGeometry(new T.CatmullRomCurve3(path),204,m===gold?.004:.01,12),m)
 }
 const points=[]
 for(let i=0;i<84;i+=3){
  const a=at(i,.025),b=at(i+3,.025)
  points.push([a,b,V((a.x+b.x)*.336,.0254,(a.z+b.z)*.389-.229)])
 }
 put(lid,'Bevels in the lid',facets(points),crystal,.727,0)
 rod(lid,'Front edge',V(0,.03,-.29),V(1.46,.03,-.29),.0113,gold,20)
 for(let i=0;i<4;i++){
  const o=put(root,'Lid hinge '+i,new T.CylinderGeometry(.013,.013,.104,24),gold,-.728,.934,-.488-i*.406)
  o.rotation.x=PI*.5
 }
 rod(root,'Lid stay',V(.61,.802,-.595),V(.386,1.47,-.595),.0122,gold,24)
 rod(root,'Stay lining',V(.61,.802,-.595),V(.493,1.187,-.595),.016,rim,28)
 put(root,'Fallboard',box(1.384,.075,.088,.012,3),rim,0,.813,-.319)
 put(root,'Nameboard',box(1.35,.022,.003,.001),gold,0,.808,-.274)
 put(root,'Key bed',box(1.46,.072,.309,.014,4),glass,0,.661,-.155)
 put(root,'Key slip',box(1.458,.015,.034,.004),gold,0,.696,-.0175)
 for(const j of [-1,1]){
  put(root,'Case arm',box(.081,.141,.351,.013,4),ice,j*.689,.698,-.181)
  put(root,'Sculpted cheek',box(.073,.074,.196,.018,5),rim,j*.687,.794,-.245).rotation.x=.25
  put(root,'Gold seam',box(.081,.009,.322,.003,3),gold,j*.689,.762,-.162)
 }
 const pitch=1.282/52
 const iv=box(pitch-.00083,.042,.258,.003,5)
 const eb=box(pitch*.576,.051,.161,.0035,4)
 const whites=[],sharps=[]
 let no=0
 for(let i=0;i<52;i++){
  const x=(i-25.5)*pitch
  whites.push([V(x,.725,-.152)])
  no++
  if(i<51&&[0,2,3,5,6].includes(i%7)){
   sharps.push([V(x+.5*pitch,.749,-.2)])
   no++
  }
 }
 if(no!==88)throw Error('The keyboard must have 88 notes.')
 batch(root,'Naturals',iv,pearl,whites)
 batch(root,'Accidentals',eb,black,sharps)
 put(root,'Velvet rail',box(1.31,.014,.013,.003,2),velvet,0,.745,-.266)
 const rack=parent(root,'Music rack',0,.928,-.409)
 rack.rotation.x=-.304
 put(rack,'Crystal desk',box(.798,.193,.025,.011,4),glass,0,.097,0)
 const shards=[]
 for(let j=0;j<10;j++){
  const x=-.396+.0792*j
  shards.push([V(x,.006,.0135),V(x+.0792,.006,.0135),V(x+.0396,.188,.014)])
 }
 put(rack,'Music desk prisms',facets(shards),crystal)
 put(rack,'Desk rail',box(.833,.014,.074,.006),gold,0,.003,.018)
 put(root,'Action cover',box(1.41,.075,.193,.018,4),ice,0,.901,-.373)
 for(const j of [-1,1])rod(root,'Stanchion',V(.336*j,.779,-.4),V(.336*j,.94,-.42),.008,gold)
 const bridge=[],bass=[],pins=[],ends=[],treble=[],dampers=[]
 for(let j=0;j<88;j++){
  const x=(j-43.5)*.01418,len=1.416-1.12*(j/87)**1.33,z=-.48-len
  const xx=x*.71-.145+sin(j*.057)*.049
  const dir=V(xx-x,0,z+.48),length=dir.length()
  const turn=new T.Quaternion().setFromUnitVectors(up,dir.normalize())
  const ctr=V((xx+x)*.5,.804+.00035*j,(z-.48)*.5)
  const multiplicity=j<12?1:j<24?2:3
  for(let k=0;k<multiplicity;k++){
   const offset=(k-(multiplicity-1)*.5)*.0041
   const place=ctr.clone();place.x+=offset
   const fingers=[place,turn,V(1,length,1)]
   if(j<24)bass.push(fingers)
   else treble.push(fingers)
   pins.push([V(x+offset,place.y,-.475+k*.029)])
   ends.push([V(xx+offset,place.y,z+.002)])
  }
  bridge.push(V(xx,ctr.y-.009,z+.02))
  if(j<68)dampers.push([V(x,.838+.00035*j,-.604)])
 }
 batch(root,'Tuning pins',new T.CylinderGeometry(.0026,.003,.035,14,2),chrome,pins)
 batch(root,'Hitch pins',new T.CylinderGeometry(.0024,.003,.021,11,1),gold,ends)
 batch(root,'Felt dampers',box(.013,.023,.093,.004,2),velvet,dampers)
 batch(root,'Steel strings',new T.CylinderGeometry(.00069,.00069,1,12),chrome,treble)
 batch(root,'Wire cores',new T.CylinderGeometry(.00102,.00102,1,14),gold,bass)
 // Wind each of the 36 bass strings with its own copper spiral.
 const wrap=tube(t=>V(.00102*cos(tau*223*t),t-.5,.00102*sin(tau*223*t)),3345,.00038,9)
 batch(root,'Spun copper bass',wrap,rose,bass)
 const jacks=[],hammers=[]
 for(let i=0;i<88;i++){
  const x=(i-43.5)*.01418,theta=.31+.05*sin(i*2)
  jacks.push([V(x,.763,-.407),orient(theta,0,0)])
  hammers.push([V(x,.794,-.439),orient(-theta,0,0)])
 }
 batch(root,'Action shanks',new T.CylinderGeometry(.0028,.0032,.1,12,3),honey,jacks)
 batch(root,'Hammer felt',new T.SphereGeometry(1,16,12).scale(.0058,.0142,.0076),pearl,hammers)
 put(root,'Bridge',new T.TubeGeometry(new T.CatmullRomCurve3(bridge),155,.013,14),honey)
 const bracing=[[-.672,-.46,-.631,-1.936],[-.361,-.46,-.546,-1.927],[.16,-.46,-.27,-1.854],[.642,-.48,.249,-1.035]]
 for(const [x,z,x2,z2] of bracing)rod(root,'Plate strut',V(x,.858,z),V(x2,.853,z2),.022,gold,24)
 for(let i=0;i<4;i++){
  const x=-.53+.133*i,z=-1.87+i*.193
  put(root,'Plate port',new T.CylinderGeometry(.051,.049,.013,52),velvet,x,.757,z)
  const port=hoop(root,'Port lip',.768,.052,.006,gold,64)
  port.position.x=x;port.position.z=z
 }
 for(const [x,z] of [[-.639,-.194],[.639,-.194],[-.384,-1.832]]){
  const leg=parent(root,'Prismatic leg',x,0,z)
  const path=[[.019,.071],[.034,.093],[.036,.157],[.052,.475],[.065,.541],[.081,.568],[.08,.61],[.058,.656]]
  const g=lathe(path,10).toNonIndexed()
  g.computeVertexNormals()
  put(leg,'Column',g,glass)
  put(leg,'Inner crystal',new T.CylinderGeometry(.034,.012,.483,9),rim,0,.342)
  for(const [y,r]of [[.082,.031],[.123,.037],[.571,.083],[.612,.079]])hoop(leg,'Leg band',y,r,.006,gold,66)
  put(leg,'Caster fork',new T.CylinderGeometry(.028,.024,.047,24),gold,0,.062)
  put(leg,'Caster',new T.CylinderGeometry(.03,.03,.026,48),gold,0,.033).rotation.z=PI/2
  put(leg,'Wheel',new T.CylinderGeometry(.023,.023,.028,48),dark,0,.033).rotation.z=PI/2
 }
 for(const side of [-1,1]){
  rod(root,'Lyre',V(.073*side,.108,-.183),V(.081*side,.639,-.264),.0175,ice,18)
  rod(root,'Lyre brace',V(.073*side,.116,-.192),V(.069*side,.641,-.601),.0065,chrome)
 }
 put(root,'Pedal box',box(.231,.066,.109,.017),ice,0,.09,-.177)
 for(let i=-1;i<=1;i++){
  const pedal=put(root,'Pedal '+(i+1),box(.033,.021,.161,.009,4),gold,.051*i,.067,-.089)
  pedal.rotation.x=.086
  rod(root,'Pedal rod',V(.045*i,.111,-.185),V(.045*i,.624,-.244),.004,chrome,14)
 }
 console.log('Grand before pedal bezel',count(root))
 polish(root,root,'Compass bezel',.061,.006,.783,gold)
 const port=root.getObjectByName('Compass bezel')
 port.position.x=-.225;port.position.z=-1.212
 return root
}
function mergeStatic(o){
 o.updateMatrixWorld(true)
 const matsets=new Map(),skip=new Set()
 const inv=o.matrixWorld.clone().invert()
 o.traverse(c=>{
  if(!c.isMesh||c.isInstancedMesh||c.name.startsWith('Pedal '))return
  if(!matsets.has(c.material))matsets.set(c.material,[])
  const e=c.geometry.clone()
  e.deleteAttribute('uv')
  e.applyMatrix4(inv.clone().multiply(c.matrixWorld))
  if(!e.index)e.setIndex(Array.from({length:e.attributes.position.count},(_,k)=>k))
  matsets.get(c.material).push(e);skip.add(c)
 })
 for(const m of skip)m.removeFromParent()
 for(const [material,list]of matsets)put(o,material.name,mergeGeometries(list,false),material)
}
async function save(o,name){
 if(count(o)!==2500000)throw Error('Triangle count off')
 mergeStatic(o)
 if(count(o)!==2500000)throw Error('Geometry lost')
 const exporter=new GLTFExporter()
 const bytes=await exporter.parseAsync(o,{binary:true,onlyVisible:true,trs:true})
 const buf=Buffer.from(bytes)
 fs.writeFileSync('stage/'+name+'.glb',buf)
 fs.writeFileSync('stage/'+name+'.glb.gz',gzipSync(buf,{level:9}))
 const digest=createHash('sha256').update(buf).digest('hex')
 console.log('export',name,count(o),buf.length,digest.slice(0,12))
 let baseTriangles=0
 o.traverseVisible(m=>{
  if(m.isMesh)baseTriangles+=(m.geometry.index?.count??m.geometry.attributes.position.count)/3
 })
 return {name,sha256:digest,triangles:count(o),baseTriangles,length:buf.length}
}
const results=[]
for(const [name,make]of [['amethyst-mic',mic],['amethyst-piano',piano]]){
 if(process.argv[2]&&!name.endsWith(process.argv[2]))continue
 results.push(await save(make(),name))
}
if(results.length===2)fs.writeFileSync('stage/props.json',JSON.stringify(results,null,2)+'\n')
