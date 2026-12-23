import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {checkDigest,unzip} from './unpack.js'
import props from './stage/props.json' with {type:'json'}

const $=k=>document.getElementById(k),host=$('room'),wait=$('wait'),spin=$('spin')
const angles=[...document.querySelectorAll('.angles button')]
const params=new URLSearchParams(location.search)
const urls=new Map()
const V=(...v)=>new T.Vector3(...v)
const bio=[
 ['银翼紫晶话筒','由两组银丝交错编织出网罩，紫晶石嵌在银翼之间。转到背面，可以看到深色开关和握柄下端的细齿锁环。','总长 × 网头直径','272 × 55 mm','金属网','两组各 64 股'],
 ['紫晶三角钢琴','金色弦列从琴槌下方延伸到弧形琴尾。转到侧面，看抬起的琴盖和一圈三角切面怎样映出彩色的光。','琴身长 × 宽','211 × 148 cm','键盘','52 白键，36 黑键']
]
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,120)
const loader=new GLTFLoader()
const pressed=(b,on)=>b.setAttribute('aria-pressed',String(on))
let renderer,orbit,object,selection,side=0,revision=0,raf=0,last=0,radius=1,zoomFactor=1,awake=true
function init(){
 renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})
 renderer.setClearColor(0,0)
 renderer.toneMapping=T.NeutralToneMapping
 renderer.toneMappingExposure=.946
 const studio=new RoomEnvironment(),gen=new T.PMREMGenerator(renderer)
 scene.environment=gen.fromScene(studio,.025).texture
 studio.dispose();gen.dispose();scene.environmentIntensity=.66
 for(const [x,y,z,tint,power] of [[-3,5,4,0xfff5eb,1.56],[4,2,3,0xe3efff,.94],[-3,4,-5,0xffe6cf,1.91],[4,3,-4,0xf0e9ff,1.32]]){
  const l=new T.DirectionalLight(tint,power)
  l.position.set(x,y,z);scene.add(l)
 }
 scene.add(new T.HemisphereLight(0xfff8ec,0xf9bdcf,.84))
 const canvas=renderer.domElement
 canvas.setAttribute('aria-label','可转动和缩放的乐器模型')
 host.prepend(canvas)
 orbit=new OrbitControls(camera,canvas)
 orbit.autoRotateSpeed=.94;orbit.enablePan=false;orbit.enableDamping=false
 orbit.maxZoom=6.3;orbit.minZoom=.62
 orbit.addEventListener('change',queue)
 orbit.addEventListener('start',()=>{rotate(false);mark(-1)})
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();wait.textContent='等待恢复画面…'})
 canvas.addEventListener('webglcontextrestored',()=>{wait.textContent='';queue()})
 new ResizeObserver(()=>resize()).observe(host)
 new IntersectionObserver(([entry])=>{awake=entry.isIntersecting;if(awake)queue()}).observe(host)
 resize()
}
function resize(){
 const w=Math.max(host.clientWidth,1),h=Math.max(host.clientHeight,1)
 const pixel=Math.min(devicePixelRatio||1,Math.sqrt(4280000/(w*h)))
 renderer.setPixelRatio(pixel)
 renderer.setSize(w,h,false)
 if(object)frame()
 queue()
}
function mark(n){
 side=n
 angles.forEach((b,i)=>pressed(b,i===n))
}
function rotate(yes){
 if(!orbit)return
 orbit.autoRotate=yes
 pressed(spin,yes);spin.textContent=yes?'停止旋转':'自动旋转'
 if(yes){mark(-1);last=0;queue()}
}
function queue(){if(!raf&&awake)raf=requestAnimationFrame(draw)}
function draw(now){
 raf=0
 if(!awake||!object)return
 if(orbit.autoRotate)orbit.update(last?Math.min(.05,(now-last)*.001):.001)
 last=now
 renderer.render(scene,camera)
 if(orbit.autoRotate)queue()
}
function frame(){
 const aspect=host.clientWidth/Math.max(1,host.clientHeight)
 const height=radius*zoomFactor*Math.max(1,selection?.948/aspect:.25/aspect)
 camera.left=-height*aspect;camera.right=-camera.left
 camera.top=height;camera.bottom=-height
 camera.updateProjectionMatrix()
}
function turn(n){
 if(!object)return
 rotate(false);mark(n)
 const front=selection?V(1.27,.81,1.37):V(.38,.16,1.4)
 const face=[front,V(0,0,1),V(0,0,-1),V(-1,0,0),V(1,0,0),V(0,1,.0001)][n]
 camera.up.set(0,1,0);camera.zoom=1
 camera.position.copy(face.normalize().multiplyScalar(Math.max(2,6*radius)))
 zoomFactor=selection?[.88,.76,.76,.921,.921,.918][n]:n===5?.304:1.114
 frame()
 orbit.target.set(0,0,0);orbit.update();queue()
}
// Project a faint pool of reflected light under the case and a tighter
// contact shadow at the position of each wheel. No shadow atlas is needed.
function footing(center,minY,grand){
 const points=grand?[[-.639,-.194],[.639,-.194],[-.384,-1.832]]:[[0,0]]
 const holder=new T.Group()
 const shade=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  vertexShader:'varying vec2 xy;void main(){xy=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 xy;void main(){float d=dot(xy,xy);gl_FragColor=vec4(.185,.057,.149,.196*exp(-5.37*d)*(1.-smoothstep(.79,1.,d)));}'
 })
 const sheet=new T.PlaneGeometry(1,1)
 function shadow(x,z,w,h){
  const o=new T.Mesh(sheet,shade)
  o.rotation.x=-Math.PI/2
  o.scale.set(w,h,1);o.renderOrder=-2
  o.position.set(x-center.x,minY-center.y-.0001,z-center.z)
  holder.add(o)
 }
 if(grand)shadow(-.068,-.88,2.112,3.42)
 for(const [x,z]of points){
  shadow(x,z,grand?.47:.098,grand?.352:.061)
  shadow(x,z,grand?.135:.051,grand?.102:.041)
 }
 return holder
}
async function read(i){
 if(urls.has(i))return urls.get(i)
 const m=props[i]
 const response=await fetch(m.name+'.glb.gz?v='+m.sha256.slice(0,12))
 if(!response.ok)throw Error('找不到文件')
 const bytes=await unzip(await response.arrayBuffer())
 await checkDigest(bytes,m.sha256)
 const {scene:root}=await loader.parseAsync(bytes,'')
 const outer=new T.Group()
 const bounds=new T.Box3().setFromObject(root),center=bounds.getCenter(V())
 root.position.sub(center)
 let sum=0
 root.traverse(o=>{
  if(!o.isMesh)return
  if(o.material.transparent){o.material.depthWrite=false;o.material.forceSinglePass=true}
  sum+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)
 })
 if(sum!==m.triangles)throw Error('部件未加载完整')
 outer.add(root)
 outer.add(footing(center,bounds.min.y,!!i))
 outer.userData.radius=bounds.getBoundingSphere(new T.Sphere()).radius
 outer.userData.faces=sum
 urls.set(i,outer)
 return outer
}
async function display(i){
 const token=++revision
 selection=i
 const folio='0'+(i+1),sheet='Amethyst-'+folio+'.svg'
 $('edition').textContent='AMETHYST　/　'+folio
 ;['name','about','sizing','measure','feature','detail'].forEach((key,j)=>$(key).textContent=bio[i][j])
 $('model').href=props[i].name+'.glb'
 $('sheet').src=$('plate').href=$('fullPlan').href=sheet
 $('sheet').alt=bio[i][0]+'的俯视、正面、背面和左右侧视图'
 pressed($('grand'),!!i);pressed($('voice'),!i)
 params.set('instrument',i?'piano':'mic')
 history.replaceState(null,'','?'+params)
 document.title=bio[i][0]+' · 星夜号'
 wait.textContent='正在准备'+bio[i][0]+'…'
 try{
  if(!renderer)init()
  rotate(false)
  if(object){object.removeFromParent();object=null;renderer.clear()}
  const loaded=await read(i)
  if(token!==revision)return
  object=loaded;radius=loaded.userData.radius
  scene.add(object)
  turn(0)
  renderer.render(scene,camera)
  host.dataset.faces=String(loaded.userData.faces)
  host.dataset.model=props[i].name
  wait.textContent=''
 }catch(e){
  if(token===revision)wait.textContent='未能显示模型。可重新点选乐器，或查看下方五视图。'
 }
}
angles.forEach((b,i)=>b.onclick=()=>turn(i))
spin.onclick=()=>{if(!object)return
 if(!orbit.autoRotate){
  if(side===5||camera.position.y>radius*5.8)turn(0)
  zoomFactor=selection?1.044:1.114
  frame()
 }
 rotate(!orbit.autoRotate)
}
$('grand').onclick=()=>display(1)
$('voice').onclick=()=>display(0)
display(params.get('instrument')==='mic'?0:1)
