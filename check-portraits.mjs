// Run from the checkout. The optional export path can live on a different
// drive. Keep uncompressed production masters outside the web distribution.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {exportMesh} from './portrait-export.mjs'
import {assemble} from './assemble.js'
import {decodePortrait,unpackViews} from './decode-pendant.js'
import {faceCount,groom,portraitFaces} from './loom.js'
import {POP_MART_CATALOG as items} from './pop-catalog.js'
import cabin from './cabin-detail.json' with {type:'json'}
import {Group} from 'three'
import {rigPendant,releaseRig} from './pop-rig.js'

const asBytes=buf=>buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength)
const args=process.argv.slice(2)
const option=k=>args.includes(k)?args[args.indexOf(k)+1]:null
const out=option('--export'),animated=option('--animated'),test=new RegExp(option('--only')||'.')
const summary=[]
function verify({json,views},base){
 const info=json.asset.extras
 assert.equal(info.base,base)
 assert.equal(faceCount(json),portraitFaces)
 assert.equal(json.meshes.flatMap(m=>m.primitives).reduce((s,p)=>s+json.accessors[p.indices].count/3,0),portraitFaces)
 let faces=0,locks=0,fittings=0
 for(const m of json.meshes)for(const p of m.primitives){
  if(!p.extras?.cutPile&&!p.extras?.windLoop)continue
  const acc=json.accessors[p.attributes.POSITION],indices=json.accessors[p.indices]
  const pos=new Float32Array(views[acc.bufferView])
  const idx=new Uint16Array(views[indices.bufferView])
  assert.equal(idx.length,indices.count)
  assert.equal(acc.count*3,pos.length)
  assert(acc.count<=65535)
  if(p.attributes.WEIGHTS_0!=null){
   const ws=new Uint8Array(views[json.accessors[p.attributes.WEIGHTS_0].bufferView])
   for(let j=0;j<ws.length;j+=4)if(ws[j]+ws[j+1]+ws[j+2]+ws[j+3]!==255)throw Error('broken skin')
  }
  for(let i=0;i<idx.length;i+=3){
   const a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3
   const dx=pos[b]-pos[a],dy=pos[b+1]-pos[a+1],dz=pos[b+2]-pos[a+2]
   const ex=pos[c]-pos[a],ey=pos[c+1]-pos[a+1],ez=pos[c+2]-pos[a+2]
   const x=dy*ez-dz*ey,y=dz*ex-dx*ez,z=dx*ey-dy*ex
   const area=x*x+y*y+z*z
   if(!(area>0&&Number.isFinite(area)))throw Error('invalid added surface at '+i)
  }
  faces+=indices.count/3
  if(p.extras.windLoop)fittings+=indices.count/3
  else locks+=acc.count/10
 }
 assert.equal(faces,portraitFaces-base)
 assert.equal(locks,info.locks)
 assert.equal(fittings,info.fittings||0)
 return locks
}

async function checkSkin(asset,entry){
 const {scene}=await assemble(asset)
 const model=new Group()
 model.userData.popEntry=entry
 model.add(scene)
 const rig=rigPendant(model)
 rig.pose({turn:.22,arms:.24,lift:.31,lean:.11,ear:.21},.016)
 rig.skeleton.update()
 let count=0
 model.traverse(o=>{
  if(!o.isMesh)return
  assert(o.isSkinnedMesh&&o.skeleton===rig.skeleton)
  const g=o.geometry,ws=g.attributes.skinWeight.array
  for(let i=0;i<ws.length;i+=4)if(ws[i]+ws[i+1]!==255||ws[i+2]||ws[i+3])throw Error('two-bone shader mismatch')
  count+=g.index.count/3
  g.dispose();o.material.dispose()
 })
 assert.equal(count,portraitFaces)
 releaseRig(model)
}
function bake({json,views},name){
 const aligned=n=>(n+3)&~3
 // The output is a standalone GLB (no Meshopt decoder needed).
 const id=name.startsWith('crew-')?Number(name.slice(-2)):-1
 exportMesh({json,views},id>=16&&id<=22?id:null)
 let bytes=0
 json.bufferViews.forEach((v,i)=>{
  delete v.extensions
  v.buffer=0;v.byteOffset=bytes;v.byteLength=views[i].byteLength
  bytes+=aligned(v.byteLength)
 })
 json.buffers=[{byteLength:bytes}]
 const text=Buffer.from(JSON.stringify(json)),size=aligned(text.length)
 const head=Buffer.alloc(size+28,32)
 ;[0x46546c67,2,head.length+bytes,size,0x4e4f534a].forEach((n,i)=>head.writeUInt32LE(n,i*4))
 text.copy(head,20)
 head.writeUInt32LE(bytes,20+size);head.writeUInt32LE(0x004e4942,24+size)
 fs.mkdirSync(out,{recursive:true})
 const file=path.join(out,name+'.glb')
 const fd=fs.openSync(file,'w'),sha=createHash('sha256')
 function append(b){fs.writeFileSync(fd,b);sha.update(b)}
 try{
  append(head)
  for(const v of views){
   append(Buffer.from(v))
   if(v.byteLength%4)append(Buffer.alloc(4-v.byteLength%4))
  }
 }finally{fs.closeSync(fd)}
 assert.equal(fs.statSync(file).size,head.length+bytes)
 return {file:path.basename(file),bytes:bytes+head.length,sha256:sha.digest('hex'),animations:json.animations?.length||0}
}
for(const e of [...items,...cabin.map(a=>({id:'crew-'+String(a.id).padStart(2,'0'),detail:a,cabin:a.id,triangles:a.triangles}))]){
 if(!test.test(e.id))continue
 const b=fs.readFileSync(e.detail.file)
 assert.equal(createHash('sha256').update(b).digest('hex'),e.detail.sha256)
 const t=performance.now()
 let ready=await decodePortrait(asBytes(b),e)
 const ms=Math.round(performance.now()-t)
 const locks=verify(ready,e.detail.triangles)
 if(e.cabin!=null&&(e.cabin<16||e.cabin===23||e.cabin===24)){
  for(const mesh of ready.json.meshes)for(const p of mesh.primitives){
   const a=ready.json.accessors[p.attributes.WEIGHTS_0]
   const w=new Uint8Array(ready.views[a.bufferView],a.byteOffset||0,a.count*4)
   for(let i=0;i<w.length;i+=4)if(w[i]!==255||w[i+1]||w[i+2]||w[i+3])throw Error('Rigid joint mismatch '+e.id)
  }
 }
 if(e.index)await checkSkin(ready,e)
 const row={id:e.id,cn:e.cn,base:e.detail.triangles,locks,fittings:ready.json.asset.extras.fittings||0,faces:portraitFaces,workerMs:ms,
  geometryBytes:ready.views.reduce((s,v)=>s+v.byteLength,0)}
 if(out){
  if(animated&&e.index){
   const fn=fs.readdirSync(animated).find(f=>f.startsWith(String(e.index).padStart(2,'0')+'_')&&f.endsWith('.glb'))
   const data=await unpackViews(asBytes(fs.readFileSync(path.join(animated,fn))))
   assert.equal(data.json.nodes[0].extras.gameId,e.id)
   assert.equal(data.json.animations.length,6)
   ready=await groom(data,13001+e.index)
   verify(ready,e.detail.triangles)
  }
  Object.assign(row,bake(ready,e.id))
 }
 console.log(e.id,row.base,'+',row.locks,'locks',row.faces,ms+'ms',Math.ceil(row.geometryBytes/1048576)+'MiB')
 summary.push(row)
}
assert(summary.length>0)
if(out)fs.writeFileSync(path.join(out,'models.json'),JSON.stringify(summary,null,2)+'\n')
console.log('Verified',summary.length,'models at',portraitFaces,'triangles each.')
