const fs=require('node:fs');
for (const name of ['fore','index']) {
  const script=fs.readFileSync('tests/g3-labb.js','utf8');
  const src=fs.readFileSync('site/'+name+'.html','utf8')
    .replace('(() => {','(() => {\nconst localStorage={getItem:()=>null,setItem:()=>{}};')
    .replace('})();\n</script>',()=>script+'\n})();\n</script>');
  fs.writeFileSync('site/labb-'+name+'.html',src);
}
