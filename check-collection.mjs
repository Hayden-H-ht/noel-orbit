// Local verification of the assets in a checkout. No test state enters the game.
import './check-pantry.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {gunzipSync} from 'node:zlib'
import {assemble} from './assemble.js'
import {decodePendant} from './decode-pendant.js'
import {Group,Vector3} from 'three'
import {rigPendant,releaseRig} from './pop-rig.js'
import {friendId,pendantAct,performPendant} from './pop-acts.js'
import {duration,menus} from './duet-score.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {POP_MART_CATALOG as rows,POP_MART_SERIES as series,chooseInBox,seriesOf,contentsOf,popRate,popmartInventory} from './pop-catalog.js'
const cryptoHash=data=>createHash('sha256').update(data).digest('hex')
const gltf=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
function readChecked(path,digest){
 const bytes=fs.readFileSync(path)
 assert.equal(cryptoHash(bytes),digest,path)
 return bytes
}
function checkStorage(){
 const raw=new Map()
 const storage={getItem:k=>raw.get(k),setItem:(k,v)=>raw.set(k,v)}
 raw.set('noel.orbit.popmart.v2','["01-01","05-01","07-01","not-an-id"]')
 raw.set('noel.orbit.popmart.v2.counts','{"01-01":4,"05-01":0,"03-06":2}')
 let book=popmartInventory(()=>{},storage)
 assert.equal(book.remaining,49)
 assert.equal(book.counts[0],4)
 assert.throws(()=>book.record(1,rows[0]),RangeError)
 assert.throws(()=>chooseInBox(7),RangeError)
 for(const entry of rows){
  const idx=seriesOf(entry).index
  book.record(idx,entry)
  assert.equal(book.record(idx,entry).fresh,false)
 }
 book=popmartInventory(()=>{},storage)
 assert.equal(book.remaining,0)
 assert.equal(book.counts[0],6)
 assert.equal(book.counts[rows.findIndex(e=>e.id==='05-01')],3)
}
function checkCabin(){
 const list=JSON.parse(fs.readFileSync('cabin-detail.json','utf8'))
 assert.equal(list.length,32)
 for(const [i,asset] of list.entries()){
  assert.equal(asset.id,i)
  assert.equal(asset.file,'cabin-detail/'+String(i).padStart(2,'0')+'.glb.gz')
  const encoded=readChecked(asset.file,asset.sha256)
  assert.equal(encoded.length,asset.bytes)
  const glb=gunzipSync(encoded)
  assert.equal(glb.length,asset.rawBytes)
  assert.equal(cryptoHash(glb),asset.rawSHA256)
  assert.equal(glb.toString('ascii',0,4),'glTF')
  assert.equal(glb.readUInt32LE(8),glb.length)
  const json=JSON.parse(glb.toString('utf8',20,20+glb.readUInt32LE(12)))
  for(const file of [...json.buffers,...json.images||[]])assert(!file.uri||file.uri.startsWith('data:'),asset.file)
  const count=json.nodes.flatMap(node=>node.mesh==null?[]:json.meshes[node.mesh].primitives).reduce((t,p)=>t+json.accessors[p.indices??p.attributes.POSITION].count/3,0)
  assert.equal(count,asset.triangles,asset.file)
 }
 console.log('PASS',list.length,'original character, costume and stocking files')
}
// Compare the threaded and direct loaders on every vertex, not just the
// rendered silhouette. The zero lanes are the basis of the shader fast path.
function attributes(scene){
 const result=[]
 scene.traverse(o=>{
  if(!o.isMesh)return
  const g=o.geometry
  const indices=g.attributes.skinIndex.array,weights=g.attributes.skinWeight.array
  for(let j=0;j<weights.length;j+=4){
   if(weights[j]+weights[j+1]!==255||weights[j+2]||weights[j+3]||indices[j]>=15||indices[j+1]>=15)
    throw Error('Unexpected joint influences in '+o.name)
  }
  result.push([o.name,o.material.name,o.matrixWorld.toArray(),...[
   g.index,g.attributes.position,g.attributes.normal,g.attributes.color,
   g.attributes.skinIndex,g.attributes.skinWeight
  ].map(a=>[a.normalized,a.count,a.itemSize,cryptoHash(a.array)])])
 })
 return result
}
async function compareLoaders(scene,item,b,high){
 const buffer=b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)
 const result=await decodePendant(buffer,item,!high)
 const worker=await assemble(result)
 worker.scene.traverse(o=>{
  if(o.isMesh&&high)assert(o.geometry.attributes.skinWeight,item.id)
 })
 checkMotion(worker.scene,item)
 assert.deepEqual(attributes(worker.scene),attributes(scene),item.id+' lossless worker transfer')
 worker.scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})
}
function checkMotion(scene,item){
 const [name,taste,motif,notes]=pendantAct(item)
 assert(name&&menus[taste]&&Number.isInteger(motif))
 assert.equal(notes.length,3)
 assert(notes.every(n=>n>=0&&n<8&&Number.isInteger(n)))
 const wrapper=new Group()
 wrapper.userData.popEntry=item
 wrapper.add(scene)
 const rig=rigPendant(wrapper)
 wrapper.updateMatrixWorld(true)
 assert.equal(rig.bones.length,15)
 const sample=[],v=new Vector3(),q=new Vector3()
 scene.traverse(obj=>{
  if(!obj.isMesh)return
  assert(obj.isSkinnedMesh)
  const {position,skinIndex,skinWeight}=obj.geometry.attributes
  assert.equal(skinIndex.count,position.count)
  assert.equal(skinWeight.count,position.count)
  assert(skinWeight.normalized)
  for(let i=0;i<position.count;i+=Math.max(1,Math.floor(position.count/13))){
   const off=i*4
   assert.equal(skinWeight.array[off]+skinWeight.array[off+1],255)
   assert(skinIndex.array[off]<15&&skinIndex.array[off+1]<15)
   sample.push([obj,i])
  }
 })
 function displacement(){
  let d=0
  for(const [mesh,i] of sample){
   v.fromBufferAttribute(mesh.geometry.attributes.position,i)
   mesh.applyBoneTransform(i,q.copy(v))
   d=Math.max(d,q.applyMatrix4(mesh.matrixWorld).distanceTo(v.applyMatrix4(mesh.matrixWorld)))
  }
  return d
 }
 assert(displacement()<1e-6,item.id+' resting pose')
 let delta=0
 for(let k=0;k<48;k++){
  const pose=performPendant(friendId(item),k*duration/48,k>=24)
  rig.pose(pose,duration/48)
  if(k%4===1)delta=Math.max(delta,displacement())
 }
 assert(delta>.0003&&delta<.4,item.id+' '+name)
 releaseRig(wrapper)
}
checkCabin()
assert.equal(new Set(rows.map(x=>pendantAct(x)[0])).size,53)
assert.equal(rows.length,53)
assert.equal(new Set(rows.map(e=>e.index)).size,53)
assert.equal(new Set(rows.map(e=>e.cn)).size,53)
assert.equal(new Set(rows.map(e=>e.masterSHA256)).size,53)
assert.equal(new Set(rows.map(e=>e.previewSHA256)).size,53)
assert.deepEqual(series.map(s=>s.secret.id),['01-07','02-11','03-07','04-07','05-01','06-07','07-01'])
assert.equal(rows.filter(e=>contentsOf(e).sachet).length,4)
checkStorage()
let sum=0,triangles=0
const ids=new Set()
for(const s of series){
 const name='packaging/0'+(s.index+1)+'.jpg'
 assert.equal(fs.readFileSync(name).readUInt16BE(0),0xffd8)
 const probabilities=new Map()
 for(let i=0;i<s.denominator;i++)for(let j=0;j<s.regular.length;j++){
  const q=[(i+.5)/s.denominator,(j+.5)/s.regular.length]
  const item=chooseInBox(s.index,()=>q.shift())
  assert.equal(seriesOf(item),s)
  probabilities.set(item.id,(probabilities.get(item.id)||0)+1)
 }
 assert.equal(probabilities.size,s.items.length)
 for(const item of s.items){
  const secret=item===s.secret
  assert.equal(probabilities.get(item.id),secret?s.regular.length:s.denominator-1)
  assert.equal(popRate(item),'1/'+(secret?s.denominator:s.regular.length))
  const stem=item.id
  assert.equal(item.preview,'prints/'+stem+'.webp')
  assert.equal(readChecked(item.preview,item.previewSHA256).toString('ascii',8,12),'WEBP')
  assert.equal(item.masterFaces,2e6)
  assert.equal(item.scene.file,'pendants/'+stem+'.glb')
  assert.equal(item.detail.file,'detail/'+stem+'.glb.gz')
  assert(!ids.has(item.id))
  for(const high of [false,true]){
   const file=high?item.detail:item.scene
   const b=readChecked(file.file,file.sha256)
   assert.equal(b.length,file.bytes)
   const buf=high?gunzipSync(b):b
   if(high){
    assert.equal(file.rawBytes,buf.length)
    assert.equal(file.rawSHA256,cryptoHash(buf))
   }
   const {scene}=await gltf.parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
   const root=scene.children[0]
   const data=root.userData
   assert.equal(data.catalogIndex,item.index)
   assert.equal(data.variant,item.cn)
   assert.equal(data.nominalBodyMM,item.nominalMM)
   const nodes=root.children.map(o=>o.userData.name||o.name)
   assert(nodes.some(n=>n.startsWith('90')),item.id+' hardware')
   const parts={'01-05':['81','82','83'],'01-07':['80','81','82'],'02-10':['80','81','82','83'],'02-11':['91']}
   for(const prefix of parts[item.id]||[])assert(nodes.some(n=>n.startsWith(prefix)),item.id+' '+prefix)
   checkMotion(scene,item)
   await compareLoaders(scene,item,b,high)
   let t=0,calls=0
   root.traverse(o=>{
    if(!o.isMesh)return
    const g=o.geometry
    assert.equal(g.attributes.color.count,g.attributes.position.count)
    assert.equal(g.attributes.normal.count,g.attributes.position.count)
    assert(g.index&&g.index.count%3===0)
    t+=g.index.count/3;calls++
    g.dispose();o.material.dispose()
   })
   assert.equal(t,file.triangles)
   assert.equal(calls,file.calls)
   if(high){assert.equal(t,2e6);sum+=t}
   else{assert(t>60000&&t<119000);triangles+=t}
  }
  ids.add(item.id)
  console.log(item.id,item.cn,item.scene.triangles,item.detail.triangles)
 }
}
assert.equal(sum,106000000)
console.log('PASS per-vertex comparison of indices, color, positions, normals and joint weights for all 53 cabin and 53 high-detail models')
console.log('PASS',ids.size,'items /',series.length,'series /',triangles,'scene triangles /',sum,'detail triangles')
