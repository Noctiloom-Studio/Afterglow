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
