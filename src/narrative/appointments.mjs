import {scheduleAt,worldSlot,advanceClock} from "./world.mjs";
import {interactionAllowed,relationView,applyRelationEffect} from "./relations.mjs";
import {latestMemory,applyMemoryEffect} from "./memory.mjs";
import {eligibleScenes,beginScene,finishScene} from "./engine.mjs";

const ACTIVITIES=[
  {
    "id": "photo-walk",
    "partner": "esteban",
    "loc": "beach",
    "periods": [
      0,
      1
    ],
    "title": "Photographier le littoral",
    "memoryKey": "interest",
    "memoryValue": "photography"
  },
  {
    "id": "quiet-coffee",
    "partner": "raven",
    "loc": "cafe",
    "periods": [
      0,
      1
    ],
    "host": "noah",
    "title": "Un café hors du service",
    "memoryKey": "music",
    "memoryValue": "quiet-evening"
  },
  {
    "id": "seaside-break",
    "partner": "noah",
    "loc": "beach",
    "periods": [
      1,
      2
    ],
    "title": "Une pause au bord de l'eau"
  },
  {
    "id": "reading-walk",
    "partner": "lily",
    "loc": "beach",
    "periods": [
      1,
      2
    ],
    "title": "Une promenade littéraire",
    "memoryKey": "reading",
    "memoryValue": "travel-stories"
  },
  {
    "id": "studio-visit",
    "partner": "raven",
    "loc": "atelier",
    "periods": [
      0,
      1,
      2
    ],
    "host": "esteban",
    "title": "Découvrir les tirages de l'atelier"
  },
  {
    "id": "sunset-raven",
    "partner": "raven",
    "loc": "beach",
    "periods": [
      1,
      2
    ],
    "title": "Une promenade loin du bar"
  }
];
const ACTORS=["esteban","raven","noah","lily"];
const openStatuses=["proposed","accepted"];
const physicalKinds=["first","talk","group","date","moment","event"];
const fail=(ok,msg)=>{if(!ok)throw Error("Appointments: "+msg)};
export const createAppointments=()=>({nextId:1,items:[]});
const store=s=>s.appointments??createAppointments();
const copy=a=>({...a,participants:[...a.participants],history:a.history.map(x=>({...x}))});
export const activityList=()=>ACTIVITIES.map(a=>({...a,periods:[...a.periods]}));
const activity=id=>{const a=ACTIVITIES.find(x=>x.id===id);fail(a,"unknown activity");return a};
const item=(s,id)=>{const a=store(s).items.find(x=>x.id===id);fail(a,"unknown appointment");return a};
export const appointmentList=s=>store(s).items.map(copy);
const slotOf=t=>worldSlot(t.day,t.period);
const participantsOf=a=>[a.partner,...(a.host?[a.host]:[])];
const withItem=(s,a)=>({...s,appointments:{...store(s),items:store(s).items.map(x=>x.id===a.id?a:x)}});
const entry=(a,status,slot,extra={})=>({...a,...extra,status,history:[...a.history,{status,slot,...(extra.proposer?{proposer:extra.proposer}:{}),...(extra.reason?{reason:extra.reason}:{})}]});
const reserved=(s,slot,exclude)=>store(s).items.some(x=>x.id!==exclude&&x.status==="accepted"&&x.slot===slot);
const occupied=(s,slot)=>s.history.some(h=>h.slot===slot&&physicalKinds.includes(h.context.kind));
function freeFor(a,day,period){
 const s=scheduleAt(a.partner,day,period);
 if(s.activity==="city-event"||s.access==="away"||s.access==="busy")return false;
 if(s.access==="private")return s.activity==="rest"&&period===1;
 return s.loc===a.loc&&s.activity!=="service"||["coffee","walk","art-visit","art","exhibition","shopping","music"].includes(s.activity);
}
export function checkAvailability(state,activityId,purpose,time,{exclude=null}={}){
 const a=activity(activityId),slot=slotOf(time);
 fail(["friendly","romantic"].includes(purpose),"invalid purpose");
 if(!state.met.includes(a.partner)||relationView(state,a.partner).closeness==="known")return {ok:false,reason:"not-familiar"};
 if(!interactionAllowed(state,{kind:"date",partner:a.partner,interaction:purpose==="romantic"?"romantic":"neutral"}))return {ok:false,reason:"relationship"};
 if(a.host&&purpose==="romantic")return {ok:false,reason:"group-only"};
 if(!a.periods.includes(time.period))return {ok:false,reason:"venue-hours"};
 if(reserved(state,slot,exclude)||occupied(state,slot))return {ok:false,reason:"reserved"};
 if(!freeFor(a,time.day,time.period))return {ok:false,reason:"partner-busy"};
 if(a.host){
  const host=scheduleAt(a.host,time.day,time.period);
  if(host.activity==="city-event"||host.loc!==a.loc||host.access!=="public")return {ok:false,reason:"host-unavailable"};
 }
 return {ok:true,reason:null};
}
export function nextOptions(state,activityId,purpose,now,{exclude=null,limit=3}={}){
 const start=slotOf(now);fail(Number.isInteger(limit)&&limit>=1&&limit<=7,"invalid limit");const out=[];
 for(let i=1;i<=28&&start+i<4000000&&out.length<limit;i++){
  const t=advanceClock(now.day,now.period,i);
  if(checkAvailability(state,activityId,purpose,t,{exclude}).ok)out.push(t);
 }return out;
}
export function propose(state,{activityId,purpose="friendly",proposer="player",time},now){
 fail(!state.active,"scene in progress");
 const a=activity(activityId),created=slotOf(now),slot=slotOf(time),r=relationView(state,a.partner);
 fail(state.met.includes(a.partner)&&r.closeness!=="known"&&r.contact,"contact and familiarity required");
 fail(proposer==="player"||proposer===a.partner,"invalid proposer");
 fail(["friendly","romantic"].includes(purpose),"invalid purpose");
 fail(slot>created&&slot-created<=28,"proposal must be within the next week");
 const m=store(state);
 fail(!m.items.some(x=>x.partner===a.partner&&x.status==="proposed"),"pending proposal already exists");
 const id="appointment-"+m.nextId;
 const proposed={id,activity:activityId,partner:a.partner,host:a.host??null,participants:participantsOf(a),loc:a.loc,purpose,proposer,responder:proposer==="player"?a.partner:"player",slot,day:time.day,period:time.period,createdSlot:created,status:"proposed",history:[{status:"proposed",slot:created,proposer}]};
 return {...state,appointments:{nextId:m.nextId+1,items:[...m.items,proposed]}};
}
export function respond(state,id,actor,decision,now,time=null){
 fail(!state.active,"scene in progress");
 const a=item(state,id),slot=slotOf(now);
 fail(a.status==="proposed"&&actor===a.responder&&slot>=a.createdSlot&&slot<a.slot,"proposal not actionable");
 if(decision==="decline")return withItem(state,entry(a,"declined",slot));
 if(decision==="counter"){
  fail(time,"counter date required");
  const target=slotOf(time);
  fail(target>slot&&target-slot<=28&&target!==a.slot,"invalid counter date");
  fail(checkAvailability(state,a.activity,a.purpose,time,{exclude:id}).ok,"counter unavailable");
  return withItem(state,entry(a,"proposed",slot,{proposer:actor,responder:a.proposer,day:time.day,period:time.period,slot:target,reason:"counter"}));
 }
 fail(decision==="accept","invalid decision");
 fail(checkAvailability(state,a.activity,a.purpose,a,{exclude:id}).ok,"appointment unavailable");
 return withItem(state,entry(a,"accepted",slot));
}
// NPC policy: deterministically offers another date only for a scheduling obstacle.
export function npcResponse(state,id,now){
 const a=item(state,id);fail(a.responder===a.partner,"not NPC turn");
 const check=checkAvailability(state,a.activity,a.purpose,a,{exclude:id});
 if(check.ok)return {state:respond(state,id,a.partner,"accept",now),decision:"accept"};
 if(["venue-hours","reserved","partner-busy","host-unavailable"].includes(check.reason)){
  const alternative=nextOptions(state,a.activity,a.purpose,now,{exclude:id,limit:1})[0];
  if(alternative)return {state:respond(state,id,a.partner,"counter",now,alternative),decision:"counter",reason:check.reason,time:alternative};
 }
 return {state:respond(state,id,a.partner,"decline",now),decision:"decline",reason:check.reason};
}
export function cancelAppointment(state,id,actor,now){
 fail(!state.active,"scene in progress");const a=item(state,id),slot=slotOf(now);
 fail(openStatuses.includes(a.status)&&["player",a.partner].includes(actor)&&slot>=a.createdSlot&&slot<=a.slot,"cannot cancel");
 return withItem(state,entry(a,"cancelled",slot,{cancelledBy:actor}));
}
export function npcInitiatives(state,now){
 const slot=slotOf(now);if(state.active)return [];
 return ACTORS.flatMap(partner=>{
  const r=relationView(state,partner);
  if(!r.met||!r.contact||r.closeness==="known"||r.conflicts.length||store(state).items.some(x=>x.partner===partner&&(openStatuses.includes(x.status)||slot-x.createdSlot<12)))return [];
  const suitable=ACTIVITIES.filter(a=>a.partner===partner&&!a.host).sort((a,b)=>Number(Boolean(b.memoryKey&&latestMemory(state,partner,b.memoryKey)?.value===b.memoryValue))-Number(Boolean(a.memoryKey&&latestMemory(state,partner,a.memoryKey)?.value===a.memoryValue)));
  for(const a of suitable){const time=nextOptions(state,a.id,"friendly",now,{limit:1})[0];if(time)return [{activityId:a.id,purpose:"friendly",proposer:partner,time}]}
  return [];
 });
}
export function offerFromNpc(state,partner,now){
 const p=npcInitiatives(state,now).find(x=>x.proposer===partner);fail(p,"no initiative available");return propose(state,p,now);
}
export function settleAppointments(state,now){
 fail(!state.active,"scene in progress");const slot=slotOf(now);let next=state;
 for(const a of store(state).items){
  if(!openStatuses.includes(a.status))continue;
  // A proposal cannot be accepted at its start slot; an accepted date can
  // still be attended throughout that slot.
  if(a.status==="proposed"){if(slot>=a.slot)next=withItem(next,entry(a,"expired",slot));continue}
  if(slot<=a.slot)continue;
  // Only genuinely playable accepted dates count. Keep neutral missed history
  // for incompatible dates; do not blame a player for a relational restriction.
  const unattended=checkAvailability(next,a.activity,a.purpose,a,{exclude:a.id}).ok;
  const previousRepair=next.emotionalMemory.events.filter(e=>e.owner===a.partner&&e.key==="appointment-reliability"&&e.value==="resolved").at(-1)?.slot??-1;
  const repeat=unattended&&store(next).items.some(x=>x.partner===a.partner&&x.status==="missed"&&x.history.at(-1)?.reason==="unattended"&&x.slot>previousRepair&&a.slot-x.slot>0&&a.slot-x.slot<28);
  next=withItem(next,entry(a,"missed",slot,unattended?{reason:"unattended"}:{}));
  // Both parties know the planned encounter was not completed; nobody learns why.
  for(const actor of ["player",a.partner])next=applyMemoryEffect(next,{action:"record",actor,subject:actor==="player"?a.partner:"player",key:"appointment-"+a.activity,category:"moment",value:"not-completed",tone:"neutral",source:"experienced"},{day:a.day,period:a.period,loc:a.loc,participants:[a.partner]},a.id,"missed");
  if(unattended){
   next=applyMemoryEffect(next,{action:"record",actor:a.partner,subject:"player",key:"appointment-reliability",category:repeat?"hurt":"observation",value:"unresolved",tone:repeat?"mixed":"neutral",source:"experienced"},{day:a.day,period:a.period,loc:a.loc,participants:[a.partner]},a.id,"missed");
   if(repeat)next=applyRelationEffect(next,{actor:a.partner,action:"conflict",key:"missed-meeting",value:true});
  }
 }
 return next;
}
// A single source of truth for the agenda, destination and attendance.
export function appointmentReadiness(catalog,state,id,now){
 const a=item(state,id);
 const blocked=reason=>({ok:false,reason,options:[]});
 if(a.status!=="accepted")return blocked("not-accepted");
 if(a.slot!==slotOf(now))return blocked("not-due");
 if(state.active)return blocked("scene-active");
 const availability=checkAvailability(state,a.activity,a.purpose,a,{exclude:id});
 if(!availability.ok)return blocked(availability.reason);
 const context={kind:"date",loc:a.loc,day:a.day,period:a.period,partner:a.partner,participants:[...a.participants],appointmentId:a.id,activity:a.activity,purpose:a.purpose};
 const options=eligibleScenes(catalog,state,context).map(scene=>({scene,context}));
 return options.length?{ok:true,reason:null,options}:blocked("no-scene");
}
export function appointmentCandidates(catalog,state,id,now){
 return appointmentReadiness(catalog,state,id,now).options;
}
export function beginAppointment(catalog,state,id,now,sceneId=null){
 const options=appointmentCandidates(catalog,state,id,now),selected=sceneId==null?options[0]:options.find(x=>x.scene.id===sceneId);
 fail(selected,"no playable appointment");return beginScene(catalog,state,selected.context,selected.scene.id);
}
