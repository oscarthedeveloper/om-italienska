const zip=new JSZip(),log=[],report=document.querySelector('p'),title=document.querySelector('h1')
async function run(){
const routes=[['start','home','h1'],['artikel','reader&article=IT-CLI-02','.article-table'],['register','shelf','.directory-volume'],['larstig','path','.path-step'],['jamforelse','reader&article=IT-SVE-01','.comparison'],['notis','reader&article=IT-NOM-03','.tip-title'],['ovningar','exercises','.workshop-catalog'],['grammatik','exercises&book=quick','[data-option]'],...['verbdrillen','tabellpussel','konstruktioner','ordfoljd','ordkort','skrivdrillen','kunskapsprov','repetition'].map(n=>[n,'exercises&tool='+n,'.workshop-activity'])]
const version=0
for(const [w,h] of [[320,740],[640,400],[390,844],[1440,900]])for(const [name,route,sel] of routes){
 const frame=document.createElement('iframe')
 frame.width=w;frame.height=h
 const loaded=new Promise(res=>frame.onload=res)
 frame.srcdoc=docs[version].replace('ROUTEHERE','view='+route).replaceAll('prefers-reduced-motion:no-preference','max-width:0px')
 document.body.append(frame);await loaded
 const d=frame.contentDocument
 await d.fonts.ready
 if(!d.querySelector(sel))throw Error(name+' saknas '+d.body.innerText.slice(0,200))
 for(const theme of ['light','dark']){
 if(theme==='dark')d.querySelector('#italo-theme').click()
 const id=(version?'fore':'efter')+'-'+name+'-'+w+'-'+theme
 title.textContent=id
 const target=name==='jamforelse'?d.querySelector('.comparison'):name==='notis'?d.querySelector('.tip-title'):null
 const html=d.documentElement.cloneNode(true)
 html.querySelectorAll('script,link,meta,title,[hidden],dialog').forEach(e=>e.remove())
 const stats={id,extra:d.documentElement.scrollWidth-d.documentElement.clientWidth,wide:[...d.querySelectorAll('body *')].filter(el=>el.getBoundingClientRect().right>d.documentElement.clientWidth+1&&el.offsetWidth&&!el.closest('.table-scroll,.formula,.sr-only')).slice(0,6).map(el=>el.className||el.tagName),animations:d.getAnimations().length,rects:[]}
 for(const el of d.querySelectorAll('.intro h1,.intro p,.dock small,.home-nav a,.end a,.archive-heading h1,.workshop-filters label,.workshop-prompt,.document-heading h1,.article-section-body p')){
 if(!el.offsetWidth)continue
 const r=d.createRange();r.selectNodeContents(el)
 const st=frame.contentWindow.getComputedStyle(el)
 for(const b of r.getClientRects())if(b.top<h&&b.width>1&&b.height>1&& !el.matches('label'))stats.rects.push([el.className||el.tagName,st.color,st.fontSize,...[b.x,b.y,b.width,b.height].map(Math.round)])
if(el.matches('label')){let b=el.getBoundingClientRect();if(b.y<h)stats.rects.push(['filter',st.color,st.fontSize,Math.round(b.x)+2,Math.round(b.y)+2,42,10])}
 }
 log.push(stats)
 if(w===320||w===640)continue
 for(const st of html.querySelectorAll('style'))st.textContent=st.textContent.replaceAll(':root','html')
html.style.width=d.documentElement.clientWidth+'px'
const source=new XMLSerializer().serializeToString(html)
 for(const y of target?[Math.max(0,Math.round(target.getBoundingClientRect().top)-60)]:name==='start'?[0,Math.max(0,d.documentElement.scrollHeight-h)]:w===390&&d.querySelector('.workshop-activity')&&d.documentElement.scrollHeight>h?[0,Math.min(d.documentElement.scrollHeight-h,Math.round(d.querySelector('.workshop-activity').getBoundingClientRect().top))]:[0]){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'"><foreignObject width="100%" height="'+(h+y)+'" y="-'+y+'">'+source+'</foreignObject></svg>'
 const img=new Image()
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
 await img.decode()
 const c=document.createElement('canvas');c.width=w;c.height=h
 const ctx=c.getContext('2d');ctx.drawImage(img,0,0)
 const blob=await new Promise(r=>c.toBlob(r,'image/png'))
 zip.file(id+(y?'-slut':'')+'.png',blob)
if(!version&&!y){
 const lum=rgb=>rgb.reduce((s,n,i)=>s+[.2126,.7152,.0722][i]*(n<=10?n/3294.6:((n/255+.055)/1.055)**2.4),0)
 const bg=new Image()
 bg.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('</style>','*{-webkit-text-fill-color:transparent!important}</style>'))
 await bg.decode();ctx.drawImage(bg,0,0)
 const pixels=ctx.getImageData(0,0,w,h).data
 for(const rec of stats.rects){
 const [tag,color,size,x,y,bw,bh]=rec,fg=lum(color.match(/\d+/g).slice(0,3).map(Number))
 let min=100
 for(let j=y;j<Math.min(y+bh,h);j+=2)for(let i=x;i<Math.min(x+bw,w);i+=2){
 const offset=(j*w+i)*4
 if(pixels[offset+3]<255)continue
 const l=lum(Array.from(pixels.subarray(offset,offset+3)))
 min=Math.min(min,(Math.max(l,fg)+.05)/(Math.min(l,fg)+.05))
 }
 rec.push(+min.toFixed(2))
 }
}
 }
 }
 frame.remove()
}
zip.file('kontroll.json',JSON.stringify(log,null,2))
const a=document.querySelector('a')
a.href=URL.createObjectURL(await zip.generateAsync({type:'blob'}));a.hidden=false
title.textContent='Bildprov klart '+log.length
report.textContent=log.filter(x=>x.extra>0||x.animations).map(x=>x.id+' '+x.extra+'px').join(', ')||'Ingen sidscroll'
}
run().catch(e=>{title.textContent='Fel '+e.message;report.textContent=e.stack})
