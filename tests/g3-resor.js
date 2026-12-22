const report={browser:navigator.userAgent,size:[innerWidth,innerHeight],native:!!nativeVT,checks:[],errors:[],frames:[],longTasks:[]};
const check=(condition,label)=>{(condition?report.checks:report.errors).push(label)};
const query=s=>document.querySelector(s), wait=ms=>new Promise(r=>setTimeout(r,ms));
const move=async hash=>{history.replaceState(null,'','#'+hash);await renderRoute()};
const tool=id=>move('view=exercises&tool='+id);
const change=(key,val)=>{const s=query('.workshop-filters [name="'+key+'"]');s.value=val;s.dispatchEvent(new Event('change',{bubbles:true}))};
const val=(k,v)=>{query('#workshop-answer').elements.namedItem(k).value=v};
const submit=()=>query('#workshop-answer [type=submit]').click();
const next=()=>query('[data-workshop-action=next]').click();
const item=()=>workshopQuestion(workshop.items[workshop.index]);
const right=()=>query('.workshop-feedback')?.dataset.grade==='correct';
const input=(el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))};
const choose=()=>val('quiz-option',String(item().exercise.options.findIndex(x=>x.correct)));
const table=()=>item().rows.forEach((row,i)=>row.slice(1).forEach((a,j)=>{if(a)val('cell-'+i+'-'+j,a[0])}));
addEventListener('unhandledrejection',e=>report.errors.push(String(e.reason)));
addEventListener('error',e=>report.errors.push(String(e.message)));
async function journeys(){
  await document.fonts.ready;
  await wait(800);
  check(!query('#ambient'),'ingen pausknapp');
  simulated(true);
  check(!query('.atlas').classList.contains('has-light'),'minskad rörelse');
  simulated(false);
  check(query('.atlas').classList.contains('has-light'),'rörelse återupptagen');
  const obs=PerformanceObserver.supportedEntryTypes.includes('longtask')?new PerformanceObserver(list=>list.getEntries().forEach(e=>report.longTasks.push([e.startTime,e.duration]))):null;
  obs?.observe({entryTypes:['longtask']});
  for(const name of ['shelf','reader&article=IT-CLI-02','path','exercises','exercises&tool=verbdrillen','shelf']){
    const frames=[], start=performance.now();
    let handle;
    function frame(t){frames.push(t);handle=requestAnimationFrame(frame)}
    handle=requestAnimationFrame(frame);
    await move('view='+name);
    const ready=performance.now()-start;
    await wait(500);cancelAnimationFrame(handle);
    const times=frames.slice(1).map((v,i)=>+(v-frames[i]).toFixed(2));
    report.frames.push({name,ready,intervals:times,over25:times.filter(t=>t>25).length});
    check(document.activeElement===query('#italo-view h1')&&!document.documentElement.dataset.turn,'rubrik och avslut '+name);
  }
  obs?.disconnect();
  const late=move('view=path'), last=move('view=shelf');
  await Promise.all([late,last]);await wait(400);
  check(query('#grammar-query')&&current.view==='shelf','avbrutet vybyte');
  let release;
  bookRequests.set('G01',new Promise(r=>release=r));
  const pending=move('view=reader&article=IT-MET-01');
  await wait(130);check(routeStatus.textContent.length>0,'långsam hämtning');
  await move('view=exercises');release({articles:[]});await pending;
  check(current.view==='exercises'&&query('.workshop-catalog')&&!routeStatus.textContent,'sent boksvar');
  bookRequests.delete('G01');
  document.startViewTransition=undefined;
  await move('view=shelf');
  check(query('#grammar-query')&&!document.documentElement.dataset.turn,'navigation utan API');
  document.startViewTransition=()=>{throw Error('unavailable')};
  await move('view=path');check(query('.path-step'),'undantag vid start');
  document.startViewTransition=nativeVT;
  simulated(true);
  for(const [name,target] of [['oi-home-path','path'],['oi-home-workshop','exercises'],['oi-home-notes','home'],['oi-home-shelfstage','shelf']]){
    await move(name);check(current.view===target,'gammalt ankare '+name);
  }
  const original=memory.get(readingStorageKey);
  for(const x of ['{}','null','"fel"','{']){memory.set(readingStorageKey,x);check(loadLocal(readingStorageKey,[]).length===0,'skadad lagring '+x)}
  memory.set(readingStorageKey,original);
  await move('view=notes');
  check(current.view==='home'&&!query('#note-text')&&!query('a[href*="view=notes"]'),'tidigare anteckningslänk');
  check(JSON.parse(memory.get('omitalienska:notes')).general==='Före ändring','gammal lagring orörd');
  await move('view=shelf');
  const field=query('#grammar-query');
  for(const s of ['böjning','bójning','böjning']){
    input(field,s);check(query('.directory-subject li:not([hidden])')&&current.query===s,'sök '+s)
  }
  const pilots=legacyPilotFolios.filter(s=>articles.has(s.articleId));
  const first=pilots[0];
  // Safari caps history mutations in a ten-second window. Keep the two batches separate.
  await wait(10100);
  report.pilot=pilots.flatMap(s=>s.folios.map(f=>{
    history.replaceState(null,'','#mode=pilot&folio='+f);
    return {f,target:s.articleId,actual:readRoute().article?.id};
  }));
  check(report.pilot.every(s=>s.actual===s.target),'alla pilotfolier med artikel');
  await wait(10100);
  await move('mode=pilot&folio='+first.folios[0]);
  check(query('[data-article-id]')?.dataset.articleId===first.articleId,'gammal pilotlänk');
  await move('book=G01&folio='+articles.get('IT-MET-01').startFolio);
  check(query('[data-article-id]')?.dataset.articleId==='IT-MET-01','folio');
  for(const target of ['view=reader&article=INVALID','book=404&folio=999999']){
    await move(target);check(query('#grammar-query'),'återhämtning '+target)
  }
  await move('view=reader&article=IT-CLI-02');
  const anchor=query('[data-outline-target]');
  await move(anchor.hash.slice(1));
  check(document.activeElement.id===anchor.dataset.outlineTarget,'avsnittsfokus');
  const enlarge=query('[data-expand-table]');
  enlarge.focus();enlarge.click();check(tableDialog.open,'tabell öppnad');tableDialog.close();await wait(60);
  check(document.activeElement===enlarge,'dialogfokus');
  const sibling=query('.document-end a:last-child');
  await move(sibling.hash.slice(1));
  check(current.article.id!=='IT-CLI-02','nästa artikel');
  await move(query('.document-end a').hash.slice(1));check(current.article.id==='IT-CLI-02','föregående artikel');
  await move('view=path');
  const box=query('[data-lesson]:not(:checked)'), count=query('#path-progress').value;
  box.click();check(query('#path-progress').value===count+1&&loadLocal(readingStorageKey,[]).includes(box.dataset.lesson),'läst och sparat');
  await move('view=exercises&article=IT-MET-02');
  const ex=exerciseRegistry.values().next().value, index=ex.options.findIndex(o=>o.correct);
  const button=query('[data-option="'+index+'"]');button.focus();button.click();button.click();
  check(document.activeElement===button&&workshopProgress()[workshopGrammarKey(ex)].tries===1&&loadLocal(exerciseStorageKey,{})[ex.articleId].includes(ex.exerciseId),'dubbelsvar, fokus och lärstig');
  await tool('kunskapsprov&track=grund');
  for(let i=0;i<6;i++){choose();submit();check(right(),'prov '+(i+1));next()}
  check(loadLocal(checkpointStorageKey,{}).grund.correct===6&&query('#workshop-activity').textContent.includes('6 av 6'),'fasresultat');
  await move('view=path&track=grund');
  check(query('[data-checkpoint-result=grund]').textContent.includes('6 av 6'),'fas i lärstig');
  await tool('verbdrillen&verb=parlare');
  val('word',item().answers[0]);submit();check(right()&&query('progress').value===1,'verb fritext');
  next();check(document.activeElement.name==='word','nästa svarsfält');
  change('mode','pick');val('word',item().answers[0]);submit();check(right(),'verb flerval');
  for(const m of ['matrix-write','matrix-pick']){change('mode',m);table();submit();check(right(),m)}
  change('mode','reference');check(query('.workshop-paradigms td')&&!query('#workshop-answer'),'referens');
  const variants=workshopVerbItems({group:'all',verb:'all',tense:'all'}).filter(x=>x.answers.length>1);
  check(variants.length>0&&variants.every(v=>v.answers.every(a=>workshopMatches(a,v.answers))),'samtliga alternativa verbformer');
  report.variants=variants.length;
  await tool('ordkort');val('word','fel');submit();check(!right(),'ordkort fel');
  next();val('word',item().answers[0]);submit();check(right(),'ordkort svenska');
  change('direction','it-sv');val('word',item().answers[0]);submit();check(right(),'ordkort italienska');
  await tool('konstruktioner');
  item().choices.forEach((a,i)=>val('blank-'+i,a[0]));val('rule',item().rule);submit();check(right(),'luckor och regel');
  await tool('ordfoljd');query('[data-piece]').click();query('[data-workshop-action=undo]').click();
  check(!workshop.order.length,'ångra del');
  for(const i of item().orders.at(-1))query('[data-piece="'+i+'"]').click();
  submit();check(right(),'ordföljd');
  await tool('tabellpussel');table();submit();check(right(),'tabell fritext');
  change('mode','pick');
  if(typeof DataTransfer==='function'&&typeof DragEvent==='function'){
    const dataTransfer=new DataTransfer(),tile=query('[data-workshop-tile]'),cell=query('.workshop-matrix select');
    tile.dispatchEvent(new DragEvent('dragstart',{dataTransfer,bubbles:true}));
    cell.dispatchEvent(new DragEvent('drop',{dataTransfer,bubbles:true}));
    check(cell.value===tile.textContent,'syntetisk dragning');
  }
  table();submit();check(right(),'tabell utan drag');
  await tool('skrivdrillen');val('writing',item().answers.at(-1));submit();check(right(),'skrivdrill');
  next();query('[data-workshop-action=reveal]').click();check(query('.workshop-feedback').innerText.includes('Facit'),'facit');
  const writeTasks=workshopBank('skrivdrillen',{group:'all',writingMode:'all'});
  for(const [pattern,expected] of [[/[àèìòùé]/i,'Kontrollera accenten'],[/['’]/,'Svaret matchar']]){
    const target=writeTasks.find(v=>pattern.test(v.answers[0])&&workshopWritingResult(v.answers[0].normalize('NFD').replace(/[\p{M}’']/gu,''),v.answers)!=='correct');
    if(!target){check(false,'testexempel '+expected);continue}
    workshop.items=[target];workshop.feedback=null;workshop.index=0;refreshWorkshop('h2');
    val('writing',target.answers[0].normalize('NFD').replace(/[\p{M}’']/gu,''));submit();
    check(!right()&&query('.workshop-feedback').innerText.includes(expected),'skrivdrill '+expected);
  }
  await move('view=exercises&book=quick&item=0');
  const question=quickExercises[0], k=workshopGrammarKey(question);
  let now=Date.now();const clock=Date.now;Date.now=()=>now;
  query('[data-option="'+question.options.findIndex(o=>!o.correct)+'"]').click();
  check(workshopProgress()[k].due===now,'aktiv kö');
  for(const days of [1,3,7,14,0]){
    await tool('repetition&source=grammatik');choose();submit();
    const due=workshopProgress()[k].due;
    check(right()&&due===(days?now+days*86400000:null),'återkomst '+days);
    now=due;
  }
  Date.now=clock;
}
journeys().catch(e=>report.errors.push(String(e)+' '+e.stack)).finally(()=>{
  document.title='Resor · '+report.errors.length;
  const link=document.createElement('a');link.textContent='Spara resultat';link.download='G32-resor.json';
  link.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)]));
  const out=document.createElement('pre');out.style='white-space:pre-wrap';out.textContent=report.checks.length+' kontroller. '+JSON.stringify(report.errors);
  document.body.replaceChildren(link,out)
});
