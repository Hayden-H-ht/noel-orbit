import fs from 'node:fs'
import {createHash} from 'node:crypto'
import path from 'node:path'
import {build} from 'esbuild'
import {POP_MART_CATALOG} from './pop-catalog.js'

const digest=data=>createHash('sha256').update(data).digest('hex')
const shell=fs.readFileSync('shell.html','utf8')
const cabin=JSON.parse(fs.readFileSync('cabin-detail.json','utf8'))
const boxes=Array.from({length:7},(_,i)=>'packaging/0'+(i+1)+'.jpg')
const localArt=[...boxes,...POP_MART_CATALOG.map(m=>m.preview)]
const dataURI=file=>'data:'+(file.endsWith('.webp')?'image/webp':'image/jpeg')+';base64,'+fs.readFileSync(file).toString('base64')
// Spark's worker runtime is used by traditional gift bursts only. Make it
// share the existing Three namespace, including WebGL classes and caches.
async function buildWorker(entry='pendant-worker.js'){
 const result=await build({entryPoints:[entry],bundle:true,format:'iife',target:'es2022',
  minify:true,write:false,legalComments:'inline'})
 return result.outputFiles[0].text
}
async function buildBurst(){
 const result=await build({bundle:true,format:'iife',globalName:'fireworksModule',
  minify:true,target:'es2022',write:false,legalComments:'inline',
  stdin:{contents:"export {SparkRenderer,SplatMesh} from '@sparkjsdev/spark'",resolveDir:process.cwd()},
  plugins:[{name:'share-three',setup(api){
   api.onResolve({filter:/^three$/},()=>({path:'host',namespace:'noel-three'}))
   api.onLoad({filter:/.*/,namespace:'noel-three'},()=>({contents:'module.exports=hostThree'}))
  }}]})
 return 'export function setup(hostThree){'+result.outputFiles[0].text+'\nreturn fireworksModule}\n'
}
function versioned(file){return file+'?v='+digest(fs.readFileSync(file)).slice(0,12)}
function assets(offline,sidecars=false){
 return {name:'noel-assets',setup(api){
  api.onResolve({filter:/^noel:burst$/},()=>({path:'burst',namespace:'optional'}))
  api.onLoad({filter:/.*/,namespace:'optional'},()=>({
   contents:offline?
    "import {SparkRenderer,SplatMesh} from '@sparkjsdev/spark'; export const loadBurst=async()=>({SparkRenderer,SplatMesh})":
    "const url='./"+versioned('starburst.js')+"';export const loadBurst=async(T,attempt)=>{const m=await import(attempt?url+'&attempt='+attempt:url);return m.setup(T)}",
   resolveDir:process.cwd()
  }))
  api.onResolve({filter:/^noel:assets$/},()=>({path:'noel:assets',namespace:'noel'}))
  api.onLoad({filter:/.*/,namespace:'noel'},()=>{
   const surfaces=offline?'':versioned('fabrics.js')
   const decoder=offline?'':versioned('weave.js')
   const urls=Object.fromEntries(localArt.map(f=>[f,offline?dataURI(f):f+'?v='+digest(fs.readFileSync(f)).slice(0,12)]))
   const imports=offline?POP_MART_CATALOG.map((m,i)=>"import m"+i+" from './"+m.scene.file+"'").join('\n'):''
   const lookup=offline?POP_MART_CATALOG.map((m,i)=>"'"+m.id+"':m"+i).join(','):''
   return {contents:imports+'\nexport const surfaceURL='+JSON.stringify(surfaces)+',decoderURL='+JSON.stringify(decoder)+',online='+String(!offline&&!sidecars)+', localLibrary='+String(sidecars)+', pictures='+JSON.stringify(urls)+', inline={'+lookup+'}',resolveDir:process.cwd()}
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
   api.onLoad({filter:/\.(mp3|webp|jpg|png)$/},({path:file})=>{
    const ref=path.relative(process.cwd(),file).replaceAll('\\','/')+'?v='+digest(fs.readFileSync(file)).slice(0,12)
    return {contents:'export default '+JSON.stringify(ref)}
   })
  }
 }}
}
export async function bundle(file,offline=true,options={}){
 const {sidecars=false,...settings}=options
 const out=await build({entryPoints:[file],bundle:true,minify:true,format:'iife',plugins:[assets(offline,sidecars)],
   loader:{'.glb':'binary','.png':'dataurl','.jpg':'dataurl','.mp3':'dataurl','.webp':'dataurl'},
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
 const packed=await bundle('play.js',true,{sidecars:true})
 write(path.join(out,'星夜号.html'),shell.replace('/*game*/',()=>packed)+licenses())
}
if(process.argv[1]&&path.resolve(process.argv[1])===path.resolve('build.mjs')){
 verify()
 const lib=process.argv.indexOf('--library')
 if(lib>=0){await library(process.argv[lib+1]);process.exit(0)}
 write('starburst.js',await buildBurst())
 write('weave.js',await buildWorker())
 write('fabrics.js',await buildWorker('surface-worker.js'))
 // Give the bootstrap script a clear path on constrained connections.
 // As soon as it arrives, start the original maps before constructing
 // the scene. The image loader reuses the same CORS-mode requests.
 const images=[...boxes,'earth4k.jpg','earth_lights_2048.png','moon2k.jpg']
 const hints=JSON.stringify(images.map(versioned))
 const preload='for(const href of '+hints+'){const link=document.createElement("link");link.rel="preload";link.as="image";link.crossOrigin="anonymous";link.href=href;document.head.appendChild(link)}\n'
 const code=preload+await bundle('play.js',false),cacheKey=digest(code).slice(0,12)
 write('flight.js',code)
 const script='<script src="flight.js?v='+cacheKey+'" fetchpriority="high" onerror="document.querySelector(\'#boot span\').textContent=\'飞船未能载入，请检查网络后重试\';document.querySelector(\'#boot a\').hidden=false"></script>'
 const bootHint='<link rel="preload" as="script" href="flight.js?v='+cacheKey+'" fetchpriority="high">'
 const cloudHint='<link rel="preload" as="image" crossorigin="anonymous" fetchpriority="low" href="'+versioned('clouds4k.jpg')+'">'
 const main=shell.replace('</head>',bootHint+cloudHint+'\n</head>').replace(/^ *<input id="meshFile"[^>]*>\r?\n/m,'').replace('<script>/*game*/</script>',()=>script)
 write('index.html',(main+licenses()).replaceAll('\r\n','\n'))
 // Old bookmarks lead to the same full web game, preserving direct series links.
 const redirect=`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>星夜号 · 圣诞飞船完整版</title>
<style>body{display:grid;place-content:center;min-height:90vh;background:#100d16;color:#ffdda6}a{color:inherit}</style></head>
<body><a href="https://hayden-h-ht.github.io/noel-orbit/">登上星夜号 · 完整版</a>
<script>
const home=location.protocol==='file:'?document.querySelector('a').href:'./'
location.replace(home+location.search+location.hash)
</script></body></html>\n`
 for(const old of ['星夜号·轻量版.html','星夜号·圣诞飞船.html'])write(old,redirect)
}
