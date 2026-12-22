from pathlib import Path
import base64,json,re,os
def data(f):
 return 'data:'+('font/woff2' if f.suffix=='.woff2' else 'image/webp')+';base64,'+base64.b64encode(f.read_bytes()).decode()
def src(name):
 s=Path('site/'+name+'.html').read_text()
 s=re.sub(r'url\((assets/[^)]+)\)',lambda m:'url('+data(Path('site/'+m[1]))+')',s)
 s=re.sub(r' srcset="[^"]+"','',s).replace('src="assets/skog1920.webp"','src="'+data(Path('site/assets/skog1920.webp'))+'"')
 return s.replace('const raw = location.hash.slice(1);','const raw = window.route;').replace("const request = fetch(", "const request = Promise.resolve(window.parent.g03); /*fetch(").replace('    bookRequests.set(id, request);','    */ bookRequests.set(id, request);').replace('localStorage.',"window.fake.").replace('(() => {','window.fake={getItem:()=>null,setItem:()=>{}};window.route="ROUTEHERE";(()=>{',1)
z=Path(os.environ['JSZIP']).read_text()
f=Path('site/bildprov.html')
f.write_text('<!DOCTYPE html><meta charset=utf-8><title>Om Italienska · Bildprov</title><style>body{font:18px system-ui}iframe{border:none;transform-origin:top left;transform:scale(.6)}</style><h1>Bildprov</h1><a hidden download="G2-bildprov.zip">Spara bildprov</a><p></p><script>'+z+'\n</script><script>window.g03='+Path('site/data/books/G03.json').read_text().replace('<','\\u003c')+';const docs='+json.dumps([src('index')]).replace('<','\\u003c')+';'+Path('tests/g2-bildprov.js').read_text()+'</script>')
