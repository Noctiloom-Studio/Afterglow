// Afterglow 12-05 — actor-scoped memories and explicit promises. Pure data, no DOM or clock side effects.
function memAssert(ok,msg){if(!ok)throw Error("Memory: "+msg)}

function memActor(a){return ["player","esteban","raven","noah","lily"].includes(a)}

function memId(v){return typeof v==="string"&&/^[a-z][a-z0-9._-]{0,95}$/.test(v)&&!["constructor","prototype","__proto__"].includes(v)}

export function createMemory(){return {events:[],promises:[]}}

export function memoryOf(state,actor){memAssert(memActor(actor),"invalid owner");return (state.emotionalMemory??createMemory()).events.filter(e=>e.owner===actor).map(e=>({...e}))}

export function latestMemory(state,actor,key){memAssert(memId(key),"invalid key");return memoryOf(state,actor).filter(e=>e.key===key).at(-1)??null}

export function promisesOf(state,actor,slot){
 memAssert(memActor(actor)&&Number.isSafeInteger(slot)&&slot>=0,"invalid promise query");
 return (state.emotionalMemory??createMemory()).promises.filter(p=>p.from===actor||p.to===actor).map(p=>({...p,status:p.status==="pending"&&p.dueSlot!==null&&slot>p.dueSlot?"overdue":p.status}));
}

export function validateMemoryRequirement(r){
 memAssert(memActor(r.actor)&&memId(r.key),"invalid requirement");
 if(r.test==="remembered")memAssert(typeof r.value==="boolean","boolean required");
 else if(r.test==="value")memAssert(memId(r.value),"invalid value");
 else if(r.test==="promise")memAssert(["pending","overdue","kept","broken","released"].includes(r.value),"invalid promise status");
 else memAssert(false,"unknown requirement");
 return true;
}

export function memoryMatches(state,r,slot){
 validateMemoryRequirement(r);
 if(r.test==="promise")return promisesOf(state,r.actor,slot).some(p=>p.key===r.key&&p.status===r.value);
 const e=latestMemory(state,r.actor,r.key);
 return r.test==="remembered"?Boolean(e)===r.value:e?.value===r.value;
}

export function validateMemoryEffect(e,participants){
 const present=a=>a==="player"||participants.includes(a);
 memAssert(memId(e.key),"invalid memory key");
 if(e.action==="record"){
  memAssert(memActor(e.actor)&&present(e.actor)&&memActor(e.subject)&&present(e.subject),"absent memory actor or subject");
  memAssert(["preference","moment","attention","confidence","hurt","repair","observation"].includes(e.category),"invalid category");
  memAssert(memId(e.value)&&["positive","neutral","negative","mixed"].includes(e.tone),"invalid value or tone");
  memAssert(["experienced","observed","told"].includes(e.source),"invalid source");
 }else if(e.action==="share"){
  memAssert(memActor(e.from)&&present(e.from)&&memActor(e.actor)&&present(e.actor)&&e.from!==e.actor,"invalid sharing participants");
 }else if(e.action==="promise"){
  memAssert(memActor(e.from)&&memActor(e.to)&&present(e.from)&&present(e.to)&&e.from!==e.to,"invalid promise parties");
  memAssert(e.dueIn==null||(Number.isSafeInteger(e.dueIn)&&e.dueIn>=1&&e.dueIn<=112),"invalid deadline");
 }else if(e.action==="resolve"){
  memAssert(memActor(e.from)&&memActor(e.to)&&present(e.from)&&present(e.to)&&e.from!==e.to,"invalid promise parties");
  memAssert(["kept","broken","released"].includes(e.value),"invalid resolution");
 }else memAssert(false,"unknown memory effect");
 return true;
}

export function applyMemoryEffect(state,e,ctx,scene,ending){
 validateMemoryEffect(e,ctx.participants);
 const m=state.emotionalMemory??createMemory(),slot=(ctx.day-1)*4+ctx.period;
 let events=[...m.events],promises=[...m.promises];
 const record=(data)=>{
  const prior=events.find(x=>x.owner===data.owner&&x.key===data.key&&x.scene===scene&&x.ending===ending&&x.slot===slot&&x.value===data.value);
  if(!prior)events.push({...data,scene,ending,slot,loc:ctx.loc});
 };
 if(e.action==="record"){
  record({owner:e.actor,subject:e.subject,key:e.key,category:e.category,value:e.value,tone:e.tone,source:e.source});
 }else if(e.action==="share"){
  const original=latestMemory(state,e.from,e.key);
  memAssert(original,"source does not know this memory");
  // A share is a separately authored disclosure; the original subject need not be present.
  record({owner:e.actor,subject:original.subject,key:e.key,category:original.category,value:original.value,tone:"neutral",source:"told",reportedBy:e.from});
 }else{
  const i=promises.findIndex(p=>p.key===e.key&&p.from===e.from&&p.to===e.to&&p.status==="pending");
  if(e.action==="promise"){
   memAssert(i===-1,"promise already pending");
   promises.push({key:e.key,from:e.from,to:e.to,createdSlot:slot,dueSlot:e.dueIn==null?null:slot+e.dueIn,status:"pending",scene});
  }else{
   memAssert(i!==-1&&slot>=promises[i].createdSlot,"no pending promise");
   promises[i]={...promises[i],status:e.value,resolvedSlot:slot,resolvedScene:scene};
  }
 }
 return {...state,emotionalMemory:{events,promises}};
}
