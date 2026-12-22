// Fixed-width comparison blocks have a heading followed by a horizontal rule.
// Preserve diagrams and branching syntax trees as preformatted text.
function comparisons(block) {
  if (block.codeLanguage === 'mermaid') return flowTables(block);
  if (block.type !== 'code' || block.codeLanguage !== 'text') return null;
  const lines = block.code.split('\n');
  const id = block.blockId.slice(3).split('-C')[0];
  const heads = [];
  for (let i=1;i<lines.length;i++) {
    if (!/^[-─═ ]{8,}$/.test(lines[i]) || !/[-─═]/.test(lines[i])) continue;
    const cols = [...lines[i-1].matchAll(/\S+(?: \S+)*/g)];
    if (cols.length < 2) continue;
    const labels = cols.map(m=>m[0]), starts = cols.map(m=>m.index);
    if (id==='VRB-03-S05') {labels.unshift('Verbform');starts.unshift(0)}
    heads.push({i,labels,starts});
  }
  if (!heads.length) return null;
  return heads.map(({i,labels,starts},part)=>{
    const rows=[], tail=[];
    const caption = part ? labels.join(' · ') : lines.slice(0,i-1).join(' ').trim().replace(/:$/,'') || labels.join(' · ');
    const end = heads[part+1] ? heads[part+1].i-1 : lines.length;
    let group = true;
    for (let n=i+1;n<end;n++) {
      const line=lines[n];
      if (!line.trim()) {group=true;continue}
      if (tail.length || /^\s*(SVENSK VARNING:|Tidsrelation:)/.test(line)) {tail.push(line.trim());continue}
      if (id==='DIS-08-S04'){
        if(line==='Exempel:'){rows.push([line,'']);continue}
        rows.push(line.split('$\\rightarrow$').map(t=>t.trim()));continue;
      }
      // Some source rows overflow the nominal boundary by one or two characters.
      const bounds = starts.map((a,j)=>{
        if (!j) return 0;
        if (id==='VAR-02-S04' && n===4 && j===3) return 62;
        if (id==='VAR-04-S09' && [5,9].includes(n) && j===2) return line.indexOf(n===5?'Non lo':'Un caffè');
        if (id==='VAR-10-S04' && n===5 && j===2) return 63;
        if (id==='SVE-11-S04' && n===13 && j===3) return 91;
        if (id==='WOR-08-S09' && n>4) return a+1;
        if (id==='PRO-06-S06') return a+1;
        if (line[a-2]===' ' && line[a-1] && line[a-1]!==' ' && line[a-3]===' ') return a-1;
        return a;
      });
      const cells=bounds.map((a,j)=>line.slice(a,bounds[j+1]).trim());
      const multi = /^(INF|SI|SYN)-/.test(id) || ['SVE-01-S04','SVE-02-S04','SVE-11-S04','WOR-08-S04'].includes(id);
      if (rows.length && ((!group && multi && (id!=='SVE-02-S04'||!cells[0])) || cells.filter(Boolean).length===1)) {
        const row=rows.at(-1);
        cells.forEach((v,j)=>{if(v)row[j]+=(row[j]?'\n':'')+v});
      } else rows.push(cells);
      group=false;
    }
    return {caption,labels,rows,tail};
  });
}

function comparisonHTML(block, tables) {
  const clean = s => escapeHome(s.replaceAll('$\\rightarrow$','→').replaceAll(' -> ',' → '));
  const paired=block.articleId==='IT-SVE-01' && block.sectionId.endsWith('S04');
  return tables.map(({caption,labels,rows,tail})=>{
    if (labels.length===1) return '<div class="study-tip"><strong>'+clean(caption)+'</strong><ul>'+rows.map(r=>'<li>'+clean(r[0]).replaceAll('\n','<br>')+'</li>').join('')+'</ul></div>';
    const title=clean(caption);
    const data=rows.map(row=>'<tr>'+row.map((cell,j)=>{
      const parts=cell.split('\n').map(clean);
      const content=paired ? '<span class="pattern">'+parts.shift()+'</span>'+parts.map(t=>'<span class="phrase">'+t+'</span>').join('') : parts.join('<br>');
      return '<td'+'>'+content+'</td>';
    }).join('')+'</tr>').join('');
    return '<figure class="article-table comparison"><figcaption><span>'+title+'</span><button type="button" data-expand-table>Förstora tabellen ↗</button></figcaption>'+
      '<div class="table-scroll" tabindex="0" role="region" aria-label="'+title+'"><table class="contrast-grid cols-'+labels.length+'" aria-label="'+title+'"><thead><tr>'+
      labels.map(v=>'<th scope="col">'+clean(v)+'</th>').join('')+'</tr></thead><tbody>'+data+'</tbody></table></div></figure>'+
      (tail.length?'<aside class="study-tip">'+tail.map(clean).join('<br>')+'</aside>':'');
  }).join('');
}
function readingMarkup(html) {
  const labels={NOTE:'Observera',IMPORTANT:'Viktigt',WARNING:'Varning',TIP:'Tips',CAUTION:'Var uppmärksam'};
  return html.replace(/(?:•\s*(?:>|&gt;)\s*)?\[!(NOTE|IMPORTANT|WARNING|TIP|CAUTION)\](?:<br\s*\/?>)?(?:(?:>|&gt;) )?/g,
    (_,kind)=>'<strong class="tip-title" data-tip="'+kind+'">'+labels[kind]+'</strong>')
    .replaceAll('sångstämmer','sångstämmor')
    .replaceAll('asterisk ***','asterisk &#42;')
    .replace(/\*{2,3}/g,'')
    .replace(/\*<em([^>]*)>([^<>]+)<\/em>\*/g,'<strong><em$1>$2</em></strong>');
}

// Turn the authored, finite set of flowcharts into accessible rows or lists.
// Node text is escaped, including any markup other than explicit line breaks.
function flowTables(block) {
  const labels=new Map(),groups=[],stack=[],edges=[],parents=new Map(),used=new Set();
  for(const raw of block.code.split('\n')){
    const line=raw.trim().replace(/([\wåäöÅÄÖ]+)[\[{]"([^"]*)"[\]}]/g,(_,id,label)=>{
      labels.set(id,label.replace(/<br\s*\/?>/gi,'\n'));
      if(stack.length) parents.set(id,stack.at(-1));
      return id;
    });
    if(line.startsWith('subgraph ')){const group=line.slice(9);groups.push(group);stack.push(group);continue}
    if(line==='end'){stack.pop();continue}
    let rest=line.replace(/ -- (Ja|Nej) --> /g,' -->|$1| ');
    let match;
    while((match=rest.match(/^([\wåäöÅÄÖ]+) (<-->|-->|==>|---|===|-\.->)(?:\|([^|]+)\|)? ([\wåäöÅÄÖ]+)/))){
      const [,from,kind,tag,to]=match;
      edges.push({from,to,tag,kind});used.add(from);used.add(to);
      rest=to+rest.slice(match[0].length);
    }
  }
  const tables=[];
  for(const g of groups){
    const members=[...labels.keys()].filter(k=>parents.get(k)===g&&!used.has(k)&&!groups.includes(k));
    if(members.length || (!used.has(g)&&!edges.length))tables.push({caption:labels.get(g),labels:[labels.get(g)],rows:members.map(k=>[labels.get(k)]),tail:[]});
  }
  if(edges.length){
    const pair=groups.length===2 && edges.every(e=>parents.get(e.from)===groups[0]&&parents.get(e.to)===groups[1]);
    const tagged=edges.some(e=>e.tag||e.kind==='---'||e.kind==='<-->');
    const cols=pair?groups.map(k=>labels.get(k)):['Utgångspunkt','Nästa led'];
    if(tagged)cols.splice(1,0,'Villkor eller samband');
    const name=k=>{
      const g=parents.get(k);
      return (!pair&&g&&!tables.some(t=>t.caption===labels.get(g))?labels.get(g)+'\n':'')+labels.get(k);
    };
    const rows=edges.map(e=>[name(e.from),...(tagged?[e.tag||({'<-->':'↔','---':'–','-.->':'⇢'}[e.kind]||'→')]:[]),name(e.to)]);
    const caption=groups.map(g=>labels.get(g)).filter(t=>!tables.some(a=>a.caption===t)).join(' · ') || 'Samband och exempel';
    tables.push({caption,labels:cols,rows,tail:[]});
  }
  return tables;
}
