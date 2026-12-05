import assert from "node:assert/strict";
import {lifeScenes} from "../src/narrative/life-scenes.mjs";
import {messageTopics} from "../src/narrative/message-content.mjs";
import * as T from "../src/narrative/messaging.mjs";
import {applyRelationEffect} from "../src/narrative/relations.mjs";
import {catalog,E,W} from "../src/narrative/runtime.mjs";
const actors=["esteban","raven","noah","lily"];
const lifeTopics=messageTopics.filter(t=>/^sms-/.test(t.id));
const TU=/(?<![\p{L}'’-])((tu|toi|ton|ta|tes)(?![\p{L}-])|t['’]\p{L})/iu;
const lines=n=>Object.values(n.nodes).filter(x=>x.speaker&&x.speaker!=="narrator"&&x.speaker!=="player").map(x=>x.text);
// catalogue valide et identifiants uniques
E.validateCatalog(catalog);
assert.equal(new Set(catalog.map(x=>x.id)).size,catalog.length);
assert.equal(new Set(messageTopics.map(x=>x.id)).size,messageTopics.length);
for(const a of actors){
 const sc=lifeScenes.filter(x=>x.partner===a),sm=lifeTopics.filter(x=>x.actor===a);
 assert.ok(sc.length>=15,a+" : au moins 15 scènes vivantes");
 assert.ok(sm.length>=18,a+" : au moins 18 SMS vivants");
 assert.ok(sc.some(x=>x.requires.some(r=>r.test==="closenessAtLeast")),a+" : contenu réservé aux proches");
 assert.ok(sm.every(x=>x.repeat==null),a+" : SMS non répétables");
 assert.equal(sm.filter(x=>!x.after).length,1,a+" : un seul SMS de départ");
}
// aucune réplique prononcée par deux protagonistes différents, aucun doublon dans un même contenu
const owner=new Map(),LONG=25;
for(const s of lifeScenes)for(const t of lines(s).filter(x=>x.length>=LONG)){const o=owner.get(t);assert.ok(!o||o===s.partner,"réplique partagée : "+t);owner.set(t,s.partner)}
for(const t of lifeTopics){
 for(const x of [t.incoming,...t.options.flatMap(o=>[].concat(o.reply))].filter(x=>x.length>=LONG)){const o=owner.get(x);assert.ok(!o||o===t.actor,"réplique partagée : "+x);owner.set(x,t.actor)}
}
// longueur raisonnable pour l'interface, 2 ou 3 choix, pas d'accord au féminin/masculin du joueur
for(const s of lifeScenes){
 for(const n of Object.values(s.nodes)){
  assert.ok(n.text.length<=420,s.id+" : texte trop long");
  assert.ok(!/\(e\)|\(ée\)/.test(n.text),s.id+" : accord du joueur");
  if(n.choices){assert.ok(n.choices.length>=2&&n.choices.length<=3);for(const c of n.choices)assert.ok(c.text.length<=140,s.id+" : choix trop long")}
 }
 const close=s.requires.some(r=>r.test==="closenessAtLeast"&&r.value==="close");
 if(!close)for(const n of Object.values(s.nodes))if(n.speaker!=="narrator")assert.ok(!TU.test(n.text),s.id+" : tutoiement avant le lien proche : "+n.text);
}
for(const t of lifeTopics){
 assert.ok(t.options.length>=2&&t.options.length<=3,t.id);
 assert.ok(t.priority<1,t.id+" : doit rester sous les SMS de base");
 assert.ok(t.incoming.length<=300,t.id);
 const close=t.relation?.some(r=>r.value==="close");
 const all=[t.incoming,...t.options.flatMap(o=>[o.text,...[].concat(o.reply)])];
 for(const x of all){assert.ok(!/\(e\)/.test(x),t.id);if(!close)assert.ok(!TU.test(x),t.id+" : tutoiement avant le lien proche : "+x)}
}
// Histoire chronologique : chaque scène se joue une fois, après la précédente de la chaîne ; une seule par personnage et par jour.
for(const a of actors){
 const sc=lifeScenes.filter(x=>x.partner===a);
 assert.ok(sc.every(x=>x.repeat==="once"),a+" : scènes non répétables");
 assert.equal(sc.filter(x=>!x.requires.some(r=>r.type==="completed"&&r.scene.startsWith("life."))).length,1,a+" : une seule scène de départ");
}
let n={...E.createNarrativeState(),met:actors,history:[{scene:"prologue.arrival",slot:0,context:{kind:"first"}}]};
const order={esteban:[],raven:[],noah:[],lily:[]};
for(let day=2;day<=40;day++)for(let period=0;period<4;period++)for(const loc of ["atelier","beach","jetty","gallery","restaurant","cafe","books","market","garden"]){
 const offers=W.worldCandidates(catalog,n,{loc,day,period}).filter(x=>x.scene.id.startsWith("life."));
 const per={};for(const x of offers){per[x.scene.partner]=(per[x.scene.partner]??0)+1}
 for(const k of Object.values(per))assert.equal(k,1,"une seule scène vivante par personnage");
 const pick=offers[0];
 if(pick&&!n.history.some(h=>h.slot===(day-1)*4+period)){
  assert.ok(!n.history.some(h=>h.scene.startsWith("life."+pick.scene.partner+".")&&Math.floor(h.slot/4)+1===day),"une par jour");
  n=E.beginScene(catalog,n,pick.context,pick.scene.id);
  while(!E.currentBeat(catalog,n).terminal){const b=E.currentBeat(catalog,n);n=E.advanceScene(catalog,n,b.choices.length?b.choices[0].id:null)}
  n=E.finishScene(catalog,n);order[pick.scene.partner].push(pick.scene.id);
 }
}
for(const a of actors){assert.ok(order[a].length>=8,a+" : l'histoire avance");assert.equal(new Set(order[a]).size,order[a].length,a+" : aucune répétition")}
// SMS : au plus un sujet par personnage et par jour, dans l'ordre de la chaîne, sans répétition.
let m={...E.createNarrativeState(),met:actors};
for(const actor of actors){m=applyRelationEffect(m,{actor,action:"closeness",value:"familiar"});m=applyRelationEffect(m,{actor,action:"closeness",value:"close"});m=applyRelationEffect(m,{actor,action:"contact",value:true})}
const seenSms={esteban:[],raven:[],noah:[],lily:[]},perDay={};
for(let slot=8;slot<8+4*60;slot++){
 const now={day:Math.floor(slot/4)+1,period:slot%4};
 m=T.tickMessaging(m,now,{spontaneous:true});
 for(const a of actors){
  const open=T.thread(m,a).filter(x=>x.awaiting).at(-1);
  const opts=open?T.replyOptions(m,a,open.id):[];
  if(opts.length&&!T.pendingConversation(m,a))m=T.reply(m,a,open.id,opts[0].id,now);
 }
}
for(const u of m.messaging.used){
 if(!u.topic.startsWith("sms-"))continue;
 seenSms[u.actor].push(u.topic);const key=u.actor+":"+Math.floor(u.slot/4);perDay[key]=(perDay[key]??0)+1;
}
for(const [k,v] of Object.entries(perDay))assert.equal(v,1,"un SMS vivant par personnage et par jour : "+k);
for(const a of actors){
 assert.ok(seenSms[a].length>=12,a+" : les SMS avancent ("+seenSms[a].length+")");
 assert.equal(new Set(seenSms[a]).size,seenSms[a].length,a+" : aucune répétition");
}
console.log("narrative-life ok");
