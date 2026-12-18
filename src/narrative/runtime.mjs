import * as E from "./engine.mjs";
import {applyMemoryEffect,memoryMatches} from "./memory.mjs";
import {messageTopics} from "./message-content.mjs";
import * as W from "./world.mjs";
import * as A from "./appointments.mjs";
import * as M from "./messaging.mjs";
import * as R from "./relations.mjs";
import * as C from "./civil-calendar.mjs";
import * as City from "./city-calendar.mjs";
import * as P from "./arcs.mjs";
import {dailyScenes} from "./daily-scenes.mjs";
import {lifeScenes} from "./life-scenes.mjs";
import {openingScenes} from "./opening.mjs";
import {memoryScenes} from "./memory-scenes.mjs";
import {socialScenes} from "./social-scenes.mjs";
import {appointmentScenes} from "./appointment-scenes.mjs";
import {yearScenes} from "./year-scenes.mjs";
import {characterScenes} from "./character-scenes.mjs";
import {personalScenes} from "./personal-scenes.mjs";
import {cityScenes} from "./city-scenes.mjs";
import {conflictScenes} from "./conflict-scenes.mjs";
import {agreementScenes} from "./agreement-scenes.mjs";
export const catalog=[...openingScenes,...dailyScenes,...lifeScenes,...memoryScenes,...socialScenes,...appointmentScenes,...personalScenes,...characterScenes,...yearScenes,...cityScenes,...conflictScenes,...agreementScenes];
E.validateCatalog(catalog);
export {E,W,A,M,R,C,City,P};
export const now=s=>({day:s.day,period:s.period});
export function sync(s){return {...s,stats:Object.fromEntries(Object.keys(s.narrative.relations).map(k=>[k,["affinity","trust","attraction","complicity","commitment"].map(d=>R.relationView(s.narrative,k).scores[d])]))}}
export const ECONOMY=Object.freeze({currency:"Glow",initial:300,work:100,workSecond:50,workLimit:2,sleep:0,talk:20,group:25,solo:30,friendly:50,romantic:80,greeting:5});
export const sleepRequired=s=>s.period===3&&s.sleptDay!==s.day;
export const workCount=s=>s.workCount??0;
export const workReward=s=>workCount(s)===0?ECONOMY.work:workCount(s)===1?ECONOMY.workSecond:0;
export function workBlock(s){
 return activityBlock(s,0)|| (s.narrative.active?"Terminez d'abord la scène.":workCount(s)>=ECONOMY.workLimit?"Deux périodes de travail déjà effectuées. Reprise demain.":null);
}
export function sceneCost(ctx){
 if(ctx.kind==="prologue")return 0;
 if(ctx.kind==="date")return ECONOMY[ctx.purpose==="romantic"?"romantic":"friendly"];
 return ctx.participants.length>1?ECONOMY.group:ECONOMY.talk;
}
export function activityBlock(s,cost=0,{sleep=false}={}){
 if(!s.started)return "Commencez une partie.";
 if(!sleep&&sleepRequired(s))return "Vous devez dormir avant la fin de la journée.";
 if(!Number.isSafeInteger(s.coins)||s.coins<cost)return "Solde insuffisant ("+cost+" Glow nécessaires).";
 return null;
}
function requireActivity(s,cost,options){
 const reason=activityBlock(s,cost,options);if(reason)throw Error(reason);
}
function advance(s){
 if(s.narrative.active)throw Error("Terminez d'abord la scène.");
 const t=W.advanceClock(s.day,s.period);return sync({...s,...t,workCount:t.day===s.day?workCount(s):0,arrivalResume:null,narrative:M.tickMessaging(s.narrative,t,{spontaneous:true})});
}
export function tick(s,kind){
 if(!["work","sleep","solo"].includes(kind))throw Error("Choisissez une activité.");
 if(s.narrative.active)throw Error("Terminez d'abord la scène.");
 const price=kind==="solo"?ECONOMY.solo:0;
 requireActivity(s,price,{sleep:kind==="sleep"});
 if(kind==="work"){const reason=workBlock(s);if(reason)throw Error(reason)}
 const coins=s.coins+(kind==="work"?workReward(s):-price);
 if(!Number.isSafeInteger(coins))throw Error("Solde maximal atteint.");
 return advance({...s,coins,workCount:workCount(s)+(kind==="work"?1:0),sleptDay:kind==="sleep"?s.day:s.sleptDay});
}
export function greet(s,actor){
 if(!s.started||s.narrative.active)throw Error("Action indisponible.");
 if(!Number.isSafeInteger(s.coins)||s.coins<ECONOMY.greeting)throw Error("Solde insuffisant (5 Glow nécessaires).");
 const narrative=M.sendGreeting(s.narrative,actor,now(s));
 return sync({...s,narrative,coins:s.coins-ECONOMY.greeting});
}
export function attend(s,id){
 const n=A.beginAppointment(catalog,s.narrative,id,now(s));
 requireActivity(s,sceneCost(n.active.context));
 return {...s,narrative:n,focus:n.active.context.partner};
}
export function start(s){
 const ctx={kind:"prologue",loc:"apartment",day:1,period:0,partner:null,participants:[]};
 return sync({...s,day:1,period:0,sleptDay:0,workCount:0,arrivalResume:null,narrative:E.beginScene(catalog,E.createNarrativeState(),ctx,"prologue.arrival")});
}
const openingEncounters={
 coffee:{id:"first.noah.morning",loc:"cafe",period:0},
 town:{id:"first.lily.day",loc:"books",period:0},
 stay:{id:"first.esteban.beach",loc:"beach",period:0},
 music:{id:"first.raven.evening",loc:"restaurant",period:2}
};
export function openingInProgress(n){
 const first=n.history[0];
 return n.active?.scene==="prologue.arrival"||(n.history.length===1&&
  first?.scene==="prologue.arrival"&&n.active?.context.day===1&&
  n.active?.scene===openingEncounters[first.ending]?.id);
}
export function visit(s,loc,id=null){
 const n=W.beginWorldScene(catalog,s.narrative,{loc,...now(s)},id);
 if(n.active.context.kind!=="prologue")requireActivity(s,sceneCost(n.active.context));
 return {...s,narrative:n,focus:n.active.context.partner??s.focus};
}
export function finish(s,{photo=null}={}){
 const active=s.narrative.active,scene=catalog.find(x=>x.id===active.scene);
 const price=sceneCost(active.context);
 const shot=photo?preparePhoto(s,photo):null;
 if(active.context.kind!=="prologue")requireActivity(s,price);
 let next=sync({...s,coins:s.coins-price,narrative:E.finishScene(catalog,s.narrative)});
 if(active.context.kind==="prologue"){
  const {loc,id,period}=openingEncounters[active.node];
  return visit({...next,period,arrivalResume:null},loc,id);
 }
 if(active.context.kind!=="prologue"){
  const k=active.context.partner;
  if(k&&(active.context.kind==="date"||scene.id.startsWith("arc."))){
   const id=k+":"+scene.id;
   if(!next.memories.some(m=>m.id===id))next={...next,memories:[...next.memories,{id,key:k,name:scene.title,day:s.day}]};
  }
  if(shot)next={...next,memories:[...next.memories,shot]};
  next=advance(next);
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
 if(sleepRequired(s))return {ok:false,reason:"sleep"};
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
// Optional epilogue to an actual terminal encounter. No persistent pending
// consent: a reload resumes the terminal beat and the player may ask again.
const PHOTO_NAMES={esteban:"Esteban",raven:"Raven",noah:"Noah",lily:"Lily"};
const PHOTO_LINES={
 esteban:{yes:"Oui, gardons une trace de cet instant.",no:"Je préfère rester derrière l’objectif, cette fois.",romantic:"Oui. Cette fois, je veux être sur la photo avec toi."},
 raven:{yes:"D’accord, une photo pour le souvenir.",no:"Pas de photo pour moi aujourd’hui.",romantic:"D’accord. Viens plus près de moi."},
 noah:{yes:"Avec plaisir, ce sera un joli souvenir.",no:"Je préfère garder ce moment sans photo.",romantic:"Oui, j’aimerais beaucoup un souvenir de nous deux."},
 lily:{yes:"Oui, j’aimerais garder ce souvenir.",no:"Je ne me sens pas à l’aise pour une photo aujourd’hui.",romantic:"Oui… j’aimerais une photo de nous deux."}
};
const photoId=(scene,slot)=>"photo:"+scene+":"+slot;
export function photoOffer(s,mode="friendly"){
 const a=s.narrative.active;
 if(!s.started||!a||!["friendly","romantic"].includes(mode)||!["first","talk","group","date","moment","event"].includes(a.context.kind)||!E.currentBeat(catalog,s.narrative).terminal)return null;
 const ctx=a.context,participants=[...ctx.participants],slot=W.worldSlot(ctx.day,ctx.period);
 if(!participants.length||participants.some(k=>!PHOTO_NAMES[k])||s.memories.some(m=>m.id===photoId(a.scene,slot)))return null;
 const next=E.finishScene(catalog,s.narrative);
 const romanticAvailable=participants.length===1&&R.interactionAllowed(next,{kind:"moment",partner:participants[0],interaction:"romantic"});
 const replies=participants.map(actor=>{
  const relation=R.relationView(next,actor);
  const accepted=relation.met&&relation.closeness!=="known"&&!relation.boundaries.length&&!relation.conflicts.length&&!a.scene.includes(".separate-")&&(mode==="friendly"||romanticAvailable);
  return {actor,accepted,text:PHOTO_LINES[actor][accepted?(mode==="romantic"?"romantic":"yes"):"no"]};
 });
 return {scene:a.scene,slot,day:ctx.day,period:ctx.period,loc:ctx.loc,participants,mode,romanticAvailable,replies,accepted:replies.every(x=>x.accepted)};
}
export function validPhotoMetadata(photo){
 if(!(photo!==null&&typeof photo==="object"&&!Array.isArray(photo)&&Number.isInteger(photo.frame)&&photo.frame>=0&&photo.frame<=2&&["m","f"].includes(photo.gender)&&typeof photo.name==="string"))return false;
 if(photo.version===undefined)return !["scene","slot","loc","participants","consent","mode","period"].some(k=>Object.hasOwn(photo,k));
 return photo.version===2&&typeof photo.scene==="string"&&Number.isSafeInteger(photo.slot)&&photo.slot>=0&&typeof photo.loc==="string"&&Number.isInteger(photo.period)&&photo.period>=0&&photo.period<=3&&["friendly","romantic"].includes(photo.mode)&&Array.isArray(photo.participants)&&photo.participants.length>0&&photo.participants.every(k=>Object.hasOwn(PHOTO_NAMES,k))&&new Set(photo.participants).size===photo.participants.length&&(photo.mode!=="romantic"||photo.participants.length===1)&&Array.isArray(photo.consent)&&photo.consent.length===photo.participants.length&&photo.consent.every((k,i)=>k===photo.participants[i]);
}
export function validatePhotos(s){
 const ids=new Set();
 for(const m of s.memories){
  if(!Object.hasOwn(m,"photo"))continue;
  const p=m.photo;if(!validPhotoMetadata(p))throw Error("Photo invalide");
  if(p.version!==2)continue;
  const h=s.narrative.history.find(x=>x.scene===p.scene&&x.slot===p.slot);
  if(!h||!["first","talk","group","date","moment","event"].includes(h.context.kind)||m.id!==photoId(p.scene,p.slot)||ids.has(m.id)||m.day!==h.context.day||p.period!==h.context.period||p.loc!==h.context.loc||!p.participants.includes(m.key)||p.participants.length!==h.context.participants.length||!p.participants.every(k=>h.context.participants.includes(k)))throw Error("Photo sans rencontre correspondante");
  ids.add(m.id);
 }
 return true;
}
function preparePhoto(s,{frame,mode}){
 const offer=photoOffer(s,mode);
 if(!offer?.accepted)throw Error("L’accord de chaque participant est nécessaire.");
 const {scene,slot,day,period,loc,participants}=offer;
 const photo={version:2,frame,gender:s.gender,name:s.name,scene,slot,period,loc,participants,consent:[...participants],mode};
 if(!validPhotoMetadata(photo))throw Error("Photo invalide.");
 return {id:photoId(scene,slot),key:participants[0],name:"Photo · "+participants.map(k=>PHOTO_NAMES[k]).join(" & "),day,photo};
}
// Player-facing journal: one record per lived encounter, including co-present
// hosts, never the NPCs' private memory store.
const scenesById=new Map(catalog.map(scene=>[scene.id,scene]));
const isShared=h=>Array.isArray(h?.context?.participants)&&h.context.participants.length>0&&h.context.kind!=="message";
export function sharedJournal(n){
 return n.history.flatMap((h,historyIndex)=>isShared(h)?[{
  historyIndex,scene:h.scene,slot:h.slot,day:h.context.day,period:h.context.period,
  participants:[...h.context.participants],partner:h.context.partner??h.context.participants[0],
  title:scenesById.get(h.scene)?.title??"Rencontre"
 }]:[]).reverse();
}

// Read the recorded path, without applying effects or rechecking today's
// relationship gates. A changed agreement must not erase a historical choice.
export function archivedLines(n,index){
 if(!Array.isArray(n?.history)||!Number.isSafeInteger(index)||index<0)return [];
 const h=n.history[index],scene=scenesById.get(h?.scene);
 if(!isShared(h)||!scene||!Array.isArray(h.choices)||h.choices.some(c=>!c?.node||!c.id)||!Array.isArray(n.emotionalMemory?.events))return [];
 const {kind,day,period,loc,participants}=h.context;
 if(kind!==scene.kind||!scene.locations.includes(loc)||!scene.periods.includes(period)||
    !Number.isSafeInteger(day)||day<1||day>1000000||h.slot!==W.worldSlot(day,period)||
    participants.length!==scene.participants.length||!scene.participants.every(k=>participants.includes(k)))return [];

 // Meet effects take effect only after a scene ends. During the introduction,
 // use exactly the same per-line reveal rules as the live dialogue.
 const met=new Set();
 for(let i=0;i<index;i++){
  const prior=n.history[i],ending=scenesById.get(prior?.scene)?.nodes[prior?.ending];
  if(!ending?.end||!Number.isSafeInteger(prior.slot)||prior.slot<0||prior.slot>h.slot)return [];
  for(const effect of ending.effects??[])if(effect.type==="meet")met.add(effect.actor);
 }
 // The catalogue permits only value-based memory variants. Exclude the
 // current scene's terminal memories as well as anything learned later.
 const events=n.emotionalMemory.events.filter(e=>e&&e.slot<h.slot);
 const past={met:[...met],emotionalMemory:{events},active:{scene:h.scene,choices:h.choices,node:scene.start}};
 const text=line=>line.textVariants?.find(v=>memoryMatches(past,v.memory,h.slot))?.text??line.text;
 const lines=[];
 let cursor=0;
 while(past.active.node){
  const node=past.active.node,beat=scene.nodes[node],speaker=beat.speaker;
  const known=speaker==="narrator"||speaker==="player"||identityRevealed(past,speaker);
  lines.push({speaker,text:text(beat),known});
  if(beat.end)return node===h.ending&&cursor===h.choices.length?lines:[];
  if(beat.choices){
   const chosen=h.choices[cursor++];
   if(chosen?.node!==node)return [];
   const option=beat.choices.find(c=>c.id===chosen.id);
   if(!option)return [];
   lines.push({speaker:"player",text:text(option),known:true});
   past.active.node=option.next;
  }else past.active.node=beat.next;
 }
 return [];
}
// Structural integrity, not an anti-cheat replay of the entire game.
export function validateNarrative(n,day,period){
 const obj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
 const actors=["esteban","raven","noah","lily"],people=[...actors,"player"],slot=W.worldSlot(day,period);
 const ok=(v,label)=>{if(!v)throw Error("Sauvegarde narrative invalide : "+label)};
 const integer=(v,min=0,max=slot)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
 const text=x=>typeof x==="string"&&x.length>0;
 const strings=x=>Array.isArray(x)&&x.every(text);
 const unique=x=>new Set(x).size===x.length;
 const sameCast=(x,y)=>Array.isArray(x)&&x.length===y.length&&unique(x)&&x.every(k=>y.includes(k));
 const numberId=(id,prefix)=>typeof id==="string"&&id.startsWith(prefix)&&/^[1-9][0-9]*$/.test(id.slice(prefix.length))?Number(id.slice(prefix.length)):NaN;
 const defs=scenesById,activities=new Map(A.activityList().map(a=>[a.id,a])),topics=new Map(messageTopics.map(t=>[t.id,t]));
 ok(obj(n)&&n.version===1&&Array.isArray(n.met)&&unique(n.met)&&n.met.every(k=>actors.includes(k))&&obj(n.knowledge)&&people.every(k=>strings(n.knowledge[k])),"personnages");
 ok(obj(n.relations)&&actors.every(k=>{
  const r=n.relations[k];return obj(r)&&obj(r.scores)&&["affinity","trust","attraction","complicity","commitment"].every(x=>Number.isFinite(r.scores[x])&&r.scores[x]>=0&&r.scores[x]<=100)&&["known","familiar","close"].includes(r.closeness)&&["undecided","friendly","romantic"].includes(r.playerIntent)&&["undecided","friendly","romantic"].includes(r.npcIntent)&&["none","couple","deep"].includes(r.bond)&&(r.agreement===undefined||(["exclusive","nonexclusive"].includes(r.agreement)&&r.bond!=="none"))&&typeof r.contact==="boolean"&&strings(r.boundaries)&&strings(r.conflicts)&&(r.bond==="none"||r.closeness==="close"&&r.playerIntent==="romantic"&&r.npcIntent==="romantic");
 }),"relations");
 for(const actor of actors)if(n.relations[actor].agreement==="exclusive")ok(actors.filter(k=>k!==actor).every(k=>n.relations[k].bond==="none"&&n.relations[k].playerIntent!=="romantic"),"accord exclusif incompatible");
 // Reconstruct the path from the authored start, consuming only explicit choices.
 function path(record,target,terminal){
  const scene=defs.get(record.scene),c=record.context;
  ok(scene&&obj(c)&&scene.kind===c.kind&&scene.locations.includes(c.loc)&&scene.periods.includes(c.period)&&(scene.partner??null)===(c.partner??null)&&sameCast(c.participants,scene.participants)&&(c.host??null)===(scene.host??null)&&integer(c.day,1,1000000)&&integer(c.period,0,3)&&W.worldSlot(c.day,c.period)<=slot,"contexte de scène");
  ok(Array.isArray(record.choices)&&Object.hasOwn(scene.nodes,target),"nœud de scène");
  let node=scene.start,index=0;
  while(node!==target){
   const beat=scene.nodes[node];
   ok(beat&&!beat.end,"chemin de dialogue");
   if(beat.choices){
    const choice=record.choices[index++];ok(obj(choice)&&choice.node===node,"ordre des choix");
    const option=beat.choices.find(x=>x.id===choice.id);ok(option,"choix de dialogue");node=option.next;
   }else node=beat.next;
  }
  ok(index===record.choices.length&&(!terminal||scene.nodes[node].end===true),"fin de dialogue");
  return scene;
 }
 ok(Array.isArray(n.history),"historique");
 let prior=-1;
 for(const entry of n.history){
  ok(obj(entry)&&integer(entry.slot)&&entry.slot>=prior,"chronologie");
  const scene=path(entry,entry.ending,true);
  ok(entry.slot===W.worldSlot(entry.context.day,entry.context.period)&&(entry.family??null)===(scene.family??null),"historique de scène");
  prior=entry.slot;
 }
 ok(obj(n.emotionalMemory)&&Array.isArray(n.emotionalMemory.events)&&Array.isArray(n.emotionalMemory.promises),"mémoire");
 for(const e of n.emotionalMemory.events)ok(obj(e)&&people.includes(e.owner)&&people.includes(e.subject)&&text(e.key)&&text(e.value)&&["preference","moment","attention","confidence","hurt","repair","observation"].includes(e.category)&&["positive","neutral","negative","mixed"].includes(e.tone)&&["experienced","observed","told"].includes(e.source)&&integer(e.slot)&&text(e.scene)&&text(e.ending)&&text(e.loc)&&(e.reportedBy===undefined||people.includes(e.reportedBy)),"souvenir");
 for(const p of n.emotionalMemory.promises)ok(obj(p)&&people.includes(p.from)&&people.includes(p.to)&&p.from!==p.to&&text(p.key)&&integer(p.createdSlot)&&text(p.scene)&&(p.dueSlot===null||integer(p.dueSlot,p.createdSlot+1,4000000))&&["pending","kept","broken","released"].includes(p.status)&&(p.status==="pending"||integer(p.resolvedSlot,p.createdSlot)&&text(p.resolvedScene)),"promesse");
 ok(obj(n.social)&&obj(n.social.links)&&Array.isArray(n.social.events),"liens sociaux");
 for(const [key,v] of Object.entries(n.social.links)){const [from,to,...extra]=key.split(":");ok(!extra.length&&actors.includes(from)&&actors.includes(to)&&from!==to&&obj(v)&&integer(v.rapport,0,100)&&integer(v.tension,0,100),"lien social")}
 for(const e of n.social.events)ok(obj(e)&&actors.includes(e.from)&&actors.includes(e.to)&&e.from!==e.to&&["rapport","tension"].includes(e.dimension)&&integer(e.delta,-20,20)&&integer(e.slot)&&text(e.scene)&&text(e.ending)&&text(e.loc)&&text(e.reason),"événement social");
 const aps=n.appointments,statuses=["proposed","accepted","declined","cancelled","completed","missed","expired"];
 ok(obj(aps)&&Number.isSafeInteger(aps.nextId)&&aps.nextId>=1&&Array.isArray(aps.items),"rendez-vous");
 const apMap=new Map();
 for(const x of aps.items){
  const a=activities.get(x?.activity),id=numberId(x?.id,"appointment-");
  ok(obj(x)&&a&&integer(id,1,aps.nextId-1)&&!apMap.has(x.id)&&x.partner===a.partner&&x.loc===a.loc&&(x.host??null)===(a.host??null)&&sameCast(x.participants,[a.partner,...(a.host?[a.host]:[])])&&["friendly","romantic"].includes(x.purpose)&&(!a.host||x.purpose==="friendly")&&[x.partner,"player"].includes(x.proposer)&&[x.partner,"player"].includes(x.responder)&&x.proposer!==x.responder&&integer(x.createdSlot)&&integer(x.day,1,1000000)&&integer(x.period,0,3)&&x.slot===W.worldSlot(x.day,x.period)&&x.slot>x.createdSlot&&statuses.includes(x.status),"rendez-vous invalide");
  ok(Array.isArray(x.history)&&x.history.length>0&&x.history[0]?.status==="proposed"&&x.history[0]?.slot===x.createdSlot&&x.history.at(-1)?.status===x.status&&x.history.every((e,i)=>obj(e)&&statuses.includes(e.status)&&integer(e.slot,x.createdSlot)&&(!i||e.slot>=x.history[i-1].slot)),"historique de rendez-vous");
  ok(x.status!=="proposed"||x.slot>slot,"invitation expirée");
  ok(x.status!=="accepted"||x.slot>=slot,"rendez-vous passé");
  apMap.set(x.id,x);
 }
 function appointmentContext(record,scene,completed){
  const c=record.context;
  if(scene.activity||c.appointmentId){
   const a=apMap.get(c.appointmentId);
   ok(a&&a.status===(completed?"completed":"accepted")&&a.activity===scene.activity&&c.activity===a.activity&&c.purpose===a.purpose&&scene.purpose===a.purpose&&a.slot===W.worldSlot(c.day,c.period)&&a.partner===c.partner&&a.loc===c.loc&&sameCast(c.participants,a.participants),"rendez-vous de scène");
  }
 }
 for(const entry of n.history)appointmentContext(entry,defs.get(entry.scene),true);
 const m=n.messaging;
 ok(obj(m)&&Number.isSafeInteger(m.nextId)&&m.nextId>=1&&integer(m.lastTick,-1)&&obj(m.threads)&&["pending","used","notified"].every(k=>Array.isArray(m[k])),"messagerie");
 const ids=new Set();
 for(const actor of actors){
  const thread=m.threads[actor];ok(Array.isArray(thread),"fil SMS");
  for(const [i,e] of thread.entries()){
   const id=numberId(e?.id,"sms-");
   ok(obj(e)&&integer(id,1,m.nextId-1)&&!ids.has(e.id)&&[actor,"player"].includes(e.from)&&typeof e.text==="string"&&typeof e.read==="boolean"&&integer(e.slot)&&(!i||e.slot>=thread[i-1].slot)&&["conversation","greeting","invitation","invitation-response","reminder"].includes(e.kind),"SMS");
   if(e.kind==="conversation")ok(topics.get(e.topic)?.actor===actor&&(e.awaiting===undefined||typeof e.awaiting==="boolean")&&(!e.awaiting||e.from===actor),"sujet SMS");
   if(["invitation","invitation-response","reminder"].includes(e.kind))ok(apMap.get(e.appointmentId)?.partner===actor,"SMS de rendez-vous");
   ids.add(e.id);
  }
  ok(thread.filter(e=>e.awaiting).length<=1,"échanges simultanés");
 }
 const queued=new Set();
 for(const job of m.pending){
  ok(obj(job)&&actors.includes(job.actor)&&integer(job.due,slot+1,3999999)&&["appointment","reply","greeting"].includes(job.kind),"réponse différée");
  const key=job.kind==="appointment"?job.id:job.actor;
  ok(!queued.has(key),"réponse dupliquée");queued.add(key);
  if(job.kind==="appointment"){const a=apMap.get(job.id);ok(a?.status==="proposed"&&a.responder===job.actor&&a.partner===job.actor&&job.due<a.slot,"invitation en attente")}
  if(job.kind==="reply"){const topic=topics.get(job.topic),origin=m.threads[job.actor].find(e=>e.id===job.origin);ok(topic?.actor===job.actor&&topic.options.some(x=>x.id===job.choice)&&origin?.topic===job.topic&&origin.from===job.actor&&origin.awaiting===false,"réponse SMS orpheline")}
 }
 ok(m.used.every(e=>obj(e)&&topics.get(e.topic)?.actor===e.actor&&integer(e.slot))&&strings(m.notified),"historique SMS");
 if(n.active!==null){
  ok(obj(n.active),"scène active");const scene=path(n.active,n.active.node,false);
  ok(n.active.context.day===day&&n.active.context.period===period,"horloge de scène");
  appointmentContext(n.active,scene,false);
 }
 return n;
}
