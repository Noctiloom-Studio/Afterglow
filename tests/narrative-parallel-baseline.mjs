// B10-R04 baseline: existing behavior only, not a policy endorsement.
import assert from "node:assert/strict";
import * as N from "../src/narrative/runtime.mjs";
import {socialView} from "../src/narrative/social.mjs";
import {applyMemoryEffect,latestMemory} from "../src/narrative/memory.mjs";
const cast=["esteban","raven","noah","lily"];
const effect=(s,actor,action,extra={})=>N.R.applyRelationEffect(s,{actor,action,...extra});
function familiar(){
 let n={...N.E.createNarrativeState(),met:[...cast]};
 for(const actor of cast){
  n=effect(n,actor,"closeness",{value:"familiar"});n=effect(n,actor,"closeness",{value:"close"});n=effect(n,actor,"contact",{value:true});
 }
 return n;
}
function romance(n,k){
 n=effect(n,k,"intent",{side:"player",value:"romantic"});
 return effect(n,k,"intent",{side:"npc",value:"romantic"});
}
const romantic=(n,k)=>N.R.interactionAllowed(n,{kind:"date",partner:k,interaction:"romantic"});
const neutral=(n,k)=>N.R.interactionAllowed(n,{kind:"talk",partner:k});
let count=0;
for(let i=0;i<cast.length;i++)for(let j=i+1;j<cast.length;j++)for(const [a,b] of [[cast[i],cast[j]],[cast[j],cast[i]]]){
 const base=familiar(),snapshot=JSON.stringify(base);
 let n=romance(base,a);n=effect(n,a,"commit");
 const first=n.relations[a];
 n=romance(n,b);assert.equal(romantic(n,a),true);assert.equal(romantic(n,b),true);
 n=effect(n,b,"commit");assert.deepEqual(n.relations[a],first);
 n=effect(n,a,"deepen");
 assert.equal(n.relations[a].bond,"deep");assert.equal(n.relations[b].bond,"couple");
 assert.deepEqual(n.social,base.social);assert.deepEqual(n.knowledge,base.knowledge);assert.deepEqual(n.emotionalMemory,base.emotionalMemory);
 // A private experience is not automatically known by the other partner.
 const privateCtx={day:2,period:0,loc:"cafe",participants:[b]};
 n=applyMemoryEffect(n,{action:"record",actor:b,subject:"player",key:"test-private",category:"moment",value:"romantic-moment",tone:"positive",source:"experienced"},privateCtx,"test.private","end");
 assert.equal(latestMemory(n,a,"test-private"),null);
 assert.equal(latestMemory(n,b,"test-private").value,"romantic-moment");
 assert.deepEqual(n.relations[a],{...first,bond:"deep"});
 const blocked=effect(n,b,"conflict",{key:"test-conflict",value:true});
 assert.equal(romantic(blocked,b),false);assert.equal(romantic(blocked,a),true);assert.equal(neutral(blocked,b),true);
 const separated=effect(blocked,b,"separate");
 assert.equal(separated.relations[a].bond,"deep");assert.equal(separated.relations[b].bond,"none");
 assert.equal(romantic(separated,b),false);assert.equal(romantic(separated,a),true);
 assert.deepEqual(separated.social,base.social);assert.equal(socialView(separated,a,b).canon.romance,false);
 for(const k of cast.filter(k=>k!==a&&k!==b)){assert.deepEqual(separated.relations[k],base.relations[k]);assert.equal(latestMemory(separated,k,"test-private"),null)}
 assert.deepEqual(JSON.parse(JSON.stringify(separated)),separated);
 assert.equal(JSON.stringify(base),snapshot);
 count++;
}
let all=familiar();
for(const k of cast){all=romance(all,k);all=effect(all,k,"commit")}
assert.equal(cast.filter(k=>all.relations[k].bond==="couple").length,4);
assert.ok(cast.every(k=>romantic(all,k)));
assert.deepEqual(all.social,{links:{},events:[]});
console.log("Parallel baseline: "+count+" ordered pairs, four simultaneous bonds, private memory, isolated conflicts and separations. Existing behavior only.");
