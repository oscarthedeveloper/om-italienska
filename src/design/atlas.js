{
 const q=s=>root.querySelector(s), mast=q('.mast'), fold=q('#fold'), links=q('#links'),stage=q('.atlas');
 function closeMenus(except){
  mast.querySelectorAll('details[open]').forEach(d=>{if(d!==except)d.open=false});
  if(!except||!links.contains(except)){links.classList.remove('mobile');fold.setAttribute('aria-expanded','false')}
 }
 fold.onclick=()=>{const show=!links.classList.contains('mobile');closeMenus();links.classList.toggle('mobile',show);fold.setAttribute('aria-expanded',show)};
 document.addEventListener('click',e=>{
  if(e.target.closest('#fold,#italo-theme')||e.target.closest('.fly')&&!e.target.closest('a'))return;
  closeMenus(e.target.closest('summary')?.parentElement)
 });
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  const d=mast.querySelector('details[open]');
  if(d){d.open=false;d.querySelector('summary').focus()}
  else if(links.classList.contains('mobile')){closeMenus();fold.focus()}
 });
 mast.onfocusout=e=>{if(e.relatedTarget&&!mast.contains(e.relatedTarget))closeMenus()};
 root.querySelectorAll('[data-down]').forEach(b=>b.onclick=e=>{if(home.hidden)return;e.preventDefault();q('.register h2').focus({preventScroll:true});q('.register').scrollIntoView()});
 const examples=[
 ['Ordföljd','Domani andiamo a Roma.','I morgon åker vi till Rom.','SVE-01'],
 ['Konjunktiv','Penso che sia una buona idea.','Jag tror att det är en bra idé.','MOD-06'],
 ['Pronomen',"Gliel’ho già detto.",'Jag har redan sagt det till henne.','CLI-02'],
 ['Konditionalis','Vorrei un caffè, per favore.','Jag skulle vilja ha en kaffe, tack.','MOD-10']
 ];
 let current=0,age=0;
 function show(i){
  current=i;age=0;
  let [label,it,sv,id]=examples[i];
  q('#phrase b').textContent=label;q('#phrase span').textContent=it;q('#phrase em').textContent=sv;
  q('#phrase').href='#view=reader&article=IT-'+id;
  [...q('.steps').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 }
 examples.forEach(([label],i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Visa exempel på '+label.toLowerCase());b.onclick=()=>show(i);q('.steps').append(b)});
 show(0);
 // Convert geographic coordinates to unit vectors once. Rotate before projecting.
 const canvas=q('canvas'),ctx=canvas.getContext('2d'),rad=Math.PI/180,{sin,cos,sqrt}=Math;
 function vector([x,y]){x*=rad;y*=rad;return [sin(x)*cos(y),sin(y),cos(x)*cos(y)]}
 const outlines=coast.map(layer=>layer.map(line=>line.map(vector))),grid=[];
 for(let i=-180;i<180;i+=10)grid.push(Array.from({length:181},(_,j)=>vector([i,j-90])));
 for(let i=-80;i<=80;i+=10)grid.push(Array.from({length:361},(_,j)=>vector([j-180,i])));
 // Uniformly seeded stippling within each polygon and a few Italian city clusters.
 let seed=73;
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
 const dots=coast.map((layer,gold)=>{
  const pts=[];
  for(const line of layer){
   const path=new Path2D();let l=180,r=-180,t=-90,b=90;
   for(const [x,y] of line){l=Math.min(l,x);r=Math.max(r,x);t=Math.max(t,y);b=Math.min(b,y);path.lineTo(x,y)}
   if(r-l>300||t<-35)continue;
   const n=(t-b)*(r-l)*(gold?64:1.55);
   for(let j=0;j<n;j++){
    const x=l+rnd()*(r-l),y=b+rnd()*(t-b);
    if(!gold&&(x< -65||x>93||y< -20||rnd()>.28+.72*Math.exp(-((x-13)**2+(y-44)**2)/440)))continue;
    if(ctx.isPointInPath(path,x,y))pts.push(vector([x,y]))
   }
   if(gold)for(const [x,y] of [[9.19,45.46],[7.68,45.07],[12.33,45.44],[11.34,44.5],[11.25,43.77],[12.5,41.9],[14.27,40.86],[13.36,38.12]]){
    for(let i=0;i<42;i++){const u=x+(rnd()-.5)*.64,v=y+(rnd()-.5)*.46;if(ctx.isPointInPath(path,u,v))pts.push(vector([u,v]))}
   }
  }
  return pts
 });
 let w,h,R,px,py,lon=stage.classList.contains('has-light')?4:0,lat=0,dx=0,dy=0,elapsed=0,last=0,frame,hover=false;
 function draw(){
  if(!w||home.hidden)return;
  const black=dark?'#efeada':'#28271f',gold=dark?'#ffbf45':'#d9910b';
  const a=(12.5+lon)*rad,f=(42+lat)*rad,A=cos(a),B=sin(a),C=cos(f),D=sin(f);
  let X,Y;
  function project(v){
   const x=v[0]*A-v[2]*B,z=v[2]*A+v[0]*B,depth=v[1]*D+z*C;
   if(depth<=0)return false;
   const k=R*2.35/sqrt(1+4.5225*(1-depth*depth));
   X=px+k*x;Y=py-k*(v[1]*C-z*D);return true
  }
  ctx.clearRect(0,0,w,h);
  function stroke(lines,color,opacity,width,fill=false){
   ctx.beginPath();
   for(const line of lines){
    let pen=false;
    for(const v of line){
     if(!project(v)){pen=false;continue}
     if(pen)ctx.lineTo(X,Y);else ctx.moveTo(X,Y);pen=true
    }
   }
   if(fill){ctx.fillStyle=color;ctx.globalAlpha=hover?.37:.16;ctx.fill()}
   ctx.lineWidth=width;ctx.strokeStyle=color;ctx.globalAlpha=opacity;ctx.stroke()
  }
  ctx.strokeStyle=black;ctx.lineWidth=.75;ctx.globalAlpha=.27;
  for(let offset of [0,3]){ctx.beginPath();ctx.arc(px,py,R+offset,0,Math.PI*2);ctx.stroke()}
  stroke(grid,black,.12,.55);stroke(outlines[0],black,.32,.6);
  function stipple(i,color,size){
   ctx.fillStyle=color;
   let j=0;
   for(const v of dots[i])if(project(v)){
    const s=size*(.5+(j++%9)/9);
    ctx.fillRect(X-s/2,Y-s/2,s,s)
   }
  }
  ctx.globalAlpha=.36;stipple(0,black,Math.min(1.5,R/340));
  // Clear a soft reading area behind the headline and caption.
  ctx.globalCompositeOperation='destination-out';ctx.globalAlpha=1;
  for(const [y,rx,ry] of [[.205,Math.min(w*.8,h*.47),h*.216],[.76,Math.min(w*.78,h*.42),h*.155]]){
   ctx.save();ctx.translate(px,h*y);ctx.scale(rx,ry);
   const fade=ctx.createRadialGradient(0,0,0,0,0,1);fade.addColorStop(0,'#000');fade.addColorStop(.52,'#000e');fade.addColorStop(1,'#0000');ctx.fillStyle=fade;ctx.fillRect(-1,-1,2,2);ctx.restore()
  }
  ctx.globalCompositeOperation='source-over';
  stroke(outlines[1],gold,.94,hover?1.8:1,true);ctx.globalAlpha=.91;
  stipple(1,gold,Math.max(1.1,Math.min(2,R/260)));ctx.globalAlpha=1
 }
 function resize(){
  w=stage.clientWidth;h=stage.clientHeight;if(!w)return;
  const d=Math.min(devicePixelRatio,2);
  canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);
  R=.54*h;px=w/2;py=h*.536;draw()
 }
 function tick(t){
  const dt=last?Math.min(t-last,64):0;last=t;elapsed+=dt;
  lon+=(1.45*sin(elapsed/7800)+dx-lon)*.05;
  lat+=(.44*sin(elapsed/6500)+dy-lat)*.05;
  if(!q('.phrases').matches(':hover,:focus-within')&&(age+=dt)>18000)show((current+1)%examples.length);
  draw();frame=requestAnimationFrame(tick)
 }
 function syncAtlas(){
  cancelAnimationFrame(frame);last=0;
  if(stage.classList.contains('is-lit')&&!home.hidden&&!document.hidden)frame=requestAnimationFrame(tick);
  draw()
 }
 stage.onpointermove=e=>{if(e.pointerType==='mouse'){dx=(e.clientX/w-.5)*1.6;dy=(.5-e.clientY/h)*.8}};
 stage.onpointerleave=()=>{dx=dy=0};
 q('.italia').onpointerenter=()=>{hover=true;draw()};q('.italia').onpointerleave=()=>{hover=false;draw()};
 const observer=new MutationObserver(syncAtlas);
 for(const element of [stage,home,root])observer.observe(element,{attributes:true,attributeFilter:['class','hidden','data-theme']});
 new ResizeObserver(resize).observe(stage);resize();syncAtlas()
}
