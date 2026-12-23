// Post-build checks for the shared static distribution. No browser or network required.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {POP_MART_CATALOG} from './pop-catalog.js'
import {unzip} from './unpack.js'

const read=path=>fs.readFileSync(path,'utf8')
const page=read('index.html'),boot=read('flight.js')
const hash=path=>createHash('sha256').update(fs.readFileSync(path)).digest('hex')
const ref=path=>path+'?v='+hash(path).slice(0,12)
assert(page.includes('src="'+ref('flight.js')+'"'),'The launch script does not match this build')
assert(!page.includes('id="meshFile"'),'A public game must never ask for a local model')
for(const path of ['fabrics.js','weave.js','music.mp3','packaging/08.jpg']){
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
assert(page.includes(ref('clouds4k.jpg'))&&!page.includes('as="fetch" crossorigin="anonymous" fetchpriority="low"'))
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
console.log('PASS delivery, versioned helpers, bookmarks, 32 on-demand scene files and fallback gzip')
