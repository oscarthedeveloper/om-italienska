module.exports = books => {
  const volumes = books.map(b => [b.title, 'shelf&book=' + b.id]);
  const middle = Math.ceil(volumes.length / 2);
  const groups = [
    ['Grammatikområden', [['Alla volymer', 'shelf'], ...volumes.slice(0, middle)]],
    ['Grammatik & fördjupning', volumes.slice(middle)],
    ['Öva & repetera', [
      ['Verbdrillen','verbdrillen'], ['Ordkort','ordkort'], ['Konstruktioner','konstruktioner'],
      ['Ordföljd','ordfoljd'], ['Tabellpussel','tabellpussel'], ['Skrivdrillen','skrivdrillen'],
      ['Kunskapsprov','kunskapsprov'], ['Repetition','repetition']
    ].map(([label,tool]) => [label, 'exercises&tool='+tool])],
    ['Sajten', [
      ['Startsida','home'], ['Lärstigen','path'], ['Alla övningar','exercises'],
      ['Svenska fallgropar','reader&article=IT-SVE-01&section=IT-SVE-01-S04'],
      ['Texter och analys · IT / SV ↗','reader&article=IT-REF-08'], ['Om verket','home&about=1']
    ]]
  ];
  const escape = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const columns = groups.map(([title,items],i) =>
    '<div><h2>0'+(i+1)+' / '+escape(title)+'</h2><ul>'+
    items.map(([label,route])=>'<li><a href="#view='+route+'">'+escape(label)+'</a></li>').join('')+
    '</ul></div>').join('');
  return '<footer class="home-footer"><nav aria-label="Sidfot">'+columns+'</nav>'+
    '<div class="colophon"><span>Sverige</span>'+
    '<a class="oscarx" href="https://oscarx.se/" aria-label="Oscarx – hemsideportfölj" title="Oscarx – hemsideportfölj" target="_blank" rel="noopener noreferrer">oscarx<span aria-hidden="true">.</span></a>'+
    '<span>omitalienska.se</span></div></footer>';
};
