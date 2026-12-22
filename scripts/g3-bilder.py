from pathlib import Path
import base64,json,re
# Keep the already packaged JSZip header and version from the historical test.
jszip=Path('site/bildprov.html').read_text().split('<script>',1)[1].split('</script>')[0]
assert 'JSZip v3.10.1' in jszip
def embedded(m):
 f=Path('site/'+m[1])
 return 'url(data:'+('font/woff2' if f.suffix=='.woff2' else 'image/webp')+';base64,'+base64.b64encode(f.read_bytes()).decode()+')'
s=Path('site/index.html').read_text()
s=re.sub(r'url\((assets/[^)]+)\)',embedded,s)
s=re.sub(r' srcset="[^"]+"','',s).replace('src="assets/skog1920.webp"','src="data:image/webp;base64,'+base64.b64encode(Path('site/assets/skog1920.webp').read_bytes()).decode()+'"')
s=s.replace('const raw = location.hash.slice(1);','const raw = "ROUTEHERE";').replace('localStorage.',"window.fake.").replace('(() => {','window.fake={getItem:()=>null,setItem:()=>{}};(()=>{Math.random=()=>.375;',1)
s=s[:s.index('function loadBook(')]+'function loadBook(){return Promise.resolve(window.parent.sampleBooks[arguments[0]])}\n'+s[s.index('function archivePage('):]
s=s[:s.index('function loadMath(')]+'function loadMath(){formulaMap=window.parent.OI_MATH}\n'+s[s.index('async function renderRoute()'):]
s=s.replace("const preference = matchMedia('(prefers-reduced-motion: reduce)');","const preference={matches:false,addEventListener(){}};").replace("if (!element?.animate", "if (true || !element?.animate")
s=s.replace('</style>','*{animation:none!important;transition:none!important}</style>')
page='<!doctype html><meta charset=utf-8><title>Om Italienska · G3</title><style>body{font:18px system-ui}iframe{border:none;transform-origin:top left;transform:scale(.5)}</style><h1>Bildprov</h1><a hidden download="G32-bildprov.zip">Spara bildprov</a><p></p><script>'+jszip+'\n</script><script src="data/formler.js"></script><script>window.sampleBooks='+json.dumps({k:json.loads(Path('site/data/books/'+k+'.json').read_text()) for k in ['G02','G03','G11']}).replace('<','\\u003c')+';const docs='+json.dumps([s]).replace('<','\\u003c')+';'
js=Path('tests/g2-bildprov.js').read_text().replace('[[320,740],[640,400],[390,844],[1440,900]]','[[320,568],[390,844],[768,1024],[1024,600],[1280,800],[1440,900],[1920,1080],[2560,1440]]')
js=js.replace('if(w===320||w===640)continue',"""if(![390,768,1440].includes(w)||!['start','artikel','larstig','verbdrillen','notis','jamforelse','register'].includes(name))continue""").replace("?[0,Math.max(0,d.documentElement.scrollHeight-h)]","?[0,Math.max(0,d.documentElement.scrollHeight-h)]")
js=js.replace("const svg=","""const height=name==='start'&&!y ? d.documentElement.scrollHeight : h
 const svg=""").replace("height=\"'+h+'\">","height=\"'+height+'\">").replace('(h+y)','(height+y)').replace('c.height=h','c.height=height')
js=js.replace("st.textContent.replaceAll(':root','html')",r"""st.textContent.replaceAll(':root','html').replace(/([0-9.]+)[ds]?vh/g,(_,n)=>(Number(n)*h/100)+'px')""")
Path('site/g3-bilder.html').write_text(page+js+'</script>')
