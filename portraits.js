import {stage} from './collection.js'
import {crew} from './figures.js'
import {prepareFigures} from './figures.js'
async function run(){
 await prepareFigures()
 const c=document.createElement('canvas'),view=stage(c,320),sheet=document.createElement('canvas')
 sheet.width=1280;sheet.height=Math.ceil(crew.length/4)*320
 const ctx=sheet.getContext('2d')
 for(let i=0;i<crew.length;i++){
 view.display(i);view.render(-.26,-.06)
 ctx.drawImage(c,i%4*320,Math.floor(i/4)*320)
 }
 await fetch('/0',{method:'POST',body:await new Promise(r=>sheet.toBlob(r,'image/webp',.95))})
 await report('done')
}
run().catch(e=>report('ERROR '+e.stack))
