// Post-build checks for the shared static distribution. No browser or network required.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
import {runInNewContext} from 'node:vm'
import {replica,idleLimit,imageBytes} from './delivery-route.js'
import {bundle} from './build.mjs'
import {transformSync} from 'esbuild'
import {gunzipSync} from 'node:zlib'
import {POP_MART_CATALOG} from './pop-catalog.js'
import {unzip} from './unpack.js'
import * as T from 'three'
import {clipHull,hullBounds} from './hull-view.js'
import {skyLayout,planet} from './sky-layout.js'

const read=path=>fs.readFileSync(path,'utf8')
const page=read('index.html'),boot=read('flight.js')
const hash=path=>createHash('sha256').update(fs.readFileSync(path)).digest('hex')
const ref=path=>path+'?v='+hash(path).slice(0,12)
const main='<script data-build="'+ref('flight.js')+'">'+boot+'</script>'
assert(page.includes(main),'The launch script does not match this build')
const head=page.slice(0,page.indexOf('<style>'))
assert(!page.includes('src="flight.js'),'Do not request the inline game twice')
assert(!page.includes('id="meshFile"'),'A public game must never ask for a local model')
assert(page.includes(ref('hull.js')),'The cabin worker must match the public script')
const film=page.match(/<dialog id="christmasFilm"[\s\S]*?<\/dialog>/)?.[0]
assert(film?.includes('id="filmClose"')&&film.includes('id="playAgain"'))
assert(!/<a\b|原作/.test(film),'No attribution overlay in the cinema controls')
// Verify the worker payload after an actual ownership transfer, including
// the stitch, index order and UVs of the three full-size spheres.
{
 const layout=skyLayout()
 const transfers=[]
 for(const group of [...layout.layers,layout.dust,layout.chart,layout.earth,layout.air,layout.moon]){
  for(const array of Object.values(group))if(ArrayBuffer.isView(array))transfers.push(array.buffer)
 }
 const received=structuredClone(layout,{transfer:transfers})
 assert.deepEqual(received.layers.map(layer=>layer.a.length/3),[12500,3100,450])
 assert.equal(received.dust.p.length,21700*3)
 assert.equal(received.draws,2*(12500+3100+450)+8*21700)
 for(const [name,radius,width]of [['earth',49,144],['air',52.4,144],['moon',4.16,128]]){
  const expected=new T.SphereGeometry(radius,width,96),actual=planet(received[name])
  expected.computeBoundingSphere()
  for(const key of ['position','normal','uv'])assert.deepEqual(actual.attributes[key].array,expected.attributes[key].array)
  assert.deepEqual(actual.index.array,expected.index.array)
  assert(actual.boundingSphere.equals(expected.boundingSphere))
 }
}
const manifest=JSON.parse(read('sky/manifest.json'))
const filters=JSON.parse(read('sky/filter.json'))
const routes=JSON.parse(boot.match(/^window\.noelSky=({.*?});/)[1])
assert.equal(Object.keys(routes).length,4)
for(const [source,{source:digest,tiles,width}] of Object.entries(manifest)){
 assert.equal(hash(source),digest,source)
 const route=routes[ref(source)]
 assert.equal(route?.length,tiles.length)
 for(const [i,part] of tiles.entries()){
  assert.equal(hash(part.file),part.sha256,part.file)
  assert.equal(fs.statSync(part.file).size,part.bytes)
  assert.equal(route[i].url,ref(part.file))
  assert.equal(route[i].x,part.x)
  assert.equal(route[i].width,part.width)
 }
 if(tiles.length>1){
  assert.equal(width,['moon2k.jpg','earth_lights_2048.png'].includes(source)?2048:4096)
  const cell=64,cols=width/cell,grid=new Uint8Array(cols*cols/2)
  for(const [i,part] of tiles.entries()){
   assert.deepEqual(route[i].areas,part.areas)
   assert.equal(route[i].size,width)
   assert.equal(route[i].height,part.height)
   assert.equal(route[i].y,part.y)
   for(const [x,y,w,h] of part.areas){
    assert([x,y,w,h].every(n=>Number.isInteger(n/cell)))
    assert(x>=0&&y>=0&&w>0&&h>0&&x+w<=width&&y+h<=width/2)
    assert(x>=part.x&&y>=part.y&&x+w<=part.x+part.width&&y+h<=part.y+part.height)
    for(let row=y/cell;row<(y+h)/cell;row++)for(let col=x/cell;col<(x+w)/cell;col++)
     assert.equal(grid[row*cols+col]++,0,source+' tile overlap')
   }
  }
  assert(grid.every(n=>n===1),source+' missing full-resolution texels')
  assert.equal(filters[source].source,digest)
  assert.equal(route[0].filter,filters[source].pixels)
  assert.equal(Buffer.from(route[0].filter,'base64').length,source==='clouds4k.jpg'?2048:6144)
 }
}
// Every byte in the packs must come from its versioned original.
const payload=head.match(/\}\)\((\[\[.*?\]\],\[\[.*?\]\]),\(function replica\(/)
assert(payload,'Missing streaming texture manifest')
const [jobs,groups]=JSON.parse('['+payload[1]+']')
const sw=read('boarding-sw.js').trim().split('\n')
const offline=JSON.parse(sw.at(-2).slice(3,-1))
const gaps=JSON.parse(sw.at(-1).slice(0,-1))
const blocks=[...page.matchAll(/<(script|style)(?: [^>]+)?>([\s\S]*?)<\/\1>/g)].map(m=>m[2])
assert.equal(blocks.length,5)
assert.equal(gaps.map(([gap,len],i)=>{
 const body=blocks[i]||''
 assert.equal(Buffer.byteLength(body),len)
 return gap+body
}).join(''),page)
assert.deepEqual(offline,[['./',hash('index.html')],...groups.map(([url])=>[url,hash(url.split('?')[0])])],
 'The recovery worker must pin exactly this launch and these packs')
assert.equal(jobs.length,12)
assert.equal(groups.length,3)
const seen=new Set()
for(const [url,order]of groups){
 const path=url.split('?')[0],bytes=fs.readFileSync(path)
 assert.equal(url,ref(path))
 let start=0
 for(const [index,size,type]of order){
  assert(!seen.has(index))
  seen.add(index)
  const [original,canvas,sha]=jobs[index],file=original.split('?')[0]
  assert.equal(sha,hash(file))
  assert.equal(original,ref(file))
  assert.equal(type,file.endsWith('.webp')?'image/webp':'image/jpeg')
  assert.equal(canvas,/-face\.(jpg|webp)$/.test(file))
  assert.deepEqual(bytes.subarray(start,start+size),fs.readFileSync(file))
  start+=size
 }
 assert.equal(start,bytes.length)
}
assert.equal(seen.size,jobs.length)
// Run the actual worker decoder with arbitrary chunk boundaries, then
// break each transfer mid-image and verify only missing files are fetched.
const workerSource=head.slice(head.indexOf(' async function request(path,flipY,blob,'),head.indexOf(' const waiting=new Map()'))
for(const split of [false,true]){
 const replies=new Map(),requests=[]
 const expected=split?groups.flatMap(([,order])=>order.slice(1).map(([i])=>jobs[i][0])):[]
 const mock=async path=>{
  const [name]=path.split('?')
  const bytes=fs.readFileSync(name)
  requests.push(path)
  if(!name.endsWith('.bin'))return new Response(bytes)
  const group=groups.find(([url])=>url===path)
  const size=split?group[1][0][1]+13:bytes.length
  let start=0
  return new Response(new ReadableStream({pull(ctrl){
   if(start>=size){ctrl.close();return}
   const next=Math.min(size,start+31783)
   ctrl.enqueue(bytes.subarray(start,next));start=next
  }}))
 }
 let resolve
 const promise=new Promise(done=>{resolve=done})
 const receive=runInNewContext([idleLimit,imageBytes,workerSource,'receive'].join(';'),{Blob,performance,DOMException,setTimeout,clearTimeout,AbortController,fetch:mock,postMessage([path,blob]){
  replies.set(path,blob)
  if(replies.size===jobs.length)resolve()
 }})
 receive({data:{files:jobs.map(([path,canvas,hash])=>[path,canvas,'',hash]),groups}})
 let timer
 try{
  await Promise.race([promise,new Promise((_,fail)=>{timer=setTimeout(()=>fail(Error('Missing launch images')),5000)})])
 }finally{clearTimeout(timer)}
 assert.deepEqual(requests.sort(),[...groups.map(([url])=>url),...expected].sort())
 for(const [url]of jobs){
  const pixels=Buffer.from(await replies.get(url).arrayBuffer())
  assert(pixels.equals(fs.readFileSync(url.split('?')[0])),url)
 }
}
// Exercise the exact same sources used in the launch worker, including a
// transient failure, an untrusted mirror response and an idle stream.
{
 const site='https://hayden-h-ht.github.io/noel-orbit/'
 const context={location:{href:site},performance,crypto,Blob,AbortController,DOMException,setTimeout,clearTimeout}
 const api=runInNewContext([replica,idleLimit,imageBytes,'({replica,idleLimit,imageBytes})'].join(';'),context)
 const root=api.replica()
 assert.match(root,/^https:\/\/cdn\.jsdelivr\.net\/gh\/Hayden-H-ht\/noel-orbit@[a-f0-9]{40}\/$/)
 context.location.href=site.replace('noel-orbit/','other/')
 assert.equal(api.replica(),'')
 const name='packaging/01.jpg',url=ref(name),backup=root+name,bytes=fs.readFileSync(name)
 for(const damaged of [false,true]){
  const calls=[]
  context.fetch=async path=>{
   calls.push(path)
   if(path===backup)return new Response(damaged?bytes.subarray(0,350):bytes)
   return new Response(bytes)
  }
  const recovered=await api.imageBytes(url,backup,hash(name),true)
  assert.deepEqual(calls,damaged?[backup,url]:[backup])
  assert(bytes.equals(Buffer.from(await recovered.arrayBuffer())))
 }
 // Recover only the missing suffix from the source image. Check the
 // range and every byte before accepting a shortened or merged body.
 for(const mode of ['resume','bad range','bad tail','bad head','no range']){
  const n=bytes.length,start=Math.floor(n*.41),calls=[]
  const head=mode==='bad head'?Buffer.alloc(start):bytes.subarray(0,start)
  context.fetch=async(path,{headers})=>{
   calls.push([path,headers.Range])
   if(!headers.Range||mode==='no range')return new Response(bytes)
   const tail=mode==='bad tail'?Buffer.alloc(n-start):bytes.subarray(start)
   return new Response(tail,{status:206,headers:{'Content-Range':'bytes '+(mode==='bad range'?1:start)+'-'+(n-1)+'/'+n}})
  }
  const blob=await api.imageBytes(url,backup,hash(name),true,{head:new Blob([head]),size:n,type:'image/jpeg'})
  assert(bytes.equals(Buffer.from(await blob.arrayBuffer())))
  const expected=[[url,'bytes='+start+'-']]
  if(mode.startsWith('bad'))expected.push([backup,undefined])
  assert.deepEqual(calls,expected)
 }
 // Advance a fake clock. Healthy slow downloads run indefinitely, a
 // silence aborts, and user cancellation wins over failover.
 let now=0,timer
 context.performance={now:()=>now}
 context.setTimeout=fn=>(timer=fn)
 context.clearTimeout=()=>{timer=null}
 const guard=api.idleLimit(null,4000)
 for(let i=0;i<5;i++){
  now+=3200
  guard.pulse()
  timer()
  assert(!guard.signal.aborted)
 }
 now+=4001;timer()
 assert.equal(guard.signal.reason.name,'TimeoutError')
 guard.close()
 assert.equal(timer,null)
 const user=new AbortController(),manual=api.idleLimit(user.signal,2000)
 user.abort()
 assert.equal(manual.signal.reason.name,'AbortError')
 manual.close()
}
assert(boot.includes(ref('fabrics.js'))&&page.includes(ref('fabrics.js')),'Share the same fabric worker during and after boarding')
assert(head.includes(ref('fabrics.js'))&&head.includes(ref('hull.js')),'Start the pantry and cabin while streaming the page')
const packed=JSON.parse(head.match(/\}\)\(\.\.\.(\[.*?\])\)<\/script>/)[1])
for(const [i,name]of ['hull.js','fabrics.js'].entries()){
 assert.equal(packed[i],ref(name))
 assert.equal(packed[i+2],read(name),'The embedded worker must match its fallback')
}
{
 const value=JSON.stringify(read('weave.js'))
 const {code}=transformSync('worker='+value,{target:'es2022',charset:'utf8',minify:true})
 assert(boot.includes(code.trim().slice('worker='.length,-1)),'Missing matching bundled gift decoder')
}
for(const path of ['weave.js','music.mp3','packaging/08.jpg']){
 assert(boot.includes(ref(path)),path+' is not versioned with its content')
 if(!path.startsWith('packaging'))assert(!head.includes(ref(path)),path+' should be loaded by the game')
}
for(const path of ['星夜号·轻量版.html','星夜号·圣诞飞船.html']){
 const bookmark=read(path)
 assert(bookmark.includes('location.replace(')&&bookmark.includes('location.search'),path)
}

assert(!boot.includes('starburst.js'),'Gift bursts must be ready on first touch')
assert(!page.includes('id="tearOpen"')&&page.includes('id="ripGuide"'),'Manual tearing')
const folder='POP MART五视图/全系列/'
const shelf=read(folder+'模型索引.html')
const art=read(folder+'星夜号·模型图鉴.html')
for(const markup of [page,shelf,art,read('stage/index.html')]){
 const ui=markup.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<[^>]+>/g,'')
 assert(!/(?:250|200)\s*万\s*面|2,[05]00,000|完整版|轻量版/.test(ui),'Keep technical labels out of play')
}
for(const id of ['renderInfo','palDetail','handQuality'])assert(!page.includes('id="'+id+'"'))
const catalog=JSON.parse(art.match(/const data=(\[.*?\]),names=/)[1])
assert.equal(catalog.length,85)
assert.equal(new Set(catalog.map(x=>x.key)).size,85)
assert(art.includes('href="../../性能与验收.html"')&&art.includes('href="模型索引.html"'))
assert(read('性能与验收.html').includes('href="POP%20MART五视图/全系列/data/模型清单-250万面.json"'))
assert(fs.statSync(folder+'data/模型清单-250万面.json').size>0)
for(const item of catalog){
 const part=item.key.startsWith('crew-')?'cabin-detail/'+item.key.slice(5):'detail/'+item.key
 const file=part+'.glb.gz'
 assert.equal(item.url,'../../'+(item.s<=9?'?boxes='+item.s:''))
 assert.equal(item.download,'../../'+file)
 assert.equal(item.downloadSize,fs.statSync(file).size)
 assert.equal(item.downloadSHA256,hash(file))
 for(let v=0;v<5;v++)assert(fs.statSync(folder+'五视图/'+item.key+'-'+v+'.webp').size>0)
}
for(let i=1;i<=9;i++){
 const image='packaging/0'+i+(i===9?'.webp':'.jpg')
 assert(shelf.includes('href="../../?boxes='+i+'"')&&shelf.includes('src="../../'+image+'"'),image)
 assert(fs.statSync(image).size>1000)
}
for(const [,path] of shelf.matchAll(/href="(output\/pdf\/[^"]+\.pdf)"/g)){
 assert(fs.statSync(folder+path).size>1000,path)
 assert(!boot.includes(path)&&!page.includes(path),'Catalog pages must stay off the game critical path')
}
assert(!boot.includes('packaging/09.webp')&&!page.includes('packaging/09.webp'))
for(const file of ['clouds4k.jpg','earth4k.jpg','earth_lights_2048.png','moon2k.jpg']){
 assert(boot.includes(ref(file)),file+' must have a versioned fetch')
 assert(!head.includes(ref(file)),file+' is a fallback only')
}
const firstJobs=jobs
const firstMaps=firstJobs.map(([url])=>url)
assert.equal(firstMaps.length,12)
for(const [url,canvas] of firstJobs){
 const route=Object.values(routes).find(tiles=>tiles[0].url===url)
 assert.equal(canvas,!!(route?.length>1))
}
assert.equal(new Set(firstMaps).size,firstMaps.length,'Do not download a launch map twice')
for(const [source,parts] of Object.entries(routes)){
 assert(firstMaps.includes(parts[0].url),'The visible map must start loading with the cabin')
 assert(!firstMaps.includes(source),'Only fall back to the whole map on error')
 assert(parts.slice(1).every(p=>!firstMaps.includes(p.url)),'The rear must wait for the first frame')
}
assert(firstMaps.includes(ref('sky/moon2k-face.jpg')))
for(let i=1;i<=8;i++)assert(firstMaps.includes(ref('packaging/0'+i+'.jpg')))
// Off-screen ship sections may be clipped but never change a vertex,
// enter the picking path, or leak a partial range into the next view.
{
 const geom=new T.BufferGeometry(),positions=[],order=[]
 for(const center of [-46,0,46]){
  const first=positions.length/3
  positions.push(center-1,-1,0,center+1,-1,0,center,1,0)
  for(let i=0;i<2304;i++)order.push(first,first+1,first+2)
 }
 geom.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geom.setIndex(order)
 const wall=new T.Mesh(geom,new T.MeshPhongMaterial()),camera=new T.PerspectiveCamera(64,1,.025,850)
 clipHull(wall,hullBounds(wall))
 for(const [x,dist,start,count]of [[0,6,6912,6912],[-46,6,0,6912],[0,100,0,20736],[46,6,13824,6912],[200,6,20736,0]]){
  camera.position.set(x,0,dist);camera.updateMatrixWorld()
  wall.onBeforeRender(null,null,camera,geom)
  assert.deepEqual(geom.drawRange,{start,count})
  wall.onAfterRender(null,null,camera,geom)
  assert.deepEqual(geom.drawRange,{start:0,count:Infinity})
 }
 assert.deepEqual([...geom.index.array],order)
 assert.deepEqual([...geom.attributes.position.array],positions)
 // A gap between visible sections requires index byte offsets. Without
 // multi-draw, the full original strip is submitted, in either index type.
 for(const Index of [Uint16Array,Uint32Array]){
  const g=geom.clone()
  g.setIndex(new T.BufferAttribute(new Index(order.map(n=>n<3?n:n>5?n-3:n+3)),1))
  const test=new T.Mesh(g,wall.material)
  clipHull(test,hullBounds(test))
  camera.position.set(-23,0,45);camera.updateMatrixWorld()
  for(const multi of [true,false,true]){
   test.onBeforeRender(null,{shipCamera:camera,shipMulti:multi},camera,g)
   assert.deepEqual(g.drawRange,{start:0,count:20736})
   if(multi){
    const spans=test.shipSpans
    assert.equal(spans.length,2)
    assert.deepEqual([...spans.starts.slice(0,2)],[0,13824*Index.BYTES_PER_ELEMENT])
    assert.deepEqual([...spans.counts.slice(0,2)],[6912,6912])
   }else assert.equal(test.shipSpans,null)
   test.onAfterRender(null,null,camera,g)
   assert.equal(test.shipSpans,null)
   assert.deepEqual(g.drawRange,{start:0,count:Infinity})
  }
  g.dispose()
 }
 wall.material.transparent=true
 assert.equal(hullBounds(wall),undefined)
}
const oldFiles=[]
for(const folder of ['crew','stockings','wind']){
 for(const file of fs.readdirSync(folder))if(file.endsWith('.glb'))oldFiles.push(folder+'/'+file)
}
assert.equal(oldFiles.length,32)
for(const path of oldFiles){
 const bytes=fs.readFileSync(path)
 assert(boot.includes(path)&&boot.includes(hash(path)),path+' missing from scene manifest')
 // A sample of 144 bytes catches accidental binary
 // imports even when esbuild uses base64 as its transport.
 assert(!boot.includes(bytes.subarray(600,744).toString('base64')),path+' is inline')
}

// Let the renderer prepare its shaders before the spruce worker replies.
// Uploading a placeholder here would reserve an immutable 1x1 allocation.
{
 const ready=[]
 let thread
 const lib=await bundle('surface.js',false,{globalName:'sheets',external:['./world.js','three']})
 const sheets=runInNewContext(lib+'\nsheets',{
  Worker:class{constructor(){thread=this}postMessage(){}},OffscreenCanvas:class{},
  setTimeout(){},clearTimeout(){},
  document:{createElement(){return {getContext(){return {transferFromImageBitmap(){}}}}}},
  require(name){
   if(name==='three')return T
   assert.equal(name,'./world.js')
   return {ready,texture:(w,h)=>new T.CanvasTexture({width:w,height:h})}
  }
 })
 const tex=sheets.surface('spruce',1024,1024,0)
 assert.equal(tex.version,0)
 assert.equal(tex.image,null)
 assert.equal(ready.length,1)
 thread.onmessage({data:{key:'spruce',bitmap:{width:1024,height:1024}}})
 assert.equal(await ready[0],tex)
 assert.equal(tex.version,1)
 assert.equal(tex.image.width,1024)
 assert.equal(tex.image.height,1024)
 assert.equal(tex.anisotropy,12)
 assert.equal(tex.colorSpace,T.SRGBColorSpace)
}
// Exercise the WebView fallback against the exact compressed payload.
const raw=fs.readFileSync(POP_MART_CATALOG[0].detail.file)
const native=globalThis.DecompressionStream
try{
 globalThis.DecompressionStream=undefined
 const buffer=raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength)
 assert(Buffer.from(await unzip(buffer)).equals(gunzipSync(raw)),'WebView gzip mismatch')
}finally{globalThis.DecompressionStream=native}
// Exercise the actual web loader in an isolated global with a miniature
// network. No fixtures, browser profile or Internet connection required.
const asset=POP_MART_CATALOG[0].detail,report=[]
let response=new Blob([raw]),abortCount=0,requested
class Inbox{
 open(method,url){assert.equal(method,'GET');requested=url}
 send(){
  queueMicrotask(()=>{
   if(this.aborted)return
   this.status=200;this.response=response
   this.onprogress({loaded:response.size/2,total:response.size})
   this.onload();this.onloadend()
  })
 }
 abort(){abortCount++;this.aborted=true;this.onabort();this.onloadend()}
}
let fallback=0
const environment={
 XMLHttpRequest:Inbox,Blob,crypto,DOMException,performance,setTimeout,clearTimeout,AbortController,
 fetch:async(url,config)=>{
  assert.equal(url,ref(asset.file))
  assert.equal(config.cache,fallback++?'force-cache':'reload')
  return new Response(raw)
 }
}
const lib=await bundle('model-bytes.js',false,{globalName:'wire'})
const wire=runInNewContext(lib+'\nwire',environment)
const readDetail=signal=>wire.readMesh(asset,'01-01',signal,n=>report.push(n),'force-cache',true)
const valid=await readDetail()
assert.equal(requested,ref(asset.file))
assert.equal(valid.blob,response)
assert.equal(valid.hash,asset.sha256)
assert.deepEqual(report,[.5])
response=new Blob([gunzipSync(raw)])
assert.equal((await readDetail()).hash,asset.rawSHA256)
const abort=new AbortController(),cancelled=readDetail(abort.signal)
abort.abort()
await assert.rejects(cancelled,{name:'AbortError'})
assert.equal(abortCount,1)
response=response.slice(0,300)
await assert.rejects(readDetail(),/模型文件大小不符/)
assert(Buffer.from(await readDetail()).equals(raw),'A failed transfer must retry with reload')
environment.XMLHttpRequest=undefined
assert(Buffer.from(await readDetail()).equals(raw),'Fetch fallback must keep the same compressed mesh')
assert.equal(fallback,2)
console.log('PASS 85 download links, 425 views, progress, cancellation, retry and expanded gzip')
console.log('PASS delivery, versioned helpers, bookmarks, 32 on-demand scene files and fallback gzip')

// The public transport can recover from a stalled primary without
// downloading both copies at once, including on a WebView without XHR.
{
 const site='https://hayden-h-ht.github.io/noel-orbit/'
 let clock=0,stalls=[],cancelled=0
 const env={...environment,location:{href:site},performance:{now:()=>clock}}
 env.setTimeout=fn=>{stalls.push(fn);return fn}
 env.clearTimeout=id=>{stalls=stalls.filter(x=>x!==id)}
 const calls=[]
 let blocked=true
 env.fetch=(url,{signal})=>{
  calls.push(url)
  if(blocked){
   blocked=false
   return new Promise((ok,fail)=>signal.addEventListener('abort',()=>{
    cancelled++
    fail(signal.reason)
   }))
  }
  return Promise.resolve(new Response(raw))
 }
 const api=runInNewContext(lib+'\nwire',env)
 const transfer=api.readMesh(asset,'01-01',null,()=>{},'force-cache',true)
 assert.deepEqual(calls,[ref(asset.file)])
 clock=6000;stalls[0]()
 assert(Buffer.from(await transfer).equals(raw))
 assert.equal(cancelled,1)
 assert.equal(calls.length,2)
 assert.ok(calls[1].startsWith('https://cdn.jsdelivr.net/gh/Hayden-H-ht/noel-orbit@'))
 assert.ok(calls[1].endsWith('/'+asset.file))
 assert.equal(stalls.length,0)
 const cancel=new AbortController()
 blocked=true
 const task=api.readMesh(asset,'01-01',cancel.signal,()=>{},'force-cache',true)
 cancel.abort()
 await assert.rejects(task,{name:'AbortError'})
 assert.equal(calls.length,3)
 assert.equal(stalls.length,0)
}
console.log('PASS progress watchdogs, verified CDN recovery and abort propagation')
