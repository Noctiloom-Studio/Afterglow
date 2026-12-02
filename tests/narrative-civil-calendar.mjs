import assert from "node:assert/strict";
import * as C from "../src/narrative/civil-calendar.mjs";
import * as City from "../src/narrative/city-calendar.mjs";
import * as W from "../src/narrative/world.mjs";
import * as E from "../src/narrative/engine.mjs";
import * as A from "../src/narrative/appointments.mjs";
import * as T from "../src/narrative/messaging.mjs";
import {applyRelationEffect} from "../src/narrative/relations.mjs";
assert.equal(C.YEAR_DAYS,365);
assert.equal(Array.from({length:12},(_,i)=>C.monthLength(i+1)).reduce((a,b)=>a+b),365);
assert.equal(C.formatCivilDate(1,{capitalize:true}),"Lundi 1er janvier — année 1");
assert.equal(C.formatCivilTime(399,1),"dimanche 3 février — année 2 · Après-midi");
assert.equal(C.civilDay(1,2,28),59);
assert.equal(C.civilDay(1,3,1),60);
assert.equal(C.civilDay(2,1,1),366);
assert.equal(C.civilDate(365).weekday,"lundi");
assert.equal(C.civilDate(366).weekday,"mardi");
assert.equal(C.civilDate(731).weekday,"mercredi");
for(let day=1;day<=3650;day++){
 const d=C.civilDate(day);
 assert.equal(C.civilDay(d.year,d.month,d.dayOfMonth),day);
 assert.equal(d.weekdayIndex,(day-1)%7);
 assert.deepEqual(City.cityDate(day),d);
}
for(const [year,month,day] of [[1,2,29],[2,4,31],[0,1,1],[1,13,1],[1,1,0],[1,0,1]])assert.throws(()=>C.civilDay(year,month,day));
for(const day of [0,-1,1.5,1000001,NaN])assert.throws(()=>C.civilDate(day));
assert.throws(()=>C.formatCivilTime(1,4));
assert.deepEqual(W.advanceClock(365,3),{day:366,period:0});
assert.equal(W.worldSlot(366,0)-W.worldSlot(365,3),1);
assert.deepEqual(W.advanceClock(59,3),{day:60,period:0});
assert.deepEqual(W.advanceClock(31,3),{day:32,period:0});
for(const event of City.cityEventDefinitions().filter(e=>e.annual)){
 for(const year of [1,2,3,10]){
  const day=C.civilDay(year,event.month,event.dayOfMonth);
  assert.ok(City.eventsAt(day,event.period).some(e=>e.id===event.id));
  assert.equal(W.scheduleAt(event.cast[0],day,event.period).activity,"city-event");
  assert.ok(!City.eventsAt(day+1,event.period).some(e=>e.id===event.id));
 }
}
assert.equal(City.eventCalendar(366,364).length,4);
assert.ok(City.eventCalendar(365,1).some(e=>e.id==="night-promises"));
const base=E.createNarrativeState();let s={...base,met:["raven"]};
s=applyRelationEffect(s,{actor:"raven",action:"closeness",value:"familiar"});
s=applyRelationEffect(s,{actor:"raven",action:"contact",value:true});
const now={day:365,period:2},target=A.nextOptions(s,"sunset-raven","friendly",now,{limit:1})[0];
assert.ok(target&&target.day>=366);
let invited=T.inviteByText(s,{activityId:"sunset-raven",time:target},now);
assert.ok(T.thread(invited,"raven").at(-1).text.includes(C.formatCivilTime(target.day,target.period)));
assert.ok(T.thread(invited,"raven").at(-1).text.includes("année 2"));
const proposal=A.appointmentList(invited).at(-1);
assert.equal(proposal.slot,W.worldSlot(target.day,target.period));
assert.equal(proposal.createdSlot,W.worldSlot(now.day,now.period));
assert.deepEqual(JSON.parse(JSON.stringify(invited)),invited);
console.log("Civil calendar: ten-year date roundtrips, continuous weekdays, month/year rollover, four seasons, annual events, SMS formatting and cross-year appointments passed");
