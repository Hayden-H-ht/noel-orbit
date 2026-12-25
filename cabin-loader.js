import {unpackBoards} from './board-stock.js'
import * as T from 'three'
import {clipHull} from './hull-view.js'
import {adoptParcel,parcelPaints} from './parcel.js'
import {paints,swatches} from './cabin-parts.js'
import {bindGlobe} from './winter-shelf.js'
import {bindShutters} from './stern.js'
import {fixtures,lightCabin} from './cabin.js'
import {surface} from './surface.js'
import {letterMap} from './joinery.js'
import {exitMap} from './helm.js'

const types={MeshPhongMaterial:T.MeshPhongMaterial,MeshBasicMaterial:T.MeshBasicMaterial,
 SpriteMaterial:T.SpriteMaterial,ShaderMaterial:T.ShaderMaterial,PointsMaterial:T.PointsMaterial}
const skipPick=()=>{}
function install(data,tree,spruce){
 const pictures=data.maps.map(({bitmap,repeat,offset,center,rotation,props,recipe,letters,exit})=>{
  if(recipe)return surface(...recipe)
  if(letters)return letterMap(...letters)
  if(exit)return exitMap()
  const canvas=document.createElement('canvas')
  canvas.width=bitmap.width;canvas.height=bitmap.height
  const destination=canvas.getContext('bitmaprenderer')
  if(destination)destination.transferFromImageBitmap(bitmap)
  else{canvas.getContext('2d').drawImage(bitmap,0,0);bitmap.close()}
  const t=new T.CanvasTexture(canvas)
  Object.assign(t,props)
  t.repeat.fromArray(repeat);t.offset.fromArray(offset);t.center.fromArray(center);t.rotation=rotation
  return t
 })
 const materials=data.materials.map(({type,props,colors,vectors,textures})=>{
  const m=new types[type]()
  Object.assign(m,props)
  for(const [name,c]of Object.entries(colors))m[name].fromArray(c)
  for(const [name,v]of Object.entries(vectors))m[name].fromArray(v)
  for(const [name,i]of Object.entries(textures)){
   const t=i==='spruce'?spruce:typeof i==='string'?swatches[i]:pictures[i]
   if(name==='tex')m.uniforms.tex={value:t}
   else m[name]=t
  }
  return m
 })
 const geometry=data.geometries.map(({attributes,element,bounds,groups,range})=>{
  const g=new T.BufferGeometry()
  for(const [key,a]of Object.entries(attributes))g.setAttribute(key,new T.BufferAttribute(...a))
  if(element)g.setIndex(new T.BufferAttribute(...element))
  g.boundingSphere=new T.Sphere(new T.Vector3().fromArray(bounds),bounds[3])
  g.groups=groups;g.drawRange=range
  return g
 })
 const inks=data.parcel?{...paints,...parcelPaints()}:paints
 const parts=[]
 for(const d of data.nodes){
  const g=geometry[d.geo],m=typeof d.paint==='string'?inks[d.paint]:materials[d.paint]
  const o=d.light?new T.PointLight(new T.Color().fromArray(d.light[0]),...d.light.slice(1)):
   d.type==='Group'?new T.Group():d.type==='Sprite'?new T.Sprite(m):
   d.type==='Points'?new T.Points(g,m):new T.Mesh(g,m)
  o.name=d.name;o.position.fromArray(d.p);o.rotation.order=d.order;o.quaternion.fromArray(d.q);o.scale.fromArray(d.s)
  if(d.limits)clipHull(o,d.limits)
  if(d.keep)o.userData.keep=d.keep
  o.frustumCulled=d.cull;o.visible=d.visible;o.renderOrder=d.sort
  if(d.skip)o.raycast=skipPick
  if(d.parent!=null)parts[d.parent].add(o)
  parts.push(o)
 }
 if(tree){
  const top=parts[data.topper],root=parts[0]
  if(!top||!root)throw Error('Missing treetop')
  tree.name=root.name;tree.scale.copy(root.scale)
  tree.add(...root.children.slice())
  return top
 }
 if(data.boards)unpackBoards(data.boards,geometry)
 if(data.parcel)adoptParcel(data.parcel,parts[data.parcel.root],geometry)
 const live={},node=i=>parts[i]
 for(const [key,id]of Object.entries(data.controls)){
  if(key!=='hull')live[key]=Array.isArray(id)?id.map(node):node(id)
 }
 if(data.room){
  const {frames,quilt,cloth,props,fringe}=data.room
  live.furniture={frames:frames.map(node),quilt:materials[quilt],cloth:geometry[cloth],
   fringe:fringe&&{g:geometry[fringe.geometry],data:fringe.data,knots:fringe.knots},
   ...Object.fromEntries(Object.entries(props).map(([k,i])=>[k,node(i)]))}
 }
 live.blinds=bindShutters(live.compass,data.shutters.map(([i,y,index,s])=>({g:node(i),y,index,s})))
 live.crystal=bindGlobe(...data.globe.map(node))
 // Attach only after all the buffers and interactive anchors are valid.
 for(const [key,side]of Object.entries(data.sides))paints[key].side=side
 fixtures.hull.add(...parts[0].children.slice())
 Object.assign(fixtures,live)
}
export async function adoptCabin(renderer){
 const task=globalThis.noelCabin
 if(!task)return false
 delete globalThis.noelCabin
 const result=await task
 if(!result)return null
 const {data,worker,idle}=result
 const release=()=>{clearTimeout(idle);worker.terminate()}
 try{install(data)}
 catch(e){release();console.warn('Cabin transfer:',e);return null}
 lightCabin(renderer)
 return (tree,spruce,plan)=>new Promise(resolve=>{
  let done=false
  const timer=setTimeout(()=>finish(null),3200)
  function finish(packet){
   if(done)return
   done=true
   clearTimeout(timer);release()
   try{
    if(packet?.error)throw Error(packet.error)
    resolve(packet?install(packet,tree,spruce):null)
   }catch(e){console.warn('Tree transfer:',e);resolve(null)}
  }
  worker.onmessage=e=>finish(e.data)
  worker.onmessageerror=()=>finish(null)
  worker.onerror=e=>{e.preventDefault();finish(null)}
  try{worker.postMessage({seed:plan.seed,position:tree.position.toArray()})}
  catch{finish(null)}
 })
}
