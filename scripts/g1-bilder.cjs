const {chromium}=require('playwright-core')
const {pathToFileURL}=require('node:url')
const fs=require('node:fs')
async function run(){
 const browser=await chromium.launch({channel:'chrome'})
 const dir='planning/redesign/bilder'
 fs.mkdirSync(dir,{recursive:true})
 try{
 for(const version of ['fore','index'])for(const [width,height] of [[1440,900],[768,1024],[390,844]])
 for(const [name,route,selector] of [['start','home','#italo-home h1'],['artikel','reader&article=IT-CLI-02','.article-table'],['verb','exercises&tool=verbdrillen','.workshop-activity']]){
 const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'})
 await page.goto(pathToFileURL('site/'+version+'.html').href+'#view='+route)
 await page.locator(selector).first().waitFor()
 await page.evaluate(()=>document.fonts.ready)
 for(const theme of ['light','dark']){
 const toggle=page.locator('#italo-theme')
 if(await toggle.getAttribute('aria-pressed')!==String(theme==='dark'))await toggle.click()
 const path=dir+'/'+version+'-'+name+'-'+width+'-'+theme
 await page.screenshot({path:path+'.png',animations:'disabled'})
 if(name==='start')await page.screenshot({path:path+'-hel.png',fullPage:true,animations:'disabled'})
 if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))console.warn('Kontrollera sidbredd',path)
 }
 await page.close()
 }
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
