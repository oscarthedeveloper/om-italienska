import {renderToStaticMarkup} from 'react-dom/server';
import assert from 'node:assert/strict';
import {App} from './index';
import {search} from './components/SearchDialog';
import {docs,searchIndex} from './lib/content';
import {readFileSync} from 'node:fs';
const drills=readFileSync('practice.txt','utf8').trim().split('\n');
assert.equal(new Set(drills.map(line=>line.split('|')[0])).size,docs.length);
for(const line of drills){
 const [id,title,body,q,a]=line.split('|');
 assert(title && body && q && a && docs.some(d=>d.id===id),id);
 assert(body.split('/').every(row=>row.split(';').length===3),id);
}
assert.equal(new Set(docs.flatMap(d=>d.sections.map(s=>s.key))).size,396);
global.location={hash:''};
const paths=new Set(['/','/grammatik','/larstig','/ovningar','/blog','/framsteg','/om','/repetition',...docs.map(d=>d.href)]);
for(const path of paths){
 location.hash='#'+path;
 const page=renderToStaticMarkup(<App/>);
 assert(!/undefined|omspanska|spansk grammatik/i.test(page),path);
 if(path.startsWith('/docs/')){
  assert(page.includes('Visa svar och förklaring')&&page.includes('<table>')&&page.includes('Läsrummet'),path);
  location.hash='#/las'+path;
  assert(renderToStaticMarkup(<App/>).includes('embeddedReader'),path);
 }
 for(const [,url] of page.matchAll(/href="#(\/[^"#]*)/g))assert(paths.has(url)||url.startsWith('/ovningar/'),url);
}
for(const mode of ['lattsam','rigoros']){
 for(const [term,id] of [['piacciono','K07'],['passato prossimo','T02'],['IT-ART-01','S04']]){
  assert(search(searchIndex,term,mode).some(hit=>hit.h==='#/docs/'+id),term);
 }
}
console.log('Kontrollerade '+docs.length+' lektioner, jämförelsevyer, länkar, övningar och sökning.');
