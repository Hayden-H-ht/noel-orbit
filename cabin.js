import * as T from 'three'
import {PI,tau,sin,cos,abs,rand,v,group,mesh,ball,tube,lit,glow,patch,lamp,scene,combine} from './world.js'
import {contactLight,lightRig} from './lighting.js'
import {exterior} from './spaceframe.js'
import {upperShell,gimbal} from './planetarium.js'
import {deck} from './observatory.js'
import {bridge} from './helm.js'
import {batchGlows} from './joinery.js'
import {sideRooms} from './library.js'
import {readingCorner} from './brassworks.js'
import {winterTrims} from './festoon.js'
import {stern} from './stern.js'
const black=lit(0x100f19),led=lit(0xffb253)
export const fixtures={socks:[],panels:[]}
const hull=group(scene),loose=[]
hull.name='Starry Night • NOEL ORBIT';fixtures.hull=hull
export function floating(o,h=1.25){loose.push({o,pos:o.position.clone(),rot:o.rotation.clone(),h,phase:rand()*tau});return o}
let drifted=false
export function floatAll(t,k){
 if(!k&&!drifted)return
 drifted=!!k
 for(let {o,pos,rot,h,phase:a} of loose){
 o.position.set(pos.x+k*.28*sin(a+t),pos.y+k*(h+.21*sin(t*1.38+a)),pos.z+k*.23*cos(a+t*.8))
 o.rotation.set(rot.x+.42*k*sin(a+t),rot.y+k*sin(t*.56+a),rot.z+.64*k*cos(t*.84+a))
 }}
export function star(p,m,r,x,y,z){
 let s=new T.Shape()
 for(let i=0;i<10;i++){let a=i*PI/5,d=r*(i%2?.46:1);s[i?'lineTo':'moveTo'](sin(a)*d,cos(a)*d)}
 s.closePath();return mesh(p,new T.ExtrudeGeometry(s,{depth:r*.16,bevelThickness:r*.08,bevelSize:r*.04,bevelSegments:2}),m,x,y,z)
}
export function stringLights(p,fn,count,large=false){
 let pts=[]
 for(let j=0;j<=count;j++){let pos=fn(j/count);pts.push(pos)
 if(!j)continue
 const {x,y,z}=pos
 ball(p,j%3?lamp:led,large?.032:.023,x,y,z)
 glow(p,j%3?0xffb447:0xff8332,large?.44:.35,x,y,z,.78)
 }
 tube(p,black,pts,.008)
}
function sides(){
 sideRooms(hull,fixtures)
 stern(hull,fixtures)
 winterTrims(hull);readingCorner(hull)

}
export function room(renderer,editable=false){
 for(const _ of buildCabin(renderer,editable)){}
}
export function* assembleCabin(editable=false){
 deck(hull);upperShell(hull)
 yield 16
 gimbal(hull,fixtures);bridge(hull,fixtures)
 yield 23
 sides()
 yield 31
 fixtures.skin=exterior(hull,editable)
 yield 38
 patch(hull,-.35,-2.85,4.7,3.15,0x3167af,.34)
 patch(hull,1,-.85,2.4,3,0xff8c30,.28)
 fixtures.sunlight=Array.from({length:13},()=>patch(hull,0,0,1,1,0xff9e3e,.048))
 patch(hull,-2.78,.86,2.43,2.76)
 for(let g of fixtures.socks)combine(g,true)
 batchGlows(hull)
 yield 43
 // Preserve hierarchy for the independent model, batch static geometry during play.
 if(!editable)combine(hull,true)
}
export function lightCabin(renderer){
 fixtures.lights=lightRig(fixtures.skin)
 fixtures.lights.init(renderer)
 for(const o of fixtures.sunlight){
  o.position.x=rand()*2.5+.44;o.position.z=rand()*2.42-.12
  o.scale.set(.17+rand()*.37,1.01+rand()*1.82,1)
 }
 contactLight(hull,false)
 for(const sock of fixtures.socks)contactLight(sock)
 // The floor reflections share one texture, tint and opacity.
 const beams=fixtures.sunlight
 if(beams.length>1&&beams.every(o=>o.material.map===beams[0].material.map)){
  const group=new T.InstancedMesh(beams[0].geometry,beams[0].material,beams.length)
  for(const [i,s] of beams.entries()){
   s.updateMatrix();group.setMatrixAt(i,s.matrix);s.removeFromParent()
  }
  group.raycast=()=>{}
  group.name='Cabin floor reflections'
  hull.add(group)
 }
}
export function* buildCabin(renderer,editable=false){
 yield* assembleCabin(editable)
 lightCabin(renderer)
}
