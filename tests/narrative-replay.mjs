import assert from "node:assert/strict";
import * as N from "../src/narrative/runtime.mjs";

const scene=id=>N.catalog.find(s=>s.id===id);

// A real introduction must preserve the identity reveal and the chosen reply,
// even after the player has met the speaker and the save is reloaded.
function complete(s,pick){
 while(!N.E.currentBeat(N.catalog,s.narrative).terminal){
  const b=N.E.currentBeat(N.catalog,s.narrative);
  s={...s,narrative:N.E.advanceScene(N.catalog,s.narrative,b.choices.length?pick:null)};
 }
 return N.finish(s);
}
for(const [intro,answer,actor] of [["coffee","coffee","noah"],["town","books","lily"],["home","art","esteban"],["music","music","raven"]]){
 const start=N.start({started:true,coins:300,memories:[]});
 const active=complete(start,intro);
 assert.deepEqual(N.archivedLines(active.narrative,0),[]); // prologue
 assert.deepEqual(N.archivedLines(active.narrative,1),[]); // scene still in progress
 const finished=complete(active,answer),snapshot=JSON.stringify(finished);
 const n=N.validateNarrative(JSON.parse(snapshot).narrative,finished.day,finished.period);
 const journal=N.sharedJournal(n);
 assert.equal(journal.length,1);
 assert.equal(journal[0].historyIndex,1);
 const lines=N.archivedLines(n,journal[0].historyIndex),nodes=scene(journal[0].scene).nodes;
 assert.equal(lines.find(l=>l.speaker===actor).known,false);
 assert.equal(lines.at(-1).known,true);
 assert.equal(lines.at(-1).text,nodes[n.history[1].ending].text);
 assert.deepEqual(lines.filter(l=>l.speaker==="player").map(l=>l.text),[nodes.hello.choices.find(c=>c.id===answer).text]);
 assert.equal(JSON.stringify(n),JSON.stringify(finished.narrative));
 for(const index of [null,"1",1.5,-1,2])assert.deepEqual(N.archivedLines(n,index),[]);
 for(const changes of [{scene:"missing"},{ending:"arrival"},{choices:[]},{choices:[null]},{choices:[{node:"hello",id:"missing"}]},{slot:99}]){
  const invalid=structuredClone(n);
  Object.assign(invalid.history[1],changes);
  assert.deepEqual(N.archivedLines(invalid,1),[]);
 }
}

// Traverse all authored journal branches, checking selected choices only.
let branches=0;
function record(s,day,choices,ending){
 const period=s.periods[0],slot=N.W.worldSlot(day,period);
 const context={kind:s.kind,participants:s.participants,partner:s.partner,loc:s.locations[0],day,period};
 return {scene:s.id,context,slot,choices,ending};
}
for(const s of N.catalog.filter(x=>x.participants.length&&x.kind!=="message")){
 function walk(id,choices,lines){
  const b=s.nodes[id],next=[...lines,[b.speaker,b.text]];
  if(b.end){
   const n={...N.E.createNarrativeState(),history:[record(s,1,choices,id)]};
   const replay=N.archivedLines(n,0);
   assert.deepEqual(replay.map(l=>[l.speaker,l.text]),next,s.id+" "+id);
   branches++;
  }else if(b.next)walk(b.next,choices,next);
  else for(const c of b.choices)walk(c.next,[...choices,{node:id,id:c.id}],[...next,["player",c.text]]);
 }
 walk(s.start,[],[]);
}

// Later memories cannot rewrite Raven's previous words or the player's answer.
const chapter=scene("arc.raven.year-2"),first=scene("arc.raven.year-1");
const recordA=record(first,30,[{node:"choice",id:"a"}],"a");
const recordB=record(chapter,90,[{node:"choice",id:"b"}],"b");
const n=N.E.createNarrativeState();
n.history=[recordA,recordB];
const variant=chapter.nodes.opening.textVariants[0].memory;
const event={owner:variant.actor,key:variant.key,value:variant.value,slot:recordA.slot};
n.emotionalMemory.events=[event,{...event,slot:recordB.slot+1,value:"bar"}];
assert.deepEqual(N.sharedJournal(n).map(e=>e.historyIndex),[1,0]);
const expected=[chapter.nodes.opening,chapter.nodes.choice,chapter.nodes.choice.choices[1],chapter.nodes.b];
assert.deepEqual(N.archivedLines(n,1).map(l=>l.text),expected.map(b=>b.textVariants[0].text));

// An agreement option no longer available remains in the historical dialogue.
const review=scene("agreement.noah.review");
n.history=[record(review,20,[{node:"intro",id:"exclusive"}],"exclusive")];
n.history.push(record(review,22,[{node:"intro",id:"wait"}],"wait"));
assert.equal(N.R.agreementChoiceAllowed(n,"noah","exclusive"),false);
assert.equal(N.archivedLines(n,0)[1].text,review.nodes.intro.choices.find(c=>c.id==="exclusive").text);
assert.deepEqual(N.sharedJournal(n).map(h=>N.archivedLines(n,h.historyIndex).at(-1).text),
 [review.nodes.wait.text,review.nodes.exclusive.text]);
console.log("Journal replay: four introductions, "+branches+" authored paths, variants, agreement and invalid history passed");
