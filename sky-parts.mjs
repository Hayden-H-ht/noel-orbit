// Optional authoring step. Move the JPEG blocks reachable from the cabin
// to the launch request. Pack their complement in a second, resumable file.
// jpegtran only copies coefficients. Every texel at its original latitude
// and longitude is restored, including both poles and the longitude seam.
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
const sha=a=>createHash('sha256').update(a).digest('hex')
const directory='sky/'
fs.mkdirSync(directory,{recursive:true})
const list={}
const {cos,sin,abs,hypot,PI}=Math
// Cover all cabin positions and the start of the exit flight. Include
// surface rotation and both cloud samples for the first 80 seconds. For a
// sphere, a point is front facing iff dot(viewer-centre,normal) >= radius.
// Use the support function of a box so even its corners are covered.
function blocks(name){
 const moon=name==='moon2k',cloud=name==='clouds4k'
 const W=moon||name==='night'?2048:4096,H=W/2,cell=64,k=2*PI/W
 const rows=H/cell,cols=W/cell
 const radius=moon?4.16:49,eye=moon?[-20.79,-12.29,64]:[20,37,94]
 const tilt=moon?0:-.43,bank=moon?0:-.45
 const spin=moon?.001:.0015-(cloud?.00048*2*PI:0)
 const mid=(moon?.9:3.88)+40*spin
 const reach=hypot(...eye)+9
 // Test 8x8 pixel squares with an angular margin for the sample grid,
 // interpolation of triangle UVs, texture taps and anisotropic filtering.
 const margin=(W===2048?22:32)*k+abs(spin)*40
 function facing(u,v){
  const a=mid+u*k,b=v*k
  const x=-cos(a)*sin(b),y=cos(b),z=sin(a)*sin(b)
  const q=y*cos(tilt)-z*sin(tilt),Z=y*sin(tilt)+z*cos(tilt)
  const X=x*cos(bank)-q*sin(bank),Y=x*sin(bank)+q*cos(bank)
  return eye[0]*X+eye[1]*Y+eye[2]*Z+4.2*abs(X)+2.4*abs(Y)+7*abs(Z)+reach*margin>=radius
 }
 function visible(x,y){
  for(let j=4;j<cell;j+=8)for(let i=4;i<cell;i+=8)if(facing(x+i,y+j))return true
  return false
 }
 const grid=Array.from({length:rows},(_,y)=>Array.from({length:cols},(_,x)=>visible(x*cell,y*cell)))
 function regions(front){
  const out=[]
  for(let j=0;j<rows;j++){
   for(let i=0;i<cols;){
    if(grid[j][i]!==front){i++;continue}
    const start=i++
    while(i<cols&&grid[j][i]===front)i++
    const x=start*cell,w=(i-start)*cell,y=j*cell
    const prev=out.find(q=>q[0]===x&&q[2]===w&&q[1]+q[3]===y)
    if(prev)prev[3]+=cell
    else out.push([x,y,w,cell])
   }
  }
  return out
 }
 return {width:W,front:regions(true),back:regions(false)}
}
for(const name of ['clouds4k','earth4k','moon2k']){
 const sourcePath=name+'.jpg',original=fs.readFileSync(sourcePath)
 const {width,front,back}=blocks(name),tiles=[]
 for(const side of ['face','rim']){
  const file=directory+name+'-'+side+'.jpg'
  const keep=side==='face'?front:back,skip=side==='face'?back:front
  const x=Math.min(...keep.map(r=>r[0])),y=Math.min(...keep.map(r=>r[1]))
  const w=Math.max(...keep.map(r=>r[0]+r[2]))-x,h=Math.max(...keep.map(r=>r[1]+r[3]))-y
  // All three JPEGs are 4:4:4. No chroma interpolation across tile seams.
  // The two unused chroma planes of the neutral cloud image are constant.
  let input=original
  const run=args=>execFileSync('jpegtran',args,{input,maxBuffer:12e6})
  input=run(['-copy','all',...(name==='clouds4k'?['-grayscale']:[]),'-crop',w+'x'+h+'+'+x+'+'+y])
  for(const [a,b,c,d] of skip){
   const X=Math.max(a,x),Y=Math.max(b,y),W=Math.min(a+c,x+w)-X,H=Math.min(b+d,y+h)-Y
   if(W>0&&H>0)input=run(['-copy','all','-wipe',W+'x'+H+'+'+(X-x)+'+'+(Y-y)])
  }
  const bytes=run(['-copy','all','-optimize','-progressive'])
  fs.writeFileSync(file,bytes)
  tiles.push({file,x,y,width:w,height:h,areas:keep,bytes:bytes.length,sha256:sha(bytes)})
 }
 list[sourcePath]={width,source:sha(original),tiles}
 console.log(sourcePath,tiles.map(t=>[t.width,t.height,t.areas.length,t.bytes]))
}
// Preserve every city light. The night shader uses the day map's UVs.
// Keep the existing complete lossless WebP as the background source and
// send just its visible rectangle on entry. Share the same filter rules.
const night='earth_lights_2048.png'
{
 const {width,front,back}=blocks('night'),tiles=[]
 for(const [file,areas,whole] of [['city-face.webp',front,false],['city.webp',back,true]]){
  const x=whole?0:Math.min(...areas.map(r=>r[0])),y=whole?0:Math.min(...areas.map(r=>r[1]))
  const w=whole?width:Math.max(...areas.map(r=>r[0]+r[2]))-x
  const h=whole?width/2:Math.max(...areas.map(r=>r[1]+r[3]))-y
  const crop=whole?[]:['-crop',x,y,w,h].map(String)
  execFileSync('cwebp',['-exact','-z','9','-quiet',...crop,night,'-o',directory+file])
  const bytes=fs.readFileSync(directory+file)
  tiles.push({file:directory+file,x,y,width:w,height:h,areas,bytes:bytes.length,sha256:sha(bytes)})
 }
 list[night]={width,source:sha(fs.readFileSync(night)),tiles}
 console.log(night,tiles.map(t=>[t.width,t.height,t.areas.length,t.bytes]))
}
fs.writeFileSync(directory+'manifest.json',JSON.stringify(list,null,2)+'\n')
