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
