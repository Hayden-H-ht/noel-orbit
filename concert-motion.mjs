// Offline animation cues. Only 12 bytes per second are needed in the player.
// Regenerate with FFMPEG set to the local ffmpeg executable.
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
const songs=JSON.parse(fs.readFileSync('stage/playlist.json','utf8'))
const n=512,rate=n*12
const window=Float64Array.from({length:n},(_,j)=>.5-.5*Math.cos(2*Math.PI*j/n))
const tones=[0,2,4,5,7,9,11,12].map(k=>[0,12,24].map(z=>2*Math.cos(2*Math.PI*130.813*2**((z+k)/12)/rate)))
let offset=0
const bins=songs.map(song=>{
 const file='media/'+song.file
 const hash=createHash('sha256').update(fs.readFileSync(file)).digest('hex')
 if(hash!==song.sha256)throw Error('Audio checksum '+song.title)
 const bytes=execFileSync(process.env.FFMPEG||'ffmpeg',['-v','error','-i',file,'-vn','-ac','1','-ar',String(rate),'-f','s16le','-'],{maxBuffer:1<<24})
 const pcm=new Int16Array(bytes.buffer,bytes.byteOffset,bytes.length/2)
 const frames=Math.floor(pcm.length/n),data=Buffer.alloc(frames),energy=[]
 const signal=new Float64Array(n)
 let key=3
 for(let i=0;i<frames;i++){
  let total=0
  for(let j=0;j<n;j++){
   const x=pcm[i*n+j]*window[j]
   signal[j]=x
   total+=x*x
  }
  energy.push(Math.sqrt(total/n))
  // Approximate register and intensity, not a transcription of the part.
  if(i%3===0){
   let best=0
   for(let k=0;k<tones.length;k++){
    let power=0
    for(const c of tones[k]){
     let a=0,b=0
     for(let j=0;j<n;j++){const z=signal[j]+c*a-b;b=a;a=z}
     power+=a*a+b*b-c*a*b
    }
    if(power>best){best=power;key=k}
   }
  }
  data[i]=key
 }
 const high=[...energy].sort((a,b)=>a-b)[Math.floor(.94*frames)]||1
 energy.forEach((e,i)=>data[i]|=Math.round(31*Math.min(1,(e/high)**.76))<<3)
 song.offset=offset;song.frames=frames;offset+=frames
 console.log(song.title,frames)
 return data
})
fs.writeFileSync('media/gestures.bin',Buffer.concat(bins))
fs.writeFileSync('stage/playlist.json',JSON.stringify(songs,null,2)+'\n')
