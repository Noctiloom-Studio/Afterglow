import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {resolve,sep,extname} from "node:path";
import {chromium} from "playwright";
const root=resolve("."),mime={".html":"text/html",".css":"text/css",".mjs":"text/javascript",".js":"text/javascript",".json":"application/json",".webp":"image/webp",".png":"image/png",".svg":"image/svg+xml",".webmanifest":"application/manifest+json"};
const server=createServer(async(req,res)=>{try{const p=resolve(root,"."+decodeURIComponent(new URL(req.url,"http://localhost").pathname)),f=p===root?resolve(root,"index.html"):p;if(!f.startsWith(root+sep)){res.writeHead(403).end();return}res.writeHead(200,{"Content-Type":mime[extname(f)]||"application/octet-stream"}).end(await readFile(f))}catch{res.writeHead(404).end()}});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const url="http://127.0.0.1:"+server.address().port+"/",browser=await chromium.launch({headless:true});
import {seedNarrative} from "./narrative-browser-fixture.mjs";
import {mkdir,writeFile} from "node:fs/promises";
const sizes=[[320,568],[360,640],[390,844],[430,932],[844,390],[768,1024],[1024,768],[1366,768],[1920,1080]];
const failures=[],results=[];
await mkdir("qa-captures",{recursive:true});
try{
 for(const [width,height] of sizes){
  const label=width+"x"+height,page=await browser.newPage({viewport:{width,height},serviceWorkers:"block"}),errors=[];
  page.on("pageerror",e=>errors.push(String(e)));
  let beats=0,modals=0;
  async function click(action){
   const b=page.locator('[data-act="'+action+'"]:visible').first();
   await page.evaluate(()=>$("main").mobileTurn?.(-999));
   for(let p=0;p<30;p++){
    if(await b.count()){await b.click();return}
    const next=page.locator('.mobile-pager:not([hidden]) [data-act="page:1"]');
    if(!await next.count()||!await next.isEnabled())break;
    await next.click();
   }
   throw Error("missing "+action);
  }
  async function inspectBeat(){
   const beat=await page.evaluate(()=>N.E.currentBeat(N.catalog,s.narrative));
   await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(x=>x.decode().catch(()=>{})))});
   const expected=beat.terminal?["nFinish"]:beat.choices.length?beat.choices.map(x=>"nChoice:"+x.id):["nNext"];
   const data=await page.evaluate(()=>{
    const main=$("main"),app=$("app"),speech=main.querySelector(".speech p");
    const visible=e=>e&&e.getClientRects().length&&!e.closest("[hidden],.hidden");
    const rectInside=(r,b)=>r.left>=b.left-2&&r.right<=b.right+2&&r.top>=b.top-2&&r.bottom<=b.bottom+2;
    const issues=[],actions=new Set();
    if(!visible(speech))issues.push("new beat does not start on readable dialogue");
    const pages=main.querySelectorAll(".mobile-page").length||1;
    main.mobileTurn?.(-999);
    for(let i=0;i<pages;i++){
     if(i)main.mobileTurn?.(1);
     const area=main.querySelector(".mobile-page:not([hidden])")||main;
     for(const e of [app,main,area])if(e.dataset.overflow==="true"||e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2)issues.push("overflow "+(e.id||e.className));
     if(visible(speech)){
      const range=document.createRange();range.selectNodeContents(speech);
      for(const r of range.getClientRects())for(let p=speech;p&&p!==document.body;p=p.parentElement){
       if(/hidden|clip|auto|scroll/.test(getComputedStyle(p).overflow)&&!rectInside(r,p.getBoundingClientRect())){issues.push("clipped dialogue text");break}
      }
     }
     for(const e of main.querySelectorAll("button[data-act]")){
      if(!visible(e)||e.disabled)continue;
      const r=e.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
      if(!rectInside(r,main.getBoundingClientRect())||!e.contains(hit))issues.push("inaccessible "+e.dataset.act);
      if(!e.dataset.act.startsWith("page:"))actions.add(e.dataset.act);
     }
    }
    main.mobileTurn?.(-999);
    return {issues:[...new Set(issues)],actions:[...actions],text:speech?.textContent};
   });
   assert.equal(data.text,beat.text);
   assert.deepEqual(data.issues,[],label+" "+beat.title+" "+JSON.stringify(data.issues));
   for(const action of expected)assert.ok(data.actions.includes(action),label+" missing "+action);
   if(await page.evaluate(()=>s.narrative.active.context.kind!=="prologue"))assert.ok(data.actions.includes("nCancel"));
   beats++;
   return beat;
  }
  async function complete(choice){
   for(let i=0;i<30;i++){
    const b=await inspectBeat();
    if(b.terminal){await click("nFinish");return}
    await click(b.choices.length?"nChoice:"+choice:"nNext");
   }throw Error("scene did not end");
  }
  try{
   await page.goto(url);await page.locator('[data-act="new"]').waitFor();
   await click("new");await click("gender:f");await click("go:custom");await click("start");
   await complete("coffee");
   const base=await page.evaluate(()=>JSON.stringify(s));
   for(const scenario of [
    {loc:"cafe",id:"first.noah.morning",period:0,choice:"coffee"},
    {loc:"beach",id:"first.esteban.beach",period:0,choice:"art"},
    {loc:"books",id:"first.lily.day",period:0,choice:"books"},
    {loc:"restaurant",id:"first.raven.evening",period:2,choice:"music"}
   ]){
    await page.evaluate(({base,scenario})=>{
     s=parseSave(base);while(s.period<scenario.period)s=N.tick(s,"work");
     s=N.visit(s,scenario.loc,scenario.id);save();go("dialog",true);
    },{base,scenario});
    await click("nNext");
    await inspectBeat();
    if(width===390||height===390)await page.screenshot({path:"qa-captures/"+label+"-"+scenario.id+".png"});
    await click("nChoice:"+scenario.choice);
    const snapshot=await page.evaluate(()=>JSON.stringify(s.narrative.active));
    await page.reload();
    // The title is rendered asynchronously after the narrative module and save load.
    // Wait for the actual Continue control, not a fixed delay or a count on an empty DOM.
    await page.locator('[data-act="continue"]').waitFor({state:"visible"});
    await click("continue");
    assert.equal(await page.evaluate(()=>JSON.stringify(s.narrative.active)),snapshot);
    await complete(scenario.choice);
   }
   await page.evaluate(()=>localStorage.removeItem(SAVE_KEY));await page.reload();
   await seedNarrative(page,{activeDate:true});
   const balance=await page.evaluate(()=>s.coins);
   await complete("talk");
   assert.equal(await page.evaluate(()=>s.coins),balance-50);
   assert.equal(await page.evaluate(()=>N.A.appointmentList(s.narrative).at(-1).status),"completed");
   await page.evaluate(()=>go("settings",true));
   const snapshot=await page.evaluate(()=>JSON.stringify(s));
   await click("reset");
   const modal=page.locator('#modal [role="dialog"]');await modal.waitFor();
   const geometry=await modal.evaluate(e=>{
    const a=$("app").getBoundingClientRect(),b=e.getBoundingClientRect();
    const inside=r=>r.left>=a.left-2&&r.right<=a.right+2&&r.top>=a.top-2&&r.bottom<=a.bottom+2;
    return {inside:inside(b),overflow:e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2,buttons:[...e.querySelectorAll("button")].every(x=>{const r=x.getBoundingClientRect();return inside(r)&&x.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}),inert:["header","main","nav"].every(id=>$(id).inert),focus:e.contains(document.activeElement)};
   });
   assert.deepEqual(geometry,{inside:true,overflow:false,buttons:true,inert:true,focus:true});
   await page.keyboard.press("Tab");assert.ok(await modal.evaluate(e=>e.contains(document.activeElement)));
   await page.keyboard.press("Escape");assert.equal(await modal.count(),0);
   assert.equal(await page.evaluate(()=>JSON.stringify(s)),snapshot);
   assert.equal(await page.evaluate(()=>["header","main","nav"].some(id=>$(id).inert)),false);
   modals++;
   assert.deepEqual(errors,[]);results.push({label,beats,modals});
   console.log(label+" "+beats+" active beats, "+modals+" modal checked");
  }catch(e){failures.push({label,error:String(e),errors})}finally{await page.close()}
 }
}finally{await browser.close();await new Promise(r=>server.close(r));await writeFile("qa-captures/active-story-audit.json",JSON.stringify({results,failures},null,2))}
console.log(JSON.stringify({results,failures},null,2));assert.equal(failures.length,0,"Active story viewport audit failed");
