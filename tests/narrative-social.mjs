import assert from "node:assert/strict";
import * as E from "../src/narrative/engine.mjs";
import * as S from "../src/narrative/social.mjs";
import * as W from "../src/narrative/world.mjs";
import * as M from "../src/narrative/memory.mjs";
import {applyRelationEffect,relationView} from "../src/narrative/relations.mjs";
import {openingScenes} from "../src/narrative/opening.mjs";
import {memoryScenes} from "../src/narrative/memory-scenes.mjs";
import {socialScenes} from "../src/narrative/social-scenes.mjs";
const C=[...openingScenes,...memoryScenes,...socialScenes];
assert.equal(E.validateCatalog(C),true);
const ctx=(kind,loc,period,partner=null,participants=partner?[partner]:[],day=1)=>({kind,loc,period,partner,participants,day});
const play=(s,c,id,answers=[])=>{let a=E.beginScene(C,s,c,id),i=0;while(!E.currentBeat(C,a).terminal){const b=E.currentBeat(C,a);a=E.advanceScene(C,a,b.choices.length?answers[i++]:null)}assert.equal(i,answers.length);return E.finishScene(C,a)};
const initial=play(E.createNarrativeState(),ctx("prologue","apartment",0),"prologue.arrival",["home"]);
let raven=play(initial,ctx("first","restaurant",2,"raven"),"first.raven.evening",["music"]);
raven=play(raven,ctx("talk","restaurant",2,"raven",undefined,2),"return.raven.contact",["contact"]);
const atelier=ctx("group","atelier",1,"raven",["esteban","raven"],6);
assert.equal(W.worldCandidates(C,raven,{loc:"atelier",day:6,period:1})[0].scene.id,"social.atelier.first");
assert.ok(!W.worldCandidates(C,raven,{loc:"atelier",day:4,period:1}).some(x=>x.scene.family==="atelier.visit"));
assert.equal(E.eligibleScenes(C,raven,{...atelier,participants:["raven"]}).length,0);
const active=E.beginScene(C,raven,atelier);
assert.equal(E.currentBeat(C,active).partner,"raven");
assert.equal(E.currentBeat(C,active).host,"esteban");
assert.deepEqual(E.currentBeat(C,active).participants,["esteban","raven"]);
assert.equal(S.socialView(E.cancelScene(active),"esteban","raven").rapport,0);
const art=play(raven,atelier,"social.atelier.first",["art"]);
assert.ok(art.met.includes("esteban"));
assert.equal(S.socialView(art,"esteban","raven").rapport,2);
assert.equal(S.socialView(art,"raven","esteban").rapport,2);
assert.equal(S.socialView(art,"esteban","raven").canon.romance,false);
assert.equal(M.latestMemory(art,"esteban","atelier-visit").value,"shared-art");
assert.equal(M.latestMemory(art,"raven","atelier-visit").value,"shared-art");
assert.equal(M.latestMemory(art,"lily","atelier-visit"),null);
assert.equal(M.latestMemory(art,"noah","atelier-visit"),null);
assert.equal(E.eligibleScenes(C,art,{...atelier,day:13}).filter(x=>x.family==="atelier.visit").length,0);
assert.equal(relationView(art,"esteban").stage,"known");
const privateVisit=play(raven,atelier,"social.atelier.first",["raven"]);
assert.equal(S.socialView(privateVisit,"esteban","raven").tension,0);
assert.equal(S.socialView(privateVisit,"esteban","raven").rapport,0);
assert.deepEqual(privateVisit.relations,art.relations);
const photo=play(raven,atelier,"social.atelier.first",["ask"]);
assert.equal(M.latestMemory(photo,"esteban","atelier-visit").value,"photo-discussed");
let known=play(raven,ctx("first","atelier",0,"esteban",undefined,3),"first.esteban.studio",["art"]);
known=play(known,ctx("talk","atelier",0,"esteban",undefined,4),"return.esteban.contact",["contact"]);
assert.equal(E.eligibleScenes(C,known,atelier)[0].id,"social.atelier.friendly");
const plan=play(known,ctx("talk","atelier",0,"esteban",undefined,5),"social.esteban.plan",["yes"]);
assert.equal(E.eligibleScenes(C,plan,atelier)[0].id,"social.atelier.expected");
const interested=applyRelationEffect(plan,{actor:"esteban",action:"intent",side:"npc",value:"romantic"});
assert.equal(E.eligibleScenes(C,interested,atelier)[0].id,"social.atelier.hesitant");
assert.equal(E.eligibleScenes(C,interested,atelier).filter(x=>x.family==="atelier.visit").length,1);
assert.throws(()=>E.beginScene(C,interested,atelier,"social.atelier.friendly"));
const tension=play(interested,atelier,"social.atelier.hesitant",["raven"]);
assert.equal(S.socialView(tension,"esteban","raven").tension,0);
assert.equal(M.latestMemory(tension,"raven","atelier-visit").value,"time-with-raven");
assert.equal(M.latestMemory(tension,"noah","atelier-visit"),null);
const follow=ctx("talk","atelier",0,"esteban",undefined,8);
assert.equal(E.eligibleScenes(C,tension,follow)[0].id,"social.esteban.followup");
const kept=play(tension,follow,"social.esteban.followup",["keep"]);
assert.equal(M.promisesOf(kept,"esteban",30)[0].status,"kept");
const released=play(tension,follow,"social.esteban.followup",["release"]);
assert.equal(M.promisesOf(released,"esteban",30)[0].status,"released");
const effect={type:"social",action:"adjust",from:"esteban",to:"raven",dimension:"tension",delta:5,reason:"test"};
const changed=S.applySocialEffect(initial,effect,atelier,"test","end");
assert.equal(S.socialView(changed,"esteban","raven").tension,5);
assert.equal(S.socialView(changed,"raven","esteban").tension,0);
assert.equal(S.socialView(initial,"esteban","raven").tension,0);
assert.equal(S.applySocialEffect(changed,effect,atelier,"test","end"),changed);
assert.ok(S.socialMatches(changed,{from:"esteban",to:"raven",test:"tensionAtLeast",value:5}));
assert.throws(()=>S.applySocialEffect(initial,effect,{...atelier,participants:["raven"]},"test","end"));
const broken=JSON.parse(JSON.stringify(C));broken.find(x=>x.id==="social.atelier.first").nodes["art-end"].effects.push({...effect,to:"lily"});
assert.throws(()=>E.validateCatalog(broken));
const both={...initial,met:["raven","noah","lily"]};
const cafe=ctx("group","cafe",0,"raven",["raven","noah"],3);
const friendly=play(both,cafe,"social.cafe.raven-noah",["support"]);
assert.equal(S.socialView(friendly,"raven","noah").rapport,2);
assert.equal(M.latestMemory(friendly,"lily","cafe-pause"),null);
const reading=play(both,ctx("group","cafe",1,"lily",["lily","noah"],3),"social.cafe.lily-noah",["help"]);
assert.equal(S.socialView(reading,"lily","noah").rapport,2);
const bar=ctx("group","restaurant",2,"lily",["raven","noah","lily"],6);
assert.ok(W.worldCandidates(C,both,{loc:"restaurant",day:6,period:2}).some(x=>x.scene.id==="social.bar.trio"));
const trio=play(both,bar,"social.bar.trio",["music"]);
for(const actor of ["raven","noah","lily"])assert.equal(M.latestMemory(trio,actor,"bar-idea").value,"music-and-texts");
assert.equal(M.latestMemory(trio,"esteban","bar-idea"),null);
assert.equal(E.eligibleScenes(C,both,{...bar,participants:["raven","lily"]}).length,0);
assert.equal(E.eligibleScenes(C,plan,ctx("talk","atelier",0,"esteban",undefined,6))[0].id,"social.esteban.review");
const normalReview=play(plan,ctx("talk","atelier",0,"esteban",undefined,6),"social.esteban.review",["keep"]);
assert.equal(M.promisesOf(normalReview,"esteban",20)[0].status,"kept");
assert.equal(E.eligibleScenes(C,normalReview,atelier)[0].id,"social.atelier.friendly");
const afterArt=play(plan,atelier,"social.atelier.expected",["art"]);
assert.equal(E.eligibleScenes(C,afterArt,follow)[0].id,"social.esteban.followup");
const afterPhoto=play(plan,atelier,"social.atelier.expected",["ask"]);
assert.equal(E.eligibleScenes(C,afterPhoto,follow)[0].id,"social.esteban.followup");
const barPair=ctx("group","restaurant",2,"esteban",["raven","esteban"],8);
assert.ok(W.worldCandidates(C,known,{loc:"restaurant",day:8,period:2}).some(x=>x.scene.id==="social.bar.deadline"));
assert.ok(!E.eligibleScenes(C,known,barPair).some(x=>x.id==="social.bar.repair"));
const disagreement=play(known,barPair,"social.bar.deadline",["space"]);
assert.equal(S.socialView(disagreement,"raven","esteban").tension,4);
assert.equal(S.socialView(disagreement,"esteban","raven").tension,2);
assert.deepEqual(disagreement.relations,known.relations);
const repair=play(disagreement,{...barPair,day:10},"social.bar.repair",["space"]);
assert.equal(S.socialView(repair,"raven","esteban").tension,0);
assert.equal(S.socialView(repair,"esteban","raven").tension,0);
assert.equal(repair.social.events.length,4);
const alternative=play(known,barPair,"social.bar.deadline",["option"]);
assert.ok(!E.eligibleScenes(C,alternative,{...barPair,day:10}).some(x=>x.id==="social.bar.repair"));
for(const scene of socialScenes)assert.ok(Array.from({length:7},(_,i)=>i+1).some(d=>scene.periods.some(p=>scene.locations.some(loc=>scene.participants.every(k=>W.availableAt(loc,d,p).includes(k))))),"no schedule: "+scene.id);
console.log("Social: directed links, 4 mutually exclusive atelier variants, witness isolation, promise follow-up, group/trio scenes and weekly reachability passed");

 // Same distinction during an unscheduled group encounter.
let bondedHost=applyRelationEffect(known,{actor:"esteban",action:"closeness",value:"close"});
bondedHost=applyRelationEffect(bondedHost,{actor:"esteban",action:"intent",side:"player",value:"romantic"});
bondedHost=applyRelationEffect(bondedHost,{actor:"esteban",action:"intent",side:"npc",value:"romantic"});
bondedHost=applyRelationEffect(bondedHost,{actor:"esteban",action:"commit"});
for(const mode of ["exclusive","nonexclusive"]){
 const state=applyRelationEffect(bondedHost,{actor:"esteban",action:"agreement",value:mode});
 assert.equal(E.eligibleScenes(C,state,atelier)[0].id,"social.atelier."+mode);
 assert.equal(E.eligibleScenes(C,state,atelier).filter(x=>x.family==="atelier.visit").length,1);
 for(const choice of ["art","raven","ask"]){
  const done=play(state,atelier,"social.atelier."+mode,[choice]);
  const reaction=M.latestMemory(done,"esteban","atelier-agreement-reaction");
  assert.equal(reaction.value,({art:"shared-joy",raven:"uneasy",ask:"photo-welcome"})[choice]);
  assert.deepEqual(done.relations,state.relations);
  for(const k of ["raven","noah","lily"])assert.equal(M.latestMemory(done,k,"atelier-agreement-reaction"),null);
  const ctx= {kind:"talk",loc:"atelier",day:8,period:1,partner:"esteban",participants:["esteban"]};
  const id="social.esteban.atelier-feelings";
  assert.equal(E.eligibleScenes(C,done,ctx).some(x=>x.id===id),choice==="raven");
  if(choice==="raven"){
   const wait=play(done,ctx,id,["later"]);assert.deepEqual(wait.relations,done.relations);assert.equal(M.latestMemory(wait,"esteban","atelier-agreement-reaction").value,"uneasy");
   const resolved=play(done,ctx,id,["listen"]);assert.deepEqual(resolved.relations,done.relations);assert.equal(M.latestMemory(resolved,"esteban","atelier-agreement-reaction").value,"heard");
   assert.equal(E.eligibleScenes(C,resolved,{...ctx,day:9}).some(x=>x.id===id),false);
  }
 }
}
console.log("Atelier agreement variants: all branches, private follow-up and existing relationship preserved");

// B10-R04 lot 4: additional group moments, same real-world cast and schedule.
// Only the partner expressing the feeling records it; no score or conflict.
for(const spec of [{"actor":"raven","base":"social.bar.trio","loc":"restaurant","participants":["raven","noah","lily"]},{"actor":"noah","base":"social.cafe.raven-noah","loc":"cafe","participants":["noah","raven"]},{"actor":"lily","base":"social.cafe.lily-noah","loc":"cafe","participants":["lily","noah"]}]){
 const {actor,base,loc,participants}=spec;
 let n={...initial,met:[...participants]};
 for(const [action,extra] of [["closeness",{value:"familiar"}],["closeness",{value:"close"}],["contact",{value:true}],["intent",{side:"player",value:"romantic"}],["intent",{side:"npc",value:"romantic"}],["commit",{}]])n=applyRelationEffect(n,{actor,action,...extra});
 const next=(state,id,start)=>{
  const def=C.find(x=>x.id===id);
  for(let i=0;i<56;i++){
   const time=W.advanceClock(start.day,start.period,i);
   for(const loc of def.locations){const found=W.worldCandidates(C,state,{loc,...time}).find(x=>x.scene.id===id);if(found)return found}
  }
  throw Error("unreachable "+id);
 };
 const prior=next(n,base,{day:2,period:0});
 const firstId="social."+actor+".shared-moment.";
 const choice=({raven:"music",noah:"support",lily:"help"})[actor];
 const groupDone=play(n,prior.context,base,[choice]),after=W.advanceClock(prior.context.day,prior.context.period,4);
 for(const mode of ["exclusive","nonexclusive"]){
  const state=applyRelationEffect(groupDone,{actor,action:"agreement",value:mode});
  const candidate=next(state,firstId+mode,after),ctx=candidate.context;
  assert.equal(E.eligibleScenes(C,state,ctx).filter(x=>x.family==="social."+actor+".shared-moment").length,1);
  assert.equal(E.eligibleScenes(C,groupDone,ctx).some(x=>x.id.startsWith(firstId)),false,"legacy undefined agreement");
  assert.equal(E.eligibleScenes(C,state,{...ctx,participants:ctx.participants.filter(k=>k!==actor),partner:null}).some(x=>x.id.startsWith(firstId)),false);
  assert.deepEqual(E.cancelScene(E.beginScene(C,state,ctx,candidate.scene.id)),state);
  const snapshot=JSON.stringify(state);
  for(const answer of ["together","other","later"]){
   const done=play(state,ctx,candidate.scene.id,[answer]);
   assert.deepEqual(done.relations,state.relations);assert.deepEqual(done.social,state.social);assert.deepEqual(done.knowledge,state.knowledge);
   const memory=M.latestMemory(done,actor,"shared-moment-feeling");
   assert.equal(memory?.value??null,({together:"shared-joy",other:"uneasy",later:null})[answer]);
   for(const other of ["esteban","raven","noah","lily"].filter(k=>k!==actor))assert.equal(M.latestMemory(done,other,"shared-moment-feeling"),null);
   assert.equal(E.eligibleScenes(C,done,{...ctx,day:ctx.day+7}).some(x=>x.id.startsWith(firstId)),false);
   const follow="social."+actor+".shared-moment-feelings";
   if(answer==="other"){
    const meeting=next(done,follow,W.advanceClock(ctx.day,ctx.period));
    const waited=play(done,meeting.context,follow,["later"]);
    assert.equal(M.latestMemory(waited,actor,"shared-moment-feeling").value,"uneasy");
    assert.deepEqual(waited.relations,done.relations);
    assert.equal(E.eligibleScenes(C,waited,meeting.context).some(x=>x.id===follow),false);
    const retry=next(waited,follow,W.advanceClock(meeting.context.day,meeting.context.period,4));
    const heard=play(waited,retry.context,follow,["listen"]);
    assert.equal(M.latestMemory(heard,actor,"shared-moment-feeling").value,"heard");
    assert.deepEqual(heard.relations,done.relations);assert.deepEqual(heard.social,done.social);
    assert.equal(E.eligibleScenes(C,heard,{...retry.context,day:retry.context.day+7}).some(x=>x.id===follow),false);
   }else{
    const followDef=C.find(x=>x.id===follow);
    assert.equal(E.eligibleScenes(C,done,{kind:"talk",partner:actor,participants:[actor],loc:followDef.locations[0],day:ctx.day+7,period:followDef.periods[0]}).some(x=>x.id===follow),false);
   }
   assert.equal(JSON.stringify(state),snapshot);
  }
 }
 console.log(actor+": both agreements, three observed choices, privacy and optional follow-up passed");
}
