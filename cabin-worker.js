import {packBoards} from './board-stock.js'
import {skyLayout} from './sky-layout.js'
import {Group,Texture} from 'three'
import {hullBounds} from './hull-view.js'
import {furniture,newQuilt,makeFringe} from './berth.js'
import {packParcel} from './parcel.js'
import {assembleTree,treePosition,treePlan} from './evergreen.js'
import {dice} from './textiles.js'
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
  const output={nodes,geometries,materials,maps,topper:id(topper)}
  return ()=>self.postMessage(output,[...transfer])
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
 // Tie the knots and compute the first pose on the same quilt grid.
 // Keep the unrounded offsets for all subsequent gestures.
 const cloth=newQuilt(),{g,data,knots}=makeFringe(cloth)
 transfer.add(data.buffer)
 const room={frames:frames.map(id),quilt:paint(quilt),cloth:geometry(cloth),
  fringe:{geometry:geometry(g),data,knots},
  props:Object.fromEntries(Object.entries(props).map(([key,o])=>[key,id(o)]))}
 const sides=Object.fromEntries(Object.entries(paints).map(([key,m])=>[key,m.side]))
 const parcel={root:nodes.length,...packParcel(encode,geometry,reference)}
 const boards=packBoards(geometry)
 self.postMessage({nodes,geometries,materials,maps,controls,shutters,globe,sides,parcel,room,boards},[...transfer])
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
 // Build while the main bundle is still arriving or installing the
 // cabin. The original stream draws in cosmos (38 lights and 3600
 // particles) and the four draws per floor reflection precede the tree.
 // Check both the seed and placement against the actual scene before
 // transferring ownership. A custom layout uses its local plan.
 const stream=dice(layout.seed)
 stream.skip(layout.draws+38*3+3600*3+fixtures.sunlight.length*4)
 const plan=treePlan(stream)
 const tree=new Group(),spruce=new Texture()
 tree.position.fromArray(treePosition)
 const send=pack(tree,assembleTree(tree,spruce,plan),spruce)
 self.onmessage=({data:{seed,position}})=>{
  if(seed===plan.seed&&treePosition.every((v,i)=>v===position[i]))send()
  else self.postMessage(null)
  self.close()
 }
}catch(e){
 self.postMessage({error:String(e)})
}
