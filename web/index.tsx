import readings from './readings.txt';
import forms from './forms.txt';
import columns from './columns.json';
import './app/globals.css';
import './components/study/reader.css';
import './components/theme/theme.css';
import {createRoot} from 'react-dom/client';
import {useEffect,useState} from 'react';
import {docs,nodes,questions} from './lib/content';
import {siteConfig} from './site.config';
import {useGrammarMode} from './lib/grammar-mode';
import {readLearningProgress,save} from './lib/learning-progress';
import Home from './app/page';
import Directory from './app/grammatik/page';
import Navbar from './components/Navbar';
import ThemeSync from './components/theme/ThemeSync';
import Footer from './components/Footer';
import Workspace from './components/study/StudyWorkspace';
import LessonHeader from './components/edition/LessonHeader';
import Sidebar from './components/Sidebar';
import shell from './app/docs/docs.module.css';
import styles from './app/grammatik/page.module.css';
import Link from './Link';
import material from './practice.txt';
import './book.css';

const drills=Object.fromEntries(material.trim().split('\n').map(line=>{
 const [key,title,rows,q,a]=line.split('|');
 return [key,{title,columns:columns[key]?.split('|'),rows:rows.split('/').map(row=>row.split(';')),q,a}];
}));
const words=t=>t?.split('*').map((part,i)=>i%2?<em key={i}>{part}</em>:part);
function Table({drill}){
 const head=drill.columns||['Uttryck','Betydelse','Kommentar'];
 return <><h2>{drill.title}</h2><div className="tablepronomina"><table><thead><tr>{head.map(x=><th key={x}>{x}</th>)}</tr></thead>
 <tbody>{drill.rows.map((r,i)=><tr key={i}>{r.map((v,j)=><td key={j}>{j?v:<strong>{v}</strong>}</td>)}</tr>)}</tbody></table></div></>
}
function More({id}){
 return <>
 {forms.trim().split('\n').filter(l=>l.startsWith(id+'|')).map(l=>{
   const [,title,head,rows]=l.split('|');
   return <Table key={title} drill={{title,columns:head.split(';'),rows:rows.split('/').map(r=>r.split(';'))}}/>
 })}
 {readings.trim().split('\n').filter(l=>l.startsWith(id+'|')).map(l=>{
   const [,title,it,sv,note]=l.split('|');
   return <section key={title}><h2>{title}</h2><div className="custom-quote"><p lang="it">{it}</p><p><em>{sv}</em></p></div><p>{note}</p></section>
 })}
 </>
}
function Lesson({doc,small=false}){
 const [mode]=useGrammarMode(),index=docs.indexOf(doc),drill=drills[doc.id];
 const [done,setDone]=useState(readLearningProgress().completed.includes(doc.href));
 function toggle(){
  const p=readLearningProgress();
  p.completed=done?p.completed.filter(h=>h!==doc.href):[...new Set([...p.completed,doc.href])];
  save(p);setDone(!done);
 }
 const prev=docs[index-1],next=docs[index+1];
 return <article className="readerTheme">
  <LessonHeader doc={doc}/>
  <details className="readerContents"><summary>På den här sidan</summary>
   {doc.sections.map(s=><button className="jumpIt" key={s.key} onClick={()=>document.getElementById(s.key)?.scrollIntoView()}>{s.title}</button>)}
  </details>
  <div className="mdxContent">
   {doc.sections.map((s,i)=><section key={s.key} id={s.key}>
    {i>0&&<h2>{s.title}</h2>}
    <p>{words(s.rule)}</p>
    {i>0&&<div className="custom-quote">{s.example.split(/(?<=[.!?]) (?=[A-ZÀ-Ú][^–]* – )/).map((line,k)=>{
      const [it,...sv]=line.split(' – ');return <p key={k}><strong>{it}</strong>{sv.length>0&&<><br/><small><em>{sv.join(' – ')}</em></small></>}</p>
    })}</div>}
    {s.more&&<p>{words(s.more)}</p>}
    {i===0&&drill&&<Table drill={drill}/>}
    {mode==='rigoros'&&<Deep id={s.key}/>}
   </section>)}
   <More id={doc.id}/>{drill&&<><h2>Prova själv</h2><p>{drill.q}</p><details className="readerContents"><summary>Visa svar och förklaring</summary><p>{drill.a}</p></details></>}
   {!small&&<><button className="doneIt" onClick={toggle} aria-pressed={done}>{done?'✓ Genomgången är klar':'Markera som klar'}</button>
   <div className="pagerIt">{prev&&<Link href={prev.href}>← {prev.title}</Link>}{next&&<Link href={next.href}>{next.title} →</Link>}</div></>}
  </div></article>
}
function Deep({id}){
 const examples=window.italianExamples[id]||[];
 return examples.length?<details className="readerContents"><summary>Fler exempel</summary>{examples.map(([it,sv],i)=><p key={i}><strong>{it}</strong><br/>{sv}</p>)}</details>:null;
}
function Reader({doc}){
 const next=docs[(docs.indexOf(doc)+1)%docs.length];
 useEffect(()=>{save({...readLearningProgress(),lastVisited:doc.href})},[doc]);
 return <main className={shell.shell+' studyShell'}><Sidebar nodes={nodes}/>
 <Workspace current={doc.href} currentTitle={doc.title} currentId={doc.id} initialCompanion={next.href} options={docs}>
 <Lesson doc={doc}/></Workspace></main>
}
function List({title,items,lead}){
 return <main className={styles.page}><header className={styles.header}><p>OM ITALIENSKA</p><div><h1>{title}</h1><p>{lead}</p></div><span className={styles.edition}>SV / IT</span></header>
 <section className={styles.chapter}><ol className={styles.lessons}>{items.map(d=><li key={d.href}><Link href={d.href}><span className={styles.lessonName}>{d.title}</span><span className={styles.dots}/><span className={styles.folio}>{d.id}</span></Link></li>)}</ol></section></main>
}
export function App(){
 const [hash,setHash]=useState(location.hash);
 useEffect(()=>{const go=()=>setHash(location.hash);window.addEventListener('hashchange',go);return()=>window.removeEventListener('hashchange',go)},[]);
 const [path,anchor]=hash.slice(1).split('#'),old=new URLSearchParams(hash.slice(1));
 const small=path.startsWith('/las/');
 const doc=docs.find(d=>d.href===(small?path.slice(4):path)||d.sections.some(s=>s.key===old.get('article')));
 const p=readLearningProgress();
 const tool=siteConfig.tools.find(t=>t.href===path);
 const exercise=path==='/repetition'?'repetition':tool?.id||old.get('tool');
 useEffect(()=>{
  document.title=doc?doc.title+' · Om Italienska':'Om Italienska';
  window.scrollTo(0,0);
  document.querySelectorAll('.studyShell [role=region]').forEach(p=>p.scrollTop=0);
  const target=anchor||old.get('article');
  if(target)requestAnimationFrame(()=>document.getElementById(target)?.scrollIntoView());
 },[hash]);
 if(small&&doc)return <div key={path} className="embeddedReader"><Lesson doc={doc} small/></div>;
 let view=<Home/>;
 if(doc)view=<Reader key={doc.id} doc={doc}/>;
 else if(path==='/grammatik'||old.get('view')==='shelf')view=<Directory/>;
 else if(path==='/larstig'||old.get('view')==='path')view=<List title="Lärstigen" lead="Följ lektionerna i ordning. Bocka av varje steg när du är klar." items={docs.map(d=>({...d,title:(p.completed.includes(d.href)?'✓ ':'')+d.title}))}/>;
 else if(path==='/framsteg')view=<List title="Mina framsteg" lead={p.completed.length+' av '+docs.length+' genomgångar klara. Sparas i den här webbläsaren.'} items={p.completed.length?docs.filter(d=>p.completed.includes(d.href)):[docs[0]]}/>;
 else if(path==='/blog')view=<List title="Språkfrågor" lead="Vanliga frågor om italienska ord och uttryck." items={questions}/>;
 else if(path==='/om')view=<List title="Om Italienska" lead="En öppen italiensk grammatik på svenska. Läs i din egen takt, jämför två texter i läsrummet och testa dig i verkstaden." items={docs.filter(d=>d.category===docs.at(-1).category)}/>;
 else if(exercise||old.get('view')==='exercises')view=<iframe className="toolIt" title={tool?.title||'Verkstaden'} src={'verkstad.html#view=exercises&tool='+encodeURIComponent(exercise||'grammatik')}/>;
 else if(path==='/ovningar')view=<List title="Verkstaden" lead="Välj vad du vill öva på." items={siteConfig.tools.map(t=>({...t,id:t.tag}))}/>;
 return <><ThemeSync/><a className="skipLink" href="#innehall" onClick={e=>{e.preventDefault();document.getElementById('innehall').focus()}}>Hoppa till innehållet</a><Navbar/><div id="innehall" tabIndex={-1}>{view}</div><Footer/></>
}
try {
 document.documentElement.dataset.theme=localStorage.getItem('omitalienska_theme')||'light';
} catch {}
if (typeof document !== 'undefined') createRoot(document.getElementById('app')).render(<App/>);
