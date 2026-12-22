const fs = require('node:fs');
const read = f => fs.readFileSync(f,'utf8');
const seed = {'omitalienska:dark':false,'omitalienska:notes':{general:'Före ändring'},'omitalienska:path':['IT-MET-02'],'omitalienska:path-exercises':{prov:1},'omitalienska:path-checkpoints':{prov:2},'omitalienska:workshop-v1':{prov:{tries:2,correct:1,due:null,level:0}}};
const mock = `let mockRoute=null;const memory=new Map(Object.entries(${JSON.stringify(seed)}).map(([k,v])=>[k,JSON.stringify(v)]));
let denied=false;
const localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>{if(denied)throw Error('Storage disabled');memory.set(k,v)}};
const nativeVT=document.startViewTransition?.bind(document);
const nativeMatch=window.matchMedia.bind(window);
const reduce=new EventTarget();
reduce.matches=false;
const matchMedia=s=>s.includes('prefers-reduced')?reduce:nativeMatch(s);
const simulated=value=>{reduce.matches=value;reduce.dispatchEvent(new Event('change'))};
`;
const full = read('tests/g2-browser.js').replace('G2-', 'G32-').replace("='G2 ·","='G3 ·")
 .replace('async function inspect(){','async function inspect(){\n simulated(true);')
 .replace('JSON.stringify(results).slice(0,600)','JSON.stringify(results).slice(0,1200)');
for(const [name,test] of [['svep',full],['resor',read('tests/g3-resor.js')],['axe',read('tests/g3-axe.js')]]) {
 const html=read('site/index.html').replace('const raw = location.hash.slice(1);','const raw = mockRoute ?? location.hash.slice(1);').replace('(() => {',()=> '(() => {\n'+mock).replace('})();\n</script>',()=>test+'\n})();\n</script>');
 fs.writeFileSync('site/g3-'+name+'.html',name==='axe'?html.replace('<script>',()=>'<script src="../scripts/vendor/axe/axe.min.js"></script><script>'):html);
}
