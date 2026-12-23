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
for(const path of ['fabrics.js','weave.js','starburst.js','music.mp3']){
 assert(boot.includes(ref(path)),path+' is not versioned with its content')
 assert(!page.includes(ref(path)),path+' should be loaded by the game')
}
for(const path of ['星夜号·轻量版.html','星夜号·圣诞飞船.html']){
 const bookmark=read(path)
 assert(bookmark.includes('location.replace(')&&bookmark.includes('location.search'),path)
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

// Exercise the WebView fallback against the exact compressed payload.
const raw=fs.readFileSync(POP_MART_CATALOG[0].detail.file)
const native=globalThis.DecompressionStream
try{
 globalThis.DecompressionStream=undefined
 const buffer=raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength)
 assert(Buffer.from(await unzip(buffer)).equals(gunzipSync(raw)),'WebView gzip mismatch')
}finally{globalThis.DecompressionStream=native}
console.log('PASS delivery, versioned helpers, bookmarks, 32 on-demand scene files and fallback gzip')
