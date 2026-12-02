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
 assert.equal(await page.locator('nav button svg').count(),5);
 assert.equal(await page.locator('nav button.gh-nav-item').count(),5);
 assert.equal(await page.locator('nav button[aria-current="page"]').count(),1);
 assert.equal(await page.locator('#app.gh-controls.gh-surfaces.gh-navigation.gh-romance.gh-signature').count(),1);
 assert.equal(await page.locator('.orb[data-act="gift"] svg').count(),1);
 assert.equal(await page.locator('[data-cm-sprite]').count(),0);
 const temporal=await page.evaluate(()=>{const old=s.period;const values=[];for(let i=0;i<4;i++){s.period=i;render();values.push({period:document.querySelector('#app').dataset.ghPeriod,accent:getComputedStyle(document.querySelector('#app')).getPropertyValue('--gh-sig-accent').trim(),outerPeriod:document.body.dataset.ghPeriod,outerColor:getComputedStyle(document.body).getPropertyValue('--gh-outer').trim()});}s.period=old;render();return values;});
 assert.deepEqual(temporal.map(x=>x.period),['morning','afternoon','evening','night']);
 assert.deepEqual(temporal.map(x=>x.accent),['#E4C1AD','#E7D1A8','#E9BC9D','#E7C49B']);
 assert.deepEqual(temporal.map(x=>x.outerPeriod),['morning','afternoon','evening','night']);
 assert.deepEqual(temporal.map(x=>x.outerColor),['#506575','#3F6874','#674B60','#27394B']);
 const cacheNames=await page.evaluate(()=>caches.keys());assert.ok(cacheNames.includes('afterglow-shell-v16'));
 const cached=await page.evaluate(async()=>{const cache=await caches.open('afterglow-shell-v16');return (await cache.keys()).map(x=>x.url)});
 for(const path of ["assets/ui/glass-horizon/controls/controls.css","assets/ui/glass-horizon/surfaces/surfaces.css","assets/ui/glass-horizon/navigation/navigation.css","assets/ui/glass-horizon/runtime.css","assets/ui/glass-horizon/romance/romance.css","assets/ui/glass-horizon/signature/signature.css","assets/gps/guide.css","assets/ui/portrait-display.css","assets/gps/maps/lunea-morning.webp","assets/gps/maps/lunea-afternoon.webp","assets/gps/maps/lunea-evening.webp","assets/gps/maps/lunea-night.webp"])assert.ok(cached.some(x=>x.endsWith('/'+path)),path);
 assert.ok(!cached.some(x=>x.includes('/assets/ui/copper-midnight/')||x.endsWith('/copper-midnight-assets.css')));

 // Guide Urbain: all four approved WebP files, interaction, and offline cache.
 await page.evaluate(()=>{go('phone',true);act('go:guide')});
 assert.equal(await page.locator('nav [aria-current="page"]').getAttribute('data-act'),'nav:phone');
 const snapshot=await page.evaluate(()=>JSON.stringify(s));
 await page.waitForFunction(()=>document.querySelector('.gu-map')?.classList.contains('gu-has-map'));
 await page.locator('[data-act="guZoom:1"]').click();
 assert.ok(await page.evaluate(()=>guZoom>1));
 await page.locator('[data-act="guReset"]').click();
 assert.equal(await page.evaluate(()=>guZoom),1);
 await page.locator('#gu-category').selectOption('commerce');
 await page.locator('[data-act="guView"]').click();
 assert.equal(await page.locator('.gu-card .btn').count(),1);
 await page.locator('#gu-category').selectOption('rdv');
 await page.locator('[data-act="guSelect:beach"]').click();
 assert.equal(await page.evaluate(()=>JSON.stringify(s)),snapshot);
 await page.locator('[data-act="guVisit:beach"]').click();
 assert.equal(await page.evaluate(()=>route),'destination');
 assert.equal(await page.evaluate(()=>JSON.stringify(s)),snapshot);
 // Visit the public beach without changing time/coins; cancel an activity.
 await page.evaluate(()=>act('destinationActivity:beach'));
 await page.locator('#modal [data-act="closeModal"]').click();
 assert.equal(await page.evaluate(()=>JSON.stringify(s)),snapshot);
 await page.evaluate(()=>{act('destinationActivity:beach');act('destinationActivityConfirm:beach')});
 const afterActivity=await page.evaluate(()=>({day:s.day,period:s.period,coins:s.coins,stats:JSON.stringify(s.stats)}));
 const beforeActivity=JSON.parse(snapshot);
 assert.equal(afterActivity.day*4+afterActivity.period,beforeActivity.day*4+beforeActivity.period+1);
 assert.equal(afterActivity.coins,beforeActivity.coins);
 assert.equal(afterActivity.stats,JSON.stringify(beforeActivity.stats));
 await page.evaluate(()=>{destinationPartner='lily';act('destinationDate:beach')});
 assert.equal(await page.evaluate(()=>dateKeys()[dateIndex]),'beach');
 assert.equal(await page.evaluate(()=>s.focus),'lily');
 const dateSlot=await page.evaluate(()=>nextDateSlot('beach'));
 await page.evaluate(()=>act('schedule:beach'));
 assert.deepEqual(await page.evaluate(()=>({day:s.appointments.at(-1).day,period:s.appointments.at(-1).period})),dateSlot);
 await page.evaluate(()=>{go('guide');guList=false;render()});
 for(let i=0;i<4;i++){await page.evaluate(i=>{s.period=i;render()},i);await page.waitForFunction(()=>document.querySelector('.gu-map')?.classList.contains('gu-has-map'));const dim=await page.locator('.gu-raster').evaluate(e=>[e.naturalWidth,e.naturalHeight]);assert.deepEqual(dim,[1086,1448]);}
 await context.setOffline(true);
 await page.evaluate(()=>{s.period=0;render()});
 await page.waitForFunction(()=>document.querySelector('.gu-map')?.classList.contains('gu-has-map'));
 await context.setOffline(false);

 // Commerce: cancel, purchase, one-time ownership, night closure and old-save compatibility.
 await page.evaluate(()=>{s.period=0;go('guide');act('guVisit:fashion');act('shopEnter:fashion')});
 const purchaseBefore=await page.evaluate(()=>({coins:s.coins,period:s.period,stock:owned('linen')}));
 await page.evaluate(()=>act('shopBuy:linen'));
 await page.locator('#modal [data-act="closeModal"]').click();
 assert.equal(await page.evaluate(()=>s.coins),purchaseBefore.coins);
 await page.evaluate(()=>{act('shopBuy:linen');act('shopBuyConfirm:linen')});
 assert.equal(await page.evaluate(()=>owned('linen')),1);
 assert.equal(await page.evaluate(()=>s.coins),purchaseBefore.coins-140);
 assert.equal(await page.evaluate(()=>s.period),purchaseBefore.period);
 await page.evaluate(()=>{act('shopBuy:linen');act('shopBuyConfirm:linen')});
 assert.equal(await page.evaluate(()=>s.coins),purchaseBefore.coins-140);
 await page.evaluate(()=>{s.period=3;render();act('shopBuy:urban')});
 assert.equal(await page.locator('#modal:not(.hidden)').count(),0);
 assert.equal(await page.evaluate(()=>owned('urban')),0);
 await page.evaluate(()=>{s.period=0;go('guide');act('guVisit:gifts');act('shopEnter:gifts');act('shopBuy:flowers');act('shopBuyConfirm:flowers');go('companion',true)});
 const giftBefore=await page.evaluate(()=>s.coins);
 await page.evaluate(()=>{act('gift');act('giftPick:flowers');act('giftStockConfirm:flowers:'+s.focus)});
 assert.equal(await page.evaluate(()=>owned('flowers')),0);
 assert.equal(await page.evaluate(()=>s.coins),giftBefore);
 assert.equal(await page.evaluate(()=>s.flags[s.focus+':gift']),'Bouquet de fleurs');
 assert.equal(await page.evaluate(()=>{const old=JSON.parse(JSON.stringify(s));delete old.inventory;old.room='Lavande';return parseSave(JSON.stringify(old)).inventory['room-lavender']}),1);
 await context.close();
 console.log('Manifest, four PNG dimensions, offline shell and fullscreen fallback verified');
}finally{await browser.close()}
