// Run from the repository root: npm install --no-save playwright && npx playwright install chromium && node tests/midnight-signature.mjs
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root = resolve('.');
const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.png':'image/png', '.webp':'image/webp', '.svg':'image/svg+xml', '.js':'text/javascript', '.mjs':'text/javascript' };
const server = createServer(async (req,res)=>{
 try {
  const name=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
  const path=name===root?resolve(root,'index.html'):name;
  if(!path.startsWith(root+sep)) {res.writeHead(403).end();return}
  const data=await readFile(path);res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream'}).end(data);
 } catch {res.writeHead(404).end()}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true});
const sizes=[[320,568],[360,640],[390,844],[430,932],[844,390],[768,1024],[1024,768],[1366,768],[1920,1080]];
const issues=[];
const captureDir=resolve('qa-captures');await mkdir(captureDir,{recursive:true});
try {
 for(const [width,height] of sizes){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
  const label=width+'x'+height, errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  // Hors scènes, les masters restent coupés ; les dérivés pixel HD de RV-01 (assets/pixel-hd) ne servent qu'aux scènes de dialogue.
  page.on('request',r=>{if(/\/assets\/(characters|scenes)\//.test(new URL(r.url()).pathname)&&!new URL(r.url()).pathname.endsWith('/assets/scenes/title-lunea.webp'))errors.push('Artwork requested during wireframe: '+r.url())});
  page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('/favicon.ico')) errors.push(r.status()+' '+r.url())});
  async function check(route,actions){
   await page.waitForFunction(r=>document.querySelector('main')?.classList.contains('screen-'+r),route);
   await page.evaluate(async()=>{await window.pxSettled?.();await Promise.all([...document.images].map(img=>img.decode().catch(()=>{})));await document.fonts.ready});
   const seen=new Set();
   let index=0;
   while(true){
    const data=await page.evaluate(()=>{
     const main=document.querySelector('main'), app=document.querySelector('#app');
     const area=main.querySelector('.mobile-page:not([hidden])')||main;
     const a=area.getBoundingClientRect();
     const visible=[...area.querySelectorAll('button[data-act]')].filter(el=>el.getClientRects().length);
     return {
      actions:visible.map(el=>el.dataset.act),
      overflow:[app,main,area].filter(el=>el.scrollWidth>el.clientWidth+2||el.scrollHeight>el.clientHeight+2||el.dataset.overflow).map(el=>el.className||el.id),
      clipped:visible.filter(el=>{const b=el.getBoundingClientRect();return b.top<a.top-2||b.bottom>a.bottom+2||b.left<a.left-2||b.right>a.right+2}).map(el=>el.dataset.act),
      broken:[...area.querySelectorAll('img')].filter(el=>!el.complete||!el.naturalWidth).map(el=>el.getAttribute('src'))
     }
    });
    data.actions.forEach(x=>seen.add(x));
    if(label==='390x844')await page.screenshot({path:resolve(captureDir,route+'-'+index+'.png')});
    const navActions=await page.locator('nav:not(.hidden) button[data-act]').evaluateAll(els=>els.filter(e=>e.getClientRects().length).map(e=>e.dataset.act));
    navActions.forEach(x=>seen.add(x));
    if(data.overflow.length||data.clipped.length||data.broken.length)issues.push({label,route,index,...data});
    const next=page.locator('.mobile-pager:not([hidden]) [data-act="page:1"]');
    if(!(await next.count())||!(await next.isEnabled()))break;
    await next.click();if(++index>30)throw Error('Pagination loop');
   }
   for(const action of actions)if(!seen.has(action))issues.push({label,route,missing:action});
   const prev=page.locator('.mobile-pager:not([hidden]) [data-act="page:-1"]');
   while(await prev.count()&&await prev.isEnabled())await prev.click();
  }
  try{
   await page.goto(url);
   const frame=await page.locator('#app').evaluate(e=>{const r=e.getBoundingClientRect();return {width:r.width,height:r.height,left:r.left,top:r.top,hasWrapper:!!document.querySelector('#portrait-shell'),mobile:mobileMQ.matches}});
   // Format téléphone unique : au-delà de 500 px de large, cadre 390 × 844 en proportions, 320 à 430 px de large.
   const frameH=Math.min(height-24,932),expectedWidth=width>500?Math.min(430,Math.max(320,frameH*.4621)):width;
   const expectedHeight=width>500?frameH:height;
   assert.ok(Math.abs(frame.width-expectedWidth)<=2,'app width '+label+' '+JSON.stringify(frame));
   assert.ok(Math.abs(frame.height-expectedHeight)<=2,'app height '+label);
   assert.ok(Math.abs(frame.left-(width-frame.width)/2)<=2,'app centered '+label);
   assert.ok(Math.abs(frame.top-(height-frame.height)/2)<=2,'app vertical center '+label);
   assert.equal(frame.hasWrapper,false);assert.equal(frame.mobile,true);

   await check('title',['new','slots:load','go:settings']);
   const artwork=await page.locator('.mm-title').evaluate(async el=>{
     const img=el.querySelector('.mm-key');await window.pxSettled?.();await img.decode().catch(()=>{});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));await img.decode().catch(()=>{});
     const a=img.getBoundingClientRect(),frame=el.getBoundingClientRect(),menu=el.querySelector('.mm-menu').getBoundingClientRect(),heading=el.querySelector('.mm-brand').getBoundingClientRect();
     return {src:img.getAttribute('src'),w:img.naturalWidth,h:img.naturalHeight,fit:getComputedStyle(img).objectFit,fills:[a.left-frame.left,a.top-frame.top,a.right-frame.right,a.bottom-frame.bottom].every(x=>Math.abs(x)<=1),menuHeight:menu.height,frameHeight:frame.height,menuBottom:menu.bottom,frameBottom:frame.bottom,headingTop:heading.top,frameTop:frame.top,fullscreen:!!el.querySelector('[data-act="fullscreen"]')};
   });
   assert.equal(artwork.src,'assets/pixel-hd/scenes/title-lunea.webp');
   assert.deepEqual([artwork.w,artwork.h],[507,900]);
   assert.equal(artwork.fit,'cover');
   assert.ok(artwork.fills,'artwork fills title frame '+label);
   assert.ok(artwork.menuHeight<=artwork.frameHeight*.25,'compact bottom menu '+label);
   assert.ok(artwork.menuBottom<=artwork.frameBottom&&artwork.frameBottom-artwork.menuBottom<=36&&Math.abs(artwork.headingTop-artwork.frameTop)<=1,'controls anchored to edges '+label);
   assert.equal(artwork.fullscreen,false,'no fullscreen button on title');

   assert.equal(await page.locator('[data-act="continue"]').count(),0,'no duplicate new game action on empty save');
   await page.locator('[data-act="new"]').click();
   await check('create',['gender:m','gender:f','createTab:identity','createTab:look','createTab:meet','tone:0','tone:4','start']);
   const checkOnboardingHeader=async()=>{
    assert.equal(await page.locator('#header').getByText('Afterglow',{exact:true}).count(),0,'no game title in header '+label);
    assert.equal(await page.locator('#header .meta').textContent(),'Nouvelle histoire');
    const aligned=await page.locator('#header').evaluate(header=>{
     const h=header.getBoundingClientRect(),m=header.querySelector('.meta').getBoundingClientRect();
     return Math.abs((h.left+h.right-m.left-m.right)/2)<=2&&m.top>=h.top&&m.bottom<=h.bottom;
    });
    assert.ok(aligned,'onboarding label centered '+label);
    assert.equal(await page.locator('#header button').count(),0,'no navigation control in the top bar '+label);
    assert.equal(await page.locator('main [data-act="back"]').count(),1,'back remains in the screen '+label);
   };
   await checkOnboardingHeader();
   await page.evaluate(()=>act('gender:f'));
   assert.equal(await page.locator('[data-act^="hair:"]').count(),4);
   assert.equal(await page.locator('[data-act^="eye:"]').count(),4);
   await page.evaluate(()=>act('createTab:identity'));
   await check('create',['createTab:meet','start']);
   await checkOnboardingHeader();
   assert.equal(await page.locator('#name').count(),1);
   await page.evaluate(()=>act('createTab:meet'));
   await check('create',['pref:Tous','pref:Hommes','pref:Femmes','start']);
   assert.equal(await page.locator('[data-act^="pref:"]').count(),3);
   // Load a valid started state without relying on unrelated onboarding layout.
   await page.evaluate(()=>{
    const fresh=defaults();localStorage.setItem(SAVE_KEY,JSON.stringify({...fresh,started:true}));
   });
   await page.reload();await page.locator('[data-act="continue"]').click();
   await check('companion',['dialog','go:dates','gift','nav:memories','go:profile','sleep']);
   // Civil date must be fully visible on one line, including on narrow game frames.
   assert.equal(await page.locator('#header').getByText('Afterglow',{exact:true}).count(),0,'no game title during play '+label);
   assert.equal(await page.locator('#header button').count(),0,'no navigation in the gameplay status bar '+label);
   const headerChecks=await page.evaluate(()=>{
    const saved={day:s.day,period:s.period,coins:s.coins},results=[];
    try{
     const days=[1,N.C.civilDay(12,9,29),N.C.civilDay(100,11,30)];
     for(const day of days)for(const period of [0,1,3]){
      s.day=day;s.period=period;s.coins=1200;render();
      const date=document.querySelector('.civil-date'),meta=date.parentElement,header=$('header'),notice=$('toast'),range=document.createRange();range.selectNodeContents(date);
      const b=header.getBoundingClientRect(),m=meta.getBoundingClientRect(),d=date.getBoundingClientRect(),rects=[...range.getClientRects()];
      const children=[...meta.children].map(e=>e.getBoundingClientRect());
      const periodEl=meta.querySelector('.period'),allVisible=children.length===3&&children.every(r=>r.width>0&&r.height>0)&&periodEl.textContent===periods[period];
      const inside=r=>r.left>=b.left-1&&r.right<=b.right+1&&r.top>=b.top-1&&r.bottom<=b.bottom+1;
      const overlaps=(x,y)=>x.left<y.right-1&&x.right>y.left+1&&x.top<y.bottom-1&&x.bottom>y.top+1;
      const single=rects.length===1&&rects[0].left>=d.left-1&&rects[0].right<=d.right+1&&rects[0].top>=d.top-1&&rects[0].bottom<=d.bottom+1;
      if(!single||!allVisible||!inside(m)||!children.every(inside)||children.some((x,i)=>children.slice(i+1).some(y=>overlaps(x,y)))||Math.abs((b.left+b.right-m.left-m.right)/2)>2||overlaps(notice.getBoundingClientRect(),m)||date.scrollWidth>date.clientWidth+1)results.push({date:date.textContent,period,single,allVisible,insideMeta:inside(m),childrenInside:children.every(inside),centerDelta:(b.left+b.right-m.left-m.right)/2,overlapNotice:overlaps(notice.getBoundingClientRect(),m),header:b.width,meta:m.width});
     }
    }finally{Object.assign(s,saved);render()}
    return results;
   });
   assert.deepEqual(headerChecks,[],'civil date wraps, overflows or overlaps at '+label);

   await page.locator('nav [data-act="nav:encounters"]').click();
   await check('encounters',['choose:esteban','choose:raven','choose:noah','choose:lily']);
   // Select the first visible encounter and confirm the companion transition.
   await page.locator('[data-act="choose:esteban"]:visible').click();
   await page.waitForFunction(()=>document.querySelector('main')?.classList.contains('screen-companion'));
   await page.evaluate(()=>act('profile:raven'));
   await check('profile',['profileTab:relation','profileTab:about','profileTab:memories','dialog']);
   // RV-02 : le portrait du Profil est le buste pixel HD (dérivé du master), jamais le master lui-même.
   assert.equal(await page.locator('.profile-official').getAttribute('data-media-asset'),'assets/pixel-hd/characters/raven-bust.webp');
   assert.match(await page.locator('.profile-official').getAttribute('src'),/assets\/pixel-hd\/characters\/raven-bust\.webp$/);
   assert.equal(await page.locator('.profile-body .stat, .mobile-page .stat').count(),5);
   await page.evaluate(()=>act('profile:esteban'));
   assert.equal(await page.locator('.profile-official').getAttribute('data-media-asset'),'assets/pixel-hd/characters/esteban-bust.webp');
   assert.match(await page.locator('.profile-official').getAttribute('src'),/assets\/pixel-hd\/characters\/esteban-bust\.webp$/);
   await page.evaluate(()=>act('profileTab:about'));
   await check('profile',['go:dates']);
   // Regressions reported on real Android: every tab must use the full card width.
   for(const key of ['esteban','raven','noah','lily']){
    await page.evaluate(k=>act('profile:'+k),key);
    for(const tab of ['relation','about','memories']){
     await page.evaluate(t=>{act('profileTab:'+t);$('main').mobileTurn?.(-999)},tab);
     await page.evaluate(()=>document.fonts.ready);
     const geometry=await page.locator('.profile-portrait').evaluate(card=>{
      const image=card.querySelector('.profile-official'),caption=card.querySelector('.portrait-caption');
      const b=card.getBoundingClientRect(),r=image.getBoundingClientRect(),c=caption.getBoundingClientRect();
      return {card:b.width,image:r.width,caption:c.width,inner:card.clientWidth,offset:Math.abs((b.left+b.right-r.left-r.right)/2),captionOffset:Math.abs((b.left+b.right-c.left-c.right)/2),inside:r.top>=b.top-1&&r.bottom<=c.top+1&&c.bottom<=b.bottom+1,visible:r.height>0,height:r.height,fit:getComputedStyle(image).objectFit};
     });
     if(Math.abs(geometry.inner-geometry.image)>2||Math.abs(geometry.inner-geometry.caption)>2||geometry.offset>2||geometry.captionOffset>2||!geometry.inside||!geometry.visible||geometry.fit!=='contain')issues.push({label,route:'profile',key,tab,geometry});
     if(label==='390x844'&&key==='raven')await page.screenshot({path:resolve(captureDir,'profile-raven-'+tab+'.png')});
    }
   }
   if(errors.length)issues.push({label,errors});
   console.log(label,'checked');
  }catch(e){issues.push({label,error:String(e),errors})}
  finally{await page.close()}
 }
 console.log(JSON.stringify(issues,null,2));
 assert.equal(issues.length,0,'Midnight viewport checks failed');
}finally{await browser.close();await new Promise(r=>server.close(r))}
