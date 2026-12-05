// B10-R04 — agreements are explicit, voluntary and individual.
const voices={
  "esteban": {
    "intro": "J'aimerais que notre couple soit un choix et non une cage. Parlons de ce que chacun attend : une relation exclusive, ou la possibilité d'autres romances, en se parlant franchement.",
    "exclusive": "D'accord. Nous choisissons de ne partager de romance qu'entre nous. Notre liberté et nos amitiés restent importantes.",
    "open": "D'accord. Nous choisissons une relation non exclusive, sans cacher nos autres engagements. Je tiens à ce que chacun garde sa liberté."
  },
  "raven": {
    "intro": "Si on devient un couple, je veux qu'on sache à quoi on dit oui. Exclusifs, ou libres d'autres romances en restant honnêtes l'un envers l'autre ?",
    "exclusive": "Très bien. Un couple exclusif, ça ne veut pas dire contrôler nos fréquentations. On se le promet tous les deux.",
    "open": "Ça me va. Nous sommes en couple, sans exclusivité, et on se parle franchement des autres engagements."
  },
  "noah": {
    "intro": "J'aimerais être en couple avec vous. Mais je tiens à ce que nous parlions d'abord de nos attentes : l'exclusivité ou une relation ouverte à d'autres romances, avec sincérité.",
    "exclusive": "Oui. Nous choisissons l'exclusivité, sans renoncer à nos amitiés ni à nos projets.",
    "open": "Je suis d'accord pour une relation non exclusive si nous continuons à parler honnêtement de nos autres engagements."
  },
  "lily": {
    "intro": "J'aimerais que nous soyons en couple. Je préfère que nous définissions ensemble ce que cela signifie : l'exclusivité ou une relation non exclusive, avec des mots clairs.",
    "exclusive": "Oui. Nous choisissons de garder nos relations amoureuses exclusives. Je suis heureuse que nous en ayons parlé.",
    "open": "D'accord. Je souhaite aussi une relation non exclusive, tant que nous parlons sincèrement de nos autres engagements."
  }
};
const responses={
  "esteban": [
    "Très bien. Je tenais à vérifier qu’on parlait encore du même accord.",
    "J’aime le temps qu’on partage. Je suis d’accord pour qu’il reste celui de deux amis.",
    "Je peux rentrer avec cette question entière. On pourra décider de la reprendre un autre jour."
  ],
  "raven": [
    "Entendu. On garde l’accord qu’on a posé, et on rentre l’esprit tranquille.",
    "Je préfère que tu me le dises comme ça. On peut être amis sans jouer à deviner la suite.",
    "Ça marche. Je ne t’attendrai pas avec une réponse préparée au prochain verre."
  ],
  "noah": [
    "Alors je garde les choses comme elles sont. Ça me fait du bien de savoir qu’on peut en parler même quand on est bien.",
    "C’est entendu. J’aimerais garder une place pour nos promenades, en amis.",
    "Je peux attendre. On a encore beaucoup de choses à se raconter quand on se retrouve."
  ],
  "lily": [
    "Je garde les mots qu’on avait choisis ensemble. Merci d’avoir pris le temps de vérifier avec moi.",
    "Je comprends ce que tu me dis. Je tiens aussi à ce qu’on puisse rester amis.",
    "Je laisse cette conversation ouverte. On saura où la reprendre si on en a envie."
  ]
};
const places={esteban:["atelier",[0,1,2]],raven:["restaurant",[2,3]],noah:["cafe",[0,1]],lily:["books",[0,1,2]]};
export const agreementScenes=Object.entries(voices).flatMap(([actor,v])=>{
 const [loc,periods]=places[actor],base={kind:"talk",partner:actor,participants:[actor],locations:[loc],periods,manual:true,repeat:"cooldown",cooldown:4};
 const common=[{type:"completed",scene:"prologue.arrival"},{type:"relation",actor,test:"contact",value:true}];
 const effect=(action,extra)=>({type:"relation",actor,action,...extra});
 const remember=value=>({type:"memory",action:"record",actor,subject:"player",key:"relationship-agreement",category:"moment",value,tone:"neutral",source:"experienced"});
 return [{
  ...base,id:"agreement."+actor+".review",title:"Définir nos accords",priority:35,
  requires:[...common,{type:"relation",actor,test:"bonded",value:true},{type:"relation",actor,test:"clearConflict",value:true},{type:"relation",actor,test:"clearBoundary",value:true}],
  start:"intro",nodes:{
   intro:{speaker:actor,text:v.intro,choices:[{id:"exclusive",text:"Je souhaite que notre couple soit exclusif.",next:"exclusive",agreementChoice:"exclusive"},{id:"nonexclusive",text:"Je souhaite une relation non exclusive et sincère.",next:"nonexclusive",agreementChoice:"nonexclusive"},{id:"wait",text:"Je préfère conserver notre accord actuel.",next:"wait"}]},
   exclusive:{speaker:actor,text:v.exclusive,end:true,effects:[effect("agreement",{value:"exclusive"}),remember("exclusive")]},
   nonexclusive:{speaker:actor,text:v.open,end:true,effects:[effect("agreement",{value:"nonexclusive"}),remember("nonexclusive")]},
   wait:{speaker:actor,text:responses[actor][0],end:true,effects:[]}
  }
 },{
  ...base,id:"agreement."+actor+".end-approach",title:"Revenir à une amitié",priority:-4,
  requires:[...common,{type:"relation",actor,test:"bond",value:"none"},{type:"relation",actor,test:"intent",side:"player",value:"romantic"}],
  start:"intro",nodes:{
   intro:{speaker:"player",text:"J'aimerais clarifier notre rapprochement. Je ne veux pas entretenir d'attentes que je ne pourrai pas partager.",choices:[{id:"friend",text:"Je préfère que nous restions amis.",next:"friend"},{id:"wait",text:"Je préfère ne rien changer aujourd'hui.",next:"wait"}]},
   friend:{speaker:actor,text:responses[actor][1],end:true,effects:[effect("intent",{side:"player",value:"friendly"}),effect("intent",{side:"npc",value:"friendly"}),remember("approach-ended")]},
   wait:{speaker:actor,text:responses[actor][2],end:true,effects:[]}
  }
 }];
});
