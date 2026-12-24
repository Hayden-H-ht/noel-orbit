// Post-build checks for the shared static distribution. No browser or network required.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
import {runInNewContext} from 'node:vm'
import {bundle} from './build.mjs'
import {gunzipSync} from 'node:zlib'
import {POP_MART_CATALOG} from './pop-catalog.js'
import {unzip} from './unpack.js'

const read=path=>fs.readFileSync(path,'utf8')
const page=read('index.html'),boot=read('flight.js')
const hash=path=>createHash('sha256').update(fs.readFileSync(path)).digest('hex')
const ref=path=>path+'?v='+hash(path).slice(0,12)
assert(page.includes('src="'+ref('flight.js')+'"'),'The launch script does not match this build')
assert(!page.includes('id="meshFile"'),'A public game must never ask for a local model')
assert(page.includes(ref('hull.js')),'The cabin worker must match the public script')
const film=page.match(/<dialog id="christmasFilm"[\s\S]*?<\/dialog>/)?.[0]
assert(film?.includes('id="filmClose"')&&film.includes('id="playAgain"'))
assert(!/<a\b|原作/.test(film),'No attribution overlay in the cinema controls')
const manifest=JSON.parse(read('sky/manifest.json'))
const filters=JSON.parse(read('sky/mip7.json'))
const routes=JSON.parse(boot.match(/^window\.noelSky=({.*?});/)[1])
assert.equal(Object.keys(routes).length,3)
for(const [source,{source:digest,tiles}] of Object.entries(manifest)){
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
 let x=0
 for(const tile of tiles.slice().sort((a,b)=>a.x-b.x)){
  assert.equal(tile.x,x,source+' has a gap or overlap')
  x+=tile.width
 }
 assert.equal(x,tiles.length===1?2048:4096)
 if(tiles.length>1){
  assert.deepEqual([tiles[0].x,tiles[0].width],[1536,2048])
  assert.equal(filters[source].source,digest)
  assert.equal(route[0].filter,filters[source].pixels)
  assert.equal(Buffer.from(route[0].filter,'base64').length,source==='clouds4k.jpg'?512:1536)
 }
}
assert(boot.includes(ref('fabrics.js'))&&page.includes(ref('fabrics.js')),'Share the same fabric worker during and after boarding')
assert(page.indexOf(ref('fabrics.js'))<page.indexOf('src="'+ref('flight.js')+'"'),'Start the pantry before scene initialization')
for(const path of ['weave.js','music.mp3','packaging/08.jpg']){
 assert(boot.includes(ref(path)),path+' is not versioned with its content')
 assert(!page.includes(ref(path)),path+' should be loaded by the game')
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
 assert(!page.includes(ref(file)),file+' must not compete with the launch script')
}
const firstMaps=JSON.parse(boot.match(/for\(const path of (\[.*?\])\)\{jobs\.set/)[1])
assert.equal(new Set(firstMaps).size,firstMaps.length,'Do not download a launch map twice')
for(const [source,parts] of Object.entries(routes)){
 assert(firstMaps.includes(parts[0].url),'The visible map must start loading with the cabin')
 assert(!firstMaps.includes(source),'Only fall back to the whole map on error')
 assert(parts.slice(1).every(p=>!firstMaps.includes(p.url)),'The rear must wait for the first frame')
}
assert(firstMaps.includes(ref('moon2k.jpg')))
for(let i=1;i<=8;i++)assert(firstMaps.includes(ref('packaging/0'+i+'.jpg')))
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
 XMLHttpRequest:Inbox,Blob,crypto,DOMException,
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
