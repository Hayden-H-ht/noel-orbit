import {skyLayout} from './sky-layout.js'
import {Group,Texture} from 'three'
import {hullBounds} from './hull-view.js'
import {furniture,newQuilt} from './berth.js'
import {packParcel} from './parcel.js'
import {assembleTree} from './evergreen.js'
import {assembleCabin,fixtures} from './cabin.js'
import {swatches,paints} from './cabin-parts.js'

// Send the finished hull once, with shared buffers transferred by ownership.
// No JSON encoding, quantisation, mesh reduction, or rebuilding vertices in
// the renderer. Controls refer to their actual moving nodes by index.
function pack(root,topper,spruce){
 const nodes=[],objects=new Map(),geometries=[],materials=[],maps=[]
 const indices=new Map(),transfer=new Set()
 const reference=new Map([...Object.entries(paints),...Object.entries(swatches)].map(([key,o])=>[o,key]))
 if(spruce)reference.set(spruce,'spruce')
 function index(o,table,make){
  if(reference.has(o))return reference.get(o)
  if(!indices.has(o)){
   indices.set(o,table.length)
   table.push(make())
  }
  return indices.get(o)
 }
 function picture(tex){
  return index(tex,maps,()=>{
   if(tex.userData.recipe)return {recipe:tex.userData.recipe}
   if(tex.userData.letters||tex.userData.exit)return tex.userData
   const bitmap=tex.image.transferToImageBitmap()
   transfer.add(bitmap)
   const {wrapS,wrapT,flipY,colorSpace,anisotropy,mapping,magFilter,minFilter,generateMipmaps,premultiplyAlpha}=tex
   return {bitmap,repeat:tex.repeat.toArray(),offset:tex.offset.toArray(),center:tex.center.toArray(),rotation:tex.rotation,
    props:{wrapS,wrapT,flipY,colorSpace,anisotropy,mapping,magFilter,minFilter,generateMipmaps,premultiplyAlpha}}
  })
 }
 function paint(m){
  return index(m,materials,()=>{
   const props={},colors={},textures={},vectors={}
   for(const [k,value]of Object.entries(m)){
    if(k==='uuid'||k==='version'||k==='type'||k.startsWith('is'))continue
    if(value?.isColor)colors[k]=value.toArray()
    else if(value?.isVector2)vectors[k]=value.toArray()
    else if(value?.isTexture)textures[k]=picture(value)
    else if(['boolean','number','string'].includes(typeof value))props[k]=value
   }
   // The only custom hull shader draws the original additive glow atlas.
   if(m.isShaderMaterial)textures.tex=picture(m.uniforms.tex.value)
   return {type:m.type,props,colors,textures,vectors}
  })
 }
 function geometry(g){
  return index(g,geometries,()=>{
   const attribute=a=>{
    // Leave the source primitives usable until both batches are built.
    const values=!topper&&g.type!=='BufferGeometry'?a.array.slice():a.array
    transfer.add(values.buffer)
    return [values,a.itemSize,a.normalized]
   }
   const attributes=Object.fromEntries(Object.entries(g.attributes).map(([k,a])=>[k,attribute(a)]))
   g.computeBoundingSphere()
   const b=g.boundingSphere
   return {attributes,element:g.index&&attribute(g.index),bounds:[...b.center.toArray(),b.radius],groups:g.groups,range:g.drawRange}
  })
 }
 function encode(o){
  objects.set(o,nodes.length)
  nodes.push({parent:objects.get(o.parent),type:o.type,name:o.name,p:o.position.toArray(),q:o.quaternion.toArray(),
   limits:o.parent===root?hullBounds(o):undefined,
   order:o.rotation.order,s:o.scale.toArray(),keep:o.userData.keep,visible:o.visible,cull:o.frustumCulled,
   light:o.isPointLight?[o.color.toArray(),o.intensity,o.distance,o.decay]:null,
   sort:o.renderOrder,skip:Object.hasOwn(o,'raycast'),geo:o.geometry&&!o.isSprite?geometry(o.geometry):null,
   paint:o.material?paint(o.material):null})
 }
 root.traverse(encode)
 function id(o){
  if(!objects.has(o))throw Error('Missing cabin part')
  return objects.get(o)
 }
 if(topper){
  self.postMessage({nodes,geometries,materials,maps,topper:id(topper)},[...transfer])
  return
 }
 const controls={}
 for(const [name,x]of Object.entries(fixtures)){
  if(x.isObject3D)controls[name]=id(x)
  else if(Array.isArray(x))controls[name]=x.map(id)
 }
 const shutters=fixtures.blinds.shutters.map(({g,y,index,s})=>[id(g),y,index,s])
 const globe=fixtures.crystal.parts.map(id)
 // Building the open metal rims and foliage makes some shared paints
 // double-sided. Keep that authored change on the live materials too.
 const {root:suite,frames,quilt,...props}=furniture()
 suite.traverse(encode)
 const room={frames:frames.map(id),quilt:paint(quilt),cloth:geometry(newQuilt()),
  props:Object.fromEntries(Object.entries(props).map(([key,o])=>[key,id(o)]))}
 const sides=Object.fromEntries(Object.entries(paints).map(([key,m])=>[key,m.side]))
 const parcel={root:nodes.length,...packParcel(encode,geometry,reference)}
 self.postMessage({nodes,geometries,materials,maps,controls,shutters,globe,sides,parcel,room},[...transfer])
}

try{
 const layout=skyLayout()
 const buffers=[]
 for(const section of [...layout.layers,layout.dust,layout.chart,layout.earth,layout.air,layout.moon]){
  for(const data of Object.values(section))if(ArrayBuffer.isView(data))buffers.push(data.buffer)
 }
 self.postMessage({layout},buffers)
 for(const step of assembleCabin()){}
 pack(fixtures.hull)
 self.onmessage=({data:{plan,position}})=>{
  try{
   const tree=new Group(),spruce=new Texture()
   tree.position.fromArray(position)
   pack(tree,assembleTree(tree,spruce,plan),spruce)
  }catch(e){self.postMessage({error:String(e)})}
  self.close()
 }
}catch(e){
 self.postMessage({error:String(e)})
}
