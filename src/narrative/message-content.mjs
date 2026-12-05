// 12-08 — French text only; authored voice and topics, no external AI.
import {lifeMessages} from "./life-scenes.mjs";
export const voices = {
  "esteban": {
    "greeting": "Bonjour. Vous avez eu le temps de découvrir un peu plus Lunéa ?",
    "reply": "La ville a beaucoup de visages. On finit par remarquer les détails.",
    "bye": "Je retourne à mes tirages. À bientôt.",
    "accept": "Ça me convient. Je note.",
    "counter": "Ce créneau ne va pas fonctionner pour moi. Je vous propose celui-ci.",
    "decline": "Je préfère ne pas prévoir cette sortie pour l'instant.",
    "reminder": "Pour notre sortie, je n'ai pas oublié.",
    "invite": "J'aimerais prendre un peu l'air. Ça vous dirait de venir ?"
  },
  "raven": {
    "greeting": "Salut. Alors, Lunéa vous plaît toujours ?",
    "reply": "Tant mieux. Il faut prendre le temps de trouver ses endroits.",
    "bye": "Je retourne au bar. Bonne suite de journée.",
    "accept": "Ça marche. Je note ça.",
    "counter": "Pas possible à ce moment-là. Et celui-ci ?",
    "decline": "Je vais passer mon tour pour cette fois.",
    "reminder": "Petit rappel pour notre sortie. Toujours d'actualité de mon côté.",
    "invite": "Une pause loin du comptoir, ça vous tente ?"
  },
  "noah": {
    "greeting": "Bonjour ! J'espère que votre journée se passe bien.",
    "reply": "Ça me fait plaisir de vous lire. Prenez soin de vous.",
    "bye": "Je dois reprendre le service. À une prochaine fois !",
    "accept": "Avec plaisir ! C'est noté.",
    "counter": "Je ne suis pas disponible à ce moment-là. Est-ce que ce créneau vous conviendrait ?",
    "decline": "Je préfère décliner pour cette fois. Bonne journée à vous.",
    "reminder": "Un petit rappel pour notre sortie. À bientôt !",
    "invite": "Une promenade me ferait du bien. Vous aimeriez m'accompagner ?"
  },
  "lily": {
    "greeting": "Bonjour ! J'espère que vous avez trouvé un peu de temps pour vous aujourd'hui.",
    "reply": "Merci de m'avoir écrit. Les petites nouvelles font plaisir.",
    "bye": "Je vais retourner à ma lecture. À bientôt.",
    "accept": "Oui, avec plaisir. Je le note.",
    "counter": "Je ne pourrai pas à ce moment-là. Peut-être à cet autre créneau ?",
    "decline": "Je préfère ne pas m'engager pour cette sortie, cette fois.",
    "reminder": "Je pensais à notre sortie prévue. À bientôt !",
    "invite": "Ça vous dirait de marcher un peu ensemble ?"
  }
};
const baseTopics = [
  {
    "id": "hello-esteban",
    "actor": "esteban",
    "priority": 1,
    "repeat": 12,
    "incoming": "Bonjour. Vous avez eu le temps de découvrir un peu plus Lunéa ?",
    "options": [
      {
        "id": "news",
        "text": "Merci, je découvre la ville à mon rythme.",
        "reply": "La ville a beaucoup de visages. On finit par remarquer les détails."
      },
      {
        "id": "later",
        "text": "Je vous écrirai une autre fois.",
        "reply": "Je retourne à mes tirages. À bientôt."
      }
    ]
  },
  {
    "id": "recall-esteban",
    "actor": "esteban",
    "priority": 10,
    "repeat": null,
    "require": {
      "key": "interest",
      "value": "photography"
    },
    "incoming": "J'ai retrouvé un reflet intéressant sur un tirage. Vous m'aviez parlé de votre intérêt pour la photo.",
    "options": [
      {
        "id": "interest",
        "text": "Merci d'y avoir pensé !",
        "reply": "Je vous le montrerai à l'occasion."
      },
      {
        "id": "later",
        "text": "Merci, on en reparlera à l'occasion.",
        "reply": "Je retourne à mes tirages. À bientôt."
      }
    ]
  },
  {
    "id": "hello-raven",
    "actor": "raven",
    "priority": 1,
    "repeat": 12,
    "incoming": "Salut. Alors, Lunéa vous plaît toujours ?",
    "options": [
      {
        "id": "news",
        "text": "Merci, je découvre la ville à mon rythme.",
        "reply": "Tant mieux. Il faut prendre le temps de trouver ses endroits."
      },
      {
        "id": "later",
        "text": "Je vous écrirai une autre fois.",
        "reply": "Je retourne au bar. Bonne suite de journée."
      }
    ]
  },
  {
    "id": "recall-raven",
    "actor": "raven",
    "priority": 10,
    "repeat": null,
    "require": {
      "key": "music",
      "value": "live-music"
    },
    "incoming": "Vous m'aviez parlé de musique live. Je cherche de nouveaux groupes pour le bar.",
    "options": [
      {
        "id": "interest",
        "text": "Merci d'y avoir pensé !",
        "reply": "Je vous tiendrai au courant si une date se précise."
      },
      {
        "id": "later",
        "text": "Merci, on en reparlera à l'occasion.",
        "reply": "Je retourne au bar. Bonne suite de journée."
      }
    ]
  },
  {
    "id": "hello-noah",
    "actor": "noah",
    "priority": 1,
    "repeat": 12,
    "incoming": "Bonjour ! J'espère que votre journée se passe bien.",
    "options": [
      {
        "id": "news",
        "text": "Merci, je découvre la ville à mon rythme.",
        "reply": "Ça me fait plaisir de vous lire. Prenez soin de vous."
      },
      {
        "id": "later",
        "text": "Je vous écrirai une autre fois.",
        "reply": "Je dois reprendre le service. À une prochaine fois !"
      }
    ]
  },
  {
    "id": "recall-noah",
    "actor": "noah",
    "priority": 10,
    "repeat": null,
    "require": {
      "key": "drink",
      "value": "black-coffee"
    },
    "incoming": "Je me souviens de votre café noir. J'ai reçu un nouveau café aujourd'hui.",
    "options": [
      {
        "id": "interest",
        "text": "Merci d'y avoir pensé !",
        "reply": "Vous pourrez me dire ce que vous en pensez, si vous passez."
      },
      {
        "id": "later",
        "text": "Merci, on en reparlera à l'occasion.",
        "reply": "Je dois reprendre le service. À une prochaine fois !"
      }
    ]
  },
  {
    "id": "hello-lily",
    "actor": "lily",
    "priority": 1,
    "repeat": 12,
    "incoming": "Bonjour ! J'espère que vous avez trouvé un peu de temps pour vous aujourd'hui.",
    "options": [
      {
        "id": "news",
        "text": "Merci, je découvre la ville à mon rythme.",
        "reply": "Merci de m'avoir écrit. Les petites nouvelles font plaisir."
      },
      {
        "id": "later",
        "text": "Je vous écrirai une autre fois.",
        "reply": "Je vais retourner à ma lecture. À bientôt."
      }
    ]
  },
  {
    "id": "recall-lily",
    "actor": "lily",
    "priority": 10,
    "repeat": null,
    "require": {
      "key": "reading",
      "value": "travel-stories"
    },
    "incoming": "Je suis tombée sur un récit de voyage en rangeant les rayons. Je me suis souvenue de notre échange.",
    "options": [
      {
        "id": "interest",
        "text": "Merci d'y avoir pensé !",
        "reply": "Je peux vous donner le titre lors de votre prochaine visite."
      },
      {
        "id": "later",
        "text": "Merci, on en reparlera à l'occasion.",
        "reply": "Je vais retourner à ma lecture. À bientôt."
      }
    ]
  }
];
// Base catalog (greetings, recalls) followed by the lively catalog, same exchange format.
export const messageTopics = [...baseTopics,...lifeMessages];
