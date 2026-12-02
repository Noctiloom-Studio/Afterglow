import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import * as E from "../src/narrative/engine.mjs";
import {relationView} from "../src/narrative/relations.mjs";
import {openingScenes as C} from "../src/narrative/opening.mjs";
assert.equal(E.validateCatalog(C),true);
const destinations=JSON.parse(readFileSync(new URL("../assets/gps/destinations.json",import.meta.url),"utf8")).destinations;
for(const s of C)for(const loc of s.locations)assert.ok(destinations.some(d=>d.id===loc&&d.status==="existing"),"unknown playable location "+loc);
const ctx=(kind,loc,period,partner=null,participants=partner?[partner]:[],day=1)=>({kind,loc,period,partner,participants,day});
const play=(s,c,id,choices=[])=>{
  let active=E.beginScene(C,s,c,id),i=0;
  while(!E.currentBeat(C,active).terminal){
    const beat=E.currentBeat(C,active);
    active=E.advanceScene(C,active,beat.choices.length?choices[i++]:null);
  }
  assert.equal(i,choices.length);
  return E.finishScene(C,active);
};
const initial=E.createNarrativeState(),pro=ctx("prologue","apartment",0);
assert.equal(E.eligibleScenes(C,initial,ctx("first","cafe",0,"noah")).length,0);
for(const [choice,fact] of [["coffee","cafe"],["town","old-town"],["home","home"]]){
  const s=play(initial,pro,"prologue.arrival",[choice]);
  assert.deepEqual(s.knowledge.player,["arrival.wants-"+fact]);
  assert.equal(s.met.length,0);
  assert.equal(E.eligibleScenes(C,s,pro).length,0);
}
const start=play(initial,pro,"prologue.arrival",["coffee"]);
const introductions=C.filter(s=>s.kind==="first");
assert.equal(introductions.length,8);
let paths=0;
for(const scene of introductions){
 const c=ctx("first",scene.locations[0],scene.periods[0],scene.partner);
 assert.ok(E.eligibleScenes(C,start,c).some(s=>s.id===scene.id));
 assert.equal(E.eligibleScenes(C,start,{...c,kind:"date"}).length,0);
 for(const ch of scene.nodes.hello.choices){
  const s=play(start,c,scene.id,[ch.id]);
  assert.equal(relationView(s,scene.partner).stage,"known");
  assert.equal(relationView(s,scene.partner).contact,false);
  assert.deepEqual(s.met,[scene.partner]);
  assert.equal(E.eligibleScenes(C,s,c).length,0);
  for(const other of introductions.filter(x=>x.partner===scene.partner))
   assert.equal(E.eligibleScenes(C,s,ctx("first",other.locations[0],other.periods[0],other.partner)).length,0);
  for(const actor of ["esteban","raven","noah","lily"].filter(x=>x!==scene.partner))assert.deepEqual(s.knowledge[actor],[]);
  const follow=C.find(x=>x.id==="return."+scene.partner+".contact");
  const talk=ctx("talk",follow.locations[0],follow.periods[0],scene.partner,undefined,2);
  const later=play(s,talk,follow.id,["later"]);
  assert.equal(relationView(later,scene.partner).contact,false);
  assert.equal(E.eligibleScenes(C,later,talk).length,0);
  assert.ok(E.eligibleScenes(C,later,{...talk,day:3}).some(x=>x.id===follow.id));
  const contact=play(s,talk,follow.id,["contact"]);
  assert.equal(relationView(contact,scene.partner).contact,true);
  assert.equal(relationView(contact,scene.partner).stage,"familiar");
  assert.equal(relationView(contact,scene.partner).mutual,false);
  assert.equal(E.eligibleScenes(C,contact,talk)[0].id,"return."+scene.partner+".project");
  paths++;
 }
}
for(const scene of C.filter(s=>s.kind==="group")){
 const host=scene.partner,guest=scene.participants.find(x=>x!==host);
 const first=introductions.find(x=>x.partner===host);
 const known=play(start,ctx("first",first.locations[0],first.periods[0],host),first.id,[first.nodes.hello.choices[0].id]);
 const c=ctx("group",scene.locations[0],scene.periods[0],host,[host,guest],2);
 assert.equal(E.eligibleScenes(C,start,c).length,0);
 assert.equal(E.eligibleScenes(C,known,{...c,participants:[host]}).length,0);
 for(const choice of ["hello","quiet"]){
  const introduced=play(known,c,scene.id,[choice]);
  assert.ok(introduced.met.includes(guest));
  assert.equal(relationView(introduced,guest).stage,"known");
  assert.equal(relationView(introduced,guest).contact,false);
  assert.equal(E.eligibleScenes(C,introduced,c).length,0);
  paths++;
 }
}
console.log("Opening catalogue: "+C.length+" scenes, "+paths+" first/group branches, 3 prologue branches passed");
