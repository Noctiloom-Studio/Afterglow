import * as E from "./engine.mjs";
import {applyMemoryEffect} from "./memory.mjs";
import * as W from "./world.mjs";
import * as A from "./appointments.mjs";
import * as M from "./messaging.mjs";
import * as R from "./relations.mjs";
import * as C from "./civil-calendar.mjs";
import * as City from "./city-calendar.mjs";
import * as P from "./arcs.mjs";
import {openingScenes} from "./opening.mjs";
import {memoryScenes} from "./memory-scenes.mjs";
import {socialScenes} from "./social-scenes.mjs";
import {appointmentScenes} from "./appointment-scenes.mjs";
import {personalScenes} from "./personal-scenes.mjs";
import {cityScenes} from "./city-scenes.mjs";
export const catalog=[...openingScenes,...memoryScenes,...socialScenes,...appointmentScenes,...personalScenes,...cityScenes];
E.validateCatalog(catalog);
export {E,W,A,M,R,C,City,P};
export const now=s=>({day:s.day,period:s.period});
export function sync(s){return {...s,stats:Object.fromEntries(Object.keys(s.narrative.relations).map(k=>[k,["affinity","trust","attraction","complicity","commitment"].map(d=>R.relationView(s.narrative,k).scores[d])]))}}
export function tick(s){
 if(s.narrative.active)throw Error("Terminez d'abord la scène.");
 const t=W.advanceClock(s.day,s.period);return sync({...s,...t,arrivalResume:null,narrative:M.tickMessaging(s.narrative,t,{spontaneous:true})});
}
export function start(s){
 const ctx={kind:"prologue",loc:"apartment",day:1,period:0,partner:null,participants:[]};
 return sync({...s,day:1,period:0,arrivalResume:null,narrative:E.beginScene(catalog,E.createNarrativeState(),ctx,"prologue.arrival")});
}
export function visit(s,loc,id=null){
 const n=W.beginWorldScene(catalog,s.narrative,{loc,...now(s)},id);
 return {...s,narrative:n,focus:n.active.context.partner??s.focus};
}
export function finish(s){
 const active=s.narrative.active,scene=catalog.find(x=>x.id===active.scene);
 let next=sync({...s,narrative:E.finishScene(catalog,s.narrative)});
 if(active.context.kind==="prologue")return {...next,arrivalResume:active.node==="coffee"?"cafe":active.node==="town"?"guide":"apartment",focus:active.node==="coffee"?"noah":next.focus};
 if(active.context.kind!=="prologue"){
  const k=active.context.partner;
  if(k&&(active.context.kind==="date"||scene.id.startsWith("arc."))){
   const id=k+":"+scene.id;
   if(!next.memories.some(m=>m.id===id))next={...next,memories:[...next.memories,{id,key:k,name:scene.title,day:s.day}]};
  }
  next=tick(next);
 }
 return next;
}
// Presentation only: an introduction reveals a name in its authored beat.
export function identityRevealed(n,actor){
 if(n.met.includes(actor))return true;
 const active=n.active;if(!active)return false;
 const scene=catalog.find(x=>x.id===active.scene);
 if(scene?.kind==="first")return scene.partner===actor&&scene.nodes[active.node]?.end===true;
 if(scene?.id.startsWith("intro."))return scene.nodes.guest?.speaker===actor&&(active.node==="guest"||scene.nodes[active.node]?.end===true);
 // Explicit introduction beats for hosted dates, studio visits and openings.
 const revealNode=({"date.studio-visit.first":"host","date.quiet-coffee.first":"host","social.atelier.first":"explain","city.portraits-opening.first":"hello","city.raven-opening.first":"hello"})[scene?.id];
 if(revealNode&&scene.nodes[revealNode].speaker===actor){
  let node=scene.start;
  for(let i=0;i<Object.keys(scene.nodes).length;i++){
   if(node===revealNode)return true;
   if(node===active.node)break;
   const beat=scene.nodes[node],choice=active.choices.find(c=>c.node===node);
   node=beat?.next??beat?.choices?.find(c=>c.id===choice?.id)?.next;
   if(!node)break;
  }
  return false;
 }
 return true;
}
export function normalizeArrivalResume(s){
 const opening=s.narrative.history.find(h=>h.scene==="prologue.arrival");
 const expected=opening?.ending==="coffee"?"cafe":opening?.ending==="town"?"guide":opening?.ending==="stay"?"apartment":null;
 return s.started&&s.day===1&&s.period===0&&!s.narrative.active&&s.arrivalResume===expected&&s.narrative.history.length===1?expected:null;
}
// Gifts preserve the existing daily limit and score; the actual recipient
// remembers the object. No relationship stage or intention is changed.
export function giftStatus(s,actor){
 if(!s.started||s.narrative.active||!s.narrative.met.includes(actor))return {ok:false,reason:"unknown"};
 if(s.flags[actor+":giftDay"]===s.day)return {ok:false,reason:"daily"};
 const slot=W.worldSlot(s.day,s.period);
 if(A.appointmentList(s.narrative).some(x=>x.status==="accepted"&&x.slot===slot))return {ok:false,reason:"appointment"};
 const duty=W.scheduleAt(actor,s.day,s.period);
 return duty.access==="public"&&duty.loc?{ok:true,loc:duty.loc}:{ok:false,reason:"unavailable"};
}
export function recordGift(s,actor,id,name){
 const status=giftStatus(s,actor);
 if(!status.ok)throw Error("Cadeau indisponible");
 if(!/^[a-z][a-z0-9-]{0,40}$/.test(id)||typeof name!=="string"||!name.trim())throw Error("Cadeau invalide");
 const ctx={day:s.day,period:s.period,loc:status.loc,participants:[actor]};
 let n=R.applyRelationEffect(s.narrative,{actor,action:"score",dimension:"complicity",delta:4});
 for(const [owner,subject,value] of [[actor,"player","received"],["player",actor,"given"]]){
  n=applyMemoryEffect(n,{action:"record",actor:owner,subject,key:"gift-"+id,category:"attention",value,tone:"positive",source:"experienced"},ctx,"gift."+id,"given");
 }
 return sync({...s,narrative:n,flags:{...s.flags,[actor+":giftDay"]:s.day,[actor+":gift"]:name}});
}
export function giftJournal(n){
 return n.emotionalMemory.events.filter(e=>e.owner==="player"&&e.category==="attention"&&e.value==="given"&&e.key.startsWith("gift-")).map(e=>({actor:e.subject,id:e.key.slice(5),slot:e.slot,loc:e.loc}));
}
// Player-facing journal: one record per lived encounter, including co-present
// hosts, never the NPCs' private memory store.
export function sharedJournal(n){
 return n.history.filter(h=>h.context.participants.length>0&&h.context.kind!=="message").map(h=>({
  scene:h.scene,slot:h.slot,day:h.context.day,period:h.context.period,
  participants:[...h.context.participants],partner:h.context.partner??h.context.participants[0],
  title:catalog.find(x=>x.id===h.scene)?.title??"Rencontre"
 })).reverse();
}
export function validateNarrative(n,day,period){
 const obj=x=>x&&typeof x==="object"&&!Array.isArray(x),actors=["esteban","raven","noah","lily"],slot=W.worldSlot(day,period),ok=v=>{if(!v)throw Error("Sauvegarde narrative invalide")};
 ok(obj(n)&&n.version===1&&Array.isArray(n.met)&&n.met.every(k=>actors.includes(k))&&new Set(n.met).size===n.met.length&&obj(n.knowledge)&&[...actors,"player"].every(k=>Array.isArray(n.knowledge[k])&&n.knowledge[k].every(x=>typeof x==="string")));
 ok(obj(n.relations)&&actors.every(k=>{const r=n.relations[k];return obj(r)&&obj(r.scores)&&["affinity","trust","attraction","complicity","commitment"].every(x=>Number.isFinite(r.scores[x])&&r.scores[x]>=0&&r.scores[x]<=100)&&["known","familiar","close"].includes(r.closeness)&&["undecided","friendly","romantic"].includes(r.playerIntent)&&["undecided","friendly","romantic"].includes(r.npcIntent)&&["none","couple","deep"].includes(r.bond)&&typeof r.contact==="boolean"&&Array.isArray(r.boundaries)&&Array.isArray(r.conflicts)}));
 ok(Array.isArray(n.history)&&n.history.every(h=>obj(h)&&catalog.some(s=>s.id===h.scene&&s.nodes[h.ending]?.end===true)&&Number.isSafeInteger(h.slot)&&h.slot>=0&&h.slot<=slot&&obj(h.context)&&Array.isArray(h.choices)));
 ok(obj(n.emotionalMemory)&&Array.isArray(n.emotionalMemory.events)&&Array.isArray(n.emotionalMemory.promises)&&obj(n.social)&&obj(n.social.links)&&Array.isArray(n.social.events));
 ok(obj(n.appointments)&&Number.isSafeInteger(n.appointments.nextId)&&n.appointments.nextId>=1&&Array.isArray(n.appointments.items)&&n.appointments.items.every(x=>obj(x)&&A.activityList().some(a=>a.id===x.activity&&a.partner===x.partner&&a.loc===x.loc)&&Array.isArray(x.participants)&&Array.isArray(x.history)&&Number.isSafeInteger(x.slot)&&x.slot===W.worldSlot(x.day,x.period)));
 ok(obj(n.messaging)&&Number.isSafeInteger(n.messaging.nextId)&&n.messaging.nextId>=1&&Number.isInteger(n.messaging.lastTick)&&n.messaging.lastTick<=slot&&obj(n.messaging.threads)&&actors.every(k=>Array.isArray(n.messaging.threads[k])&&n.messaging.threads[k].every(m=>obj(m)&&typeof m.id==="string"&&typeof m.text==="string"&&typeof m.read==="boolean"&&Number.isInteger(m.slot)&&m.slot<=slot))&&["pending","used","notified"].every(k=>Array.isArray(n.messaging[k])));
 if(n.active!==null){ok(obj(n.active)&&obj(n.active.context)&&n.active.context.day===day&&n.active.context.period===period&&Array.isArray(n.active.choices));E.currentBeat(catalog,n)}
 return n;
}
