// 12-10.1 — civil calendar events, independent of real time.
import {civilDate,civilDay,YEAR_DAYS} from "./civil-calendar.mjs";
export {YEAR_DAYS} from "./civil-calendar.mjs";
const EVENTS=[
  {
    "id": "first-flowers",
    "title": "Fête des Premières Fleurs",
    "day": 80,
    "period": 1,
    "loc": "garden",
    "annual": true,
    "season": "spring",
    "description": "Les vitrines se parent de fleurs. Les habitants offrent une fleur à une personne qu'ils apprécient.",
    "cast": [
      "noah",
      "lily"
    ],
    "month": 3,
    "dayOfMonth": 21
  },
  {
    "id": "portraits-opening",
    "title": "Les Visages de Lunéa — ouverture",
    "day": 28,
    "period": 1,
    "loc": "gallery",
    "annual": false,
    "description": "Une exposition de portraits d'habitants réalisée par Esteban.",
    "cast": [
      "esteban"
    ]
  },
  {
    "id": "raven-opening",
    "title": "Les Nuits du Raven — ouverture",
    "day": 28,
    "period": 2,
    "loc": "restaurant",
    "annual": false,
    "description": "Le premier cycle de concerts indépendants commence.",
    "cast": [
      "raven"
    ]
  },
  {
    "id": "thousand-lanterns",
    "title": "Nuit des Mille Lanternes",
    "day": 172,
    "period": 2,
    "loc": "jetty",
    "annual": true,
    "season": "summer",
    "description": "Les fenêtres et la promenade s'illuminent en souvenir des familles de pêcheurs.",
    "cast": [
      "esteban",
      "noah"
    ],
    "month": 6,
    "dayOfMonth": 21
  },
  {
    "id": "horizon-meetings",
    "title": "Rencontres d'Horizon",
    "day": 264,
    "period": 1,
    "loc": "gallery",
    "annual": true,
    "season": "autumn",
    "description": "Littérature, photographie, peinture et musique se rencontrent dans toute la ville.",
    "cast": [
      "esteban",
      "raven",
      "noah",
      "lily"
    ],
    "month": 9,
    "dayOfMonth": 21
  },
  {
    "id": "night-promises",
    "title": "Nuit des Promesses",
    "day": 365,
    "period": 3,
    "loc": "belvedere",
    "annual": true,
    "season": "winter",
    "description": "Chacun peut écrire une promesse, la partager ou la garder pour soi.",
    "cast": [
      "raven",
      "lily"
    ],
    "month": 12,
    "dayOfMonth": 31
  }
];
const assert=(ok,msg)=>{if(!ok)throw Error("City: "+msg)};
function check(day,period=null){assert(Number.isSafeInteger(day)&&day>=1&&day<=1000000,"invalid day");if(period!==null)assert(Number.isInteger(period)&&period>=0&&period<4,"invalid period")}
const clone=e=>({...e,cast:[...e.cast]});
export const cityDate=civilDate;
export const cityEventDefinitions=()=>EVENTS.map(clone);
export function eventsAt(day,period=null){
 check(day,period);const d=cityDate(day);
 return EVENTS.filter(e=>(e.annual?e.month===d.month&&e.dayOfMonth===d.dayOfMonth:e.day===day)&&(period===null||e.period===period)).map(e=>({...clone(e),day,occurrence:e.id+"-"+day}));
}
export function eventCalendar(day,horizon=28){
 check(day);assert(Number.isInteger(horizon)&&horizon>=0&&horizon<=YEAR_DAYS,"invalid horizon");
 const out=[];for(let i=day;i<=Math.min(day+horizon,1000000);i++)out.push(...eventsAt(i));
 return out;
}
export function eventDuty(actor,day,period){
 const e=eventsAt(day,period).find(e=>e.cast.includes(actor));return e?{actor,day,period,loc:e.loc,activity:"city-event",access:"public",event:e.id}:null;
}
export function validateCityRequirement(r){
 assert(EVENTS.some(e=>e.id===r.event),"unknown event");return true;
}
export function cityMatches(r,context){validateCityRequirement(r);return eventsAt(context.day,context.period).some(e=>e.id===r.event&&e.loc===context.loc);}
export function validateCity(destinations){
 for(const e of EVENTS){
  if(e.annual){assert(civilDay(1,e.month,e.dayOfMonth)===e.day,"invalid annual date "+e.id);assert(civilDate(e.day).season===e.season,"invalid season "+e.id);}
  const d=destinations.find(d=>d.id===e.loc&&d.status==="existing");
  assert(d&&d.recommendedPeriods.includes(e.period),"event venue invalid "+e.id);
  assert(new Set(e.cast).size===e.cast.length,"duplicate event cast");
 }
 for(let d=1;d<=YEAR_DAYS;d++)for(let p=0;p<4;p++){
  const cast=eventsAt(d,p).flatMap(e=>e.cast);
  assert(new Set(cast).size===cast.length,"conflicting event assignments");
 }
 return true;
}
