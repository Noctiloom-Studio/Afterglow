import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import * as N from "../src/narrative/runtime.mjs";
const E=N.ECONOMY;
assert.deepEqual(E,{currency:"Glow",initial:300,work:100,workSecond:50,workLimit:2,sleep:0,talk:20,group:25,solo:30,friendly:50,romantic:80,greeting:5});
const start={started:true,coins:E.initial,sleptDay:0,day:1,period:0,focus:"esteban",memories:[],flags:{},narrative:N.E.createNarrativeState()};
function finish(s,choice){while(!N.E.currentBeat(N.catalog,s.narrative).terminal){const b=N.E.currentBeat(N.catalog,s.narrative);s={...s,narrative:N.E.advanceScene(N.catalog,s.narrative,b.choices.length?choice:null)}}return N.finish(s)}
const opening=finish(N.start(start),"home");
const base={...opening,narrative:N.E.cancelScene(opening.narrative)}; // Start clock tests at slot zero.
function runReal(pattern,days){
 let s=base,spent=0,earned=0;
 for(let d=0;d<days;d++){
  const day=s.day;
  for(const action of pattern){const before=s.coins,slot=N.W.worldSlot(s.day,s.period),reward=N.workReward(s);s=N.tick(s,action);assert.equal(N.W.worldSlot(s.day,s.period),slot+1);assert.equal(s.coins,before+(action==="work"?reward:action==="solo"?-E.solo:0));if(action==="work")earned+=reward;if(action==="solo")spent+=E.solo;}
  assert.equal(s.day,day+1);assert.equal(s.period,0);assert.equal(s.sleptDay,day);
  N.validateNarrative(s.narrative,s.day,s.period);
 }
 assert.equal(s.coins,E.initial+earned-spent);
 return s;
}
assert.equal(runReal(["work","work","sleep","sleep"],28).coins,4500);
assert.equal(runReal(["work","work","solo","sleep"],28).coins,3660);
assert.equal(runReal(["sleep","work","solo","solo"],28).coins,1420);
assert.equal(runReal(["sleep","sleep","sleep","sleep"],28).coins,300);
// Third shift is rejected atomically; the quota resets only at the next day.
let twice=N.tick(N.tick(base,"work"),"work");assert.equal(twice.coins,450);assert.equal(N.workReward(twice),0);
const beforeThird=JSON.stringify(twice);assert.throws(()=>N.tick(twice,"work"),/Deux périodes/);assert.equal(JSON.stringify(twice),beforeThird);
twice=N.tick(twice,"sleep");assert.equal(twice.workCount,2);assert.throws(()=>N.tick(twice,"work"),/Deux périodes/);
twice=N.tick(twice,"sleep");assert.equal(twice.workCount,0);assert.equal(N.workReward(twice),100);
let broke={...base,coins:0,period:2,workCount:2};
assert.throws(()=>N.tick(broke,"work"),/Deux périodes/);broke=N.tick(N.tick(broke,"sleep"),"sleep");assert.equal(N.tick(broke,"work").coins,100);
// Recovery from exact zero at every period, including the mandatory sleep gate.
for(let period=0;period<4;period++)for(const rested of [false,true]){
 let s={...base,coins:0,period,sleptDay:rested?1:0};
 if(N.sleepRequired(s)){assert.throws(()=>N.tick(s,"work"),/dormir/);s=N.tick(s,"sleep");assert.equal(s.coins,0)}
 assert.throws(()=>N.tick(s,"solo"),/Solde insuffisant/);s=N.tick(s,"work");assert.equal(s.coins,100);
}
// A canceled encounter is free; the same completed encounter cannot be charged twice.
let scene=N.visit(base,"cafe","first.noah.morning");
assert.equal(scene.coins,300);
const snapshot=JSON.stringify(scene);
assert.throws(()=>N.tick(scene,"work"));assert.equal(JSON.stringify(scene),snapshot);
const cancelled={...scene,narrative:N.E.cancelScene(scene.narrative)};
assert.equal(cancelled.coins,300);assert.equal(cancelled.period,0);
scene=finish(N.visit(cancelled,"cafe","first.noah.morning"),"coffee");
assert.equal(scene.coins,280);assert.equal(scene.period,1);assert.throws(()=>N.finish(scene));
const catalog=JSON.parse(await readFile(new URL("../assets/shops/catalog.json",import.meta.url),"utf8"));
assert.equal(catalog.currency,E.currency);
assert.ok(catalog.items.every(x=>Number.isSafeInteger(x.price)&&x.price>0));
const basket=catalog.items.reduce((s,x)=>s+x.price,0);
const permanent=catalog.items.filter(x=>!x.consumable).reduce((s,x)=>s+x.price,0);
assert.equal(basket,2360);assert.equal(permanent,1880);
// These are budget projections, not claims that a given date is available every day.
// Each day contains exactly one rest and three discretionary periods.
const daily=[
 {name:"Travail maximal",actions:["work","work","sleep"],expected:150},
 {name:"Deux conversations",actions:["work","talk","talk"],expected:60},
 {name:"Amical + conversation",actions:["work","friendly","talk"],expected:30},
 {name:"Romantique + conversation",actions:["work","romantic","talk"],expected:0},
 {name:"Deux rendez-vous romantiques",actions:["work","romantic","romantic"],expected:-60},
 {name:"Deux travaux + rendez-vous romantique",actions:["work","work","romantic"],expected:70}
];
const table=daily.map(x=>{let worked=0;const delta=x.actions.reduce((v,k)=>v+(k==="work"?(worked++===0?E.work:E.workSecond):-E[k]),0);assert.equal(delta,x.expected);return {name:x.name,daily:delta,day28:E.initial+28*delta,affordableFor28:E.initial+28*delta>=0}});
assert.equal(Math.floor(E.initial/60),5);
console.table(table);
console.log("13-02: actual 28-day work/rest/solo loops, zero-balance recovery, atomic scene cost, catalogue and budget projections passed");
