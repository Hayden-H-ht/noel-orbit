import * as T from 'three'
import {PI,tau,sin,cos,rand,v,group,box,mesh,ball,cyl,ring,tube,mat,glow,ivory,bronze,red,wood,gold,candy,teal,brass,combine} from './world.js'
import {stringLights} from './cabin.js'
import {polestar} from './planetarium.js'
import {batchGlows} from './joinery.js'
import {treeJewels,treeFoot,treeRibbons} from './yuletide.js'

// Reserve the original random choices now, in their original order. A
// background tree can then grow in parallel with the parcels and bed,
// without changing any twigs, colors or subsequent draws in the scene.
export const treePosition=[2.214,.014,-1.05]
export function treePlan(rng=rand){
 const seed=rng.state()
 const foliage=[],ornaments=[]
 for(let j=0;j<24;j++){
  const u=j/24,r=1.055*(1-u)+.085,n=6+Math.floor(15*(1-u))
  for(let k=0;k<n;k++){
   const a=tau*(k/n+j*.381)+rng()*.14,y=.41+u*2.276,off=.06+rng()*.22
   const len=r*(.87+rng()*.19)
   foliage.push([a,y,off,len,PI*.5+.25-u*.91+rng()*.23,rng()-.5,PI*.36-u*.5+rng()*.3,(k%2?1:-1)*.88])
  }
 }
 for(let i=0;i<87;i++)if(i%9!==2&&i%7!==0){
  const u=(i+.5)/87
  ornaments[i]=[(.058+rng()*.046)*(1-u*.31),Math.floor(rng()*6)]
 }
 return {seed,foliage,ornaments}
}
function branches(tree,spruce,plan){
 let leaves=mat(0xfffdeb,{map:spruce,alphaTest:.34,side:T.DoubleSide,specular:0x080b02})
 let geo=new T.PlaneGeometry(1,1,3,5),attr=geo.attributes.position
 for(let i=0;i<attr.count;i++){let y=attr.getY(i)+.5;attr.setXYZ(i,attr.getX(i),y,.38*attr.getX(i)**2-.10*sin(y*PI))}
 geo.computeVertexNormals()
 for(const [a,y,off,len,rx,ry,tx,ty] of plan.foliage){
 let base=group(tree,0,y,0);base.rotation.y=a
 const b=mesh(base,geo,leaves,0,.2,off*len)
 b.scale.set(.14+len*.46,len*(1-off)+.11,1)
 b.rotation.x=rx;b.rotation.y=ry
 let twig=mesh(base,geo,leaves,0,.14,len*.45)
 twig.scale.set(.16+len*.26,.24+len*.29,1);twig.rotation.x=tx;twig.rotation.y=ty
 }
}
export function assembleTree(tree,spruce,plan){
 tree.name='11 • Evergreen'
 tree.scale.x=tree.scale.z=.958
 treeFoot(tree)
 cyl(tree,wood,.056,.12,2.64,0,1.32,0)
 branches(tree,spruce,plan)
 const radial=(u,offset=0)=>1.08-u*.955+offset
 stringLights(tree,u=>v(sin(u*40)*radial(u),.48+2.347*u,cos(u*40)*radial(u)),134)
 const ornaments=[]
 for(let i=0;i<87;i++){
 let u=(i+.5)/87,a=i*2.4,r=radial(u,.012),x=sin(a)*r,y=.47+u*2.29,z=cos(a)*r
 ornaments.push(v(x,y,z))
 let b=group(tree,x,y,z);b.rotation.y=a
 if(i%9===2){
 let pts=[v(0,-.136),v(0,.08),v(.026,.126),v(.075,.125),v(.1,.078)]
 tube(b,ivory,pts,.022);b.rotation.z=-.39
 for(let j=0;j<7;j++){let band=cyl(b,red,.023,.023,.017,0,-.12+j*.034,0,12);band.rotation.z=.35}
 }else if(i%7===0){
 for(let j=0;j<6;j++){let g=group(b);g.rotation.z=j*PI/3;box(g,ivory,.012,.086,.014,0,.04,0)
 for(let s of [-1,1])box(g,ivory,.01,.04,.01,.013*s,.056,0).rotation.z=-s*.87}
 }else{
 const [rad,style]=plan.ornaments[i]
 ball(b,[candy,brass,candy,teal,brass,ivory][style],rad,0,0,0)
 cyl(b,gold,.021,.023,.027,0,rad,0,10)
 ring(b,bronze,.018,.004,0,rad+.026,0)
 }}
 treeRibbons(tree,ornaments)
 let topper=group(tree,0,3.146,.014);topper.rotation.y=-.31;topper.userData.keep=true
 cyl(tree,brass,.014,.019,.261,0,2.943,.013,12)
 polestar(topper,.278,8)
 combine(topper,true)
 treeJewels(tree,radial)
 glow(topper,0xffb331,1.56,0,0,.12,.88)
 for(let i=0;i<8;i++){const ray=glow(topper,0xffd589,.81,0,0,.12,.45);ray.material=ray.material.clone();ray.material.rotation=i*PI/4;ray.scale.y=.028}
 batchGlows(tree);combine(tree,true)
 return topper
}
