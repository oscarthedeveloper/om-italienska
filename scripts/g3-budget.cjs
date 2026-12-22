const fs=require('node:fs'),z=require('node:zlib'),assert=require('node:assert/strict');
const bytes=b=>({bytes:Buffer.byteLength(b),gzip:z.gzipSync(b,{level:9}).length});
const versions={};
for(const name of ['fore','etapp2','index']){
 const html=fs.readFileSync('site/'+name+'.html','utf8');
 const css=html.split('<style>')[1].split('</style>')[0],js=html.split('<script>')[1].split('</script>')[0];
 versions[name]={html:bytes(html),css:bytes(css),js:bytes(js),combined:bytes(css+'\n'+js)};
}
const diff=versions.index.combined.gzip-versions.fore.combined.gzip;
const sizes=Object.fromEntries(['site/assets','site/data/books'].flatMap(dir=>fs.readdirSync(dir,{recursive:true}).map(f=>dir+'/'+f)).concat('site/data/formler.js').filter(f=>fs.statSync(f).isFile()).map(f=>[f,bytes(fs.readFileSync(f))]));
console.log(JSON.stringify({versions,diff,sizes},null,2));
assert(diff<=70000);
for(const n of [640,960,1920])assert(sizes['site/assets/skog'+n+'.webp'].bytes<=(n===1920?350000:180000));
