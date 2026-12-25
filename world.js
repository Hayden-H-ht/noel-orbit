import {imageBytes} from './delivery-route.js'
import {planet,skyLayout} from './sky-layout.js'
import {dice} from './textiles.js'
import {galaxy} from './galaxy.js'
import {skylight} from './skylight.js'
import * as T from 'three'
import {roundPanel} from './round-panel.js'
import {firstHemisphere} from './sky-stream.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import earthURL from './earth4k.jpg'
import lightsURL from './earth_lights_2048.png'
import cloudURL from './clouds4k.jpg'
import moonURL from './moon2k.jpg'
export {T}
export const {sin,cos,PI,pow,sqrt,abs,max,min}=Math, tau=PI*2, clamp=(x,a=0,b=1)=>min(b,max(a,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
export const rand=dice(122524),pick=a=>a[Math.floor(rand()*a.length)]
export const v=(...p)=>new T.Vector3(...p),scene=new T.Scene(),camera=new T.PerspectiveCamera(62,1,.025,850)
camera.rotation.order='YXZ'
export function add(parent,o,x=0,y=0,z=0){parent.add(o);o.position.set(x,y,z);return o}
export const group=(p,...xyz)=>add(p,new T.Group(),...xyz)
export const mat=(color,opts={})=>new T.MeshPhongMaterial({color,specular:0x332622,shininess:32,...opts})
export const lit=(color,opts={})=>new T.MeshBasicMaterial({color,...opts})
export const mesh=(p,g,m,...xyz)=>add(p,new T.Mesh(g,m),...xyz)
// All these primitives are immutable while the cabin is assembled. Reuse
// their source buffers until combine() has baked the instance transforms.
let shapes=new Map()
export function shared(key,create){
 if(!shapes)return create()
 if(!shapes.has(key))shapes.set(key,create())
 return shapes.get(key)
}
export function releaseForms(){shapes=null}
const cube=new T.BoxGeometry(),unit=new T.SphereGeometry(1,20,14),planeG=new T.PlaneGeometry()
export function box(p,m,w,h,d,x,y,z,r=0){
 const o=mesh(p,r?shared([w,h,d,r].join(),()=>roundPanel(w,h,d,r)):cube,m,x,y,z)
 if(!r)o.scale.set(w,h,d)
 return o
}
export function ball(p,m,r,...xyz){let o=mesh(p,unit,m,...xyz);o.scale.setScalar(r);return o}
export function cyl(p,m,rt,rb,h,x,y,z,n=36){return mesh(p,shared("c"+[rt,rb,h,n].join(),()=>new T.CylinderGeometry(rt,rb,h,n)),m,x,y,z)}
export function ring(p,m,r,d,...xyz){return mesh(p,shared("r"+r+","+d,()=>new T.TorusGeometry(r,d,8,48)),m,...xyz)}
export function plane(p,m,w,h,...xyz){let o=mesh(p,planeG,m,...xyz);o.scale.set(w,h,1);return o}
export function tube(p,m,points,r=.01,closed=false,n=points.length*3){
 const curve=new T.CatmullRomCurve3(points,closed)
 return mesh(p,new T.TubeGeometry(curve,n,r,6,closed),m)
}
// Build shared geometry directly into the final buffers. BufferGeometry.clone()
// on a SphereGeometry or TubeGeometry otherwise calls its constructor again
// before overwriting the result. Preserve every source index and attribute.
// Static props are affine. Copy into the final typed array in one pass,
// without running three Vector3 methods per vertex. A negative scale
// and non-uniform normals still use the full inverse-transpose matrix.
function bakePoints(src,dest,start,m){
 const [a,b,c,,d,e,f,,g,h,i,,x,y,z,t]=m.elements,w=1/t
 for(let j=0,k=start;j<src.length;j+=3){
  const u=src[j],v=src[j+1],r=src[j+2]
  dest[k++]=(a*u+d*v+g*r+x)*w
  dest[k++]=(b*u+e*v+h*r+y)*w
  dest[k++]=(c*u+f*v+i*r+z)*w
 }
}
function bakeNormals(src,dest,start,m){
 const [a,b,c,d,e,f,g,h,i]=m.elements
 for(let j=0,k=start;j<src.length;j+=3){
  const u=src[j],v=src[j+1],r=src[j+2]
  const x=a*u+d*v+g*r,y=b*u+e*v+h*r,z=c*u+f*v+i*r
  const w=1/(Math.sqrt(x*x+y*y+z*z)||1)
  dest[k++]=x*w;dest[k++]=y*w;dest[k++]=z*w
 }
}
export function batchIndexed(parts,inv){
 const first=parts[0].geometry,attrs=Object.keys(first.attributes)
 if(!attrs.includes('position')||attrs.some(key=>!['position','normal','uv','color'].includes(key)))return
 let size=0,total=0
 for(const o of parts){
  const g=o.geometry,a=g.attributes
  if(Object.keys(a).length!==attrs.length||g.morphAttributes.position||g.isInstancedBufferGeometry||
   attrs.some(k=>!a[k]?.isBufferAttribute||a[k].normalized||a[k].itemSize!==first.attributes[k].itemSize||
     a[k].array.constructor!==Float32Array||a[k].count!==a.position.count))return
  size+=a.position.count
  total+=g.index?.count??a.position.count
 }
 const geometry=new T.BufferGeometry(),matrix=new T.Matrix4(),norm=new T.Matrix3()
 const index=size>=65535?new Uint32Array(total):new Uint16Array(total)
 for(const k of attrs){
  const n=first.attributes[k].itemSize
  geometry.setAttribute(k,new T.BufferAttribute(new Float32Array(size*n),n))
 }
 let offset=0,cursor=0
 for(const o of parts){
  const g=o.geometry,n=g.attributes.position.count
  matrix.multiplyMatrices(inv,o.matrixWorld)
  norm.getNormalMatrix(matrix)
  for(const k of attrs){
   const src=g.attributes[k],array=geometry.attributes[k].array
   if(k==='position'){
    bakePoints(src.array,array,3*offset,matrix)
   }else if(k==='normal'){
    bakeNormals(src.array,array,3*offset,norm)
   }else array.set(src.array,offset*src.itemSize)
  }
  if(g.index){
   const a=g.index.array
   for(let i=0;i<a.length;i++)index[cursor++]=offset+a[i]
  }else for(let i=0;i<n;i++)index[cursor++]=offset+i
  offset+=n
 }
 geometry.setIndex(new T.BufferAttribute(index,1))
 return geometry
}
export function combine(p,indexed=false){
 p.updateWorldMatrix(true,true)
 const inv=p.matrixWorld.clone().invert(),sets=new Map()
 p.traverse(o=>{if(!o.isMesh||o.material.transparent||o.userData.keep)return
 for(let a=o.parent;a&&a!==p;a=a.parent)if(a.userData.keep)return
 let b=sets.get(o.material)||[];b.push(o);sets.set(o.material,b)})
 for(let [m,b] of sets){
 if(b.length<2)continue
 // Cabin panels, spheres and profiles already share their vertices. Preserve their
 // indices when batching rather than expanding every triangle into three full records.
 const combined=indexed&&batchIndexed(b,inv)
 const parts=combined?null:b.map(o=>{
  const src=o.geometry
  const g=!indexed&&src.index?src.toNonIndexed():new T.BufferGeometry().copy(src)
  if(indexed&&!g.index){
   const n=g.attributes.position.count,idx=n>65535?new Uint32Array(n):new Uint16Array(n)
   for(let j=0;j<n;j++)idx[j]=j
   g.setIndex(new T.BufferAttribute(idx,1))
  }
  g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld))
  return g
 })
 for(const o of b){
  // Merging used to leave thousands of empty transforms in the render
  // graph. Only unlink groups emptied by this exact bake. Keep every
  // dynamic, named, interactive and explicitly retained node intact.
  let parent=o.parent
  o.removeFromParent()
  while(parent&&parent!==p&&parent.isGroup&&!parent.children.length&&!parent.name&&!Object.keys(parent.userData).length){
   const next=parent.parent
   parent.removeFromParent();parent=next
  }
 }
 mesh(p,combined||mergeGeometries(parts),m)
 }
}
export function texture(w,h,draw){
 let a=typeof document==='undefined'?new OffscreenCanvas(w,h):document.createElement('canvas')
 a.width=w;a.height=h;draw(a.getContext('2d'),w,h)
 let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=12;return t
}
const radial=(stops)=>texture(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);stops.forEach(([t,a])=>g.addColorStop(t,'rgba(255,255,255,'+a+')'));c.fillStyle=g;c.fillRect(0,0,128,128)})
const halo=radial([[0,1],[.08,.8],[.19,.38],[.4,.12],[.7,.032],[1,0]])
const soft=radial([[0,1],[.35,.8],[.65,.33],[1,0]])
const sprites=new Map()
export function glow(p,color,size,x,y,z,opacity=.58){
 let key=color+'-'+opacity
 if(!sprites.has(key))sprites.set(key,new T.SpriteMaterial({map:halo,color,opacity,blending:T.AdditiveBlending,depthWrite:false}))
 let o=add(p,new T.Sprite(sprites.get(key)),x,y,z);o.scale.setScalar(size);return o
}
export function patch(p,x,z,w,d,color=0x090308,opacity=.88,y=.012){
 let m=lit(color,{transparent:true,map:soft,opacity,depthWrite:false,blending:color===0x090308?T.NormalBlending:T.AdditiveBlending})
 let o=plane(p,m,w,d,x,y,z);o.rotation.x=-PI/2;return o
}
export const ivory=mat(0xffe8c3),bronze=mat(0xad6738,{specular:0xffbe80,shininess:45}),dark=mat(0x252330),red=mat(0xc51429),wood=mat(0x7a3c25),gold=mat(0xffb945,{specular:0xffedc0,shininess:50}),lamp=lit(0xffe6ac),mint=lit(0x87f8ed)
const env=texture(512,256,c=>{
 let g=c.createLinearGradient(0,0,0,256);['#fff1cb','#895b3a','#251412','#150e12','#ffb662'].forEach((s,i)=>g.addColorStop(i*.25,s))
 c.fillStyle=g;c.fillRect(0,0,512,256);c.fillStyle='#f5fcff';c.fillRect(155,42,103,77);c.fillStyle='#a3cbff';c.fillRect(300,95,139,21)
 for(let i=0;i<60;i++){c.fillStyle='#ffedb4';c.fillRect(rand()*512,rand()*168,rand()*10,rand()*9)}
})
env.mapping=T.EquirectangularReflectionMapping
export const studioMaps={halo,soft,env}
export const shiny=color=>mat(color,{specular:0xfff8ee,shininess:90,envMap:env,combine:T.AddOperation,reflectivity:.32})
export const candy=shiny(0xe20824),brass=shiny(0xffab1d),teal=shiny(0x087779)
export function point(p,c,i,d,...xyz){return add(p,new T.PointLight(c,i,d,1.65),...xyz)}
export const ready=[]
// Keep the very same map bound while a transient image request retries.
export function shipTexture(url){
 const tex=new T.Texture()
 tex.anisotropy=8
 // A Blob lets createImageBitmap decode large images on the browser's
 // image threads. The HTMLImageElement overload can synchronously decode
 // an entire 4K map on the UI thread even when it returns a promise.
 const remote=/^https?:/.test(new URL(url,document.baseURI).protocol)
 const route=remote&&globalThis.noelSky?.[url]
 const parts=route?.length>1?route:null
 async function decode(target,asCanvas=!!parts,payload=null){
  const jobs=globalThis.noelMaps
  if(remote&&jobs?.has(target)){
   const pending=jobs.get(target)
   jobs.delete(target)
   if(!jobs.size)delete globalThis.noelMaps
   payload=await pending
   if(payload?.bitmap){
    tex.flipY=payload.flipY
    return payload.bitmap
   }
   if(!payload&&route)throw Error('Sky tile could not be fetched')
  }
  if(!payload&&remote&&globalThis.fetch){
   payload=await imageBytes(target)
   if(!payload)throw Error('贴图请求失败')
  }
  if(payload&&globalThis.createImageBitmap&&globalThis.ImageDecoder){
   try{
    const bitmap=await createImageBitmap(payload,{imageOrientation:asCanvas?'none':'flipY',premultiplyAlpha:'none'})
    tex.flipY=asCanvas
    return bitmap
   }catch{}
  }
  const src=payload?URL.createObjectURL(payload):target
  try{
   const element=await new T.ImageLoader().loadAsync(src)
   tex.flipY=true
   if(element.decode)try{await element.decode()}catch{}
   return element
  }finally{if(payload)URL.revokeObjectURL(src)}
 }
 // A slow or interrupted sky-map request must not prevent the cabin from
 // becoming interactive. Use a tiny procedural fallback for the first frame,
 // then keep retrying the original immutable map in the background.
 function fallbackMap(){
  const canvas=document.createElement('canvas');canvas.width=4;canvas.height=2
  const c=canvas.getContext('2d'),moon=/moon/i.test(url),earth=/earth/i.test(url)
  const gradient=c.createLinearGradient(0,0,0,2)
  gradient.addColorStop(0,moon?'#172042':earth?'#0d2040':'#08132d')
  gradient.addColorStop(1,moon?'#050711':earth?'#020812':'#01030b')
  c.fillStyle=gradient;c.fillRect(0,0,4,2)
  tex.image=canvas;tex.needsUpdate=true
 }
 const transfer=new Promise(resolve=>{
  let settled=false
  const apply=bitmap=>{
   tex.image=parts?firstHemisphere(tex,parts,bitmap,url,decode):bitmap
   tex.needsUpdate=true
  }
  function retryInBackground(){
   if(!remote)return
   let rounds=0
   const retry=()=>{
    const target=route?route[0].url:url
    decode(target,!!parts).then(bitmap=>apply(bitmap)).catch(()=>{
     if(rounds++<5)setTimeout(retry,3500*(rounds+1))
    })
   }
   setTimeout(retry,4000)
  }
  function finish(bitmap){
   if(bitmap)apply(bitmap)
   else{fallbackMap();retryInBackground()}
   if(!settled){settled=true;resolve(tex)}
  }
  function fetchImage(attempt=0){
   const target=attempt?url+(url.includes('?')?'&':'?')+'attempt='+attempt:route?route[0].url:url
   decode(target,!!parts&&!attempt).then(finish).catch(()=>{
    if(route&&!attempt)fetchImage(1)
    else if(attempt<2&&!url.startsWith('data:'))setTimeout(()=>fetchImage(attempt+1),500*2**attempt)
    else finish(null)
   })
  }
  fetchImage()
 })
 // A failed request can settle before the renderer has finished setting up.
 transfer.catch(()=>{})
 ready.push(transfer)
 return tex
}
const load=shipTexture
export function cosmos(combineLights){
 scene.background=new T.Color(0x030713)
 const stars=group(scene)
 const early=globalThis.noelCabin?.layout
 const layout=early?.seed===rand.state()?early:skyLayout(rand.state())
 if(early)delete globalThis.noelCabin.layout
 rand.skip(layout.draws)
 for(let i=0;i<3;i++){
 const {a,b}=layout.layers[i]
 let g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));g.setAttribute('color',new T.BufferAttribute(b,3))
 stars.add(new T.Points(g,new T.PointsMaterial({vertexColors:true,size:[.85,1.56,2.1][i],sizeAttenuation:false,transparent:true,opacity:[.48,.78,1][i]})))
 }
 const sky=galaxy(stars,layout.dust),ceiling=skylight(stars,layout.chart)
 const lights=combineLights?group(stars):stars
 for(let i=0;i<38;i++)glow(lights,0x9bccff,2+rand()*4,rand()*310-155,rand()*140-60,-150,.6)
 if(combineLights){
  const atlas=combineLights(lights)
  atlas.renderOrder=0
  atlas.frustumCulled=false
 }
 let earthMat=new T.ShaderMaterial({uniforms:{day:{value:load(earthURL)},night:{value:load(lightsURL)},cloud:{value:load(cloudURL)},t:{value:0}},
 vertexShader:`varying vec3 n,e;varying vec2 u;void main(){
 vec4 p=modelMatrix*vec4(position,1.);e=cameraPosition-p.xyz;n=mat3(modelMatrix)*normal;u=uv;gl_Position=projectionMatrix*viewMatrix*p;}`,
 fragmentShader:`varying vec3 n,e;varying vec2 u; uniform sampler2D day,cloud,night;uniform float t;
 void main(){vec3 N=normalize(n);float edge=1.-max(0.,dot(N,normalize(e)));
 float s=dot(N,normalize(vec3(-.82,.33,-.138)));float l=smoothstep(-.15,.48,s);
 vec3 a=texture2D(day,u).rgb;vec2 uv=vec2(fract(u.x+t*.00048),u.y);
 float w=texture2D(cloud,uv).r;
 float shadow=texture2D(cloud,uv+vec2(-.0013,.001)).r;
 a*=1.-.34*shadow;
 vec3 b=texture2D(night,u).rgb;
 vec3 col=mix(vec3(.012,.052,.14)+a*vec3(.068,.136,.315)+b*vec3(2.5,1.74,.96),mix(a*vec3(.65,.92,1.29),vec3(.97,1.,1.),min(w*1.12,.94))*(.56+.56*max(s,0.)),l);
 col+=vec3(.04,.35,1.)*pow(edge,3.)*(.65+l)+vec3(.86,.95,1.)*pow(edge,13.)*(.25+.7*l);
 vec3 V=normalize(e),L=normalize(vec3(-.77,.48,.28));
 float ocean=smoothstep(.048,.16,a.b-a.r);
 col+=vec3(1.,.75,.46)*pow(max(0.,dot(reflect(-L,N),V)),69.)*ocean*(1.-w)*.85;
 float x=atan(N.x,N.z);
 float lat=N.y+.046*sin(7.*x+.29*t)+.019*sin(18.*x-.53*t);
 float curtain=exp(-abs(lat-.727)*31.)*(.68+.25*sin(82.*x+t+3.*sin(27.*x))+.07*cos(x*183.-t));
 col+=mix(vec3(.06,1.,.79),vec3(.62,.21,1.),smoothstep(.70,.79,lat))*curtain*(1.-l*.85);
 col+=vec3(.63,.18,1.)*pow(edge,5.)*(.5+.5*sin(x*6.+t*.3));
 gl_FragColor=vec4(pow(max(col,vec3(0.)),vec3(1.54)),1.);}`})
 const earth=mesh(scene,planet(layout.earth),earthMat,-20,-35,-96)
 earth.rotation.z=-.45;earth.rotation.order='ZXY';earth.rotation.x=-.43
 mesh(scene,planet(layout.air),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,transparent:true,blending:T.AdditiveBlending,
 vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 p;void main(){vec3 e=cameraPosition-vec3(-20.,-35.,-96.); float d=length(cross(e,normalize(e-p)))-49.;gl_FragColor=vec4(mix(vec3(.035,.68,1.),vec3(.48,.16,1.),.5+.5*sin(.18*p.x)),exp(-max(d,0.)*1.46)*.92);}`}),-20,-35,-96)
 const moon=mesh(scene,planet(layout.moon),new T.ShaderMaterial({uniforms:{rock:{value:load(moonURL)}},
 vertexShader:`varying vec3 n,e;varying vec2 u;void main(){
 vec4 p=modelMatrix*vec4(position,1.);n=mat3(modelMatrix)*normal;e=cameraPosition-p.xyz;u=uv;gl_Position=projectionMatrix*viewMatrix*p;}`,
 fragmentShader:`varying vec3 n,e;varying vec2 u;uniform sampler2D rock;
 float height(vec2 st){return texture2D(rock,st).r;}
 void main(){
 vec3 N=normalize(n),V=normalize(e),L=normalize(vec3(-.84,.36,.41));
 vec3 east=normalize(cross(vec3(0.,1.,0.),N)),north=cross(N,east);
 vec3 d=vec3(.00048828,.00097656,0.);
 vec3 bump=normalize(N+east*(height(u+d.xz)-height(u-d.xz))*1.45+north*(height(u+d.zy)-height(u-d.zy))*1.45);
 float s=dot(N,L),lit=clamp(dot(bump,L),0.,1.)*smoothstep(-.08,.09,s);
 float rim=pow(1.-max(dot(N,V),0.),4.);
 vec3 albedo=texture2D(rock,u).rgb;
 vec3 col=albedo*(vec3(.042,.079,.17)+vec3(1.45,1.32,1.18)*lit);
 col+=rim*mix(vec3(.16,.34,.76),vec3(1.,.74,.48),smoothstep(-.6,.44,s))*.53;
 gl_FragColor=vec4(col,1.);}`}),20.79,14.29,-66)
 glow(scene,0x8dbfff,25,20.79,14.29,-67,.46)
 const particles=[]
 for(let j=0;j<3600;j++)particles.push(rand()*124-62,rand()*83-39,-6-rand()*58)
 const fog=new T.BufferGeometry();fog.setAttribute('position',new T.Float32BufferAttribute(particles,3))
 const flecks=add(scene,new T.Points(fog,new T.PointsMaterial({map:soft,size:.06,color:0x8eeaff,transparent:true,depthWrite:false,opacity:.69,blending:T.AdditiveBlending})))
 return (time,chart=0)=>{sky(time);ceiling(time,chart);flecks.visible=camera.position.z<-5;flecks.position.y=sin(time*.11)*.89;stars.position.copy(camera.position);earth.rotation.y=3.88+time*.0015;earthMat.uniforms.t.value=time;moon.rotation.y=.9+time*.001}
}
