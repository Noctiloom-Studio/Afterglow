import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {access,readFile} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
for(const path of ['assets/ui/copper-midnight','assets/ui/copper-midnight-assets.css','assets/icons','install_copper_midnight.py','docs/ui/copper-midnight-pack'])await assert.rejects(access(resolve(root,path)),{code:'ENOENT'});
const inventory=JSON.parse(await readFile(resolve(root,'assets/manifest.json'),'utf8'));
assert.equal(inventory.icons.length,31);
for(const item of [...inventory.assets,...inventory.icons,...inventory.sprites])await access(resolve(root,item.path));
const worker=await readFile(resolve(root,'sw.js'),'utf8');
const shell=worker.match(/const shell=(\[[^\n]*\]);/)?.[1];assert.ok(shell);
for(const match of shell.matchAll(/['"](\.\/[^'"]+)['"]/g))await access(resolve(root,match[1]));
console.log('Repository hygiene: retired assets absent, production inventory and precache paths exist');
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
 assert.equal(details.manifest.id,'/Afterglow/');assert.equal(details.manifest.display,'fullscreen');assert.equal(details.manifest.scope,'./');assert.equal(details.manifest.start_url,'./');
 assert.ok(details.manifest.icons.some(i=>i.purpose==='maskable'));
 for(const item of details.icons)assert.equal(item.actual,item.declared);
 // The decorative asset overlay is archived, not loaded by the game.
 assert.equal(await page.locator('link[href="assets/ui/copper-midnight-assets.css"]').count(),0);
 assert.equal(await page.locator('[data-cm-sprite]').count(),0);
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.waitForFunction(()=>Boolean(navigator.serviceWorker.controller));
 await context.setOffline(true);await page.reload();await page.locator('[data-act="new"]').waitFor();
 assert.equal(await page.locator('.mm-key').getAttribute('src'),'assets/pixel-hd/scenes/title-lunea.webp');
 assert.deepEqual(await page.evaluate(async()=>{const out=[];for(const f of ['assets/pixel-hd/scenes/title-lunea.webp','assets/pixel-hd/ui/logo.webp','assets/pixel-hd/avatars/f-base.webp']){const img=new Image();img.src=new URL(f,document.baseURI).href;await img.decode();out.push([img.naturalWidth,img.naturalHeight])}return out}),[[507,900],[313,100],[203,380]]);
 await context.setOffline(false);
 // Real user gesture; mock rejection verifies graceful fallback without changing viewport.
 await page.evaluate(()=>{window.fullscreenCalls=0;Object.defineProperty(document,'fullscreenEnabled',{configurable:true,value:true});document.documentElement.requestFullscreen=()=>{window.fullscreenCalls++;return Promise.reject(new Error('blocked'))}});
 await page.evaluate(()=>render());
 assert.equal(await page.locator('.title-fullscreen').count(),0);
 await page.locator('.mm-key').click({position:{x:120,y:150},force:true});
 assert.equal(await page.evaluate(()=>window.fullscreenCalls),1);
 assert.equal(await page.evaluate(()=>route),'title');
 assert.equal(await page.locator('#toast').evaluate(el=>el.classList.contains('hidden')),true,'automatic refusal is silent');
 // Explicit rejection must not block starting a game. The automatic entry gesture still works on a new session.
 await page.evaluate(()=>{fullscreenAttempted=false;window.fullscreenCalls=0});
 await page.locator('[data-act="new"]').click();
 assert.equal(await page.evaluate(()=>window.fullscreenCalls),1);
 assert.equal(await page.evaluate(()=>route),'create');
 await page.evaluate(()=>{s.started=true;s.coins=1200;go('companion')});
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
 const cacheNames=await page.evaluate(()=>caches.keys());assert.ok(cacheNames.includes('afterglow-shell-v59'));
 const cached=await page.evaluate(async()=>{const cache=await caches.open('afterglow-shell-v59');return (await cache.keys()).map(x=>x.url)});
 for(const path of ["src/narrative/runtime.mjs","src/narrative/engine.mjs","src/narrative/city-calendar.mjs","assets/ui/glass-horizon/controls/controls.css","assets/ui/glass-horizon/surfaces/surfaces.css","assets/ui/glass-horizon/navigation/navigation.css","assets/ui/glass-horizon/runtime.css","assets/ui/glass-horizon/romance/romance.css","assets/ui/glass-horizon/signature/signature.css","assets/gps/guide.css","assets/ui/portrait-display.css","assets/gps/maps/lunea-morning.webp","assets/gps/maps/lunea-afternoon.webp","assets/gps/maps/lunea-evening.webp","assets/gps/maps/lunea-night.webp"])assert.ok(cached.some(x=>x.endsWith('/'+path)),path);
 assert.ok(!cached.some(x=>x.includes('/assets/ui/copper-midnight/')||x.endsWith('/copper-midnight-assets.css')));
 // Menu 2.1 : feuille du menu, titre, logo, médaillon et calques d'avatar hors ligne.
 for(const path of ['assets/pixel-hd/lunea.css','assets/pixel-hd/fonts/cormorant-garamond-latin-600-normal.woff2','assets/pixel-hd/fonts/dm-sans-latin-wght-normal.woff2','assets/pixel-hd/menu.css','assets/pixel-hd/scenes/title-lunea.webp','assets/pixel-hd/ui/logo.webp','assets/pixel-hd/ui/emblem.webp','assets/pixel-hd/avatars/f-base.webp','assets/pixel-hd/avatars/m-hair-roux.webp','assets/pixel-hd/avatars/f-skin-4.webp','assets/pixel-hd/avatars/m-eyes-vert.webp'])assert.ok(cached.some(x=>x.endsWith('/'+path)),'cached '+path);
 // RV-01/RV-02 : scènes et écrans pixel HD disponibles hors ligne (feuilles, manifeste, décors, sprites et bustes).
 for(const path of ['assets/pixel-hd/scene.css','assets/pixel-hd/manifest.js','assets/pixel-hd/scenes/cafe-morning.webp','assets/pixel-hd/scenes/restaurant-evening.webp','assets/pixel-hd/scenes/lunea-bay.webp','assets/pixel-hd/characters/raven.webp','assets/pixel-hd/characters/lily.webp','assets/pixel-hd/screens.css','assets/pixel-hd/characters/raven-bust.webp','assets/pixel-hd/characters/noah-bust.webp','assets/pixel-hd/ui.css','assets/pixel-hd/characters/lily-face.webp','assets/pixel-hd/characters/esteban-face.webp','assets/pixel-hd/characters/raven-blink.webp','assets/pixel-hd/characters/lily-glow.webp','assets/pixel-hd/characters/noah-bust-blush.webp','assets/pixel-hd/scenes/apartment-midnight-night.webp'])assert.ok(cached.some(x=>x.endsWith('/'+path)),path);

 // Guide Urbain: all four approved WebP files, interaction, and offline cache.
 await page.evaluate(()=>{go('phone',true);act('go:guide')});
 assert.equal(await page.locator('nav [aria-current="page"]').getAttribute('data-act'),'nav:phone');
 const snapshot=await page.evaluate(()=>JSON.stringify(s));
 await page.evaluate(()=>{guList=false;guDetails=false;guZoom=1;render()});
 await page.waitForFunction(()=>document.querySelector('.gu-map')?.classList.contains('gu-has-map'));
 assert.equal(await page.locator('.gu-plane > img.gu-raster').count(),1);
 assert.equal(await page.locator('.gu-plane > *').count(),1,'one map layer only');
 assert.equal(await page.locator('.gu-schematic,.gu-fallback-label').count(),0);
 assert.equal(await page.locator('.gu-map-loading:visible').count(),0);
 const mapFit=await page.evaluate(()=>{const m=document.querySelector('.gu-map'),p=m.querySelector('.gu-plane'),b=m.getBoundingClientRect(),r=p.getBoundingClientRect();return {w:b.width,h:b.height,iw:r.width,ih:r.height,ratio:r.width/r.height,card:document.querySelector('.gu-card').hidden}});
 assert.ok(mapFit.iw>=mapFit.w-1&&mapFit.ih>=mapFit.h-1);
 assert.ok(Math.abs(mapFit.ratio-.75)<.01);assert.ok(mapFit.card);
 await page.evaluate(()=>toast('Le temps avance'));
 const statusBox=await page.evaluate(()=>{const t=$('toast').getBoundingClientRect(),h=$('header').getBoundingClientRect(),m=$('main').getBoundingClientRect();return {inHeader:$('toast').parentElement===$('header'),inside:t.top>=h.top-1&&t.bottom<=h.bottom+1,noOverlap:t.bottom<=m.top+1}});
 assert.ok(statusBox.inHeader&&statusBox.inside&&statusBox.noOverlap);

 await page.locator('[data-act="guZoom:1"]').click();
 assert.ok(await page.evaluate(()=>guZoom>1));
 await page.locator('[data-act="guReset"]').click();
 assert.equal(await page.evaluate(()=>guZoom),1);
 await page.locator('#gu-category').selectOption('commerce');
 await page.locator('[data-act="guView"]').click();
 assert.equal(await page.locator('.gu-map,.gu-raster').count(),0,'list mode must not construct a map');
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
 assert.equal(afterActivity.coins,beforeActivity.coins-30);
 assert.equal(afterActivity.stats,JSON.stringify(beforeActivity.stats));
 // Rewinding the clock after a real tick must still be rejected by the save validator.
 assert.equal(await page.evaluate(()=>{const rewind={...s,day:1,period:0};try{parseSave(JSON.stringify(rewind));return false}catch{return true}}),true);
 assert.equal(await page.evaluate(()=>parseSave(JSON.stringify(s)).narrative.messaging.lastTick),await page.evaluate(()=>N.W.worldSlot(s.day,s.period)));
 assert.equal(await page.locator('#destination-partner').count(),0,'no contacts yet');
 assert.equal(await page.locator('[data-act="destinationDate:beach"]').count(),0,'unknown actor cannot be invited');
 const beforeInvalidInvite=await page.evaluate(()=>JSON.stringify(s));
 await page.evaluate(()=>{destinationPartner='lily';act('destinationDate:beach')});
 assert.equal(await page.evaluate(()=>JSON.stringify(s)),beforeInvalidInvite);
 assert.equal(await page.evaluate(()=>route),'destination');
 await page.evaluate(()=>{go('guide');guList=false;render()});
 for(let i=0;i<4;i++){await page.evaluate(i=>{while(s.period!==i)tick(N.workBlock(s)?'sleep':'work');render()},i);await page.waitForFunction(()=>document.querySelector('.gu-map')?.classList.contains('gu-has-map'));const dim=await page.locator('.gu-raster').evaluate(e=>[e.naturalWidth,e.naturalHeight]);assert.deepEqual(dim,[1086,1448]);assert.equal(await page.locator('.gu-plane > *').count(),1);assert.equal(await page.locator('.gu-raster').getAttribute('src'),await page.evaluate(()=>GU.map.sources[s.period]));}
 await context.setOffline(true);
 await page.evaluate(()=>{while(s.period!==0)tick(N.workBlock(s)?'sleep':'work');render()});
 await page.waitForFunction(()=>document.querySelector('.gu-map')?.classList.contains('gu-has-map'));
 await context.setOffline(false);
 // Simulate an unavailable raster, without modifying saved progression or anchors.
 const beforeMapError=await page.evaluate(()=>JSON.stringify(s));
 await page.evaluate(()=>document.querySelector('.gu-raster').dispatchEvent(new Event('error')));
 assert.equal(await page.locator('.gu-map,.gu-raster').count(),0);
 assert.equal(await page.locator('.gu-list:visible').count(),1);
 assert.equal(await page.evaluate(()=>JSON.stringify(s)),beforeMapError);
 await page.locator('[data-act="guView"]').click();
 await page.waitForFunction(()=>document.querySelector('.gu-map')?.classList.contains('gu-has-map'));
 assert.equal(await page.locator('.gu-plane > *').count(),1);

 // Commerce: cancel, purchase, one-time ownership, night closure and inventory normalization in v2.
 await page.evaluate(()=>{while(s.period!==0)tick(N.workBlock(s)?'sleep':'work');go('guide');act('guVisit:fashion');act('shopEnter:fashion')});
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
 const shopBalance=await page.evaluate(()=>s.coins);
 await page.evaluate(()=>{s.coins=0;render();act('shopBuy:urban')});
 assert.equal(await page.locator('#modal:not(.hidden)').count(),0);
 assert.equal(await page.evaluate(()=>owned('urban')),0);
 await page.evaluate(value=>{s.coins=value;while(s.period!==3)tick(N.workBlock(s)?'sleep':'work');render();act('shopBuy:urban')},shopBalance);
 assert.equal(await page.locator('#modal:not(.hidden)').count(),0);
 assert.equal(await page.evaluate(()=>owned('urban')),0);
 await page.evaluate(()=>{while(s.period!==0)tick(N.workBlock(s)?'sleep':'work');go('guide');act('guVisit:gifts');act('shopEnter:gifts');act('shopBuy:flowers');act('shopBuyConfirm:flowers');go('companion',true)});
 await page.evaluate(()=>{s={...s,narrative:{...s.narrative,met:['lily']}};s.focus='lily';save()});
 const giftBefore=await page.evaluate(()=>s.coins);
 const giftSnapshot=await page.evaluate(()=>JSON.stringify(s));
 await page.evaluate(()=>{act('giftConfirm:lily');act('giftConfirm');act('giftStockConfirm:flowers:lily');act('giftPick:flowers')});
 assert.equal(await page.evaluate(()=>JSON.stringify(s)),giftSnapshot,'gift without confirmation is rejected');
 await page.evaluate(()=>{act('gift');act('giftPick:flowers')});
 await page.locator('#modal [data-act="closeModal"]').click();
 assert.equal(await page.evaluate(()=>JSON.stringify(s)),giftSnapshot,'cancelled gift changes nothing');
 await page.evaluate(()=>{act('gift');act('giftPick:flowers');act('giftStockConfirm:flowers:'+s.focus)});
 assert.equal(await page.evaluate(()=>owned('flowers')),0);
 assert.equal(await page.evaluate(()=>s.coins),giftBefore);
 assert.equal(await page.evaluate(()=>s.flags[s.focus+':gift']),'Bouquet de fleurs');
 assert.equal(await page.evaluate(()=>N.giftJournal(s.narrative).at(-1).id),'flowers');
 assert.equal(await page.evaluate(()=>N.giftJournal(s.narrative).at(-1).actor),'lily');
 assert.equal(await page.evaluate(()=>s.narrative.emotionalMemory.events.filter(e=>e.key==='gift-flowers').length),2);
 const afterGift=await page.evaluate(()=>JSON.stringify(s));
 await page.evaluate(()=>{act('gift');act('giftConfirm:lily')});
 assert.equal(await page.evaluate(()=>JSON.stringify(s)),afterGift,'daily limit includes both gift methods');
 assert.equal(await page.evaluate(()=>{const old=JSON.parse(JSON.stringify(s));delete old.inventory;old.room='Lavande';return parseSave(JSON.stringify(old)).inventory['room-lavender']}),1);

 // Personalization: permanent equipment, stock, v2 import and approved wallpaper.
 await page.evaluate(()=>{go('inventory');inventoryFilter='fashion';render()});
 assert.equal(await page.locator('nav [aria-current="page"]').getAttribute('data-act'),'nav:me');
 const equipBefore=await page.evaluate(()=>({coins:s.coins,period:s.period,day:s.day}));
 await page.evaluate(()=>act('equipItem:linen'));
 assert.equal(await page.evaluate(()=>s.outfit),'Lin du littoral');
 await page.evaluate(()=>act('equipItem:urban')); // not owned
 assert.equal(await page.evaluate(()=>s.outfit),'Lin du littoral');
 await page.evaluate(()=>{act('go:wardrobe');act('outfit:Quotidien')});
 assert.equal(await page.evaluate(()=>s.outfit),'Quotidien');
 assert.deepEqual(await page.evaluate(()=>({coins:s.coins,period:s.period,day:s.day})),equipBefore);
 await page.evaluate(()=>{while(s.period!==0)tick(N.workBlock(s)?'sleep':'work');go('guide');act('guVisit:decor');act('shopEnter:decor');act('shopBuy:room-coast');act('shopBuyConfirm:room-coast');act('inventoryOpen:decor');act('equipItem:room-coast')});
 assert.equal(await page.evaluate(()=>s.room),'Maison du littoral');
 await page.evaluate(()=>{go('guide');act('guVisit:digital');act('shopEnter:digital');act('shopBuy:wall-morning');act('shopBuyConfirm:wall-morning');act('go:wallpapers');act('equipItem:wall-morning');go('phone',true)});
 assert.equal(await page.locator('.phone-launcher').getAttribute('data-media-asset'),'assets/gps/maps/lunea-morning.webp');
 assert.equal(await page.locator('.phone-launcher.has-custom-wallpaper').count(),1);
 const persistedCustomization=await page.evaluate(()=>({room:s.room,outfit:s.outfit,wallpaper:s.wallpaper,inventory:s.inventory}));
 assert.ok(await page.evaluate(()=>{parseSave(JSON.stringify(s));return true}),'PWA state must be valid before reload');
 await page.reload();
 await page.locator('[data-act="continue"]').click();
 assert.deepEqual(await page.evaluate(()=>({room:s.room,outfit:s.outfit,wallpaper:s.wallpaper,inventory:s.inventory})),persistedCustomization);
 await page.evaluate(()=>{go('wallpapers');act('wallpaperDefault')});
 assert.equal(await page.evaluate(()=>s.wallpaper),'default');
 assert.equal(await page.evaluate(()=>owned('wall-morning')),1);
 assert.equal(await page.evaluate(()=>{const x={...s,outfit:'Velours des Lanternes',room:'Atelier bohème',wallpaper:'wall-day'};const n=parseSave(JSON.stringify(x));return n.outfit==='Quotidien'&&n.room==='Cuivre'&&n.wallpaper==='default'}),true);

 // Legacy instant moments must not bypass narrative state.
 await page.evaluate(()=>{go('companion');act('moment:Discuter tranquillement')});
 assert.equal(await page.evaluate(()=>s.narrative.active),null);
 assert.equal(await page.locator('[data-act="go:moments"]').count(),0);
 assert.equal(await page.locator('[data-act="go:dates"]').count(),1);
 await context.close();
 console.log('Manifest, four PNG dimensions, offline shell and fullscreen fallback verified');
}finally{await browser.close()}
