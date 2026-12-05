import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {resolve,sep,extname} from "node:path";
import {chromium} from "playwright";
const root=resolve("."),mime={".html":"text/html",".css":"text/css",".mjs":"text/javascript",".js":"text/javascript",".json":"application/json",".webp":"image/webp",".png":"image/png",".svg":"image/svg+xml",".webmanifest":"application/manifest+json"};
const server=createServer(async(req,res)=>{try{const p=resolve(root,"."+decodeURIComponent(new URL(req.url,"http://localhost").pathname)),f=p===root?resolve(root,"index.html"):p;if(!f.startsWith(root+sep)){res.writeHead(403).end();return}res.writeHead(200,{"Content-Type":mime[extname(f)]||"application/octet-stream"}).end(await readFile(f))}catch{res.writeHead(404).end()}});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const url="http://127.0.0.1:"+server.address().port+"/",browser=await chromium.launch({headless:true});
import {mkdir,writeFile} from "node:fs/promises";
// One continuous save. No synthetic relationship, clock or message state.
const actors=[
 {actor:"esteban",first:"studio",answer:"art",activity:"photo-walk"},
 {actor:"raven",first:"evening",answer:"music",activity:"sunset-raven"},
 {actor:"noah",first:"morning",answer:"coffee",activity:"seaside-break"},
 {actor:"lily",first:"day",answer:"books",activity:"reading-walk"}
];
const milestones=[],failures=[];
await mkdir("qa-captures",{recursive:true});
const page=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:"block"}),errors=[];
page.on("pageerror",e=>errors.push(String(e)));
let phase="onboarding",actor="esteban",activity="photo-walk";
function selectSpec(k){const spec=actors.find(a=>a.actor===k);actor=k;activity=spec.activity}
  async function click(action){
   await page.waitForFunction(()=>N!==null);
   const button=page.locator('[data-act="'+action+'"]:visible').first();
   await page.evaluate(()=>$("main").mobileTurn?.(-999));
   for(let p=0;p<100;p++){
    if(await button.count()){assert.ok(await button.isEnabled(),"disabled "+action);await button.click();return}
    const next=page.locator('.mobile-pager:not([hidden]) [data-act="page:1"]');
    if(!await next.count()||!await next.isEnabled())break;
    await next.click();
   }
   throw Error("missing "+action+" on "+await page.evaluate(()=>route));
  }
  const clock=()=>page.evaluate(()=>({day:s.day,period:s.period,slot:N.W.worldSlot(s.day,s.period),coins:s.coins,slept:s.sleptDay,workCount:N.workCount(s),reward:N.workReward(s)}));
  const relation=()=>page.evaluate(actor=>N.R.relationView(s.narrative,actor),actor);
  const aps=()=>page.evaluate(()=>N.A.appointmentList(s.narrative));
  async function checkState(){
   const data=await page.evaluate(()=>{
    N.validateNarrative(s.narrative,s.day,s.period);
    return {slots:N.A.appointmentList(s.narrative).filter(a=>a.status==="accepted").map(a=>a.slot),coins:s.coins,history:s.narrative.history.filter(h=>h.context.kind!=="prologue"&&h.context.kind!=="message").map(h=>h.slot)};
   });
   assert.equal(new Set(data.slots).size,data.slots.length,"double booking");
   assert.equal(new Set(data.history).size,data.history.length,"two physical scenes in one slot");
   assert.ok(Number.isSafeInteger(data.coins)&&data.coins>=0);
  }
  async function selectActor(){
   await click("nav:encounters");await click("choose:"+actor);
   assert.equal(await page.evaluate(()=>s.focus),actor);
  }
  async function advance(){
   const before=await clock();
   assert.ok(!(await aps()).some(a=>a.status==="accepted"&&a.slot===before.slot),"must attend accepted date instead of skipping it");
   const rest=before.workCount>=2||(before.slept!==before.day&&(before.period===1||before.period===3));
   await click(rest?"nav:companion":"nav:me");await click(rest?"sleep":"work");
   const after=await clock();assert.equal(after.slot,before.slot+1);
   assert.equal(after.coins,before.coins+(rest?0:before.reward));if(rest)assert.equal(after.slept,before.day);
  }
  async function complete(choice){
   for(let i=0;i<30;i++){
    const b=await page.evaluate(()=>N.E.currentBeat(N.catalog,s.narrative));
    if(b.terminal){await click("nFinish");return}
    if(b.choices.length)assert.ok(b.choices.some(c=>c.id===choice),"unknown choice "+choice);
    await click(b.choices.length?"nChoice:"+choice:"nNext");
   }throw Error("scene did not end");
  }
  async function travel(loc){
   await click("nav:phone");await click("go:guide");
   if(!await page.evaluate(()=>guList))await click("guView");
   if(await page.locator("#gu-category").inputValue()!=="all")await page.locator("#gu-category").selectOption("all");
   while(await page.locator('[data-act="guPage:-1"]').isEnabled())await click("guPage:-1");
   for(let i=0;i<30;i++){
    if(await page.locator('[data-act="guSelect:'+loc+'"]:visible').count()){
     await click("guSelect:"+loc);await click("guVisit:"+loc);
     assert.equal(await page.evaluate(()=>destinationId),loc);return;
    }
    if(!await page.locator('[data-act="guPage:1"]').isEnabled())break;
    await click("guPage:1");
   }throw Error("unreachable destination "+loc);
  }
  async function visit(id,choice){
   phase=id;
   let candidate=null;
   for(let i=0;i<112;i++){
    candidate=await page.evaluate(id=>{
     if(N.activityBlock(s,N.ECONOMY.talk))return null;
     const def=N.catalog.find(x=>x.id===id);
     for(const loc of def.locations)if(N.W.worldCandidates(N.catalog,s.narrative,{loc,...N.now(s)}).some(x=>x.scene.id===id))return loc;
     return null;
    },id);
    if(candidate)break;await advance();
   }
   assert.ok(candidate,"unreachable authored scene "+id);
   const before=await clock();
   const price=await page.evaluate(({candidate,id})=>N.sceneCost(N.W.worldCandidates(N.catalog,s.narrative,{loc:candidate,...N.now(s)}).find(x=>x.scene.id===id).context),{candidate,id});
   await travel(candidate);
   await click("nVisit:"+candidate+":"+id);
   assert.equal(await page.evaluate(()=>s.narrative.active?.scene),id);
   await complete(choice);
   const after=await clock();
   assert.equal(after.slot,before.slot+1);assert.equal(after.coins,before.coins-price);
   assert.ok(await page.evaluate(id=>s.narrative.history.some(h=>h.scene===id),id));
   milestones.push({id,choice,day:before.day,period:before.period});
  }
  async function declineIncoming(){
   const pending=(await aps()).filter(a=>a.partner===actor&&a.status==="proposed"&&a.responder==="player");
   for(const a of pending){
    await click("nav:phone");await click("go:messages");await click("msg:"+actor);
    await click("nRespond:"+a.id+":decline");
    assert.equal((await aps()).find(x=>x.id===a.id).status,"declined");
   }
  }
  async function date(purpose,choice="talk",expectedScene=null){
   phase="date."+purpose;
   let invited=null;
   for(let i=0;i<28;i++){
    await declineIncoming();await selectActor();await click("go:dates");
    const index=await page.evaluate(activity=>N.A.activityList().filter(a=>a.partner===s.focus).findIndex(a=>a.id===activity),activity);
    assert.ok(index>=0);await click("datePick:"+index);
    await click("nPurpose:"+purpose);
    const invite=page.locator('[data-act^="nInvite:'+activity+':"][data-act$=":'+purpose+'"]').first();
    if(await invite.count()){
     const action=await invite.getAttribute("data-act");
     const before=await clock();await click(action);
     invited=(await aps()).at(-1);assert.equal(invited.purpose,purpose);assert.equal(invited.status,"proposed");
     assert.equal((await clock()).coins,before.coins,"no payment at invitation");
     break;
    }
    await advance();
   }
   assert.ok(invited,"no compatible invitation");
   let appointment=invited;
   for(let i=0;i<32;i++){
    appointment=(await aps()).find(a=>a.id===invited.id);
    if(appointment.status==="proposed"&&appointment.responder==="player"){
     await click("nav:phone");await click("go:messages");await click("msg:"+actor);
     await click("nRespond:"+appointment.id+":accept");
     appointment=(await aps()).find(a=>a.id===invited.id);
    }
    assert.ok(["proposed","accepted"].includes(appointment.status),"invitation "+appointment.status);
    if(appointment.status==="accepted"&&appointment.slot===(await clock()).slot)break;
    await advance();
   }
   assert.equal(appointment.status,"accepted");assert.equal(appointment.slot,(await clock()).slot);
   await click("nav:phone");await click("go:messages");await click("msg:"+actor);
   assert.equal(await page.evaluate(actor=>N.M.unreadCount(s.narrative,actor),actor),0);
   assert.ok(await page.evaluate(({actor,id})=>N.M.thread(s.narrative,actor).some(m=>m.appointmentId===id&&m.from===actor),{actor,id:appointment.id}));
   await click("nav:phone");await click("go:agenda");
   const before=await clock();await click("nAttend:"+appointment.id);
   assert.equal(await page.evaluate(()=>s.narrative.active?.context.appointmentId),appointment.id);
   assert.equal((await clock()).coins,before.coins);
   if(expectedScene)assert.equal(await page.evaluate(()=>s.narrative.active?.scene),expectedScene);
   await complete(choice);const after=await clock();
   assert.equal(after.slot,before.slot+1);assert.equal(after.coins,before.coins-(purpose==="romantic"?80:50));
   assert.equal((await aps()).find(a=>a.id===appointment.id).status,"completed");
   milestones.push({id:phase,actor,activity,day:before.day,period:before.period});await checkState();
  }
  async function restore(raw){
   await page.evaluate(raw=>localStorage.setItem(SAVE_KEY,raw),raw);
   await page.reload();await page.locator('[data-act="continue"]').waitFor({state:"visible"});await click("continue");
   assert.deepEqual(JSON.parse(await page.evaluate(()=>JSON.stringify(s.narrative))),JSON.parse(raw).narrative);
  }

 async function readThread(k){
  await click("nav:phone");await click("go:messages");await click("msg:"+k);
  assert.equal(await page.evaluate(()=>s.focus),k);
  assert.equal(await page.evaluate(k=>N.M.unreadCount(s.narrative,k),k),0);
 }
 async function allRelations(){return page.evaluate(()=>s.narrative.relations)}
 async function memory(k,key){return page.evaluate(async({k,key})=>(await import("/src/narrative/memory.mjs")).latestMemory(s.narrative,k,key),{k,key})}
 async function tension(from,to){return page.evaluate(async({from,to})=>(await import("/src/narrative/social.mjs")).socialView(s.narrative,from,to).tension,{from,to})}
 async function invitePair(){
  phase="competing invitations";
  let pair=null;
  for(let n=0;n<28;n++){
   for(const spec of actors){selectSpec(spec.actor);await declineIncoming()}
   pair=await page.evaluate(actors=>{
    const slot=t=>N.W.worldSlot(t.day,t.period),now=N.now(s);
    const options=actors.map(a=>({...a,slots:N.A.nextOptions(s.narrative,a.activity,"friendly",now,{limit:7}).filter(t=>N.M.canReceiveInvitationReply(a.actor,now,t)).slice(0,3)}));
    for(let i=0;i<options.length;i++)for(let j=i+1;j<options.length;j++){
     const a=options[i],b=options[j],t=a.slots.find(t=>b.slots.some(v=>slot(v)===slot(t)));
     if(t)return {a:a.actor,b:b.actor,t};
    }return null;
   },actors);
   if(pair)break;await advance();
  }
  assert.ok(pair,"no shared invitation slot in next week");
  const original=await clock(),ids=[];
  for(const k of [pair.a,pair.b]){
   selectSpec(k);await selectActor();await click("go:dates");
   const index=await page.evaluate(activity=>N.A.activityList().filter(a=>a.partner===s.focus).findIndex(a=>a.id===activity),activity);
   await click("datePick:"+index);await click("nPurpose:friendly");
   const slotIndex=await page.evaluate(({activity,t})=>N.A.nextOptions(s.narrative,activity,"friendly",N.now(s),{limit:7}).filter(v=>N.M.canReceiveInvitationReply(s.focus,N.now(s),v)).slice(0,3).findIndex(v=>v.day===t.day&&v.period===t.period),{activity,t:pair.t});
   assert.ok(slotIndex>=0);await click("nSlot:"+slotIndex);
   const other=k===pair.a?pair.b:pair.a;
   const before=await page.evaluate(other=>N.M.thread(s.narrative,other),other);
   await click("nInvite:"+activity+":"+pair.t.day+":"+pair.t.period+":friendly");
   assert.deepEqual(await page.evaluate(other=>N.M.thread(s.narrative,other),other),before,"sending invitation must not alter another thread");
   const ap=(await aps()).at(-1);assert.equal(ap.partner,k);assert.equal(ap.status,"proposed");ids.push(ap.id);
  }
  assert.deepEqual(await clock(),original);
  const proposed=(await aps()).filter(a=>ids.includes(a.id));assert.equal(proposed.length,2);assert.equal(proposed[0].slot,proposed[1].slot);
  let checkedConflict=false;
  for(let i=0;i<56;i++){
   await checkState();
   const entries=(await aps()).filter(a=>ids.includes(a.id));
   if(entries.some(a=>a.history.some(h=>h.reason==="counter")||a.status==="declined"))checkedConflict=true;
   if(entries.every(a=>["completed","declined","expired","cancelled","missed"].includes(a.status)))break;
   const now=await clock();
   const actualDue=entries.find(a=>a.status==="accepted"&&a.slot===now.slot);
   if(actualDue){
    await readThread(actualDue.partner);await click("nav:phone");await click("go:agenda");
    await click("nAttend:"+actualDue.id);await complete("talk");
    assert.equal((await aps()).find(a=>a.id===actualDue.id).status,"completed");
    assert.equal((await clock()).coins,now.coins-50);continue;
   }
   for(const ap of entries.filter(a=>a.status==="proposed"&&a.responder==="player")){
    checkedConflict=true;
    const available=await page.evaluate(ap=>N.A.checkAvailability(s.narrative,ap.activity,ap.purpose,ap,{exclude:ap.id}).ok,ap);
    await readThread(ap.partner);await click("nRespond:"+ap.id+":"+(available?"accept":"decline"));
   }
   await advance();
  }
  const done=(await aps()).filter(a=>ids.includes(a.id));
  assert.ok(checkedConflict,"collision must produce an alternative or refusal");
  assert.ok(done.some(a=>a.status==="completed"),"at least one invitation attended");
  assert.ok(done.every(a=>["completed","declined","expired","cancelled"].includes(a.status)),"unresolved or missed competition");
  milestones.push({id:phase,partners:[pair.a,pair.b],requested:pair.t,outcomes:done.map(a=>({partner:a.partner,status:a.status,slot:a.slot,history:a.history}))});
 }
 try{
  await page.goto(url);await page.locator('[data-act="new"]').waitFor();await click("new");await click("gender:f");await click("go:custom");await click("start");
  await complete("home");assert.equal((await clock()).coins,300);
  await complete("art");
  for(const spec of actors){
   selectSpec(spec.actor);if(actor!=="esteban")await visit("first."+actor+"."+spec.first,spec.answer);await visit("return."+actor+".contact","contact");assert.equal((await relation()).contact,true);
  }
  assert.deepEqual((await page.evaluate(()=>s.narrative.met)).sort(),actors.map(a=>a.actor).sort());
  await click("nav:phone");await click("go:contacts");assert.equal(await page.locator(".contact-entry").count(),4);
  await invitePair();
  for(const spec of actors){
   selectSpec(spec.actor);
   if(!(await aps()).some(a=>a.partner===actor&&a.activity===activity&&a.status==="completed"))await date("friendly");
   await visit("arc."+actor+".close","yes");
  }
  for(const k of ["esteban","raven","noah","lily"]){
   selectSpec(k);await visit("arc."+actor+".confidence","listen");
   assert.ok(await page.evaluate(actor=>s.narrative.knowledge.player.includes("arc."+actor+".confidence"),actor));
   assert.ok(await page.evaluate(actor=>keys.filter(k=>k!==actor).every(k=>!s.narrative.knowledge[k].includes("arc."+actor+".confidence")),actor));
   const other=await allRelations();
   await visit("arc."+actor+".intent",["esteban","raven"].includes(k)?"romance":"friend");
   const after=await allRelations();for(const name of Object.keys(other).filter(n=>n!==k))assert.deepEqual(after[name],other[name],"intent changed another relationship");
  }
  assert.equal((await allRelations()).esteban.playerIntent,"romantic");assert.equal((await allRelations()).raven.playerIntent,"romantic");
  assert.equal((await allRelations()).noah.playerIntent,"friendly");assert.equal((await allRelations()).lily.playerIntent,"friendly");
  selectSpec("esteban");await date("romantic");await visit("arc.esteban.commit","yes");
  selectSpec("raven");await date("romantic");await visit("arc.raven.commit","yes");
  // Both authored commitment choices explicitly accept non-exclusivity.
  assert.equal(await page.evaluate(()=>N.R.agreementMode(s.narrative,'esteban')),'nonexclusive');
  assert.equal(await page.evaluate(()=>N.R.agreementMode(s.narrative,'raven')),'nonexclusive');
  assert.equal((await allRelations()).esteban.bond,"couple");assert.equal((await allRelations()).raven.bond,"couple");
  const beforeGroup=await allRelations();
  await visit("social.bar.deadline","space");assert.equal(await tension("raven","esteban"),4);assert.equal(await tension("esteban","raven"),2);
  assert.deepEqual(await allRelations(),beforeGroup);
  actor="raven";activity="studio-visit";
  await date("friendly","quiet","date.studio-visit.strained");
  assert.equal((await memory("esteban","atelier-visit")).value,"time-with-raven");
  assert.equal((await memory("raven","atelier-visit")).value,"time-with-raven");
  for(const k of ["noah","lily"])assert.equal(await memory(k,"atelier-visit"),null);
  assert.deepEqual(await allRelations(),beforeGroup);
  await visit("social.bar.repair","space");assert.equal(await tension("raven","esteban"),0);assert.equal(await tension("esteban","raven"),0);
  await visit("social.bar.trio","music");
  for(const k of ["raven","noah","lily"])assert.equal((await memory(k,"bar-idea")).value,"music-and-texts");
  assert.equal(await memory("esteban","bar-idea"),null);
  await click("nav:phone");await click("go:notes");
  for(const k of ["raven","noah","lily","esteban"]){
   await click("journalFilter:"+k);
   const text=await page.locator(".note-entry").allTextContents();
   assert.equal(text.filter(t=>t.includes("Une soirée qui se prépare")).length,k==="esteban"?0:1,"journal trio filter "+k);
  }
  selectSpec("raven");await visit("social.raven.shared-moment.nonexclusive","other");
  assert.equal((await memory("raven","shared-moment-feeling")).value,"uneasy");
  for(const k of ["esteban","noah","lily"])assert.equal(await memory(k,"shared-moment-feeling"),null);
  assert.deepEqual(await allRelations(),beforeGroup);
  await visit("social.raven.shared-moment-feelings","listen");
  assert.equal((await memory("raven","shared-moment-feeling")).value,"heard");
  assert.deepEqual(await allRelations(),beforeGroup);
  selectSpec("esteban");await visit("arc.esteban.separate-couple","end");
  assert.equal((await allRelations()).esteban.bond,"none");assert.equal((await allRelations()).raven.bond,"couple");
  while((await clock()).day<28)await advance();
  for(const k of ["esteban","raven","noah","lily"])await readThread(k);
  await checkState();await restore(await page.evaluate(()=>JSON.stringify(s)));
  await checkState();assert.equal((await allRelations()).raven.bond,"couple");assert.equal((await allRelations()).esteban.bond,"none");
  assert.deepEqual(errors,[]);
  console.log("Continuous multi-contact session passed",await clock());
 }catch(e){failures.push({phase,actor,error:String(e),errors})}
 finally{const final=await clock().catch(()=>null);await page.close();await browser.close();await new Promise(r=>server.close(r));await writeFile("qa-captures/multi-contact-audit.json",JSON.stringify({milestones,failures,final},null,2))}
 console.log(JSON.stringify({milestones,failures},null,2));assert.deepEqual(failures,[],"Multi-contact browser audit failed");
