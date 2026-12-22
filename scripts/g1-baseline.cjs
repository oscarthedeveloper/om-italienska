const fs=require('fs'),crypto=require('crypto'),vm=require('vm'),cp=require('child_process'),assert=require('assert/strict')
const read=f=>fs.readFileSync(f,'utf8'),json=f=>JSON.parse(read(f)),hash=s=>crypto.createHash('sha256').update(s).digest('hex')
const tree=json('content/canonical/document-tree.json'), web=json('site/data/catalog.json'), index=read('site/index.html')
const files={}
for(const folder of ['content','src','scripts','site','planning','tests'])for(const f of fs.readdirSync(folder,{recursive:true}).sort()){
 const path=folder+'/'+f
 if(!path.includes('planning/redesign/')&&fs.statSync(path).isFile())files[path]=hash(fs.readFileSync(path))
}
const workshop=require('../src/workshop')
const extract=(f,n)=>vm.runInNewContext(read('src/design/italo-'+f+'.js')+'\n;('+n+')')
const study=extract('path','{pathPhases,phasePractice,pathSteps}'),quick=extract('quick-questions','quickQuestions')
const models=web.books.flatMap(b=>json('site/data/books/'+b.bookId+'.json').articles)
assert.equal(models.length,tree.articles.length)
const articles=tree.articles.map(a=>{
 assert.deepEqual(models.find(m=>m.articleId===a.articleId),a)
 return {id:a.articleId,hash:hash(JSON.stringify(a)),sections:a.sections.map(s=>[s.sectionId,s.blocks.map(b=>[b.blockId,b.contentHash,...(b.type==='table'?[b.headers,b.rows]:[])])]),examples:a.examples,claims:a.claims,sources:a.sources,exercises:a.exercises}
})
assert(index.includes(JSON.stringify(workshop).replaceAll('<','\\u003c')))
const record={node:process.version,git:fs.existsSync('.git')?cp.execSync('git status --short').toString():null,counts:tree.counts,files,articles,study,quick,workshop,keys:[...new Set(index.match(/omitalienska:[a-z0-9-]+/g))],routing:index.slice(index.indexOf('function readRoute()'),index.indexOf('function loadBook(')),home:index.split('<section id="italo-home">')[1].split('<div id="italo-view"')[0]}
if(process.argv.includes('--check')){
 const old=json('planning/redesign/BASELINE.json')
 for(const k of ['articles','counts','study','quick','workshop'])assert.equal(hash(JSON.stringify(record[k])),hash(JSON.stringify(old[k])),k)
 assert.deepEqual(record.keys.filter(key=>key!=='omitalienska:ambient'),old.keys.filter(k=>k!=='omitalienska:notes'))
 assert(record.keys.includes('omitalienska:ambient'))
 const hrefs=s=>[...s.matchAll(/href="([^"]+)"/g)].map(m=>m[1])
 for(const link of hrefs(old.home).filter(h=>!h.includes("view=notes")))assert(hrefs(index.split('<header class="mast">')[1].split('</header>')[0]+record.home+index.split('<footer class="home-footer">')[1].split('</footer>')[0]).includes(link),link)
}else fs.writeFileSync('planning/redesign/BASELINE.json',JSON.stringify(record),{flag:'wx'})
console.log(tree.counts,record.keys,study.pathSteps.length,quick.length,workshop.verbs.length)
