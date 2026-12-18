// Menu principal 2.3 : écran titre, nouvelle partie en un écran, emplacements de sauvegarde, options branchées.
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {resolve,sep,extname} from "node:path";
import {chromium} from "playwright";
const root=resolve("."),mime={".html":"text/html",".css":"text/css",".mjs":"text/javascript",".js":"text/javascript",".json":"application/json",".webp":"image/webp",".png":"image/png",".svg":"image/svg+xml",".webmanifest":"application/manifest+json"}
const server=createServer(async(req,res)=>{try{const p=resolve(root,"."+decodeURIComponent(new URL(req.url,"http://localhost").pathname)),f=p===root?resolve(root,"index.html"):p;if(!f.startsWith(root+sep)){res.writeHead(403).end();return}const data=await readFile(f);res.writeHead(200,{"Content-Type":mime[extname(f)]||"application/octet-stream"}).end(data)}catch{res.writeHead(404).end()}});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const url="http://127.0.0.1:"+server.address().port+"/",browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:"block"}),errors=[],missing=[];
 page.on("pageerror",e=>errors.push(String(e)));
 page.on("response",r=>{if(r.status()>=400&&!r.url().endsWith("/favicon.ico"))missing.push(r.status()+" "+r.url())});
 page.on("request",r=>{const p=new URL(r.url()).pathname;if(r.resourceType()==="image"||/\.(?:webp|png|jpe?g|avif|gif|svg)$/i.test(p))missing.push("artwork "+p)});
 await page.goto(url);await page.locator('[data-act="new"]').waitFor();
 const acts=()=>page.locator("main [data-act]:visible").evaluateAll(n=>n.map(e=>e.dataset.act));

 // Écran titre : cadre vide, logotype en texte et menu sans doublon de reprise.
 const title=await page.locator(".mm-title").evaluate(el=>{
  const slot=el.querySelector(".mm-key"),r=el.getBoundingClientRect(),m=el.querySelector(".mm-menu").getBoundingClientRect(),b=el.querySelector(".mm-brand").getBoundingClientRect();
  return {empty:slot.matches('.media-slot:empty:not([src])'),key:slot.dataset.mediaKey,logo:el.querySelector("h1").textContent,menuBottom:m.bottom<=r.bottom,brandTop:b.top-r.top<40,menuLow:m.top>r.top+r.height*.4};
 });
 assert.ok(title.empty);assert.equal(title.key,"title");assert.equal(title.logo,"Afterglow");
 assert.ok(title.menuBottom&&title.brandTop&&title.menuLow,"title layout "+JSON.stringify(title));
 assert.deepEqual(await acts(),["new","slots:load","go:settings"]);

 // Nouvelle partie : un seul écran, emplacement vide, prénom conservé d'un onglet à l'autre.
 await page.locator('[data-act="new"]').click();
 assert.equal(await page.evaluate(()=>route),"create");
 const avatar=page.locator(".mm-av.media-slot:empty:not([src])");
 const appearance=()=>page.locator('[data-act][role=radio][aria-checked=true]').evaluateAll(els=>els.map(e=>e.dataset.act));
 assert.equal(await avatar.getAttribute("data-media-key"),"avatarF");
 assert.deepEqual(await appearance(),["gender:f","hair:Brun","eye:Noisette","tone:2"]);
 for(const a of ["gender:m","hair:Roux","eye:Vert","tone:0"])await page.locator(`[data-act="${a}"]:visible`).click();
 assert.equal(await avatar.getAttribute("data-media-key"),"avatarM");
 assert.deepEqual(await appearance(),["gender:m","hair:Roux","eye:Vert","tone:0"]);
 assert.equal(await page.locator('[data-act="hair:Roux"]').getAttribute("aria-checked"),"true");
 await page.locator('[data-act="createTab:identity"]').click();await page.fill("#name","Sacha");
 await page.locator('[data-act="createTab:meet"]').click();await page.locator('[data-act="pref:Femmes"]').click();
 assert.equal(await page.locator(".mm-cast .media-slot:empty").count(),4);
 assert.deepEqual(await page.locator(".mm-cast small:visible").allTextContents(),["Esteban","Raven","Noah","Lily"]);
 await page.locator('[data-act="start"]:visible').click();
 assert.deepEqual(await page.evaluate(()=>[s.name,s.gender,s.hair,s.eye,s.tone,s.preference,s.focus,route]),["Sacha","m","Roux","Vert",0,"Femmes","raven","dialog"]);

 // Texte déjà lu : enregistré à l'affichage, partagé entre les parties.
 const firstLine=await page.evaluate(()=>{const b=N.E.currentBeat(N.catalog,s.narrative);return b.scene+":"+s.narrative.active.node});
 assert.ok(await page.evaluate(id=>JSON.parse(localStorage.getItem(SAVE_KEY+":seen")).includes(id),firstLine));
 // Vitesse : délai par mot piloté par le réglage ; instantané = texte complet tout de suite.
 assert.equal(await page.locator("#app").evaluate(e=>e.style.getPropertyValue("--wd")),"34ms");
 await page.evaluate(()=>{s.settings.textSpeed=4;save();vnMemo.beat=null;render()});
 assert.equal(await page.locator(".vn").evaluate(e=>e.classList.contains("is-instant")),true);
 // Avance automatique : la réplique suivante arrive seule.
 await page.evaluate(()=>{s.settings.auto=true;save();vnMemo.beat=null;render()});
 const before=await page.evaluate(()=>s.narrative.active.node);
 await page.waitForFunction(b=>!s.narrative.active||s.narrative.active.node!==b,before,{timeout:12000});
 await page.evaluate(()=>{s.settings.auto=false;s.settings.textSpeed=2;save()});
 // Passer le texte déjà lu : une nouvelle partie défile seule sur le prologue déjà lu et s'arrête au premier choix.
 await page.evaluate(()=>{let n=0;while(s.narrative.active&&n++<400){const el=document.querySelector('.vn [data-act="nNext"],.vn [data-act^="nChoice"],.vn [data-act="nFinish"]');if(!el)break;act(el.dataset.act)}});
 assert.equal(await page.evaluate(()=>!!s.narrative.active),false,"prologue finished");
 const seenCount=await page.evaluate(()=>JSON.parse(localStorage.getItem(SAVE_KEY+":seen")).length);
 assert.ok(seenCount>3,"seen lines recorded: "+seenCount);

 // Options : onglets, curseurs, réglages appliqués au jeu.
 await page.evaluate(()=>act("nav:phone"));await page.evaluate(()=>act("go:settings"));
 assert.deepEqual(await page.locator(".mm-tabs [role=tab]").evaluateAll(n=>n.map(e=>e.textContent)),["Lecture","Son","Affichage","Partie"]);
 await page.locator("#set-speed").fill("0");await page.locator("#set-speed").dispatchEvent("change");
 assert.equal(await page.evaluate(()=>s.settings.textSpeed),0);
 assert.equal(await page.locator("#set-speed-out").textContent(),"Lente");
 assert.equal(await page.locator("#app").evaluate(e=>e.style.getPropertyValue("--wd")),"70ms");
 await page.locator('[data-act="textSize:2"]').click();
 assert.equal(await page.locator("#app").evaluate(e=>e.style.getPropertyValue("--ts")),"1.25");
 await page.locator('[data-act="setting:skipRead"]').click();
 assert.equal(await page.locator('[data-act="setting:skipRead"]').getAttribute("aria-checked"),"true");
 await page.locator('[data-act="settingsTab:sound"]').click();
 await page.locator("#vol-music").fill("35");await page.locator("#vol-music").dispatchEvent("change");
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem(SAVE_KEY)).settings.music),35);
 await page.locator('[data-act="settingsTab:display"]').click();
 await page.locator('[data-act="setting:calm"]').click();
 assert.equal(await page.evaluate(()=>document.body.classList.contains("mm-calm")),true);
 await page.locator('[data-act="setting:calm"]').click();
 await page.locator('[data-act="settingsTab:game"]').click();
 assert.ok((await acts()).includes("slots:save"));

 // Emplacements : enregistrer, remplacer avec confirmation, charger en gardant les réglages actuels.
 await page.locator('[data-act="slots:save"]').click();
 assert.equal(await page.locator(".heading h1").textContent(),"Sauvegarder");
 await page.locator('[data-act="slotSave:1"]').click();
 const slot1=await page.evaluate(()=>JSON.parse(localStorage.getItem(SAVE_KEY+":slot:1")));
 assert.equal(slot1.state.name,"Sacha");assert.ok(slot1.at);
 await page.locator('[data-act="slotSave:1"]').click();
 assert.equal(await page.locator('#modal [data-act="slotSaveConfirm:1"]').count(),1,"overwrite asks first");
 await page.keyboard.press("Escape");
 await page.evaluate(()=>{s.name="Autre";s.coins=999;save();act("slots:load")});
 assert.equal(await page.locator(".heading h1").textContent(),"Charger une partie");
 assert.equal(await page.locator(".mm-slot").count(),4,"auto + three slots");
 await page.locator('[data-act="slotPick:1"]').click();
 await page.locator('[data-act="slotLoad:1"]').click();
 await page.locator('#modal [data-act="slotLoadConfirm:1"]').click();
 assert.deepEqual(await page.evaluate(()=>[s.name,s.coins!==999,s.settings.textSpeed,s.settings.textSize,s.settings.music]),["Sacha",true,0,2,35]);

 // Sauvegarde ancienne : réglages booléens convertis, valeurs hors bornes ignorées.
 const old=await page.evaluate(()=>{const x=JSON.parse(JSON.stringify(s));x.settings={music:false,sound:true,skip:true,textSpeed:9,textSize:-1};return parseSave(JSON.stringify(x)).settings});
 assert.deepEqual(old,{music:0,sound:80,skip:true,textSpeed:2,auto:false,skipRead:false,textSize:0,calm:false});

 // Retour au titre : carte « Continuer » avec la partie en cours.
 await page.evaluate(()=>act("go:title"));
 assert.equal(await page.locator(".mm-resume small").textContent(),await page.evaluate(()=>N.C.formatCivilTime(s.day,s.period,{capitalize:true})+" · "+P[s.focus].short));
 assert.deepEqual(await acts(),["continue","new","slots:load","go:settings"]);
 // Nouvelle partie avec « Passer le texte déjà lu » : le prologue lu défile seul jusqu'au premier choix, puis s'arrête.
 await page.locator('[data-act="new"]').click();await page.locator('#modal [data-act="newConfirmed"]').click();
 await page.locator('[data-act="start"]:visible').click();
 const startNode=await page.evaluate(()=>s.narrative.active.node);
 await page.waitForFunction(n=>s.narrative.active?.node!==n,startNode,{timeout:5000});
 await page.locator('.vn [data-act^="nChoice"]').first().waitFor({timeout:30000});
 const atChoice=await page.evaluate(()=>s.narrative.active.node);await page.waitForTimeout(1500);
 assert.equal(await page.evaluate(()=>s.narrative.active.node),atChoice,"skip stops at a choice");
 assert.deepEqual(errors,[]);assert.deepEqual(missing,[]);
 console.log("Menu: title, one-screen character creation, reading options wired to scenes, save slots and legacy settings passed");
}finally{await browser.close();await new Promise(r=>server.close(r))}
