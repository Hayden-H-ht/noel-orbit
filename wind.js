import * as T from 'three'
import {scenePool} from './model-bytes.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import verge from './wind/1.glb'
import winter from './wind/2.glb'
import auspice from './wind/3.glb'
import bird from './wind/4.glb'
import tent from './wind/5.glb'
import pearl from './wind/6.glb'
import still from './wind/7.glb'

export const firstWind=16
export const styles=[
 ['望际','Verge',0xb8a4a0],['冬深处','Deep Winter',0xb4cdda],
 ['祥','Auspice',0x56d5f1],['风信','Windborne',0xeabc64],
 ['黑帐篷','Black Tent',0xdb716b],['珍珠','Pearl',0xffdda5],
 ['静候者','The Still',0xff653d]
]
export function hiddenId(i){return i===11||i===15||i===22}
const bytes=[verge,winter,auspice,bird,tent,pearl,still]
const library=[]
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const pool=scenePool(bytes,async(binary,i)=>{
  const {scene}=await loader.parseAsync(binary,'')
  const bb=new T.Box3().setFromObject(scene,true)
  const height=bb.max.y-bb.min.y
  if(!Number.isFinite(height)||height<=0)throw Error('无法读取 '+styles[i][0])
  // Ground the feet at the bottom of the flight capsule. Its pivot is below the head.
  const scale=.663/height
  scene.scale.setScalar(scale)
  scene.position.set(-.5*(bb.min.x+bb.max.x)*scale,-.278-bb.min.y*scale,-.5*(bb.max.z+bb.min.z)*scale)
  const mats=new Map()
  scene.traverse(p=>{
   if(!p.isMesh)return
   const src=p.material
   if(!mats.has(src)){
    const eye=src.name.includes('眼睛'),metal=src.metalness>.3
    const m=new T.MeshPhongMaterial({name:src.name,color:src.color,map:src.map,side:T.DoubleSide,
       specular:eye?0x474040:metal?0x776860:0x0b0909,shininess:eye?75:metal?36:12,
       emissive:src.color,emissiveMap:src.map,emissiveIntensity:metal?.04:eye?.21:.185})
    if(m.map)m.map.anisotropy=4
    mats.set(src,m)
   }
   p.material=mats.get(src)
  })
  const base=new T.Group()
  base.name=styles[i][0];base.add(scene)
  library[i]=base
})
export const hasWind=id=>pool.has(id-firstWind)
export const prepareWind=id=>id==null?pool.all():pool.request(id-firstWind)
export function windFigure(id){
 const template=library[id-firstWind]
 if(!template)throw Error('风止之处模型未就绪 '+id)
 return template.clone()
}
