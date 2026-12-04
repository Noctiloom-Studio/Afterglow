import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {resolve,sep,extname} from "node:path";
import {chromium} from "playwright";
const root=resolve("."),mime={".html":"text/html",".css":"text/css",".mjs":"text/javascript",".js":"text/javascript",".json":"application/json",".webp":"image/webp",".png":"image/png",".svg":"image/svg+xml",".webmanifest":"application/manifest+json"};
const server=createServer(async(req,res)=>{try{const p=resolve(root,"."+decodeURIComponent(new URL(req.url,"http://localhost").pathname)),f=p===root?resolve(root,"index.html"):p;if(!f.startsWith(root+sep)){res.writeHead(403).end();return}res.writeHead(200,{"Content-Type":mime[extname(f)]||"application/octet-stream"}).end(await readFile(f))}catch{res.writeHead(404).end()}});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const url="http://127.0.0.1:"+server.address().port+"/",browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:"block"}),errors=[];
 page.on("pageerror",e=>errors.push(String(e)));
 await page.goto(url);
 await page.locator('[data-act="new"]').waitFor();
 async function click(action){
  const button=page.locator('[data-act="'+action+'"]:visible').first();
  await page.waitForFunction(()=>N!==null);
  await page.evaluate(()=>$("main").mobileTurn?.(-999));
  for(let i=0;i<30;i++){
   if(await button.count()){await button.click();return}
   const next=page.locator('.mobile-pager:not([hidden]) [data-act="page:1"]');
   if(!(await next.count())||!(await next.isEnabled()))break;
   await next.click();
  }
  throw Error("Unavailable UI action "+action+" on "+await page.evaluate(()=>route));
 }
 await click("new");await click("gender:f");await click("go:custom");await click("start");
 assert.equal(await page.evaluate(()=>s.coins),300);
 assert.equal(await page.evaluate(()=>s.narrative.active.scene),"prologue.arrival");
 assert.equal(await page.locator("#header button").count(),0,"the prologue status bar has no Moon/Home control");
 assert.doesNotMatch(await page.locator("#header").textContent(),/☾|Afterglow/);
 assert.match(await page.locator(".civil-date").textContent(),/Lundi 1er janvier/);
 await click("nNext");
 const node=await page.evaluate(()=>s.narrative.active.node);
 await page.reload();await page.locator('[data-act="continue"]').waitFor();await click("continue");
 assert.equal(await page.evaluate(()=>s.narrative.active.node),node);
 async function advanceDay(){
  if(await page.evaluate(()=>N.workBlock(s))){await click("nav:companion");await click("sleep");}
  else {await click("nav:me");await click("work");await click("nav:companion");}
 }
 async function complete(choice){
  for(let i=0;i<30;i++){
   const b=await page.evaluate(()=>N.E.currentBeat(N.catalog,s.narrative));
   if(b.terminal){await click("nFinish");return}
   await click(b.choices.length?"nChoice:"+choice:"nNext");
  }throw Error("scene did not end");
 }
 await complete("coffee");
 assert.equal(await page.evaluate(()=>route),"destination");
 assert.deepEqual(await page.evaluate(()=>s.narrative.met),[]);
 // Opening destination survives reload without meeting Noah automatically.
 await page.reload();await click("continue");
 assert.equal(await page.evaluate(()=>route),"destination");
 assert.equal(await page.evaluate(()=>destinationId),"cafe");
 await click("nVisit:cafe:first.noah.morning");
 assert.doesNotMatch(await page.locator("main .heading").textContent(),/Noah/);
 await click("nNext");
 assert.equal(await page.locator(".speaker").textContent(),"Inconnu");
 assert.equal(await page.locator(".cast-sprite").getAttribute("alt"),"Inconnu");
 const beforeCancel=await page.evaluate(()=>JSON.stringify({...s.narrative,active:null}));
 await click("nCancel");
 assert.equal(await page.evaluate(()=>route),"destination");
 assert.equal(await page.evaluate(()=>JSON.stringify(s.narrative)),beforeCancel);
 await click("nVisit:cafe:first.noah.morning");
 await complete("coffee");
 assert.equal(await page.evaluate(()=>s.coins),280);
 assert.deepEqual(await page.evaluate(()=>s.narrative.met),["noah"]);
 assert.equal(await page.evaluate(()=>s.narrative.relations.noah.contact),false);
 assert.equal(await page.evaluate(()=>s.period),1);
 await click("nav:phone");await click("go:contacts");
 assert.equal(await page.locator(".contact-entry").count(),0);
 await click("nav:companion");
 while(await page.evaluate(()=>s.day)<2)await advanceDay();
 await click("dialog");await click("nVisit:cafe:return.noah.contact");await complete("contact");
 assert.equal(await page.evaluate(()=>s.narrative.relations.noah.contact),true);
 await click("nav:phone");await click("go:contacts");
 assert.equal(await page.locator(".contact-entry").count(),1);
 await click("msg:noah");
 assert.equal(await page.locator(".chat-contact-picker [data-act='msg:esteban']").count(),0);
 assert.equal(await page.locator('[data-act="tick"]').count(),0,"obsolete free time action removed");
 assert.match(await page.locator("main").textContent(),/Travail dans Moi, ou Dormir dans Compagnon/);
 assert.equal(await page.evaluate(()=>N.M.unreadCount(s.narrative,"noah")),0);
 await click("nav:companion");await click("go:dates");
 assert.equal(await page.locator('[data-act="nPurpose:romantic"]').count(),0,"romantic date requires mutual interest");
 const action=await page.locator('[data-act^="nInvite:"]').first().getAttribute("data-act");
 await click(action);
 assert.equal(await page.evaluate(()=>N.A.appointmentList(s.narrative).at(-1).status),"proposed");
 const id=await page.evaluate(()=>N.A.appointmentList(s.narrative).at(-1).id);
 // A pending invitation is visible but cannot be submitted a second time.
 await click("nav:companion");await click("go:dates");
 assert.equal(await page.locator('[data-act^="nInvite:"]').count(),0);
 assert.match(await page.locator("main").textContent(),/Invitation en cours/);
 await click("nav:companion");
 for(let i=0;i<28;i++){
  const a=await page.evaluate(id=>N.A.appointmentList(s.narrative).find(x=>x.id===id),id);
  if(a.status==="accepted"&&await page.evaluate(()=>N.W.worldSlot(s.day,s.period))===a.slot)break;
  assert.ok(["proposed","accepted"].includes(a.status),"appointment "+a.status);
  await advanceDay();
 }
 assert.equal(await page.evaluate(id=>N.A.appointmentList(s.narrative).find(x=>x.id===id).status,id),"accepted");
 assert.ok(await page.evaluate(()=>N.M.unreadCount(s.narrative,"noah")>0));
 await click("nav:phone");
 assert.match(await page.locator('[data-act="go:messages"]').textContent(),/Messages \(\d+\)/);
 await click("go:messages");
 assert.equal(await page.evaluate(()=>N.M.unreadCount(s.narrative,"noah")),0);
 await click("nav:companion");
 // The player can refuse to skip a current appointment; the modal has no side effects.
 const dueSnapshot=await page.evaluate(()=>JSON.stringify(s));
 await click("sleep");
 assert.equal(await page.locator('#modal [data-act="advanceConfirm:sleep"]').count(),1);
 assert.match(await page.locator("#modal").textContent(),/manqueras ce rendez-vous/);
 await page.locator('#modal [data-act="closeModal"]').click();
 assert.equal(await page.evaluate(()=>JSON.stringify(s)),dueSnapshot);
 await click("nav:me");await click("work");
 if(!await page.evaluate(()=>N.workBlock(s))){assert.equal(await page.locator('#modal [data-act="advanceConfirm:work"]').count(),1);await page.locator('#modal [data-act="closeModal"]').click();}else assert.equal(await page.locator('#modal [data-act="advanceConfirm:work"]').count(),0);
 assert.equal(await page.evaluate(()=>JSON.stringify(s)),dueSnapshot);
 await click("nav:companion");await click("sleep");await page.locator('#modal [data-act="advanceConfirm:sleep"]').click();
 assert.equal(await page.evaluate(id=>N.A.appointmentList(s.narrative).find(x=>x.id===id).status,id),"missed");
 // Restore only the test fixture to exercise the other branch of the confirmation.
 await page.evaluate(raw=>{s=parseSave(raw);save();go("companion",true)},dueSnapshot);
 // Isolated fixture: a real accepted romantic invitation becomes incompatible after a boundary.
 const blockedId=await page.evaluate(id=>{
  const original=N.A.appointmentList(s.narrative).find(x=>x.id===id);
  const created={day:Math.floor(original.createdSlot/4)+1,period:original.createdSlot%4};
  let n={...s.narrative,appointments:{...s.narrative.appointments,items:s.narrative.appointments.items.filter(x=>x.id!==id)}};
  n=N.R.applyRelationEffect(n,{actor:"noah",action:"intent",side:"player",value:"romantic"});
  n=N.R.applyRelationEffect(n,{actor:"noah",action:"intent",side:"npc",value:"romantic"});
  n=N.A.propose(n,{activityId:original.activity,purpose:"romantic",time:{day:original.day,period:original.period}},created);
  const key=N.A.appointmentList(n).at(-1).id;
  n=N.A.respond(n,key,"noah","accept",created);
  n=N.R.applyRelationEffect(n,{actor:"noah",action:"boundary",key:"no-romance-now",value:true});
  s={...s,narrative:n};render();return key;
 },id);
 const blockedBefore=await page.evaluate(()=>({coins:s.coins,day:s.day,period:s.period}));
 await click("dialog");
 assert.match(await page.locator("main").textContent(),/relation actuelle/);
 assert.equal(await page.locator('[data-act="nAttend:'+blockedId+'"]').count(),0);
 await click("go:agenda");
 assert.match(await page.locator("main").textContent(),/relation actuelle/);
 assert.equal(await page.evaluate(id=>N.A.appointmentList(s.narrative).find(x=>x.id===id).status,blockedId),"accepted");
 await click("nCancelDate:"+blockedId);
 assert.equal(await page.evaluate(id=>N.A.appointmentList(s.narrative).find(x=>x.id===id).status,blockedId),"cancelled");
 assert.deepEqual(await page.evaluate(()=>({coins:s.coins,day:s.day,period:s.period})),blockedBefore);
 // Existing boundary and conflict flags must be visible without changing the relationship.
 await click("nav:companion");await click("go:profile");
 assert.match(await page.locator(".relation-notice").textContent(),/limite relationnelle/);
 await click("nav:companion");await click("go:dates");
 assert.match(await page.locator(".relation-notice").textContent(),/interactions romantiques sont suspendues/);
 assert.equal(await page.locator('[data-act="nPurpose:romantic"]').count(),0);
 await page.evaluate(()=>{
  let n=N.R.applyRelationEffect(s.narrative,{actor:"noah",action:"boundary",key:"no-romance-now",value:false});
  n=N.R.applyRelationEffect(n,{actor:"noah",action:"conflict",key:"missed-meeting",value:true});s={...s,narrative:n};render();
 });
 assert.match(await page.locator(".relation-notice").textContent(),/désaccord reste à résoudre/);
 assert.equal(await page.evaluate(()=>N.R.relationView(s.narrative,"noah").mutual),true);
 assert.equal(await page.evaluate(()=>N.R.relationView(s.narrative,"lily").conflicts.length),0);
 assert.equal(await page.locator('[data-act="nPurpose:romantic"]').count(),0);
 await page.evaluate(raw=>{s=parseSave(raw);save();go("companion",true)},dueSnapshot);
 assert.equal(await page.evaluate(()=>relationNotice("noah")),"");
 // The shortcut now respects the accepted appointment's actual venue.
 await click("dialog");
 assert.equal(await page.evaluate(()=>route),"destination");
 assert.equal(await page.evaluate(()=>destinationId),"beach");
 const dateBalance=await page.evaluate(()=>s.coins);
 await click("nAttend:"+id);
 await click("nNext");
 const activeSave=await page.evaluate(()=>JSON.stringify(s.narrative));
 await page.reload();await click("continue");
 assert.equal(await page.evaluate(()=>route),"scene");
 assert.equal(await page.evaluate(()=>JSON.stringify(s.narrative)),activeSave);
 // Finish the real friendly date through its optional photo epilogue.
 for(let k=0;k<30;k++){const b=await page.evaluate(()=>N.E.currentBeat(N.catalog,s.narrative));if(b.terminal)break;await click(b.choices.length?"nChoice:talk":"nNext")}
 const terminalSnapshot=await page.evaluate(()=>JSON.stringify(s));
 await click("nPhotoAsk");
 assert.equal(await page.evaluate(()=>route),"photo");
 assert.match(await page.locator("main").textContent(),/Avec plaisir/);
 await click("back");assert.equal(await page.evaluate(()=>JSON.stringify(s)),terminalSnapshot);
 await click("nPhotoAsk");await click("photoFrame:2");
 await click("photoSave");
 assert.equal(await page.evaluate(()=>s.memories.at(-1).photo.frame),2);
 assert.equal(await page.evaluate(()=>s.memories.at(-1).photo.participants.join(",")),"noah");
 assert.equal(await page.evaluate(()=>N.validatePhotos(s)),true);

 assert.equal(await page.evaluate(()=>s.coins),dateBalance-50);
 assert.equal(await page.evaluate(id=>N.A.appointmentList(s.narrative).find(x=>x.id===id).status,id),"completed");
 // Only Noah has exchanged details, and only the beach activity is available for him.
 await click("nav:phone");await click("go:guide");
 await page.evaluate(()=>act("guVisit:atelier"));
 assert.equal(await page.locator('#destination-partner').count(),0);
 assert.equal(await page.locator('[data-act="destinationDate:atelier"]').count(),0);
 await page.evaluate(()=>act("guVisit:beach"));
 assert.deepEqual(await page.locator('#destination-partner option').evaluateAll(nodes=>nodes.map(x=>x.value)),["noah"]);
 await click("destinationDate:beach");
 assert.equal(await page.evaluate(()=>s.focus),"noah");
 assert.equal(await page.evaluate(()=>dateKeys()[dateIndex]),"beach");
 const saved=await page.evaluate(()=>JSON.stringify(s.narrative));
 const fullSave=await page.evaluate(()=>JSON.stringify(s));
 await page.evaluate(()=>{act("resetConfirm");act("importConfirm")});
 assert.equal(await page.evaluate(()=>JSON.stringify(s)),fullSave,"unconfirmed replacements have no effect");
 assert.ok(await page.evaluate(()=>{const broken=JSON.parse(JSON.stringify(s));broken.narrative.history[0].choices[0].id="invalid";try{previewImport(JSON.stringify(broken));return false}catch{return true}}));
 assert.equal(await page.evaluate(()=>JSON.stringify(s)),fullSave,"invalid import preserves current state");
 await page.reload();await page.locator('[data-act="continue"]').waitFor();await click("continue");
 assert.equal(await page.evaluate(()=>JSON.stringify(s.narrative)),saved);
 // Replay the remaining opening routes in isolated fresh test saves.
 for(const branch of [{choice:"town",route:"guide",loc:"books",scene:"first.lily.day",actor:"lily",answer:"books",period:0},{choice:"home",route:"apartment",loc:"beach",scene:"first.esteban.beach",actor:"esteban",answer:"art",period:0},{choice:"home",route:"apartment",loc:"restaurant",scene:"first.raven.evening",actor:"raven",answer:"music",period:2}]){
  await page.evaluate(()=>localStorage.removeItem(SAVE_KEY));
  await page.reload();await click("new");await click("gender:f");await click("go:custom");await click("start");
  await complete(branch.choice);
  assert.equal(await page.evaluate(()=>route),branch.route);
  await page.reload();await click("continue");
  assert.equal(await page.evaluate(()=>route),branch.route);
  assert.deepEqual(await page.evaluate(()=>s.narrative.met),[]);
  await click("nav:encounters");await click("choose:"+branch.actor);
  if(branch.actor==="raven"){
   const snapshot=await page.evaluate(()=>JSON.stringify(s));
   await click("dialog");
   assert.match(await page.locator("#modal").textContent(),/Rencontre indisponible/);
   assert.match(await page.locator("#modal").textContent(),/The Raven/);
   assert.match(await page.locator("#modal").textContent(),/Soirée/i);
   await page.locator('#modal [data-act="closeModal"]').click();
   assert.equal(await page.evaluate(()=>JSON.stringify(s)),snapshot);
  }
  while(await page.evaluate(()=>s.period)<branch.period)await advanceDay();
  await click("dialog");
  assert.equal(await page.evaluate(()=>route),"destination");
  assert.equal(await page.evaluate(()=>destinationId),branch.loc);
  await click("nVisit:"+branch.loc+":"+branch.scene);
  assert.doesNotMatch(await page.locator("main .heading").textContent(),new RegExp(branch.actor,"i"));
  await click("nNext");
  assert.match(await page.locator(".speaker").textContent(),/^Inconnu(e)?$/);
  await click("nChoice:"+branch.answer);
  assert.equal((await page.locator(".speaker").textContent()).toLowerCase(),branch.actor);
  assert.deepEqual(await page.evaluate(()=>s.narrative.met),[]);
  await page.reload();await click("continue");
  await click("nFinish");
  assert.deepEqual(await page.evaluate(()=>s.narrative.met),[branch.actor]);
  assert.equal(await page.evaluate(actor=>N.R.relationView(s.narrative,actor).contact,branch.actor),false);
  assert.equal(await page.evaluate(()=>s.period),branch.period+1);
 }
 assert.deepEqual(errors,[]);
 console.log("Browser: actual onboarding, active scene reload, first meeting, contact gate, invitation, attendance, save reload passed");
}finally{await browser.close();await new Promise(r=>server.close(r))}
