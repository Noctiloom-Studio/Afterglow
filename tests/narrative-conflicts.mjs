import assert from "node:assert/strict";
import * as N from "../src/narrative/runtime.mjs";
import {latestMemory} from "../src/narrative/memory.mjs";
const actors=[["esteban","photo-walk"],["raven","sunset-raven"],["noah","seaside-break"],["lily","reading-walk"]];
const effect=(s,actor,action,extra)=>N.R.applyRelationEffect(s,{actor,action,...extra});
const time=slot=>({day:Math.floor(slot/4)+1,period:slot%4});
function terminal(n,choice){while(!N.E.currentBeat(N.catalog,n).terminal){const b=N.E.currentBeat(N.catalog,n);n=N.E.advanceScene(N.catalog,n,b.choices.length?choice:null)}return n}
for(const [actor,activityId] of actors){
 let n=N.E.createNarrativeState();n=N.E.beginScene(N.catalog,n,{kind:"prologue",loc:"apartment",day:1,period:0,partner:null,participants:[]},"prologue.arrival");n=N.E.finishScene(N.catalog,terminal(n,"home"));
 // Isolated fixture: established mutual relationship, actual appointment API.
 n={...n,met:[actor]};n=effect(n,actor,"closeness",{value:"familiar"});n=effect(n,actor,"contact",{value:true});n=effect(n,actor,"closeness",{value:"close"});n=effect(n,actor,"intent",{side:"player",value:"romantic"});n=effect(n,actor,"intent",{side:"npc",value:"romantic"});n=effect(n,actor,"commit",{});
 const original=JSON.stringify(n.relations);
 function book(state,now,purpose="friendly"){
  const t=N.A.nextOptions(state,activityId,purpose,now,{limit:1})[0];assert.ok(t,actor+" no booking");
  state=N.A.propose(state,{activityId,purpose,time:t},now);const id=N.A.appointmentList(state).at(-1).id;
  return {state:N.A.respond(state,id,actor,"accept",now),t,id};
 }
 let b=book(n,{day:1,period:0});let after=N.W.advanceClock(b.t.day,b.t.period);
 const canceled=N.A.cancelAppointment(b.state,b.id,"player",b.t);
 assert.equal(JSON.stringify(N.A.settleAppointments(canceled,after).relations),original);
 const blocked=effect({...b.state,appointments:{...b.state.appointments,items:b.state.appointments.items.map(a=>({...a,purpose:"romantic"}))}},actor,"boundary",{key:"no-romance-now",value:true});
 const settledBlocked=N.A.settleAppointments(blocked,after);assert.equal(latestMemory(settledBlocked,actor,"appointment-reliability"),null);
 n=N.A.settleAppointments(b.state,after);
 assert.equal(latestMemory(n,actor,"appointment-reliability").value,"unresolved");
 assert.equal(JSON.stringify(n.relations),original);
 assert.equal(N.A.settleAppointments(n,after),n);
 b=book(n,after);assert.ok(N.W.worldSlot(b.t.day,b.t.period)-N.A.appointmentList(n)[0].slot<28);
 after=N.W.advanceClock(b.t.day,b.t.period);n=N.A.settleAppointments(b.state,after);
 assert.deepEqual(N.R.relationView(n,actor).conflicts,["missed-meeting"]);
 assert.equal(N.R.relationView(n,actor).bond,"couple");
 assert.equal(N.R.relationView(n,actor).mutual,true);
 assert.equal(N.A.nextOptions(n,activityId,"romantic",after).length,0);
 for(const [k,v] of Object.entries(n.relations))if(k!==actor)assert.deepEqual(v,JSON.parse(original)[k]);
 const find=(state,start)=>{for(let k=0;k<28;k++){const t=N.W.advanceClock(start.day,start.period,k);const d=N.W.scheduleAt(actor,t.day,t.period);if(!d.loc)continue;const c=N.W.worldCandidates(N.catalog,state,{loc:d.loc,...t}).find(c=>c.scene.id==="repair."+actor+".reliability");if(c)return c}throw Error("no repair "+actor)};
 let c=find(n,after);
 let active=N.E.beginScene(N.catalog,n,c.context,c.scene.id);
 assert.deepEqual(N.E.cancelScene(active),n);
 let waiting=N.E.finishScene(N.catalog,terminal(active,"time"));
 assert.deepEqual(waiting.relations,n.relations);
 assert.equal(N.E.eligibleScenes(N.catalog,waiting,c.context).some(x=>x.id===c.scene.id),false);
 c=find(waiting,N.W.advanceClock(c.context.day,c.context.period,4));active=N.E.beginScene(N.catalog,waiting,c.context,c.scene.id);
 const minimized=N.E.finishScene(N.catalog,terminal(active,"minimize"));assert.deepEqual(minimized.relations,n.relations);
 c=find(minimized,N.W.advanceClock(c.context.day,c.context.period,4));active=N.E.beginScene(N.catalog,minimized,c.context,c.scene.id);
 const done=N.E.finishScene(N.catalog,terminal(active,"listen"));assert.equal(JSON.stringify(done.relations),original);
 assert.equal(latestMemory(done,actor,"appointment-reliability").value,"resolved");
 assert.equal(N.E.eligibleScenes(N.catalog,done,c.context).some(x=>x.id===c.scene.id),false);
 assert.equal(N.R.interactionAllowed(done,{kind:"date",partner:actor,interaction:"romantic"}),true);
 assert.deepEqual(N.validateNarrative(JSON.parse(JSON.stringify(done)),c.context.day,c.context.period),done);
 // A repaired conflict starts a fresh count even if the previous missed dates are recent.
 const subsequent=book(done,N.W.advanceClock(c.context.day,c.context.period));const fresh=N.A.settleAppointments(subsequent.state,N.W.advanceClock(subsequent.t.day,subsequent.t.period));
 assert.equal(N.R.relationView(fresh,actor).conflicts.length,0);
 const old=book(n,N.W.advanceClock(after.day,after.period,28)); // existing conflict persists, no automatic forgiveness
 assert.equal(N.R.relationView(old.state,actor).conflicts.length,1);
 console.log(actor+": two missed dates, cancellation, incompatible date, cooldown, repair and save passed");
}

 // Four authored privacy paths. Independent fixture uses real scene execution,
 // actual schedules and normal runtime charges. No change to other relationships.
for(const [actor] of actors){
 let n=N.E.createNarrativeState();n=N.E.beginScene(N.catalog,n,{kind:"prologue",loc:"apartment",day:1,period:0,partner:null,participants:[]},"prologue.arrival");n=N.E.finishScene(N.catalog,terminal(n,"home"));
 n={...n,met:[actor]};n=effect(n,actor,"closeness",{value:"familiar"});n=effect(n,actor,"contact",{value:true});n=effect(n,actor,"closeness",{value:"close"});n=effect(n,actor,"intent",{side:"player",value:"romantic"});n=effect(n,actor,"intent",{side:"npc",value:"romantic"});n=effect(n,actor,"commit",{});
 const original=JSON.stringify(n.relations);
 const initial="boundary."+actor+".privacy",repair="repair."+actor+".privacy",review="boundary."+actor+".review";
 const find=(state,id,start)=>{for(let k=0;k<28;k++){const t=N.W.advanceClock(start.day,start.period,k);const d=N.W.scheduleAt(actor,t.day,t.period);if(!d.loc)continue;const c=N.W.worldCandidates(N.catalog,state,{loc:d.loc,...t}).find(c=>c.scene.id===id);if(c)return c}throw Error("no scene "+id)};
 const play=(state,c,choice)=>N.E.finishScene(N.catalog,terminal(N.E.beginScene(N.catalog,state,c.context,c.scene.id),choice));
 const c=find(n,initial,{day:2,period:0});
 for(const choice of ["respect","space"]){const done=play(n,c,choice);assert.equal(JSON.stringify(done.relations),original);assert.equal(N.E.eligibleScenes(N.catalog,done,c.context).some(x=>x.id===initial),false)}
 const before=JSON.stringify(n);
 const active=N.E.beginScene(N.catalog,n,c.context,initial);
 assert.deepEqual(N.E.cancelScene(active),n);
 const pressed=terminal(active,"press");
 const runtime={started:true,coins:300,day:c.context.day,period:c.context.period,sleptDay:c.context.day,workCount:0,name:"Camille",gender:"f",focus:actor,memories:[],narrative:pressed};
 assert.equal(N.photoOffer(runtime).accepted,false);
 const finished=N.finish(runtime);assert.equal(finished.coins,280);assert.equal(N.W.worldSlot(finished.day,finished.period),N.W.worldSlot(runtime.day,runtime.period)+1);
 let conflict=finished.narrative;
 assert.equal(JSON.stringify(n),before);
 assert.deepEqual(N.R.relationView(conflict,actor).conflicts,["privacy-pressure"]);
 assert.deepEqual(N.R.relationView(conflict,actor).boundaries,["need-space"]);
 assert.equal(N.R.relationView(conflict,actor).bond,"couple");
 assert.equal(N.R.interactionAllowed(conflict,{kind:"date",partner:actor,interaction:"romantic"}),false);
 assert.equal(N.R.interactionAllowed(conflict,{kind:"talk",partner:actor}),true);
 for(const [k,v] of Object.entries(conflict.relations))if(k!==actor)assert.deepEqual(v,JSON.parse(original)[k]);
 // An unrelated conflict/limit must survive both repair steps.
 conflict=effect(conflict,actor,"conflict",{key:"missed-meeting",value:true});
 conflict=effect(conflict,actor,"boundary",{key:"other-limit",value:true});
 let d=find(conflict,repair,N.now(finished));
 assert.equal(N.E.eligibleScenes(N.catalog,conflict,d.context).some(x=>x.id===review),false);
 for(const choice of ["time","minimize"]){const waiting=play(conflict,d,choice);assert.deepEqual(waiting.relations,conflict.relations);assert.equal(N.E.eligibleScenes(N.catalog,waiting,d.context).some(x=>x.id===repair),false)}
 const apologised=play(conflict,d,"listen");
 assert.deepEqual(N.R.relationView(apologised,actor).conflicts,["missed-meeting"]);
 assert.deepEqual(N.R.relationView(apologised,actor).boundaries,["need-space","other-limit"]);
 assert.equal(N.E.eligibleScenes(N.catalog,apologised,d.context).some(x=>x.id===review),false);
 d=find(apologised,review,N.W.advanceClock(d.context.day,d.context.period,4));
 const waited=play(apologised,d,"wait");assert.deepEqual(waited.relations,apologised.relations);
 assert.equal(N.E.eligibleScenes(N.catalog,waited,d.context).some(x=>x.id===review),false);
 d=find(waited,review,N.W.advanceClock(d.context.day,d.context.period,4));
 const cleared=play(waited,d,"ready");
 assert.deepEqual(N.R.relationView(cleared,actor).conflicts,["missed-meeting"]);
 assert.deepEqual(N.R.relationView(cleared,actor).boundaries,["other-limit"]);
 assert.equal(N.R.interactionAllowed(cleared,{kind:"date",partner:actor,interaction:"romantic"}),false);
 const restored=effect(effect(cleared,actor,"conflict",{key:"missed-meeting",value:false}),actor,"boundary",{key:"other-limit",value:false});
 assert.equal(JSON.stringify(restored.relations),original);
 assert.equal(N.R.interactionAllowed(restored,{kind:"date",partner:actor,interaction:"romantic"}),true);
 assert.deepEqual(N.validateNarrative(JSON.parse(JSON.stringify(cleared)),d.context.day,d.context.period),cleared);
 console.log(actor+": privacy choices, independent apology and boundary release passed");
}
