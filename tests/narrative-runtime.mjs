import assert from "node:assert/strict";
import * as N from "../src/narrative/runtime.mjs";
const s={day:1,period:0,focus:"esteban",memories:[],narrative:N.E.createNarrativeState()};
let next=N.start(s);
assert.equal(next.narrative.active.scene,"prologue.arrival");
function finish(s,choice){let n=s.narrative;while(!N.E.currentBeat(N.catalog,n).terminal){const b=N.E.currentBeat(N.catalog,n);n=N.E.advanceScene(N.catalog,n,b.choices.length?choice:null)}return N.finish({...s,narrative:n})}
next=finish(next,"coffee");
assert.equal(next.day,1);assert.equal(next.period,0);assert.deepEqual(next.narrative.met,[]);
next=N.visit(next,"cafe","first.noah.morning");
next=finish(next,"coffee");
assert.equal(next.period,1);assert.deepEqual(next.narrative.met,["noah"]);
assert.equal(next.narrative.relations.noah.contact,false);
while(next.day<2)next=N.tick(next);
next=N.visit(next,"cafe","return.noah.contact");
next=finish(next,"contact");
assert.equal(next.narrative.relations.noah.contact,true);
assert.equal(N.validateNarrative(JSON.parse(JSON.stringify(next.narrative)),next.day,next.period).met[0],"noah");
assert.throws(()=>N.validateNarrative({},1,0));assert.throws(()=>N.tick(N.start(s)));
assert.equal(N.catalog.length,113);
console.log("Runtime: prologue, real first encounter, clock, contact, save validation and combined catalogue passed");

for(const [choice,target] of [["coffee","cafe"],["town","guide"],["home","apartment"]]){
 const branch=finish(N.start({...s,started:true}),choice);
 assert.equal(branch.arrivalResume,target);
 assert.equal(N.normalizeArrivalResume(JSON.parse(JSON.stringify(branch))),target);
 assert.equal(N.tick(branch).arrivalResume,null);
 assert.equal(N.normalizeArrivalResume({...branch,arrivalResume:"invalid"}),null);
}
const first=N.visit(finish(N.start(s),"coffee"),"cafe","first.noah.morning");
assert.equal(N.identityRevealed(first.narrative,"noah"),false);
const hello=N.E.advanceScene(N.catalog,first.narrative,null);
assert.equal(N.identityRevealed(hello,"noah"),false);
const terminal=N.E.advanceScene(N.catalog,hello,"coffee");
assert.equal(N.identityRevealed(terminal,"noah"),true);
assert.equal(terminal.met.includes("noah"),false);
console.log("Opening resume and identity reveal passed");

const hostState={...N.E.createNarrativeState(),active:{scene:"date.studio-visit.first",node:"arrival",choices:[]},met:["raven"]};
assert.equal(N.identityRevealed(hostState,"esteban"),false);
assert.equal(N.identityRevealed({...hostState,active:{...hostState.active,node:"host"}},"esteban"),true);
assert.equal(N.identityRevealed({...hostState,active:{...hostState.active,node:"quiet"}},"esteban"),true);
console.log("Hosted introduction identity passed");
