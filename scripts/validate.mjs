import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const require = createRequire(process.env.RUNNER_TEMP + '/aqua-test/package.json');
const { chromium } = require('playwright');
const axe = require.resolve('axe-core/axe.min.js');
const root = path.resolve('_site');
const origin = 'http://localhost:8765';
const publicOrigin = 'https://www.projectaqua.eu';
const pages = fs.readdirSync(root,{recursive:true}).filter(x=>x.endsWith('index.html')).map(x=>'/'+x.replace(/index\.html$/,''));
const browser = await chromium.launch(process.env.AQUA_CHROMIUM_PATH ? {executablePath:process.env.AQUA_CHROMIUM_PATH,args:['--no-sandbox','--disable-dev-shm-usage']} : {});
const errors = [], checked = new Set();
const tags = ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'];
const local = new URL(origin);
const testLink = async (value, page, from) => {
  if (!value) return;
  const u = new URL(value,origin+from);
  if (![local.origin,publicOrigin].includes(u.origin)) return;
  const target = u.pathname + u.search;
  if (!checked.has(target)) {
    checked.add(target);
    const r = await page.request.get(origin+target);
    if (!r.ok()) errors.push({from,link:value,status:r.status()});
  }
  if (u.hash && u.pathname===from) {
    const id=decodeURIComponent(u.hash.slice(1));
    if (!await page.evaluate(id=>!!document.getElementById(id)||!!document.getElementsByName(id).length,id)) errors.push({from,missingAnchor:id});
  }
};
try {
 for (const width of [1440,390]) {
  const page = await browser.newPage({viewport:{width,height:960}});
  await page.route('https://**',r=>r.abort());
  for (const url of pages) {
   await page.goto(origin+url);
   await page.evaluate(()=>document.fonts.ready);
   if (await page.locator('#aqua-analytics-reject').isVisible()) await page.locator('#aqua-analytics-reject').click();
   await page.evaluate(async()=>{for(const i of document.images)i.loading='eager';await Promise.all([...document.images].map(i=>i.decode().catch(()=>null)))});
   const info = await page.evaluate(()=>({h1:document.querySelectorAll('h1').length,title:document.title,description:document.querySelector('meta[name=description]')?.content,canonical:document.querySelector('link[rel=canonical]')?.href,og:document.querySelector('meta[property="og:image"]')?.content,json:[...document.querySelectorAll('script[type="application/ld+json"]')].map(e=>{try{return JSON.parse(e.textContent)}catch{return null}}),broken:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src),links:[...document.querySelectorAll('a[href],img[src],script[src],link[rel=stylesheet]')].map(e=>e.getAttribute('href')||e.getAttribute('src')),externalFonts:[...document.querySelectorAll('link[href*="fonts.googleapis"],link[href*="fonts.gstatic"]')].length}));
   if(info.h1!==1||!info.title||!info.description||info.canonical!==publicOrigin+url||!info.og||!info.json.length||info.json.some(x=>!x)||info.broken.length||info.externalFonts) errors.push({url,width,metadataOrImage:info});
   if(width===1440){for(const link of [...info.links,info.og]) await testLink(link,page,url)}
   await page.addScriptTag({path:axe});
   const a=await page.evaluate(async tags=>await axe.run({runOnly:{type:'tag',values:tags}}),tags);
   for(const v of a.violations) errors.push({url,width,rule:v.id,nodes:v.nodes.map(n=>n.target)});
  }
  await page.close();
 }
 // Test the actual opt-in code with intercepted Google requests, never send real traffic.
 const page = await browser.newPage({viewport:{width:390,height:900}});
 // Intercept script insertion before it can connect to any analytics service.
 await page.route('https://**',r=>r.abort());
 await page.addInitScript(() => {
  window.__analyticsLoads=0;
  const append=Node.prototype.appendChild;
  Node.prototype.appendChild=function(node){
   if(node instanceof HTMLScriptElement && node.src.includes('googletagmanager.com/gtag/js')){
    window.__analyticsLoads++;node.type='application/x-aqua-test';
   }
   return append.call(this,node);
  };
 });
 const loads=()=>page.evaluate(()=>window.__analyticsLoads);
 await page.goto(origin+'/');assert.equal(await loads(),0,'Analytics requested before consent');
 await page.locator('#aqua-analytics-reject').click();await page.reload();assert.equal(await loads(),0,'Analytics requested after refusal');
 await page.locator('#aqua-analytics-settings').click();await page.locator('#aqua-analytics-accept').click();assert.equal(await loads(),1,'Analytics did not start after affirmative consent');
 assert.equal(await page.evaluate(()=>window['ga-disable-G-H8KDDTGB8R']),false);
 await page.evaluate(()=>document.cookie='aquawebsite_test=1; Path=/');
 await page.locator('#aqua-analytics-settings').click();await Promise.all([page.waitForNavigation(),page.locator('#aqua-analytics-reject').click()]);
 assert.equal(await loads(),0,'Analytics requested after withdrawal');assert.equal(await page.evaluate(()=>document.cookie.includes('aquawebsite_test')),false,'Analytics cookie not cleared');
 assert.equal(await page.evaluate(()=>window['ga-disable-G-H8KDDTGB8R']),true);
 const sitemap=await page.request.get(origin+'/sitemap.xml');assert(sitemap.ok());const sm=await sitemap.text();for(const url of pages)assert(sm.includes(publicOrigin+url), 'Sitemap missing '+url);
 const robots=await page.request.get(origin+'/robots.txt');assert(robots.ok());assert((await robots.text()).includes(publicOrigin+'/sitemap.xml'));
 await page.close();
 // Content metadata and bounded asset weights. Future scientific figures can use an approved exception after review.
 for(const file of fs.readdirSync(root,{recursive:true}).filter(x=>/\.(webp|jpg|jpeg|png|woff2)$/i.test(x))) {
  if(fs.statSync(path.join(root,file)).size>900000) errors.push({oversizeAsset:file});
 }
} catch(e) {errors.push({exception:String(e),stack:e.stack});}
finally {await browser.close();}
console.log(JSON.stringify({pages:pages.length,viewports:2,uniqueInternalResources:checked.size,errors},null,2));
if(errors.length)process.exitCode=1;
