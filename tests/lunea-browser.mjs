// Exécuter avec la même URL que full-ux-audit.mjs.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {seedNarrative} from './narrative-browser-fixture.mjs';

const url=process.argv[2]||'http://127.0.0.1:8080';
const browser=await chromium.launch();
try{
 for(const [width,height] of [[320,568],[390,844],[844,390],[1366,768]]){
  const page=await browser.newPage({viewport:{width,height},serviceWorkers:'block',reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  const action=id=>page.locator('[data-act="'+id+'"]:visible').first();
  const state=()=>page.evaluate(()=>JSON.stringify(s.narrative));
  await page.goto(url);
  await seedNarrative(page);
  const initial=await state();
  for(const key of ['esteban','raven','lily','noah']){
   await action('choose:'+key).click();
   assert.equal(await page.evaluate(()=>s.focus),key);
   assert.equal(await action('choose:'+key).getAttribute('aria-pressed'),'true');
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem(SAVE_KEY)).focus),key);
   const covered=await page.locator('.cinematic button').evaluateAll(nodes=>nodes.filter(el=>{
    const r=el.getBoundingClientRect();
    return !el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
   }).map(el=>el.dataset.act));
   assert.deepEqual(covered,[]);
  }
  assert.equal(await state(),initial);
  await action('go:messages').click();
  assert.ok(await page.locator('.message-history .bubble:visible').count()||height<=390);
  await page.reload();
  await seedNarrative(page,{activeDate:true});
  // Le journal conserve les variantes et uniquement les réponses sélectionnées.
  const path=await page.evaluate(()=>{
   const out=[];
   for(let i=0;i<30;i++){
    const b=N.E.currentBeat(N.catalog,s.narrative);
    out.push(b.text);
    if(b.terminal)break;
    if(b.choices.length)out.push(b.choices[0].text);
    act(b.choices.length?'nChoice:'+b.choices[0].id:'nNext');
   }
   return out;
  });
  const terminal=await state();
  await action('nAuto').click();
  assert.equal(await action('nAuto').getAttribute('aria-pressed'),'true');
  await action('nAuto').click();
  await action('nTranscript').click();
  const log=page.locator('.transcript');
  await log.locator('.log-steps button').last().click();
  for(let i=path.length-1;i>=0;i--){
   assert.equal(await log.locator('p').textContent(),path[i]);
   assert.ok(await log.evaluate(el=>el.scrollHeight<=el.clientHeight+1&&el.getBoundingClientRect().bottom<=innerHeight+1));
   if(i)await log.locator('.log-steps button').first().click();
  }
  await action('closeModal').click();
  assert.equal(await state(),terminal);
  assert.equal(await log.count(),0);
  assert.deepEqual(errors,[]);
  await page.close();
  console.log(width+'×'+height+' · quatre portraits et '+path.length+' répliques vérifiés');
 }
}finally{await browser.close()}
