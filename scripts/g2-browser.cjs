// Build an isolated browser test page. No connection to real study storage.
const fs=require('node:fs')
const test=fs.readFileSync('tests/g2-browser.js','utf8')
const seed={'omitalienska:dark':false,'omitalienska:notes':{general:'Före ändring'},'omitalienska:path':['IT-MET-02'],'omitalienska:path-exercises':{prov:1},'omitalienska:path-checkpoints':{prov:2},'omitalienska:workshop-v1':{prov:{tries:2,correct:1,due:null,level:0}}}
const source=fs.readFileSync('site/index.html','utf8')
fs.writeFileSync('site/kontroll-g2.html',source.replace('(() => {','(() => {\nconst localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)},memory=new Map('+JSON.stringify(Object.entries(seed).map(([k,v])=>[k,JSON.stringify(v)]))+');').replace('})();\n</script>',()=>test+'\n})();\n</script>'))
