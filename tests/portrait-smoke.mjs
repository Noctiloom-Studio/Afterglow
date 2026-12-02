// Real browser checks for Midnight V2. Serve the repository before running.
// npm install --no-save playwright && npx playwright install chromium
// node tests/portrait-smoke.mjs http://127.0.0.1:8080
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
const url=process.argv[2]||'http://127.0.0.1:8080';
const routes=['title','create','custom','companion','encounters','profile','dialog','dates','scene','phone','guide','destination','shop','messages','agenda','contacts','notes','memories','memory','photo','me','inventory','apartment','wardrobe','wallpapers','moments','settings'];
const sizes=[[320,568],[360,640],[390,844],[430,932]];
const browser=await chromium.launch({headless:true});
const failures=[], slots=[];
await mkdir('qa-wireframe',{recursive:true});
try {
 for(const [width,height] of sizes){
  const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  page.on('pageerror',e=>failures.push(width+'x'+height+' JS: '+e.message));
  page.on('request',r=>{if(/\/assets\/(characters|scenes)\//.test(new URL(r.url()).pathname))failures.push(width+'x'+height+' unexpected artwork request: '+r.url())});
  await page.goto(url);
  await page.evaluate(()=>{act('new');act('gender:f');act('go:custom');act('start');act('choose:noah');act('dialog');act('answer:0');act('dialogEnd');act('go:dates');act('dateShift:1');act('schedule:'+dateKeys()[dateIndex]);act('attend:0');act('sceneChoice:0');act('sceneEnd');act('go:messages');act('reply:0');});
  await page.evaluate(()=>act('go:phone'));
  assert.deepEqual(await page.locator('.phone-apps button').evaluateAll(nodes=>nodes.map(n=>n.dataset.act)),['go:messages','go:agenda','go:contacts','go:memories','go:notes','go:settings','go:guide']);
  assert.equal(await page.locator('[data-act="go:call"],[data-act="go:video"]').count(),0);
  await page.evaluate(()=>act('go:call'));
  assert.equal(await page.evaluate(()=>route),'messages');
  await page.evaluate(()=>{act('go:messages');act('msg:raven')});
  assert.equal(await page.evaluate(()=>s.focus),'raven');
  assert.equal(await page.locator('.chat-contact-picker [data-act="msg:raven"]').getAttribute('aria-pressed'),'true');
  await page.locator('.chat-contact-picker [data-act="msg:esteban"]').click();
  assert.equal(await page.evaluate(()=>s.focus),'esteban');
  assert.equal(await page.locator('.chat-contact-picker [data-act="msg:esteban"]').getAttribute('aria-pressed'),'true');
  await page.evaluate(()=>{act('go:dates');act('dateShift:1')});
  assert.equal(await page.evaluate(()=>dateIndex),1);
  assert.equal(await page.locator('[data-act="datePick:1"]').getAttribute('aria-pressed'),'true');
  await page.evaluate(()=>{act('datePick:4')});
  assert.equal(await page.evaluate(()=>dateIndex),4);
  await page.evaluate(()=>{act('dialog');act('answer:0')});
  assert.equal(await page.evaluate(()=>dialogStep),1);
  await page.evaluate(()=>act('dialogEnd'));
  await page.evaluate(()=>act('go:contacts'));
  assert.equal(await page.locator('.contact-entry').count(),4);
  assert.equal(await page.locator('.contact-message').count(),4);
  await page.locator('.contact-message[data-act="msg:esteban"]').click();
  assert.equal(await page.evaluate(()=>route),'messages');
  await page.evaluate(()=>{act('go:dates');act('schedule:'+dateKeys()[0]);act('go:notes')});
  assert.equal(await page.locator('.journal-filter button').count(),5);
  await page.locator('[data-act="journalFilter:noah"]').click();
  assert.equal(await page.locator('[data-act="journalFilter:noah"]').getAttribute('aria-pressed'),'true');
  assert.ok(await page.locator('.screen-notes .note-entry').count()>0);
  assert.ok((await page.locator('.screen-notes .note-entry strong').allTextContents()).every(t=>t.startsWith('Noah · ')));
  assert.equal(await page.locator('.screen-notes .note-entry p').getByText('true',{exact:true}).count(),0);
  await page.evaluate(()=>act('go:agenda'));
  assert.equal(await page.locator('.agenda-day [aria-current="time"]').count(),1);
  assert.equal(await page.locator('.appointment-card').count(),1);
  assert.equal(await page.locator('.appointment-card').getAttribute('data-act'),'attend:0');
  await page.evaluate(()=>{act('go:photo');act('photoFrame:2')});
  assert.equal(await page.locator('[data-act="photoFrame:2"]').getAttribute('aria-pressed'),'true');
  await page.evaluate(()=>act('photoSave'));
  assert.equal(await page.evaluate(()=>route),'memories');
  assert.equal(await page.evaluate(()=>s.memories.at(-1).photo.frame),2);
  const photoIndex=await page.evaluate(()=>s.memories.length-1);
  await page.evaluate(i=>act('memory:'+i),photoIndex);
  assert.equal(await page.locator('.screen-memory .photo-cells img').count(),4);
  await page.evaluate(()=>act('back'));
  assert.equal(await page.evaluate(()=>route),'memories');
  await page.evaluate(()=>act('albumFilter:locked'));
  assert.equal(await page.locator('[data-act="albumFilter:locked"]').getAttribute('aria-pressed'),'true');
  assert.equal(await page.locator('.album-card[data-act^="memory:"]').count(),0);
  await page.evaluate(()=>{act('albumFilter:open');act('go:photo')});
  assert.equal(await page.evaluate(()=>photoFrame),2);
  await page.evaluate(()=>act('photoSave'));
  assert.equal(await page.evaluate(()=>s.memories.length),photoIndex+1);
  await page.evaluate(()=>act('go:apartment'));
  const priorRoom=await page.evaluate(()=>({room:s.room,coins:s.coins}));
  await page.evaluate(()=>act('room:Minuit'));
  assert.equal(await page.evaluate(()=>s.coins),priorRoom.coins);
  assert.equal(await page.locator('#modal [data-act="roomConfirm:Minuit"]').count(),1);
  await page.evaluate(()=>act('closeModal'));
  assert.equal(await page.evaluate(()=>s.room),priorRoom.room);
  await page.evaluate(()=>{act('room:Minuit');act('roomConfirm:Minuit')});
  assert.equal(await page.evaluate(()=>s.room),'Minuit');
  assert.equal(await page.evaluate(()=>s.coins),priorRoom.coins-80);
  await page.evaluate(()=>{act('room:Minuit');act('go:wardrobe');act('outfit:Soirée')});
  assert.equal(await page.evaluate(()=>s.coins),priorRoom.coins-80);
  assert.equal(await page.locator('[data-act="outfit:Soirée"]').getAttribute('aria-pressed'),'true');
  await page.evaluate(()=>act('go:moments'));
  const beforeMoment=await page.evaluate(()=>s.stats[s.focus][3]);
  await page.evaluate(()=>{act('moment:Lire ensemble');act('back')});
  assert.equal(await page.evaluate(()=>s.stats[s.focus][3]),Math.min(100,beforeMoment+3));
  assert.match(await page.locator('[data-act="moment:Lire ensemble"]').textContent(),/Déjà partagé aujourd’hui/);
  await page.evaluate(()=>{act('moment:Lire ensemble');act('back')});
  assert.equal(await page.evaluate(()=>s.stats[s.focus][3]),Math.min(100,beforeMoment+3));
  await page.reload();await page.evaluate(()=>act('continue'));
  assert.equal(await page.evaluate(()=>s.room),'Minuit');
  assert.equal(await page.evaluate(()=>s.outfit),'Soirée');
  await page.evaluate(()=>{act('nav:phone');act('go:settings')});
  assert.equal(await page.locator('nav [aria-current="page"]').getAttribute('data-act'),'nav:phone');
  const pref=await page.evaluate(()=>s.settings.music);
  await page.evaluate(()=>act('setting:music'));
  assert.equal(await page.locator('[data-act="setting:music"]').getAttribute('aria-checked'),String(!pref));
  const snapshot=await page.evaluate(()=>JSON.stringify(s));
  assert.equal(await page.evaluate(()=>{try{parseSave('{"version":2}');return false}catch{return true}}),true);
  await page.evaluate(raw=>{const x=JSON.parse(raw);x.name='Partie importée';previewImport(JSON.stringify(x))},snapshot);
  assert.equal(await page.evaluate(()=>JSON.stringify(s)),snapshot);
  assert.equal(await page.locator('#main').evaluate(el=>el.inert),true);
  await page.keyboard.press('Escape');
  assert.equal(await page.evaluate(()=>JSON.stringify(s)),snapshot);
  assert.equal(await page.locator('#main').evaluate(el=>el.inert),false);
  await page.evaluate(raw=>{const x=JSON.parse(raw);x.name='Partie importée';previewImport(JSON.stringify(x));act('importConfirm')},snapshot);
  assert.equal(await page.evaluate(()=>s.name),'Partie importée');
  await page.evaluate(()=>{previewImport(JSON.stringify({...s,name:'Camille'}));act('importConfirm');act('nav:me');act('go:settings')});
  assert.equal(await page.locator('nav [aria-current="page"]').getAttribute('data-act'),'nav:me');
  await page.evaluate(()=>act('reset'));
  assert.equal(await page.locator('#modal [data-act="resetConfirm"]').count(),1);
  await page.evaluate(()=>act('closeModal'));
  assert.equal(await page.evaluate(()=>s.started),true);
  for(const name of routes){
   await page.evaluate(n=>{clearTimeout(toastTimer);$('toast').classList.add('hidden');route=n;mobileRoute='';mobileIndex=0;render()},name);
   await page.evaluate(()=>document.fonts.ready);
   await page.waitForTimeout(80);
   await page.evaluate(()=>$('main').mobileTurn?.(-999));
   let count=await page.locator('.mobile-page').count()||1;
   for(let p=0;p<count;p++){
    if(p)await page.evaluate(()=>$('main').mobileTurn?.(1));
    const issues=await page.evaluate(()=>{
     const bad=[],main=document.getElementById('main'),nav=document.getElementById('nav');
     const viewport={width:window.innerWidth,height:window.innerHeight};
     const shown=e=>e.getClientRects().length>0&&!e.closest('[hidden],.hidden');
     for(const e of document.querySelectorAll('button[data-act],input,select')){
      if(!shown(e))continue;
      const b=e.getBoundingClientRect();
      if(b.left< -2||b.top< -2||b.right>viewport.width+2||b.bottom>viewport.height+2)bad.push('outside viewport: '+(e.dataset.act||e.id));
      for(let a=e.parentElement;a&&a!==document.body;a=a.parentElement){
       if(!shown(a))continue;
       const st=getComputedStyle(a);if(!['hidden','clip','auto','scroll'].includes(st.overflowY)&&!['hidden','clip','auto','scroll'].includes(st.overflowX))continue;
       const r=a.getBoundingClientRect();if(b.bottom>r.bottom+2||b.top<r.top-2||b.right>r.right+2||b.left<r.left-2){bad.push('clipped: '+(e.dataset.act||e.id)+' in '+a.className);break}
      }
     }
     if(document.documentElement.scrollHeight>viewport.height+2||document.documentElement.scrollWidth>viewport.width+2)bad.push('document overflow');
     if(main.scrollHeight>main.clientHeight+2&&getComputedStyle(main).overflowY!=='visible')bad.push('main overflow');
     if(main.querySelector('.mobile-page:not([hidden])[data-overflow=true]'))bad.push('fallback scroll used');
     return [...new Set(bad)];
    });
    if(issues.length)failures.push(width+'x'+height+' '+name+' page '+(p+1)+': '+issues.join('; '));
    const measured=await page.evaluate(()=>[...document.querySelectorAll('main [data-media-slot]')].filter(el=>el.getClientRects().length&&!el.closest('[hidden],.hidden')).map(el=>{
     const r=el.getBoundingClientRect(),st=getComputedStyle(el);
     return {kind:el.dataset.mediaSlot,key:el.dataset.mediaKey,asset:el.dataset.mediaAsset,width:Math.round(r.width),height:Math.round(r.height),ratio:r.height?Number((r.width/r.height).toFixed(3)):null,fit:el.tagName==='IMG'?st.objectFit:'cover'};
    }));
    slots.push({viewport:{width,height},route:name,page:p+1,slots:measured});
    if(width===390&&height===844)await page.screenshot({path:'qa-wireframe/'+name+'-'+(p+1)+'.png'});

   }
  }
  await page.close();
 }
}finally{await browser.close()}
await writeFile('qa-wireframe/dimensions.json',JSON.stringify({units:'CSS px',note:'Rendered slot bounds, not source asset sizes. Background and contained sprite may share bounds; object-fit remains in effect.',screens:slots},null,2));
assert.equal(failures.length,0,failures.join('\n'));
console.log('Copper Midnight: 27 routes x 4 portrait viewports passed');
