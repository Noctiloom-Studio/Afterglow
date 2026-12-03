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
import {personalScenes} from "../src/narrative/personal-scenes.mjs";
const C=[...openingScenes,...memoryScenes,...socialScenes,...appointmentScenes,...personalScenes];
assert.equal(E.validateCatalog(C),true);
assert.equal(personalScenes.length,44);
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
 v=visit(v.state,base+".close",v.slot+4,"yes");
 assert.equal(relationView(v.state,actor).stage,"close");
 const closeness=v;
 const supported=visit(v.state,base+".project",v.slot+1,"support");
 assert.equal(P.visibleArc(supported.state,actor,28).stage,0);
 const progress=visit(supported.state,base+".update-2",Math.max(supported.slot+1,52),"support");
 assert.equal(P.visibleArc(progress.state,actor,28).stage,2);
 const update=C.find(x=>x.id===base+".update-2");
 assert.ok(!E.eligibleScenes(C,supported.state,ctx("talk",update.locations[0],update.periods[0],actor,28)).some(x=>x.id===update.id));
 const result=visit(progress.state,base+".result",Math.max(progress.slot+1,108),"congrats");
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
 const coupled=visit(romantic.state,base+".commit",romantic.slot+4,"yes");
 assert.equal(relationView(coupled.state,actor).stage,"couple");
 const deep=visit(coupled.state,base+".deep",coupled.slot+12,"yes");
 assert.equal(relationView(deep.state,actor).stage,"deep");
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
}
for(const scene of personalScenes)assert.ok(Array.from({length:7},(_,i)=>i+1).some(d=>scene.periods.some(p=>scene.locations.some(loc=>W.availableAt(loc,d,p).includes(scene.partner)))),"schedule "+scene.id);
const bad=JSON.parse(JSON.stringify(C));bad.at(-1).requires.push({type:"after",scene:"nonexistent",minSlots:4});assert.throws(()=>E.validateCatalog(bad));
console.log("Personal arcs: four independent projects, four complete friendship/romance paths, confidence isolation, dates, consent, deepening, separation, schedule and time gates passed");
