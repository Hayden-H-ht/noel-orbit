import fs from 'node:fs'
import {build} from 'esbuild'
export async function bundle(file){
 const out=await build({entryPoints:[file],bundle:true,minify:true,format:'iife',loader:{'.glb':'binary','.png':'dataurl','.jpg':'dataurl','.mp3':'dataurl','.webp':'dataurl'},write:false,legalComments:'inline',target:'es2022'})
 return out.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
}
if(process.argv[1].endsWith('build.mjs')){
 const code=await bundle('play.js')
 let page=fs.readFileSync('shell.html','utf8').replace('/*game*/',()=>code)
 const licenses=['three','@sparkjsdev/spark'].map(name=>name+'\n'+fs.readFileSync('node_modules/'+name+'/LICENSE','utf8')).join('\n')
 page+='\n<!--\n'+licenses+'\nMeshoptimizer decoder\n'+fs.readFileSync('wind/LICENSE.txt','utf8')+'\nCity lights from https://threejs.org/examples/textures/planets/\nMoon 2K, Earth day & clouds adapted from Solar System Scope https://www.solarsystemscope.com/textures/ (CC BY 4.0 https://creativecommons.org/licenses/by/4.0/) Earth textures downsampled to 4K.\n-->\n'
 const file='星夜号·圣诞飞船.html',portable='星夜号·轻量版.html'
 const records=Array.from({length:23},(_,i)=>i<16?'../StarCrew/web/animated/'+(i+1)+'.glb':'../HironoStudy/web/'+(i-15)+'.glb')
 records.push('../StarCrew/web/animated/denim.glb','../StarCrew/web/animated/melody-flower.glb')
 // Extra slots for stocking models. These are not collectible book entries.
 for(const key of ['snowman','rocket','cookie','planet','star','penguin','santa'])records.push('../StockingCrew/web/'+key+'.glb')
 const available=records.every(f=>fs.existsSync(f))
 fs.writeFileSync(portable,page)
 console.log(portable,fs.statSync(portable).size)
 if(process.argv.includes('--portable'))process.exit(0)
 if(!available)throw Error('高清模型未就绪。轻量版已生成，现有完整版未改动。')
 const cut=page.indexOf('<script>')
 if(cut<0)throw Error('missing boot script')
 const temp=file+'.part'
 fs.writeFileSync(temp,page.slice(0,cut))
 for(const [i,src] of records.entries()){
  const data=fs.readFileSync(src)
  if(data.readUInt32LE(0)!==0x46546c67||data.readUInt32LE(8)!==data.length)throw Error(src)
  fs.appendFileSync(temp,'<script id="sc-'+i+'" type="application/octet-stream">'+data.toString('base64')+'</script>\n')
 }
 fs.appendFileSync(temp,page.slice(cut))
 fs.renameSync(temp,file)
 console.log(file,fs.statSync(file).size)
}
