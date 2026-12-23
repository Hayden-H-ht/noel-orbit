import {Group,Vector3} from 'three'
import {loadPopModel,loadDetail,disposeModel,fitModel} from './popmart.js'
import {rigPendant,releaseRig} from './pop-rig.js'
import {automatic} from './model-bytes.js'

// Stable stage actor so costume, food and elapsed animation time survive
// the arrival of a detailed mesh. The instance from the box is reparented.
export function pendantActor(entry){
 const doll=new Group()
 let rig=null,asset=null,last={}
 doll.name='Partner · '+entry.cn
 function mount(model){
  const prev=asset
  if(prev&&prev!==model){rig.stage(false);prev.removeFromParent()}
  model.position.setScalar(0)
  model.visible=true;doll.add(model)
  asset=model;rig=rigPendant(model)
  rig.stage(true);fitModel(model)
  rig.pose(last,0)
 }
 return {
  entry,doll,mount,
  pose(p,dt){last=p;rig?.pose(p,dt)},
  get h(){return asset?.userData.height||.643},
  get mouth(){return rig?.mouth()||new Vector3(0,.065,.17)},
  get ready(){return !!asset?.userData.high},
  get asset(){return asset},
  dispose(){rig?.stage(false);asset?.removeFromParent();doll.removeFromParent();asset=null;rig=null}
 }
}

// A duet can use a second acquired pendant. Release only that guest's own
// detailed geometry. Shared scene geometry belongs to the model cache.
export function pendantGuest(entry){
 const actor=pendantActor(entry),request=new AbortController()
 const {signal}=request
 const detach=actor.dispose
 let high
 function attach(mesh){
  rigPendant(mesh)
  actor.mount(mesh)
 }
 loadPopModel(entry).then(model=>{
  if(!signal.aborted&&!high)attach(model)
 }).catch(e=>{if(!signal.aborted)console.warn('合演伙伴暂未载入',e)})
 if(automatic)loadDetail(entry,null,signal).then(model=>{
  if(signal.aborted){disposeModel(model);return}
  high=model
  if(actor.asset)releaseRig(actor.asset)
  attach(model)
 }).catch(e=>{if(!signal.aborted)console.warn('合演精细网格暂未载入',e)})
 actor.dispose=()=>{
  request.abort()
  if(actor.asset)releaseRig(actor.asset)
  detach()
  if(high)disposeModel(high)
  high=null
 }
 return actor
}
