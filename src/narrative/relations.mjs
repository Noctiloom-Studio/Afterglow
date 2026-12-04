// Afterglow 12-02 — pure relational rules. No save migration or UI.
function relationAssert(ok, message){if(!ok)throw Error("Relations: "+message)}

function actorValid(actor){return ["esteban","raven","noah","lily"].includes(actor)}

function relationId(id){return typeof id==="string"&&/^[a-z][a-z0-9._-]{0,95}$/.test(id)&&!["constructor","prototype","__proto__"].includes(id)}

function freshRelation(){return {scores:{affinity:0,trust:0,attraction:0,complicity:0,commitment:0},closeness:"known",playerIntent:"undecided",npcIntent:"undecided",bond:"none",contact:false,boundaries:[],conflicts:[]}}

export function createRelations(){return Object.fromEntries(["esteban","raven","noah","lily"].map(k=>[k,freshRelation()]))}

export function relationView(state,actor){
  relationAssert(actorValid(actor),"invalid actor");
  const met=state.met.includes(actor),r=state.relations?.[actor]??freshRelation();
  const mutual=r.playerIntent==="romantic"&&r.npcIntent==="romantic";
  const stage=!met?"unknown":r.bond==="deep"?"deep":r.bond==="couple"?"couple":mutual&&r.closeness!=="known"&&!r.boundaries.length&&!r.conflicts.length?"approach":r.closeness;
  return {...r,scores:{...r.scores},boundaries:[...r.boundaries],conflicts:[...r.conflicts],met,mutual,stage};
}

const actors=["esteban","raven","noah","lily"];
export const agreementMode=(state,actor)=>relationView(state,actor).agreement??"undecided";
// Player-facing access control, never a disclosure to a different NPC.
export function romanceAgreementBlock(state,actor){
 relationAssert(actorValid(actor),"invalid actor");
 return actors.find(k=>k!==actor&&state.relations?.[k]?.bond!=="none"&&state.relations?.[k]?.agreement==="exclusive")??null;
}
export function canChooseAgreement(state,actor,mode,{newBond=false}={}){
 const r=relationView(state,actor);
 if(!r.met||!r.mutual||r.closeness!=="close"||r.boundaries.length||r.conflicts.length||(newBond?r.bond!=="none":r.bond==="none")||romanceAgreementBlock(state,actor))return false;
 const others=actors.filter(k=>k!==actor).map(k=>relationView(state,k));
 if(mode==="exclusive")return others.every(x=>x.bond==="none"&&x.playerIntent!=="romantic");
 if(mode==="nonexclusive")return !newBond||others.every(x=>x.bond==="none"||x.agreement==="nonexclusive");
 return false;
}
export function agreementChoiceAllowed(state,actor,choice){
 if(!choice)return true;
 if(choice==="romance")return !romanceAgreementBlock(state,actor);
 if(choice==="exclusive"||choice==="nonexclusive")return canChooseAgreement(state,actor,choice);
 if(choice==="commit-exclusive"||choice==="commit-nonexclusive")return canChooseAgreement(state,actor,choice.slice(7),{newBond:true});
 return false;
}
export function validateRelationRequirement(r){
  relationAssert(actorValid(r.actor),"invalid requirement actor");
  switch(r.test){
    case "stage":relationAssert(["unknown","known","familiar","close","approach","couple","deep"].includes(r.value),"invalid stage");break;
    case "closenessAtLeast":relationAssert(["known","familiar","close"].includes(r.value),"invalid closeness");break;
    case "scoreAtLeast":relationAssert(Object.hasOwn(freshRelation().scores,r.dimension)&&Number.isInteger(r.value)&&r.value>=0&&r.value<=100,"invalid threshold");break;
    case "intent":relationAssert(["player","npc"].includes(r.side)&&["undecided","friendly","romantic"].includes(r.value),"invalid intent");break;
    case "mutual":case "contact":case "clearConflict":case "clearBoundary":case "bonded":relationAssert(typeof r.value==="boolean","boolean required");break;
    case "boundary":case "conflict":relationAssert(relationId(r.key)&&typeof r.value==="boolean","invalid fact key");break;
    case "bond":relationAssert(["none","couple","deep"].includes(r.value),"invalid bond");break;
    case "agreement":relationAssert(["undecided","exclusive","nonexclusive"].includes(r.value),"invalid agreement requirement");break;
    default:relationAssert(false,"unknown requirement");
  }
  return true;
}

export function relationMatches(state,r){
  validateRelationRequirement(r);
  const v=relationView(state,r.actor),rank=["known","familiar","close"];
  switch(r.test){
    case "stage":return v.stage===r.value;
    case "closenessAtLeast":return v.met&&rank.indexOf(v.closeness)>=rank.indexOf(r.value);
    case "scoreAtLeast":return v.met&&v.scores[r.dimension]>=r.value;
    case "intent":return v.met&&v[r.side+"Intent"]===r.value;
    case "mutual":return v.met&&v.mutual===r.value;
    case "contact":return v.met&&v.contact===r.value;
    case "clearConflict":return v.met&&(v.conflicts.length===0)===r.value;
    case "clearBoundary":return v.met&&(v.boundaries.length===0)===r.value;
    case "boundary":return v.met&&v.boundaries.includes(r.key)===r.value;
    case "conflict":return v.met&&v.conflicts.includes(r.key)===r.value;
    case "bond":return v.met&&v.bond===r.value;
    case "bonded":return v.met&&(v.bond!=="none")===r.value;
    case "agreement":return v.met&&(v.agreement??"undecided")===r.value;
  }
}

export function validateRelationEffect(e){
  relationAssert(actorValid(e.actor),"invalid effect actor");
  switch(e.action){
    case "score":relationAssert(Object.hasOwn(freshRelation().scores,e.dimension)&&Number.isInteger(e.delta)&&Math.abs(e.delta)<=100,"invalid score delta");break;
    case "closeness":relationAssert(["familiar","close"].includes(e.value),"invalid closeness target");break;
    case "intent":relationAssert(["player","npc"].includes(e.side)&&["undecided","friendly","romantic"].includes(e.value),"invalid intent");break;
    case "contact":relationAssert(typeof e.value==="boolean","contact must be explicit");break;
    case "boundary":case "conflict":relationAssert(relationId(e.key)&&typeof e.value==="boolean","invalid fact");break;
    case "agreement":relationAssert(["exclusive","nonexclusive"].includes(e.value),"invalid agreement");break;
    case "commit":case "deepen":case "separate":break;
    default:relationAssert(false,"unknown effect");
  }
  return true;
}

export function applyRelationEffect(state,e){
  validateRelationEffect(e);
  const r=relationView(state,e.actor);
  relationAssert(r.met,"cannot alter an unknown relationship");
  const {met,mutual,stage,...next}=r;
  switch(e.action){
    case "score":next.scores[e.dimension]=Math.max(0,Math.min(100,next.scores[e.dimension]+e.delta));break;
    case "closeness":{
      const order=["known","familiar","close"],a=order.indexOf(next.closeness),b=order.indexOf(e.value);
      relationAssert(b===a||b===a+1,"cannot skip familiarity");next.closeness=e.value;break;
    }
    case "intent":
      relationAssert(next.bond==="none"||e.value==="romantic","end the relationship explicitly before changing intent");
      relationAssert(e.value!=="romantic"||next.closeness!=="known","romantic intention requires familiarity");
      relationAssert(e.side!=="player"||e.value!=="romantic"||!romanceAgreementBlock(state,e.actor),"exclusive agreement blocks new romance");
      next[e.side+"Intent"]=e.value;break;
    case "contact":next.contact=e.value;break;
    case "boundary":next.boundaries=e.value?[...new Set([...next.boundaries,e.key])]:next.boundaries.filter(k=>k!==e.key);break;
    case "conflict":next.conflicts=e.value?[...new Set([...next.conflicts,e.key])]:next.conflicts.filter(k=>k!==e.key);break;
    case "commit":
      relationAssert(next.bond==="none"&&mutual&&next.closeness==="close"&&!next.boundaries.length&&!next.conflicts.length,"commitment requires mutual intent, closeness and no outstanding boundary/conflict");
      relationAssert(!romanceAgreementBlock(state,e.actor),"exclusive agreement blocks new commitment");
      next.bond="couple";break;
    case "deepen":
      relationAssert(next.bond==="couple"&&mutual&&!next.boundaries.length&&!next.conflicts.length,"deepening requires established relationship");next.bond="deep";break;
    case "agreement":
      relationAssert(canChooseAgreement(state,e.actor,e.value),"agreement incompatible with current relationship");next.agreement=e.value;break;
    case "separate":
      relationAssert(next.bond!=="none","no relationship to end");next.bond="none";delete next.agreement;next.playerIntent="undecided";next.npcIntent="undecided";break;
  }
  return {...state,relations:{...(state.relations??createRelations()),[e.actor]:next}};
}

export function interactionAllowed(state,scene){
  if(scene.partner==null)return !scene.interaction||scene.interaction==="neutral";
  const r=relationView(state,scene.partner);
  if(scene.kind==="first")return !r.met&&(!scene.interaction||scene.interaction==="neutral");
  if(["talk","date","moment","message"].includes(scene.kind)&&!r.met)return false;
  if(scene.kind==="message"&&!r.contact)return false;
  if(["date","moment"].includes(scene.kind)&&r.closeness==="known")return false;
  if(scene.interaction==="romantic")return !romanceAgreementBlock(state,scene.partner)&&r.met&&r.closeness!=="known"&&r.mutual&&!r.boundaries.length&&!r.conflicts.length;
  if(scene.interaction==="couple")return !romanceAgreementBlock(state,scene.partner)&&r.met&&r.bond!=="none"&&r.mutual&&!r.boundaries.length&&!r.conflicts.length;
  return !scene.interaction||scene.interaction==="neutral";
}

export function canonLink(a,b){
  const key=[a,b].sort().join(":");
  return ({
    "esteban:raven":{id:"unfinished-attraction",nature:"friendship",canon:"Attirance passée, amitié provocatrice",romance:false},
    "noah:raven":{id:"childhood-friendship",nature:"friendship",canon:"Amitié d'enfance, lien fraternel",romance:false},
    "lily:noah":{id:"daily-complicity",nature:"friendship",canon:"Complicité quotidienne",romance:false},
    "esteban:lily":{id:"artistic-admiration",nature:"friendship",canon:"Admiration artistique",romance:false},
    "lily:raven":{id:"opposites",nature:"friendship",canon:"Amitié entre personnalités opposées",romance:false},
    "esteban:noah":{id:"quiet-respect",nature:"friendship",canon:"Respect et amitié tranquille",romance:false}
  })[key]??null;
}
