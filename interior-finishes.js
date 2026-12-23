import {T,PI,tau,cos,sin,clamp,mat,lit,texture} from './world.js'
import {dice} from './joinery.js'
const rng=dice(81031)
const wrap=tex=>{tex.wrapS=tex.wrapT=T.RepeatWrapping;return tex}
import {surface} from './surface.js'
function grain(w,h,vertical=false){
 const map=surface(vertical?'cross':'long',w,h,rng.state())
 // The grain table, each texel and the finishing strokes all came from
 // this same stream, which continues in the remaining fabric finishes.
 const draws=1024+w*h+900*6
 for(let i=0;i<draws;i++)rng()
 return wrap(map)
}
const long=grain(1024,512),cross=grain(512,1024,true)
function timber(c,tex=long){return mat(c,{map:tex,bumpMap:tex,bumpScale:.0014,specular:0x49372b,shininess:30})}
export const oak=timber(0xc58154),walnut=timber(0x915337),rosewood=timber(0x683527),flute=timber(0xa85f39,cross),ebony=timber(0x462329)
const satin=wrap(texture(512,256,(c,w,h)=>{
 c.fillStyle='#f8f3e9';c.fillRect(0,0,w,h)
 for(let i=0;i<2500;i++){
  const x=rng()*w,y=rng()*h
  c.fillStyle=i%2?'#332b2010':'#ffffff3a';c.fillRect(x,y,2+rng()*120,.4)
 }
}))
const reflections=texture(512,256,(c,W,H)=>{
 const grad=c.createLinearGradient(0,0,0,H)
 for(const [q,k] of [[0,'#3b3332'],[.2,'#ffdeae'],[.3,'#74523a'],[.46,'#34231f'],[.6,'#231817'],[.91,'#8a532e'],[1,'#2c1915']])grad.addColorStop(q,k)
 c.fillStyle=grad;c.fillRect(0,0,W,H)
 c.fillStyle='#cfe6ff';c.fillRect(316,75,132,62)
 for(let j=0;j<6;j++){c.fillStyle='#ffe0a6';c.fillRect(j*89,85,7,68);c.fillRect(j*89+16,52,41,12)}
 for(let j=0;j<98;j++){c.fillStyle='#fff7d2';c.fillRect(rng()*511,70+rng()*96,1+rng()*3,2+rng()*5)}
})
reflections.mapping=T.EquirectangularReflectionMapping
function brushed(color,reflectivity=.086,shine=45){
 return mat(color,{map:satin,envMap:reflections,combine:T.AddOperation,reflectivity,specular:0xb8a385,shininess:shine})
}
export const brass=brushed(0xe7a750,.14,58),champagne=brushed(0xf7d28e,.109,70),copper=brushed(0xb56536,.089),pewter=brushed(0x788188,.043),welt=brushed(0x764128,.035),goldFoil=brushed(0xffc351,.19)
export const porcelain=mat(0xfbe9c9,{specular:0x95826c,shininess:66})
export const enamel=mat(0xe5d5b5,{specular:0x786959,shininess:44})
export const deepTeal=mat(0x184347,{specular:0x3f5550,shininess:38})
export const bottle=mat(0x086059,{specular:0x6e9783,shininess:78,envMap:reflections,combine:T.AddOperation,reflectivity:.065})
export const steel=mat(0x293340,{specular:0x404858,shininess:42}),gunmetal=mat(0x182130,{specular:0x46424c,shininess:51})
export const rubber=mat(0x10151e,{specular:0x15151a,shininess:9})
export const claret=mat(0x972033,{specular:0x724142,shininess:38})
export const moss=mat(0x265638,{specular:0x182316}),pine=mat(0x133529),sprout=mat(0x598238)
export const cherry=mat(0xb60f25,{shininess:83,specular:0xf59554})
export const warm=lit(0xffce7f),milk=lit(0xffedcc),signal=lit(0x6eeadd),chilly=lit(0x94caff),ruby=lit(0xff465a)
const ribbon=wrap(texture(512,512,(c,w,h)=>{
 c.fillStyle='#e6e6e6';c.fillRect(0,0,w,h)
 for(let j=-1;j<128;j++)for(let i=-1;i<64;i++){
  let x=i*8+4*(j%2),y=j*4
  c.fillStyle='#9f9f9f';c.fillRect(x,y,4,2)
  c.fillStyle='#fff';c.fillRect(x,y+1.4,4,2)
  c.fillStyle='#c4c4c4';c.fillRect(x+4,y,4,4)
 }
 const d=c.getImageData(0,0,w,h)
 for(let i=0;i<d.data.length;i+=4){
  const f=(rng()-.5)*52
  for(let j=0;j<3;j++)d.data[i+j]+=f
 }
 c.putImageData(d,0,0)
}))
ribbon.repeat.set(2,2)
export function wool(color){return mat(color,{name:"Wool "+color.toString(16),map:ribbon,bumpMap:ribbon,bumpScale:.0013,shininess:8,specular:0x0e0b09})}
export const holly=wool(0xcf172c),sugar=wool(0xfff1d6),evergreen=wool(0x116261),oxblood=wool(0x902536)
const pebbles=wrap(texture(256,256,(c,w,h)=>{
 const d=c.createImageData(w,h)
 for(let i=0;i<d.data.length;i+=4){
  const q=214+39*rng()
  d.data[i]=d.data[i+1]=d.data[i+2]=q;d.data[i+3]=255
 }
 c.putImageData(d,0,0)
}))
pebbles.repeat.set(3,3)
export const hide=color=>mat(color,{map:pebbles,bumpMap:pebbles,bumpScale:.0016,shininess:14,specular:0x302121})
export const leather=hide(0x88462d),cognac=hide(0xae643e),lagoon=hide(0x105257),forest=hide(0x174039),cord=hide(0x9e3142)
export {starPath,circle,round,flake,weave} from './textiles.js'
// Shared luminous strips respond together when the cabin light switch changes.
export const railLight=lit(0xffd794),vaultLight=lit(0xffecc1),accentLight=lit(0xffb957)
export function illuminate(k){
 for(const [m,a] of [[railLight,[0xffd794,0x7ae9ff,0xff91bb,0x627c98]],[vaultLight,[0xffecc1,0xc0f6ff,0xffc9d6,0x526283]],[accentLight,[0xffb957,0x679ddf,0xf9558b,0x65482e]]])m.color.setHex(a[k])
}
export const plankTexture=long
