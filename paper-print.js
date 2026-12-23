// Labels for the two sides outside the field of view of the photograph.
export function printPanel(c,{s,contents,ink,paper,trim,en,series}){
  c.fillStyle=paper;c.fillRect(0,0,512,800)
  c.fillStyle=trim;c.globalAlpha=.13
  if(s===4)for(let x=0;x<512;x+=57)c.fillRect(x,0,30,800)
  else for(let y=0;y<800;y+=58)for(let x=0;x<550;x+=58){
   c.save();c.translate(x+((y/58)%2)*29,y);c.rotate(.7854);c.fillRect(-5,-5,10,10);c.restore()
  }
  c.globalAlpha=1
  c.strokeStyle=ink;c.lineWidth=2;c.strokeRect(23,22,466,756)
  c.fillStyle=ink;c.textAlign='center'
  c.font='bold 24px Georgia';c.fillText('N O Ë L   O R B I T',256,76)
  c.font='bold 37px Georgia';c.fillText(en,256,140,400)
  c.font='bold 26px "Microsoft YaHei",sans-serif';c.fillText(series.name,256,189,395)
  c.fillRect(69,222,374,2)
  if(contents){
   const n=series.regular.length
   for(const [j,m] of series.regular.entries()){
    const y=245+(j+.67)*356/n
    c.textAlign='left';c.font='bold 22px "Microsoft YaHei"';c.fillText(m.cn,69,y,150)
    c.textAlign='right';c.font='italic 21px Georgia';c.fillText(m.en,443,y,215)
   }
   c.textAlign='center';c.font='bold 24px Georgia'
   c.fillText('SECRET    ✧    1 / '+series.denominator,256,652)
  }else{
   c.strokeStyle=ink;c.lineWidth=3
   for(const r of [126,136]){c.beginPath();c.arc(256,411,r,0,2*Math.PI);c.stroke()}
   c.font='bold 132px Georgia';c.fillText('0'+(s+1),256,451)
   c.font='bold 22px Georgia';c.fillText('✦   '+series.regular.length+'  STYLES   /   1  SECRET   ✦',256,642)
  }
  c.fillRect(69,695,374,2)
  c.font='19px "Microsoft YaHei"';c.fillText('星夜号   ·   补绘面',256,742)
}
