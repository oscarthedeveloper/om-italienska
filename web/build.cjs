const fs = require('node:fs');
const path = require('node:path');
process.chdir(__dirname);
const out='../site';
const books=fs.readdirSync(out+'/data/books').filter(f=>f.endsWith('.json')).flatMap(f=>require(out+'/data/books/'+f).articles);
const ids=books.map(a=>a.articleId);
const lessons=require('../content/lessons.json');
const seen=new Set();
for(const line of fs.readFileSync('plan.txt','utf8').trim().split('\n')){
 if(line.startsWith('@'))continue;
 const [module,steps]=line.split(' ');
 let count=0;
 for(const entry of steps.split(','))count+=Number(entry);
 if(count!==ids.filter(id=>id.startsWith('IT-'+module+'-')).length || seen.has(module))throw Error(line);
 seen.add(module);
}
if(ids.some(id=>!seen.has(id.split('-')[1])||!lessons[id]))throw Error('Missing lesson');
fs.cpSync('assets',out+'/media',{recursive:true});
require('esbuild').buildSync({entryPoints:['index.tsx'],bundle:true,jsx:'automatic',minify:true,
  outfile:out+'/italia.js',alias:{'@':__dirname,'next/link':path.resolve('Link.tsx'),'next/navigation':path.resolve('navigation.ts')},
  nodePaths:(process.env.NODE_PATH||'').split(path.delimiter).filter(Boolean),
  loader:{'.module.css':'local-css','.txt':'text'},external:['./media/*'],define:{'process.env.NODE_ENV':'"production"'}});
const index=out+'/index.html';
if(!fs.readFileSync(index,'utf8').includes('italia.js'))fs.copyFileSync(index,out+'/verkstad.html');
fs.copyFileSync('index.html',index);
const examples=Object.fromEntries(books.map(a=>[a.articleId,a.examples.map(e=>[e.italian,e.swedish])]));
fs.writeFileSync(out+'/examples.js','window.italianExamples='+JSON.stringify(examples)+';');
const workshop=out+'/verkstad.html';
const embed='<style id="embedded-oi">.mast,.home-footer{display:none!important}#italo-main{padding-top:0!important}</style>';
const html=fs.readFileSync(workshop,'utf8');
if(!html.includes('embedded-oi')) fs.writeFileSync(workshop,html.replace('</head>',embed+'</head>'));
fs.copyFileSync(index,out+'/las.html');
const check=require('esbuild').buildSync({entryPoints:['verify.tsx'],bundle:true,jsx:'automatic',
  platform:'node',write:false,outfile:'verify.js',alias:{'@':__dirname,'next/link':path.resolve('Link.tsx'),'next/navigation':path.resolve('navigation.ts')},
  nodePaths:(process.env.NODE_PATH||'').split(path.delimiter).filter(Boolean),
  loader:{'.module.css':'local-css','.txt':'text'},external:['./media/*'],define:{'process.env.NODE_ENV':'"production"'}});
require('node:child_process').execFileSync(process.execPath,['-'],{input:check.outputFiles.find(f=>f.path.endsWith('.js')).contents,stdio:['pipe','inherit','inherit']});
