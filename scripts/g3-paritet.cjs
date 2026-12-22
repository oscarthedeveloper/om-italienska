const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const crypto = require('node:crypto');
const read = f=>fs.readFileSync(f,'utf8');
const readApp = s=>s.split('<script>')[1].split('</script>')[0];
const source = readApp(read('site/index.html'));
const before = readApp(read('site/fore.html'));
const second = readApp(read('site/etapp2.html'));
const route = text => text.slice(text.indexOf('function readRoute()'),text.indexOf('function loadBook('));
assert.equal(route(before).replace(", 'oi-home-notes': 'notes'",'').replace("  if (view === 'notes') return { view, article };\n",''),route(source));
const data = expression=>vm.runInNewContext(source.match(new RegExp('const '+expression+' = (.*);'))[1]);
const catalog = data('catalogArticles'), legacy = data('legacyPilotFolios'), books = data('books');
const articles = new Map(catalog.map(a=>[a.id,a]));
const booksById = new Map(books.map(b=>[b.id,b]));
const articlesByBook = new Map(books.map(b=>[b.id,catalog.filter(a=>a.bookId===b.id)]));
const location = {hash:''};
const readRoute = vm.runInNewContext(route(source)+';readRoute',{location,articles,booksById,articlesByBook,legacyPilotFolios:legacy,URLSearchParams});
const result={articles:0,folios:0,pilotArticles:0,pilotOverviews:0,sections:0,math:0,assets:0};
const test=(hash,id,section=null)=>{
  location.hash='#'+hash;
  const r=readRoute();
  assert.equal(r.article?.id,id,hash);
  assert.equal(r.section,section);
};
for(const a of catalog) {
  test('view=reader&article='+a.id,a.id);result.articles++;
  for(let f=a.startFolio;f<=a.endFolio;f++){
    test('book='+a.bookId+'&folio='+f,a.id);
    result.folios++;
  }
}
for(const {articleId,folios} of legacy) for(const f of folios) {
  if(!articles.has(articleId)) {result.pilotOverviews++;continue}
  test('mode=pilot&folio='+f,articleId);result.pilotArticles++;
}
for(const b of books){
  const prefix='site/data/books/'+b.id;
  const book=JSON.parse(read(prefix+'.json'));
  const box={window:{}};
  vm.runInNewContext(read(prefix+'.js'),box);
  assert.equal(JSON.stringify(book),JSON.stringify(box.window.OI_CANONICAL_BOOKS[b.id]));
  for(const a of book.articles)for(const {sectionId} of a.sections){
    test('view=reader&article='+a.articleId+'&section='+sectionId,a.articleId,sectionId);
    result.sections++;
  }
}
const math={window:{}};
vm.runInNewContext(read('site/data/formler.js'),math);
assert.equal(JSON.stringify(math.window.OI_MATH),JSON.stringify(JSON.parse(second.match(/const formulaMap = (.*);/)[1])));
result.math=Object.keys(math.window.OI_MATH).length;
for(const f of fs.readdirSync('src/assets',{recursive:true})){
  if(!fs.statSync('src/assets/'+f).isFile())continue;
  assert(fs.readFileSync('site/assets/'+f).equals(fs.readFileSync('src/assets/'+f)));
  result.assets++;
}
result.sha256=crypto.createHash('sha256').update(read('site/index.html')).digest('hex');
console.log(JSON.stringify(result,null,2));
