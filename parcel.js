import {T,PI,tau,sin,cos,clamp,smooth,v,group,mesh,mat,shiny,texture,box,cyl,ball,tube,ring,combine,glow} from './world.js'

// Gold-stamped wrapping paper, inked once and shared between all the parcels.
const families=[
 ['#a31026','#570b1d','#ffcd76',0xffc35b,0x730d25],
 ['#0b596b','#083047','#fdeccb',0xffecc0,0x0b4451],
 ['#cc7b34','#934324','#ffeea7',0xae1c30,0x872328],
 ['#175542','#092e32','#f6cc77',0xe64839,0x833229],
 ['#ffdfa9','#eab573','#a42638',0xb51a32,0x74152c],
 ['#f29aa2','#8e3c59','#ffe8ef',0xffc1d2,0x6c2546],
 ['#71b8c5','#24566b','#e9fbff',0xb7ecff,0x16425a],
 ['#efc46f','#9a5628','#fff1b6',0xffd86b,0x6d321e],
 ['#9d87d3','#4b356f','#f0e6ff',0xd8b8ff,0x372454],
 ['#d886b6','#703a65','#ffe4f4',0xffb8dd,0x54264d],
 ['#6ab28d','#275b4b','#e2ffe9',0xb5f1c2,0x1d4639],
 ['#ef916d','#843f34','#ffe4d6',0xffb08d,0x5a251f]
]
const packages=[]
function starPath(c,x,y,r,n=4,inner=.3,a=-PI/2){
 c.beginPath()
 for(let j=0;j<n*2;j++){
  const k=j%2?r*inner:r,t=a+j*PI/n
  c.lineTo(x+k*cos(t),y+k*sin(t))
 }
 c.closePath()
}
function print(k){
 if(packages[k])return packages[k]
 const [ink,base,foil,lace,wax]=families[k]
 const paper=texture(1024,1024,c=>{
  c.scale(2,2)
  const g=c.createLinearGradient(0,0,400,530)
  g.addColorStop(0,ink);g.addColorStop(.4,ink);g.addColorStop(1,base)
  c.fillStyle=g;c.fillRect(0,0,512,512)
  for(let j=0;j<2;j++){
   c.save();c.translate(256,256);c.rotate(PI*j/2);c.translate(-256,-256)
   for(let x=0;x<512;x+=128){
    if(k===2||k===3)for(const [dx,w,col] of [[10,28,'#1a0b1d32'],[43,6,'#170b1348'],[8,3,'#f8dd7b88'],[71,9,'#ffc07336'],[40,1.4,'#ffefa494']]){
     c.fillStyle=col;c.fillRect(x+dx,0,w,512)
    }
    else{c.fillStyle='#fffeec08';c.fillRect(x,0,64,512)}
   }
   for(const [x,w] of [[11,2],[18,1.6],[494,1.6],[499,2]]){
    c.fillStyle=foil+'99';c.fillRect(x,0,w,512)
   }
   c.restore()
  }
  c.lineCap='round'
  for(let j=0;j<6;j++)for(let i=0;i<6;i++){
   c.save();c.translate((i+.5)*512/6,(j+.5)*512/6)
   c.fillStyle=foil+'b8';c.strokeStyle=foil+'94';c.lineWidth=1.8
   if((j+i)%2){
    starPath(c,0,0,8.7,4,.31);c.fill()
    for(let a=0;a<4;a++){c.rotate(PI/2);c.fillRect(11,-1.15,2.3,2.3)}
   }else if(k===1||k===4){
    for(let a=0;a<6;a++){
     c.rotate(PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(20,0);c.moveTo(12,0);c.lineTo(16,-5);c.moveTo(12,0);c.lineTo(16,5);c.stroke()
    }
   }else if(k===0){
    starPath(c,0,0,18,5,.49);c.stroke()
    c.beginPath();c.ellipse(0,0,24,8,-.44,0,tau);c.stroke();starPath(c,0,0,8,5,.45);c.fill()
   }else{
    c.rotate(PI/4)
    c.strokeRect(-7,-7,14,14)
   }
   c.restore()
  }
  let seed=277
  for(let n=0;n<16000;n++){
   seed=(1664525*seed+1013904223)>>>0
   c.fillStyle=seed%2?'#ffffff0e':'#0000100d'
   c.fillRect((seed>>>7)%512,seed>>>23,1.8,.8)
  }
 })
 const ribbon=shiny(lace);ribbon.reflectivity=.19;ribbon.side=T.DoubleSide
 const border=shiny(k===1?0xffce82:0xffdf8e);border.reflectivity=.35;border.side=T.DoubleSide
 const inside=mat(k===4?0xfff1c9:0xf6cea1,{specular:0x654130,shininess:25})
 const sides=mat(0xffffff,{map:paper,specular:0x2a1a11,shininess:26})
 const crest=mat(wax,{specular:0x915348,shininess:43})
 return packages[k]={ribbon,border,inside,sides,crest}
}
// Real folded ribbon with rolled selvedges. Samples are along the centre rail and across the fabric.
function strip(p,cloth,cord,points,w,phase,s){
 const spline=new T.CatmullRomCurve3(points.map(q=>v(...q).multiplyScalar(s)))
 const g=new T.PlaneGeometry(1,1,30,5),a=g.attributes.position
 function sample(u,t){
  let q=spline.getPoint(u),f=spline.getTangent(u)
  const axis=v(.36*sin(u*PI*1.7+phase),.18*sin(u*PI+phase),1)
  axis.addScaledVector(f,-axis.dot(f)).normalize()
  q.addScaledVector(axis,t*w*s*(.74+.26*sin(u*PI)))
  q.addScaledVector(f.cross(axis),(.13-t*t)*w*.29*s)
  return q
 }
 for(let j=0;j<a.count;j++){
  const q=sample(a.getX(j)+.5,a.getY(j))
  a.setXYZ(j,q.x,q.y,q.z)
 }
 g.computeVertexNormals()
 mesh(p,g,cloth)
 for(const t of [-.47,.47])tube(p,cord,Array.from({length:21},(_,j)=>sample(j/20,t)),.0027*s,false,28)
}
function velvetBow(base,m,s){
 const {ribbon,border,crest}=m
 const bow=group(base,0,.021*s,0)
 for(const sign of [-1,1]){
  const h=sign>0?.021:0
  strip(bow,ribbon,border,[[0,.042,0],[sign*.177,.215+h,-.021],[sign*.323,.187,.007],[sign*.295,.087,.05],[sign*.144,.054,.029],[0,.062,.001]],.157,sign*.69,s)
  strip(bow,ribbon,border,[[0,.061,.003],[sign*.098,.126,.062],[sign*.187,.152,.115],[sign*.177,.084,.131],[sign*.043,.047,.055]],.102,sign,s)
  strip(bow,ribbon,border,[[0,.055,0],[sign*.092,.081,-.033],[sign*.224,.042,-.102],[sign*.36,.034,-.141],[sign*.418,.048,-.096]],.12,sign*.3,s)
 }
 box(bow,ribbon,.139*s,.114*s,.175*s,0,.078*s,.018*s,.041*s)
 for(const sign of [-1,1])box(bow,border,.009*s,.112*s,.174*s,sign*.046*s,.079*s,.019*s,.004*s)
 const knot=ball(bow,crest,.041*s,0,.08*s,.103*s)
 knot.scale.z*=.49
 ring(bow,border,.039*s,.005*s,0,.079*s,.111*s)
 combine(bow,true)
 return bow
}
function waxSeal(g,m,s){
 const {border,crest}=m
 const token=group(g,0,.484*s,.535*s);token.rotation.z=-.135
 const r=.111*s
 const stamp=cyl(token,crest,r,r,.026*s,0,0,0,40)
 stamp.rotation.x=PI/2
 ring(token,border,.093*s,.0054*s,0,0,.014*s)
 ring(token,crest,.109*s,.0075*s,0,0,.006*s)
 const shape=new T.Shape()
 for(let i=0;i<10;i++){
  let a=PI/2+i*PI/5,t=(i%2?.038:.078)*s
  if(!i)shape.moveTo(t*cos(a),t*sin(a))
  else shape.lineTo(t*cos(a),t*sin(a))
 }
 shape.closePath()
 const q=new T.ExtrudeGeometry(shape,{depth:s*.006,bevelSize:.003*s,bevelThickness:.004*s,bevelSegments:2})
 mesh(token,q,border,0,0,.014*s)
}
// Open cavity with four individually hinged walls. The bounds at rest match the cabin colliders.
export function dressParcel(o,s,k,label='',sealed=false){
 const m=print(k),{sides,ribbon,inside,border}=m
 const body=group(o),lid=group(o,0,s*.83,0),walls=[]
 const floor=group(body)
 box(floor,sides,s,.079*s,s,0,.041*s,0,.022*s)
 box(floor,inside,.937*s,.039*s,.937*s,0,.087*s,0,.015*s)
 for(let j=0;j<4;j++){
  let hinge=group(body)
  hinge.rotation.y=j*PI/2
  const p=group(hinge,0,.061*s,.479*s)
  walls.push(p)
  box(p,sides,.998*s,.73*s,.046*s,0,.351*s,0,.009*s)
  box(p,inside,.925*s,.658*s,.009*s,0,.378*s,-.024*s)
  box(p,border,.982*s,.014*s,.05*s,0,.718*s,0)
  box(p,ribbon,.151*s,.731*s,.009*s,0,.35*s,.026*s)
  for(const sign of [-1,1]){
   box(p,border,.0057*s,.709*s,.0042*s,sign*.062*s,.36*s,.031*s)
   if(j<2)box(floor,border,.0066*s,.008*s,.96*s,sign*.062*s,.108*s,0).rotation.y=PI*j/2
  }
  if(!(j%2))waxSeal(group(p,0,-.061*s,-.479*s),m,s)
  if(!sealed)combine(p,true)
  let top=group(lid);top.rotation.y=PI/2*j
  box(top,sides,1.048*s,.16*s,.052*s,0,-.076*s,.496*s,.009*s)
  box(top,ribbon,.155*s,.172*s,.012*s,0,-.074*s,.526*s)
  box(top,border,1.044*s,.009*s,.01*s,0,-.139*s,.524*s)
  for(const sign of [-1,1])box(top,border,.006*s,.161*s,.006*s,sign*.065*s,-.071*s,.533*s)
  if(j<2){
   box(top,ribbon,.156*s,.009*s,s*1.047,0,(.014+j*.003)*s,0)
   for(const sign of [-1,1])box(top,border,.0057*s,.007*s,1.047*s,sign*.064*s,.021*s,0)
  }
 }
 box(lid,sides,1.049*s,.046*s,1.049*s,0,-.014*s,0,.016*s)
 box(lid,inside,.96*s,.008*s,.96*s,0,-.038*s,0)
 if(label){
  const badge=texture(384,128,c=>{c.fillStyle='#fff8e9';c.fillRect(0,0,384,128);c.fillStyle='#332632';c.font='bold 28px Microsoft YaHei';c.textAlign='center';c.fillText(label,192,53);c.font='16px Arial';c.fillText('POP MART · COLLECTIBLE',192,91)})
  const card=mesh(lid,new T.PlaneGeometry(.62*s,.21*s),mat(0xffffff,{map:badge,side:T.DoubleSide}),0,.025*s,0);card.rotation.x=-PI/2
 }
 if(!sealed){combine(floor,true);combine(lid,true)}
 const bow=velvetBow(lid,m,s)
 const inner=glow(body,0xffda78,s*1.52,0,s*.688,0,.71)
 inner.material=inner.material.clone();inner.visible=false
 return {body,lid,walls,bow,inner}
}
// One scaled copy of the exact closed geometry per cabin present. Keep the
// original hinged assembly for every animation, including album replays.
let pattern=null,hinges
function prepareParcel(){
 const form=new T.Group(),parts=dressParcel(form,1,0)
 const order=[],inks=new Map(Object.entries(print(0)).map(([key,m])=>[m,key]))
 form.traverse(o=>order.push(o))
 hinges={form,inks,body:order.indexOf(parts.body),lid:order.indexOf(parts.lid),
  walls:parts.walls.map(w=>order.indexOf(w)),bow:order.indexOf(parts.bow),inner:order.indexOf(parts.inner)}
 // Bake the closed display copy from exactly the same folds. Keep an
 // articulated pattern so a cold pickup never rebuilds the knot or seals.
 const closed=form.clone(),list=[]
 closed.traverse(o=>list.push(o))
 list[hinges.inner].removeFromParent()
 combine(closed,true)
 pattern=closed.children.map(part=>({geometry:part.geometry,key:inks.get(part.material)}))
}
export function hingedGift(k){
 if(!hinges)prepareParcel()
 const carton=hinges.form.clone(),palette=print(k),parts=[]
 carton.traverse(o=>{
  if(o.isMesh)o.material=palette[hinges.inks.get(o.material)]
  parts.push(o)
 })
 const inner=parts[hinges.inner]
 inner.material=inner.material.clone()
 return {carton,inner,body:parts[hinges.body],lid:parts[hinges.lid],bow:parts[hinges.bow],
  walls:hinges.walls.map(i=>parts[i])}
}
export function wrappedGift(o,s,k){
 if(!pattern)prepareParcel()
 const wrap=group(o)
 wrap.scale.setScalar(s)
 const ink=print(k)
 for(const {geometry,key} of pattern)mesh(wrap,geometry,ink[key])
 return {closed:wrap,ink:k}
}
export function resetParcel({body,lid,bow,walls,inner,s,closed}){
 if(closed){
  closed.visible=true
  if(body)body.visible=lid.visible=false
  return
 }
 body.scale.setScalar(1);body.rotation.set(0,0,0)
 bow.scale.setScalar(1);bow.rotation.set(0,0,0);bow.position.set(0,s*.021,0)
 for(const p of walls)p.rotation.x=0
 lid.position.set(0,.83*s,0);lid.rotation.set(0,0,0);lid.scale.setScalar(1)
 inner.visible=false;inner.material.opacity=0
}
export const releaseAt=.395
export const foldEnd=1.12
export function parcelMotion(p,t){
 if(p.closed?.visible){
  p.closed.visible=false
  if(!p.body)Object.assign(p,dressParcel(p.o,p.s,p.ink))
  p.body.visible=p.lid.visible=true
  resetParcel({...p,closed:null})
 }
 const {body,lid,bow,walls,inner,s}=p
 const lift=smooth((t-.175)/.43),shake=sin(t*51)*sin(PI*clamp(t/.31))
 const hop=sin(PI*lift),open=smooth((t-.315)/.496),ease=smooth((t-.705)/.406)
 const scale=Math.max(.00001,1-ease),vibrate=.026*shake,wind=smooth((t-.106)/.438)
 const squash=.068*sin(PI*clamp(t/.27))
 lid.position.set(s*(.026*shake+.481*lift),s*(.83-.7*squash+.84*lift+.28*hop),-s*.81*lift)
 lid.rotation.set(-1.21*lift,.64*lift,vibrate*1.83-.77*lift)
 lid.scale.setScalar(Math.max(.0001,1-smooth((t-.435)/.332)))
 bow.rotation.y=-.63*wind;bow.rotation.z=.16*hop
 bow.scale.set(1+wind*.3,1+.44*hop,1+.35*hop)
 bow.position.y=s*(.021+.28*wind)
 body.rotation.z=vibrate
 body.scale.set((1+squash*.4)*scale,(1-squash)*scale,(1+squash*.4)*scale)
 for(let j=0;j<walls.length;j++){
  const u=smooth((t-.317-.039*(j%2))/.442)
  walls[j].rotation.x=1.425*u+.062*sin(u*PI*1.56)*u
 }
 inner.visible=t>.125&&t<.94
 inner.material.opacity=.86*smooth((t-.125)/.235)*(1-smooth((t-.415)/.525))
 inner.scale.setScalar(s*(1.22+open*.68))
 return (1-open*.42)*scale
}

