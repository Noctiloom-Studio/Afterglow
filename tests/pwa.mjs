import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const url=process.argv[2]||'http://127.0.0.1:8082/';
const browser=await chromium.launch();
try{
 const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'allow'});
 const page=await context.newPage();await page.goto(url);
 const details=await page.evaluate(async()=>{
  const link=document.querySelector('link[rel=manifest]'),manifest=await (await fetch(link.href)).json();
  const icons=[];
  for(const item of [...manifest.icons,{src:document.querySelector('link[rel=apple-touch-icon]').href,sizes:'180x180'}]){const response=await fetch(new URL(item.src,link.href));const bitmap=await createImageBitmap(await response.blob());icons.push({declared:item.sizes,actual:bitmap.width+'x'+bitmap.height});bitmap.close()}
  return {manifest,icons}
 });
 assert.equal(details.manifest.display,'fullscreen');assert.equal(details.manifest.scope,'./');assert.equal(details.manifest.start_url,'./');
 assert.ok(details.manifest.icons.some(i=>i.purpose==='maskable'));
 for(const item of details.icons)assert.equal(item.actual,item.declared);
 // Verify the live overlay and all sprite files before offline reload.
 const overlay=await page.evaluate(async()=>{
  const link=document.querySelector('link[href="assets/ui/copper-midnight-assets.css"]');
  if(!link)return {loaded:false,missing:['stylesheet']};
  const response=await fetch(link.href),css=await response.text();
  const refs=[...new Set([...css.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map(m=>m[1]))];
  const missing=[];for(const ref of refs){const r=await fetch(new URL(ref,link.href));if(!r.ok){missing.push(ref);continue}try{const b=await createImageBitmap(await r.blob());b.close()}catch{missing.push(ref)}}
  return {loaded:response.ok&&getComputedStyle(document.querySelector('.midnight-title .btn')).borderImageSource!=='none',missing};
 });
 assert.equal(overlay.loaded,true);assert.deepEqual(overlay.missing,[]);
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.waitForFunction(()=>Boolean(navigator.serviceWorker.controller));
 await context.setOffline(true);await page.reload();await page.locator('[data-act="new"]').waitFor();await context.setOffline(false);
 // Real user gesture; mock rejection verifies graceful fallback without changing viewport.
 await page.evaluate(()=>{window.fullscreenCalls=0;Object.defineProperty(document,'fullscreenEnabled',{configurable:true,value:true});document.documentElement.requestFullscreen=()=>{window.fullscreenCalls++;return Promise.reject(new Error('blocked'))}});
 await page.locator('[data-act="new"]').click();
 assert.equal(await page.evaluate(()=>window.fullscreenCalls),1);
 assert.equal(await page.evaluate(()=>route),'create');
 await context.close();
 console.log('Manifest, four PNG dimensions, offline shell and fullscreen fallback verified');
}finally{await browser.close()}
