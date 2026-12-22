module.exports = (books, articles) => {
 const glyphs = [
  '<path d="M8 16q17-6 32 4 15-10 32-4v39q-17-6-32 4-15-10-32-4zM40 20v39M4 20v40q17-5 36 3 19-8 36-3V20"/>'+[24,30,36,42,48].map(y=>'<path d="M14 '+y+'q11-2 20 3m12 0q9-5 20-3"/>').join(''),
  '<path d="M13 57l9-24 26-21 13 14-21 25-27 6 16-15M48 12l5-5 14 14-6 5M24 33l16 18M12 63h54"/><circle cx="31" cy="40" r="3"/>',
  '<circle cx="32" cy="29" r="22"/><circle cx="32" cy="29" r="18"/><path d="M48 44l5 5m-2 2 5-5 15 14-5 5zM21 37l10-19 10 19m-16-6h12"/>',
  '<circle cx="40" cy="36" r="29"/><circle cx="40" cy="36" r="24" stroke-dasharray="1 3"/><path d="M40 3v12m0 42v12M7 36h12m42 0h12M24 53l10-23 22-11-10 23zM24 53l32-34M34 30l12 12"/>'
 ];
 const groups=[
 ['Grammatik','Alla volymer',books+' volymer · '+articles+' artiklar','shelf','shelf',[
 ['Uttal och stavning','FON-01'],['Ordens former','NOM-01'],['Meningsbyggnad','SYN-01'],['Språkvariation','VAR-01']]],
 ['Övningar','Alla övningar','Välj ett moment eller repetera det du har övat på.','exercises','exercises',[
 ['Verbdrillen','verbdrillen'],['Ordkort','ordkort'],['Konstruktioner','konstruktioner'],['Ordföljd','ordfoljd'],['Tabellpussel','tabellpussel'],['Skrivdrillen','skrivdrillen'],['Kunskapsprov','kunskapsprov'],['Repetition','repetition']]],
 ['Uppslagsverk','Språkliga frågor','Slå upp en konstruktion eller jämför med svenskan.','shelf&book=R01','',[
 ['Svenska fallgropar','SVE-01&section=IT-SVE-01-S04'],['Texter och analys','REF-08'],['Klitikernas kombinationsmatris','CLI-02']]],
 ['Fler sätt att börja','Följ lärstigen','Studera steg för steg och följ dina framsteg.','path','',[
 ['Börja med uttalet','FON-01'],['Jämför med svenska','SVE-01'],['Repetera','repetition']]]
 ];
 function panel(i){
  const [title,label,desc,route,nav,items]=groups[i];
  const rows=items.map(([name,id],j)=>{
   const href=i===1||id==='repetition'?'exercises&tool='+id:'reader&article=IT-'+id;
   return '<a href="#view='+href+'"><small aria-hidden="true">0'+(j+1)+'</small><span>'+name+'</span><i aria-hidden="true">↗</i></a>'
  }).join('');
  return '<details class="drop drop-'+i+'">'+(i===3?'<summary aria-label="'+title+'"></summary>':'<summary>'+title+'</summary>')+
   '<div class="fly"><a class="lead" '+(nav?'data-nav="'+nav+'" ':'')+'href="#view='+route+'"><svg aria-hidden="true" viewBox="0 0 80 72" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"><circle cx="40" cy="36" r="27" fill="#e1a735" stroke="none" opacity=".36"/>'+glyphs[i]+'</svg><strong>'+label+' ↗</strong><span>'+desc+'</span></a><section class="choices">'+rows+'</section></div></details>'
 }
 return '<header class="mast"><a class="brand" href="#view=home">OM ITALIENSKA</a>'+
 '<button id="fold" aria-expanded="false" aria-controls="links">Meny</button><nav id="links" aria-label="Huvudnavigation">'+panel(0)+'<a data-nav="path" href="#view=path">Lärstigen</a>'+panel(1)+panel(2)+'<a href="#view=home&about=1" data-down>Om verket</a></nav>'+
 '<button id="italo-theme" type="button" aria-label="Mörkt läge" aria-pressed="false"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path class="moon" d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/><g class="sun"><circle cx="12" cy="12" r="4.3"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g></svg></button>'+
 '<div class="startread"><a href="#view=shelf">Börja läsa</a>'+panel(3)+'</div></header>'
};
