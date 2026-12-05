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
// Four independent, ordinary saves. All story choices, invitations, attendance,
// travel and time advancement use actual UI controls. Engine reads only locate
// eligible scenes; an earlier earned save is restored for alternative choices.
const actors=[
 {actor:"esteban",first:"studio",answer:"art",activity:"photo-walk"},
 {actor:"raven",first:"evening",answer:"music",activity:"sunset-raven"},
 {actor:"noah",first:"morning",answer:"coffee",activity:"seaside-break"},
 {actor:"lily",first:"day",answer:"books",activity:"reading-walk"}
];
const results=[],failures=[];
await mkdir("qa-captures",{recursive:true});
try{
 for(const spec of actors){
  const {actor,first,answer,activity}=spec,arc="arc."+actor;
  const page=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:"block"}),errors=[],milestones=[];
  page.on("pageerror",e=>errors.push(String(e)));
  let phase="onboarding";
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
  const aps=()=>page.evaluate(actor=>N.A.appointmentList(s.narrative).filter(a=>a.partner===actor),actor);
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
   const before=await clock();await travel(candidate);
   await click("nVisit:"+candidate+":"+id);
   assert.equal(await page.evaluate(()=>s.narrative.active?.scene),id);
   await complete(choice);
   const after=await clock();
   assert.equal(after.slot,before.slot+1);assert.equal(after.coins,before.coins-20);
   assert.ok(await page.evaluate(id=>s.narrative.history.some(h=>h.scene===id),id));
   milestones.push({id,choice,day:before.day,period:before.period});
  }
  async function declineIncoming(){
   const pending=(await aps()).filter(a=>a.status==="proposed"&&a.responder==="player");
   for(const a of pending){
    await click("nav:phone");await click("go:messages");await click("msg:"+actor);
    await click("nRespond:"+a.id+":decline");
    assert.equal((await aps()).find(x=>x.id===a.id).status,"declined");
   }
  }
  async function date(purpose){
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
   await complete("talk");const after=await clock();
   assert.equal(after.slot,before.slot+1);assert.equal(after.coins,before.coins-(purpose==="romantic"?80:50));
   assert.equal((await aps()).find(a=>a.id===appointment.id).status,"completed");
   milestones.push({id:phase,day:before.day,period:before.period});
  }
  async function restore(raw){
   await page.evaluate(raw=>localStorage.setItem(SAVE_KEY,raw),raw);
   await page.reload();await page.locator('[data-act="continue"]').waitFor({state:"visible"});await click("continue");
   assert.deepEqual(JSON.parse(await page.evaluate(()=>JSON.stringify(s.narrative))),JSON.parse(raw).narrative);
  }
  try{
   await page.goto(url);await page.locator('[data-act="new"]').waitFor();
   await click("new");await click("gender:f");await click("go:custom");await click("start");
   await complete(({esteban:"home",raven:"music",noah:"coffee",lily:"town"})[actor]);
   assert.equal((await clock()).coins,300);
   await complete(answer);
   await visit("return."+actor+".contact","contact");
   assert.equal((await relation()).contact,true);
   await date("friendly");
   await visit(arc+".close","yes");assert.equal((await relation()).stage,"close");
   await visit(arc+".project","support");
   assert.ok(await page.evaluate(actor=>N.P.visibleArc(s.narrative,actor,s.day),actor));
   await visit(arc+".confidence","listen");
   assert.ok(await page.evaluate(arc=>s.narrative.knowledge.player.includes(arc+".confidence"),arc));
   assert.ok(await page.evaluate(({actor,arc})=>keys.filter(k=>k!==actor).every(k=>!s.narrative.knowledge[k].includes(arc+".confidence")),{actor,arc}));
   const fork=await page.evaluate(()=>JSON.stringify(s));
   await visit(arc+".intent","friend");
   assert.equal((await relation()).playerIntent,"friendly");assert.equal((await relation()).scores.attraction,0);
   await selectActor();await click("go:dates");
   assert.equal(await page.locator('[data-act="nPurpose:romantic"]').count(),0);
   await restore(fork);
   await visit(arc+".intent","romance");
   assert.equal((await relation()).stage,"approach");assert.equal((await relation()).scores.attraction,5);
   await date("romantic");
   await visit(arc+".commit","yes");assert.equal((await relation()).stage,"couple");
   assert.equal((await relation()).agreement,"nonexclusive");
   await visit(arc+".update-1","support");
   await visit(arc+".update-2","support");
   assert.equal(await page.evaluate(actor=>N.P.visibleArc(s.narrative,actor,s.day).stage,actor),2);
   await visit(arc+".deep","yes");assert.equal((await relation()).stage,"deep");
   await restore(await page.evaluate(()=>JSON.stringify(s)));
   assert.equal((await relation()).stage,"deep");
   await visit(arc+".result","congrats");
   assert.equal(await page.evaluate(actor=>N.P.visibleArc(s.narrative,actor,s.day).stage,actor),3);
   await visit(arc+".separate-deep","end");
   assert.equal((await relation()).bond,"none");assert.equal((await relation()).stage,"close");
   assert.ok(await page.evaluate(arc=>s.narrative.knowledge.player.includes(arc+".separated"),arc));
   await selectActor();await click("go:dates");
   assert.equal(await page.locator('[data-act="nPurpose:romantic"]').count(),0);
   await restore(await page.evaluate(()=>JSON.stringify(s)));
   assert.equal((await relation()).bond,"none");
   // One end-to-end UI re-entry in addition to the four complete engine paths.
   if(actor==="noah"){
    await visit(arc+".reconnect","friend");
    assert.equal((await relation()).playerIntent,"friendly");
    await date("friendly");
    await visit(arc+".reconsider-friendship","romance");
    assert.equal((await relation()).stage,"approach");
    await date("romantic");
    await visit(arc+".commit","exclusive");
    assert.equal((await relation()).agreement,"exclusive");
    await restore(await page.evaluate(()=>JSON.stringify(s)));
    assert.equal((await relation()).bond,"couple");
   }
   assert.deepEqual(errors,[]);
   results.push({actor,milestones,final:await clock()});console.log(actor+" friendship, romance, project, separation and reload passed");
  }catch(e){failures.push({actor,phase,error:String(e),errors,milestones});}finally{await page.close()}
 }
}finally{await browser.close();await new Promise(r=>server.close(r));await writeFile("qa-captures/deep-arcs-audit.json",JSON.stringify({results,failures},null,2))}
console.log(JSON.stringify({results,failures},null,2));
assert.equal(results.length,4);assert.deepEqual(failures,[],"Deep browser arcs failed");
