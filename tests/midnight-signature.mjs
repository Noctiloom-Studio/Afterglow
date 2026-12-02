// Run from the repository root: npm install --no-save playwright && npx playwright install chromium && node tests/midnight-signature.mjs
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root = resolve('.');
const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.png':'image/png', '.webp':'image/webp', '.svg':'image/svg+xml', '.js':'text/javascript' };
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
  page.on('request',r=>{if(/\/assets\/(characters|scenes)\//.test(new URL(r.url()).pathname))errors.push('Artwork requested during wireframe: '+r.url())});
  page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('/favicon.ico')) errors.push(r.status()+' '+r.url())});
  async function check(route,actions){
   await page.waitForFunction(r=>document.querySelector('main')?.classList.contains('screen-'+r),route);
   await page.evaluate(async()=>{await Promise.all([...document.images].map(img=>img.decode().catch(()=>{})));await document.fonts.ready});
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
   const frame=await page.locator('#portrait-shell').evaluate(e=>{const r=e.getBoundingClientRect(),a=document.querySelector('#app').getBoundingClientRect();return {width:r.width,height:r.height,left:r.left,right:r.right,top:r.top,bottom:r.bottom,appWidth:a.width,appHeight:a.height}});
   const expectedWidth=width>=700&&height>=501?Math.min(550,height*.65):width>=700?Math.min(width,760):width;
   const expectedHeight=width>=700&&height>=501?height-24:height;
   assert.ok(Math.abs(frame.width-expectedWidth)<=2,'frame width '+label+' '+JSON.stringify(frame));
   assert.ok(Math.abs(frame.height-expectedHeight)<=2,'frame height '+label);
   assert.ok(Math.abs(frame.left-(width-frame.width)/2)<=2,'frame centered '+label);
   assert.ok(Math.abs(frame.top-(height-frame.height)/2)<=2,'frame vertical center '+label);
   assert.ok(Math.abs(frame.appWidth-frame.width)<=3&&Math.abs(frame.appHeight-frame.height)<=3,'app fills frame '+label);

   await check('title',['continue','new','import','go:settings']);
   await page.locator('[data-act="new"]').click();
   await check('create',['gender:m','gender:f','go:custom']);
   await page.locator('[data-act="gender:f"]:visible').click();
   await page.locator('[data-act="go:custom"]:visible').click();
   await check('custom',['tone:0','tone:4','start']);
   assert.equal(await page.locator('#name').count(),1);
   assert.equal(await page.locator('#hair').count(),1);
   assert.equal(await page.locator('#eye').count(),1);
   assert.equal(await page.locator('#pref').count(),1);
   // Load a valid started state without relying on unrelated onboarding layout.
   await page.evaluate(()=>{
    const keys=['esteban','raven','noah','lily'];
    localStorage.setItem('afterglow-ux-v1',JSON.stringify({version:1,started:true,name:'Camille',focus:'esteban',day:1,period:0,coins:1200,stats:Object.fromEntries(keys.map(k=>[k,[12,8,6,8,0]]))}));
   });
   await page.reload();await page.locator('[data-act="continue"]').click();
   await check('companion',['dialog','go:dates','gift','nav:memories','go:profile','go:moments','tick']);
   await page.locator('nav [data-act="nav:encounters"]').click();
   await check('encounters',['choose:esteban','choose:raven','choose:noah','choose:lily']);
   // Select the first visible encounter and confirm the companion transition.
   await page.locator('[data-act="choose:esteban"]:visible').click();
   await page.waitForFunction(()=>document.querySelector('main')?.classList.contains('screen-companion'));
   await page.evaluate(()=>act('profile:raven'));
   await check('profile',['profileTab:relation','profileTab:about','profileTab:memories','dialog']);
   assert.equal(await page.locator('.profile-official').getAttribute('data-media-asset'),'assets/characters/raven.webp');
   assert.match(await page.locator('.profile-official').getAttribute('src'),/^data:image\/svg\+xml,/);
   assert.equal(await page.locator('.profile-body .stat, .mobile-page .stat').count(),5);
   await page.evaluate(()=>act('profile:esteban'));
   assert.equal(await page.locator('.profile-official').getAttribute('data-media-asset'),'assets/characters/esteban.webp');
   assert.match(await page.locator('.profile-official').getAttribute('src'),/^data:image\/svg\+xml,/);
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
