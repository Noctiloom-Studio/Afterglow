import assert from "node:assert/strict";
import * as N from "../src/narrative/runtime.mjs";
const cast=["esteban","raven","noah","lily"];
const effect=(s,actor,action,extra={})=>N.R.applyRelationEffect(s,{actor,action,...extra});
const romantic=(n,k)=>N.R.interactionAllowed(n,{kind:"date",partner:k,interaction:"romantic"});
function base(){
 let n=N.E.createNarrativeState();
 n=N.E.beginScene(N.catalog,n,{kind:"prologue",loc:"apartment",day:1,period:0,partner:null,participants:[]},"prologue.arrival");
 while(!N.E.currentBeat(N.catalog,n).terminal){const b=N.E.currentBeat(N.catalog,n);n=N.E.advanceScene(N.catalog,n,b.choices.length?"home":null)}n=N.E.finishScene(N.catalog,n);
 n={...n,met:[...cast]};
 for(const k of cast){n=effect(n,k,"closeness",{value:"familiar"});n=effect(n,k,"closeness",{value:"close"});n=effect(n,k,"contact",{value:true})}
 return n;
}
function approach(n,k){return effect(effect(n,k,"intent",{side:"player",value:"romantic"}),k,"intent",{side:"npc",value:"romantic"})}
function candidate(n,id,start){for(let i=0;i<28;i++){const t=N.W.advanceClock(start.day,start.period,i),actor=id.split(".")[1],d=N.W.scheduleAt(actor,t.day,t.period);if(!d.loc)continue;const c=N.W.worldCandidates(N.catalog,n,{...t,loc:d.loc}).find(c=>c.scene.id===id);if(c)return c}throw Error("no scene "+id)}
function play(n,c,choice){let active=N.E.beginScene(N.catalog,n,c.context,c.scene.id);active=N.E.advanceScene(N.catalog,active,choice);return N.E.finishScene(N.catalog,active)}
for(const a of cast)for(const b of cast.filter(k=>k!==a)){
 let n=approach(base(),a);n=effect(n,a,"commit");
 assert.equal(N.R.agreementMode(n,a),"undecided");
 const c=candidate(n,"agreement."+a+".review",{day:2,period:0});
 const active=N.E.beginScene(N.catalog,n,c.context,c.scene.id);
 assert.deepEqual(N.E.cancelScene(active),n);
 const exclusive=play(n,c,"exclusive");
 assert.equal(N.R.agreementMode(exclusive,a),"exclusive");assert.equal(N.R.romanceAgreementBlock(exclusive,b),a);
 assert.throws(()=>approach(exclusive,b),/exclusive/);
 assert.equal(romantic(exclusive,a),true);assert.equal(romantic(exclusive,b),false);
 assert.equal(N.R.interactionAllowed(exclusive,{kind:"date",partner:b,interaction:"neutral"}),true);
 assert.deepEqual(exclusive.relations[b],n.relations[b]);assert.deepEqual(exclusive.social,n.social);
 assert.deepEqual(N.validateNarrative(JSON.parse(JSON.stringify(exclusive)),c.context.day,c.context.period),exclusive);
 let invalid=JSON.parse(JSON.stringify(exclusive));invalid.relations[b].playerIntent="romantic";assert.throws(()=>N.validateNarrative(invalid,c.context.day,c.context.period),/accord exclusif/);
 const separated=effect(exclusive,a,"separate");assert.equal(N.R.agreementMode(separated,a),"undecided");assert.equal(N.R.romanceAgreementBlock(separated,b),null);assert.equal(romantic(approach(separated,b),b),true);
 const open=play(exclusive,candidate(exclusive,"agreement."+a+".review",N.W.advanceClock(c.context.day,c.context.period,4)),"nonexclusive");
 assert.equal(N.R.agreementMode(open,a),"nonexclusive");assert.equal(N.R.romanceAgreementBlock(open,b),null);
 let two=approach(open,b);
 assert.equal(N.R.canChooseAgreement(two,a,"exclusive"),false);
 assert.equal(N.R.canChooseAgreement(two,b,"exclusive",{newBond:true}),false);
 assert.equal(N.R.canChooseAgreement(two,b,"nonexclusive",{newBond:true}),true);
 assert.throws(()=>effect(two,a,"agreement",{value:"exclusive"}),/incompatible/);
 const close=candidate(two,"agreement."+b+".end-approach",N.W.advanceClock(c.context.day,c.context.period,12));
 const ended=play(two,close,"friend");assert.equal(ended.relations[b].playerIntent,"friendly");assert.equal(N.R.canChooseAgreement(ended,a,"exclusive"),true);
 two=effect(two,b,"commit");two=effect(two,b,"agreement",{value:"nonexclusive"});
 assert.equal(two.relations[a].bond,"couple");assert.equal(two.relations[b].bond,"couple");
 assert.equal(romantic(two,a),true);assert.equal(romantic(two,b),true);
 // Old/undefined agreement must not be interpreted retroactively as exclusive.
 let legacy=approach(n,b);assert.equal(romantic(legacy,b),true);
 assert.equal(N.R.canChooseAgreement(legacy,b,"nonexclusive",{newBond:true}),false);
 assert.equal(N.R.agreementMode(legacy,a),"undecided");
 // Actual authored intent choice is absent and direct invocation rejected.
 const intent=N.catalog.find(x=>x.id==="arc."+b+".intent");
 const opening={...exclusive,active:{scene:intent.id,node:intent.start,choices:[],context:{kind:"talk",partner:b,participants:[b],loc:intent.locations[0],day:3,period:intent.periods[0]}}};
 const fixture=N.E.advanceScene(N.catalog,opening);
 assert.deepEqual(N.E.currentBeat(N.catalog,fixture).choices.map(x=>x.id),["friend","wait"]);
 assert.throws(()=>N.E.advanceScene(N.catalog,fixture,"romance"),/invalid choice/);
}
console.log("Agreements: twelve ordered pairs, exclusive gate, nonexclusive agreement, legacy, separation, closure of approach and choice filtering passed");
