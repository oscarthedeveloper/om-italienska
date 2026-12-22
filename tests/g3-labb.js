// Alternate full navigations, keeping observations in the query fragment of the test URL.
(async()=>{
 const params=new URLSearchParams(location.search);
 const runs=JSON.parse(params.get('runs')||'[]');
 const before=location.pathname.endsWith('labb-fore.html');
 const frame=()=>new Promise(r=>requestAnimationFrame(r));
 const entry={shifts:[],before,hidden:document.hidden,lcp:null,cls:0,turns:[],long:[],size:[innerWidth,innerHeight]};
 const observe=(type,fn)=>{if(PerformanceObserver.supportedEntryTypes.includes(type))new PerformanceObserver(list=>list.getEntries().forEach(fn)).observe({type,buffered:true})};
 observe('largest-contentful-paint',e=>entry.lcp=e.startTime);
 observe('layout-shift',e=>{if(!e.hadRecentInput){entry.cls+=e.value;entry.shifts.push([e.startTime,e.value,e.sources.map(s=>[s.node?.className,s.previousRect.y,s.currentRect.y])])}});
 observe('longtask',e=>entry.long.push(Math.round(e.duration)));
 await document.fonts.ready;await new Promise(r=>setTimeout(r,1050));
 entry.load=performance.getEntriesByType('navigation')[0].loadEventEnd;
 entry.initialCLS=entry.cls;
 entry.initialLCP=entry.lcp;
 for(const view of ['shelf&book=G01','exercises','path','exercises&tool=verbdrillen','home']){
   await frame();
   const start=performance.now();
   history.replaceState(null,'','#view='+view);
   await renderRoute();
   await frame();await frame();
   const paint=performance.now()-start;
   const frames=[];
   let last=performance.now();
   while(performance.now()-start<470){await frame();const t=performance.now();frames.push(Math.round(t-last));last=t}
   entry.turns.push({view,paint,frames});
 }
 runs.push(entry);
 if(runs.length<10){
   const next='labb-'+(before?'index':'fore')+'.html?runs='+encodeURIComponent(JSON.stringify(runs));
   location.replace(next);
   return;
 }
 const median=a=>a.sort((x,y)=>x-y)[Math.floor(a.length/2)];
 const summary=[true,false].map(before=>{
   const data=runs.filter(e=>e.before===before);
   const times=data.flatMap(e=>e.turns.map(t=>t.paint));
   return {before,lcp:data.map(e=>e.initialLCP),load:data.map(e=>e.load),cls:data.map(e=>e.initialCLS),clsWithScriptedNavigation:data.map(e=>e.cls),paintMedian:median(times),worst:Math.max(...times),frameMedian:median(data.flatMap(e=>e.turns.flatMap(t=>t.frames)))};
 });
 const out={runs,summary,browser:navigator.userAgent};
 const link=document.createElement('a');link.textContent='Spara mätning';link.download='G3-labb.json';link.href=URL.createObjectURL(new Blob([JSON.stringify(out,null,2)]));
 const pre=document.createElement('pre');pre.textContent=JSON.stringify(summary,null,2);
 history.replaceState(null,'',location.pathname);
 document.body.replaceChildren(link,pre);document.title='Labb klart';
})().catch(error=>{document.body.innerText=error.stack;document.title='Mätfel'});
