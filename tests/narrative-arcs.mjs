import assert from "node:assert/strict";
import * as E from "../src/narrative/engine.mjs";
import * as A from "../src/narrative/appointments.mjs";
import * as W from "../src/narrative/world.mjs";
import * as P from "../src/narrative/arcs.mjs";
import {relationView,applyRelationEffect} from "../src/narrative/relations.mjs";
import {openingScenes} from "../src/narrative/opening.mjs";
import {memoryScenes} from "../src/narrative/memory-scenes.mjs";
import {socialScenes} from "../src/narrative/social-scenes.mjs";
import {appointmentScenes} from "../src/narrative/appointment-scenes.mjs";
import {yearScenes} from "../src/narrative/year-scenes.mjs";
import {characterScenes} from "../src/narrative/character-scenes.mjs";
import {personalScenes} from "../src/narrative/personal-scenes.mjs";
const C=[...openingScenes,...memoryScenes,...socialScenes,...appointmentScenes,...personalScenes,...characterScenes,...yearScenes];
assert.equal(E.validateCatalog(C),true);
assert.equal(personalScenes.length,64);
const original=E.createNarrativeState();
const ctx=(kind,loc,period,partner=null,day=1)=>({kind,loc,period,partner,participants:partner?[partner]:[],day});
function finish(s,answers){let i=0;while(!E.currentBeat(C,s).terminal){const b=E.currentBeat(C,s);s=E.advanceScene(C,s,b.choices.length?answers[i++]:null)}assert.equal(i,answers.length);return E.finishScene(C,s)}
const start=finish(E.beginScene(C,original,ctx("prologue","apartment",0),"prologue.arrival"),["home"]);
const time=slot=>({day:Math.floor(slot/4)+1,period:slot%4});
const slot=t=>W.worldSlot(t.day,t.period);
function visit(s,id,earliest,answer){
 const scene=C.find(x=>x.id===id);
 for(let i=earliest;i<earliest+112;i++){
  const t=time(i),loc=scene.locations[0];
  const candidate=W.worldCandidates(C,s,{loc,...t}).find(x=>x.scene.id===id);
  if(candidate)return {state:finish(W.beginWorldScene(C,s,{loc,...t},id),[answer]),slot:i};
 }
 throw Error("unreachable scene "+id);
}
function date(s,activity,purpose,earliest){
 const now=time(earliest),t=A.nextOptions(s,activity,purpose,now,{limit:1})[0];assert.ok(t,"date available");
 let next=A.propose(s,{activityId:activity,purpose,time:t},now),id=A.appointmentList(next).at(-1).id;
 next=A.npcResponse(next,id,now).state;
 assert.equal(A.appointmentList(next).at(-1).status,"accepted");
 next=finish(A.beginAppointment(C,next,id,t),["talk"]);
 assert.equal(A.appointmentList(next).at(-1).status,"completed");
 return {state:next,slot:slot(t)};
}
for(const [actor,first,answer,activity] of [
 ["esteban","studio","art","photo-walk"],["raven","evening","music","sunset-raven"],["noah","morning","coffee","seaside-break"],["lily","day","books","reading-walk"]]){
 const base="arc."+actor;
 function offeredBetween(state,id,from,to){
  const scene=C.find(x=>x.id===id);
  for(let i=from;i<=to;i++){
   const t=time(i);
   if(E.eligibleScenes(C,state,ctx("talk",scene.locations[0],t.period,actor,t.day)).some(x=>x.id===id))return true;
  }
  return false;
 }
 assert.equal(P.arcProgress(actor,1).stage,0);assert.equal(P.arcProgress(actor,28).stage,3);
 assert.equal(P.visibleArc(original,actor,28),null);
 let v=visit(start,"first."+actor+"."+first,0,answer);
 v=visit(v.state,"return."+actor+".contact",v.slot+4,"contact");
 assert.equal(relationView(v.state,actor).closeness,"familiar");
 const s=v.state;
 assert.equal(P.visibleArc(s,actor,28),null);
 if(["noah","lily"].includes(actor)){
  const project=C.find(x=>x.id===base+".project");
  assert.ok(!E.eligibleScenes(C,s,ctx("talk",project.locations[0],project.periods[0],actor,28)).some(x=>x.id===project.id));
 }
 v=date(s,activity,"friendly",v.slot+1);
 assert.equal(offeredBetween(v.state,base+".close",v.slot+1,v.slot+7),false);
 assert.equal(offeredBetween(v.state,base+".close",v.slot+8,v.slot+11),true);
 v=visit(v.state,base+".close",v.slot+8,"yes");
 assert.equal(relationView(v.state,actor).stage,"close");
 const closeness=v;
 const supported=visit(v.state,base+".project",v.slot+1,"support");
 assert.equal(P.visibleArc(supported.state,actor,28).stage,0);
 const draft=visit(supported.state,base+".update-1",Math.max(supported.slot+4,24),"support");
 const progress=visit(draft.state,base+".update-2",Math.max(draft.slot+4,52),"support");
 assert.equal(P.visibleArc(progress.state,actor,28).stage,2);
 const update=C.find(x=>x.id===base+".update-2");
 assert.ok(!E.eligibleScenes(C,supported.state,ctx("talk",update.locations[0],update.periods[0],actor,28)).some(x=>x.id===update.id));
 const result=visit(progress.state,base+".result",Math.max(progress.slot+4,108),"congrats");
 assert.equal(P.visibleArc(result.state,actor,40).stage,3);
 assert.equal(relationView(result.state,actor).bond,"none");
 const skip=visit(closeness.state,base+".confidence",closeness.slot+4,"skip");
 assert.ok(!skip.state.knowledge.player.includes(base+".confidence"));
 const told=visit(closeness.state,base+".confidence",closeness.slot+4,"listen");
 assert.ok(told.state.knowledge.player.includes(base+".confidence"));
 for(const other of ["esteban","raven","noah","lily"].filter(x=>x!==actor))assert.ok(!told.state.knowledge[other].includes(base+".confidence"));
 const friend=visit(closeness.state,base+".intent",closeness.slot+8,"friend");
 assert.equal(relationView(friend.state,actor).playerIntent,"friendly");
 assert.equal(relationView(friend.state,actor).bond,"none");
 assert.equal(relationView(friend.state,actor).scores.attraction,0);
 assert.equal(A.nextOptions(friend.state,activity,"romantic",time(friend.slot+1)).length,0);
 const intent=visit(closeness.state,base+".intent",closeness.slot+8,"romance");
 assert.equal(relationView(intent.state,actor).stage,"approach");
 assert.equal(relationView(intent.state,actor).scores.attraction,5);
 const wait=visit(closeness.state,base+".intent",closeness.slot+8,"wait");
 assert.equal(relationView(wait.state,actor).scores.attraction,0);
 assert.equal(relationView(wait.state,actor).mutual,false);
 assert.equal(A.nextOptions(wait.state,activity,"romantic",time(wait.slot+1)).length,0);
 const delayed=visit(wait.state,base+".intent",wait.slot+16,"romance");
 assert.equal(relationView(delayed.state,actor).scores.attraction,5);
 assert.equal(relationView(delayed.state,actor).stage,"approach");
 const blocked=applyRelationEffect(closeness.state,{actor,action:"boundary",key:"no-romance-now",value:true});
 const def=C.find(x=>x.id===base+".intent"),t=time(intent.slot);
 assert.ok(!E.eligibleScenes(C,blocked,ctx("talk",def.locations[0],def.periods[0],actor,t.day)).some(x=>x.id===def.id));
 const romantic=date(intent.state,activity,"romantic",intent.slot+1);
 assert.equal(offeredBetween(romantic.state,base+".commit",romantic.slot+1,romantic.slot+7),false);
 assert.equal(offeredBetween(romantic.state,base+".commit",romantic.slot+8,romantic.slot+11),true);
 const secondDate=date(romantic.state,activity,"romantic",romantic.slot+5);
 const ready=Math.max(romantic.slot+8,secondDate.slot+1);
 assert.equal(offeredBetween(secondDate.state,base+".commit",ready,Math.max(ready,secondDate.slot+7)),true);
 const coupled=visit(romantic.state,base+".commit",romantic.slot+8,"yes");
 assert.equal(relationView(coupled.state,actor).stage,"couple");
 assert.equal(offeredBetween(coupled.state,base+".deep",coupled.slot+1,coupled.slot+83),false);
 const deep=visit(coupled.state,base+".deep",coupled.slot+84,"yes");
 assert.equal(relationView(deep.state,actor).stage,"deep");
 // Every couple has four continuations, each recalling the choice from the previous scene.
 let lasting=deep;
 for(const [i,days] of [28,84,168,252,365].entries()){
  const chapter=base+".year-"+(i+1), threshold=closeness.slot+4*days;
  const start=Math.max(lasting.slot+1,threshold);
  lasting=visit(lasting.state,chapter,start,"a");
  if(i===4)break;
  const gap=base+".between-"+(i+1), story=base+".couple-story-"+(i+1), next=base+".year-"+(i+2);
  assert.equal(offeredBetween(lasting.state,next,lasting.slot+1500,lasting.slot+1503),false);
  const event=visit(lasting.state,gap,Math.max(lasting.slot+28,closeness.slot+[49,126,210,310][i]*4),i%2?"b":"a");
  assert.equal(offeredBetween(event.state,story,event.slot+1,event.slot+27),false);
  lasting=visit(event.state,story,event.slot+28,"a");
  assert.ok(lasting.state.emotionalMemory.events.some(e=>e.owner===actor&&e.key===story));
 }
 assert.deepEqual(relationView(lasting.state,actor),relationView(deep.state,actor));

 const separated=visit(deep.state,base+".separate-deep",deep.slot+1,"end");
 assert.equal(relationView(separated.state,actor).bond,"none");
 assert.equal(relationView(separated.state,actor).stage,"close");
 assert.ok(separated.state.knowledge.player.includes(base+".separated"));
 assert.ok(!E.eligibleScenes(C,separated.state,ctx("talk",def.locations[0],def.periods[0],actor,100)).some(x=>x.id===def.id));
 const sep=C.find(x=>x.id===base+".separate-deep");
 assert.equal(sep.manual,true);
 const isolated=[sep],where=ctx("talk",sep.locations[0],sep.periods[0],actor,time(deep.slot).day+1);
 assert.equal(E.eligibleScenes(isolated,deep.state,where).length,1);
 assert.throws(()=>E.beginScene(isolated,deep.state,where));
 assert.equal(E.beginScene(isolated,deep.state,where,sep.id).active.scene,sep.id);
 assert.ok(separated.state.history.some(x=>x.scene===base+".deep"));
 // A fresh history is necessary for every new approach and commitment.
 const eligible=(state,id,when)=>{
  const scene=C.find(x=>x.id===id),t=time(when);
  return E.eligibleScenes(C,state,{kind:"talk",loc:scene.locations[0],period:scene.periods[0],partner:actor,participants:[actor],day:t.day}).some(x=>x.id===id);
 };
 const reconsider=base+".reconsider-friendship",reconnect=base+".reconnect";
 assert.equal(eligible(friend.state,reconsider,friend.slot+56),false,"old friendly date cannot count");
 const ordinary=visit(friend.state,base+".character-1",friend.slot+1,"a");
 assert.equal(offeredBetween(ordinary.state,base+".character-2",ordinary.slot+1,ordinary.slot+7),false);
 const candid=visit(ordinary.state,base+".character-2",ordinary.slot+8,"b");
 assert.equal(offeredBetween(candid.state,base+".character-3",candid.slot+1,candid.slot+11),false);
 const calmer=visit(candid.state,base+".character-3",candid.slot+12,"c");
 assert.deepEqual(relationView(calmer.state,actor),relationView(friend.state,actor));
 assert.equal(calmer.state.emotionalMemory.events.filter(e=>e.owner===actor&&e.key.startsWith(base+".character-")).length,3);
 let annual=friend;
 for(const [i,days] of [28,84,168,252,365].entries()){
  const chapter=base+".year-"+(i+1), threshold=closeness.slot+4*days;
  assert.equal(offeredBetween(annual.state,chapter,threshold-4,threshold-1),false);
  assert.equal(offeredBetween(annual.state,chapter,threshold,threshold+3),true);
  annual=visit(annual.state,chapter,threshold,i%2?"b":"a");
 }
 assert.deepEqual(relationView(annual.state,actor),relationView(friend.state,actor));
 // Interludes use the same timeline and can be completed in friendship without changing it.
 for(const [i,days] of [49,126,210,310].entries()){
  const id=base+".between-"+(i+1), threshold=closeness.slot+4*days;
  assert.equal(offeredBetween(friend.state,id,threshold,threshold+3),false);
  assert.equal(offeredBetween(annual.state,id,threshold-4,threshold-1),false);
  assert.equal(offeredBetween(annual.state,id,threshold,threshold+3),true);
  const event=visit(annual.state,id,annual.slot+1,i%2?"b":"a");
  assert.deepEqual(relationView(event.state,actor),relationView(annual.state,actor));
  assert.ok(event.state.emotionalMemory.events.some(e=>e.owner===actor&&e.key===id));
 }

 assert.equal(annual.state.emotionalMemory.events.filter(e=>e.owner===actor&&e.key.startsWith(base+".year-")).length,5);
 const late=visit(friend.state,base+".year-1",closeness.slot+4*400,"b");
 assert.equal(offeredBetween(late.state,base+".year-2",late.slot+1,late.slot+27),false);
 assert.equal(offeredBetween(late.state,base+".year-2",late.slot+28,late.slot+31),true);
 assert.equal(offeredBetween(late.state,base+".between-1",late.slot+1,late.slot+27),false);
 assert.equal(offeredBetween(late.state,base+".between-1",late.slot+28,late.slot+31),true);

 const friendDate=date(friend.state,activity,"friendly",friend.slot+1);
 assert.equal(eligible(friendDate.state,reconsider,friend.slot+12),false,"seven days of friendship");
 const declined=visit(friendDate.state,reconsider,Math.max(friend.slot+28,friendDate.slot+1),"friend");
 assert.equal(relationView(declined.state,actor).playerIntent,"friendly");
 assert.equal(eligible(declined.state,reconsider,declined.slot+56),false,"reaffirmed friendship needs a fresh outing");
 const changed=visit(friendDate.state,reconsider,Math.max(friend.slot+28,friendDate.slot+1),"romance");
 assert.equal(relationView(changed.state,actor).stage,"approach");
 assert.equal(relationView(changed.state,actor).scores.attraction,0);
 assert.equal(eligible(changed.state,base+".commit",changed.slot+56),false,"no fresh romantic date");
 const newDate=date(changed.state,activity,"romantic",changed.slot+1);
 const firstCommit=visit(newDate.state,base+".commit",newDate.slot+8,"exclusive");
 assert.equal(relationView(firstCommit.state,actor).agreement,"exclusive");
 assert.equal(eligible(separated.state,reconnect,separated.slot+12),false,"minimum separation interval");
 const waiting=visit(separated.state,reconnect,separated.slot+28,"wait");
 assert.deepEqual(waiting.state.relations,separated.state.relations);
 const rebuilt=visit(waiting.state,reconnect,waiting.slot+28,"friend");
 assert.equal(relationView(rebuilt.state,actor).playerIntent,"friendly");
 assert.ok(rebuilt.state.knowledge.player.includes(base+".separated"));
 assert.equal(A.nextOptions(rebuilt.state,activity,"romantic",time(rebuilt.slot+1)).length,0);
 assert.equal(eligible(rebuilt.state,reconsider,rebuilt.slot+56),false);
 const newFriendly=date(rebuilt.state,activity,"friendly",rebuilt.slot+1);
 const newApproach=visit(newFriendly.state,reconsider,Math.max(rebuilt.slot+28,newFriendly.slot+1),"romance");
 assert.equal(relationView(newApproach.state,actor).stage,"approach");
 assert.equal(eligible(newApproach.state,base+".commit",newApproach.slot+56),false,"previous romance date cannot be reused");
 assert.equal(eligible(newApproach.state,base+".deep",newApproach.slot+56),false);
 const freshDate=date(newApproach.state,activity,"romantic",newApproach.slot+1);
 const renewed=visit(freshDate.state,base+".commit",freshDate.slot+8,"exclusive");
 assert.equal(relationView(renewed.state,actor).stage,"couple");
 assert.equal(relationView(renewed.state,actor).agreement,"exclusive");
 assert.equal(eligible(renewed.state,base+".deep",renewed.slot+4),false,"previous deep history cannot skip the fresh commitment delay");
 const renewedDeep=visit(renewed.state,base+".deep",renewed.slot+84,"yes");
 assert.equal(relationView(renewedDeep.state,actor).stage,"deep");
 const again=visit(renewedDeep.state,base+".separate-deep",renewedDeep.slot+1,"end");
 assert.equal(eligible(again.state,reconnect,again.slot+12),false,"latest separation resets delay");
 for(const k of ["esteban","raven","noah","lily"].filter(k=>k!==actor))assert.deepEqual(again.state.relations[k],separated.state.relations[k]);
 console.log(actor+": friendship reconsideration and full separation/recommit path passed");
}
for(const scene of personalScenes)assert.ok(Array.from({length:7},(_,i)=>i+1).some(d=>scene.periods.some(p=>scene.locations.some(loc=>W.availableAt(loc,d,p).includes(scene.partner)))),"schedule "+scene.id);
const bad=JSON.parse(JSON.stringify(C));bad.at(-1).requires.push({type:"after",scene:"nonexistent",minSlots:4});assert.throws(()=>E.validateCatalog(bad));
console.log("Personal arcs: four independent projects, four complete friendship/romance paths, confidence isolation, dates, consent, deepening, separation, schedule and time gates passed");
