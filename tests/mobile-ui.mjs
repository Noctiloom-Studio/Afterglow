// Exécuter avec Playwright et Chromium sur une copie locale du jeu.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { seedNarrative } from './narrative-browser-fixture.mjs';

const url = process.argv[2] || 'http://127.0.0.1:8080/';
const sizes = [[320,568],[360,640],[390,844],[430,932],[844,390]];
const tabs = ['companion','encounters','phone','memories','me'];
const browser = await chromium.launch();
const failures = [];

async function checkMobile(width,height) {
  const size = width + '×' + height;
  const page = await browser.newPage({
    viewport:{width,height}, isMobile:true, hasTouch:true,
    deviceScaleFactor:2, reducedMotion:'reduce', serviceWorkers:'block'
  });
  const errors = [], images = new Set();
  page.setDefaultTimeout(5000);
  page.on('pageerror',error=>errors.push(error.message));
  page.on('request',request=>{
    const {pathname} = new URL(request.url());
    if (/\/assets\/app-icons\//.test(pathname)) return;
    if (request.resourceType()==='image' || /\.(webp|png|jpe?g|avif|gif|svg)$/i.test(pathname)) images.add(pathname);
  });
  const tap = act=>page.locator('[data-act="'+act+'"]:visible').first().tap();
  async function check(screen) {
    const issues = await page.evaluate(()=>{
      const bad = [];
      for (const el of document.querySelectorAll('html,body,#app,#main,#nav,.mobile-page:not([hidden])')) {
        if (!el.getClientRects().length) continue;
        const x = el.scrollWidth-el.clientWidth, y = el.scrollHeight-el.clientHeight;
        if (x>2 || y>2 || el.dataset.overflow==='true') bad.push((el.id||el.tagName)+' déborde de '+x+'×'+y);
      }
      for (const el of document.querySelectorAll('button,input,select,textarea')) {
        if (!el.getClientRects().length || el.closest('[hidden],.hidden,[inert]') || getComputedStyle(el).visibility==='hidden') continue;
        const r = el.getBoundingClientRect();
        if (r.left < -2 || r.top < -2 || r.right>innerWidth+2 || r.bottom>innerHeight+2) bad.push('hors écran '+(el.dataset.act||el.id));
      }
      if (document.querySelector('img[src]:not([src=""]),img[srcset]:not([srcset=""]),video[poster],picture source[srcset]')) bad.push('image raccordée');
      return bad;
    });
    if (issues.length) errors.push(screen+' '+issues.join(', '));
  }
  try {
    await page.goto(url);
    await page.locator('[data-act="new"]').waitFor();
    await check('title');
    await seedNarrative(page);
    const story = ()=>page.evaluate(()=>JSON.stringify([s.narrative.history,s.narrative.active,s.day,s.period,s.coins]));
    const before = await story();
    assert.deepEqual(await page.locator('nav [data-act]:visible').evaluateAll(nodes=>nodes.map(el=>el.dataset.act)), tabs.map(t=>'nav:'+t));
    for (const tab of tabs) {
      await tap('nav:'+tab);
      assert.equal(await page.locator('nav [aria-current="page"]').getAttribute('data-act'),'nav:'+tab);
      await check(tab);
      if (tab==='companion' && width===390) {
        const swipe = async (x1,x2)=>{
          await page.mouse.move(x1,280);
          await page.mouse.down();
          await page.mouse.move(x2,280,{steps:6});
          await page.mouse.up();
        };
        await swipe(250,110);
        assert.equal(await page.evaluate(()=>s.focus),'lily');
        await swipe(110,250);
        assert.equal(await page.evaluate(()=>s.focus),'noah');
      }
      if (tab==='encounters') {
        await tap('choose:raven');
        assert.equal(await page.evaluate(()=>s.focus),'raven');
        await check('raven');
      } else if (tab==='phone') {
        await tap('go:messages');
        await check('messages');
      }
    }
    assert.equal(await story(),before);
    for (const route of ['profile','agenda','contacts','notes','guide','settings','apartment','wardrobe','wallpapers','inventory']) {
      await page.evaluate(r=>go(r,true),route);
      await check(route);
    }
    await page.reload();
    await seedNarrative(page,{activeDate:true});
    await check('scene');
    const start = await story();
    await tap('nNext');
    assert.notEqual(await story(),start);
    await check('scene suivante');
    await tap('nTranscript');
    await check('historique');
    await tap('closeModal');
    assert.equal(await page.locator('#modal:visible').count(),0);
  } catch (error) {
    errors.push(error.message);
  } finally {
    await page.close();
  }
  if (images.size) errors.push('requêtes graphiques '+[...images].join(', '));
  if (errors.length) failures.push(size+' '+errors.join('\n'));
  else console.log(size+' · cinq onglets, progression, historique et interface sans images vérifiés');
}

try {
  for (const [width,height] of sizes) await checkMobile(width,height);
} finally {
  await browser.close();
}
assert.equal(failures.length,0,failures.join("\n"));
