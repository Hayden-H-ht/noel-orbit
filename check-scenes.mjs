// Verify both assembly paths against exactly the same transferred buffers.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {decodePortrait} from './decode-pendant.js'
import {assemble} from './assemble.js'
import {portraitScene} from './portrait-scene.js'
import {POP_MART_CATALOG} from './pop-catalog.js'
import cabin from './cabin-detail.json' with {type:'json'}

function objects(root){
 const parts=[]
 root.updateMatrixWorld(true)
 root.traverse(o=>parts.push(o))
 return parts
}
function close(a,b,label){
 assert.equal(a.length,b.length,label)
 for(let i=0;i<a.length;i++)assert(Math.abs(a[i]-b[i])<1e-8,label+' '+a[i]+' != '+b[i])
}
const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength)
function attr(a,b){
 assert.equal(a.itemSize,b.itemSize)
 assert.equal(a.count,b.count)
 assert.equal(a.normalized,b.normalized)
 assert.equal(a.offset,b.offset)
 assert.equal(a.data?.stride,b.data?.stride)
 assert.equal(a.array.constructor,b.array.constructor)
 if(a.array.buffer!==b.array.buffer||a.array.byteOffset!==b.array.byteOffset||a.array.byteLength!==b.array.byteLength)
  assert(bytes(a.array).equals(bytes(b.array)))
}
const series=[]
for(const entry of POP_MART_CATALOG)for(const p of ['scene','detail'])series.push([entry[p].file,entry,p==='scene'])
for(const [i,e]of cabin.entries())series.push([e.file,{cabin:i,triangles:e.triangles},false])
for(let i=0;i<7;i++)series.push(['wind/'+(i+1)+'.glb',{wind:i},true])
for(let i=0;i<18;i++)series.push(['crew/'+(['denim','melody-flower'][i-16]||i+1)+'.glb',{crew:i},true])
let checked=0,fast=0,slow=0
const filter=new RegExp(process.argv[2]||'.')
for(const [file,entry,preview]of series){
 if(!filter.test(file))continue
 try{
  const data=await decodePortrait(new Uint8Array(readFileSync(file)).buffer,entry,preview)
  // Use unique image references, identical to the ImageBitmap array from the worker.
  data.bitmaps=data.json.images?.map((_,id)=>({id,width:128,height:128}))
  let at=performance.now()
  const fit=portraitScene(data)
  fast+=performance.now()-at
  assert(fit,'unexpected fallback')
  at=performance.now()
  const ref=await assemble(data)
  slow+=performance.now()-at
  const a=objects(fit.scene),b=objects(ref.scene)
  assert.equal(a.length,b.length)
  for(let i=0;i<a.length;i++){
   const u=a[i],v=b[i]
   assert.equal(u.type,v.type)
   assert.deepEqual(u.userData,v.userData)
   if(u.isBone)assert.equal(u.name,v.name)
   close(u.matrixWorld.elements,v.matrixWorld.elements,'world')
   if(!u.isMesh)continue
   const m=u.material,r=v.material
   for(const key of ['name','transparent','opacity','depthWrite','roughness','metalness','vertexColors','side','specularIntensity','clearcoat','clearcoatRoughness','sheen','sheenRoughness'])assert.equal(m[key],r[key],key)
   if(m.sheen)close(m.sheenColor.toArray(),r.sheenColor.toArray(),'sheen')
   close(m.color.toArray(),r.color.toArray(),'color')
   close(m.emissive.toArray(),r.emissive.toArray(),'emission')
   assert.equal(!!m.map,!!r.map)
   if(m.map){
    const f=m.map,g=r.map
    assert.equal(f.image,g.image)
    for(const key of ['wrapS','wrapT','colorSpace','flipY','rotation','channel','magFilter','minFilter'])assert.equal(f[key],g[key],key)
    close(f.repeat.toArray(),g.repeat.toArray(),'repeat')
    close(f.offset.toArray(),g.offset.toArray(),'offset')
   }
   if(u.isSkinnedMesh){
    const s=u.skeleton,t=v.skeleton
    assert.equal(u.frustumCulled,v.frustumCulled)
    assert.deepEqual(s.bones.map(n=>n.name),t.bones.map(n=>n.name))
    for(let j=0;j<s.boneInverses.length;j++)close(s.boneInverses[j].elements,t.boneInverses[j].elements,'inverse')
   }
   const x=u.geometry,y=v.geometry
   assert.deepEqual(x.userData,y.userData)
   close(x.boundingBox.min.toArray(),y.boundingBox.min.toArray(),'min')
   close(x.boundingBox.max.toArray(),y.boundingBox.max.toArray(),'max')
   close([x.boundingSphere.radius],[y.boundingSphere.radius],'radius')
   assert.deepEqual(Object.keys(x.attributes).sort(),Object.keys(y.attributes).sort())
   attr(x.index,y.index)
   for(const key of Object.keys(x.attributes))attr(x.attributes[key],y.attributes[key])
  }
  checked++
 }catch(e){console.error('Scene check failed',file);throw e}
}
assert(checked>0)
console.log('PASS',checked,'scenes. Identical attributes, maps, transforms, bounds, materials and skin bindings.',Math.round(fast),Math.round(slow))
