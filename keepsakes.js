import {T,PI,tau,v,texture,mesh,mat,lit,ball,cyl,ring,tube,box,group,glow,ivory,brass,dark,red,shiny,combine,scene,sin,cos,smooth} from './world.js'
import {star} from './cabin.js'
const chocolate=[mat(0x532523,{shininess:46}),mat(0x9d5133),mat(0xffeabe)]
const foil=[shiny(0xe22a47),shiny(0x15ad9d),shiny(0xfb9e26),shiny(0x955ddd)]
const cream=mat(0xffeed4),rose=mat(0xff9e93),leaf=mat(0x38775d),light=lit(0xffedb7)
const mints=[mat(0xa4d993),mat(0xf28c57),mat(0x8495d4)]
const names=['风中芽','橘子雨','月见花']
const raffia=[mat(0xb98955,{shininess:8}),mat(0xd1a56a,{shininess:12}),mat(0x9d6d43,{shininess:6})]
const biscuit=[mat(0xd59b59,{shininess:22}),mat(0xe4b970,{shininess:18}),mat(0xb9783f,{shininess:20})]
const biscuitEdge=mat(0x8e4e2d,{shininess:14})
const icing=mat(0xffe8c4,{shininess:32})
const jelly=[mat(0xee5a69,{shininess:65}),mat(0xffae48,{shininess:65}),mat(0x65c9a5,{shininess:65}),mat(0x9c7bea,{shininess:65})]
function praline(g,i){
 const m=chocolate[i%3],accent=chocolate[(i+2)%3]
 cyl(g,brass,.074,.06,.022,0,.011,0,24)
 if(i%2)ball(g,m,.067,0,.04,0).scale.y=.046
 else box(g,m,.121,.073,.121,0,.051,0,.024)
 for(let k=-1;k<2;k++)tube(g,accent,Array.from({length:13},(_,j)=>{
 const x=(j-6)*.008,z=.02*k+.009*sin(j*.6)
 return v(x,(i%2?.041+.046*Math.sqrt(1-(x*x+z*z)/.0045):.088),z)
 }),.0036)
 if(i%2===0)star(g,brass,.018,.017,.094,0).rotation.x=-PI/2
}
function sweet(g,i){
 const m=foil[i%4]
 ball(g,m,.053,0,.063,0).scale.z=.071
 for(let s of [-1,1]){
 const a=cyl(g,m,.044,.011,.06,0,.063,s*.091,8);a.rotation.x=s*PI/2
 ring(g,brass,.015,.004,0,.063,s*.066)
 }
 for(let z of [-.022,0,.022])ring(g,cream,z?.051:.054,.004,0,.063,z)
 // Thin twisted ends and a second fold give the wrapper a crinkled edge.
 for(const side of [-1,1]){
  tube(g,cream,[v(side*.043,.062,-.064),v(side*.062,.073,-.053),v(side*.068,.061,-.036)],.0023)
  tube(g,cream,[v(side*.043,.062,.064),v(side*.062,.073,.053),v(side*.068,.061,.036)],.0023)
 }
}
function cookie(g,i){
 const m=biscuit[i% biscuit.length]
 cyl(g,m,.071,.068,.019,0,.014,0,28)
 ring(g,biscuitEdge,.067,.004,0,.014,0).rotation.x=PI/2
 ring(g,icing,.047,.0024,0,.025,0).rotation.x=PI/2
 const chips=[[-.027,.022],[.022,.029],[.041,-.016],[-.012,-.037],[-.045,-.008]]
 for(const [x,z] of chips){
  const chip=ball(g,i%2?biscuitEdge:chocolate[(i+1)%3],.008,x,.027,z)
  chip.scale.set(.008,.00336,.00576)
 }
}
function gummy(g,i){
 const m=jelly[i%jelly.length]
 const body=ball(g,m,.061,0,.063,0)
 body.scale.set(.05673,.04392,.04392)
 ring(g,icing,.043,.0022,0,.085,0).rotation.x=PI/2
 for(let k=0;k<5;k++){
  const a=k*1.256+i*.21
  ball(g,icing,.0048,.036*cos(a),.102,.036*sin(a))
 }
}
function wafer(g,i){
 const m=biscuit[(i+1)%biscuit.length]
 box(g,m,.112,.064,.074,0,.045,0,.016)
 for(let side of [-1,1]){
  box(g,chocolate[(i+side+3)%3],.118,.008,.078,0,.076,side*.014,.003)
  tube(g,icing,[v(-.048,.081,side*.02),v(0,.084,side*.02+.008),v(.048,.081,side*.02)],.0021)
 }
}
function drawerSnack(g,i,j){
 const choices=j===0?[praline,cookie,gummy]:j===1?[sweet,sweet,sweet,sweet,cookie,cookie,wafer,gummy]:[praline,wafer,cookie]
 choices[i%choices.length](g,i)
}
// Kept as a small reusable sweet shape for the drawer food assortment.
function spirit(g,i){
 const hue=mints[i],base=[0x3f9893,0xc05b38,0x514a8c][i]
 cyl(g,mat(base),.117,.125,.033,0,.017,0,48)
 ring(g,brass,.12,.003,0,.025,0).rotation.x=PI/2
 ball(g,hue,.107,0,.034,0).scale.y=.02
 const body=group(g,0,.047,.004)
 ball(body,hue,.046,0,.045,0).scale.y=.053
 ball(body,hue,.071,0,.105,0).scale.y=.064
 ball(body,cream,.061,0,.096,.025).scale.set(.062,.047,.048)
 for(let s of [-1,1]){
 ball(body,cream,.019,s*.027,.013,.028)
 const hand=ball(body,cream,.016,.045*s,.045,.021);hand.scale.y=.026;hand.rotation.z=s*.53
 ball(body,dark,.0065,s*.024,.101,.07)
 ball(body,light,.0019,s*.024-.002,.103,.076)
 ball(body,rose,.006,s*.038,.091,.062).scale.y=.003
 for(let j=0;j<3;j++){
 const sprig=ball(g,j%2?leaf:hue,.009,s*(.067+.01*j),.065,-.018+j*.014)
 sprig.scale.y=.018+j*.004;sprig.rotation.z=-s*(.27+j*.21)
 }
 }
 tube(body,dark,[v(-.006,.09,.073),v(0,.086,.073),v(.006,.09,.073)],.0014)
 if(i===0){
 tube(body,leaf,[v(0,.16,0),v(0,.177,0),v(-.005,.196,0)],.003)
 for(let s of [-1,1])ball(body,leaf,.014,.022*s,.188,0).scale.set(.029,.011,.016)
 for(let s of [-1,1])ball(body,cream,.022,.057*s,.136,-.024)
 }else if(i===1){
 cyl(body,hue,.019,.086,.047,0,.166,0,36)
 for(let j=0;j<7;j++)ball(body,cream,.009,.055*cos(j),.166,.055*sin(j))
 ball(body,leaf,.013,0,.195,0)
 ball(body,brass,.013,0,.097,.076).scale.y=.007
 }else{
 for(let j=0;j<8;j++){let f=group(body);f.rotation.z=j*PI/4;ball(f,hue,.02,0,.082,-.01).scale.y=.032;f.position.y=.099}
 star(body,brass,.027,.041,.155,.049)
 tube(body,brass,[v(-.041,.037,.038),v(-.078,.09,.049),v(-.09,.162,.045)],.002)
 star(body,light,.023,-.09,.162,.045)
 }
}
// Fixed, irregular resting poses keep items in place when reopening a drawer.
const drawerPoses=[
 [
  [-.327,-.328,1.03,-.19],
  [-.345,.015,1.84,-.21],
  [-.314,.306,2.24,-.15]
 ],
 [
  [-0.455,0.371,-1.407],
  [-0.394,-0.132,0.01],
  [-0.451,0.149,1.086],
  [-0.459,-0.38,1.227],
  [-0.199,-0.294,0.667],
  [-0.196,0.241,-0.372],
  [-0.522,-0.089,0.122],
  [-0.185,-0.032,-0.193]
 ],
 [
  [-0.21,0.385,0.47],
  [-0.346,0.291,1.45],
  [-0.501,0.37,-0.57],
  [-0.189,0.165,-0.77],
  [-0.449,0.077,0.7],
  [-0.297,-0.049,-1.13],
  [-0.49,-0.174,-0.33],
  [-0.176,-0.216,0.24],
  [-0.351,-0.315,0.59],
  [-0.498,-0.395,1.04]
 ]
]
function raffiaFill(tray,j){
 const strands=20
 for(let i=0;i<strands;i++){
  const row=Math.floor(i/5),col=i%5
  const x=-.56+col*.108+(row%2)*.022
  const z=-.43+row*.215+(i%3-.9)*.026
  const sway=(i%2?-1:1)*(.028+.009*(i%4))
  const y=-.087+(i%3)*.002
  const pts=[v(x-.065,y-.004,z-.035),v(x-.027,y+.012,z+.018),v(x+.018+sway,y+.018,z+.045),v(x+.064,y-.002,z+.009)]
  tube(tray,raffia[i%raffia.length],pts,.0026)
 }
}
export function drawerContents(drawer,j){
 const items=[],poses=drawerPoses[j]
 const tray=drawer.tray=group(drawer)
 tray.userData.keep=true
 box(tray,mat(0x503438),.53,.018,.974,-.334,-.112,0,.006)
 box(tray,brass,.53,.006,.977,-.334,-.119,0,.002)
 raffiaFill(tray,j)
 const foodKinds=[2,1,2]
 const foodNames=[
  ['榛果夹心','莓果曲奇','焦糖软糖'],
  ['莓果糖','薄荷糖','橙子糖','葡萄糖','蜂蜜曲奇','可可曲奇','柠檬威化','葡萄软糖'],
  ['黑巧克力','榛子巧克力','白巧克力','海盐脆饼','焦糖威化','可可曲奇','牛奶软糖','杏仁夹心','莓果松露','椰香饼干']
 ]
 for(const [i,[x,z,yaw,pitch=0]] of poses.entries()){
 const o=group(tray,x,-.103,z)
 o.rotation.set(pitch,yaw,0,'YXZ')
  o.scale.setScalar(j===0?.66:1)
  if(j===0)o.position.y+=.125*.66*Math.abs(sin(pitch))
 o.userData.keep=true
  drawerSnack(o,i,j)
 combine(o,true)
  items.push({o,name:foodNames[j][i%foodNames[j].length],kind:foodKinds[j]})
 }
 return items
}
export function dreamBear(o,hit,play,notify){
 const glints=group(scene,-2.48,.94,-1.26)
 const dots=[]
 for(let i=0;i<13;i++){
 const t=group(glints),size=.016+.006*(i%4)
 if(i%3===0)star(t,light,size,0,0,0)
 else ball(t,light,size*.31,0,0,0)
 glow(t,i%2?0xa8faff:0xffc768,size*6,0,0,0,.62)
 dots.push(t)
 }
 let awake=false,w=0,phase=0
 // The mattress needs only the lowest point. Project the same vertices
 // on world Y instead of allocating and extending a 3D box per substep.
 const parts=[]
 o.traverse(child=>{if(child.isMesh)parts.push(child)})
 function bottom(){
  o.updateWorldMatrix(false,true)
  let low=Infinity
  for(const m of parts){
   const e=m.matrixWorld.elements,p=m.geometry.attributes.position
   const a=e[1],b=e[5],c=e[9],d=e[13]
   for(let i=0;i<p.count;i++){
    const y=a*p.getX(i)+b*p.getY(i)+c*p.getZ(i)+d
    if(y<low)low=y
   }
  }
  return low
 }
 hit(o,()=>awake?'哄小熊入睡':'唤醒梦游熊',()=>{
 if(!o.userData.uncovered)return
 awake=!awake;play(awake?'dream':'bed')
 notify(awake?'梦游熊醒了 · 再点一下哄它睡觉':'晚安，梦游熊')
 })
 return (dt,k,reset=false)=>{
 o.userData.uncovered=k>.87
 if(!o.userData.uncovered||reset)awake=false
 phase+=dt
 w=reset?0:Math.max(0,Math.min(1,w+dt*(awake?1.15:-2.9)))
 const a=smooth(w)
 o.rotation.set(-1.48+1.39*a+.047*sin(phase*4)*a,.51*a,.16*a*sin(phase*4.4),'YXZ')
 o.scale.y=.84+.014*sin(phase*3)
 o.position.y=0
 o.position.y=.661-bottom()+.036*a*(1+sin(phase*4.4))
 glints.visible=w>0
 if(w>0)dots.forEach((t,j)=>{
 const phi=j*2.4+phase*1.8,y=(phase*.47+j/13)%1
 t.position.set(.28*cos(phi),.06+.61*y,.245*sin(phi))
 t.rotation.set(.3,1,phase+j);t.scale.setScalar(a*sin(y*PI))
 })
 }
}
