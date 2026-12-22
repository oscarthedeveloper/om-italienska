const katex=require('./vendor/katex.cjs')
const fs=require('node:fs')
function compile(articles){
 const forms={}, audit=[]
 for(const a of articles)for(const s of a.sections)for(const b of s.blocks){
 const display=b.type==='math-display'
 const values=display?[b.expression]:[...(b.html||'').matchAll(/(\$\$?)([^$]+?)\1/g)].map(t=>t[2])
 for(const raw of values){
 const tex=raw.replace(/<br\s*\/?>/gi,'\n').replace(/<\/?(?:em|strong|span|code)(?: [^>]*)?>/g,'').replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"')
 .replace(/\\grave\{([aeiou])\}/g,(_,v)=>(v+'\u0300').normalize())
 .replace(/\\\*/g,'*').replace(/\\imath\b/g,'i')
 .replace(/\\u\{([ei])\}/g,(_,v)=>(v+'\u0306').normalize())
 .replace(/\\=\{([aei])\}/g,(_,v)=>(v+'\u0304').normalize())
 .replace(/\\textasciigrave\{\}/g,'\u0060')
 .replace(/\\textasciidieresis ([ao])/g,(_,v)=>v==='a'?'ä':'ö')
 .replace(/\\textasciicircum ar/g,'år').replace(/f\\textasciicircum or/g,'för')
 .replace(/\\\\textschwa\{\}/g,'ə').replace(/\\\\ast\{\}/g,'*').replace(/\\\\"\{o\}/g,'ö')
 .replace(/\\ast\b/g,'∗').replace(/\\varepsilon\b/g,'ε').replace(/\\lambda\b/g,'λ').replace(/\\int\b/g,'}∫\\text{')
 .replace(/\\\\aa\{\}/g,'å').replace(/\\\\\"\{a\}/g,'ä')
 const item={id:b.blockId,display,raw}
 try{forms[raw]=katex.renderToString(tex,{output:'mathml',strict:'ignore',throwOnError:true,trust:false,maxExpand:500,maxSize:30})}
 catch(e){item.error=e.message}
 audit.push(item)
 }
 }
 fs.mkdirSync('planning/redesign',{recursive:true})
 fs.writeFileSync('planning/redesign/G2-formler.json',JSON.stringify(audit,null,2))
 return forms
}
module.exports=compile
if(require.main===module)compile(require('../content/canonical/document-tree.json').articles)
