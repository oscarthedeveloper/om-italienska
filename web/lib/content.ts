import practice from '../practice.txt';
const tables=new Map(practice.trim().split('\n').map(l=>[l.split('|')[0],l.replace(/[|;/]/g,' ')]));
import plan from '../plan.txt';
import lessons from '../../content/lessons.json';
export const docs=[],categories=[];
let category,number;
for(const line of plan.trim().split('\n')){
 if(line.startsWith('@')){
  category={id:line[1],title:line.slice(3)};categories.push(category);number=0;continue;
 }
 const [mod,sizes,...words]=line.split(' ');
 let start=0;
 const names=words.join(' ').split('|');
 sizes.split(',').forEach((size,i)=>{
  const id=category.id+String(++number).padStart(2,'0');
  const sections=Array.from({length:+size},()=>{const key='IT-'+mod+'-'+String(++start).padStart(2,'0');return {...lessons[key],key}});
  docs.push({id,title:names[i],category:category.title,categoryPath:[category.title],sections,
   href:'/docs/'+id,description:sections[0].example});
 });
}
export const getRegistryCategories=()=>categories,getRegistryLessons=()=>docs,getAllDocs=type=>type==='docs'?docs:[];
export const nodes=categories.map((c,i)=>({kind:'category',position:i,label:c.title,items:docs.filter(d=>d.category===c.title).map(d=>({kind:'link',label:d.title,href:d.href}))}));
export const comparisons=['T02','V05','P09','S04'].map(id=>docs.find(d=>d.id===id)).map(d=>({...d,label:d.title}));
export const questions=['K07','P10','P11','Y02','D01','E04'].map(id=>docs.find(d=>d.id===id)).map(d=>({...d,label:d.title}));
export const searchIndex=docs.map(d=>({t:d.title,d:d.description,h:'#'+d.href,c:d.category,k:'docs',s:d.sections.map(s=>s.title),b:tables.get(d.id)+' '+d.sections.map(s=>[s.key,s.rule,s.example,s.more].join(' ')).join(' ').replaceAll('*','')}));
