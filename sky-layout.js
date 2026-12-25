import * as T from 'three'
import {dice} from './textiles.js'

// Construct the original vertex arrays once. The assembly worker hands
// over ownership before it starts on the interior. Offline pages and
// late workers use these same routines without waiting for a message.
function layer(i,rand){
 const n=[12500,3100,450][i],a=new Float32Array(n*3),b=new Float32Array(n*3)
 const dir=new T.Vector3(),shade=new T.Color(),colours=[0xa8c6ff,0xffdfb6,0xffffff,0x78afff].map(c=>new T.Color(c))
 for(let k=0;k<n;k++){
  dir.randomDirection().multiplyScalar(410).toArray(a,3*k)
  shade.copy(colours[Math.floor(rand()*colours.length)]).multiplyScalar(.34+rand()*.65).toArray(b,3*k)
 }
 return {a,b}
}
function band(rand){
 const count=21700,d=new T.Vector3(),p=new Float32Array(3*count),f=new Float32Array(3*count)
 const cols=[0x89caff,0xffe9bb,0xb6c5ff,0xe7d3ff].map(x=>new T.Color(x)),rgb=new Float32Array(count*3)
 for(let i=0;i<count;i++){
 const a=rand()*Math.PI*2,x=Math.sin(a),z=-Math.cos(a)
 const y=.18*x-.155*z+(rand()+rand()+rand()-1.5)*(i%3?.13:.32)
 d.set(x,y,z).normalize().multiplyScalar(375+rand()*25).toArray(p,3*i)
 f[i*3]=rand();f[i*3+1]=rand()*6.28;f[i*3+2]=rand()
 cols[i%4].toArray(rgb,3*i)
 }
 return {p,f,rgb}
}
// Asterisms in an illustrative chart above the observer, north toward the bridge.
const lines=[
 [[-.256,-.426],[-.19,-.393],[-.132,-.472],[-.067,-.424],[.013,-.514]],
 [[.008,-.102],[.093,-.068],[.186,-.088],[.256,-.064],[.344,-.122],[.285,-.232],[.196,-.2],[.256,-.064]],
 [[-.248,-.201],[-.084,-.152],[-.162,-.054],[-.19,-.039],[-.218,-.024],[-.296,.12],[-.093,.149],[-.162,-.054]],
 [[-.248,-.201],[-.218,-.024]],
 [[.056,.134],[.145,.202],[.267,.132],[.175,.077],[.056,.134],[.143,.262]]
]
function chart(){
 const v=(...values)=>new T.Vector3(...values)
 const smooth=x=>{x=Math.max(0,Math.min(x,1));return x*x*(3-2*x)}
 const capacity=3*(10420+lines.reduce((n,line)=>n+line.length,0))
 const seg=[],a=new Float32Array(capacity),b=new Float32Array(capacity),c=new Float32Array(capacity),rng=dice(147627)
 const direction=v(),light=new T.Color()
 let cursor=0
 const hue=[0x8fdcff,0xffebb6,0xd4dcff,0x7fbaff,0xffe7eb].map(x=>new T.Color(x))
 function star(x,y,z,size,l,charted=0){
  direction.set(x,y,z).normalize().multiplyScalar(342).toArray(a,cursor)
  b[cursor]=size;b[cursor+1]=rng()*6.28;b[cursor+2]=charted
  light.copy(hue[Math.floor(rng()*hue.length)]).multiplyScalar(l).toArray(c,cursor)
  cursor+=3
 }
 for(let i=0;i<10420;i++){
  const z=rng()*1.95-.975
  const x=(rng()+rng()+rng()-1.5)*.45+.075-.32*z
  const y=Math.sqrt(1-x*x-z*z)
  if(!(y>.46))continue
  const s=rng()**12
  star(x,y,z,1+s*1.83+9*(s>.992),(.067+.587*s)*smooth((y-.46)*4))
 }
 for(const line of lines){
  let last=null
  for(const [x,z] of line){
   const dir=v(x,Math.sqrt(1-x*x-z*z),z).multiplyScalar(345)
   if(last)seg.push(...last.toArray(),...dir.toArray())
   star(...dir.toArray(),2.2+1.3*rng(),1,1)
   last=dir
  }
 }
 return {seg:new Float32Array(seg),a,b,c,cursor}
}
function shell(radius,segments){
 const g=new T.SphereGeometry(radius,segments,96)
 const {position,normal,uv}=g.attributes
 g.computeBoundingSphere()
 const {center,radius:r}=g.boundingSphere
 return {position:position.array,normal:normal.array,uv:uv.array,index:g.index.array,bounds:[...center.toArray(),r]}
}
export function planet({position,normal,uv,index,bounds}){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(position,3))
 g.setAttribute('normal',new T.BufferAttribute(normal,3))
 g.setAttribute('uv',new T.BufferAttribute(uv,2))
 g.setIndex(new T.BufferAttribute(index,1))
 g.boundingSphere=new T.Sphere(new T.Vector3().fromArray(bounds),bounds[3])
 return g
}
// This is the state of the ship's colour stream at entry to cosmos.
// The caller checks that state so custom rooms keep their own palette.
export function skyLayout(seed=1691389906){
 const stream=dice(seed)
 let draws=0
 const rand=()=>{draws++;return stream()}
 const layers=[0,1,2].map(i=>layer(i,rand))
 const dust=band(rand)
 return {seed,draws,layers,dust,chart:chart(),earth:shell(49,144),air:shell(52.4,144),moon:shell(4.16,128)}
}
