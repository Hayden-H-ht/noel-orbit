import fs from 'node:fs'
import {createHash} from 'node:crypto'
import path from 'node:path'
import {build} from 'esbuild'
import {boardingCache} from './boarding-cache.mjs'
import {replica,idleLimit,imageBytes} from './delivery-route.js'
import {shipRenderer} from './ship-renderer.mjs'
import {POP_MART_CATALOG} from './pop-catalog.js'

const digest=data=>createHash('sha256').update(data).digest('hex')
const shell=fs.readFileSync('shell.html','utf8')
const cabin=JSON.parse(fs.readFileSync('cabin-detail.json','utf8'))
const boxes=Array.from({length:8},(_,i)=>'packaging/0'+(i+1)+'.jpg')
const localArt=[...boxes,...POP_MART_CATALOG.map(m=>m.preview)]
const dataURI=file=>'data:'+(file.endsWith('.webp')?'image/webp':'image/jpeg')+';base64,'+fs.readFileSync(file).toString('base64')
async function buildWorker(entry='pendant-worker.js'){
 const result=await build({entryPoints:[entry],bundle:true,format:'iife',target:'es2022',
  minify:true,charset:'utf8',write:false,legalComments:'inline'})
 return result.outputFiles[0].text
}
async function buildCabinWorker(){
 // Materials already produced by the fabric worker are shared by name.
 // The builder only needs a distinct identity for each of these maps.
 const result=await build({entryPoints:['cabin-worker.js'],bundle:true,format:'iife',target:'es2022',
  minify:true,charset:'utf8',write:false,legalComments:'inline',loader:{'.jpg':'empty','.png':'empty'},
  plugins:[{name:'hull-surfaces',setup(api){
   api.onLoad({filter:/[/\\]surface\.js$/},()=>({contents:
    'import {Texture} from "three";export function surface(...recipe){const t=new Texture();t.userData.recipe=recipe;return t}',
    resolveDir:process.cwd()}))
  }}]})
 return result.outputFiles[0].text
}
function startCabin(url,surfaceURL,hullSource,fabricSource){
 // Each worker is in the compressed response. Start it without another
 // connection or cache lookup. Retain regular URLs for restrictive clients.
 function thread(path,source,name){
  if(source){
   let href
   try{
    href=URL.createObjectURL(new Blob([source],{type:'text/javascript'}))
    const worker=new Worker(href,{name})
    const release=()=>{if(href){URL.revokeObjectURL(href);href=null}}
    worker.addEventListener('message',release,{once:true})
    worker.addEventListener('error',release,{once:true})
    setTimeout(release,12000)
    return worker
   }catch{if(href)URL.revokeObjectURL(href)}
  }
  return new Worker(path,{name})
 }
 if(!window.Worker||!window.OffscreenCanvas||!/^https?:$/.test(location.protocol))return
 window.noelCabin=new Promise(resolve=>{
  let w,settled=false
  const done=data=>{
   if(settled)return
   settled=true
   clearTimeout(timer)
   if(!data||data.error){w?.terminate();resolve(null);return}
   // Keep the same worker for the tree. A stalled page must never leave
   // a spare thread running if main failed to start.
   const idle=setTimeout(()=>w.terminate(),30000)
   resolve({data,worker:w,idle})
  }
  const timer=setTimeout(()=>done(null),9500)
  try{
   w=thread(url,hullSource,'星夜号 · 船舱装配')
   w.onmessage=({data})=>{
    if(data?.layout){
     if(window.noelCabin)window.noelCabin.layout=data.layout
    }else done(data)
   }
   w.onmessageerror=()=>done(null)
   w.onerror=e=>{e.preventDefault();done(null)}
  }catch{done(null)}
 })
 // These jobs are independent. Start the small fabric worker before the
 // large sky requests. The scene adopts it even if the first reply is
 // still in transit, so the pantry is generated and transferred just once.
 let initial
 function abandon(){
  if(!initial)return
  clearTimeout(initial.expiry)
  initial.worker.terminate()
  if(window.noelPantry===initial)delete window.noelPantry
 }
 try{
  const worker=thread(surfaceURL,fabricSource,'星夜号 · 船舱纹理')
  initial=window.noelPantry={worker,surfaceURL,expiry:setTimeout(abandon,30000)}
  worker.onmessage=({data})=>{initial.food=data.food||null}
  worker.onmessageerror=abandon
  worker.onerror=e=>{e.preventDefault();abandon()}
  worker.postMessage({key:'pantry',prime:true})
 }catch{abandon()}
}
// On a long-distance connection the HTML can be arriving for several
// hundred milliseconds. Stream the original artwork and decode each
// response independently during that time. No speculative model loads.
function loadMaps(files,groups,mirror,idleLimit,imageBytes){
 if(!window.fetch)return
 const jobs=window.noelMaps=new Map()
 async function request(path,flipY,blob,backup,hash,stalled,partial){
  try{
   if(!blob)blob=await imageBytes(path,backup,hash,stalled,partial)
   if(!blob)return null
   if(globalThis.createImageBitmap&&globalThis.ImageDecoder){
    try{
     const bitmap=await createImageBitmap(blob,{imageOrientation:flipY?'none':'flipY',premultiplyAlpha:'none'})
     return {bitmap,flipY}
    }catch{}
   }
   return blob
  }catch{return null}
 }
 // Three independent responses let the browser reuse the site's CDN
 // connection. As each original file arrives it goes straight into
 // decode, without a second copy or waiting for the rest of the pack.
 function receive({data:{files,groups,retain}}){
  let activity=performance.now()
  async function deliver(index,blob,stalled=false,partial){
   const [path,flipY,backup,hash]=files[index]
   const answer=await request(path,flipY,blob,backup,hash,stalled,partial)
   try{postMessage([path,answer],answer?.bitmap?[answer.bitmap]:[])}
   catch{answer?.bitmap?.close();postMessage([path,null])}
  }
  async function unpack(url,order){
   let cursor=0,reader,stalled=false,chunks=[],count=0
   const guard=idleLimit(null,2250)
   try{
    const response=await fetch(url,{priority:'low',credentials:'same-origin',signal:guard.signal})
    if(!response.ok)throw Error('Could not load launch pack')
    if(!response.body)return
    const length=Number(response.headers.get('Content-Length'))
    if(length&&!response.headers.has('Content-Encoding')&&
       length!==order.reduce((total,[,bytes])=>total+bytes,0))return
    reader=response.body.getReader()
    const copy=retain?[]:null
    while(cursor<order.length){
     const {value,done}=await reader.read()
     if(done)break
     guard.pulse()
     copy?.push(value)
     if(performance.now()-activity>6000){activity=performance.now();postMessage([])}
     for(let start=0;start<value.length&&cursor<order.length;){
      const [index,size,type]=order[cursor]
      const take=Math.min(size-count,value.length-start)
      chunks.push(value.subarray(start,start+take))
      count+=take;start+=take
      if(count===size){
       deliver(index,new Blob(chunks,{type}))
       cursor++;chunks=[];count=0
      }
     }
    }
    if(copy&&cursor===order.length)postMessage([null,{url,bytes:new Blob(copy)}])
   }catch{stalled=true}finally{
    guard.close()
    reader?.releaseLock()
    // Recover a truncated transfer from the ordinary, versioned files.
    // Never redownload a completed image or wait for a second full pack.
    if(count){
     const [index,size,type]=order[cursor++]
     deliver(index,null,stalled,{head:new Blob(chunks,{type}),size,type})
    }
    for(;cursor<order.length;cursor++)deliver(order[cursor][0],null,stalled)
   }
  }
  for(const [url,order]of groups)unpack(url,order)
 }
 const waiting=new Map()
 for(const [url,canvas,hash] of files){
  const path=new URL(url,document.baseURI).href
  jobs.set(url,new Promise(resolve=>waiting.set(path,{resolve,canvas,hash,backup:mirror&&mirror+url.split('?')[0]})))
 }
 let thread,href,timeout
 function close(){
  clearTimeout(timeout)
  thread?.terminate()
  if(href){URL.revokeObjectURL(href);href=null}
 }
 function retry(){
  close()
  for(const [path,{resolve,canvas,backup,hash}]of waiting)resolve(request(path,canvas,null,backup,hash))
  waiting.clear()
 }
 if(window.Worker&&window.ReadableStream&&/^https?:$/.test(location.protocol)){
  try{
   const js=[idleLimit,imageBytes,request].join(';')+';self.onmessage='+receive
   href=URL.createObjectURL(new Blob([js],{type:'text/javascript'}))
   thread=new Worker(href,{name:'星夜号 · 星图与包装'})
   // Some WebKit HTTP caches are not shared with installing service
   // workers. Pass the exact compressed file bodies by Blob reference.
   const retain=!window.ImageDecoder&&window.isSecureContext&&navigator.serviceWorker&&!navigator.serviceWorker.controller
   if(retain)window.noelPacks=new Map()
   thread.onmessage=({data:[path,data]})=>{
    if(!path&&data?.bytes){window.noelPacks?.set(data.url,data.bytes);return}
    if(!path){clearTimeout(timeout);timeout=setTimeout(retry,25000);return}
    const job=waiting.get(path)
    if(!job){data?.bitmap?.close();return}
    job.resolve(data)
    waiting.delete(path)
    if(!waiting.size)close()
   }
   thread.onmessageerror=retry
   thread.onerror=e=>{e.preventDefault();retry()}
   thread.postMessage({
    retain:!!retain,
    files:Array.from(waiting,([path,job])=>[path,job.canvas,job.backup,job.hash]),
    groups:groups.map(([src,order])=>[new URL(src,document.baseURI).href,order])
   })
   timeout=setTimeout(retry,25000)
   return
  }catch{}
 }
 retry()
}
function prepareCamera(){
 try{
  const canvas=document.getElementById('room')
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,powerPreference:'high-performance'})
  // Request the same capabilities as the renderer while the main
  // program is still arriving. First-time driver discovery can block.
  if(gl)for(const extension of ['KHR_parallel_shader_compile','EXT_color_buffer_float',
   'WEBGL_clip_cull_distance','OES_texture_float_linear','EXT_color_buffer_half_float',
   'WEBGL_multisampled_render_to_texture','WEBGL_render_shared_exponent',
   'EXT_texture_filter_anisotropic'])gl.getExtension(extension)
 }catch{}
}
function versioned(file){return file+'?v='+digest(fs.readFileSync(file)).slice(0,12)}
function skyFiles(){
 const manifest=JSON.parse(fs.readFileSync('sky/manifest.json','utf8'))
 const out={},mip=JSON.parse(fs.readFileSync('sky/filter.json','utf8'))
 for(const [source,item]of Object.entries(manifest)){
  if(digest(fs.readFileSync(source))!==item.source)throw Error('Rebuild sky tiles for '+source)
  out[versioned(source)]=item.tiles.map(({file,x,y,width,height,areas,sha256})=>{
   if(digest(fs.readFileSync(file))!==sha256)throw Error('Invalid sky tile '+file)
   return {url:versioned(file),x,y,width,height,areas,size:item.width,sha256}
  })
  if(item.tiles.length>1){
   if(mip[source]?.source!==item.source)throw Error('Missing filter reference for '+source)
   out[versioned(source)][0].filter=mip[source].pixels
  }
 }
 return out
}
// Concatenate existing files only. Keep the eight carton prints together
// so updating one never invalidates a cached sky, and vice versa.
function launchGroups(files){
 const group=(name,indices)=>{
  const path='sky/'+name+'.bin'
  const chunks=[],order=[]
  for(const i of indices){
   const src=files[i][0].split('?')[0]
   const data=fs.readFileSync(src)
   chunks.push(data)
   order.push([i,data.length,src.endsWith('.webp')?'image/webp':'image/jpeg'])
  }
  write(path,Buffer.concat(chunks))
  return [versioned(path),order]
 }
 return [group('earth',[0,1]),group('moon',[3,2]),group('cartons',boxes.map((_,i)=>4+i))]
}
function assets(offline,sidecars=false){
 return {name:'noel-assets',setup(api){
  api.onResolve({filter:/^noel:assets$/},()=>({path:'noel:assets',namespace:'noel'}))
  api.onLoad({filter:/.*/,namespace:'noel'},()=>{
   const surfaces=offline?'':versioned('fabrics.js')
   const decoder=offline?'':versioned('weave.js')
   // The decoder starts on a gift tap, without a separate round trip.
   // Keep the ordinary URL for pages where Blob workers are restricted.
   const weave=offline||sidecars?'':fs.readFileSync('weave.js','utf8')
   const urls=Object.fromEntries(localArt.map(f=>[f,offline?dataURI(f):f+'?v='+digest(fs.readFileSync(f)).slice(0,12)]))
   const imports=offline?POP_MART_CATALOG.map((m,i)=>"import m"+i+" from './"+m.scene.file+"'").join('\n'):''
   const lookup=offline?POP_MART_CATALOG.map((m,i)=>"'"+m.id+"':m"+i).join(','):''
   return {contents:imports+'\nexport const surfaceURL='+JSON.stringify(surfaces)+',decoderURL='+JSON.stringify(decoder)+',decoderSource='+JSON.stringify(weave)+',online='+String(!offline&&!sidecars)+', localLibrary='+String(sidecars)+', pictures='+JSON.stringify(urls)+', inline={'+lookup+'}',resolveDir:process.cwd()}
  })
  if(!offline){
   // Emit versioned descriptors so only the selected toys are fetched.
   // Offline builds still embed them and never depend on a local fetch.
   api.onLoad({filter:/\.glb$/},({path:file})=>{
    const bytes=fs.readFileSync(file)
    const meta={file:path.relative(process.cwd(),file).replaceAll('\\','/'),bytes:bytes.length,sha256:digest(bytes)}
    return {contents:'export default '+JSON.stringify(meta)}
   })
   // Large planet maps and the music keep their own browser cache.
   api.onLoad({filter:/\.(mp3|webp|jpg|png|gz|bin)$/},({path:file})=>{
    const ref=path.relative(process.cwd(),file).replaceAll('\\','/')+'?v='+digest(fs.readFileSync(file)).slice(0,12)
    return {contents:'export default '+JSON.stringify(ref)}
   })
  }
 }}
}
export async function bundle(file,offline=true,options={}){
 const {sidecars=false,...settings}=options
 const out=await build({entryPoints:[file],bundle:true,minify:true,charset:'utf8',format:'iife',plugins:!offline&&file==='play.js'?[shipRenderer,assets(offline,sidecars)]:[assets(offline,sidecars)],
   loader:{'.bin':'binary','.gz':'binary','.glb':'binary','.png':'dataurl','.jpg':'dataurl','.mp3':'dataurl','.webp':'dataurl'},
   write:false,legalComments:'inline',target:'es2022',...settings})
 return out.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
}
function verify(){
 for(const m of POP_MART_CATALOG){
  for(const x of [m.scene,m.detail,{file:m.preview,sha256:m.previewSHA256}]){
   if(digest(fs.readFileSync(x.file))!==x.sha256)throw Error('文件校验未通过 '+x.file)
  }
  if(m.detail.triangles!==2000000||m.masterFaces!==2000000)throw Error(m.id)
 }
 for(const f of boxes)fs.accessSync(f)
 if(cabin.length!==32)throw Error('船员高清资料缺失')
 for(const [i,m] of cabin.entries()){
  if(i!==m.id||digest(fs.readFileSync(m.file))!==m.sha256)throw Error('原版文件校验未通过 '+m.file)
 }
}
function licenses(){
 const text=['three','@sparkjsdev/spark'].map(name=>name+'\n'+fs.readFileSync('node_modules/'+name+'/LICENSE','utf8')).join('\n')
 return '\n<!--\n'+text+'\nfflate 0.8.2 (Three.js add-ons)\n'+fs.readFileSync('fflate-LICENSE.txt','utf8')+'\nMeshoptimizer decoder\n'+fs.readFileSync('wind/LICENSE.txt','utf8')+'\nCity lights from https://threejs.org/examples/textures/planets/\nMoon 2K, Earth day & clouds adapted from Solar System Scope https://www.solarsystemscope.com/textures/ (CC BY 4.0 https://creativecommons.org/licenses/by/4.0/) Earth textures downsampled to 4K.\n-->\n'
}
function write(file,contents){
 fs.writeFileSync(file+'.part',contents)
 fs.renameSync(file+'.part',file)
 console.log(file,fs.statSync(file).size)
}
// An optional local-only folder. Chrome cannot fetch siblings of file:// pages.
// Load a selected, integrity-checked model via a relative script, with no server.
async function library(folder){
 if(!folder||folder.startsWith('-'))throw Error('请指定本地收藏册文件夹')
 const out=path.resolve(folder),resources=path.join(out,'viewer')
 if(out===process.cwd())throw Error('请选择单独的收藏册文件夹')
 fs.mkdirSync(resources,{recursive:true})
 for(const m of POP_MART_CATALOG){
  const data=fs.readFileSync(m.detail.file)
  write(path.join(resources,m.id+'.js'),'document.currentScript.payload="'+data.toString('base64')+'"\n')
 }
 for(const item of cabin){
  const data=fs.readFileSync(item.file)
  write(path.join(resources,'crew-'+String(item.id).padStart(2,'0')+'.js'),'document.currentScript.payload="'+data.toString('base64')+'"\n')
 }
 fs.cpSync('media',path.join(out,'media'),{recursive:true})
 const packed=await bundle('play.js',true,{sidecars:true})
 write(path.join(out,'星夜号.html'),shell.replace('/*game*/',()=>packed)+licenses())
}
if(process.argv[1]&&path.resolve(process.argv[1])===path.resolve('build.mjs')){
 verify()
 const lib=process.argv.indexOf('--library')
 if(lib>=0){await library(process.argv[lib+1]);process.exit(0)}
 write('stage/studio.js',(await bundle('stage-room.js',false)).replace(/[ \t]+$/gm,''))
 const room=fs.readFileSync('stage-room.html','utf8')
 write('stage/index.html',(room.replace('src="studio.js"','src="studio.js?v='+digest(fs.readFileSync('stage/studio.js')).slice(0,12)+'"')+licenses()).replaceAll('\r\n','\n'))
 write('weave.js',await buildWorker())
 write('fabrics.js',await buildWorker('surface-worker.js'))
 write('hull.js',await buildCabinWorker())
 // A single compressed navigation response removes the extra CDN
 // round trip for the launch program. Start both workers and the exact
 // visible maps as soon as the head arrives, ahead of the streamed body.
 const images=['clouds4k.jpg','earth4k.jpg','earth_lights_2048.png','moon2k.jpg',...boxes]
 const parts=skyFiles()
 const first=images.map(f=>{
  const url=versioned(f),tiles=parts[url]
  const link=tiles?.[0].url||url
  return [link,!!(tiles?.length>1),digest(fs.readFileSync(link.split('?')[0]))]
 })
 const groups=launchGroups(first)
 const queue='<script>('+loadMaps+')('+JSON.stringify(first)+','+JSON.stringify(groups)+',('+replica+')(),'+idleLimit+','+imageBytes+')</script>'
 const code='window.noelSky='+JSON.stringify(parts)+';\n'+(await bundle('play.js',false)).replace(/[ \t]+$/gm,'')
 write('flight.js',code)
 const script='<script data-build="'+versioned('flight.js')+'">'+code+'</script>'
 const files=['hull.js','fabrics.js']
 const args=[...files.map(versioned),...files.map(f=>fs.readFileSync(f,'utf8'))]
 const hull='<script>('+startCabin+')(...'+JSON.stringify(args).replace(/<\/script/gi,'<\\/script')+')</script>'
 const camera='<script>('+prepareCamera+')()</script>'
 const main=shell.replace('<style>',()=>hull+queue+'<style>').replace('</canvas>','</canvas>'+camera).replace(/^ *<input id="meshFile"[^>]*>\r?\n/m,'').replace('<script>/*game*/</script>',()=>script)
 write('index.html',(main+licenses()).replaceAll('\r\n','\n'))
 const assets=[['./',digest(fs.readFileSync('index.html'))],...groups.map(([url])=>[url,digest(fs.readFileSync(url.split('?')[0]))])]
 // WebKit can keep a separate HTTP cache for workers. Only include
 // the small, immutable gaps between the programs/style, never duplicate
 // the 1.8 MB launch code. Rebuild from those blocks only on first install.
 const page=fs.readFileSync('index.html','utf8')
 const layout=[]
 let from=0
 for(const match of page.matchAll(/(<(script|style)(?: [^>]+)?>)([\s\S]*?)<\/\2>/g)){
  const at=match.index+match[1].length
  layout.push([page.slice(from,at),Buffer.byteLength(match[3])])
  from=at+match[3].length
 }
 layout.push([page.slice(from),0])
 write('boarding-sw.js','('+boardingCache+')('+JSON.stringify(assets)+',\n'+JSON.stringify(layout)+')\n')
 // Old bookmarks lead to the same full web game, preserving direct series links.
 const redirect=`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>星夜号 · 圣诞飞船</title>
<style>body{display:grid;place-content:center;min-height:90vh;background:#100d16;color:#ffdda6}a{color:inherit}</style></head>
<body><a href="https://hayden-h-ht.github.io/noel-orbit/">登上星夜号</a>
<script>
const home=location.protocol==='file:'?document.querySelector('a').href:'./'
location.replace(home+location.search+location.hash)
</script></body></html>\n`
 for(const old of ['星夜号·轻量版.html','星夜号·圣诞飞船.html'])write(old,redirect)
}
