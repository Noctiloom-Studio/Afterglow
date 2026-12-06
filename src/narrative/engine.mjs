import {validateCityRequirement,cityMatches,eventsAt} from "./city-calendar.mjs";
import {validateArcRequirement,arcMatches} from "./arcs.mjs";
import {createSocial,validateSocialRequirement,socialMatches,validateSocialEffect,applySocialEffect} from "./social.mjs";
import {createMemory,validateMemoryRequirement,memoryMatches,validateMemoryEffect,applyMemoryEffect} from "./memory.mjs";
import {createRelations,validateRelationRequirement,relationMatches,validateRelationEffect,applyRelationEffect,interactionAllowed,agreementChoiceAllowed} from "./relations.mjs";
// Afterglow — Chantier 12-01. Pure local narrative engine; no DOM/storage/network.
// Validate the full authored catalog once before calling selection functions.
export function createNarrativeState() {
  return {version:1,met:[],knowledge:{esteban:[],raven:[],noah:[],lily:[],player:[]},history:[],active:null,relations:createRelations(),emotionalMemory:createMemory(),social:createSocial(),appointments:{nextId:1,items:[]},messaging:{nextId:1,threads:{esteban:[],raven:[],noah:[],lily:[]},pending:[],used:[],notified:[],lastTick:-1}};
}

function assertNarrative(ok,message) {
  if(!ok) throw new Error("Narrative: "+message);
}

function isCharacter(id) {
  return ["esteban","raven","noah","lily"].includes(id);
}

function validId(id) {
  return typeof id==="string" && /^[a-z][a-z0-9._-]{0,95}$/.test(id) && !["constructor","prototype","__proto__"].includes(id);
}

function validateContext(ctx) {
  assertNarrative(ctx && ["first","talk","date","moment","group","message","event","prologue"].includes(ctx.kind),"invalid context kind");
  assertNarrative(validId(ctx.loc),"invalid location");
  assertNarrative(Number.isSafeInteger(ctx.day)&&ctx.day>=1&&ctx.day<=1000000,"invalid day");
  assertNarrative(Number.isInteger(ctx.period)&&ctx.period>=0&&ctx.period<=3,"invalid period");
  assertNarrative(Array.isArray(ctx.participants)&&ctx.participants.every(isCharacter)&&new Set(ctx.participants).size===ctx.participants.length,"invalid participants");
  assertNarrative(ctx.partner==null||ctx.participants.includes(ctx.partner),"partner must be present");
  return ctx;
}

const relationshipEvents=["friendship","romance","separation","commit","friendly-date","romantic-date"];
// Only completed, authored events count. Use the latest occurrence rather than
// the first, so a previous relationship cannot satisfy a new courtship.
function relationshipEventSlot(catalog,state,actor,event,{after=-1,first=false}={}){
 let matched=-1;
 const record=slot=>{matched=matched<0?slot:(first?Math.min(matched,slot):Math.max(matched,slot))};
 for(const h of state.history){
  if(h.context.partner!==actor||h.slot<=after)continue;
  if(event==="friendly-date"||event==="romantic-date"){
   if(h.context.kind==="date"&&h.context.purpose===event.slice(0,-5))record(h.slot);
   continue;
  }
  const effects=catalog.find(s=>s.id===h.scene)?.nodes[h.ending]?.effects??[];
  if(effects.some(e=>e.type==="relation"&&e.actor===actor&&(
   event==="friendship"?e.action==="intent"&&e.side==="player"&&e.value==="friendly":
   event==="romance"?e.action==="intent"&&e.side==="player"&&e.value==="romantic":
   event==="separation"?e.action==="separate":
   event==="commit"?e.action==="commit":false)))record(h.slot);
 }
 return matched;
}

function validateTextVariants(line,participants){
  if(line.textVariants===undefined)return;
  assertNarrative(Array.isArray(line.textVariants)&&line.textVariants.length>0,"invalid text variants");
  for(const {memory,text} of line.textVariants){
    validateMemoryRequirement(memory);
    assertNarrative(participants.includes(memory.actor)&&memory.test==="value"&&typeof text==="string"&&text.trim(),"invalid remembered line");
  }
}

export function validateCatalog(catalog) {
  assertNarrative(Array.isArray(catalog),"catalog must be an array");
  const ids=new Set(),families=new Map();
  for(const scene of catalog) {
    assertNarrative(validId(scene.id)&&!ids.has(scene.id),"duplicate or invalid scene id: "+scene.id);
    ids.add(scene.id);
    assertNarrative(typeof scene.title==="string"&&scene.title.trim(),"missing title: "+scene.id);
    assertNarrative(scene.manual==null||typeof scene.manual==="boolean","invalid manual scene flag");
    assertNarrative(["first","talk","date","moment","group","message","event","prologue"].includes(scene.kind),"invalid kind: "+scene.id);
    assertNarrative(Array.isArray(scene.participants)&&scene.participants.every(isCharacter)&&new Set(scene.participants).size===scene.participants.length,"invalid cast: "+scene.id);
    assertNarrative(Array.isArray(scene.locations)&&scene.locations.length&&scene.locations.every(validId),"invalid locations: "+scene.id);
    assertNarrative(Array.isArray(scene.periods)&&scene.periods.length&&scene.periods.every(p=>Number.isInteger(p)&&p>=0&&p<=3),"invalid periods: "+scene.id);
    assertNarrative(scene.partner==null||scene.participants.includes(scene.partner),"invalid partner: "+scene.id);
    if(scene.cityEvent!=null){assertNarrative(scene.kind==="event","city event must be event kind");validateCityRequirement({event:scene.cityEvent});}
    if(scene.activity!=null)assertNarrative(validId(scene.activity)&&scene.kind==="date"&&["friendly","romantic"].includes(scene.purpose),"invalid appointment scene");
    if(scene.host!=null)assertNarrative(scene.participants.includes(scene.host)&&scene.host!==scene.partner,"invalid host");
    if(scene.family!=null){
      assertNarrative(validId(scene.family)&&(scene.repeat==null||scene.repeat==="once"),"invalid scene family");
      const signature=JSON.stringify([scene.kind,scene.partner??null,scene.host??null,[...scene.participants].sort(),[...scene.locations].sort(),[...scene.periods].sort()]);
      assertNarrative(!families.has(scene.family)||families.get(scene.family)===signature,"inconsistent family context");families.set(scene.family,signature);
    }
    assertNarrative([undefined,"neutral","romantic","couple"].includes(scene.interaction),"invalid interaction");
    if(scene.interaction==="romantic"||scene.interaction==="couple")assertNarrative(scene.partner!=null,"romantic interaction needs partner");
    assertNarrative(Number.isSafeInteger(scene.priority??0),"invalid priority");
    assertNarrative(scene.repeat==null||scene.repeat==="once"||scene.repeat==="cooldown","invalid repeat");
    if(scene.repeat==="cooldown")assertNarrative(Number.isSafeInteger(scene.cooldown)&&scene.cooldown>=1,"cooldown required");
    assertNarrative(Array.isArray(scene.requires??[]),"invalid requirements");
    for(const r of scene.requires??[]) {
      assertNarrative(["met","notMet","knows","notKnows","completed","notCompleted","relation","memory","social","arc","after","afterEvent","city"].includes(r.type),"unknown requirement");
      if(r.type==="relation")validateRelationRequirement(r);
      if(r.type==="memory")validateMemoryRequirement(r);
      if(r.type==="social")validateSocialRequirement(r);
      if(r.type==="arc")validateArcRequirement(r);
      if(r.type==="city")validateCityRequirement(r);
      if(r.type==="after")assertNarrative(validId(r.scene)&&Number.isSafeInteger(r.minSlots)&&r.minSlots>=1&&r.minSlots<=365*4&&(r.whenBonded===undefined||r.whenBonded===true&&isCharacter(scene.partner)),"invalid elapsed requirement");
      if(r.type==="afterEvent")assertNarrative(isCharacter(r.actor)&&relationshipEvents.includes(r.event)&&Number.isSafeInteger(r.minSlots)&&r.minSlots>=1&&r.minSlots<=112&&(r.since===undefined||relationshipEvents.includes(r.since)&&r.since!==r.event)&&(r.firstAfter===undefined||r.firstAfter===true&&r.since!==undefined),"invalid relationship timeline requirement");
      if(["met","notMet"].includes(r.type))assertNarrative(isCharacter(r.actor),"invalid met actor");
      if(["knows","notKnows"].includes(r.type))assertNarrative((isCharacter(r.actor)||r.actor==="player")&&validId(r.fact),"invalid knowledge requirement");
      if(["completed","notCompleted"].includes(r.type))assertNarrative(validId(r.scene),"invalid scene requirement");
    }
    assertNarrative(scene.nodes&&typeof scene.nodes==="object"&&!Array.isArray(scene.nodes)&&validId(scene.start)&&Object.hasOwn(scene.nodes,scene.start),"missing start node: "+scene.id);
    const visited=new Set(),visiting=new Set();
    function visit(id) {
      assertNarrative(validId(id)&&Object.hasOwn(scene.nodes,id),"missing node: "+id);
      assertNarrative(!visiting.has(id),"cycle in "+scene.id+" at "+id);
      if(visited.has(id))return;
      visiting.add(id);
      const n=scene.nodes[id];
      assertNarrative(n&&typeof n.text==="string"&&n.text.trim(),"missing node text: "+id);
      assertNarrative(["narrator","player",...scene.participants].includes(n.speaker),"absent speaker: "+id);
      validateTextVariants(n,scene.participants);
      const forms=Number(n.end===true)+Number(n.next!=null)+Number(n.choices!=null);
      assertNarrative(forms===1,"exactly one transition required: "+id);
      if(n.end===true) {
        assertNarrative(Array.isArray(n.effects??[]),"invalid effects");
        for(const e of n.effects??[]) {
          assertNarrative(["meet","learn","relation","memory","social"].includes(e.type),"unknown effect");
          if(e.type==="meet")assertNarrative(scene.participants.includes(e.actor),"cannot meet absent actor");
          if(e.type==="memory")validateMemoryEffect(e,scene.participants);
          if(e.type==="social")validateSocialEffect(e,scene.participants);
          if(e.type==="relation"){assertNarrative(scene.participants.includes(e.actor),"cannot alter absent actor");validateRelationEffect(e)}
          if(e.type==="learn")assertNarrative(["player",...scene.participants].includes(e.actor)&&validId(e.fact),"cannot teach absent actor");
        }
      } else {
        assertNarrative(n.effects==null,"effects only at terminal nodes");
        if(n.next!=null)visit(n.next);
        else {
          assertNarrative(Array.isArray(n.choices)&&n.choices.length>=2&&n.choices.length<=(scene.kind==="prologue"?4:3),"invalid number of choices");
          const choices=new Set();
          for(const c of n.choices) {
            validateTextVariants(c,scene.participants);
            assertNarrative(validId(c.id)&&!choices.has(c.id)&&typeof c.text==="string"&&c.text.trim(),"invalid choice: "+id);
            assertNarrative(c.agreementChoice===undefined||(scene.partner!=null&&["romance","exclusive","nonexclusive","commit-exclusive","commit-nonexclusive"].includes(c.agreementChoice)),"invalid agreement choice");
            choices.add(c.id);visit(c.next);
          }
        }
      }
      visiting.delete(id);visited.add(id);
    }
    visit(scene.start);
    assertNarrative(visited.size===Object.keys(scene.nodes).length,"unreachable node in "+scene.id);
  }
  for(const scene of catalog)for(const r of scene.requires??[])if(["completed","notCompleted","after"].includes(r.type))assertNarrative(ids.has(r.scene)&&r.scene!==scene.id,"invalid scene dependency: "+r.scene);
  return true;
}

export function eligibleScenes(catalog,state,context) {
  validateContext(context);
  if(state.active)return [];
  const slot=(context.day-1)*4+context.period;
  const done=id=>state.history.some(h=>h.scene===id);
  const condition=r=>{
    switch(r.type) {
      case "relation":return relationMatches(state,r);
      case "memory":return memoryMatches(state,r,slot);
      case "social":return socialMatches(state,r);
      case "arc":return arcMatches(r,context.day);
      case "city":return cityMatches(r,context);
      case "after":return (r.whenBonded===true&&!relationMatches(state,{actor:context.partner,test:"bonded",value:true}))||
        state.history.some(h=>h.scene===r.scene&&slot-h.slot>=r.minSlots);
      case "afterEvent":{
        const after=r.since===undefined?-1:relationshipEventSlot(catalog,state,r.actor,r.since);
        const matched=relationshipEventSlot(catalog,state,r.actor,r.event,{after,first:r.firstAfter});
        return matched>=0&&slot-matched>=r.minSlots;
      }
      case "met":return state.met.includes(r.actor);
      case "notMet":return !state.met.includes(r.actor);
      case "knows":return state.knowledge[r.actor].includes(r.fact);
      case "notKnows":return !state.knowledge[r.actor].includes(r.fact);
      case "completed":return done(r.scene);
      case "notCompleted":return !done(r.scene);
      default:return false;
    }
  };
  const ranked=catalog.filter(scene=>{
    if(scene.kind!==context.kind||!scene.locations.includes(context.loc)||!scene.periods.includes(context.period))return false;
    if((scene.partner??null)!==(context.partner??null))return false;
    if(scene.cityEvent!=null){
      const event=eventsAt(context.day,context.period).find(e=>e.id===scene.cityEvent&&e.loc===context.loc);
      if(!event||scene.participants.some(a=>!event.cast.includes(a)))return false;
      if(state.history.some(h=>h.slot===slot&&catalog.find(s=>s.id===h.scene)?.cityEvent===scene.cityEvent))return false;
    }
    if(scene.activity!=null||context.appointmentId!=null){
      const a=state.appointments?.items.find(x=>x.id===context.appointmentId);
      if(!a||a.status!=="accepted"||a.slot!==slot||a.activity!==scene.activity||a.activity!==context.activity||a.purpose!==scene.purpose||a.purpose!==context.purpose||a.partner!==context.partner||a.loc!==context.loc||(a.host??null)!==(scene.host??null)||a.participants.length!==context.participants.length||!a.participants.every(x=>context.participants.includes(x)))return false;
    }
    if(scene.participants.length!==context.participants.length||!scene.participants.every(k=>context.participants.includes(k)))return false;
    // Baseline safeguard: non-intro personal scenes cannot bypass an introduction.
    if(["talk","date","moment","message"].includes(scene.kind)&&!state.met.includes(scene.partner))return false;
    if(!interactionAllowed(state,scene))return false;
    if(scene.family&&state.history.some(h=>h.family===scene.family||catalog.find(s=>s.id===h.scene)?.family===scene.family))return false;
    const previous=state.history.filter(h=>h.scene===scene.id);
    if(previous.length&&(scene.repeat!=="cooldown"||slot-Math.max(...previous.map(h=>h.slot))<scene.cooldown))return false;
    return (scene.requires??[]).every(condition);
  }).sort((a,b)=>(b.priority??0)-(a.priority??0)||(a.id<b.id?-1:a.id>b.id?1:0));
  const selected=new Set();return ranked.filter(s=>{if(!s.family)return true;if(selected.has(s.family))return false;selected.add(s.family);return true});
}

export function beginScene(catalog,state,context,sceneId=null) {
  const candidates=eligibleScenes(catalog,state,context);
  const scene=sceneId==null?candidates.find(s=>!s.manual):candidates.find(s=>s.id===sceneId);
  assertNarrative(scene,"no eligible scene");
  return {...state,active:{scene:scene.id,node:scene.start,context:{kind:context.kind,loc:context.loc,day:context.day,period:context.period,partner:context.partner??null,participants:[...context.participants],...(scene.host?{host:scene.host}:{}),...(context.appointmentId?{appointmentId:context.appointmentId,activity:context.activity,purpose:context.purpose}:{})},choices:[]}};
}

export function currentBeat(catalog,state) {
  assertNarrative(state.active,"no active scene");
  const scene=catalog.find(s=>s.id===state.active.scene);
  assertNarrative(scene&&Object.hasOwn(scene.nodes,state.active.node),"active scene missing");
  const n=scene.nodes[state.active.node];
  const slot=(state.active.context.day-1)*4+state.active.context.period;
  const text=line=>line.textVariants?.find(v=>memoryMatches(state,v.memory,slot))?.text??line.text;
  return {scene:scene.id,title:scene.title,partner:state.active.context.partner,host:state.active.context.host??null,participants:[...state.active.context.participants],speaker:n.speaker,text:text(n),choices:(n.choices??[]).filter(c=>agreementChoiceAllowed(state,scene.partner,c.agreementChoice)).map(c=>({id:c.id,text:text(c)})),terminal:n.end===true};
}

export function advanceScene(catalog,state,choiceId=null) {
  assertNarrative(state.active,"no active scene");
  const scene=catalog.find(s=>s.id===state.active.scene);
  assertNarrative(scene&&Object.hasOwn(scene.nodes,state.active.node),"active scene missing");
  const n=scene.nodes[state.active.node];
  assertNarrative(n.end!==true,"terminal beat must be finished explicitly");
  let next=n.next,choices=state.active.choices;
  if(n.choices) {
    const c=n.choices.find(c=>c.id===choiceId&&agreementChoiceAllowed(state,scene.partner,c.agreementChoice));
    assertNarrative(c,"invalid choice");
    next=c.next;choices=[...choices,{node:state.active.node,id:c.id}];
  } else assertNarrative(choiceId==null,"unexpected choice");
  return {...state,active:{...state.active,node:next,choices}};
}

export function finishScene(catalog,state) {
  const beat=currentBeat(catalog,state);
  assertNarrative(beat.terminal,"scene not finished");
  const scene=catalog.find(s=>s.id===state.active.scene),n=scene.nodes[state.active.node],ctx=state.active.context;
  const met=new Set(state.met),knowledge=Object.fromEntries(Object.entries(state.knowledge).map(([k,v])=>[k,[...v]]));
  let nextState={...state};
  for(const e of n.effects??[]) {
    if(e.type==="meet")met.add(e.actor);
    if(e.type==="relation")nextState=applyRelationEffect({...nextState,met:[...met]},e);
    if(e.type==="memory")nextState=applyMemoryEffect(nextState,e,ctx,scene.id,state.active.node);
    if(e.type==="social")nextState=applySocialEffect(nextState,e,ctx,scene.id,state.active.node);
    if(e.type==="learn"&&!knowledge[e.actor].includes(e.fact))knowledge[e.actor].push(e.fact);
  }
  if(ctx.appointmentId){
    const a=nextState.appointments.items.find(x=>x.id===ctx.appointmentId);
    assertNarrative(a&&a.status==="accepted","appointment no longer accepted");
    nextState={...nextState,appointments:{...nextState.appointments,items:nextState.appointments.items.map(x=>x.id===a.id?{...x,status:"completed",history:[...x.history,{status:"completed",slot:a.slot}]}:x)}};
  }
  return {...nextState,met:[...met],knowledge,history:[...state.history,{scene:scene.id,...(scene.family?{family:scene.family}:{}),slot:(ctx.day-1)*4+ctx.period,context:{...ctx,participants:[...ctx.participants]},choices:state.active.choices.map(c=>({...c})),ending:state.active.node}],active:null};
}

export function cancelScene(state) {return {...state,active:null};}
