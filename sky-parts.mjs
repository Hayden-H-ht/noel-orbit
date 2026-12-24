// Optional authoring step. Repack unchanged JPEG DCT blocks for transport.
// The two 4096×2048 originals stay available as a one-request fallback.
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
const sha=a=>createHash('sha256').update(a).digest('hex')
const directory='sky/'
fs.mkdirSync(directory,{recursive:true})
const list={}
for(const name of ['clouds4k','earth4k']){
 const path=name+'.jpg'
 const source=sha(fs.readFileSync(path))
 const tiles=[]
 for(const [side,x,width]of [['front',1536,2048],['east',3584,512],['west',0,1536]]){
  const file=directory+name+'-'+side+'.jpg'
  // The cloud source has identical RGB channels and neutral chroma.
  const mono=name==='clouds4k'?['-grayscale']:[]
  const bytes=execFileSync('jpegtran',[...mono,'-copy','all','-optimize','-progressive','-crop',width+'x2048+'+x+'+0',path],{maxBuffer:5e6})
  fs.writeFileSync(file,bytes)
  tiles.push({file,x,width,bytes:bytes.length,sha256:sha(bytes)})
 }
 list[path]={source,tiles}
 console.log(path,tiles[0].bytes,tiles.reduce((s,t)=>s+t.bytes,0))
}
// Store the same RGB night pixels in a lossless WebP stream.
const night='earth_lights_2048.png',file=directory+'city.webp'
execFileSync('cwebp',['-exact','-z','9','-quiet',night,'-o',file])
list[night]={source:sha(fs.readFileSync(night)),tiles:[{file,x:0,width:2048,bytes:fs.statSync(file).size,sha256:sha(fs.readFileSync(file))}]}
fs.writeFileSync(directory+'manifest.json',JSON.stringify(list,null,2)+'\n')
