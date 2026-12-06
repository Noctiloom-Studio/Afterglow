import assert from "node:assert/strict";
import * as N from "../src/narrative/runtime.mjs";
const s={started:true,coins:300,sleptDay:0,day:1,period:0,focus:"esteban",memories:[],narrative:N.E.createNarrativeState()};
let next=N.start(s);
assert.equal(next.narrative.active.scene,"prologue.arrival");
function finish(s,choice){let n=s.narrative;while(!N.E.currentBeat(N.catalog,n).terminal){const b=N.E.currentBeat(N.catalog,n);n=N.E.advanceScene(N.catalog,n,b.choices.length?choice:null)}return N.finish({...s,narrative:n})}
next=finish(next,"coffee");
assert.equal(next.day,1);assert.equal(next.period,0);assert.deepEqual(next.narrative.met,[]);
assert.equal(next.narrative.active.scene,"first.noah.morning");
next=finish(next,"coffee");
assert.equal(next.period,1);assert.deepEqual(next.narrative.met,["noah"]);
assert.equal(next.narrative.relations.noah.contact,false);
assert.equal(next.coins,280);
while(next.day<2)next=N.tick(next,N.workBlock(next)?"sleep":"work");
next=N.visit(next,"cafe","return.noah.contact");
next=finish(next,"contact");
assert.equal(next.narrative.relations.noah.contact,true);
assert.equal(N.validateNarrative(JSON.parse(JSON.stringify(next.narrative)),next.day,next.period).met[0],"noah");
assert.throws(()=>N.validateNarrative({},1,0));assert.throws(()=>N.tick(N.start(s),"work"));
console.log("Runtime: prologue, real first encounter, clock, contact and save validation passed");

for(const [choice,scene,partner,period,reply] of [
 ["coffee","first.noah.morning","noah",0,"coffee"],["town","first.lily.day","lily",0,"books"],
 ["home","first.esteban.beach","esteban",0,"art"],["music","first.raven.evening","raven",2,"music"]
]){
 const branch=finish(N.start(s),choice);
 assert.equal(branch.narrative.active.scene,scene);
 assert.equal(branch.period,period);
 assert.equal(branch.coins,300);
 assert.ok(N.openingInProgress(branch.narrative));
 assert.throws(()=>N.tick(branch,"sleep"),/scène/);
 assert.equal(N.validateNarrative(JSON.parse(JSON.stringify(branch.narrative)),1,period).active.scene,scene);
 const met=finish(branch,reply);
 assert.deepEqual(met.narrative.met,[partner]);
 assert.equal(met.coins,280);
 assert.equal(met.period,period+1);
}
const first=finish(N.start(s),"coffee");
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

 // Group journal records list every witnessed participant exactly once.
const groupHistory={...N.E.createNarrativeState(),history:[{scene:"prologue.arrival",slot:0,context:{kind:"prologue",participants:[],partner:null,day:1,period:0}},{scene:"social.atelier.first",slot:21,context:{kind:"group",participants:["raven","esteban"],partner:"raven",day:6,period:1}}]};
groupHistory.emotionalMemory.events.push({owner:"esteban",subject:"player",key:"private-test",value:"private",category:"observation"});
const journal=N.sharedJournal(groupHistory);
assert.equal(journal.length,1);
assert.deepEqual(journal[0].participants,["raven","esteban"]);
assert.equal(journal[0].title,N.catalog.find(s=>s.id==="social.atelier.first").title);
assert.ok(!JSON.stringify(journal).includes("private-test"));
assert.equal(journal.filter(e=>e.participants.includes("noah")).length,0);
console.log("Shared journal: group participants, no duplicates, no private NPC memories passed");

 // Gift records are scoped to the actual recipient and player; no automatic romance.
const giftBase={...next,started:true,flags:{},day:2,period:0};
assert.equal(N.giftStatus(giftBase,"noah").ok,true);
const gift=N.recordGift(giftBase,"noah","tea","Thé du littoral");
assert.equal(N.R.relationView(gift.narrative,"noah").scores.complicity,N.R.relationView(giftBase.narrative,"noah").scores.complicity+4);
assert.equal(N.R.relationView(gift.narrative,"noah").bond,"none");
assert.equal(N.giftStatus(gift,"noah").reason,"daily");
assert.throws(()=>N.recordGift(gift,"noah","generic","Un petit présent"));
assert.equal(N.giftStatus(giftBase,"lily").reason,"unknown");
assert.equal(N.giftStatus({...giftBase,period:3},"noah").reason,"sleep");
assert.equal(N.giftStatus({...giftBase,period:3,sleptDay:giftBase.day},"noah").reason,"unavailable");
assert.equal(N.giftJournal(gift.narrative).length,1);
assert.deepEqual(gift.narrative.emotionalMemory.events.filter(e=>e.key==="gift-tea").map(e=>e.owner),["noah","player"]);
assert.deepEqual(giftBase.flags,{});
console.log("Gift: daily limit, availability, actual recipient, no automatic romance and journal passed");

const valid=JSON.parse(JSON.stringify(next.narrative));
function rejects(change){const copy=JSON.parse(JSON.stringify(valid));change(copy);assert.throws(()=>N.validateNarrative(copy,next.day,next.period),/Sauvegarde narrative invalide/)}
rejects(x=>x.history[0].context.participants=["raven"]);
rejects(x=>x.history[0].choices[0].id="invalid");
rejects(x=>x.history[0].slot=1);
rejects(x=>x.emotionalMemory.events.push(null));
rejects(x=>x.social.links["raven:esteban"]={rapport:-1,tension:0});
rejects(x=>x.messaging.pending.push({kind:"reply",actor:"noah",topic:"hello-noah",choice:"news",due:N.W.worldSlot(next.day,next.period)+1,origin:"sms-999"}));
const partial=N.start(s);
assert.equal(N.validateNarrative(partial.narrative,1,0).active.scene,"prologue.arrival");
const impossible=JSON.parse(JSON.stringify(partial.narrative));impossible.active.node="coffee";
assert.throws(()=>N.validateNarrative(impossible,1,0),/Sauvegarde narrative invalide/);
assert.deepEqual(N.validateNarrative(valid,next.day,next.period),valid);
console.log("Save integrity: authored paths, chronology, memories, links and orphan replies passed");

// 13-01: no free generic advance, no debt, at most three active periods, paid conversations once.
const intro=finish(N.start(s),"home");
const dayOne={...intro,narrative:N.E.cancelScene(intro.narrative)}; // Isolate economy from onboarding.
assert.throws(()=>N.tick(dayOne));
let work=N.tick(dayOne,"work");assert.equal(work.coins,400);assert.equal(work.period,1);
work=N.tick(work,"work");assert.equal(work.coins,450);assert.equal(work.workCount,2);assert.equal(work.period,2);
assert.throws(()=>N.tick(work,"work"),/Deux périodes/);assert.equal(work.coins,450);
work=N.tick(work,"solo");assert.equal(work.coins,420);assert.equal(work.period,3);assert.ok(N.sleepRequired(work));
assert.throws(()=>N.tick(work,"work"),/dormir/);assert.throws(()=>N.tick(work,"solo"),/dormir/);
const morning=N.tick(work,"sleep");assert.equal(morning.day,2);assert.equal(morning.period,0);assert.equal(morning.coins,420);assert.equal(morning.workCount,0);assert.equal(N.workReward(morning),100);assert.equal(morning.sleptDay,1);
const early=N.tick(dayOne,"sleep");assert.equal(early.sleptDay,1);const night=N.tick(N.tick(early,"work"),"solo");assert.equal(night.period,3);assert.equal(night.coins,370);assert.equal(N.sleepRequired(night),false);assert.equal(N.tick(night,"work").day,2);
assert.throws(()=>N.tick({...dayOne,coins:0},"solo"),/Solde insuffisant/);assert.equal(N.tick({...dayOne,coins:0},"work").coins,100);
assert.throws(()=>N.visit({...dayOne,coins:19},"cafe","first.noah.morning"),/Solde insuffisant/);
const opened=N.visit(dayOne,"cafe","first.noah.morning");assert.equal(opened.coins,300);assert.equal(finish(opened,"coffee").coins,280);
assert.equal(N.sceneCost({kind:"group",participants:["noah","lily"]}),25);assert.equal(N.sceneCost({kind:"date",purpose:"friendly",participants:["noah"]}),50);assert.equal(N.sceneCost({kind:"date",purpose:"romantic",participants:["noah"]}),80);
const greeting=N.greet(next,"noah");assert.equal(greeting.coins,next.coins-5);assert.equal(greeting.period,next.period);assert.throws(()=>N.greet({...next,coins:4},"noah"),/Solde insuffisant/);
console.log("13-01: daily sleep, work revenue, no free advance, costs and free recovery passed");

// B10-R02: real terminal scene, explicit replies, no extra cost or time.
function photoTerminal(s,choice){while(!N.E.currentBeat(N.catalog,s.narrative).terminal){const b=N.E.currentBeat(N.catalog,s.narrative);s={...s,narrative:N.E.advanceScene(N.catalog,s.narrative,b.choices.length?choice:null)}}return s}
let pb={...s,name:"Camille",gender:"f",memories:[]};
pb=finish(N.start(pb),"coffee");
assert.equal(N.photoOffer(pb),null);
let firstPhoto=photoTerminal(pb,"coffee");
assert.equal(N.photoOffer(firstPhoto).accepted,false);
assert.throws(()=>N.finish(firstPhoto,{photo:{frame:1,mode:"friendly"}}),/accord/);
pb=N.finish(firstPhoto);
while(pb.day<2)pb=N.tick(pb,N.workBlock(pb)?"sleep":"work");
const end=photoTerminal(N.visit(pb,"cafe","return.noah.contact"),"contact");
const offer=N.photoOffer(end);assert.equal(offer.accepted,true);assert.deepEqual(offer.participants,["noah"]);assert.equal(offer.romanticAvailable,false);
assert.equal(N.photoOffer(end,"romantic").accepted,false);
const before=JSON.stringify(end);
assert.throws(()=>N.finish(end,{photo:{frame:4,mode:"friendly"}}),/Photo invalide/);
assert.equal(JSON.stringify(end),before);
const regular=N.finish(end),captured=N.finish(end,{photo:{frame:1,mode:"friendly"}});
assert.equal(captured.coins,regular.coins);assert.equal(captured.day,regular.day);assert.equal(captured.period,regular.period);
assert.deepEqual(captured.narrative,regular.narrative);
assert.equal(captured.memories.length,regular.memories.length+1);
const saved=JSON.parse(JSON.stringify(captured)),photo=saved.memories.at(-1).photo;
assert.deepEqual(photo.participants,["noah"]);assert.deepEqual(photo.consent,["noah"]);assert.equal(photo.loc,"cafe");assert.equal(photo.frame,1);
assert.ok(N.validatePhotos(saved));assert.equal(N.photoOffer(saved),null);assert.throws(()=>N.finish(saved,{photo:{frame:1,mode:"friendly"}}));
for(const change of [p=>p.frame=9,p=>p.loc="beach",p=>p.consent=[],p=>p.participants=["raven"],p=>p.slot++]){const bad=JSON.parse(JSON.stringify(saved));change(bad.memories.at(-1).photo);assert.throws(()=>N.validatePhotos(bad))}
assert.ok(N.validatePhotos({...saved,memories:[{id:"old",key:"noah",name:"Photo de Noah · cadre 1",day:1,photo:{frame:0,gender:"f",name:"Camille"}}]}));
console.log("Photobooth: terminal consent, refusal, atomic completion, history integrity and legacy photo passed");

for(const [opening,reply,actor] of [
 ["coffee","coffee","noah"],["town","books","lily"],["home","art","esteban"],["music","music","raven"]
]){
 let run=finish(finish(N.start(s),opening),reply);
 const seen=[];
 const topics=N.catalog.filter(scene=>scene.id.startsWith("daily."+actor+".")).length;
 for(let i=0;i<=topics;i++){
  let encounter;
  while(!encounter){
   const {loc,access}=N.W.scheduleAt(actor,run.day,run.period);
   if(loc&&access==="public"&&!N.sleepRequired(run)){
    encounter=N.W.worldCandidates(N.catalog,run.narrative,{loc,day:run.day,period:run.period})
     .find(x=>x.scene.id.startsWith("daily."+actor+"."));
   }
   if(!encounter)run=N.tick(run,N.workBlock(run)?"sleep":"work");
  }
  const {scene,context}=encounter,day=run.day;
  assert.ok(day>1);
  seen.push(scene.id);
  run=finish(N.visit(run,context.loc,scene.id),i%2?"b":"a");
  assert.ok(run.narrative.emotionalMemory.events.some(e=>e.scene===scene.id&&e.owner===actor&&e.subject==="player"&&e.source==="told"));
  for(let period=0;period<4;period++){
   const {loc,access}=N.W.scheduleAt(actor,day,period);
   if(loc&&access==="public")assert.ok(!N.W.worldCandidates(N.catalog,run.narrative,{loc,day,period}).some(x=>x.scene.id.startsWith("daily."+actor+".")));
  }
 }
 assert.equal(new Set(seen.slice(0,topics)).size,topics);
 assert.equal(seen[topics],seen[0]);
 assert.deepEqual(run.narrative.met,[actor]);
 N.validateNarrative(JSON.parse(JSON.stringify(run.narrative)),run.day,run.period);
}
console.log("Daily scenes: actor-specific disclosures, one per civil day and all scenes unique before rotation passed");

const dialogueOwners=new Map();
for(const scene of N.catalog)for(const beat of Object.values(scene.nodes)){
 if(["player","narrator"].includes(beat.speaker))continue;
 for(const {text} of [beat,...(beat.textVariants??[])]){
  const normalized=text.toLocaleLowerCase("fr").replace(/[^\p{L}\p{N}]+/gu," ").trim();
  assert.equal(dialogueOwners.get(normalized)??beat.speaker,beat.speaker,"shared protagonist line: "+text);
  dialogueOwners.set(normalized,beat.speaker);
 }
}
for(const date of N.catalog.filter(scene=>scene.purpose==="romantic")){
 for(const followup of ["a","b"]){
  const [loc]=date.locations,[period]=date.periods;
  let fixture={...N.E.createNarrativeState(),active:{
   scene:date.id,node:date.start,choices:[],
   context:{kind:"date",partner:date.partner,participants:date.participants,loc,period,day:1}
  }};
  const heard=[];
  while(!N.E.currentBeat(N.catalog,fixture).terminal){
   const beat=N.E.currentBeat(N.catalog,fixture);
   if(beat.speaker===date.partner)heard.push(beat.text);
   fixture=N.E.advanceScene(N.catalog,fixture,beat.choices.length?(fixture.active.node==="hello"?"share":followup):null);
  }
  assert.equal(heard.length,4);
  assert.deepEqual(fixture.active.choices.map(x=>x.id),["share",followup]);
  const ending=date.nodes[fixture.active.node];
  assert.ok(ending.effects.some(effect=>effect.type==="memory"&&effect.subject==="player"));
 }
}
console.log("Protagonist voices are distinct and romantic disclosures lead through a second player choice");

// Raven remembers the player's preference, including after a saved-game round trip.
function ravenChapter(state,index,node="opening"){
 const definition=N.catalog.find(s=>s.id==="arc.raven.year-"+index);
 return {...state,active:{scene:definition.id,node,context:{kind:"talk",partner:"raven",participants:["raven"],loc:"restaurant",day:100+index*70,period:2},choices:[]}};
}
const legacy=N.E.createNarrativeState();
const legacyLine=N.E.currentBeat(N.catalog,ravenChapter(legacy,2)).text;
const paths=["a","b"].map(choice=>{
 let n=ravenChapter(legacy,1);
 n=N.E.advanceScene(N.catalog,n);
 n=N.E.advanceScene(N.catalog,n,choice);
 return JSON.parse(JSON.stringify(N.E.finishScene(N.catalog,n)));
});
for(const [i,state] of paths.entries()){
 const beat=N.E.currentBeat(N.catalog,ravenChapter(state,2));
 assert.notEqual(beat.text,legacyLine);
 assert.match(beat.text,i===0?/lundi/:/sans ampli/);
 let fourth=ravenChapter(state,4);
 fourth=N.E.advanceScene(N.catalog,fourth);
 fourth=N.E.advanceScene(N.catalog,fourth,i===0?"b":"a");
 const revised=N.E.finishScene(N.catalog,fourth);
 const finale=N.E.currentBeat(N.catalog,ravenChapter(revised,5));
 assert.match(finale.text,i===0?/près de la scène/:/sur le quai/);
}
console.log("Raven: year-long dialogue remembers both preferences, supports changing one's mind and preserves existing stories");


// The other three paths use the same memory reader with independently written outcomes.
for(const [actor,key,review,first,second] of [
 ["esteban","esteban-shared-time",3,/quai/,/agenda/],
 ["noah","noah-care-together",4,/petite boîte/,/gardé une chaise/],
 ["lily","lily-shared-words",4,/enveloppe|livre/,/pont/]
]){
 const chapter=(state,index)=>{
  const scene=N.catalog.find(s=>s.id==="arc."+actor+".year-"+index);
  return {...state,active:{scene:scene.id,node:scene.start,choices:[],context:{
   kind:scene.kind,loc:scene.locations[0],partner:actor,participants:[actor],day:100+index*70,period:scene.periods[0]
  }}};
 };
 function complete(state,index,choice){
  let active=chapter(state,index);
  active=N.E.advanceScene(N.catalog,active);
  active=N.E.advanceScene(N.catalog,active,choice);
  return JSON.parse(JSON.stringify(N.E.finishScene(N.catalog,active)));
 }
 const line=(n,index)=>N.E.currentBeat(N.catalog,chapter(n,index)).text;
 const legacy=N.E.createNarrativeState(),early=complete(legacy,1,"a"),other=complete(legacy,1,"b");
 assert.notEqual(line(early,2),line(legacy,2));
 assert.match(line(early,2),first);
 assert.match(line(other,2),second);
 const switched=complete(early,review,"b");
 assert.equal(line(switched,5),line(other,5));
 assert.notEqual(line(switched,5),line(early,5));
 assert.equal(switched.emotionalMemory.events.filter(e=>e.owner===actor&&e.key===key).length,2);
}
console.log("Esteban, Noah and Lily: independent histories and revised preferences change the last chapter");
