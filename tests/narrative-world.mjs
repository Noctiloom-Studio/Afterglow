import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import * as W from "../src/narrative/world.mjs";
import * as E from "../src/narrative/engine.mjs";
import {openingScenes as C} from "../src/narrative/opening.mjs";
const destinations=JSON.parse(readFileSync(new URL("../assets/gps/destinations.json",import.meta.url),"utf8")).destinations;
assert.equal(W.validateWorld(destinations),true);
assert.equal(W.worldSlot(1,0),0);
assert.deepEqual(W.advanceClock(1,3),{day:2,period:0});
assert.deepEqual(W.advanceClock(7,3),{day:8,period:0});
assert.deepEqual(W.advanceClock(3,2,0),{day:3,period:2});
assert.throws(()=>W.advanceClock(1,0,-1));
assert.throws(()=>W.scheduleAt("nobody",1,0));
assert.throws(()=>W.scheduleAt("noah",0,0));
const actors=["esteban","raven","noah","lily"];
for(const actor of actors)for(let d=1;d<=7;d++)for(let p=0;p<4;p++){
 const s=W.scheduleAt(actor,d,p),next=W.scheduleAt(actor,d+7,p);
 assert.equal(s.loc,next.loc);assert.equal(s.activity,next.activity);assert.equal(s.access,next.access);
 const pres=destinations.flatMap(x=>W.presentAt(x.id,d,p)).filter(x=>x.actor===actor);
 assert.equal(pres.length,s.loc===null?0:1);
 if(s.loc)assert.equal(W.availableAt(s.loc,d,p).includes(actor),s.access==="public");
}
assert.deepEqual(W.availableAt("cafe",1,0),["raven","noah"]);
assert.deepEqual(W.availableAt("cafe",1,1),["noah","lily"]);
assert.equal(W.scheduleAt("esteban",4,1).access,"away");
assert.ok(!W.availableAt("atelier",3,1).includes("esteban"));
assert.ok(W.presentAt("atelier",3,1).some(x=>x.actor==="esteban"));
assert.equal(W.scheduleAt("lily",1,3).loc,null);
assert.deepEqual(W.nextAvailability("esteban","atelier",4,1),{day:5,period:0});
assert.deepEqual(W.nextAvailability("raven","atelier",1,0),{day:6,period:1});
assert.deepEqual(W.availableAt("atelier",6,1),["esteban","raven"]);
const original=E.createNarrativeState();
const visit=(loc,day,period)=>({loc,day,period});
const finish=(active,choices=[])=>{
 let i=0;
 while(!E.currentBeat(C,active).terminal){const b=E.currentBeat(C,active);active=E.advanceScene(C,active,b.choices.length?choices[i++]:null)}
 assert.equal(i,choices.length);return E.finishScene(C,active);
};
assert.equal(W.worldCandidates(C,original,visit("cafe",1,0)).length,0);
const started=finish(W.beginWorldScene(C,original,visit("apartment",1,0)),["coffee"]);
assert.equal(W.worldCandidates(C,started,visit("apartment",1,0)).length,0);
assert.ok(W.worldCandidates(C,started,visit("cafe",1,0)).some(x=>x.scene.id==="first.noah.morning"));
const noah=finish(W.beginWorldScene(C,started,visit("cafe",1,0),"first.noah.morning"),["coffee"]);
assert.equal(W.worldCandidates(C,noah,visit("cafe",1,0)).length,0);
assert.ok(!W.worldCandidates(C,noah,visit("cafe",1,1)).some(x=>x.scene.kind==="talk"));
assert.ok(W.worldCandidates(C,noah,visit("cafe",2,0)).some(x=>x.scene.kind==="talk"));
const ravenGroup=W.worldCandidates(C,noah,visit("cafe",3,0));
assert.equal(ravenGroup[0].scene.id,"intro.noah.raven");
assert.ok(!W.worldCandidates(C,noah,visit("cafe",2,0)).some(x=>x.scene.id==="intro.noah.raven"));
const introduced=finish(W.beginWorldScene(C,noah,visit("cafe",3,0)),["hello"]);
assert.ok(introduced.met.includes("raven"));
assert.ok(W.worldCandidates(C,introduced,visit("cafe",3,1)).some(x=>x.scene.partner==="noah"&&x.scene.kind==="talk"));
assert.equal(W.scheduleAt("raven",1,1).access,"busy");
assert.ok(!W.availableAt("restaurant",1,1).includes("raven"));
assert.equal(W.worldCandidates(C,introduced,visit("restaurant",3,2)).filter(x=>x.scene.partner==="raven"&&x.scene.kind==="talk").length,0);
assert.ok(W.worldCandidates(C,introduced,visit("restaurant",3,2)).some(x=>x.scene.id==="intro.raven.esteban"));
assert.throws(()=>W.beginWorldScene(C,started,visit("atelier",4,1)));
assert.equal(W.worldCandidates(C,started,visit("atelier",3,1)).length,0);
// Every authored opening scene has at least one actual schedule slot.
for(const scene of C.filter(x=>x.kind!=="prologue")){
 let found=false;
 for(let d=1;d<=7;d++)for(const p of scene.periods)for(const loc of scene.locations){
  if(scene.participants.every(k=>W.availableAt(loc,d,p).includes(k)))found=true;
 }
 assert.ok(found,"unreachable authored scene: "+scene.id);
}
console.log("World: 112 weekly actor slots, cycle, accessibility, clock, opening reachability and context integration passed");

 // Search actual authored encounters rather than public presence alone.
const beforeSearch=JSON.stringify(started);
assert.deepEqual(W.nextEncounter(C,started,"raven",{day:1,period:0}),{day:1,period:2,loc:"restaurant",sceneIds:["first.raven.evening"]});
assert.equal(W.nextEncounter(C,started,"raven",{day:1,period:0},{maxSlots:0}),null);
assert.deepEqual(W.nextEncounter(C,started,"esteban",{day:4,period:1}),{day:5,period:0,loc:"atelier",sceneIds:["first.esteban.studio"]});
const nextNoah=W.nextEncounter(C,noah,"noah",{day:1,period:1});
assert.equal(nextNoah.day,1);
assert.equal(nextNoah.period,1);
assert.ok(nextNoah.sceneIds.includes("intro.noah.lily"));
assert.ok(!nextNoah.sceneIds.includes("return.noah.contact"));
const nextNoahTalk=W.nextEncounter(C,noah,"noah",{day:1,period:2});
assert.equal(nextNoahTalk.day,2);
assert.equal(nextNoahTalk.period,0);
assert.ok(nextNoahTalk.sceneIds.includes("return.noah.contact"));
assert.equal(JSON.stringify(started),beforeSearch);
assert.equal(W.nextEncounter(C,W.beginWorldScene(C,started,{loc:"cafe",day:1,period:0},"first.noah.morning"),"noah",{day:1,period:0}),null);
console.log("Encounter search: current and next eligible scenes, absence, no state mutation passed");
