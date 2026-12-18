// Relecture, raccourcis et interruption de lecture sur téléphone.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { seedNarrative } from './narrative-browser-fixture.mjs';

const url=process.argv[2]||'http://127.0.0.1:8080/';
const browser=await chromium.launch();
const errors=[];
const page=await browser.newPage({isMobile:true,hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});
page.setDefaultTimeout(5000);
page.on('pageerror',error=>errors.push(error.message));
const tap=action=>page.locator('[data-act="'+action+'"]:visible').first().tap();
const state=()=>page.evaluate(()=>JSON.stringify([s,localStorage.getItem(SAVE_KEY)]));
const dimensions=[[320,568],[360,640],[390,844],[430,932],[844,390],[640,360],[568,320]];
async function fits(){
 const collisions=await page.evaluate(()=>{
  const bad=[],box=node=>node.getBoundingClientRect();
  const buttons=[...document.querySelectorAll('#app button')].filter(el=>el.getClientRects().length&&!el.closest('[inert],.hidden,[hidden]')&&getComputedStyle(el).visibility!=='hidden');
  for(const [i,el] of buttons.entries()){
   const a=box(el);
   if(a.top<0||a.left<0||a.bottom>innerHeight+1||a.right>innerWidth+1)bad.push([el.textContent,'hors écran']);
   for(const b of buttons.slice(i+1)){
    const r=box(b);
    if(Math.min(a.right,r.right)-Math.max(a.left,r.left)>1&&Math.min(a.bottom,r.bottom)-Math.max(a.top,r.top)>1)bad.push([el.textContent,b.textContent]);
   }
  }
  for(const el of document.querySelectorAll('.transcript,.transcript p,.transcript h2')){
   if(el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+1)bad.push([el.className,'débordement']);
  }
  return bad;
 });
 assert.deepEqual(collisions,[],JSON.stringify(page.viewportSize())+' '+JSON.stringify(collisions));
}

// Première soirée avec Raven. Vérifier la notification avant de valider la scène.
async function affinity(){
 await page.evaluate(()=>{
  act('new');if(document.querySelector('[data-act=newConfirmed]'))act('newConfirmed');act('start');act('nNext');act('nNext');
  act('nChoice:music');act('nFinish');act('nNext');act('nChoice:music');
 });
 const notice=page.locator('.vn-toast');
 assert.equal(await notice.locator('strong').textContent(),'Affinité +3');
 assert.equal(await notice.locator('.vn-recall').textContent(),'Raven s’en souviendra');
 const issues=await notice.evaluate(el=>{
  const r=el.getBoundingClientRect(),app=$('app').getBoundingClientRect(),bad=[];
  if(r.top<app.top||r.bottom>app.bottom||r.left<app.left||r.right>app.right||el.scrollWidth>el.clientWidth+1)bad.push('cadre');
  if(getComputedStyle(el).pointerEvents!=='none'||el.getAnimations({subtree:true}).length)bad.push('interaction ou mouvement réduit');
  for(const node of document.querySelectorAll('.vn button,.vn .speaker,.vn .speech,.vn-place,.vn-intro')){
   const b=node.getBoundingClientRect();
   if(r.left<b.right&&r.right>b.left&&r.top<b.bottom&&r.bottom>b.top)bad.push(node.className);
  }
  return bad;
 });
 assert.deepEqual(issues,[],JSON.stringify(page.viewportSize())+' '+JSON.stringify(issues));
 assert.equal(await page.evaluate(()=>rel('raven').scores.affinity),0);
 await page.evaluate(()=>act('nFinish'));
 assert.equal(await page.evaluate(()=>rel('raven').scores.affinity),3);
 assert.equal(await notice.count(),0);
}

try{
 for(const [width,height] of dimensions){
  await page.setViewportSize({width,height});
  await page.goto(url);
  await page.locator('[data-act="new"]').waitFor();
  await page.evaluate(()=>document.fonts.ready);
  await affinity();
  await page.reload();await seedNarrative(page,{dueDate:true});
  await page.evaluate(()=>document.fonts.ready);
  await fits();
  assert.match(await page.locator('.hub-location').innerText(),/Noah.*Plage/);
  const before=await state();
  await page.locator('.last-moment').tap();
  const counter=page.locator('.transcript small');
  assert.match(await counter.innerText(),/^1 \//);
  await page.keyboard.press('ArrowRight');
  assert.match(await counter.innerText(),/^2 \//);
  const line=await page.locator('.transcript p').boundingBox();
  await page.mouse.move(line.x+10,line.y+8);await page.mouse.down();
  await page.mouse.move(line.x+115,line.y+8);await page.mouse.up();
  assert.match(await counter.innerText(),/^1 \//);
  await fits();
  await page.keyboard.press('Escape');
  assert.equal(await state(),before);
  await tap('dialog');
  assert.deepEqual(await page.evaluate(()=>[route,destinationId]),['destination','beach']);
  await tap('nav:companion');await tap('choose:raven');await fits();
  await tap('go:messages');
  assert.deepEqual(await page.evaluate(()=>[threadKey(),s.focus,JSON.parse(localStorage.getItem(SAVE_KEY)).focus]),['noah','raven','raven']);
  // Deux cas réels aux limites du catalogue, avec la taille de texte la plus élevée.
  for(const id of ['arc.noah.result','life.noah.14']){
   await page.evaluate(id=>{
    const sc=N.catalog.find(x=>x.id===id);
    const line=Object.values(sc.nodes).sort((a,b)=>b.text.length-a.text.length)[0];
    s.settings.textSize=2;mmApplySettings();
    showTranscript([{speaker:P[line.speaker].short,text:line.text}],sc.title,humanTime(365,sc.periods[0]));
   },id);
   await fits();await tap('closeModal');
  }
  console.log(width+'×'+height+' · affinité, relecture, parcours et texte agrandi');
 }
 await page.setViewportSize({width:390,height:844});await page.reload();await seedNarrative(page);
 await page.evaluate(()=>go('notes'));
 const saved=await state();
 await page.locator('button.note-entry').first().tap();
 const lines=[];
 while(true){
  lines.push(await page.locator('.transcript p').textContent());
  if(await page.locator('.log-steps button:last-child').isDisabled())break;
  await page.locator('.log-steps button:last-child').tap();
 }
 assert.deepEqual(lines,await page.evaluate(()=>N.archivedLines(s.narrative,s.narrative.history.length-1).map(l=>l.text)));
 await tap('closeModal');assert.equal(await state(),saved);
 await tap('nav:memories');await page.locator('button.album-card[data-act^="memory:"]').first().tap();
 await page.locator('main [data-act^="recall:"]').first().tap();
 assert.equal(await page.locator('.transcript p').innerText(),lines[0]);
 await tap('closeModal');assert.equal(await state(),saved);

 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.reload();await seedNarrative(page,{activeDate:true});
 await tap('nAuto');
 const active=await state();
 const bar=page.locator('.auto-progress');
 assert.equal(await bar.count(),1);
 await tap('nTranscript');assert.equal(await bar.count(),0);
 await tap('closeModal');assert.equal(await bar.count(),1);
 await tap('nCancel');assert.equal(await bar.count(),0);
 await page.keyboard.press('Escape');
 assert.equal(await state(),active);assert.equal(await bar.count(),1);
 await page.evaluate(()=>{while(document.querySelector('[data-act="nNext"]'))act('nNext')});
 assert.ok(await page.locator('[data-act^="nChoice"]').count());
 assert.equal(await bar.count(),0);
 const coins=await page.evaluate(()=>s.coins);
 await tap('nCancel');await tap('leaveScene');
 assert.deepEqual(await page.evaluate(()=>[route,s.coins,!!s.narrative.active]),['agenda',coins,false]);
 assert.deepEqual(errors,[]);
 console.log('Journal, album, choix et interruption de la lecture vérifiés');
}finally{await browser.close()}
