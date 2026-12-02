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
 // The decorative asset overlay is archived, not loaded by the game.
 assert.equal(await page.locator('link[href="assets/ui/copper-midnight-assets.css"]').count(),0);
 assert.equal(await page.locator('[data-cm-sprite]').count(),0);
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.waitForFunction(()=>Boolean(navigator.serviceWorker.controller));
 await context.setOffline(true);await page.reload();await page.locator('[data-act="new"]').waitFor();await context.setOffline(false);
 // Real user gesture; mock rejection verifies graceful fallback without changing viewport.
 await page.evaluate(()=>{window.fullscreenCalls=0;Object.defineProperty(document,'fullscreenEnabled',{configurable:true,value:true});document.documentElement.requestFullscreen=()=>{window.fullscreenCalls++;return Promise.reject(new Error('blocked'))}});
 await page.locator('[data-act="new"]').click();
 assert.equal(await page.evaluate(()=>window.fullscreenCalls),1);
 assert.equal(await page.evaluate(()=>route),'create');
 await page.evaluate(()=>{s.started=true;go('companion')});
 assert.equal(await page.locator('nav button svg path').count(),5);
 assert.equal(await page.locator('.orb[data-act="gift"] svg path').count(),1);
 assert.equal(await page.locator('[data-cm-sprite]').count(),0);
 const cacheNames=await page.evaluate(()=>caches.keys());assert.ok(cacheNames.includes('afterglow-shell-v6'));
 const cached=await page.evaluate(async()=>{const cache=await caches.open('afterglow-shell-v6');return (await cache.keys()).map(x=>x.url)});
 assert.ok(!cached.some(x=>x.includes('/assets/ui/copper-midnight/')||x.endsWith('/copper-midnight-assets.css')));
 await context.close();
 console.log('Manifest, four PNG dimensions, offline shell and fullscreen fallback verified');
}finally{await browser.close()}
