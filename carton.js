// One unit is the carton width. Seven photographs are from pp.2–8.
// The eighth is the official Between Places single-carton photograph.
import * as T from 'three'
import {mat,shipTexture,smooth} from './world.js'
import {makeBoard,sealTape,packaging} from './board-stock.js'
export {packaging,photoPlane} from './board-stock.js'
import {surface} from './surface.js'
import {pictures} from 'noel:assets'
import {POP_MART_SERIES} from './pop-catalog.js'
import {peelStrip} from './tear-strip.js'
import {styles} from './wind.js'
const wind={name:'风止之处',regular:styles.slice(0,6).map(([cn,en])=>({cn,en})),denominator:72}

const shots=[]
export function boxPhoto(s){
 return shots[s]??=(()=>{
  // Each series shares one full-resolution photo. shipTexture joins the
  // existing request, and the first cabin frame waits for all eight.
  const map=shipTexture(pictures['packaging/0'+(s+1)+'.jpg'])
  map.colorSpace=T.SRGBColorSpace
  return mat(0xffffff,{map,specular:0x151414,shininess:16,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.16})
 })()
}
// No photo is available for the two reverse faces. Print a game-specific
// list of styles, visibly signed as a reconstruction, never a fake barcode.
const backs=new Map()
function reverse(s,contents){
 const key=s*2+Number(contents)
 if(backs.has(key))return backs.get(key)
 const {ink,paper,trim,en}=packaging[s],series=s===7?wind:POP_MART_SERIES[s]
 const map=surface('label-'+key,512,800,0,{s,contents,ink,paper,trim,en,series})
 const m=mat(0xffffff,{map,specular:0x161416,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.1})
 backs.set(key,m);return m
}
export function makePopBox(parent,s,size){
 const board=makeBoard(parent,s,size,boxPhoto(s),reverse(s,true),reverse(s,false))
 const strip=peelStrip(board.tear,{width:.944,height:.066,ink:packaging[s].ink,paper:'#f9edcf'})
 return {...board,strip,seal:sealTape(board.tear)}
}
export function tearCarton(p,t,side=1,fall=0){
 p.strip.set(t,side,fall)
 p.seal.visible=t<.55
 if(p.seal.visible){
  p.seal.scale.x=Math.max(.03,1-smooth((t-.398)/.152))
  p.seal.position.x=side*(1-p.seal.scale.x)*.105
 }
}
export function openLid(p,t,side=1){
 p.panels(t>0)
 for(const o of p.inner)o.visible=t>0
 const unfold=smooth(t/.607),sides=smooth((t-.219)/.496)
 tearCarton(p,1,side,smooth(t/.361))
 p.lid.rotation.x=-2.22*unfold
 p.tuck.rotation.x=-1.43*smooth((t-.05)/.41)
 p.tabs[0].rotation.z=2.02*sides
 p.tabs[1].rotation.z=-2.02*sides
}
export function resetPopBox(p){
 p.o.visible=true
 p.o.add(p.wrap)
 p.wrap.scale.setScalar(p.s)
 for(const k of [p.wrap,p.carton]){k.position.setScalar(0);k.rotation.set(0,0,0);k.visible=true}
 p.carton.scale.setScalar(1)
 p.popOpening=null
 openLid(p,0);tearCarton(p,0)
}
