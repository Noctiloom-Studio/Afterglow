// Audit all 26 screens at the nine charter sizes, plus real save file round-trip.
import {chromium} from 'playwright';
import {seedNarrative} from './narrative-browser-fixture.mjs';
import assert from 'node:assert/strict';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const url=process.argv[2]||'http://127.0.0.1:8080';
const sizes=[[320,568],[360,640],[390,844],[430,932],[844,390],[768,1024],[1024,768],[1366,768],[1920,1080]];
const routes=['title','create','custom','companion','encounters','profile','dialog','dates','scene','phone','guide','destination','shop','messages','agenda','contacts','notes','memories','memory','photo','me','inventory','apartment','wardrobe','wallpapers','settings'];
const browser=await chromium.launch();
const failures=[],screens=[],parity=new Map(),collectionParity=new Map();let saveRoundTrip='not-run';
await mkdir('qa-audit',{recursive:true});
try{
 for(const [width,height] of sizes){
  const label=width+'x'+height,page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,acceptDownloads:true});
  page.on('pageerror',e=>failures.push({label,error:e.message}));
  page.on('request',r=>{if(/\/assets\/(characters|scenes)\//.test(new URL(r.url()).pathname)&&!new URL(r.url()).pathname.endsWith('/assets/scenes/title-lunea.webp'))failures.push({label,artwork:r.url()})});
  page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('/favicon.ico'))failures.push({label,http:r.status(),url:r.url()})});
  try{
   await page.goto(url);
   await seedNarrative(page);
   const expected=await page.evaluate(()=>JSON.stringify(s));
   if(label==='390x844'){
    await page.evaluate(()=>{act('go:settings');act('settingsTab:game')});
    const button=page.locator('[data-act="export"]');
    for(let i=0;i<15&&!(await button.isVisible());i++)await page.evaluate(()=>$('main').mobileTurn?.(1));
    const [download]=await Promise.all([page.waitForEvent('download'),button.click()]);
    const path=await download.path(),raw=await readFile(path,'utf8');
    assert.deepEqual(JSON.parse(raw),JSON.parse(expected));
    await page.evaluate(()=>{act('go:title');act('slots:load')});
    const [chooser]=await Promise.all([page.waitForEvent('filechooser'),page.locator('[data-act="import"]:visible').first().click()]);
    const imported={...JSON.parse(raw),name:'Recette import'};
    await chooser.setFiles({name:'afterglow-save.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(imported))});
    await page.locator('#modal [data-act="importConfirm"]').waitFor();
    assert.equal(await page.evaluate(()=>JSON.stringify(s)),expected);
    await page.locator('#modal [data-act="importConfirm"]').click();
    assert.equal(await page.evaluate(()=>s.name),'Recette import');
    await page.reload();await page.locator('[data-act="continue"]').click();
    assert.equal(await page.evaluate(()=>s.name),'Recette import');
    await page.evaluate(raw=>{previewImport(raw);act('importConfirm')},raw);
    saveRoundTrip='passed';
   }
   // Exercise all internal pages with every catalogue item owned in an isolated
   // layout fixture. Restore the exact game state before the normal audit.
   const collectionAudit=await page.evaluate(()=>{
    const saved=s,old={route,inventoryFilter,inventoryPage,shopPage,activeShop,wallpaperPage,guList,guFilter,guPage,guSelected,guDetails,mobileIndex,mobileRoute};
    const results={},issues=[];
    try{
     s={...s,inventory:Object.fromEntries(SHOP_CATALOG.items.map(x=>[x.id,1]))};
     function scan(name,setup,advance,expected,prefix){
      setup();let found=new Set();
      for(let j=0;j<100;j++){
       render();
       const main=$('main'),pages=main.querySelectorAll('.mobile-page').length||1;
       main.mobileTurn?.(-999);
       for(let p=0;p<pages;p++){
        if(p)main.mobileTurn?.(1);
        for(const e of main.querySelectorAll('[data-act]')){
         if(!e.getClientRects().length||e.closest('[hidden],.hidden')||!e.dataset.act.startsWith(prefix))continue;
         const b=e.getBoundingClientRect(),a=main.getBoundingClientRect();
         if(b.left<a.left-2||b.right>a.right+2||b.top<a.top-2||b.bottom>a.bottom+2)issues.push(name+' clipped '+e.dataset.act);
         found.add(e.dataset.act);
        }
        const area=main.querySelector('.mobile-page:not([hidden])')||main;
        if(area.dataset.overflow||area.scrollHeight>area.clientHeight+2||area.scrollWidth>area.clientWidth+2)issues.push(name+' overflow');
       }
       if(!advance())break;
      }
      results[name]=[...found].sort();
      if(expected.some(x=>!found.has(x)))issues.push(name+' missing '+expected.filter(x=>!found.has(x)).join(', '));
     }
     for(const shop of Object.keys(SHOP_CATALOG.shops)){
      const items=SHOP_CATALOG.items.filter(x=>x.shop===shop);
      scan('shop:'+shop,()=>{route='shop';activeShop=shop;shopPage=0},()=>{if((shopPage+1)*shopPageSize()>=items.length)return false;shopPage++;return true},items.map(x=>'shopBuy:'+x.id),'shopBuy:');
     }
     for(const filter of Object.keys(INV_LABELS)){
      route='inventory';inventoryFilter=filter;
      const rows=inventoryRows(),actions=rows.map(x=>x.consumable?'inventoryGift:'+x.id:x.starter?'outfit:'+x.outfit:'equipItem:'+x.id);
      // Inventory has three item-action prefixes, so gather each via a common pass.
      scan('inventory:'+filter,()=>{route='inventory';inventoryPage=0},()=>{if((inventoryPage+1)*personalPageSize()>=rows.length)return false;inventoryPage++;return true},actions,'');
      results['inventory:'+filter]=results['inventory:'+filter].filter(x=>actions.includes(x));
     }
     const walls=SHOP_CATALOG.items.filter(x=>x.shop==='digital');
     scan('wallpapers',()=>{route='wallpapers';wallpaperPage=0},()=>{if((wallpaperPage+1)*personalPageSize()>=walls.length+1)return false;wallpaperPage++;return true},walls.map(x=>'equipItem:'+x.id),'equipItem:');
     for(const filter of Object.keys(GU_CAT)){
      guFilter=filter;const places=guItems();
      scan('guide:'+filter,()=>{route='guide';guList=true;guPage=0;guSelected=places[0]?.id||'';guDetails=false},()=>{if((guPage+1)*guPageSize()>=places.length)return false;guPage++;return true},places.map(x=>'guSelect:'+x.id),'guSelect:');
     }
    }finally{
     s=saved;({route,inventoryFilter,inventoryPage,shopPage,activeShop,wallpaperPage,guList,guFilter,guPage,guSelected,guDetails,mobileIndex,mobileRoute}=old);render();
    }
    return {results,issues:[...new Set(issues)]};
   });
   collectionParity.set(label,collectionAudit.results);
   if(collectionAudit.issues.length)failures.push({label,collectionIssues:collectionAudit.issues});
   for(const scenario of [...routes.map(route=>({route,variant:''})),{route:'profile',variant:'about'},{route:'profile',variant:'memories'},{route:'memory',variant:'photo'}]){
    const {route,variant}=scenario;
    await page.evaluate(({route:r,variant:v})=>{clearTimeout(toastTimer);$('toast').classList.add('hidden');trail=[];route=r;mobileRoute='';mobileIndex=0;if(r==='profile')profileTab=v||'relation';if(r==='memory'){memoryIndex=v==='photo'?s.memories.findIndex(m=>photoData(m)):s.memories.findIndex(m=>!photoData(m));if(memoryIndex<0)throw Error('Missing audit memory '+v)}render()},scenario);
    await page.evaluate(async()=>{await window.pxSettled?.();await Promise.all([...document.images].map(e=>e.decode().catch(()=>{})));await document.fonts.ready});
    await page.evaluate(()=>$('main').mobileTurn?.(-999));
    const pages=await page.locator('.mobile-page').count()||1;
    for(let index=0;index<pages;index++){
     if(index)await page.evaluate(()=>$('main').mobileTurn?.(1));
     const data=await page.evaluate(()=>{
      const main=$('main'),app=$('app'),area=main.querySelector('.mobile-page:not([hidden])')||main;
      const visible=e=>e.getClientRects().length>0&&!e.closest('[hidden],.hidden');
      const issues=[];
      for(const e of [document.documentElement,app,main,area])if(e.scrollWidth>e.clientWidth+2||e.scrollHeight>e.clientHeight+2||e.dataset.overflow==='true')issues.push('overflow: '+(e.id||e.className||e.tagName));
      for(const e of document.querySelectorAll('button[data-act],input,select')){
       if(!visible(e))continue;const r=e.getBoundingClientRect();
       if(r.top< -2||r.left< -2||r.bottom>innerHeight+2||r.right>innerWidth+2)issues.push('outside: '+(e.dataset.act||e.id));
       for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){
        if(!visible(p))continue;const st=getComputedStyle(p),b=p.getBoundingClientRect();
        if(/hidden|clip|auto|scroll/.test(st.overflowY+' '+st.overflowX)&&(r.top<b.top-2||r.bottom>b.bottom+2||r.left<b.left-2||r.right>b.right+2)){issues.push('clipped: '+(e.dataset.act||e.id));break}
       }
      }
      const slots=[...main.querySelectorAll('[data-media-slot]')].filter(visible).map(e=>{
       const r=e.getBoundingClientRect(),st=getComputedStyle(e),isImage=e.tagName==='IMG';
       if(isImage&&e.matches('.avatar-grid .character>img,.official-portrait,.profile-official')&&st.objectFit!=='contain')issues.push('portrait must preserve entire image: '+e.dataset.mediaKey);
       if(isImage&&e.matches('.profile-official')&&(innerWidth<=760||innerWidth<=1000&&innerHeight<=500)&&r.height<100)issues.push('portrait too short: '+e.dataset.mediaKey);

       if(r.width<=0||r.height<=0)issues.push('zero-size media: '+e.dataset.mediaKey);
       if(isImage){
        if(!e.complete||!e.naturalWidth)issues.push('broken media: '+e.dataset.mediaKey);
        for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){
         const ps=getComputedStyle(p),b=p.getBoundingClientRect();
         if(/hidden|clip/.test(ps.overflowX+' '+ps.overflowY)&&(r.left<b.left-2||r.right>b.right+2||r.top<b.top-2||r.bottom>b.bottom+2)){issues.push('media outside frame: '+e.dataset.mediaKey+' in '+p.className);break}
        }
        if(e.matches('.cast-sprite,.profile-official,.official-portrait,.avatar-preview>img,.wardrobe-preview>img,.memory-visual>img,.date-showcase>img')){
         const b=e.parentElement.getBoundingClientRect();
         if(Math.abs((r.left+r.right-b.left-b.right)/2)>2)issues.push('media off-center: '+e.dataset.mediaKey);
        }
       }
       return {kind:e.dataset.mediaSlot,key:e.dataset.mediaKey,asset:e.dataset.mediaAsset,x:Math.round(r.x),y:Math.round(r.y),width:Math.round(r.width),height:Math.round(r.height),fit:isImage?st.objectFit:'cover',position:isImage?st.objectPosition:'center',sourceWidth:isImage?e.naturalWidth:null,sourceHeight:isImage?e.naturalHeight:null};
      });
      const duplicateActions=[...main.querySelectorAll('button[data-act]')].filter(visible).map(e=>e.dataset.act);
      for(const act of new Set(duplicateActions))if(duplicateActions.filter(x=>x===act).length>1)issues.push('duplicate action: '+act);
      return {issues:[...new Set(issues)],slots,actions:[...main.querySelectorAll('[data-act]'),...document.querySelectorAll('nav [data-act]')].filter(visible).map(e=>e.dataset.act).filter(a=>!a.startsWith('page:'))};
     });
     screens.push({label,route,variant,page:index+1,...data});
     if(data.issues.length)failures.push({label,route,variant,page:index+1,issues:data.issues});
     const k=route+'|'+variant;const bySize=parity.get(k)||new Map();const acts=bySize.get(label)||new Set();data.actions.forEach(x=>acts.add(x));bySize.set(label,acts);parity.set(k,bySize);
     if(label==='390x844'||label==='1366x768'||label==='768x1024')await page.screenshot({path:'qa-audit/'+label+'-'+route+(variant?'-'+variant:'')+'-'+(index+1)+'.png'});
    }
   }
  }catch(e){failures.push({label,error:String(e)})}finally{await page.close()}
 }
}finally{await browser.close();await writeFile('qa-audit/report.json',JSON.stringify({sizes,routes,saveRoundTrip,screens,failures},null,2));const rows=['resolution;route;variant;page;kind;key;asset;width_css;height_css;fit;position',...screens.flatMap(s=>s.slots.map(x=>[s.label,s.route,s.variant,s.page,x.kind,x.key,x.asset,x.width,x.height,x.fit,x.position].join(';')))];await writeFile('qa-audit/registre-cadres.csv',rows.join('\n')+'\n')}
const collectionBase=collectionParity.get('390x844');
if(collectionBase)for(const [label,sets] of collectionParity)for(const [name,actions] of Object.entries(collectionBase))if(JSON.stringify(sets[name])!==JSON.stringify(actions))failures.push({label,collection:name,reason:'collection action parity',expected:actions,actual:sets[name]});
// Compare reachable semantic actions across all outer pages. Map clusters and
// internal catalogue page sizes legitimately differ: audit their fixed controls
// and separately compare their full logical inventories below.
for(const [screen,bySize] of parity){
 if(["guide|","shop|","inventory|","wallpapers|"].includes(screen))continue;
 const baseline=bySize.get("390x844");if(!baseline)continue;
 for(const [label,actions] of bySize){
  const missing=[...baseline].filter(a=>!actions.has(a)),extra=[...actions].filter(a=>!baseline.has(a));
  if(missing.length||extra.length)failures.push({label,screen,missing,extra,reason:"semantic action parity"});
 }
}
console.log(JSON.stringify({screens:screens.length,saveRoundTrip,failures},null,2));
assert.equal(saveRoundTrip,'passed');
assert.equal(failures.length,0,'Complete UX audit detected defects');
