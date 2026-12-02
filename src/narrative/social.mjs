import {canonLink} from "./relations.mjs";
// 12-06 — directed NPC links; canon is immutable, scores represent subsequent changes.
function socialAssert(ok,msg){if(!ok)throw Error("Social: "+msg)}

function socialActor(a){return ["esteban","raven","noah","lily"].includes(a)}

function socialKey(a,b){socialAssert(socialActor(a)&&socialActor(b)&&a!==b,"invalid pair");return a+":"+b}

function socialId(v){return typeof v==="string"&&/^[a-z][a-z0-9._-]{0,95}$/.test(v)&&!["constructor","prototype","__proto__"].includes(v)}

export function createSocial(){return {links:{},events:[]}}

export function socialView(state,from,to){
 const key=socialKey(from,to),link=(state.social??createSocial()).links[key]??{rapport:0,tension:0};
 return {from,to,canon:canonLink(from,to),rapport:link.rapport,tension:link.tension};
}

export function validateSocialRequirement(r){
 socialKey(r.from,r.to);
 socialAssert(["rapportAtLeast","rapportBelow","tensionAtLeast","tensionBelow"].includes(r.test),"invalid link test");
 socialAssert(Number.isInteger(r.value)&&r.value>=0&&r.value<=100,"invalid threshold");return true;
}

export function socialMatches(state,r){
 validateSocialRequirement(r);const v=socialView(state,r.from,r.to),field=r.test.startsWith("rapport")?"rapport":"tension";
 return r.test.endsWith("AtLeast")?v[field]>=r.value:v[field]<r.value;
}

export function validateSocialEffect(e,participants){
 socialKey(e.from,e.to);
 socialAssert(participants.includes(e.from)&&participants.includes(e.to),"cannot alter absent pair");
 socialAssert(e.action==="adjust"&&socialId(e.reason),"invalid social action");
 socialAssert(["rapport","tension"].includes(e.dimension)&&Number.isInteger(e.delta)&&Math.abs(e.delta)<=20&&e.delta!==0,"invalid social adjustment");
 return true;
}

export function applySocialEffect(state,e,ctx,scene,ending){
 validateSocialEffect(e,ctx.participants);
 const m=state.social??createSocial(),key=socialKey(e.from,e.to),old=m.links[key]??{rapport:0,tension:0},slot=(ctx.day-1)*4+ctx.period;
 if(m.events.some(x=>x.scene===scene&&x.ending===ending&&x.slot===slot&&x.from===e.from&&x.to===e.to&&x.dimension===e.dimension&&x.reason===e.reason))return state;
 const value=Math.max(0,Math.min(100,old[e.dimension]+e.delta));
 return {...state,social:{links:{...m.links,[key]:{...old,[e.dimension]:value}},events:[...m.events,{from:e.from,to:e.to,dimension:e.dimension,delta:value-old[e.dimension],reason:e.reason,scene,ending,slot,loc:ctx.loc}]}};
}
