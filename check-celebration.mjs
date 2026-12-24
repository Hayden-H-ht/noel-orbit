// Checks run on the files Pages serves. No network access or device media library.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync as read} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Box3,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {roundPanel} from './round-panel.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {drawBag} from './draw-bag.js'
import {popmartInventory,POP_MART_SERIES} from './pop-catalog.js'
const sha=b=>createHash('sha256').update(b).digest('hex')
const data=path=>JSON.parse(read(path,'utf8'))
const script=read('flight.js','utf8')
// The program contains versioned asset identifiers. Assets stay on demand.
const page=read('index.html','utf8').replace(script,'')
for(let i=0;i<64;i++){
 const w=.35*(i+1),h=.17+i%9,d=.05+i%7,r=.023+i*.012
 const ref=new RoundedBoxGeometry(w,h,d,2,r),panel=roundPanel(w,h,d,r)
 assert.equal(panel.attributes.position.count,216)
 assert.deepEqual(panel.groups,ref.groups)
 const expanded=panel.toNonIndexed()
 for(const key of ['position','normal','uv'])
  assert.deepEqual(expanded.attributes[key].array,ref.attributes[key].array)
}
console.log('PASS 64 panel sizes, identical triangles, normals and UVs')
const blank=()=>0,isSecret=i=>i===1
assert.equal(drawBag([0,1],blank,isSecret,undefined,()=>.12499),1)
assert.equal(drawBag([0,1],blank,isSecret,undefined,()=>.125),0)
assert.equal(drawBag([0,1],i=>i?0:2,isSecret,undefined,()=>.98),1)
assert.equal(drawBag([0,1],i=>i?3:0,isSecret,undefined,()=>0),0)
const saves=new Map(),local={getItem:k=>saves.get(k),setItem:(k,x)=>saves.set(k,x)}
for(let pass=0;pass<5;pass++)for(const series of POP_MART_SERIES){
 const ids=new Set()
 for(let i=0;i<series.items.length;i++){
  const album=popmartInventory(()=>{},local)
  const entry=album.reserve(series.index)
  assert(series.items.includes(entry))
  assert(!ids.has(entry.id))
  ids.add(entry.id)
  const got=album.record(series.index,entry)
  assert.equal(got.fresh,!pass)
  assert.equal(got.count,pass+1)
 }
 assert(ids.has(series.secret.id))
}
assert.equal(popmartInventory(()=>{},local).remaining,0)
console.log('PASS 5 collection cycles, persistent inventory, 1/8 hidden threshold and catch-up draws')

const gltf=new GLTFLoader()
const models=data('stage/props.json')
assert.equal(models.length,2)
for(const entry of models){
 const url='stage/'+entry.name+'.glb',file=read(url),src=read(url+'.gz')
 assert.equal(file.length,entry.length)
 assert.equal(sha(file),entry.sha256)
 assert(gunzipSync(src).equals(file))
 assert(script.includes(url+'.gz?v='+sha(src).slice(0,12)))
 assert(!page.includes(url+'.gz'))
 const parsed=await gltf.parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
 let rendered=0,unique=0
 const object=parsed.scene
 object.traverseVisible(o=>{
  if(!o.isMesh)return
  const g=o.geometry,a=g.attributes
  assert(a.position.count&&a.position.count===a.normal.count)
  const tri=(g.index?.count??a.position.count)/3
  assert(Number.isInteger(tri)&&tri>0)
  unique+=tri
  rendered+=tri*(o.isInstancedMesh?o.count:1)
 })
 const size=new Box3().setFromObject(object,true).getSize(new Vector3())
 if(entry.name.endsWith('mic')){
  assert(size.y>.27&&size.y<.275&&size.x>.053&&size.x<.068)
  assert.equal(object.getObjectByName('Over_braid')?.count,64)
  assert.equal(object.getObjectByName('Under_braid')?.count,64)
 }else{
  assert(size.x>=1.45&&size.x<1.63&&size.z>2.05&&size.z<2.21)
  assert.equal(object.getObjectByName('Naturals')?.count,52)
  assert.equal(object.getObjectByName('Accidentals')?.count,36)
 }
 assert.equal(unique,entry.baseTriangles)
 console.log(entry.name,'base triangles',unique,'visible triangles including instances',rendered,'bounds (m)',size.toArray().map(n=>n.toFixed(3)))
 assert.equal(rendered,2500000)
 assert.equal(entry.triangles,rendered)
}
const soundtrack=data('stage/playlist.json'),motion=read('media/gestures.bin')
assert.equal(soundtrack.length,8)
assert(script.includes('media/gestures.bin?v='+sha(motion).slice(0,12)))
let offset=0
for(const [i,item]of soundtrack.entries()){
 assert.equal(item.file,'set-'+(i+1)+'.m4a')
 const bytes=read('media/'+item.file)
 assert.equal(sha(bytes),item.sha256)
 assert.equal(bytes.length,item.bytes)
 assert.equal(bytes.toString('ascii',4,8),'ftyp')
 assert.equal(item.offset,offset)
 assert(Math.abs(item.duration*12-item.frames)<2)
 assert(!page.includes(item.file))
 assert(bytes.indexOf('moov')>0&&bytes.indexOf('moov')<bytes.indexOf('mdat'))
 offset+=item.frames
}
assert.equal(motion.length,offset)
assert.equal(sha(read('media/santa.mp4')),'a0a670da0d8e5245a3d0451c3ed0abb8d36cb29eb05fad55260ff8a414a863f0')
assert(!page.match(/\bsrc=["']media\//))
assert(page.includes('id="tasteArea"')&&page.includes('id="oneBite"'))
assert(page.includes('id="setList"')&&page.includes('id="concertPanel"'))
assert(read('stage/index.html','utf8').includes('studio.js?v='+sha(read('stage/studio.js')).slice(0,12)))
console.log('PASS media checksums, fast-start AAC, 12 Hz gestures, on-demand delivery, viewer and game controls')
