import catalog from './references.json'
export function referenceBook(names,button){
 const d=document.createElement('dialog')
 d.id='sourceBook'
 const style=document.createElement('style')
 style.textContent='#sourceBook{box-sizing:border-box;width:min(850px,94vw);max-width:none;height:min(850px,90dvh);max-height:none;padding:0;margin:auto;overflow:auto;background:#f9f5ee;border:none;color:#32293b;box-shadow:0 14px 65px #12091955;border-radius:18px;font:14px/1.5 "Microsoft YaHei",sans-serif;overscroll-behavior:contain;text-align:left;touch-action:pan-y}#sourceBook::backdrop{background:#0f0e1bbe}#sourceBook *{box-sizing:border-box}#sourceBook .top{background:#30233f;color:#f8f0db;position:sticky;top:0;padding:20px 26px 16px;z-index:2}#sourceBook h2{color:#fff1ca;font:600 22px/1.3 "Microsoft YaHei";margin:0 0 8px;display:block;letter-spacing:1px}#sourceBook .top p{margin:0 0 14px;font-size:13px;letter-spacing:0;line-height:1.55;max-width:92%}#sourceBook button.x{position:absolute;right:14px;top:12px;font:24px Arial;padding:0;border:1px solid #ffffff42;color:white;background:#ffffff10;border-radius:50%;width:33px;height:33px;cursor:pointer}#sourceBook input{background:#fff9ef;color:#30233f;font:14px "Microsoft YaHei";padding:9px 14px;border:0;border-radius:9px;width:100%;user-select:text}#sourceBook .refrow{display:grid;grid-template-columns:130px 1fr 182px 68px;gap:12px;align-items:center;padding:14px 26px;border-bottom:1px solid #e7e0d4;user-select:text;line-height:1.55;color:#3b3340}#sourceBook .refrow[hidden]{display:none}#sourceBook .refrow small{font:11.5px/1.5 "Microsoft YaHei";color:#726270;display:block}#sourceBook b{letter-spacing:.03em;font-size:15px;color:#372445}#sourceBook .refrow a{color:#745129;text-decoration:underline;text-underline-offset:4px;white-space:nowrap;cursor:pointer}#sourceBook .refrow i{color:#774168;font:700 11px Arial;background:#eee0e6;border-radius:6px;padding:4px 7px;display:inline-block;letter-spacing:.04em}#sourceBook i.san{color:#185f67;background:#d5ece8}#sourceBook .empty{padding:28px;text-align:center} @media(max-width:720px){#sourceBook .top{padding:14px 16px}#sourceBook h2{font-size:18px}#sourceBook button.x{top:8px;height:29px;width:29px;line-height:26px}#sourceBook .top p{font-size:12px;max-width:100%}#sourceBook .refrow{grid-template-columns:1fr 68px;padding:13px 16px;gap:5px 9px}#sourceBook .code{grid-column:1/3}#sourceBook .code small{display:inline;padding-right:10px}#sourceBook .original{grid-column:1/3}#sourceBook .original small{display:inline;margin-left:10px}#sourceBook .refrow a{grid-column:2;grid-row:2}}'
 document.head.append(style)
 const labels=['美乐蒂','太妃糖','海盐椰子','小鹿','熊猫','半鱼人','巧克猫','皮亚诺','帕恰狗','布丁狗','小龙','鲸鱼','猫头鹰的智慧','山姆企鹅','栗色玩偶']
 const rows=catalog.map((r,i)=>'<div class="refrow"><div class="code"><small>NO. '+String(i+1).padStart(2,'0')+'</small><i class="'+(r.brand==='Sanrio'?'san':'')+'">'+r.brand+'</i></div><div><b>'+r.name+'</b><small>'+r.series+'</small></div><div class="original">'+(names[i]===r.name?labels[i]:names[i])+'<small>'+r.match+'</small></div><a rel="noopener noreferrer" target="_blank" href="'+r.url+'">官网 ↗</a></div>').join('')
 d.innerHTML='<div class="top"><button class="x" aria-label="关闭参考名录">×</button><h2>玩偶原名对照</h2><p>三丽鸥列出角色名，泡泡玛特列出单款名。舱内模型依据所提供的三视图独立重建。中文简称方便查找，原名与系列可在品牌官网查看。</p><input type="search" placeholder="搜索原名、系列、品牌或中文简称" aria-label="筛选参考玩偶"></div>'+rows+'<div class="empty" hidden>未找到匹配款式</div>'
 document.body.append(d)
 const input=d.querySelector('input'),all=[...d.querySelectorAll('.refrow')]
 function filter(){
  const q=input.value.trim().toLowerCase()
  for(const [i,r] of all.entries())r.hidden=!(r.textContent+(catalog[i].brand==='Sanrio'?'三丽鸥三利欧':'泡泡玛特泡泡马特')).toLowerCase().includes(q)
  d.querySelector('.empty').hidden=all.some(r=>!r.hidden)
  d.scrollTop=0
 }
 input.oninput=filter
 d.querySelector('.x').onclick=()=>d.close()
 d.addEventListener('keydown',e=>e.stopPropagation())
 d.addEventListener('pointerdown',e=>e.stopPropagation())
 d.addEventListener('wheel',e=>e.stopPropagation())
 d.onclick=e=>{if(e.target===d)d.close();e.stopPropagation()}
 button.onclick=()=>{input.value='';d.showModal();filter()}
 return d
}

