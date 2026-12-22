from pathlib import Path
import json
s=Path('site/index.html').read_text()
s=s.replace('localStorage.',"dummy.").replace('(() => {','window.dummy={getItem:k=>k==="omitalienska:ambient"?"false":null,setItem:()=>{}};(()=>{',1)
p="""<!doctype html><meta charset=utf-8><title>Prov</title><style>iframe{border:none;transform-origin:top left;position:absolute;top:80px}</style><body><p id="log">Prov</p><script>
const src=SOURCE;
(async()=>{
let left=0,errors=[];
for(const [w,h] of [[320,568],[375,667],[390,844],[430,932],[768,1024],[1024,768],[1366,768],[1440,900],[1920,1080]]){
const el=document.createElement('iframe');el.width=w;el.height=h;el.style.left=left+'px';left+=w*.34+10;el.style.transform='scale(.34)';el.srcdoc=src;const ready=new Promise(r=>el.onload=r);document.body.append(el);await ready;
const d=el.contentDocument,q=x=>d.querySelector(x);await d.fonts.ready;
await d.fonts.load('16px "IBM Plex Sans"'); if(!d.fonts.check('16px "IBM Plex Sans"')||q('#ambient'))errors.push('font'+w);
const css=d.createElement('style');css.textContent=d.querySelector('style').textContent.replaceAll(':hover','.probe');d.head.append(css);
for(const mode of ['light','dark']){
 if(q('#italo-app').dataset.theme!==mode)q('#italo-theme').click();
 const button=q('#italo-theme'),r=button.getBoundingClientRect();
 if(!r.width||r.width!==r.height||d.defaultView.getComputedStyle(button).borderRadius!=='50%')errors.push('circle'+mode+w);
 for(const [sel,mark] of [['.brand',false],['#links>a',false],['.register a span',false],['#phrase span',false],['.choices a',false],['.lead',false],['.home-footer a',false],['.oscarx',false],['.startread>a',false],['.lead strong',false],['.choices a span',false],['#phrase b',false]]){
 const node=q(sel),a=node.closest('a'),style=()=>d.defaultView.getComputedStyle(node),before=style().backgroundColor;
 a.classList.add('probe');
 if((style().backgroundColor!==before)!==mark||style().textDecorationLine!=='none')errors.push(sel+mode+w);
 a.classList.remove('probe');
 }}
q('#italo-theme').click();css.remove();
const box=x=>q(x).getBoundingClientRect();
await d.fonts.ready;await d.fonts.load('700 22px "Oscarx Wordmark"','oscarx.');
const logo=box('.oscarx'),row=box('.colophon');
if(!logo.width||!row.height||Math.abs(logo.left+logo.width/2-row.left-row.width/2)>1||q('.oscarx').href!=='https://oscarx.se/'||d.querySelectorAll('.home-footer h2').length!==4)errors.push('footer'+w);
if(d.documentElement.scrollWidth>w||box('.headline').bottom>box('.atlas').height*.42||box('.phrases').bottom>box('.base').top||box('.mast').bottom>box('.headline').top||box('#italo-theme').left<box('.brand').right||!q('.steps button'))errors.push(w);
if(w<1000)q('#fold').click();
for(let j=0;j<4;j++){
 const sel='.drop-'+j;
 q(sel+' summary').click();
 const rect=box(sel+' .fly'), div=q(sel+' .fly');
 if(!rect.width||rect.left<0||rect.right>w+.5||div.scrollWidth>div.clientWidth+1||d.querySelectorAll('details[open]').length!==1)errors.push(['panel'+j+'@'+w,rect.left,rect.right,div.scrollWidth,div.clientWidth,d.querySelectorAll('details[open]').length]);
 q('#italo-theme').click();
 if(!q(sel).open||q('#italo-theme').getAttribute('aria-pressed')!=='true')errors.push('toggle'+w);
 q('#italo-theme').click();
}
if(w<1000)q('#fold').click();
q('#links summary').click();if(!q('#links details').open||box('#links details div').left<0||!box('#links details div').width)errors.push('menu'+w);
q('.steps button:nth-child(2)').click();if(!q('#phrase').textContent.includes('Penso'))errors.push('phrase'+w);
q('#italo-theme').click();if(q('#italo-app').dataset.theme!=='dark')errors.push('dark'+w);q('#italo-theme').click();
el.remove();document.title=document.querySelector('#log').textContent=w+' '+JSON.stringify(errors)
}
})().catch(e=>document.title=String(e)+e.line)</script>"""
Path('site/atlas-test.html').write_text(p.replace('SOURCE',json.dumps(s).replace('</','<\\/')))
