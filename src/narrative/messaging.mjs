import {formatCivilTime} from "./civil-calendar.mjs";
import {voices,messageTopics} from "./message-content.mjs";
import {scheduleAt,worldSlot,advanceClock} from "./world.mjs";
import {relationView,relationMatches} from "./relations.mjs";
import {latestMemory,applyMemoryEffect} from "./memory.mjs";
import {propose,respond,npcResponse,offerFromNpc,npcInitiatives,appointmentList,activityList,settleAppointments,cancelAppointment} from "./appointments.mjs";

const actors=["esteban","raven","noah","lily"];
const assert=(ok,msg)=>{if(!ok)throw Error("Messages: "+msg)};
export const createMessaging=()=>({nextId:1,threads:{esteban:[],raven:[],noah:[],lily:[]},pending:[],used:[],notified:[],lastTick:-1});
const box=s=>s.messaging??createMessaging();
const time=slot=>({day:Math.floor(slot/4)+1,period:slot%4});
const slotOf=t=>worldSlot(t.day,t.period);
const contact=(s,a)=>actors.includes(a)&&relationView(s,a).met&&relationView(s,a).contact;
const validNow=(s,now)=>{const slot=slotOf(now);assert(!s.active,"scene in progress");assert(slot>=box(s).lastTick,"clock moved backwards");return slot};
const canText=(a,slot)=>{
 const t=time(slot),p=scheduleAt(a,t.day,t.period);
 if(p.activity==="city-event"||p.access==="busy"||p.access==="away"||p.activity==="rest"||p.activity==="writing"||p.activity==="service")return false;
 return true;
};
const nextReply=(a,slot)=>{
 for(let i=1;i<=28&&slot+i<4000000;i++)if(canText(a,slot+i))return slot+i;
 return null;
};
export function canReceiveInvitationReply(actor,now,target){const due=nextReply(actor,slotOf(now));return due!==null&&due<slotOf(target)}
function append(s,a,message){
 const m=box(s),id="sms-"+m.nextId;
 const entry={id,read:message.from==="player",...message};
 return {...s,messaging:{...m,nextId:m.nextId+1,threads:{...m.threads,[a]:[...m.threads[a],entry]}}};
}
const update=(s,change)=>({...s,messaging:{...box(s),...change}});
export function thread(s,actor){assert(actors.includes(actor),"unknown actor");return box(s).threads[actor].map(x=>({...x}))}
export function unreadCount(s,actor=null){return (actor?[actor]:actors).reduce((n,a)=>n+thread(s,a).filter(x=>!x.read).length,0)}
export function markRead(s,actor){
 assert(actors.includes(actor),"unknown actor");
 return update(s,{threads:{...box(s).threads,[actor]:thread(s,actor).map(x=>({...x,read:true}))}});
}
const topic=id=>messageTopics.find(x=>x.id===id);
// Deterministic pseudo-random order for equal priorities: same state, same answer, no stored randomness.
const mix=(id,slot)=>{let h=2166136261^slot;for(const c of id)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const conversationalPending=(s,a)=>box(s).pending.some(x=>x.actor===a&&x.kind!=="appointment");
const busyThread=(s,a)=>conversationalPending(s,a)||thread(s,a).some(x=>x.topic&&x.awaiting);
export function greetingStatus(s,actor,now){
 const slot=slotOf(now);
 if(!contact(s,actor)||s.active)return "unavailable";
 if(conversationalPending(s,actor))return "pending";
 if(thread(s,actor).some(x=>x.awaiting))return "exchange";
 const last=thread(s,actor).filter(x=>x.from==="player"&&x.kind==="greeting").at(-1);
 if(last&&slot-last.slot<8)return "cooldown";
 return nextReply(actor,slot)===null?"unavailable":"ready";
}
export function pendingConversation(s,actor){return conversationalPending(s,actor)}
export function receivedSince(before,after){
 const seen=new Set(actors.flatMap(a=>thread(before,a).map(x=>x.id)));
 return actors.flatMap(actor=>thread(after,actor).filter(x=>x.from===actor&&!seen.has(x.id)).map(x=>({...x,actor}))).sort((a,b)=>a.slot-b.slot||Number(a.id.slice(4))-Number(b.id.slice(4)));
}
function eligibleTopic(s,t,slot){
 if(t.require&&latestMemory(s,t.actor,t.require.key)?.value!==t.require.value)return false;
 // Optional authored gates for the lively catalog: relation, time of day, earlier topic.
 if(t.relation&&!t.relation.every(r=>relationMatches(s,{actor:t.actor,...r})))return false;
 if(t.periods&&!t.periods.includes(time(slot).period))return false;
 if(t.after&&!box(s).used.some(x=>x.topic===t.after))return false;
 const seen=box(s).used.filter(x=>x.topic===t.id);
 return !seen.length||(t.repeat!=null&&slot-seen.at(-1).slot>=t.repeat);
}
export function incomingTopics(s,now){
 const slot=slotOf(now);if(s.active)return [];
 return actors.flatMap(a=>{
 if(!contact(s,a)||!canText(a,slot)||busyThread(s,a))return [];
 const last=box(s).used.filter(x=>x.actor===a).at(-1);
 if(last&&slot-last.slot<8)return [];
 const t=messageTopics.filter(t=>t.actor===a&&eligibleTopic(s,t,slot)).sort((x,y)=>y.priority-x.priority||mix(x.id,slot)-mix(y.id,slot))[0];
 return t?[{actor:a,topic:t.id}]:[];
 });
}
export function openIncoming(s,actor,now){
 const slot=validNow(s,now),choice=incomingTopics(s,now).find(x=>x.actor===actor);
 assert(choice,"no incoming conversation available");
 const t=topic(choice.topic);
 return update(append(s,actor,{from:actor,text:t.incoming,slot,kind:"conversation",topic:t.id,awaiting:true}),{used:[...box(s).used,{actor,topic:t.id,slot}]});
}
export function replyOptions(s,actor,messageId){
 if(!contact(s,actor))return [];
 const m=thread(s,actor).find(x=>x.id===messageId&&x.awaiting);
 return m?(topic(m.topic)?.options??[]).map(x=>({id:x.id,text:x.text})):[];
}
export function reply(s,actor,messageId,choiceId,now){
 const slot=validNow(s,now),m=thread(s,actor).find(x=>x.id===messageId&&x.awaiting);
 assert(contact(s,actor)&&m&&slot>=m.slot,"no active exchange");
 const t=topic(m.topic),choice=t.options.find(x=>x.id===choiceId);assert(choice,"invalid reply");
 assert(!conversationalPending(s,actor),"reply pending");
 const due=nextReply(actor,slot);assert(due!=null,"no reply slot");
 let next=update(s,{threads:{...box(s).threads,[actor]:thread(s,actor).map(x=>x.id===m.id?{...x,awaiting:false,read:true}:x)}});
 next=append(next,actor,{from:"player",text:choice.text,slot,kind:"conversation",topic:t.id});
 return update(next,{pending:[...box(next).pending,{kind:"reply",actor,topic:t.id,choice:choice.id,due,origin:m.id}]});
}
export function closeExchange(s,actor,messageId){
 const m=thread(s,actor).find(x=>x.id===messageId&&x.awaiting);assert(m,"no active exchange");
 return update(s,{threads:{...box(s).threads,[actor]:thread(s,actor).map(x=>x.id===m.id?{...x,awaiting:false,read:true}:x)}});
}
export function sendGreeting(s,actor,now){
 const slot=validNow(s,now);assert(contact(s,actor)&&!busyThread(s,actor),"contact unavailable");
 const last=thread(s,actor).filter(x=>x.from==="player"&&x.kind==="greeting").at(-1);
 assert(!last||slot-last.slot>=8,"greeting cooldown");
 const due=nextReply(actor,slot);assert(due!=null,"no reply slot");
 const next=append(s,actor,{from:"player",text:"Bonjour ! Comment se passe votre journée ?",slot,kind:"greeting"});
 return update(next,{pending:[...box(next).pending,{kind:"greeting",actor,due}]});
}
const details=a=>activityList().find(x=>x.id===a.activity).title+" — "+formatCivilTime(a.day,a.period);
const findAppointment=(s,id)=>appointmentList(s).find(x=>x.id===id);
function queueDecision(s,a,slot){
 const due=nextReply(a.partner,slot);
 // If no response is possible before the proposed slot, let it expire.
 if(due==null||due>=a.slot)return s;
 return update(s,{pending:[...box(s).pending,{kind:"appointment",actor:a.partner,id:a.id,due}]});
}
export function inviteByText(s,request,now){
 const slot=validNow(s,now);let next=propose(s,{...request,proposer:"player"},now);
 const a=appointmentList(next).at(-1);
 next=append(next,a.partner,{from:"player",text:"Est-ce que cette sortie vous conviendrait ? "+details(a),slot,kind:"invitation",appointmentId:a.id});
 return queueDecision(next,a,slot);
}
export function npcInviteByText(s,actor,now){
 const slot=validNow(s,now);assert(canText(actor,slot),"NPC unavailable");
 let next=offerFromNpc(s,actor,now);const a=appointmentList(next).at(-1);
 return append(next,actor,{from:actor,text:voices[actor].invite+" "+details(a),slot,kind:"invitation",appointmentId:a.id});
}
export function replyToInvitation(s,id,decision,now,target=null){
 const slot=validNow(s,now),a=findAppointment(s,id);assert(a&&contact(s,a.partner),"unknown invitation");
 let next=respond(s,id,"player",decision,now,target);
 const current=findAppointment(next,id);
 const line=decision==="accept"?"D'accord, c'est noté.":decision==="decline"?"Merci pour la proposition, je préfère décliner.":"Et si nous choisissions un autre moment ? "+details(current);
 next=append(next,a.partner,{from:"player",text:line,slot,kind:"invitation-response",appointmentId:id});
 return decision==="counter"?queueDecision(next,current,slot):next;
}
export function cancelByText(s,id,now){
 const slot=validNow(s,now),a=findAppointment(s,id);assert(a&&contact(s,a.partner),"unknown appointment");
 const cancelled=cancelAppointment(s,id,"player",now);
 const next=update(cancelled,{pending:box(cancelled).pending.filter(x=>x.kind!=="appointment"||x.id!==id)});
 return append(next,a.partner,{from:"player",text:"Je préfère annuler notre sortie prévue. Merci de votre compréhension.",slot,kind:"invitation-response",appointmentId:id});
}
export function tickMessaging(s,now,{spontaneous=false}={}){
 const slot=validNow(s,now);let next=s;
 // Process due messages chronologically in fictional time. No real-time timers.
 const jobs=[...box(next).pending].sort((a,b)=>a.due-b.due);
 next=update(next,{pending:jobs.filter(x=>x.due>slot)});
 for(const job of jobs.filter(x=>x.due<=slot)){
  const a=job.actor;if(!contact(next,a))continue;
  if(job.kind==="appointment"){
   const ap=findAppointment(next,job.id);
   if(!ap||ap.status!=="proposed"||ap.responder!==a||job.due>=ap.slot)continue;
   const result=npcResponse(next,job.id,time(job.due));next=result.state;
   const changed=findAppointment(next,job.id),line=voices[a][result.decision]+(result.decision==="decline"?"":" "+details(changed));
   next=append(next,a,{from:a,text:line,slot:job.due,kind:"invitation-response",appointmentId:job.id});
  }else if(job.kind==="greeting"){
   next=append(next,a,{from:a,text:voices[a].greeting,slot:job.due,kind:"greeting"});
  }else{
   const t=topic(job.topic),c=t?.options.find(x=>x.id===job.choice);assert(c,"unknown queued reply");
   for(const line of [].concat(c.reply))next=append(next,a,{from:a,text:line,slot:job.due,kind:"conversation",topic:t.id});
   if(c.memory)next=applyMemoryEffect(next,{action:"record",actor:a,subject:"player",key:c.memory.key,category:c.memory.category??"preference",value:c.memory.value,tone:c.memory.tone??"neutral",source:"told"},{...time(job.due),loc:"phone",participants:[a]},t.id,"reply");
   if(c.id==="interest")next=applyMemoryEffect(next,{action:"record",actor:a,subject:"player",key:"sms-"+t.id,category:"attention",value:"interest-confirmed",tone:"positive",source:"told"},{...time(job.due),loc:"phone",participants:[a]},t.id,"reply");
  }
 }
 next=settleAppointments(next,now);
 // Remove jobs for proposals that were cancelled, expired or resolved.
 next=update(next,{pending:box(next).pending.filter(job=>{
  if(job.kind!=="appointment")return true;
  const ap=findAppointment(next,job.id);
  return ap?.status==="proposed"&&ap.responder===job.actor&&job.due<ap.slot;
 })});
 for(const ap of appointmentList(next)){
  const key="reminder-"+ap.id+"-"+ap.slot;
  if(ap.status!=="accepted"||ap.slot<slot||ap.slot-slot>1||box(next).notified.includes(key)||!contact(next,ap.partner)||!canText(ap.partner,slot))continue;
  next=append(next,ap.partner,{from:ap.partner,text:voices[ap.partner].reminder+" "+details(ap),slot,kind:"reminder",appointmentId:ap.id});
  next=update(next,{notified:[...box(next).notified,key]});
 }
 if(spontaneous&&slot>box(next).lastTick){
  // A fixed cast order must not starve other contacts. Prefer the least
  // recently initiated topic, then preserve catalog order for ties.
  const lastTopic=a=>box(next).used.filter(x=>x.actor===a).at(-1)?.slot??-1;
  const incoming=incomingTopics(next,now).sort((a,b)=>lastTopic(a.actor)-lastTopic(b.actor))[0];
  if(incoming)next=openIncoming(next,incoming.actor,now);
  else{
   const initiative=npcInitiatives(next,now).find(p=>canText(p.proposer,slot)&&!busyThread(next,p.proposer));
   if(initiative)next=npcInviteByText(next,initiative.proposer,now);
  }
 }
 return update(next,{lastTick:slot});
}
