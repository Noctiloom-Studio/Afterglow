// Afterglow 12-03/05 — opening catalogue with actor-specific preference records.
export const openingScenes = [
  {
    "id": "prologue.arrival",
    "title": "Les dernières lueurs",
    "kind": "prologue",
    "participants": [],
    "locations": [
      "apartment"
    ],
    "periods": [
      0
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Le train a laissé derrière lui les collines et les dernières maisons de la vallée. En arrivant à Lunéa, vous avez senti l'air de la mer avant même d'apercevoir la baie.",
        "next": "home"
      },
      "home": {
        "speaker": "narrator",
        "text": "Dans votre nouvel appartement, quelques cartons attendent encore. Par la fenêtre, la ville s'éveille. Les terrasses s'installent, les volets s'ouvrent. Ici, personne ne connaît encore votre histoire.",
        "next": "choice"
      },
      "choice": {
        "speaker": "narrator",
        "text": "Votre première journée à Lunéa commence. Quel endroit vous donne envie de sortir ?",
        "choices": [
          {
            "id": "coffee",
            "text": "Prendre un café sur le littoral.",
            "next": "coffee"
          },
          {
            "id": "town",
            "text": "Entrer dans la librairie de la Vieille Ville.",
            "next": "town"
          },
          {
            "id": "home",
            "text": "Descendre jusqu’à la plage pour respirer.",
            "next": "stay"
          },
          {
            "id": "music",
            "text": "Attendre le soir et écouter de la musique.",
            "next": "music"
          }
        ]
      },
      "coffee": {
        "speaker": "narrator",
        "text": "Les cartons attendront. Vous longez la baie jusqu’au Café Littoral, où l’on vient de retourner la pancarte sur la porte.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arrival.wants-cafe"
          }
        ]
      },
      "town": {
        "speaker": "narrator",
        "text": "Dans la Vieille Ville, la vitrine de L’Encre de Lune vous arrête. Un livre y est ouvert, avec une petite note manuscrite glissée entre ses pages.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arrival.wants-old-town"
          }
        ]
      },
      "stay": {
        "speaker": "narrator",
        "text": "Vous déballez juste de quoi vous installer. Puis vous glissez la clé de l’appartement dans votre poche et descendez jusqu’à la plage.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arrival.wants-home"
          }
        ]
      },
      "music": {
        "speaker": "narrator",
        "text": "Vous passez l’après-midi à ouvrir vos cartons. À la tombée du jour, les premières notes de musique vous attirent vers un bar des Lanternes.",
        "end": true
      }
    }
  },
  {
    "id": "first.esteban.studio",
    "title": "La lumière des choses ordinaires",
    "kind": "first",
    "partner": "esteban",
    "participants": [
      "esteban"
    ],
    "locations": [
      "atelier"
    ],
    "periods": [
      0,
      1,
      2
    ],
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "notMet",
        "actor": "esteban"
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Des tirages photographiques sont visibles près de l'entrée de l'atelier. Un homme ajuste l'un des cadres, puis remarque votre présence.",
        "next": "hello"
      },
      "hello": {
        "speaker": "esteban",
        "text": "Bonjour. Si vous cherchez la galerie, ce n'est pas tout à fait ici. Mais les tirages près de la porte, vous pouvez les regarder.",
        "choices": [
          {
            "id": "art",
            "text": "Je photographie aussi, surtout des détails que les gens ne voient pas.",
            "next": "art"
          },
          {
            "id": "town",
            "text": "Je découvre le quartier. Je viens d'arriver.",
            "next": "town"
          },
          {
            "id": "quiet",
            "text": "Je ne voudrais pas vous déranger.",
            "next": "quiet"
          }
        ]
      },
      "art": {
        "speaker": "esteban",
        "text": "J’ai remonté cette rue trois fois sans voir le reflet. La quatrième, il ne restait que ça. Esteban Valdés. Vous me montrerez un jour ce que vous voyez, vous.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "esteban"
          },
          {
            "type": "learn",
            "actor": "esteban",
            "fact": "player.likes-photography"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "score",
            "dimension": "affinity",
            "delta": 3
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "interest",
            "category": "preference",
            "value": "photography",
            "tone": "neutral",
            "source": "told"
          }
        ]
      },
      "town": {
        "speaker": "esteban",
        "text": "Alors bienvenue. Les ateliers cachent quelques belles surprises. Esteban Valdés.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "esteban"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "score",
            "dimension": "affinity",
            "delta": 3
          }
        ]
      },
      "quiet": {
        "speaker": "esteban",
        "text": "Aucun souci. Esteban. Bonne découverte du quartier.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "esteban"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "score",
            "dimension": "affinity",
            "delta": 1
          }
        ]
      }
    }
  },
  {
    "id": "first.esteban.beach",
    "title": "La lumière des choses ordinaires",
    "kind": "first",
    "partner": "esteban",
    "participants": [
      "esteban"
    ],
    "locations": [
      "beach"
    ],
    "periods": [
      0
    ],
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "notMet",
        "actor": "esteban"
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Près de la promenade, un homme photographie les reflets sur le sable humide. Il baisse son appareil en vous voyant approcher.",
        "next": "hello"
      },
      "hello": {
        "speaker": "esteban",
        "text": "Excusez-moi, je vais me décaler. La lumière est rare à cette heure-ci.",
        "choices": [
          {
            "id": "art",
            "text": "Je prends des photos quand je veux me souvenir d’un lieu.",
            "next": "art"
          },
          {
            "id": "town",
            "text": "Je découvre Lunéa. C'est beau, ici.",
            "next": "town"
          },
          {
            "id": "quiet",
            "text": "Pas de souci, je vous laisse travailler.",
            "next": "quiet"
          }
        ]
      },
      "art": {
        "speaker": "esteban",
        "text": "Je fais pareil au premier passage. À force de revenir, je finis par chercher ce qui a changé. Esteban Valdés. Demain, la mer aura déjà effacé mon cadrage.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "esteban"
          },
          {
            "type": "learn",
            "actor": "esteban",
            "fact": "player.likes-photography"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "score",
            "dimension": "affinity",
            "delta": 3
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "interest",
            "category": "preference",
            "value": "photography",
            "tone": "neutral",
            "source": "told"
          }
        ]
      },
      "town": {
        "speaker": "esteban",
        "text": "Attendez de voir la baie après la pluie. Moi, c'est Esteban.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "esteban"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "score",
            "dimension": "affinity",
            "delta": 3
          }
        ]
      },
      "quiet": {
        "speaker": "esteban",
        "text": "Merci. Esteban, au fait. Bonne promenade.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "esteban"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "score",
            "dimension": "affinity",
            "delta": 1
          }
        ]
      }
    }
  },
  {
    "id": "return.esteban.contact",
    "title": "Faire connaissance",
    "kind": "talk",
    "partner": "esteban",
    "participants": [
      "esteban"
    ],
    "locations": [
      "atelier"
    ],
    "periods": [
      0,
      1,
      2
    ],
    "priority": 5,
    "repeat": "cooldown",
    "cooldown": 4,
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "met",
        "actor": "esteban"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "contact",
        "value": false
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Esteban lève les yeux de ses tirages et vous reconnaît.",
        "next": "hello"
      },
      "hello": {
        "speaker": "esteban",
        "text": "Ah, bonjour. Vous avez eu le temps de découvrir un peu Lunéa depuis notre rencontre ?",
        "choices": [
          {
            "id": "contact",
            "text": "Oui. J'aimerais en savoir plus sur votre travail.",
            "next": "contact"
          },
          {
            "id": "later",
            "text": "Un peu, oui. Je continue à découvrir les lieux.",
            "next": "later"
          }
        ]
      },
      "contact": {
        "speaker": "esteban",
        "text": "Avec plaisir. On peut échanger nos numéros, si vous voulez. Je vous préviendrai quand j'aurai des tirages à montrer.",
        "next": "accept"
      },
      "accept": {
        "speaker": "player",
        "text": "D'accord, échangeons nos coordonnées.",
        "next": "shared"
      },
      "shared": {
        "speaker": "narrator",
        "text": "Vous échangez vos coordonnées. Rien ne vous oblige à écrire tout de suite.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "esteban",
            "action": "closeness",
            "value": "familiar"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "contact",
            "value": true
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "score",
            "dimension": "trust",
            "delta": 3
          }
        ]
      },
      "later": {
        "speaker": "esteban",
        "text": "Prenez votre temps. C'est une ville qui se découvre mieux sans itinéraire trop précis.",
        "end": true,
        "effects": []
      }
    }
  },
  {
    "id": "return.esteban.project",
    "title": "Les projets de Lunéa",
    "kind": "talk",
    "partner": "esteban",
    "participants": [
      "esteban"
    ],
    "locations": [
      "atelier"
    ],
    "periods": [
      0,
      1,
      2
    ],
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "contact",
        "value": true
      }
    ],
    "start": "project",
    "nodes": {
      "project": {
        "speaker": "esteban",
        "text": "Je travaille sur plusieurs portraits de Lunéa. J'essaie de saisir ce qui rend chaque personne unique.",
        "end": true
      }
    }
  },
  {
    "id": "first.raven.evening",
    "title": "Un visage inconnu",
    "kind": "first",
    "partner": "raven",
    "participants": [
      "raven"
    ],
    "locations": [
      "restaurant"
    ],
    "periods": [
      2
    ],
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "notMet",
        "actor": "raven"
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Les premières notes de musique emplissent The Raven. Derrière le comptoir, une femme range des verres avant de vous accueillir.",
        "next": "hello"
      },
      "hello": {
        "speaker": "raven",
        "text": "Bonsoir. Je ne connais pas cette tête. Première soirée à Lunéa ?",
        "choices": [
          {
            "id": "music",
            "text": "J’aime les concerts où on entend encore les gens autour de soi.",
            "next": "music"
          },
          {
            "id": "town",
            "text": "Oui, je viens de m'installer.",
            "next": "town"
          },
          {
            "id": "quiet",
            "text": "Je cherche simplement un coin tranquille.",
            "next": "quiet"
          }
        ]
      },
      "music": {
        "speaker": "raven",
        "text": "Alors attendez le deuxième morceau. Je baisse un peu le son quand la salle se remplit. Raven, au fait. C’est moi qui choisis ce qu’on passe ici.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "raven"
          },
          {
            "type": "learn",
            "actor": "raven",
            "fact": "player.likes-live-music"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "score",
            "dimension": "affinity",
            "delta": 3
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "music",
            "category": "preference",
            "value": "live-music",
            "tone": "neutral",
            "source": "told"
          }
        ]
      },
      "town": {
        "speaker": "raven",
        "text": "Bienvenue dans les Lanternes. Raven, je tiens cet endroit.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "raven"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "score",
            "dimension": "affinity",
            "delta": 3
          }
        ]
      },
      "quiet": {
        "speaker": "raven",
        "text": "Au fond, près du mur. On vous laissera en paix. Raven, au fait.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "raven"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "score",
            "dimension": "affinity",
            "delta": 1
          }
        ]
      }
    }
  },
  {
    "id": "first.raven.night",
    "title": "Un visage inconnu",
    "kind": "first",
    "partner": "raven",
    "participants": [
      "raven"
    ],
    "locations": [
      "restaurant"
    ],
    "periods": [
      3
    ],
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "notMet",
        "actor": "raven"
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "La musique est plus douce et quelques habitués discutent encore. La gérante vous adresse un signe depuis le comptoir.",
        "next": "hello"
      },
      "hello": {
        "speaker": "raven",
        "text": "Salut. On a encore un peu de temps avant de fermer. Vous êtes de passage ?",
        "choices": [
          {
            "id": "music",
            "text": "Je sors parfois tard juste pour écouter de la musique.",
            "next": "music"
          },
          {
            "id": "town",
            "text": "Non, je viens d'arriver en ville.",
            "next": "town"
          },
          {
            "id": "quiet",
            "text": "Je ne vais pas rester longtemps.",
            "next": "quiet"
          }
        ]
      },
      "music": {
        "speaker": "raven",
        "text": "Vous êtes pile à l’heure pour mon morceau préféré. Je le garde pour la fin, quand la salle respire enfin. Raven. Enchantée.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "raven"
          },
          {
            "type": "learn",
            "actor": "raven",
            "fact": "player.likes-live-music"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "score",
            "dimension": "affinity",
            "delta": 3
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "music",
            "category": "preference",
            "value": "live-music",
            "tone": "neutral",
            "source": "told"
          }
        ]
      },
      "town": {
        "speaker": "raven",
        "text": "Ah, une nouvelle tête pour de bon. Moi, c'est Raven.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "raven"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "score",
            "dimension": "affinity",
            "delta": 3
          }
        ]
      },
      "quiet": {
        "speaker": "raven",
        "text": "Aucune obligation. Installez-vous. Raven, au fait.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "raven"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "score",
            "dimension": "affinity",
            "delta": 1
          }
        ]
      }
    }
  },
  {
    "id": "return.raven.contact",
    "title": "Faire connaissance",
    "kind": "talk",
    "partner": "raven",
    "participants": [
      "raven"
    ],
    "locations": [
      "restaurant"
    ],
    "periods": [
      2,
      3
    ],
    "priority": 5,
    "repeat": "cooldown",
    "cooldown": 4,
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "met",
        "actor": "raven"
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "contact",
        "value": false
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven vous reconnaît pendant un moment calme du service.",
        "next": "hello"
      },
      "hello": {
        "speaker": "raven",
        "text": "Tiens, vous revoilà. Lunéa ne vous a pas encore fait fuir ?",
        "choices": [
          {
            "id": "contact",
            "text": "Pas encore. Ça me plairait de connaître vos prochaines soirées.",
            "next": "contact"
          },
          {
            "id": "later",
            "text": "J'aime bien découvrir la ville à mon rythme.",
            "next": "later"
          }
        ]
      },
      "contact": {
        "speaker": "raven",
        "text": "Alors on peut échanger nos numéros. Je vous enverrai les dates des concerts, si ça vous intéresse.",
        "next": "accept"
      },
      "accept": {
        "speaker": "player",
        "text": "D'accord, échangeons nos coordonnées.",
        "next": "shared"
      },
      "shared": {
        "speaker": "narrator",
        "text": "Vous échangez vos coordonnées. Rien ne vous oblige à écrire tout de suite.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "raven",
            "action": "closeness",
            "value": "familiar"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "contact",
            "value": true
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "score",
            "dimension": "trust",
            "delta": 3
          }
        ]
      },
      "later": {
        "speaker": "raven",
        "text": "C'est la meilleure manière. Et personne ne vous oblige à revenir ici tous les soirs.",
        "end": true,
        "effects": []
      }
    }
  },
  {
    "id": "return.raven.project",
    "title": "Les projets de Lunéa",
    "kind": "talk",
    "partner": "raven",
    "participants": [
      "raven"
    ],
    "locations": [
      "restaurant"
    ],
    "periods": [
      2,
      3
    ],
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "contact",
        "value": true
      }
    ],
    "start": "project",
    "nodes": {
      "project": {
        "speaker": "raven",
        "text": "Je cherche des groupes pour les prochaines soirées. Je préfère une vraie personnalité à une affiche bien remplie.",
        "end": true
      }
    }
  },
  {
    "id": "first.noah.morning",
    "title": "Un café pour commencer",
    "kind": "first",
    "partner": "noah",
    "participants": [
      "noah"
    ],
    "locations": [
      "cafe"
    ],
    "periods": [
      0
    ],
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "notMet",
        "actor": "noah"
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "L'odeur du café fraîchement moulu s'échappe de la porte ouverte du Café Littoral. Le gérant dépose une tasse sur le comptoir.",
        "next": "hello"
      },
      "hello": {
        "speaker": "noah",
        "text": "Bonjour ! Installez-vous où vous voulez. Si vous découvrez le coin, la table près de la fenêtre a une très belle vue.",
        "choices": [
          {
            "id": "coffee",
            "text": "J’aime prendre mon café au calme avant de commencer la journée.",
            "next": "coffee"
          },
          {
            "id": "town",
            "text": "Je viens d'arriver à Lunéa. Vous connaissez bien la ville ?",
            "next": "town"
          },
          {
            "id": "quiet",
            "text": "Merci, je cherche juste un endroit calme.",
            "next": "quiet"
          }
        ]
      },
      "coffee": {
        "speaker": "noah",
        "text": "Dans ce cas, prenez la table près de la vitre. J’y bois le mien avant d’ouvrir, avec les bateaux pour seule distraction. Moi, c’est Noah.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "noah"
          },
          {
            "type": "learn",
            "actor": "noah",
            "fact": "player.likes-black-coffee"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "score",
            "dimension": "affinity",
            "delta": 3
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "drink",
            "category": "preference",
            "value": "black-coffee",
            "tone": "neutral",
            "source": "told"
          }
        ]
      },
      "town": {
        "speaker": "noah",
        "text": "J'y ai grandi. Je pourrai vous indiquer quelques endroits. Noah, enchanté.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "noah"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "score",
            "dimension": "affinity",
            "delta": 3
          }
        ]
      },
      "quiet": {
        "speaker": "noah",
        "text": "Prenez votre temps. Moi, c'est Noah.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "noah"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "score",
            "dimension": "affinity",
            "delta": 1
          }
        ]
      }
    }
  },
  {
    "id": "first.noah.afternoon",
    "title": "Un café pour commencer",
    "kind": "first",
    "partner": "noah",
    "participants": [
      "noah"
    ],
    "locations": [
      "cafe"
    ],
    "periods": [
      1
    ],
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "notMet",
        "actor": "noah"
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Le service de midi vient de se terminer. Quelques pâtisseries restent en vitrine. Le gérant essuie une table et vous salue.",
        "next": "hello"
      },
      "hello": {
        "speaker": "noah",
        "text": "Bonjour ! Il reste de quoi goûter si vous avez faim. Vous êtes déjà venu ici ?",
        "choices": [
          {
            "id": "coffee",
            "text": "Je fais souvent une pause café quand j’ai besoin de couper.",
            "next": "coffee"
          },
          {
            "id": "town",
            "text": "Non, je découvre le quartier.",
            "next": "town"
          },
          {
            "id": "quiet",
            "text": "Je voulais simplement faire une pause.",
            "next": "quiet"
          }
        ]
      },
      "coffee": {
        "speaker": "noah",
        "text": "Alors je vous sers ici, loin de la porte. Quand j’ai besoin de couper, je traverse la rue et je vais regarder les bateaux. Noah, au fait.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "noah"
          },
          {
            "type": "learn",
            "actor": "noah",
            "fact": "player.likes-black-coffee"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "score",
            "dimension": "affinity",
            "delta": 3
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "drink",
            "category": "preference",
            "value": "black-coffee",
            "tone": "neutral",
            "source": "told"
          }
        ]
      },
      "town": {
        "speaker": "noah",
        "text": "Alors vous êtes bien placé pour commencer. Noah, enchanté.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "noah"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "score",
            "dimension": "affinity",
            "delta": 3
          }
        ]
      },
      "quiet": {
        "speaker": "noah",
        "text": "Bien sûr. Installez-vous. Je m'appelle Noah, si besoin.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "noah"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "score",
            "dimension": "affinity",
            "delta": 1
          }
        ]
      }
    }
  },
  {
    "id": "return.noah.contact",
    "title": "Faire connaissance",
    "kind": "talk",
    "partner": "noah",
    "participants": [
      "noah"
    ],
    "locations": [
      "cafe"
    ],
    "periods": [
      0,
      1
    ],
    "priority": 5,
    "repeat": "cooldown",
    "cooldown": 4,
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "met",
        "actor": "noah"
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "contact",
        "value": false
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Noah vous reconnaît en vous voyant entrer.",
        "next": "hello"
      },
      "hello": {
        "speaker": "noah",
        "text": "Bonjour ! Ça fait plaisir de vous revoir. Vous commencez à prendre vos marques dans le quartier ?",
        "choices": [
          {
            "id": "contact",
            "text": "Oui. J'aimerais être au courant de vos nouveautés.",
            "next": "contact"
          },
          {
            "id": "later",
            "text": "Un peu. Je profite surtout de la tranquillité.",
            "next": "later"
          }
        ]
      },
      "contact": {
        "speaker": "noah",
        "text": "On peut échanger nos numéros si vous voulez. Je vous dirai quand j'aurai une nouvelle recette à faire découvrir.",
        "next": "accept"
      },
      "accept": {
        "speaker": "player",
        "text": "D'accord, échangeons nos coordonnées.",
        "next": "shared"
      },
      "shared": {
        "speaker": "narrator",
        "text": "Vous échangez vos coordonnées. Rien ne vous oblige à écrire tout de suite.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "noah",
            "action": "closeness",
            "value": "familiar"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "contact",
            "value": true
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "score",
            "dimension": "trust",
            "delta": 3
          }
        ]
      },
      "later": {
        "speaker": "noah",
        "text": "Vous avez raison. Il faut bien se laisser un peu de temps.",
        "end": true,
        "effects": []
      }
    }
  },
  {
    "id": "return.noah.project",
    "title": "Les projets de Lunéa",
    "kind": "talk",
    "partner": "noah",
    "participants": [
      "noah"
    ],
    "locations": [
      "cafe"
    ],
    "periods": [
      0,
      1
    ],
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "contact",
        "value": true
      }
    ],
    "start": "project",
    "nodes": {
      "project": {
        "speaker": "noah",
        "text": "Je teste quelques recettes en ce moment. Certaines sont inspirées de celles de mes grands-parents.",
        "end": true
      }
    }
  },
  {
    "id": "first.lily.day",
    "title": "Une histoire à découvrir",
    "kind": "first",
    "partner": "lily",
    "participants": [
      "lily"
    ],
    "locations": [
      "books"
    ],
    "periods": [
      0,
      1
    ],
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "notMet",
        "actor": "lily"
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Des recommandations manuscrites sont glissées entre les livres de la vitrine. Une libraire relève la tête derrière une pile de romans.",
        "next": "hello"
      },
      "hello": {
        "speaker": "lily",
        "text": "Bonjour ! Vous cherchez quelque chose en particulier ? Je peux vous conseiller, si vous me dites un peu ce que vous aimez.",
        "choices": [
          {
            "id": "books",
            "text": "J’aime les romans qui me font découvrir un autre endroit.",
            "next": "books"
          },
          {
            "id": "town",
            "text": "Je découvre la Vieille Ville et votre librairie.",
            "next": "town"
          },
          {
            "id": "quiet",
            "text": "Je préfère parcourir les rayons tranquillement.",
            "next": "quiet"
          }
        ]
      },
      "books": {
        "speaker": "lily",
        "text": "Alors regardez l’étagère au fond. J’y range les romans qui m’ont donné envie de chercher une ville sur une carte. Lily, au fait.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "lily"
          },
          {
            "type": "learn",
            "actor": "lily",
            "fact": "player.likes-travel-stories"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "score",
            "dimension": "affinity",
            "delta": 3
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "reading",
            "category": "preference",
            "value": "travel-stories",
            "tone": "neutral",
            "source": "told"
          }
        ]
      },
      "town": {
        "speaker": "lily",
        "text": "Oh, bienvenue ! Je m'appelle Lily. N'hésitez pas à regarder.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "lily"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "score",
            "dimension": "affinity",
            "delta": 3
          }
        ]
      },
      "quiet": {
        "speaker": "lily",
        "text": "Bien sûr. Je suis Lily, si vous avez une question.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "lily"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "score",
            "dimension": "affinity",
            "delta": 1
          }
        ]
      }
    }
  },
  {
    "id": "first.lily.evening",
    "title": "Une histoire à découvrir",
    "kind": "first",
    "partner": "lily",
    "participants": [
      "lily"
    ],
    "locations": [
      "books"
    ],
    "periods": [
      2
    ],
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "notMet",
        "actor": "lily"
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Les lampes de la librairie éclairent les dernières rangées de livres. La libraire range quelques ouvrages sur un présentoir.",
        "next": "hello"
      },
      "hello": {
        "speaker": "lily",
        "text": "Bonsoir. Je vais bientôt terminer le rangement, mais vous pouvez encore jeter un œil.",
        "choices": [
          {
            "id": "books",
            "text": "Je relis les romans qui m’ont fait découvrir un endroit.",
            "next": "books"
          },
          {
            "id": "town",
            "text": "Je viens d'arriver et j'ai vu votre vitrine.",
            "next": "town"
          },
          {
            "id": "quiet",
            "text": "Je reviendrai si vous fermez bientôt.",
            "next": "quiet"
          }
        ]
      },
      "books": {
        "speaker": "lily",
        "text": "J’en garde un sous le comptoir depuis des années. J’ai fini par prendre le train pour voir si la gare du livre existait. Moi, c’est Lily.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "lily"
          },
          {
            "type": "learn",
            "actor": "lily",
            "fact": "player.likes-travel-stories"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "score",
            "dimension": "affinity",
            "delta": 3
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "reading",
            "category": "preference",
            "value": "travel-stories",
            "tone": "neutral",
            "source": "told"
          }
        ]
      },
      "town": {
        "speaker": "lily",
        "text": "Alors bienvenue à Lunéa ! Lily, enchantée.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "lily"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "score",
            "dimension": "affinity",
            "delta": 3
          }
        ]
      },
      "quiet": {
        "speaker": "lily",
        "text": "Comme vous préférez. Je m'appelle Lily, à une prochaine fois.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "lily"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "score",
            "dimension": "affinity",
            "delta": 1
          }
        ]
      }
    }
  },
  {
    "id": "return.lily.contact",
    "title": "Faire connaissance",
    "kind": "talk",
    "partner": "lily",
    "participants": [
      "lily"
    ],
    "locations": [
      "books"
    ],
    "periods": [
      0,
      1,
      2
    ],
    "priority": 5,
    "repeat": "cooldown",
    "cooldown": 4,
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "met",
        "actor": "lily"
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "contact",
        "value": false
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Lily lève les yeux de son livre et vous adresse un sourire de reconnaissance.",
        "next": "hello"
      },
      "hello": {
        "speaker": "lily",
        "text": "Bonjour ! Vous avez trouvé d'autres endroits qui vous plaisent dans la ville ?",
        "choices": [
          {
            "id": "contact",
            "text": "Oui. J'aimerais aussi connaître vos prochaines recommandations.",
            "next": "contact"
          },
          {
            "id": "later",
            "text": "Oui, je continue mes découvertes.",
            "next": "later"
          }
        ]
      },
      "contact": {
        "speaker": "lily",
        "text": "Je peux vous envoyer quelques titres, si vous voulez. On échange nos numéros ?",
        "next": "accept"
      },
      "accept": {
        "speaker": "player",
        "text": "D'accord, échangeons nos coordonnées.",
        "next": "shared"
      },
      "shared": {
        "speaker": "narrator",
        "text": "Vous échangez vos coordonnées. Rien ne vous oblige à écrire tout de suite.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "lily",
            "action": "closeness",
            "value": "familiar"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "contact",
            "value": true
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "score",
            "dimension": "trust",
            "delta": 3
          }
        ]
      },
      "later": {
        "speaker": "lily",
        "text": "C'est agréable, les premiers jours dans une ville. On remarque des choses qu'on ne voit plus ensuite.",
        "end": true,
        "effects": []
      }
    }
  },
  {
    "id": "return.lily.project",
    "title": "Les projets de Lunéa",
    "kind": "talk",
    "partner": "lily",
    "participants": [
      "lily"
    ],
    "locations": [
      "books"
    ],
    "periods": [
      0,
      1,
      2
    ],
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "contact",
        "value": true
      }
    ],
    "start": "project",
    "nodes": {
      "project": {
        "speaker": "lily",
        "text": "J'aimerais organiser d'autres lectures ici. Trouver un texte qui donne envie aux gens de discuter, ce serait déjà beaucoup.",
        "end": true
      }
    }
  },
  {
    "id": "intro.noah.raven",
    "title": "Les habitués du matin",
    "kind": "group",
    "partner": "noah",
    "participants": [
      "noah",
      "raven"
    ],
    "locations": [
      "cafe"
    ],
    "periods": [
      0
    ],
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "met",
        "actor": "noah"
      },
      {
        "type": "notMet",
        "actor": "raven"
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven pousse la porte du café. Noah l'accueille avec un sourire familier.",
        "next": "host"
      },
      "host": {
        "speaker": "noah",
        "text": "Raven, bonjour ! Je te présente quelqu'un qui découvre Lunéa.",
        "next": "guest"
      },
      "guest": {
        "speaker": "raven",
        "text": "Raven. Enchantée. Si vous aimez la musique, passez un soir aux Lanternes.",
        "choices": [
          {
            "id": "hello",
            "text": "Enchanté de faire votre connaissance.",
            "next": "hello"
          },
          {
            "id": "quiet",
            "text": "Bonjour, je vous laisse discuter.",
            "next": "quiet"
          }
        ]
      },
      "hello": {
        "speaker": "raven",
        "text": "Je suis derrière le comptoir si tu passes. Évite de demander un morceau avant que j’aie fini mon café.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "raven"
          }
        ]
      },
      "quiet": {
        "speaker": "raven",
        "text": "Bonne promenade. Et si tu entends quelqu’un se plaindre de ma musique, indique-lui le bar d’en face.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "raven"
          }
        ]
      }
    }
  },
  {
    "id": "intro.noah.lily",
    "title": "Une table pour écrire",
    "kind": "group",
    "partner": "noah",
    "participants": [
      "noah",
      "lily"
    ],
    "locations": [
      "cafe"
    ],
    "periods": [
      1
    ],
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "met",
        "actor": "noah"
      },
      {
        "type": "notMet",
        "actor": "lily"
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Une femme arrive avec un livre sous le bras. Noah lui indique une table tranquille.",
        "next": "host"
      },
      "host": {
        "speaker": "noah",
        "text": "Lily ! Je te présente quelqu'un qui vient de s'installer en ville.",
        "next": "guest"
      },
      "guest": {
        "speaker": "lily",
        "text": "Bonjour ! Lily, je tiens la librairie de la Vieille Ville. Enchantée.",
        "choices": [
          {
            "id": "hello",
            "text": "Enchanté de faire votre connaissance.",
            "next": "hello"
          },
          {
            "id": "quiet",
            "text": "Bonjour, je vous laisse discuter.",
            "next": "quiet"
          }
        ]
      },
      "hello": {
        "speaker": "lily",
        "text": "Si vous voyez la lampe allumée à la librairie, entrez. Il y a toujours un livre à feuilleter sur la table.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "lily"
          }
        ]
      },
      "quiet": {
        "speaker": "lily",
        "text": "Je vous laisse à votre café. Au plaisir de vous revoir entre les étagères.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "lily"
          }
        ]
      }
    }
  },
  {
    "id": "intro.raven.esteban",
    "title": "Un habitué des Lanternes",
    "kind": "group",
    "partner": "raven",
    "participants": [
      "raven",
      "esteban"
    ],
    "locations": [
      "restaurant"
    ],
    "periods": [
      2
    ],
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "met",
        "actor": "raven"
      },
      {
        "type": "notMet",
        "actor": "esteban"
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Un homme s'approche du comptoir. Raven lui adresse un sourire amusé.",
        "next": "host"
      },
      "host": {
        "speaker": "raven",
        "text": "Tiens, l'artiste. Viens dire bonjour, pour changer de tes appareils photo.",
        "next": "guest"
      },
      "guest": {
        "speaker": "esteban",
        "text": "Esteban. Enchanté. Et contrairement à ce que Raven laisse entendre, je sais aussi parler aux gens.",
        "choices": [
          {
            "id": "hello",
            "text": "Enchanté de faire votre connaissance.",
            "next": "hello"
          },
          {
            "id": "quiet",
            "text": "Bonjour, je vous laisse discuter.",
            "next": "quiet"
          }
        ]
      },
      "hello": {
        "speaker": "esteban",
        "text": "Vous me verrez sans doute traîner vers l’atelier. S’il y a de la lumière, on peut parler des images.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "esteban"
          }
        ]
      },
      "quiet": {
        "speaker": "esteban",
        "text": "Le quartier est agréable à cette heure. Vous aurez le temps de revenir sur vos pas si quelque chose vous plaît.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "esteban"
          }
        ]
      }
    }
  },
  {
    "id": "intro.lily.esteban",
    "title": "Des images et des mots",
    "kind": "group",
    "partner": "lily",
    "participants": [
      "lily",
      "esteban"
    ],
    "locations": [
      "books"
    ],
    "periods": [
      1
    ],
    "requires": [
      {
        "type": "completed",
        "scene": "prologue.arrival"
      },
      {
        "type": "met",
        "actor": "lily"
      },
      {
        "type": "notMet",
        "actor": "esteban"
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Un homme examine les photographies près du comptoir de la librairie. Lily le salue.",
        "next": "host"
      },
      "host": {
        "speaker": "lily",
        "text": "Esteban, bonjour ! Je te présente quelqu'un qui découvre Lunéa.",
        "next": "guest"
      },
      "guest": {
        "speaker": "esteban",
        "text": "Esteban Valdés. Enchanté. Si vous aimez les images, Lily a toujours de bons conseils.",
        "choices": [
          {
            "id": "hello",
            "text": "Enchanté de faire votre connaissance.",
            "next": "hello"
          },
          {
            "id": "quiet",
            "text": "Bonjour, je vous laisse discuter.",
            "next": "quiet"
          }
        ]
      },
      "hello": {
        "speaker": "esteban",
        "text": "Je laisse souvent un tirage à Lily. Le prochain, regardez-le avant de lui demander ce qu’elle en pense. J’aimerais avoir deux avis.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "esteban"
          }
        ]
      },
      "quiet": {
        "speaker": "esteban",
        "text": "Bien sûr. J’étais venu regarder les tirages moi-même. Je vais essayer de penser à rendre la place devant la vitrine.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "esteban"
          }
        ]
      }
    }
  }
];
