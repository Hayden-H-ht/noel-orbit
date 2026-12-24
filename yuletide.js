import {PI,tau,cos,sin,group,box,cyl,v,tube} from './world.js'
import {grid,lathe,polarRing,ellipsoid,seal} from './joinery.js'
import {evergreen,claret,brass,copper,champagne,deepTeal,holly,oxblood} from './interior-finishes.js'
import {bow} from './stern.js'

// The base is a pleated tree skirt over a brass-footed velvet drum.
export function treeFoot(tree){
 const base=group(tree)
 base.name='Fluted tree drum'
 for(const [m,start,r] of [[holly,0,.78],[champagne,.917,.781],[oxblood,.949,.782]]){
  grid(base,m,192,9,(u,t)=>{
   const s=start?t*.026+start:t
   const a=u*tau,flute=.024*cos(24*a)*s,k=s*.41+.369+flute
   return [k*cos(a),.141*(1-s)**1.57+.007+.024*(.5+.5*sin(24*a))*s**1.7+(start?.003:0),k*sin(a),u*4,s]
  })
 }
 lathe(base,deepTeal,[[0,.033],[.494,.033],[.492,.114],[.433,.31],[.401,.377],[0,.38]],0,0,0,56)
 for(const [r,y,d] of [[.49,.086,.025],[.476,.124,.008],[.436,.284,.009],[.423,.356,.026]])polarRing(base,brass,r,d,0,y,0,64).rotation.x=PI/2
 for(let j=0;j<24;j++){
  const a=PI*j/12,g=group(base);g.rotation.y=a
  if(j%2===0)seal(g,champagne,.055,.013,0,.209,.461,5,.51)
  else box(g,copper,.016,.147,.023,0,.205,.461).rotation.x=-.329
 }
}
export function treeRibbons(tree,existing){
 const placements=[[-.56,1.47,.662],[-.209,2.259,.496],[-.788,.838,.721],[.697,1.626,.597],[-1.914,2.013,.549],[2.153,1.238,.637],[-2.156,.91,.611],[3.072,1.865,.58]]
 for(const [theta,height,size] of placements){
  let result,score=-Infinity
  // Find a gap between the painted ornaments, keeping each knot on the foliage.
  for(let i=-4;i<=4;i++)for(let j=-5;j<=5;j++){
   const a=theta+.093*i,h=height+.037*j,r=1.08-.955*(h-.47)/2.4+.038
   const p=v(r*sin(a),h,r*cos(a))
   let dist=Infinity
   for(let q of existing)dist=Math.min(dist,p.distanceTo(q))
   const w=Math.min(dist,.228)-.003*(i*i+j*j)
   if(w>score){result={p,a};score=w}
  }
  const g=group(tree,...result.p.toArray());g.rotation.y=result.a
  bow(g,0,0,0,size)
  existing.push(result.p)
 }
}

import * as T from 'three'
import {v as vec,glow,mesh,lit,shiny} from './world.js'
import {goldFoil,champagne as goldPlate,warm} from './interior-finishes.js'
export function treeJewels(tree,radial){
 const pearl=lit(0xffcf74);pearl.color.multiplyScalar(1.937)
 const g=new T.SphereGeometry(1,7,5)
 for(let i=0;i<475;i++){
  const t=i/475,a=t*31.419+1.735,r=radial(t,.075),y=.423+2.293*t+.061*cos(7*a)
  const p=mesh(tree,g,i%7===0?pearl:i%3?goldFoil:goldPlate,r*sin(a),y,r*cos(a))
  p.scale.setScalar(i%7===0?.013:.009)
  if(!(i%7))glow(tree,0xff9926,.24,p.position.x,y,p.position.z,.65)
 }
 for(let j=0;j<24;j++){
  const t=j/24,a=2.4*j+.79,r=radial(t,.029),y=.51+t*2.151
  const p=group(tree,r*sin(a),y,r*cos(a))
  p.scale.setScalar(.81+.207*sin(13*j))
  const m=j%3===0?oxblood:j%3===1?goldFoil:claret
  grid(p,m,72,17,(u,t)=>{
   const q=tau*u,r=(.09+.006*sin(12*q+1.24*t))*sin(t*PI)
   return [sin(q)*r,-.108*cos(t*PI),cos(q)*r]
  })
  cyl(p,brass,.026,.023,.035,0,.106,0,12)
  for(let i=0;i<5;i++){
   const f=tau*i/5,k=group(p,sin(f)*.095,0,cos(f)*.095)
   k.rotation.y=f
   seal(k,goldPlate,.027,.004,0,0,0,4,.32)
  }
 }
}
