import {eventDuty,eventsAt} from "./city-calendar.mjs";
import {eligibleScenes,beginScene} from "./engine.mjs";
// Proposed 7-day cycle, local fiction only. Periods 0–3 match the existing game.
const SLOTS={
  "studio": [
    "atelier",
    "photography",
    "public"
  ],
  "shoot": [
    "atelier",
    "commission",
    "busy"
  ],
  "sea": [
    "beach",
    "photography",
    "public"
  ],
  "jetty": [
    "jetty",
    "photography",
    "public"
  ],
  "gallery": [
    "gallery",
    "exhibition",
    "public"
  ],
  "bar": [
    "restaurant",
    "music",
    "public"
  ],
  "coffee": [
    "cafe",
    "coffee",
    "public"
  ],
  "books": [
    "books",
    "art",
    "public"
  ],
  "away": [
    null,
    "travel",
    "away"
  ],
  "rest": [
    null,
    "rest",
    "private"
  ],
  "prep": [
    "restaurant",
    "preparation",
    "busy"
  ],
  "service": [
    "restaurant",
    "service",
    "public"
  ],
  "close": [
    "restaurant",
    "closing",
    "busy"
  ],
  "market": [
    "market",
    "shopping",
    "public"
  ],
  "cafe": [
    "cafe",
    "service",
    "public"
  ],
  "recipe": [
    "cafe",
    "recipes",
    "busy"
  ],
  "garden": [
    "garden",
    "walk",
    "public"
  ],
  "read": [
    "books",
    "service",
    "public"
  ],
  "write": [
    null,
    "writing",
    "private"
  ],
  "walk": [
    "beach",
    "walk",
    "public"
  ],
  "admin": [
    null,
    "administration",
    "private"
  ],
  "music": [
    null,
    "programming",
    "private"
  ],
  "studio-visit": [
    "atelier",
    "art-visit",
    "public"
  ]
};
const WEEK={
  "esteban": [
    [
      "sea",
      "studio",
      "bar",
      "rest"
    ],
    [
      "studio",
      "books",
      "studio",
      "rest"
    ],
    [
      "jetty",
      "shoot",
      "bar",
      "rest"
    ],
    [
      "away",
      "away",
      "away",
      "away"
    ],
    [
      "studio",
      "gallery",
      "bar",
      "rest"
    ],
    [
      "sea",
      "studio",
      "rest",
      "rest"
    ],
    [
      "coffee",
      "gallery",
      "rest",
      "rest"
    ]
  ],
  "raven": [
    [
      "coffee",
      "prep",
      "service",
      "service"
    ],
    [
      "rest",
      "market",
      "service",
      "close"
    ],
    [
      "coffee",
      "music",
      "service",
      "service"
    ],
    [
      "rest",
      "admin",
      "service",
      "service"
    ],
    [
      "rest",
      "prep",
      "service",
      "service"
    ],
    [
      "coffee",
      "studio-visit",
      "service",
      "service"
    ],
    [
      "rest",
      "garden",
      "rest",
      "rest"
    ]
  ],
  "noah": [
    [
      "cafe",
      "cafe",
      "walk",
      "rest"
    ],
    [
      "cafe",
      "cafe",
      "rest",
      "rest"
    ],
    [
      "cafe",
      "cafe",
      "garden",
      "rest"
    ],
    [
      "cafe",
      "recipe",
      "rest",
      "rest"
    ],
    [
      "cafe",
      "cafe",
      "walk",
      "rest"
    ],
    [
      "cafe",
      "cafe",
      "bar",
      "rest"
    ],
    [
      "market",
      "cafe",
      "rest",
      "rest"
    ]
  ],
  "lily": [
    [
      "read",
      "coffee",
      "read",
      "write"
    ],
    [
      "read",
      "read",
      "read",
      "write"
    ],
    [
      "read",
      "coffee",
      "rest",
      "write"
    ],
    [
      "read",
      "read",
      "read",
      "write"
    ],
    [
      "read",
      "read",
      "read",
      "write"
    ],
    [
      "coffee",
      "read",
      "bar",
      "write"
    ],
    [
      "garden",
      "rest",
      "rest",
      "write"
    ]
  ]
};

function clockAssert(ok,msg){if(!ok)throw Error("World: "+msg)}

function validClock(day,period){clockAssert(Number.isSafeInteger(day)&&day>=1&&day<=1000000&&Number.isInteger(period)&&period>=0&&period<4,"invalid clock")}

export function worldSlot(day,period){validClock(day,period);return (day-1)*4+period}

export function advanceClock(day,period,steps=1){const slot=worldSlot(day,period);clockAssert(Number.isSafeInteger(steps)&&steps>=0&&slot+steps<4000000,"invalid time advance");const next=slot+steps;return {day:Math.floor(next/4)+1,period:next%4}}

export function scheduleAt(actor,day,period){validClock(day,period);clockAssert(Object.hasOwn(WEEK,actor),"unknown actor");const duty=eventDuty(actor,day,period);if(duty)return duty;const code=WEEK[actor][(day-1)%7][period], [loc,activity,access]=SLOTS[code];return {actor,day,period,loc,activity,access}}

export function presentAt(loc,day,period){validClock(day,period);return Object.keys(WEEK).map(k=>scheduleAt(k,day,period)).filter(s=>s.loc===loc)}

export function availableAt(loc,day,period){return presentAt(loc,day,period).filter(s=>s.access==="public").map(s=>s.actor)}

export function nextAvailability(actor,loc,day,period,{includeCurrent=false,maxSlots=28}={}){
 validClock(day,period);clockAssert(Object.hasOwn(WEEK,actor),"unknown actor");clockAssert(Number.isInteger(maxSlots)&&maxSlots>=0&&maxSlots<=112,"invalid search horizon");
 for(let i=includeCurrent?0:1;i<=maxSlots;i++){if(worldSlot(day,period)+i>=4000000)break;const c=advanceClock(day,period,i),s=scheduleAt(actor,c.day,c.period);if(s.loc===loc&&s.access==="public")return c}return null;
}

export function validateWorld(destinations){
 const map=new Map(destinations.filter(d=>d.status==="existing").map(d=>[d.id,d]));
 for(const [actor,days] of Object.entries(WEEK)){
  clockAssert(days.length===7&&days.every(d=>d.length===4),"invalid week "+actor);
  days.forEach(day=>day.forEach((code,period)=>{
   clockAssert(Object.hasOwn(SLOTS,code),"unknown schedule slot");
   const [loc,,access]=SLOTS[code];
   clockAssert(["public","busy","private","away"].includes(access),"invalid accessibility");
   if(loc!==null){clockAssert(map.has(loc),"unknown location "+loc);if(access==="public")clockAssert(map.get(loc).recommendedPeriods.includes(period),"outside recommended period "+loc)}
   else clockAssert(access==="private"||access==="away","public slot needs place");
  }));
 }
 return true;
}

export function worldCandidates(catalog,state,{loc,day,period}){
 validClock(day,period);
 if(state.active)return [];
 // A completed physical scene consumes the narrative opportunity in this slot.
 // UI adapter must advance time only after successful completion; no real-world clock.
 const slot=worldSlot(day,period);
 if(state.appointments?.items.some(a=>a.status==="accepted"&&a.slot===slot))return [];
 if(state.history.some(h=>h.slot===slot&&["first","talk","group","date","moment","event"].includes(h.context.kind)))return [];
 const available=availableAt(loc,day,period);
 const result=[];
 const probe=(kind,partner,participants)=>{
  const context={kind,loc,day,period,partner,participants};
  // Returning conversations cannot occur on the day the player met this person.
  if(kind==="talk"&&state.history.some(h=>Math.floor(h.slot/4)+1===day&&catalog.find(s=>s.id===h.scene)?.nodes[h.ending]?.effects?.some(e=>e.type==="meet"&&e.actor===partner)))return;
  const eligible=eligibleScenes(catalog,state,context);
  if(kind==="talk"){
   const prefix="daily."+partner+".";
   const daily=eligible.filter(scene=>scene.id.startsWith(prefix));
   // « Lunéa vit » : une seule scène du quotidien par personnage et par jour, dans l'ordre de l'histoire (chaîne de life-kit).
   const lifePrefix="life."+partner+".";
   const life=eligible.filter(scene=>scene.id.startsWith(lifePrefix));
   const lastPlayed=new Map();
   for(const h of state.history)if(h.scene.startsWith(prefix)||h.scene.startsWith(lifePrefix))lastPlayed.set(h.scene,h.slot);
   if(![...lastPlayed.values()].some(slot=>Math.floor(slot/4)+1===day)){
    daily.sort((a,b)=>(lastPlayed.get(a.id)??-1)-(lastPlayed.get(b.id)??-1));
    if(life[0])result.push({scene:life[0],context});
    else if(daily[0])result.push({scene:daily[0],context});
   }
   for(const scene of eligible)if(!scene.id.startsWith(prefix)&&!scene.id.startsWith(lifePrefix))result.push({scene,context});
  }else{
   for(const scene of eligible)result.push({scene,context});
  }
 };
 if(loc==="apartment"&&day===1&&period===0)probe("prologue",null,[]);
 // Exact participating subset, not every bystander in a public venue.
 for(const actor of available)probe(state.met.includes(actor)?"talk":"first",actor,[actor]);
 for(const scene of catalog.filter(s=>s.kind==="group"&&s.locations.includes(loc)&&s.periods.includes(period)&&s.participants.every(p=>available.includes(p)))){
  // Probe once per unique context to avoid duplicates.
  if(result.some(x=>x.scene.id===scene.id))continue;
  probe("group",scene.partner??null,[...scene.participants]);
 }
 for(const event of eventsAt(day,period).filter(e=>e.loc===loc))for(const scene of catalog.filter(s=>s.kind==="event"&&s.cityEvent===event.id&&s.participants.every(p=>available.includes(p))))probe("event",scene.partner??null,[...scene.participants]);
 const unique=[...new Map(result.map(x=>[x.scene.id,x])).values()];
 return unique.sort((a,b)=>{
  const rank={prologue:4,event:3,group:2,first:1,talk:0};
  return rank[b.scene.kind]-rank[a.scene.kind]||(b.scene.priority??0)-(a.scene.priority??0)||(a.scene.id<b.scene.id?-1:a.scene.id>b.scene.id?1:0);
 });
}

// A public duty is not sufficient: an authored, eligible scene must exist.
export function nextEncounter(catalog,state,actor,now,{maxSlots=28}={}){
 const start=worldSlot(now.day,now.period);
 clockAssert(Object.hasOwn(WEEK,actor),"unknown actor");
 clockAssert(Number.isInteger(maxSlots)&&maxSlots>=0&&maxSlots<=112,"invalid search horizon");
 if(state.active)return null;
 for(let i=0;i<=maxSlots&&start+i<4000000;i++){
  const t=advanceClock(now.day,now.period,i),duty=scheduleAt(actor,t.day,t.period);
  if(duty.access!=="public"||!duty.loc)continue;
  const scenes=worldCandidates(catalog,state,{loc:duty.loc,...t}).filter(x=>x.context.participants.includes(actor));
  if(scenes.length)return {...t,loc:duty.loc,sceneIds:scenes.map(x=>x.scene.id)};
 }
 return null;
}
export function beginWorldScene(catalog,state,visit,sceneId=null){
 const options=worldCandidates(catalog,state,visit),selected=sceneId==null?options.find(x=>!x.scene.manual):options.find(x=>x.scene.id===sceneId);
 clockAssert(selected,"no available encounter");return beginScene(catalog,state,selected.context,selected.scene.id);
}
