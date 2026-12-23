// Stocking toys have their own assets. Never allocate an album ID or draw a gift.
import * as T from 'three'
import {scenePool} from './model-bytes.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {detailSlot} from './closeup.js'
import snow from './stockings/snowman.glb'
import ship from './stockings/rocket.glb'
import cookie from './stockings/cookie.glb'
import planet from './stockings/planet.glb'
import star from './stockings/star.glb'
import penguin from './stockings/penguin.glb'
import santa from './stockings/santa.glb'
const bytes=[snow,ship,cookie,planet,star,penguin,santa]
export const stockingTypes=['snowman','rocket','cookie','planet','star','penguin','santa']
export const stockingNames=['雪绒邮差','糖霜火箭','姜饼领航员','蜜桃小土星','铃光许愿星','极光小企鹅','星夜圣诞老人']
const templates=new Map()
const hidden=new T.MeshBasicMaterial({visible:false,side:T.DoubleSide})
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const pool=scenePool(bytes,async(binary,i)=>{
  const {scene}=await loader.parseAsync(binary,'')
  const b=new T.Box3().setFromObject(scene,true),size=b.getSize(new T.Vector3())
  if(!Number.isFinite(size.y)||size.y<.05||size.y>.35)throw Error('Invalid stocking model '+i)
  const scale=Math.min((i===6?.833:.58)/size.y,(i===6?.84:.659)/Math.max(size.x,size.z))
  const r=Math.min(.5*size.y*scale,[.221,.236,.226,.25,.219,.244,.341][i])
  scene.scale.setScalar(scale)
  scene.position.set(-.5*(b.min.x+b.max.x)*scale,-r-b.min.y*scale,-.5*(b.min.z+b.max.z)*scale)
  const painted=new Map()
  scene.traverse(o=>{
   if(!o.isMesh)return
   const m=o.material
   if(!painted.has(m)){
    const metal=m.metalness>.31,gloss=m.roughness<.33,light=m.name.includes('星光')
    const f=new T.MeshPhongMaterial({name:m.name,map:m.map,color:m.color,side:T.DoubleSide,
     emissive:m.color,emissiveMap:m.map,emissiveIntensity:light?.69:metal?.07:.17,
     specular:metal?0xad8351:gloss?0x524747:0x100f0e,shininess:metal?48:gloss?86:14})
    if(f.map)f.map.anisotropy=6
    painted.set(m,f)
   }
   o.material=painted.get(m)
  })
  templates.set(stockingTypes[i],{scene,i,r,h:size.y*scale})
})
export const hasStocking=id=>pool.has(stockingTypes.indexOf(id))
export const prepareStockings=id=>id==null?pool.all():pool.request(stockingTypes.indexOf(id))
export const isStocking=type=>templates.has(type)
export function stockingToy(parent,type){
 const {scene,i,r,h}=templates.get(type)
 const model=new T.Group()
 model.name=stockingNames[i];parent.add(model)
 const base=scene.clone()
 model.add(base)
 // Keep picking on the small model, even when showing the full pile.
 // This avoids ray-testing a million triangles on every pointer movement.
 const pick=base.clone()
 pick.traverse(o=>{if(o.isMesh)o.material=hidden})
 base.traverse(o=>{if(o.isMesh)o.raycast=()=>{}})
 model.add(pick)
 let slot=null
 return {model,r,h,name:stockingNames[i],index:i,
  show(enabled){
   if(enabled&&!slot)slot=detailSlot(model,25+i)
   if(!enabled&&slot){slot.dispose();slot=null}
  },
  get fine(){return !!slot?.ready},
  dispose(){slot?.dispose();slot=null}
 }
}
export function focusStockings(active,held,camera){
 let best=null,rank=Infinity
 for(const b of active)if(b.stocking){
  const dist=b.o.position.distanceToSquared(camera.position)
  if(b===held){best=b;break}
  if(dist>7.84&&b.age>3)continue
  const value=dist+(b.age<2.3?-24:0)+(b.type==='santa'?-1:0)
  if(value<rank){rank=value;best=b}
 }
 for(const b of active)if(b.stocking)b.stocking.show(b===best)
}
