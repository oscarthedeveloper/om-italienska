const panel=document.createElement('aside')
panel.style='position:fixed;inset:0 0 auto;background:#10261e;color:white;z-index:10000;font:16px system-ui;padding:18px'
document.body.append(panel)
const q=(sel,n=document)=>n.querySelector(sel), all=(sel,n=document)=>Array.from(n.querySelectorAll(sel))
const results={articles:0,blocks:0,tables:0,examples:0,claims:0,sources:0,questions:0,formulas:0,errors:[],tools:[],checks:[]}
const ok=(condition,label)=>{if(!condition)results.errors.push(label)}
const norm=v=>String(v??'').replace(/\s+/g,' ').trim()
const plain=html=>{html=html.replace(/\[([^\]]*)\]\(file:[^)]*\)/g,'$1');const t=document.createElement('template');t.innerHTML=html;return norm(t.content.textContent)}
const md=v=>norm(v).replace(/[*\x60]/g,'')
const tick=ms=>new Promise(r=>setTimeout(r,ms))
async function go(hash,sel){
 if(hash.startsWith('#view=reader&article=')&&hash!=='#view=reader&article=IT-CLI-02'){mockRoute=hash.slice(1);await renderRoute();mockRoute=null;if(!q(sel))throw Error(hash+' saknas');return}
 const ready=new Promise(r=>window.addEventListener('hashchange',r,{once:true}))
 if(location.hash!==hash){location.replace(hash);await ready}else await renderRoute()
 for(let n=0;n<150&&!q(sel);n++)await tick(20)
 if(!q(sel))throw Error(hash+' saknar '+sel)
}
function sameTable(node,b){
 const expected=[b.headersHtml||b.headers,...(b.rowsHtml||b.rows)].map(row=>row.map(plain))
 const actual=all('tr',node).map(row=>all('th,td',row).map(x=>norm(x.textContent)))
 return JSON.stringify(expected)===JSON.stringify(actual)
}
async function inspect(){
 await go('#view=shelf','#grammar-query')
 const targets=all('[data-directory-article] > a').map(a=>[a.parentNode.dataset.directoryArticle,a.hash])
 ok(targets.length===396&&new Set(targets.map(x=>x[0])).size===396,'register')
 const search=q('#grammar-query')
 results.checks.push('register '+targets.length)
 ok(dark===false&&!q('#note-text')&&completed.has('IT-MET-02'),'äldre data')
 ok(workshopProgress().prov.tries===2&&solvedPathExercises.prov===1&&loadLocal(checkpointStorageKey,{}).prov===2,'äldre resultat')
 results.checks.push('fem befintliga lagringsnycklar')
 const menu=q('#fold');menu.click();ok(menu.ariaExpanded==='true','meny öppna')
 menu.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))
 ok(menu.ariaExpanded==='false','meny stäng')
 
 for(const query of ['IT-CLI-02','zxqnonexistent','']){
 search.value=query;search.dispatchEvent(new Event('input',{bubbles:true}))
 ok(all('[data-directory-article]:not([hidden])').length===({'IT-CLI-02':1,zxqnonexistent:0,'':396})[query],'sök '+query)
 }
 const sample=location.search.includes('kort')
 for(const [id,hash] of targets){
 if(sample&&!['IT-REF-08','IT-CLI-02','IT-AGR-10','IT-HIS-04','IT-FON-03'].includes(id))continue
 panel.textContent='Artikel '+(results.articles+1)+' av 396 · '+id+' · '+results.errors.length+' avvikelser'
 await go(hash,'[data-article-id="'+id+'"]')
 const doc=q('[data-article-id]'), model=(await loadBook(articles.get(id).bookId)).articles.find(a=>a.articleId===id)
 ok(!doc.textContent.includes('file:///'),id+' sökväg')
 for(const link of all('[data-study-link]',doc)){
 const params=new URLSearchParams(link.hash.slice(1))
 ok(articles.has(params.get('article'))||params.get('view')==='shelf',id+' länk')
 results.links=(results.links||0)+1
 }
 const blocks=all('[data-content-block]',doc),src=model.sections.flatMap(s=>s.blocks)
 ok(JSON.stringify(blocks.map(x=>x.dataset.contentBlock))===JSON.stringify(src.map(x=>x.blockId)),id+' ordning')
 for(const s of model.sections)ok(norm(document.getElementById(s.sectionId)?.querySelector('h2')?.textContent)===norm(s.title),s.sectionId)
 ok(!/\[!(?:NOTE|WARNING|TIP|IMPORTANT|CAUTION)\]/.test(doc.textContent),id+' rå markör')
 results.tips=(results.tips||0)+all('.tip-title',doc).length
 const rendered=blocks.map(el=>el.offsetWidth>0&&el.offsetHeight>0)
 for(const [i,b] of src.entries()){
 const el=blocks[i];if(!el)continue
 ok(rendered[i],b.blockId+' synlighet')
 const grids=comparisons(b)
 if(grids){
   ok(!q('pre',el)&&!el.textContent.includes('undefined'),b.blockId+' läsbar')
   ok(all('table',el).length===grids.filter(t=>t.labels.length>1).length,b.blockId+' tabellantal')
   if(b.blockId==='IT-SVE-01-S04-C01'){
     ok(all('tbody tr',el).length===5&&all('tbody td',el)[3].innerText.includes('Domani noi'),'jämförelse')
     q('button',el).click();ok(tableDialog.open&&all('tbody tr',tableDialog).length===5,'förstorad jämförelse');tableDialog.close()
   }
   results.formatted=(results.formatted||0)+1
 }else if(b.type==='table'){
 ok(sameTable(el,b),b.blockId+' tabell')
 if(!results.tables){
 const clone=el.cloneNode(true);q('td',clone).remove();results.negative=!sameTable(clone,b);ok(results.negative,'negativt prov')
 q('button',el).click();ok(tableDialog.open&&sameTable(tableDialog,b),'dialog');tableDialog.close()
 }
 results.tables++
 }else{
 const copy=el.cloneNode(true)
 for(const f of all('.formula',copy)){
 ok(q('math',f)&&q('annotation',f),b.blockId+' matematik')
 f.replaceWith(document.createTextNode(f.dataset.expression));results.formulas++
 }
 const expected=b.type==='math-display'?b.expression:plain((b.type==='code'?b.html:readingMarkup(b.html)).replace(/(\$\$?)([^$]+?)\1/g,(_,sep,t)=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;')))
 ok(norm(copy.textContent)===norm(expected),b.blockId+' innehåll')
 }
 results.blocks++
 }
 for(const ex of model.examples){
 const node=q('[data-example-id="'+ex.exampleId+'"]',doc)
 ok(node&&[ex.italian,ex.swedish,ex.analysis].every(v=>norm(node.textContent).includes(norm(v))),ex.exampleId);results.examples++
 }
 for(const src of model.sources){
 ok(norm(q('[data-source-id="'+src.sourceId+'"]',doc)?.textContent)===norm(src.citation),id+' källa '+src.sourceId);results.sources++
 }
 for(const c of model.claims){
 const node=q('[data-claim-id="'+c.claimId+'"]',doc)
 ok(node&&[c.statement,...c.evidence.map(e=>e.citation)].every(v=>norm(node.textContent).includes(norm(v))),c.claimId);results.claims++
 }
 for(const ex of model.exercises){
 const node=q('[data-exercise-id="'+ex.exerciseId+'"]',doc),opts=all('[data-option]',node)
 ok(opts.length===ex.options.length&&opts.every((o,i)=>md(o.textContent)===md(ex.options[i].text)),ex.exerciseId+' alternativ')
 opts[ex.options.findIndex(x=>x.correct)].click()
 ok(md(q('.exercise-feedback',node).textContent).includes(md(ex.solution))&&q('[data-result=correct]',node),ex.exerciseId+' facit')
 results.questions++
 }
 results.articles++
 await tick(0)
 }
 await testTools()
 for(let n=0;n<5;n++){
 await go('#view=exercises&book=quick&item='+n,'[data-option]')
 q('[data-option]').click()
 ok(q('.exercise-feedback').textContent.includes('Facit'),'snabbfråga '+n)
 }
 results.checks.push('fem snabbfrågor')
 const key='G03'
 bookRequests.set(key,Promise.resolve({articles:[]}))
 await go('#view=reader&article=IT-CLI-02','[data-retry]')
 bookRequests.delete(key);q('[data-retry]').click()
 for(let n=0;n<60&&!q('[data-article-id]');n++)await tick(30)
 ok(q('[data-article-id]')?.dataset.articleId==='IT-CLI-02','omförsök')
 results.checks.push('simulerat bokfel och omförsök')
}
async function testTools(){
 await go('#view=path','.path-step')
 ok(all('.path-step').length===48&&all('.path-phase').length===7,'lärstig')
 themeButton.click()
 await go('#view=exercises&book=quick','[data-option]');q('[data-option]').click()
 ok(q('.exercise-feedback').textContent.includes('Facit'),'snabbfråga')
 await go('#view=notes','#italo-home:not([hidden])')
 ok(!q('#note-text')&&!q('a[href*="view=notes"]')&&root.dataset.theme==='dark','anteckningssida borttagen, tema kvar')
 for(const tool of ['verbdrillen','ordkort','konstruktioner','ordfoljd','tabellpussel','skrivdrillen','kunskapsprov','repetition','grammatik']){
 await go('#view=exercises&tool='+tool,tool==='grammatik'?'[data-option]':'.workshop-activity')
 if(tool==='grammatik'){q('[data-option]').click();ok(q('.exercise-feedback').textContent.includes('Facit'),tool)}
 else{
 const form=q('#workshop-answer')
 if(!form){ok(false,tool+' saknar formulär');continue}
 if(tool==='verbdrillen'){const el=q('[name=word]',form);if(el)el.value='fel';q('[type=submit]',form).click()}
 else{
 const item=workshopQuestion(workshop.items[workshop.index])
 const val=(name,v)=>{const el=form.elements.namedItem(name);if(el)el.value=v}
 if(item.type==='word')val('word',item.answers[0])
 if(item.type==='writing')val('writing',item.answers[0])
 if(item.type==='syntax')for(const i of item.orders[0])q('[data-piece="'+i+'"]',form).click()
 if(item.type==='construction'){item.choices.forEach((v,i)=>val('blank-'+i,v[0]));val('rule',item.rule)}
 if(item.type==='quiz')val('quiz-option',String(item.exercise.options.findIndex(o=>o.correct)))
 if(item.type==='table')item.rows.forEach((row,i)=>row.slice(1).forEach((a,j)=>{if(a)val('cell-'+i+'-'+j,a[0])}))
 q('[type=submit]',form).click()
 }
 const fb=q('.workshop-feedback')
 ok(fb?.dataset.grade===(tool==='verbdrillen'?'incorrect':'correct'),tool+' rättning '+fb?.textContent.slice(0,40))
 q('[data-workshop-action=next]')?.click()
 }
 results.tools.push(tool)
 }
}
function done(){
 panel.textContent='Klart '+JSON.stringify(results).slice(0,600)+' · '+results.errors.length+' avvikelser. '
 const link=document.createElement('a');link.textContent='Spara rapport';link.style.color='white'
 link.download='G2-webbprov.json';link.href=URL.createObjectURL(new Blob([JSON.stringify(results,null,2)]));panel.append(link)
 document.title='G2 · '+results.errors.length+' avvikelser'
}
inspect().catch(e=>results.errors.push(e.stack)).finally(done)
