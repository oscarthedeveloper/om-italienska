const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('site/index.html','utf8');
assert(!/omitalienska:notes|view=notes|renderNotes|note-text|Anteckningar/.test(html));
const blocks=require('../content/canonical/document-tree.json').articles.flatMap(a=>a.sections.flatMap(s=>s.blocks));
const {comparisons,readingMarkup}=vm.runInNewContext(fs.readFileSync('src/design/lasstod.js','utf8')+';({comparisons,readingMarkup})');
const normalize=s=>s.replace(/\s/g,'').replace(/\$\\rightarrow\$/g,'→').replaceAll('->','→');
const stats={comparisons:0,flows:0,tips:0,rows:0,cells:0};
for(const b of blocks){
 const tables=comparisons(b);
 if(b.html?.includes('[!')){stats.tips++;assert(!readingMarkup(b.html).includes('[!'))}
 if(!tables)continue;
 for(const t of tables)for(const r of t.rows){assert.equal(r.length,t.labels.length); stats.rows++;stats.cells+=r.length}
 if(b.codeLanguage==='mermaid'){
   stats.flows++;
   const text=tables.flatMap(t=>[t.caption,...t.labels,...t.rows.flat()]).join('\n');
   for(const m of b.code.matchAll(/"([^"]+)"|\|([^|]+)\|/g))assert(text.includes((m[1]||m[2]).replace(/<br\s*\/?>/gi,'\n')),b.blockId);
   assert(!text.includes('undefined'));continue;
 }
 stats.comparisons+=tables.length;
 const original=b.code.split('\n').filter(l=>!/^[-─═ ]{8,}$/.test(l)).join('').replaceAll('$\\rightarrow$','→');
 const sorted=s=>[...normalize(s)].filter(c=>c!==':').sort().join('');
 const rendered=tables.flatMap((t,i)=>[...(i||['IT-VRB-03','IT-PRO-06','IT-CLI-05'].includes(b.articleId)?[]:[t.caption]),...t.labels,...t.rows.flat(),...t.tail]).join('');
 let target=rendered;
 if(b.articleId==='IT-VRB-03')target=target.replace('Verbform','');
 if(b.articleId==='IT-DIS-08')target+='→'.repeat(8);
 assert.equal(sorted(original),sorted(target),b.blockId);
 if(b.articleId==='IT-SVE-01'&&b.sectionId.endsWith('S04')){
   assert.equal(tables[0].rows.length,5);
   assert(tables[0].rows[1][1].includes('Domani noi andiamo a Roma.'));
   assert(tables[0].rows[2][0].endsWith('Det regnar.'));
   assert(tables[0].rows[2][1].includes('Piove.'));
 }
}
console.log(stats);
