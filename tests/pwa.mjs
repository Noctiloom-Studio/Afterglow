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
 // Verify alpha bounds of all 27 normalized glyphs and their real UI placement.
 const glyphs=await page.evaluate(async()=>{
  const bitmap=await createImageBitmap(await(await fetch('assets/ui/copper-midnight/runtime/glyph-atlas.png')).blob());
  const c=document.createElement('canvas');c.width=bitmap.width;c.height=bitmap.height;const ctx=c.getContext('2d');ctx.drawImage(bitmap,0,0);bitmap.close();const issues=[];
  for(let i=0;i<27;i++){const pixels=ctx.getImageData(i%7*136,Math.floor(i/7)*136,136,136).data;let x0=136,y0=136,x1=-1,y1=-1;
   for(let y=0;y<136;y++)for(let x=0;x<136;x++)if(pixels[(y*136+x)*4+3]>20){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}
   if(x1<0||Math.abs((x0+x1)/2-67.5)>2||Math.abs((y0+y1)/2-69.5)>2||Math.max(x1-x0+1,y1-y0+1)>54)issues.push({i,x0,y0,x1,y1});
  }return issues;
 });assert.deepEqual(glyphs,[]);
 await page.evaluate(()=>{s.started=true;go('companion')});
 const iconsOnScreen=async()=>page.evaluate(()=>Array.from(document.querySelectorAll('nav:not(.hidden) button svg, .orb svg, .phone-launcher .appicon svg')).filter(el=>el.getClientRects().length&&el.getBoundingClientRect().width>0).map(el=>{const style=getComputedStyle(el),b=el.getBoundingClientRect(),p=el.parentElement.getBoundingClientRect();return {name:el.dataset.cmIcon,active:el.parentElement.matches('.active,.primary,[aria-pressed=true]'),image:style.backgroundImage,offset:Math.abs((b.left+b.right-p.left-p.right)/2),position:style.getPropertyValue('--cm-glyph-pos').trim()}}));
 const hub=await iconsOnScreen();assert.equal(hub.filter(x=>x.name==='gift').length,1);assert.ok(hub.length>=11);
 for(const x of hub){assert.ok(x.image.includes('glyph-atlas.png')&&x.image.includes(x.active?'medallion-active.png':'medallion-normal.png'),JSON.stringify(x));assert.ok(x.position&&x.offset<=2,JSON.stringify(x));}
 await page.evaluate(()=>go('phone'));const phone=await iconsOnScreen();assert.ok(phone.length>=11);for(const x of phone){assert.ok(x.position&&x.image.includes('glyph-atlas.png')&&x.offset<=2,JSON.stringify(x));}
 await context.close();
 console.log('Manifest, four PNG dimensions, offline shell and fullscreen fallback verified');
}finally{await browser.close()}
