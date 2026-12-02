import * as M from "../src/narrative/memory.mjs";
import * as E from "../src/narrative/engine.mjs";
import {openingScenes} from "../src/narrative/opening.mjs";
import {memoryScenes} from "../src/narrative/memory-scenes.mjs";

function testMemory(M){
 const {createMemory,memoryOf,latestMemory,promisesOf,memoryMatches,applyMemoryEffect}=M;
 let n=0;const ck=(x,msg)=>{if(!x)throw Error(msg);n++};const bad=(f,msg)=>{let b=false;try{f()}catch{b=true}ck(b,msg)};
 const original={emotionalMemory:createMemory()},ctx={day:1,period:0,loc:"cafe",participants:["noah"]};
 const pref={action:"record",actor:"noah",subject:"player",key:"drink",category:"preference",value:"black-coffee",tone:"neutral",source:"told"};
 const apply=(s,e,c=ctx,scene="test",ending="end")=>applyMemoryEffect(s,e,c,scene,ending);
 let s=apply(original,pref);
 ck(latestMemory(s,"noah","drink").value==="black-coffee","preference");
 ck(memoryOf(s,"raven").length===0,"no omniscience");
 ck(memoryOf(s,"player").length===0,"owner isolated");
 ck(memoryOf(original,"noah").length===0,"immutable");
 ck(memoryOf(apply(s,pref),"noah").length===1,"same event idempotent");
 s=apply(s,{...pref,value:"tea"},{...ctx,day:2});
 ck(memoryOf(s,"noah").length===2&&latestMemory(s,"noah","drink").value==="tea","changed preference, history retained");
 ck(memoryMatches(s,{actor:"noah",key:"drink",test:"value",value:"tea"},4),"current memory requirement");
 ck(!memoryMatches(s,{actor:"noah",key:"drink",test:"value",value:"black-coffee"},4),"old preference not current");
 bad(()=>apply(s,{...pref,actor:"raven"}),"absent owner");
 bad(()=>apply(s,{...pref,subject:"raven"}),"absent subject");
 const group={...ctx,day:3,participants:["noah","raven"]};
 bad(()=>apply(s,{action:"share",key:"private",from:"noah",actor:"raven"},group),"unlearned fact");
 s=apply(s,{action:"share",key:"drink",from:"noah",actor:"raven"},group);
 ck(latestMemory(s,"raven","drink").reportedBy==="noah","explicit disclosure provenance");
 ck(memoryOf(s,"lily").length===0,"no broadcast");
 const promise={action:"promise",key:"bring-book",from:"player",to:"noah",dueIn:4};
 s=apply(s,promise,ctx,"promise");
 ck(promisesOf(s,"noah",4)[0].status==="pending","deadline inclusive");
 ck(promisesOf(s,"noah",5)[0].status==="overdue","overdue not automatically broken");
 ck(promisesOf(s,"raven",5).length===0,"private promise");
 bad(()=>apply(s,promise),"duplicate promise");
 bad(()=>apply(s,{action:"resolve",key:"bring-book",from:"player",to:"raven",value:"kept"},group),"wrong party");
 const resolved=apply(s,{action:"resolve",key:"bring-book",from:"player",to:"noah",value:"kept"},{...ctx,day:3},"kept");
 ck(promisesOf(resolved,"noah",8)[0].status==="kept","late fulfillment");
 ck(promisesOf(s,"noah",8)[0].status==="overdue","immutable promise");
 ck(memoryMatches(resolved,{actor:"noah",key:"bring-book",test:"promise",value:"kept"},8),"promise gate");
 bad(()=>apply(resolved,{action:"resolve",key:"bring-book",from:"player",to:"noah",value:"broken"}),"cannot rewrite outcome");
 ck(memoryOf(JSON.parse(JSON.stringify(resolved)),"noah").length===2,"serialization");
 return n;
}

function integration(E,M,C){
 let n=0;const ck=(x,msg)=>{if(!x)throw Error(msg);n++};
 const ctx=(kind,loc,period,partner=null,day=1)=>({kind,loc,period,partner,participants:partner?[partner]:[],day});
 const play=(s,c,id,choices=[])=>{let a=E.beginScene(C,s,c,id),i=0;while(!E.currentBeat(C,a).terminal){const b=E.currentBeat(C,a);a=E.advanceScene(C,a,b.choices.length?choices[i++]:null)}return E.finishScene(C,a)};
 ck(E.validateCatalog(C),"valid combined catalogue");
 const initial=play(E.createNarrativeState(),ctx("prologue","apartment",0),"prologue.arrival",["coffee"]);
 for(const [actor,loc,period,variant,choice,key,oldValue,newValue] of [
 ["noah","cafe",0,"morning","coffee","drink","black-coffee","tea"],
 ["lily","books",1,"day","books","reading","travel-stories","mystery"],
 ["raven","restaurant",2,"evening","music","music","live-music","quiet-evening"],
 ["esteban","atelier",1,"studio","art","interest","photography","architecture"]]){
 const first=ctx("first",loc,period,actor);
 let s=play(initial,first,"first."+actor+"."+variant,[choice]);
 ck(M.latestMemory(s,actor,key)?.value===oldValue,"initial preference "+actor);
 const talk=ctx("talk",loc,period,actor,2);
 ck(!E.eligibleScenes(C,s,talk).some(x=>x.id.startsWith("memory.")),"contact before recall");
 s=play(s,talk,"return."+actor+".contact",["contact"]);
 const later={...talk,day:3};
 ck(E.eligibleScenes(C,s,later)[0].id==="memory."+actor+".recall","priority memory "+actor);
 const changed=play(s,later,"memory."+actor+".recall",["change"]);
 ck(M.latestMemory(changed,actor,key).value===newValue,"changed preference");
 ck(E.eligibleScenes(C,changed,{...later,day:4})[0].id==="memory."+actor+".revised","recall new preference");
 const same=play(s,later,"memory."+actor+".recall",["same"]);
 ck(M.latestMemory(same,actor,key).value===oldValue,"same preference");
 ck(JSON.stringify(same.relations)===JSON.stringify(changed.relations),"equal scores distinct story");
 const a=E.beginScene(C,s,later,"memory."+actor+".recall");
 ck(M.latestMemory(E.cancelScene(a),actor,key).value===oldValue,"cancel no memory");
 }
 return n;
}
console.log(`Memory: ${testMemory(M)} unit assertions, ${integration(E,M,[...openingScenes,...memoryScenes])} integration assertions passed`);
