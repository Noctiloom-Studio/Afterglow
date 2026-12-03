import * as relations from "../src/narrative/relations.mjs";
import * as engine from "../src/narrative/engine.mjs";

function relationTests(api){
  const {createRelations,relationView,relationMatches,applyRelationEffect,interactionAllowed,canonLink,validateRelationEffect,validateRelationRequirement}=api;
  let n=0;const ck=(v,m)=>{if(!v)throw Error(m);n++};const bad=(f,m)=>{let b=false;try{f()}catch{b=true}ck(b,m)};
  const original={met:[],relations:createRelations()};
  const doIt=(s,action,extra={})=>applyRelationEffect(s,{actor:"raven",action,...extra});
  const view=s=>relationView(s,"raven");
  const scene=(kind,interaction="neutral")=>({partner:"raven",kind,interaction});
  ck(view(original).stage==="unknown","unknown");
  ck(!interactionAllowed(original,scene("talk")),"unknown talk blocked");
  ck(interactionAllowed(original,scene("first")),"first");
  bad(()=>doIt(original,"score",{dimension:"trust",delta:100}),"stranger score blocked");
  let s={...original,met:["raven"]};
  ck(view(s).stage==="known","met");
  ck(!interactionAllowed(s,scene("first")),"no second intro");
  ck(!interactionAllowed(s,scene("date")),"no premature date");
  ck(!interactionAllowed(s,scene("message")),"no number");
  ck(interactionAllowed(s,scene("talk")),"ordinary talk");
  bad(()=>doIt(s,"closeness",{value:"close"}),"cannot skip stage");
  bad(()=>doIt(s,"intent",{side:"npc",value:"romantic"}),"no love at first meeting");
  for(const dimension of Object.keys(view(s).scores))s=doIt(s,"score",{dimension,delta:100});
  ck(view(s).stage==="known"&&view(s).bond==="none","max scores not romance");
  ck(!interactionAllowed(s,scene("date","romantic")),"max scores no romantic date");
  s=doIt(s,"closeness",{value:"familiar"});
  ck(view(s).stage==="familiar","familiar");
  ck(interactionAllowed(s,scene("date")),"friendly date");
  ck(!interactionAllowed(s,scene("message")),"still no number");
  s=doIt(s,"contact",{value:true});ck(interactionAllowed(s,scene("message")),"number");
  s=doIt(s,"closeness",{value:"close"});ck(view(s).stage==="close","friend");
  s=doIt(s,"intent",{side:"player",value:"friendly"});ck(view(s).stage==="close","deep friendship");
  s=doIt(s,"intent",{side:"player",value:"romantic"});ck(!view(s).mutual,"unilateral");
  bad(()=>doIt(s,"commit"),"no unilateral relationship");
  s=doIt(s,"intent",{side:"npc",value:"romantic"});
  ck(view(s).stage==="approach"&&interactionAllowed(s,scene("date","romantic")),"mutual");
  ck(!interactionAllowed(s,scene("date","couple")),"not a couple yet");
  s=doIt(s,"boundary",{key:"no-romance-now",value:true});ck(!interactionAllowed(s,scene("date","romantic")),"boundary");
  bad(()=>doIt(s,"commit"),"boundary blocks commitment");
  s=doIt(s,"boundary",{key:"no-romance-now",value:false});
  s=doIt(s,"conflict",{key:"missed-meeting",value:true});ck(!interactionAllowed(s,scene("date","romantic")),"conflict");
  ck(view(s).stage==="close","conflict suspends rapprochement, without erasing intentions");
  ck(view(s).mutual,"conflict preserves reciprocal intentions");
  ck(interactionAllowed(s,scene("talk")),"can resolve conflict");
  bad(()=>doIt(s,"commit"),"conflict blocks commitment");
  s=doIt(s,"conflict",{key:"missed-meeting",value:false});
  ck(view(s).stage==="approach","repaired conflict restores rapprochement");
  s=doIt(s,"commit");ck(view(s).stage==="couple","couple");
  ck(interactionAllowed(s,scene("moment","couple")),"couple scene");
  bad(()=>doIt(s,"intent",{side:"npc",value:"friendly"}),"explicit separation");
  s=doIt(s,"deepen");ck(view(s).stage==="deep","deep relationship");
  s=doIt(s,"score",{dimension:"trust",delta:-100});s=doIt(s,"score",{dimension:"trust",delta:-100});ck(view(s).scores.trust===0,"clamp lower");
  s=doIt(s,"score",{dimension:"affinity",delta:10});ck(view(s).scores.affinity===100,"clamp upper");
  s=doIt(s,"separate");ck(view(s).stage==="close"&&view(s).bond==="none"&&!view(s).mutual,"separate");
  ck(!interactionAllowed(s,scene("moment","couple")),"former couple");
  ck(relationView(s,"noah").scores.affinity===0&&relationView(s,"noah").stage==="unknown","individual");
  ck(relationMatches(s,{actor:"raven",test:"closenessAtLeast",value:"familiar"}),"closeness gate");
  ck(relationMatches(s,{actor:"raven",test:"scoreAtLeast",dimension:"affinity",value:100}),"score gate");
  ck(!relationMatches(s,{actor:"noah",test:"scoreAtLeast",dimension:"affinity",value:0}),"unknown score gate");
  ck(relationMatches(s,{actor:"raven",test:"contact",value:true}),"contact gate");
  ck(relationMatches(s,{actor:"raven",test:"clearConflict",value:true}),"conflict gate");
  bad(()=>validateRelationRequirement({actor:"raven",test:"stage",value:"married"}),"invalid req");
  bad(()=>validateRelationEffect({actor:"raven",action:"score",dimension:"constructor",delta:1}),"invalid dimension");
  ck(view(original).scores.affinity===0&&view(original).stage==="unknown","immutable source");
  ck(view(JSON.parse(JSON.stringify(s))).stage==="close","serializable");
  for(const [a,b] of [["esteban","raven"],["raven","noah"],["noah","lily"],["esteban","lily"],["raven","lily"],["esteban","noah"]]){
    ck(canonLink(a,b)?.romance===false&&canonLink(a,b).id===canonLink(b,a).id,"canon "+a+b);
  }
  ck(canonLink("raven","raven")===null,"no self link");
  return n;
}

function integrationTests(api,relations){
  const {createNarrativeState,validateCatalog,eligibleScenes,beginScene,advanceScene,finishScene,cancelScene}=api;
  const {relationView}=relations;
  let n=0;const ck=(v,m)=>{if(!v)throw Error(m);n++};const bad=(f,m)=>{let b=false;try{f()}catch{b=true}ck(b,m)};
  const r=(action,extra={})=>({type:"relation",actor:"raven",action,...extra});
  const scene=(id,kind,effects=[],extra={})=>({id,title:id,kind,partner:"raven",participants:["raven"],locations:["restaurant"],periods:[2],start:"end",nodes:{end:{speaker:"raven",text:"Fixture, not canon",end:true,effects}},...extra});
  const cat=[
    scene("first","first",[{type:"meet",actor:"raven"},r("score",{dimension:"trust",delta:5})]),
    scene("familiar","talk",[r("closeness",{value:"familiar"}),r("contact",{value:true})]),
    scene("close","talk",[r("closeness",{value:"close"})],{requires:[{type:"relation",actor:"raven",test:"stage",value:"familiar"}]}),
    scene("mutual","talk",[r("intent",{side:"player",value:"romantic"}),r("intent",{side:"npc",value:"romantic"})],{requires:[{type:"relation",actor:"raven",test:"stage",value:"close"}]}),
    scene("date","date",[],{interaction:"romantic"}),
    scene("badcommit","talk",[r("score",{dimension:"affinity",delta:30}),r("commit")],{requires:[{type:"relation",actor:"raven",test:"stage",value:"known"}]}),
    scene("sms","message")
  ];
  ck(validateCatalog(cat),"catalog valid");
  const ctx=kind=>({kind,partner:"raven",participants:["raven"],loc:"restaurant",day:1,period:2});
  const play=(s,kind,id)=>finishScene(cat,beginScene(cat,s,ctx(kind),id));
  const initial=createNarrativeState();
  ck(!eligibleScenes(cat,initial,ctx("date")).length,"unknown date");
  let s=play(initial,"first","first");
  ck(relationView(s,"raven").scores.trust===5,"first effects ordered");
  ck(!eligibleScenes(cat,s,ctx("message")).length,"no number");
  const invalid=beginScene(cat,s,ctx("talk"),"badcommit");
  bad(()=>finishScene(cat,invalid),"invalid commitment");
  ck(relationView(invalid,"raven").scores.affinity===0&&invalid.history.length===1,"transaction atomic");
  const active=beginScene(cat,s,ctx("talk"),"familiar");
  ck(!relationView(cancelScene(active),"raven").contact,"cancel atomic");
  s=finishScene(cat,active);
  ck(eligibleScenes(cat,s,ctx("message")).length===1,"message after exchange");
  s=play(s,"talk","close");
  ck(!eligibleScenes(cat,s,ctx("date")).length,"friend not romance");
  s=play(s,"talk","mutual");
  ck(eligibleScenes(cat,s,ctx("date")).length===1,"romance after mutual intent");
  const copy=JSON.parse(JSON.stringify(cat));copy[0].nodes.end.effects.push({...r("contact",{value:true}),actor:"lily"});
  bad(()=>validateCatalog(copy),"absent relation effect");
  return n;
}
console.log(`Relations: ${relationTests(relations)} assertions; scene integration: ${integrationTests(engine,relations)} assertions passed`);
