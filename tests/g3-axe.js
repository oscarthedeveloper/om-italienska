(async()=>{
  simulated(true);
  const links=['home','shelf','path','reader&article=IT-SVE-01','reader&article=IT-NOM-03','reader&article=IT-CLI-02','exercises','exercises&book=quick',...workshopTools.filter(x=>x.id!=='grammatik').map(x=>'exercises&tool='+x.id)];
  const log={version:axe.version,browser:navigator.userAgent,results:[],issues:{}};
  for(const name of links){
    history.replaceState(null,'','#view='+name);
    await renderRoute();
    for(const mode of [false,true]){
      dark=mode;applyTheme();
      await document.fonts.ready;
      await new Promise(r=>setTimeout(r,60));
      const data=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']},resultTypes:['violations','incomplete']});
      const v=data.violations.map(r=>[r.id,r.impact,r.nodes.length]);
      for (const r of data.violations)for(const n of r.nodes){
        const id=r.id+' '+(mode?'dark':'light')+' '+n.target.join(' ').slice(-65);
        log.issues[id]??={name,html:n.html,info:n.failureSummary};
      }
      log.results.push({name,mode,v,manual:data.incomplete.map(x=>x.id)});
      document.title='Prov '+log.results.length+' av '+links.length*2;
    }
  }
  const link=document.createElement('a');link.textContent='Spara axe-rapport';link.download='G32-axe.json';
  link.href=URL.createObjectURL(new Blob([JSON.stringify(log,null,2)]));
  const pre=document.createElement('pre');pre.style='white-space:pre-wrap;overflow-wrap:anywhere';
  pre.textContent=JSON.stringify(log.issues,null,2);
  document.title='Axe · '+Object.keys(log.issues).length;
  document.body.replaceChildren(link,pre);
})().catch(e=>{document.body.innerText=e.stack;document.title='Fel'});
