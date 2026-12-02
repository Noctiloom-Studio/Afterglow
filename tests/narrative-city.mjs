import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import * as C from "../src/narrative/city-calendar.mjs";
import * as W from "../src/narrative/world.mjs";
import * as E from "../src/narrative/engine.mjs";
import * as A from "../src/narrative/appointments.mjs";
import * as P from "../src/narrative/arcs.mjs";
import * as M from "../src/narrative/memory.mjs";
import {applyRelationEffect} from "../src/narrative/relations.mjs";
import {openingScenes} from "../src/narrative/opening.mjs";
import {memoryScenes} from "../src/narrative/memory-scenes.mjs";
import {socialScenes} from "../src/narrative/social-scenes.mjs";
import {appointmentScenes} from "../src/narrative/appointment-scenes.mjs";
import {personalScenes} from "../src/narrative/personal-scenes.mjs";
import {cityScenes} from "../src/narrative/city-scenes.mjs";
const cat=[...openingScenes,...memoryScenes,...socialScenes,...appointmentScenes,...personalScenes,...cityScenes];
assert.equal(E.validateCatalog(cat),true);
assert.equal(cityScenes.length,12);
const dest=JSON.parse(readFileSync(new URL("../assets/gps/destinations.json",import.meta.url),"utf8")).destinations;
assert.equal(C.validateCity(dest),true);
assert.equal(C.cityDate(1).season,"winter");
assert.equal(C.cityDate(60).season,"spring");
assert.equal(C.cityDate(152).season,"summer");
assert.equal(C.cityDate(244).season,"autumn");
assert.equal(C.cityDate(335).season,"winter");
assert.equal(C.cityDate(366).year,2);
assert.equal(C.eventCalendar(1,364).length,6);
assert.equal(C.eventCalendar(366,364).length,4);
assert.equal(C.eventsAt(140).length,0);
const initial=E.createNarrativeState();
const ctx={kind:"prologue",loc:"apartment",day:1,period:0,partner:null,participants:[]};
function finish(s,answer){while(!E.currentBeat(cat,s).terminal){const b=E.currentBeat(cat,s);s=E.advanceScene(cat,s,b.choices.length?answer:null)}return E.finishScene(cat,s)}
const start=finish(E.beginScene(cat,initial,ctx,"prologue.arrival"),"home");
const known={...start,met:["esteban","raven","noah","lily"]};
for(const d of C.cityEventDefinitions()){
 const at={day:d.day,period:d.period,loc:d.loc};
 const events=C.eventsAt(d.day,d.period);assert.ok(events.some(e=>e.id===d.id));
 for(const actor of d.cast){
  assert.equal(W.scheduleAt(actor,d.day,d.period).activity,"city-event");
  assert.equal(W.scheduleAt(actor,d.day,d.period).loc,d.loc);
  assert.equal(dest.flatMap(x=>W.presentAt(x.id,d.day,d.period)).filter(x=>x.actor===actor).length,1);
 }
 const options=W.worldCandidates(cat,start,at).filter(x=>x.scene.cityEvent===d.id);
 assert.ok(options.length,"accessible without romance "+d.id);
 const chosen=options[0];
 const outcome=finish(W.beginWorldScene(cat,start,at,chosen.scene.id),chosen.scene.nodes.choice?.choices[0].id??"support");
 assert.ok(outcome.knowledge.player.includes("city."+d.id+".attended"));
 assert.equal(W.worldCandidates(cat,outcome,at).length,0);
 assert.equal(W.worldCandidates(cat,start,{...at,day:d.day+1}).filter(x=>x.scene.cityEvent===d.id).length,0);
 assert.deepEqual(outcome.relations,start.relations);
 const full=W.worldCandidates(cat,known,at).filter(x=>x.scene.cityEvent===d.id);
 const group=full.find(x=>x.scene.participants.length>0);
 assert.ok(group);
 const shared=finish(W.beginWorldScene(cat,known,at,group.scene.id),d.annual?"join":"support");
 for(const actor of ["esteban","raven","noah","lily"].filter(x=>!group.scene.participants.includes(x)))assert.equal(M.memoryOf(shared,actor).length,0);
 if(d.annual){
  assert.ok(W.worldCandidates(cat,outcome,{...at,day:d.day+365}).some(x=>x.scene.id===chosen.scene.id));
 }else{
  assert.equal(C.eventsAt(d.day+365,d.period).length,0);
  assert.equal(P.visibleArc(outcome,d.cast[0],28).stage,3);
  assert.equal(P.visibleArc(start,d.cast[0],28),null);
 }
 const wrong={kind:"event",partner:null,participants:chosen.scene.participants,loc:d.loc,day:d.day+1,period:d.period};
 assert.ok(!E.eligibleScenes(cat,start,wrong).some(x=>x.id===chosen.scene.id));
}
let raven={...start,met:["raven"]};raven=applyRelationEffect(raven,{actor:"raven",action:"closeness",value:"familiar"});raven=applyRelationEffect(raven,{actor:"raven",action:"contact",value:true});
assert.equal(A.checkAvailability(raven,"sunset-raven","friendly",{day:264,period:1}).reason,"partner-busy");
assert.equal(P.arcProgress("esteban",28).stage,3);
assert.equal(P.arcProgress("lily",28).stage,3);
assert.equal(P.visibleArc(known,"lily",28),null);
assert.throws(()=>C.cityDate(0));
assert.throws(()=>C.eventCalendar(1,366));
console.log("City: four seasonal traditions, two one-off openings, annual recurrence, solo and collective scenes, public knowledge, calendar duties and appointment conflicts passed");
