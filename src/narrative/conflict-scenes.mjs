// B10-R03 — optional, private discussion of a genuinely missed appointment.
const voices=[
 ["esteban","atelier",[0,1,2],"J'avais réservé ce moment pour toi. J'aimerais comprendre ce qui s'est passé.","Merci de le reconnaître. Nous pouvons repartir sur de meilleures bases.","D'accord. Reprenons cette discussion quand tu seras prêt.","Ce n'est pas le rendez-vous lui-même, c'est le fait de ne pas avoir été prévenu."],
 ["raven","restaurant",[2,3],"Je peux comprendre qu'un programme change. Mais attendre sans nouvelles, ce n'est pas agréable.","Ça me va. La prochaine fois, on se prévient.","Très bien. On en reparlera, sans se précipiter.","Je ne vais pas faire comme si cela n'avait aucune importance."],
 ["noah","cafe",[0,1],"Je comprends que tu aies d'autres occupations, mais j'aurais apprécié que tu me préviennes.","Merci de m'avoir écouté. J'aimerais qu'on puisse se retrouver sereinement.","Prends le temps qu'il te faut. On en parlera plus tard.","J'aimerais que tu comprennes pourquoi ça m'a touché."],
 ["lily","books",[0,1,2],"J'avais organisé ma journée autour de notre rendez-vous. Je me suis demandé si j'avais mal compris.","Merci. Je préfère qu'on puisse se dire les choses simplement.","Bien sûr. Nous pouvons en reparler quand tu le souhaites.","Pour moi, ce moment comptait. J'aimerais que tu l'entendes."]
];
export const conflictScenes=voices.map(([actor,loc,periods,intro,repair,wait,unresolved])=>({
 id:"repair."+actor+".reliability",title:"Parler du rendez-vous manqué",kind:"talk",partner:actor,participants:[actor],locations:[loc],periods,priority:40,manual:true,repeat:"cooldown",cooldown:4,
 requires:[{type:"completed",scene:"prologue.arrival"},{type:"relation",actor,test:"contact",value:true},{type:"memory",actor,key:"appointment-reliability",test:"value",value:"unresolved"}],
 start:"intro",nodes:{
  intro:{speaker:actor,text:intro,choices:[{id:"listen",text:"Tu as raison, j'aurais dû te prévenir. Je suis désolé(e).",next:"repair"},{id:"time",text:"J'ai besoin d'un peu de temps pour en parler.",next:"wait"},{id:"minimize",text:"Ce n'était qu'un rendez-vous.",next:"unresolved"}]},
  repair:{speaker:actor,text:repair,end:true,effects:[{type:"relation",actor,action:"conflict",key:"missed-meeting",value:false},{type:"memory",action:"record",actor,subject:"player",key:"appointment-reliability",category:"repair",value:"resolved",tone:"positive",source:"experienced"}]},
  wait:{speaker:actor,text:wait,end:true,effects:[]},
  unresolved:{speaker:actor,text:unresolved,end:true,effects:[]}
 }
}));

 // Personal boundaries: the player can always respect privacy or decline a
 // conversation. Only the explicit choice to disregard a stated refusal hurts.
const privacyVoices=[
 ["esteban","Je peux te montrer mes tirages, mais certains portraits sont personnels. Je ne veux pas en parler aujourd'hui.","Merci. Je préfère choisir moi-même ce que je partage.","Je t'avais dit que ces portraits étaient privés. J'ai besoin de prendre de la distance ; pas de geste romantique ni de photo ensemble pour l'instant.","Ce n'est pas une question de photographie. J'ai besoin de savoir que tu entends mes refus.","Merci de l'avoir compris. Je garde encore un peu de distance.","J'ai réfléchi. Je me sens prêt à retrouver notre proximité, à mon rythme."],
 ["raven","Le bar est ouvert à tout le monde, mais ce qui se passe dans ma vie privée ne regarde pas les clients. Je ne souhaite pas en parler.","Parfait. On peut parler de bien d'autres choses.","Je viens de te dire non. Je veux un peu de distance : ni rapprochement romantique ni photo pour le moment.","Ce que je veux, c'est que mon non suffise. Pas une justification de plus.","D'accord, je t'entends. J'ai encore besoin d'espace.","Ça va mieux. Je suis prête à lever cette distance, si tu en as envie aussi."],
 ["noah","Il y a des choses de ma famille que je préfère garder pour moi. Je n'ai pas envie de les raconter maintenant.","Merci de respecter ça. Ça compte beaucoup pour moi.","J'espérais que tu respecterais mon refus. J'ai besoin de distance, sans geste romantique ni photo ensemble.","J'aimerais être sûr de pouvoir dire non sans devoir me justifier.","Merci de m'avoir écouté. Laisse-moi encore un peu de temps.","J'ai pris le temps dont j'avais besoin. Je suis prêt à retrouver notre proximité, sans obligation."],
 ["lily","Mon carnet contient des textes que je ne veux pas montrer. Je préfère qu'ils restent privés.","Merci. J'apprécie que tu me laisses choisir.","Je ne me sens plus à l'aise. J'ai besoin d'espace, sans rapprochement romantique ni photo ensemble pour l'instant.","J'avais besoin que tu respectes ma décision de garder mon carnet privé.","Merci. Je me sens entendue, mais j'ai encore besoin de temps.","Je me sens de nouveau à l'aise. J'aimerais que nous retrouvions notre proximité, si tu le souhaites."]
];
const privacyResponses={
  "esteban": [
    "Alors je range la boîte de tirages. On a bien d’autres choses à regarder.",
    "J’entends que tu as besoin de réfléchir. Je garde mes portraits pour moi et je ne te demande pas de réponse maintenant.",
    "Quand je dis que je garde quelque chose pour moi, j’ai besoin que la question s’arrête là.",
    "On peut retrouver notre proximité. Je te dirai toujours ce que je souhaite garder privé.",
    "On ne rattrape rien à la minute près. On pourra en reparler lors d’une autre promenade."
  ],
  "raven": [
    "Ça marche. Je fermerai la porte de mon bureau, et on parlera de ce qu’on veut au comptoir.",
    "Entendu. Je laisse la question en repos. Ma réponse sur ma vie privée tient toujours.",
    "J’ai dit non. J’attends que tu l’entendes, même si tu ne comprends pas toute l’histoire.",
    "On peut se rapprocher si on garde cette règle simple : quand l’un dit stop, l’autre s’arrête.",
    "Pas de problème. On ne fixe pas de date limite pour avoir envie de se rapprocher."
  ],
  "noah": [
    "Merci. Ça me fait du bien de remettre cette histoire de côté pour aujourd’hui.",
    "Pensons-y chacun de notre côté. J’aimerais avoir le temps de savoir ce qui me ferait du bien ensuite.",
    "Ces souvenirs comptent pour moi. Je t’ai dit que je voulais les garder et j’ai toujours besoin que tu le respectes.",
    "D’accord. On peut faire de nouveau des choses ensemble en continuant à se demander ce qui convient à chacun.",
    "Je comprends. Prenons le temps qui nous permet de revenir tous les deux sereinement."
  ],
  "lily": [
    "Je vais refermer mon carnet. On pourra parler d’autre chose quand on aura envie de reprendre.",
    "Je vais y réfléchir aussi. Pour l’instant, le carnet reste fermé.",
    "Je choisis encore ce que je montre de ce texte. Cette page-là reste à moi.",
    "J’ai envie de retrouver cette proximité. Je te dirai quand j’ai besoin que le carnet reste fermé.",
    "On peut s’arrêter à cette phrase pour aujourd’hui. Elle suffit."
  ]
};
for(const [actor,loc,periods] of voices){
 const [,intro,respect,press,repairIntro,apology,release]=privacyVoices.find(v=>v[0]===actor);
 const initialId="boundary."+actor+".privacy",repairId="repair."+actor+".privacy",reviewId="boundary."+actor+".review";
 const base={kind:"talk",partner:actor,participants:[actor],locations:[loc],periods,manual:true};
 const common=[{type:"completed",scene:"prologue.arrival"},{type:"relation",actor,test:"contact",value:true}];
 const relation=(test,key,value)=>({type:"relation",actor,test,key,value});
 const flag=(action,key,value)=>({type:"relation",actor,action,key,value});
 const memory=(category,value,tone)=>({type:"memory",action:"record",actor,subject:"player",key:"personal-privacy",category,value,tone,source:"experienced"});
 conflictScenes.push({
  ...base,id:initialId,title:"Une confidence à son rythme",priority:30,repeat:"once",
  requires:[...common,{type:"relation",actor,test:"closenessAtLeast",value:"close"},{type:"relation",actor,test:"clearConflict",value:true},{type:"relation",actor,test:"clearBoundary",value:true}],
  start:"intro",nodes:{
   intro:{speaker:actor,text:intro,choices:[{id:"respect",text:"Bien sûr. Tu n'as pas à m'en parler.",next:"respect"},{id:"space",text:"Parlons d'autre chose une autre fois.",next:"space"},{id:"press",text:"Insister malgré son refus.",next:"press"}]},
   respect:{speaker:actor,text:respect,end:true,effects:[memory("observation","respected","positive")]},
   space:{speaker:actor,text:privacyResponses[actor][0],end:true,effects:[]},
   press:{speaker:actor,text:press,end:true,effects:[flag("conflict","privacy-pressure",true),flag("boundary","need-space",true),memory("hurt","pressured","negative")]}
  }
 },{
  ...base,id:repairId,title:"Reconnaître le refus",priority:42,repeat:"cooldown",cooldown:4,
  requires:[...common,relation("conflict","privacy-pressure",true)],
  start:"intro",nodes:{
   intro:{speaker:actor,text:repairIntro,choices:[{id:"listen",text:"Je n'aurais pas dû insister. Je respecterai tes limites.",next:"repair"},{id:"time",text:"J'ai besoin d'un peu de temps pour réfléchir.",next:"wait"},{id:"minimize",text:"Je ne vois pas pourquoi c'est important.",next:"unresolved"}]},
   repair:{speaker:actor,text:apology,end:true,effects:[flag("conflict","privacy-pressure",false),memory("repair","acknowledged","positive")]},
   wait:{speaker:actor,text:privacyResponses[actor][1],end:true,effects:[]},
   unresolved:{speaker:actor,text:privacyResponses[actor][2],end:true,effects:[]}
  }
 },{
  ...base,id:reviewId,title:"Reparler de la distance",priority:41,repeat:"cooldown",cooldown:4,
  requires:[...common,relation("conflict","privacy-pressure",false),relation("boundary","need-space",true),{type:"after",scene:repairId,minSlots:4},{type:"memory",actor,key:"personal-privacy",test:"value",value:"acknowledged"}],
  start:"intro",nodes:{
   intro:{speaker:actor,text:release,choices:[{id:"ready",text:"D'accord. Continuons à notre rythme.",next:"release"},{id:"wait",text:"Je préfère prendre encore un peu de temps.",next:"wait"}]},
   release:{speaker:actor,text:privacyResponses[actor][3],end:true,effects:[flag("boundary","need-space",false),memory("repair","space-lifted","positive")]},
   wait:{speaker:actor,text:privacyResponses[actor][4],end:true,effects:[]}
  }
 });
}
