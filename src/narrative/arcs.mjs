// 12-09 — proposed calendar milestones; no player-dependent advancement.
const PROJECTS=[
  {
    "actor": "esteban",
    "title": "Les Visages de Lunéa",
    "route": "L'Instant éternel",
    "public": true,
    "milestones": [
      {
        "stage": 0,
        "day": 1,
        "label": "Repérages et prises de contact"
      },
      {
        "stage": 1,
        "day": 7,
        "label": "Premiers portraits sélectionnés"
      },
      {
        "stage": 2,
        "day": 14,
        "label": "Série prête à être accrochée"
      },
      {
        "stage": 3,
        "day": 28,
        "label": "Exposition ouverte"
      }
    ]
  },
  {
    "actor": "raven",
    "title": "Les Nuits du Raven",
    "route": "Derrière les ombres",
    "public": true,
    "milestones": [
      {
        "stage": 0,
        "day": 1,
        "label": "Recherche de groupes"
      },
      {
        "stage": 1,
        "day": 7,
        "label": "Programmation en préparation"
      },
      {
        "stage": 2,
        "day": 14,
        "label": "Répétitions et organisation"
      },
      {
        "stage": 3,
        "day": 28,
        "label": "Premier cycle de concerts lancé"
      }
    ]
  },
  {
    "actor": "noah",
    "title": "Les Saveurs du Littoral",
    "route": "Un refuge à deux",
    "public": false,
    "milestones": [
      {
        "stage": 0,
        "day": 1,
        "label": "Recettes et souvenirs rassemblés"
      },
      {
        "stage": 1,
        "day": 7,
        "label": "Premiers textes rédigés"
      },
      {
        "stage": 2,
        "day": 14,
        "label": "Manuscrit culinaire relu"
      },
      {
        "stage": 3,
        "day": 28,
        "label": "Projet présenté à un éditeur"
      }
    ]
  },
  {
    "actor": "lily",
    "title": "Le Manuscrit",
    "route": "Entre les lignes",
    "public": false,
    "milestones": [
      {
        "stage": 0,
        "day": 1,
        "label": "Chapitre en cours"
      },
      {
        "stage": 1,
        "day": 7,
        "label": "Brouillon poursuivi"
      },
      {
        "stage": 2,
        "day": 14,
        "label": "Roman terminé et relu"
      },
      {
        "stage": 3,
        "day": 28,
        "label": "Manuscrit présenté à un éditeur"
      }
    ]
  }
];
const assert=(ok,msg)=>{if(!ok)throw Error("Arcs: "+msg)};
export function arcProgress(actor,day){
 assert(Number.isSafeInteger(day)&&day>=1&&day<=1000000,"invalid day");
 const p=PROJECTS.find(x=>x.actor===actor);assert(p,"unknown actor");
 const m=p.milestones.filter(x=>x.day<=day).at(-1);
 return {actor,title:p.title,route:p.route,stage:m.stage,label:m.label,day:m.day};
}
export function visibleArc(state,actor,day){
 const p=PROJECTS.find(x=>x.actor===actor);assert(p,"unknown actor");
 if(!state.met.includes(actor)||(!p.public&&!state.knowledge.player.includes("arc."+actor+".project")))return null;
 const v=arcProgress(actor,day);
 // The player learns the latest stage from an actual scene, not from omniscient progress.
 const learned=[0,1,2,3].filter(i=>state.knowledge.player.includes("arc."+actor+".stage-"+i));
 if(!learned.length)return null;
 const stage=Math.min(v.stage,Math.max(...learned));return {actor,title:p.title,stage,label:p.milestones[stage].label};
}
export function validateArcRequirement(r){
 assert(PROJECTS.some(p=>p.actor===r.actor)&&Number.isInteger(r.atLeast)&&r.atLeast>=0&&r.atLeast<=3&&(r.atMost==null||(Number.isInteger(r.atMost)&&r.atMost>=r.atLeast&&r.atMost<=3)),"invalid arc requirement");return true;
}
export function arcMatches(r,day){validateArcRequirement(r);const stage=arcProgress(r.actor,day).stage;return stage>=r.atLeast&&(r.atMost==null||stage<=r.atMost);}
