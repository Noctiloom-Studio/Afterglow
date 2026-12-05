// 12-09 — proposed personal arcs, friendship and romance; assemble with previous catalogues.
export const personalScenes = [
  {
    "id": "arc.esteban.project",
    "title": "Les Visages de Lunéa",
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
    "priority": 6,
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
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "closenessAtLeast",
        "value": "familiar"
      },
      {
        "type": "arc",
        "actor": "esteban",
        "atLeast": 0
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "J’ai appelé cette série Les Visages de Lunéa. Pour mon premier portrait, une vendeuse du marché a continué à trier ses pommes. C’est quand elle a oublié l’appareil que j’ai compris ce que je cherchais.",
        "choices": [
          {
            "id": "support",
            "text": "J’aime les portraits où l’on devine le quotidien.",
            "next": "support"
          },
          {
            "id": "distance",
            "text": "Je remarque surtout l’expression du visage.",
            "next": "distance"
          }
        ]
      },
      "support": {
        "speaker": "esteban",
        "text": "Alors cherchez ses mains, ici. Elle a gardé une pomme à part pour son fils.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.esteban.project"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.esteban.stage-0"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "arc.esteban.project",
            "category": "moment",
            "value": "encouraged",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "distance": {
        "speaker": "esteban",
        "text": "J’ai failli choisir celui où elle sourit. Sur celui-ci, elle pense à quelque chose, et j’ignore quoi. Ça me plaît davantage.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.esteban.project"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.esteban.stage-0"
          }
        ]
      },
      "opening": {
        "speaker": "esteban",
        "text": "J’ai couvert le mur de tirages de la baie. Quand j’en enlève un, j’ai l’impression de perdre le chemin par lequel je suis arrivé au suivant.",
        "next": "hello"
      }
    }
  },
  {
    "id": "arc.esteban.close",
    "title": "Se connaître autrement",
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
    "priority": 13,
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
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "stage",
        "value": "familiar"
      },
      {
        "type": "arc",
        "actor": "esteban",
        "atLeast": 1
      },
      {
        "type": "after",
        "scene": "return.esteban.contact",
        "minSlots": 4
      },
      {
        "type": "after",
        "scene": "date.photo-walk.friendly",
        "minSlots": 4
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "J'apprécie nos conversations. Avec vous, je n'ai pas toujours besoin de parler de mon travail.",
        "choices": [
          {
            "id": "yes",
            "text": "J'aimerais qu'on apprenne à mieux se connaître.",
            "next": "yes"
          },
          {
            "id": "wait",
            "text": "Je préfère prendre encore un peu de temps.",
            "next": "wait"
          }
        ]
      },
      "yes": {
        "speaker": "esteban",
        "text": "Alors continuons à nous découvrir, même quand je n'ai rien à montrer.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "esteban",
            "action": "closeness",
            "value": "close"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "score",
            "dimension": "complicity",
            "delta": 5
          }
        ]
      },
      "wait": {
        "speaker": "esteban",
        "text": "Bien sûr. Je préfère que chacun garde son rythme.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "esteban",
        "text": "Je vous ai laissé une chaise près de la table des tirages. Je m’en suis aperçu en rentrant hier. C’est la première fois que je ne la replie pas.",
        "next": "hello"
      }
    },
    "repeat": "cooldown",
    "cooldown": 12
  },
  {
    "id": "arc.esteban.confidence",
    "title": "Une confiance accordée",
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
    "priority": 8,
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
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "arc",
        "actor": "esteban",
        "atLeast": 1
      },
      {
        "type": "after",
        "scene": "arc.esteban.close",
        "minSlots": 4
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.esteban.confidence"
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "Il y a quelque chose dans mon passé qui explique pourquoi je tiens tant à ma liberté. Vous voulez que je vous en parle ?",
        "choices": [
          {
            "id": "listen",
            "text": "Je vous écoute, si vous êtes à l'aise pour en parler.",
            "next": "disclose"
          },
          {
            "id": "skip",
            "text": "Nous pouvons en parler une autre fois, si vous préférez.",
            "next": "skip"
          }
        ]
      },
      "disclose": {
        "speaker": "esteban",
        "text": "J'ai longtemps vécu avec une autre artiste. Quand elle a proposé que nous construisions une vie commune, j'ai hésité. Elle est partie. J'ai compris bien après que je craignais de choisir, pas que je manquais de sentiments.",
        "next": "listen"
      },
      "listen": {
        "speaker": "esteban",
        "text": "Merci de m'avoir écouté. Je ne vous demande pas de résoudre ça pour moi.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.esteban.confidence"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "player",
            "subject": "esteban",
            "key": "arc.esteban.confidence",
            "category": "confidence",
            "value": "shared-privately",
            "tone": "neutral",
            "source": "told"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "score",
            "dimension": "trust",
            "delta": 5
          }
        ]
      },
      "skip": {
        "speaker": "esteban",
        "text": "Pas de problème. Il y a des choses qu'on peut laisser de côté.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "esteban",
        "text": "On me demande parfois pourquoi je voyage autant. J’ai de bonnes réponses pour le travail. Pour le reste, je les ai longtemps rangées avec les photos.",
        "next": "hello"
      }
    },
    "repeat": "cooldown",
    "cooldown": 16
  },
  {
    "id": "arc.esteban.intent",
    "title": "L'Instant éternel",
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
    "priority": 10,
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
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "arc",
        "actor": "esteban",
        "atLeast": 1
      },
      {
        "type": "after",
        "scene": "arc.esteban.close",
        "minSlots": 8
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "intent",
        "value": "undecided",
        "side": "player"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "bond",
        "value": "none"
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.esteban.separated"
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "Je me surprends à attendre nos rencontres. Ce n'est pas seulement le plaisir de parler de photographie. J'aimerais explorer ce qu'il y a entre nous, si vous le souhaitez aussi.",
        "choices": [
          {
            "id": "romance",
            "text": "J’ai envie d’essayer. J’aimerais qu’on se dise quand on a besoin d’espace.",
            "next": "romance",
            "agreementChoice": "romance"
          },
          {
            "id": "friend",
            "text": "J’aime le temps qu’on passe ensemble, et je le vois comme une amitié.",
            "next": "friend"
          },
          {
            "id": "wait",
            "text": "J’ai besoin de temps pour savoir quelle place j’ai envie de te faire.",
            "next": "wait"
          }
        ]
      },
      "romance": {
        "speaker": "esteban",
        "text": "Alors, voyons où cela nous mène. Sans nous demander de renoncer à nous-mêmes.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "esteban",
            "action": "intent",
            "side": "player",
            "value": "romantic"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "intent",
            "side": "npc",
            "value": "romantic"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "arc.esteban.intent",
            "category": "moment",
            "value": "mutual-romance",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "score",
            "dimension": "attraction",
            "delta": 5
          }
        ]
      },
      "friend": {
        "speaker": "esteban",
        "text": "Je tiens à nos moments aussi. Une amitié, ce n'est pas un lot de consolation.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "esteban",
            "action": "intent",
            "side": "player",
            "value": "friendly"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "intent",
            "side": "npc",
            "value": "friendly"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "arc.esteban.intent",
            "category": "moment",
            "value": "friendship",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "esteban",
        "text": "Je peux attendre. On peut encore partager une balade sans savoir ce qui viendra après.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "esteban",
            "action": "intent",
            "side": "npc",
            "value": "romantic"
          }
        ]
      },
      "opening": {
        "speaker": "esteban",
        "text": "Quand quelque chose me plaît, je me débrouille d’habitude pour qu’on puisse croire que je suis là par hasard. Avec vous, ça devient un peu ridicule.",
        "next": "hello"
      }
    },
    "repeat": "cooldown",
    "cooldown": 16
  },
  {
    "id": "arc.esteban.commit",
    "title": "Un choix à deux",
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
    "priority": 15,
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
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "mutual",
        "value": true
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "bond",
        "value": "none"
      },
      {
        "type": "afterEvent",
        "actor": "esteban",
        "event": "romance",
        "minSlots": 4
      },
      {
        "type": "afterEvent",
        "actor": "esteban",
        "event": "romantic-date",
        "minSlots": 4,
        "since": "romance"
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "J'aimerais que notre couple soit un choix et non une cage. Parlons de ce que chacun attend : une relation exclusive, ou la possibilité d'autres romances, en se parlant franchement.",
        "choices": [
          {
            "id": "yes",
            "text": "Oui, un couple non exclusif, avec sincérité.",
            "next": "yes",
            "agreementChoice": "commit-nonexclusive"
          },
          {
            "id": "exclusive",
            "text": "Oui, je souhaite un couple exclusif.",
            "next": "exclusive",
            "agreementChoice": "commit-exclusive"
          },
          {
            "id": "wait",
            "text": "Je préfère attendre avant de nous engager.",
            "next": "wait"
          }
        ]
      },
      "yes": {
        "speaker": "esteban",
        "text": "D'accord. Nous choisissons une relation non exclusive, sans cacher nos autres engagements. Je tiens à ce que chacun garde sa liberté.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "esteban",
            "action": "commit"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "agreement",
            "value": "nonexclusive"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "score",
            "dimension": "commitment",
            "delta": 10
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "arc.esteban.bond",
            "category": "moment",
            "value": "couple",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "relationship-agreement",
            "category": "moment",
            "value": "nonexclusive",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "esteban",
        "text": "Restons-en là pour aujourd’hui. J’ai dit ce que j’avais besoin de vous dire.",
        "end": true,
        "effects": []
      },
      "exclusive": {
        "speaker": "esteban",
        "text": "D'accord. Nous choisissons de ne partager de romance qu'entre nous. Notre liberté et nos amitiés restent importantes.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "esteban",
            "action": "commit"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "agreement",
            "value": "exclusive"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "score",
            "dimension": "commitment",
            "delta": 10
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "arc.esteban.bond",
            "category": "moment",
            "value": "couple",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "relationship-agreement",
            "category": "moment",
            "value": "exclusive",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "opening": {
        "speaker": "esteban",
        "text": "Je n’ai pas arrêté de penser à mon prochain déplacement. J’ai surtout envie qu’on puisse parler de ce qui se passe entre les deux retours.",
        "next": "hello"
      }
    },
    "interaction": "romantic",
    "repeat": "cooldown",
    "cooldown": 16
  },
  {
    "id": "arc.esteban.deep",
    "title": "Imaginer la suite",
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
    "priority": 14,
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
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "bond",
        "value": "couple"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "arc",
        "actor": "esteban",
        "atLeast": 2
      },
      {
        "type": "afterEvent",
        "actor": "esteban",
        "event": "commit",
        "minSlots": 12,
        "since": "separation"
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "Je vais continuer à voyager. Mais j'aimerais aussi que nous construisions une manière de nous retrouver. Est-ce que nous pouvons réfléchir à cet avenir ensemble ?",
        "choices": [
          {
            "id": "yes",
            "text": "Oui, j'aimerais que nous construisions cet avenir ensemble.",
            "next": "yes"
          },
          {
            "id": "wait",
            "text": "Je veux encore prendre le temps d'y réfléchir.",
            "next": "wait"
          }
        ]
      },
      "yes": {
        "speaker": "esteban",
        "text": "C'est la première fois depuis longtemps que rester ressemble à un choix, pas à une contrainte.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "esteban",
            "action": "deepen"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "score",
            "dimension": "commitment",
            "delta": 10
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "arc.esteban.bond",
            "category": "moment",
            "value": "deep",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "esteban",
        "text": "C’était important de le demander. Prenons le temps de voir ce qui nous ferait du bien.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "esteban",
        "text": "Je me suis surpris à vous raconter mes dates avant de réserver le billet. Il me plaît de savoir quand je vais vous revoir.",
        "next": "hello"
      }
    },
    "interaction": "couple",
    "repeat": "cooldown",
    "cooldown": 16
  },
  {
    "id": "arc.esteban.separate-couple",
    "title": "Parler de notre relation",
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
    "priority": -5,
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
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "bond",
        "value": "couple"
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "player",
        "text": "J'aimerais parler de notre relation.",
        "choices": [
          {
            "id": "end",
            "text": "Je souhaite mettre fin à notre relation amoureuse.",
            "next": "end"
          },
          {
            "id": "keep",
            "text": "Je préfère continuer cette relation.",
            "next": "keep"
          }
        ]
      },
      "end": {
        "speaker": "esteban",
        "text": "Je ne vais pas prétendre que ça ne me touche pas. Mais je respecte votre décision. Prenons chacun le temps dont nous avons besoin.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "esteban",
            "action": "separate"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "arc.esteban.bond",
            "category": "moment",
            "value": "separated",
            "tone": "mixed",
            "source": "experienced"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.esteban.separated"
          }
        ]
      },
      "keep": {
        "speaker": "esteban",
        "text": "Très bien. S’il y a autre chose à dire, on le dira sans se cacher derrière un départ.",
        "end": true,
        "effects": []
      }
    },
    "repeat": "cooldown",
    "cooldown": 4,
    "manual": true
  },
  {
    "id": "arc.esteban.separate-deep",
    "title": "Parler de notre relation",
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
    "priority": -5,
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
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "bond",
        "value": "deep"
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "player",
        "text": "J'aimerais parler de notre relation.",
        "choices": [
          {
            "id": "end",
            "text": "Je souhaite mettre fin à notre relation amoureuse.",
            "next": "end"
          },
          {
            "id": "keep",
            "text": "Je préfère continuer cette relation.",
            "next": "keep"
          }
        ]
      },
      "end": {
        "speaker": "esteban",
        "text": "J’ai besoin qu’on se quitte en se disant les choses une seule fois, clairement. Je vais marcher de mon côté.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "esteban",
            "action": "separate"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "arc.esteban.bond",
            "category": "moment",
            "value": "separated",
            "tone": "mixed",
            "source": "experienced"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.esteban.separated"
          }
        ]
      },
      "keep": {
        "speaker": "esteban",
        "text": "Je tiens encore à nous. Je voudrais comprendre ce qui nous a éloignés avant qu’on fasse d’autres projets.",
        "end": true,
        "effects": []
      }
    },
    "repeat": "cooldown",
    "cooldown": 4,
    "manual": true
  },
  {
    "id": "arc.esteban.result",
    "title": "Les Visages de Lunéa — Une étape franchie",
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
    "priority": 11,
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
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "closenessAtLeast",
        "value": "familiar"
      },
      {
        "type": "arc",
        "actor": "esteban",
        "atLeast": 3
      },
      {
        "type": "completed",
        "scene": "arc.esteban.project"
      },
      {
        "type": "after",
        "scene": "arc.esteban.update-2",
        "minSlots": 4
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "La vendeuse du marché est venue hier. Elle a montré ses mains sur la photo à son fils. Il lui a dit qu’il reconnaissait sa façon de tenir les pommes.",
        "choices": [
          {
            "id": "congrats",
            "text": "C’est ce détail que je retiendrais aussi.",
            "next": "congrats"
          },
          {
            "id": "listen",
            "text": "Vous aviez imaginé leur réaction ?",
            "next": "listen"
          }
        ]
      },
      "congrats": {
        "speaker": "esteban",
        "text": "Je me souviendrai du moment où elle a repris sa main dans la sienne. L’exposition pouvait bien continuer sans moi cinq minutes.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.esteban.stage-3"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "arc.esteban.result",
            "category": "moment",
            "value": "congratulated",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "listen": {
        "speaker": "esteban",
        "text": "J’avais surtout peur qu’elle ne s’y reconnaisse pas. Je lui ai proposé de lui faire un tirage pour chez elle.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.esteban.stage-3"
          }
        ]
      },
      "opening": {
        "speaker": "esteban",
        "text": "Sur la dernière photo, j’ai finalement écrit le prénom de la vendeuse comme elle me l’a demandé. Son fils l’a reconnu à l’autre bout de la salle.",
        "next": "hello"
      }
    }
  },
  {
    "id": "arc.raven.project",
    "title": "Les Nuits du Raven",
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
    "priority": 6,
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
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "closenessAtLeast",
        "value": "familiar"
      },
      {
        "type": "arc",
        "actor": "raven",
        "atLeast": 0
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "raven",
        "text": "Je prépare quelques soirées pour des groupes du coin. J’ai reçu un enregistrement fait dans un garage. On entend la porte grincer au milieu, mais leur bassiste m’a fait rembobiner deux fois.",
        "choices": [
          {
            "id": "support",
            "text": "J’aime entendre ce genre de prise imparfaite.",
            "next": "support"
          },
          {
            "id": "distance",
            "text": "Je voudrais les entendre jouer ensemble en salle.",
            "next": "distance"
          }
        ]
      },
      "support": {
        "speaker": "raven",
        "text": "Je garde le grincement pour moi. Je leur ai écrit pour savoir s’ils voulaient essayer la scène.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.raven.project"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.raven.stage-0"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "arc.raven.project",
            "category": "moment",
            "value": "encouraged",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "distance": {
        "speaker": "raven",
        "text": "C’est mon idée aussi. Ils n’ont jamais joué ici. Je leur laisserai un créneau avant l’ouverture.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.raven.project"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.raven.stage-0"
          }
        ]
      },
      "opening": {
        "speaker": "raven",
        "text": "Je fais jouer les morceaux au bar avant de répondre aux groupes. Je veux savoir si je lèverais la tête en étant assise au fond.",
        "next": "hello"
      }
    }
  },
  {
    "id": "arc.raven.close",
    "title": "Se connaître autrement",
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
    "priority": 13,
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
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "stage",
        "value": "familiar"
      },
      {
        "type": "arc",
        "actor": "raven",
        "atLeast": 1
      },
      {
        "type": "after",
        "scene": "return.raven.contact",
        "minSlots": 4
      },
      {
        "type": "after",
        "scene": "date.sunset-raven.friendly",
        "minSlots": 4
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "raven",
        "text": "Vous savez quoi ? Je commence à apprécier ces moments où je peux poser le rôle de patronne.",
        "choices": [
          {
            "id": "yes",
            "text": "J'aimerais qu'on apprenne à mieux se connaître.",
            "next": "yes"
          },
          {
            "id": "wait",
            "text": "Je préfère prendre encore un peu de temps.",
            "next": "wait"
          }
        ]
      },
      "yes": {
        "speaker": "raven",
        "text": "Bien. Pas besoin de jouer un personnage avec moi non plus.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "raven",
            "action": "closeness",
            "value": "close"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "score",
            "dimension": "complicity",
            "delta": 5
          }
        ]
      },
      "wait": {
        "speaker": "raven",
        "text": "Aucun problème. Je ne vais pas vous demander de signer un contrat d'amitié.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "raven",
        "text": "D’habitude je sais exactement quoi dire à quelqu’un qui traîne au comptoir. Vous, je me surprends à vous écouter jusqu’au bout.",
        "next": "hello"
      }
    },
    "repeat": "cooldown",
    "cooldown": 12
  },
  {
    "id": "arc.raven.confidence",
    "title": "Une confiance accordée",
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
    "priority": 8,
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
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "arc",
        "actor": "raven",
        "atLeast": 1
      },
      {
        "type": "after",
        "scene": "arc.raven.close",
        "minSlots": 4
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.raven.confidence"
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "raven",
        "text": "Il y a une raison pour laquelle je réagis mal quand quelqu'un décide pour moi. Je peux vous en parler, mais seulement si vous avez envie de l'entendre.",
        "choices": [
          {
            "id": "listen",
            "text": "Je vous écoute, si vous êtes à l'aise pour en parler.",
            "next": "disclose"
          },
          {
            "id": "skip",
            "text": "Nous pouvons en parler une autre fois, si vous préférez.",
            "next": "skip"
          }
        ]
      },
      "disclose": {
        "speaker": "raven",
        "text": "Avant de revenir à Lunéa, j'ai vécu avec une femme qui a peu à peu voulu contrôler mes fréquentations et mes décisions. J'ai fini par partir. Depuis, j'ai du mal à croire les gens sur parole.",
        "next": "listen"
      },
      "listen": {
        "speaker": "raven",
        "text": "Merci. Je préfère qu'on sache où sont mes limites plutôt que de devoir les deviner.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.raven.confidence"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "player",
            "subject": "raven",
            "key": "arc.raven.confidence",
            "category": "confidence",
            "value": "shared-privately",
            "tone": "neutral",
            "source": "told"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "score",
            "dimension": "trust",
            "delta": 5
          }
        ]
      },
      "skip": {
        "speaker": "raven",
        "text": "Ça me va. Je n'ai rien à prouver en racontant ça.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "raven",
        "text": "Je peux vous raconter cent soirées au Raven. Il y en a une poignée sur lesquelles je change de sujet dès qu’on pose la bonne question.",
        "next": "hello"
      }
    },
    "repeat": "cooldown",
    "cooldown": 16
  },
  {
    "id": "arc.raven.intent",
    "title": "Derrière les ombres",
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
    "priority": 10,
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
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "arc",
        "actor": "raven",
        "atLeast": 1
      },
      {
        "type": "after",
        "scene": "arc.raven.close",
        "minSlots": 8
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "intent",
        "value": "undecided",
        "side": "player"
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "bond",
        "value": "none"
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.raven.separated"
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "raven",
        "text": "Bon. Je vais faire simple : vous me plaisez. Et je ne parle pas seulement de vous taquiner. Est-ce que l'envie est partagée ?",
        "choices": [
          {
            "id": "romance",
            "text": "Tu me plais aussi. On se le dit si l’un de nous a un doute ?",
            "next": "romance",
            "agreementChoice": "romance"
          },
          {
            "id": "friend",
            "text": "Je tiens à toi. Pour moi, c’est de l’amitié.",
            "next": "friend"
          },
          {
            "id": "wait",
            "text": "Je ne sais pas encore. J’aimerais pouvoir te le dire quand j’en serai sûr.",
            "next": "wait"
          }
        ]
      },
      "romance": {
        "speaker": "raven",
        "text": "Alors on essaie. Mais on se parle franchement, d'accord ?",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "raven",
            "action": "intent",
            "side": "player",
            "value": "romantic"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "intent",
            "side": "npc",
            "value": "romantic"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "arc.raven.intent",
            "category": "moment",
            "value": "mutual-romance",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "score",
            "dimension": "attraction",
            "delta": 5
          }
        ]
      },
      "friend": {
        "speaker": "raven",
        "text": "Ça marche. Je préfère une vraie amitié à une histoire qu'on ferait semblant de vouloir.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "raven",
            "action": "intent",
            "side": "player",
            "value": "friendly"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "intent",
            "side": "npc",
            "value": "friendly"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "arc.raven.intent",
            "category": "moment",
            "value": "friendship",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "raven",
        "text": "Ça marche. Je ne vais pas te demander un verdict avant la fermeture.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "raven",
            "action": "intent",
            "side": "npc",
            "value": "romantic"
          }
        ]
      },
      "opening": {
        "speaker": "raven",
        "text": "J’allais faire une vanne pour régler ça. J’ai essayé dans ma tête. Ça ressemblait surtout à une façon de vous faire répondre en premier.",
        "next": "hello"
      }
    },
    "repeat": "cooldown",
    "cooldown": 16
  },
  {
    "id": "arc.raven.commit",
    "title": "Un choix à deux",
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
    "priority": 15,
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
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "mutual",
        "value": true
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "bond",
        "value": "none"
      },
      {
        "type": "afterEvent",
        "actor": "raven",
        "event": "romance",
        "minSlots": 4
      },
      {
        "type": "afterEvent",
        "actor": "raven",
        "event": "romantic-date",
        "minSlots": 4,
        "since": "romance"
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "raven",
        "text": "Si on devient un couple, je veux qu'on sache à quoi on dit oui. Exclusifs, ou libres d'autres romances en restant honnêtes l'un envers l'autre ?",
        "choices": [
          {
            "id": "yes",
            "text": "Oui, un couple non exclusif, avec sincérité.",
            "next": "yes",
            "agreementChoice": "commit-nonexclusive"
          },
          {
            "id": "exclusive",
            "text": "Oui, je souhaite un couple exclusif.",
            "next": "exclusive",
            "agreementChoice": "commit-exclusive"
          },
          {
            "id": "wait",
            "text": "Je préfère attendre avant de nous engager.",
            "next": "wait"
          }
        ]
      },
      "yes": {
        "speaker": "raven",
        "text": "Ça me va. Nous sommes en couple, sans exclusivité, et on se parle franchement des autres engagements.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "raven",
            "action": "commit"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "agreement",
            "value": "nonexclusive"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "score",
            "dimension": "commitment",
            "delta": 10
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "arc.raven.bond",
            "category": "moment",
            "value": "couple",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "relationship-agreement",
            "category": "moment",
            "value": "nonexclusive",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "raven",
        "text": "On s’arrête là pour ce soir. Je préfère que tu puisses rentrer l’esprit tranquille.",
        "end": true,
        "effects": []
      },
      "exclusive": {
        "speaker": "raven",
        "text": "Très bien. Un couple exclusif, ça ne veut pas dire contrôler nos fréquentations. On se le promet tous les deux.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "raven",
            "action": "commit"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "agreement",
            "value": "exclusive"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "score",
            "dimension": "commitment",
            "delta": 10
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "arc.raven.bond",
            "category": "moment",
            "value": "couple",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "relationship-agreement",
            "category": "moment",
            "value": "exclusive",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "opening": {
        "speaker": "raven",
        "text": "Je ne veux pas qu’on se retrouve à deviner des règles au détour d’une mauvaise soirée. On peut les dire pendant que tout va bien.",
        "next": "hello"
      }
    },
    "interaction": "romantic",
    "repeat": "cooldown",
    "cooldown": 16
  },
  {
    "id": "arc.raven.deep",
    "title": "Imaginer la suite",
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
    "priority": 14,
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
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "bond",
        "value": "couple"
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "arc",
        "actor": "raven",
        "atLeast": 2
      },
      {
        "type": "afterEvent",
        "actor": "raven",
        "event": "commit",
        "minSlots": 12,
        "since": "separation"
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "raven",
        "text": "Je ne veux pas que notre histoire repose seulement sur les bons soirs. J'aimerais qu'on puisse compter l'un sur l'autre sans se surveiller. Vous en avez envie aussi ?",
        "choices": [
          {
            "id": "yes",
            "text": "Oui, j'aimerais que nous construisions cet avenir ensemble.",
            "next": "yes"
          },
          {
            "id": "wait",
            "text": "Je veux encore prendre le temps d'y réfléchir.",
            "next": "wait"
          }
        ]
      },
      "yes": {
        "speaker": "raven",
        "text": "D'accord. On fera de notre mieux. Et si quelque chose ne va pas, on se le dira.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "raven",
            "action": "deepen"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "score",
            "dimension": "commitment",
            "delta": 10
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "arc.raven.bond",
            "category": "moment",
            "value": "deep",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "raven",
        "text": "D’accord. On a réussi à se dire quelque chose d’important. Ça suffit pour aujourd’hui.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "raven",
        "text": "La dernière fois que j’ai eu une journée de travers, j’ai failli annuler. Je suis venue quand même. Vous m’avez laissée finir mon verre en paix.",
        "next": "hello"
      }
    },
    "interaction": "couple",
    "repeat": "cooldown",
    "cooldown": 16
  },
  {
    "id": "arc.raven.separate-couple",
    "title": "Parler de notre relation",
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
    "priority": -5,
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
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "bond",
        "value": "couple"
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "player",
        "text": "J'aimerais parler de notre relation.",
        "choices": [
          {
            "id": "end",
            "text": "Je souhaite mettre fin à notre relation amoureuse.",
            "next": "end"
          },
          {
            "id": "keep",
            "text": "Je préfère continuer cette relation.",
            "next": "keep"
          }
        ]
      },
      "end": {
        "speaker": "raven",
        "text": "Je préfère une réponse claire à une histoire qu'on prolonge par peur. Je vais avoir besoin d'un peu d'espace.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "raven",
            "action": "separate"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "arc.raven.bond",
            "category": "moment",
            "value": "separated",
            "tone": "mixed",
            "source": "experienced"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.raven.separated"
          }
        ]
      },
      "keep": {
        "speaker": "raven",
        "text": "Très bien. On ne met rien sous le tapis. On choisira un moment où on peut vraiment écouter.",
        "end": true,
        "effects": []
      }
    },
    "repeat": "cooldown",
    "cooldown": 4,
    "manual": true
  },
  {
    "id": "arc.raven.separate-deep",
    "title": "Parler de notre relation",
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
    "priority": -5,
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
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "bond",
        "value": "deep"
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "player",
        "text": "J'aimerais parler de notre relation.",
        "choices": [
          {
            "id": "end",
            "text": "Je souhaite mettre fin à notre relation amoureuse.",
            "next": "end"
          },
          {
            "id": "keep",
            "text": "Je préfère continuer cette relation.",
            "next": "keep"
          }
        ]
      },
      "end": {
        "speaker": "raven",
        "text": "J’entends ta décision. Je vais rentrer seule. Demain, je m’occupe du bar et de moi.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "raven",
            "action": "separate"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "arc.raven.bond",
            "category": "moment",
            "value": "separated",
            "tone": "mixed",
            "source": "experienced"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.raven.separated"
          }
        ]
      },
      "keep": {
        "speaker": "raven",
        "text": "D’accord. Si on reste ensemble, je veux qu’on se reparle de ce qui vient de se passer. Je suis encore prête à écouter.",
        "end": true,
        "effects": []
      }
    },
    "repeat": "cooldown",
    "cooldown": 4,
    "manual": true
  },
  {
    "id": "arc.raven.result",
    "title": "Les Nuits du Raven — Une étape franchie",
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
    "priority": 11,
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
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "closenessAtLeast",
        "value": "familiar"
      },
      {
        "type": "arc",
        "actor": "raven",
        "atLeast": 3
      },
      {
        "type": "completed",
        "scene": "arc.raven.project"
      },
      {
        "type": "after",
        "scene": "arc.raven.update-2",
        "minSlots": 4
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "raven",
        "text": "Pendant le premier concert, j’ai raté un couplet en apportant une carafe. Quand je me suis retournée, trois personnes du fond s’étaient rapprochées de la scène.",
        "choices": [
          {
            "id": "congrats",
            "text": "C’est souvent comme ça que je sais que j’accroche.",
            "next": "congrats"
          },
          {
            "id": "listen",
            "text": "Est-ce que vous avez pu écouter un morceau entier ?",
            "next": "listen"
          }
        ]
      },
      "congrats": {
        "speaker": "raven",
        "text": "Je les ai vus chercher où poser leurs verres avant de bouger. Ça m’a fait sourire plus longtemps que je veux l’admettre.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.raven.stage-3"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "arc.raven.result",
            "category": "moment",
            "value": "congratulated",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "listen": {
        "speaker": "raven",
        "text": "Le dernier. J’ai demandé à quelqu’un de prendre le comptoir. La chanteuse a commencé sans regarder le sol.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.raven.stage-3"
          }
        ]
      },
      "opening": {
        "speaker": "raven",
        "text": "J’ai passé la soirée à guetter les gens qui n’étaient venus pour personne en particulier. Deux d’entre eux ont demandé le nom du groupe.",
        "next": "hello"
      }
    }
  },
  {
    "id": "arc.noah.project",
    "title": "Les Saveurs du Littoral",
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
    "priority": 6,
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
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "closenessAtLeast",
        "value": "familiar"
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "arc",
        "actor": "noah",
        "atLeast": 0
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "noah",
        "text": "Je rassemble des recettes du café familial. Sur la plus vieille fiche, quelqu’un a barré « servir chaud » et écrit « attendre que tout le monde soit là ». C’est cette version que j’ai envie de garder.",
        "choices": [
          {
            "id": "support",
            "text": "Chez moi, j’aime attendre que tout le monde soit à table.",
            "next": "support"
          },
          {
            "id": "distance",
            "text": "Je garde surtout le souvenir de la cuisine.",
            "next": "distance"
          }
        ]
      },
      "support": {
        "speaker": "noah",
        "text": "Je vais laisser les deux phrases dans le livre. Elles disent très bien pourquoi le gâteau arrivait parfois tiède.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.noah.project"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.noah.stage-0"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "arc.noah.project",
            "category": "moment",
            "value": "encouraged",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "distance": {
        "speaker": "noah",
        "text": "Je pourrais écrire ce que j’entendais depuis la cuisine. Les chaises raclaient avant que qui que ce soit m’appelle.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.noah.project"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.noah.stage-0"
          }
        ]
      },
      "opening": {
        "speaker": "noah",
        "text": "Je croyais pouvoir recopier mes vieilles fiches un dimanche. J’ai passé l’après-midi à retrouver pour quelle personne j’avais griffonné les quantités.",
        "next": "hello"
      }
    }
  },
  {
    "id": "arc.noah.close",
    "title": "Se connaître autrement",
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
    "priority": 13,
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
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "stage",
        "value": "familiar"
      },
      {
        "type": "arc",
        "actor": "noah",
        "atLeast": 1
      },
      {
        "type": "after",
        "scene": "return.noah.contact",
        "minSlots": 4
      },
      {
        "type": "after",
        "scene": "date.seaside-break.friendly",
        "minSlots": 4
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "noah",
        "text": "J'aime bien que nous parlions aussi de ce qui compte pour moi. Ça change de mes journées derrière le comptoir.",
        "choices": [
          {
            "id": "yes",
            "text": "J'aimerais qu'on apprenne à mieux se connaître.",
            "next": "yes"
          },
          {
            "id": "wait",
            "text": "Je préfère prendre encore un peu de temps.",
            "next": "wait"
          }
        ]
      },
      "yes": {
        "speaker": "noah",
        "text": "Moi aussi, j'aimerais qu'on puisse se connaître autrement qu'entre deux commandes.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "noah",
            "action": "closeness",
            "value": "close"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "score",
            "dimension": "complicity",
            "delta": 5
          }
        ]
      },
      "wait": {
        "speaker": "noah",
        "text": "Bien sûr. Il n'y a pas d'urgence.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "noah",
        "text": "J’ai fermé le café un peu plus tôt pour venir. Je me suis aperçu que je vous attendais depuis le matin. C’était agréable d’avoir ça dans la journée.",
        "next": "hello"
      }
    },
    "repeat": "cooldown",
    "cooldown": 12
  },
  {
    "id": "arc.noah.confidence",
    "title": "Une confiance accordée",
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
    "priority": 8,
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
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "arc",
        "actor": "noah",
        "atLeast": 1
      },
      {
        "type": "after",
        "scene": "arc.noah.close",
        "minSlots": 4
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.noah.confidence"
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "noah",
        "text": "Quand je suis revenu à Lunéa, j'avais du mal à savoir ce que je voulais pour moi-même. Est-ce que vous avez envie d'en parler ?",
        "choices": [
          {
            "id": "listen",
            "text": "Je vous écoute, si vous êtes à l'aise pour en parler.",
            "next": "disclose"
          },
          {
            "id": "skip",
            "text": "Nous pouvons en parler une autre fois, si vous préférez.",
            "next": "skip"
          }
        ]
      },
      "disclose": {
        "speaker": "noah",
        "text": "Dans mon ancienne relation, j'ai peu à peu laissé mes projets de côté. Quand mon partenaire a choisi de partir, j'ai réalisé que je ne savais plus vraiment vers quoi avancer.",
        "next": "listen"
      },
      "listen": {
        "speaker": "noah",
        "text": "J'essaie de ne plus faire passer mes envies en dernier. Merci de m'avoir écouté.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.noah.confidence"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "player",
            "subject": "noah",
            "key": "arc.noah.confidence",
            "category": "confidence",
            "value": "shared-privately",
            "tone": "neutral",
            "source": "told"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "score",
            "dimension": "trust",
            "delta": 5
          }
        ]
      },
      "skip": {
        "speaker": "noah",
        "text": "D'accord. On peut tout à fait parler d'autre chose.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "noah",
        "text": "Quand je suis revenu, des gens me demandaient comment j’allais pendant que je servais. J’ai fini par répondre sincèrement à la seule personne qui avait attendu.",
        "next": "hello"
      }
    },
    "repeat": "cooldown",
    "cooldown": 16
  },
  {
    "id": "arc.noah.intent",
    "title": "Un refuge à deux",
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
    "priority": 10,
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
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "arc",
        "actor": "noah",
        "atLeast": 1
      },
      {
        "type": "after",
        "scene": "arc.noah.close",
        "minSlots": 8
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "intent",
        "value": "undecided",
        "side": "player"
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "bond",
        "value": "none"
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.noah.separated"
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "noah",
        "text": "J'aime les moments que nous passons ensemble. Et je crois que ce que je ressens va au-delà de l'amitié. Est-ce que vous ressentez quelque chose de semblable ?",
        "choices": [
          {
            "id": "romance",
            "text": "Je me surprends à attendre ces moments aussi. J’aimerais voir où ça nous mène.",
            "next": "romance",
            "agreementChoice": "romance"
          },
          {
            "id": "friend",
            "text": "J’aimerais continuer à venir prendre un café et te retrouver comme ami.",
            "next": "friend"
          },
          {
            "id": "wait",
            "text": "J’ai besoin de quelques jours avant de savoir ce que je ressens.",
            "next": "wait"
          }
        ]
      },
      "romance": {
        "speaker": "noah",
        "text": "Ça me touche. J'aimerais apprendre à construire ça avec vous, sans me perdre en chemin.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "noah",
            "action": "intent",
            "side": "player",
            "value": "romantic"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "intent",
            "side": "npc",
            "value": "romantic"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "arc.noah.intent",
            "category": "moment",
            "value": "mutual-romance",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "score",
            "dimension": "attraction",
            "delta": 5
          }
        ]
      },
      "friend": {
        "speaker": "noah",
        "text": "Merci de me le dire. Notre amitié compte pour moi, et je tiens à la préserver.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "noah",
            "action": "intent",
            "side": "player",
            "value": "friendly"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "intent",
            "side": "npc",
            "value": "friendly"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "arc.noah.intent",
            "category": "moment",
            "value": "friendship",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "noah",
        "text": "On peut laisser cette question se poser un peu. Ça ne retire rien aux moments que j’ai aimés.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "noah",
            "action": "intent",
            "side": "npc",
            "value": "romantic"
          }
        ]
      },
      "opening": {
        "speaker": "noah",
        "text": "J’ai apporté deux tasses en sortant du café. À mi-chemin, j’ai compris que j’essayais encore de trouver un prétexte pour vous voir.",
        "next": "hello"
      }
    },
    "repeat": "cooldown",
    "cooldown": 16
  },
  {
    "id": "arc.noah.commit",
    "title": "Un choix à deux",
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
    "priority": 15,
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
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "mutual",
        "value": true
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "bond",
        "value": "none"
      },
      {
        "type": "afterEvent",
        "actor": "noah",
        "event": "romance",
        "minSlots": 4
      },
      {
        "type": "afterEvent",
        "actor": "noah",
        "event": "romantic-date",
        "minSlots": 4,
        "since": "romance"
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "noah",
        "text": "J'aimerais être en couple avec vous. Mais je tiens à ce que nous parlions d'abord de nos attentes : l'exclusivité ou une relation ouverte à d'autres romances, avec sincérité.",
        "choices": [
          {
            "id": "yes",
            "text": "Oui, un couple non exclusif, avec sincérité.",
            "next": "yes",
            "agreementChoice": "commit-nonexclusive"
          },
          {
            "id": "exclusive",
            "text": "Oui, je souhaite un couple exclusif.",
            "next": "exclusive",
            "agreementChoice": "commit-exclusive"
          },
          {
            "id": "wait",
            "text": "Je préfère attendre avant de nous engager.",
            "next": "wait"
          }
        ]
      },
      "yes": {
        "speaker": "noah",
        "text": "Je suis d'accord pour une relation non exclusive si nous continuons à parler honnêtement de nos autres engagements.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "noah",
            "action": "commit"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "agreement",
            "value": "nonexclusive"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "score",
            "dimension": "commitment",
            "delta": 10
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "arc.noah.bond",
            "category": "moment",
            "value": "couple",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "relationship-agreement",
            "category": "moment",
            "value": "nonexclusive",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "noah",
        "text": "Alors gardons-nous du temps pour y réfléchir chacun de notre côté.",
        "end": true,
        "effects": []
      },
      "exclusive": {
        "speaker": "noah",
        "text": "Oui. Nous choisissons l'exclusivité, sans renoncer à nos amitiés ni à nos projets.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "noah",
            "action": "commit"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "agreement",
            "value": "exclusive"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "score",
            "dimension": "commitment",
            "delta": 10
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "arc.noah.bond",
            "category": "moment",
            "value": "couple",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "relationship-agreement",
            "category": "moment",
            "value": "exclusive",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "opening": {
        "speaker": "noah",
        "text": "J’aime les soirs où je vous parle de quelque chose qui ne s’est pas passé au café. J’aimerais savoir quelle place on a envie de se faire.",
        "next": "hello"
      }
    },
    "interaction": "romantic",
    "repeat": "cooldown",
    "cooldown": 16
  },
  {
    "id": "arc.noah.deep",
    "title": "Imaginer la suite",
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
    "priority": 14,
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
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "bond",
        "value": "couple"
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "arc",
        "actor": "noah",
        "atLeast": 2
      },
      {
        "type": "afterEvent",
        "actor": "noah",
        "event": "commit",
        "minSlots": 12,
        "since": "separation"
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "noah",
        "text": "J'aimerais qu'on puisse partager nos projets sans que l'un de nous porte tout. Est-ce qu'on peut imaginer un avenir qui laisse de la place à chacun ?",
        "choices": [
          {
            "id": "yes",
            "text": "Oui, j'aimerais que nous construisions cet avenir ensemble.",
            "next": "yes"
          },
          {
            "id": "wait",
            "text": "Je veux encore prendre le temps d'y réfléchir.",
            "next": "wait"
          }
        ]
      },
      "yes": {
        "speaker": "noah",
        "text": "C'est ce que j'aimerais. Prendre soin l'un de l'autre, et aussi de nous-mêmes.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "noah",
            "action": "deepen"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "score",
            "dimension": "commitment",
            "delta": 10
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "arc.noah.bond",
            "category": "moment",
            "value": "deep",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "noah",
        "text": "D’accord. Je tiens à ce qu’on puisse se voir demain sans avoir à refaire cette conversation.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "noah",
        "text": "J’ai refusé une chose cette semaine pour pouvoir faire la mienne. En vous le racontant, je me suis dit que j’avais enfin envie de prendre ces habitudes au sérieux.",
        "next": "hello"
      }
    },
    "interaction": "couple",
    "repeat": "cooldown",
    "cooldown": 16
  },
  {
    "id": "arc.noah.separate-couple",
    "title": "Parler de notre relation",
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
    "priority": -5,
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
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "bond",
        "value": "couple"
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "player",
        "text": "J'aimerais parler de notre relation.",
        "choices": [
          {
            "id": "end",
            "text": "Je souhaite mettre fin à notre relation amoureuse.",
            "next": "end"
          },
          {
            "id": "keep",
            "text": "Je préfère continuer cette relation.",
            "next": "keep"
          }
        ]
      },
      "end": {
        "speaker": "noah",
        "text": "C'est difficile à entendre, mais je respecte votre décision. Il me faudra du temps pour retrouver mes repères.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "noah",
            "action": "separate"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "arc.noah.bond",
            "category": "moment",
            "value": "separated",
            "tone": "mixed",
            "source": "experienced"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.noah.separated"
          }
        ]
      },
      "keep": {
        "speaker": "noah",
        "text": "Je veux bien qu’on reste ici un moment. Ensuite, il faudra choisir quand on pourra reprendre cette discussion.",
        "end": true,
        "effects": []
      }
    },
    "repeat": "cooldown",
    "cooldown": 4,
    "manual": true
  },
  {
    "id": "arc.noah.separate-deep",
    "title": "Parler de notre relation",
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
    "priority": -5,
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
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "bond",
        "value": "deep"
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "player",
        "text": "J'aimerais parler de notre relation.",
        "choices": [
          {
            "id": "end",
            "text": "Je souhaite mettre fin à notre relation amoureuse.",
            "next": "end"
          },
          {
            "id": "keep",
            "text": "Je préfère continuer cette relation.",
            "next": "keep"
          }
        ]
      },
      "end": {
        "speaker": "noah",
        "text": "J’ai compris. J’irai jusqu’au bout du quai. Je crois que marcher un peu me fera du bien ce soir.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "noah",
            "action": "separate"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "arc.noah.bond",
            "category": "moment",
            "value": "separated",
            "tone": "mixed",
            "source": "experienced"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.noah.separated"
          }
        ]
      },
      "keep": {
        "speaker": "noah",
        "text": "J’ai encore envie qu’on cherche une façon de continuer. Je crois qu’on aura besoin de temps pour trouver laquelle.",
        "end": true,
        "effects": []
      }
    },
    "repeat": "cooldown",
    "cooldown": 4,
    "manual": true
  },
  {
    "id": "arc.noah.result",
    "title": "Les Saveurs du Littoral — Une étape franchie",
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
    "priority": 11,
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
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "closenessAtLeast",
        "value": "familiar"
      },
      {
        "type": "arc",
        "actor": "noah",
        "atLeast": 3
      },
      {
        "type": "completed",
        "scene": "arc.noah.project"
      },
      {
        "type": "after",
        "scene": "arc.noah.update-2",
        "minSlots": 4
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "noah",
        "text": "J’ai remis le manuscrit à une éditrice. Sur le chemin du retour, je me suis retrouvé à acheter les ingrédients du premier gâteau. Ça faisait des semaines que je ne l’avais pas fait pour le plaisir.",
        "choices": [
          {
            "id": "congrats",
            "text": "J’aimerais le goûter quand vous en referez.",
            "next": "congrats"
          },
          {
            "id": "listen",
            "text": "Vous arrivez à penser à autre chose en attendant ?",
            "next": "listen"
          }
        ]
      },
      "congrats": {
        "speaker": "noah",
        "text": "Passez un matin. Il faut le laisser refroidir un peu, mais je vous mettrai une part de côté.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.noah.stage-3"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "arc.noah.result",
            "category": "moment",
            "value": "congratulated",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "listen": {
        "speaker": "noah",
        "text": "Pour l’instant, oui. J’ai taché la nouvelle copie de beurre en cuisinant. Ça m’a fait du bien.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.noah.stage-3"
          }
        ]
      },
      "opening": {
        "speaker": "noah",
        "text": "Avant de le remettre à l’éditrice, j’ai remplacé une feuille couverte de farine. Puis j’ai glissé l’original dans la chemise. On ne se refait pas.",
        "next": "hello"
      }
    }
  },
  {
    "id": "arc.lily.project",
    "title": "Le Manuscrit",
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
    "priority": 6,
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
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "closenessAtLeast",
        "value": "familiar"
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "arc",
        "actor": "lily",
        "atLeast": 0
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "lily",
        "text": "J’écris l’histoire d’une femme qui attend une lettre qu’elle n’a jamais demandée. C’est pour ça que les trois premières pages se passent devant une boîte aux lettres, et je ne sais toujours pas si elle va l’ouvrir.",
        "choices": [
          {
            "id": "support",
            "text": "J’aime quand une histoire me laisse hésiter avec le personnage.",
            "next": "support"
          },
          {
            "id": "distance",
            "text": "J’aurais envie de savoir de qui vient la lettre.",
            "next": "distance"
          }
        ]
      },
      "support": {
        "speaker": "lily",
        "text": "Je vais lui laisser le temps de monter l’escalier. On verra ce qu’elle imagine avant de tourner l’enveloppe.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.lily.project"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.lily.stage-0"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "arc.lily.project",
            "category": "moment",
            "value": "encouraged",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "distance": {
        "speaker": "lily",
        "text": "Elle reconnaît l’écriture. Ça pourrait être le premier détail que je donne, sans dire encore de qui il s’agit.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.lily.project"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.lily.stage-0"
          }
        ]
      },
      "opening": {
        "speaker": "lily",
        "text": "Je garde cette histoire sous le comptoir. Il y a des jours où elle avance d’un paragraphe entre deux clients. Je me souviens exactement de la personne qui est arrivée après chaque phrase.",
        "next": "hello"
      }
    }
  },
  {
    "id": "arc.lily.close",
    "title": "Se connaître autrement",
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
    "priority": 13,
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
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "stage",
        "value": "familiar"
      },
      {
        "type": "arc",
        "actor": "lily",
        "atLeast": 1
      },
      {
        "type": "after",
        "scene": "return.lily.contact",
        "minSlots": 4
      },
      {
        "type": "after",
        "scene": "date.reading-walk.friendly",
        "minSlots": 4
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "lily",
        "text": "Je me rends compte que je n'essaie plus autant de préparer mes phrases avant de vous parler. C'est assez agréable.",
        "choices": [
          {
            "id": "yes",
            "text": "J'aimerais qu'on apprenne à mieux se connaître.",
            "next": "yes"
          },
          {
            "id": "wait",
            "text": "Je préfère prendre encore un peu de temps.",
            "next": "wait"
          }
        ]
      },
      "yes": {
        "speaker": "lily",
        "text": "Alors, on peut continuer à improviser. Même si mes phrases sont parfois très mauvaises.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "lily",
            "action": "closeness",
            "value": "close"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "score",
            "dimension": "complicity",
            "delta": 5
          }
        ]
      },
      "wait": {
        "speaker": "lily",
        "text": "D'accord. Il y a de belles histoires qui commencent lentement.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "lily",
        "text": "J’ai relu un passage juste avant de vous retrouver. Je cherchais quelque chose à vous montrer, puis j’ai compris que j’avais simplement envie de vous voir.",
        "next": "hello"
      }
    },
    "repeat": "cooldown",
    "cooldown": 12
  },
  {
    "id": "arc.lily.confidence",
    "title": "Une confiance accordée",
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
    "priority": 8,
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
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "arc",
        "actor": "lily",
        "atLeast": 1
      },
      {
        "type": "after",
        "scene": "arc.lily.close",
        "minSlots": 4
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.lily.confidence"
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "lily",
        "text": "J'ai parfois du mal à montrer ce que je crée ou à dire ce que j'attends des autres. Je peux vous expliquer un peu pourquoi, si vous voulez.",
        "choices": [
          {
            "id": "listen",
            "text": "Je vous écoute, si vous êtes à l'aise pour en parler.",
            "next": "disclose"
          },
          {
            "id": "skip",
            "text": "Nous pouvons en parler une autre fois, si vous préférez.",
            "next": "skip"
          }
        ]
      },
      "disclose": {
        "speaker": "lily",
        "text": "J'ai longtemps idéalisé les histoires que je pourrais vivre. J'avais peur de ne pas être à la hauteur et je disais rarement ce que j'attendais vraiment d'une relation.",
        "next": "listen"
      },
      "listen": {
        "speaker": "lily",
        "text": "J'essaie d'oser dire les choses plutôt que de les réécrire dans ma tête. Merci de m'avoir écoutée.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.lily.confidence"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "player",
            "subject": "lily",
            "key": "arc.lily.confidence",
            "category": "confidence",
            "value": "shared-privately",
            "tone": "neutral",
            "source": "told"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "score",
            "dimension": "trust",
            "delta": 5
          }
        ]
      },
      "skip": {
        "speaker": "lily",
        "text": "Bien sûr. On peut laisser cette page fermée pour aujourd'hui.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "lily",
        "text": "J’ai plusieurs façons de raconter certains souvenirs. Dans la version courte, les gens changent de sujet avant que j’arrive à ce qui m’a touchée.",
        "next": "hello"
      }
    },
    "repeat": "cooldown",
    "cooldown": 16
  },
  {
    "id": "arc.lily.intent",
    "title": "Entre les lignes",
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
    "priority": 10,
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
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "arc",
        "actor": "lily",
        "atLeast": 1
      },
      {
        "type": "after",
        "scene": "arc.lily.close",
        "minSlots": 8
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "intent",
        "value": "undecided",
        "side": "player"
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "bond",
        "value": "none"
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.lily.separated"
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "lily",
        "text": "J'avais préparé cette phrase trois fois. Finalement, je vais la dire simplement : j'aimerais que notre histoire devienne un peu plus qu'une amitié, si c'est aussi votre envie.",
        "choices": [
          {
            "id": "romance",
            "text": "J’ai commencé à imaginer la suite, moi aussi. J’aimerais qu’on la découvre ensemble.",
            "next": "romance",
            "agreementChoice": "romance"
          },
          {
            "id": "friend",
            "text": "Ce que je ressens pour toi, c’est de l’amitié, et ça compte beaucoup pour moi.",
            "next": "friend"
          },
          {
            "id": "wait",
            "text": "J’aimerais répondre avec mes propres mots. Je ne les ai pas encore trouvés.",
            "next": "wait"
          }
        ]
      },
      "romance": {
        "speaker": "lily",
        "text": "Alors… tant mieux si on n'a pas tout prévu. J'ai envie de découvrir la suite.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "lily",
            "action": "intent",
            "side": "player",
            "value": "romantic"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "intent",
            "side": "npc",
            "value": "romantic"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "arc.lily.intent",
            "category": "moment",
            "value": "mutual-romance",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "score",
            "dimension": "attraction",
            "delta": 5
          }
        ]
      },
      "friend": {
        "speaker": "lily",
        "text": "Merci de me le dire clairement. J'aime ce que nous partageons, même si ce n'est pas une romance.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "lily",
            "action": "intent",
            "side": "player",
            "value": "friendly"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "intent",
            "side": "npc",
            "value": "friendly"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "arc.lily.intent",
            "category": "moment",
            "value": "friendship",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "lily",
        "text": "Je suis contente d’avoir trouvé les mots. Tu peux te laisser le temps de trouver les tiens.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "lily",
            "action": "intent",
            "side": "npc",
            "value": "romantic"
          }
        ]
      },
      "opening": {
        "speaker": "lily",
        "text": "J’avais commencé à écrire ce que j’allais vous dire. Sur le papier, ça avait l’air beaucoup plus simple que devant vous.",
        "next": "hello"
      }
    },
    "repeat": "cooldown",
    "cooldown": 16
  },
  {
    "id": "arc.lily.commit",
    "title": "Un choix à deux",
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
    "priority": 15,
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
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "mutual",
        "value": true
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "bond",
        "value": "none"
      },
      {
        "type": "afterEvent",
        "actor": "lily",
        "event": "romance",
        "minSlots": 4
      },
      {
        "type": "afterEvent",
        "actor": "lily",
        "event": "romantic-date",
        "minSlots": 4,
        "since": "romance"
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "lily",
        "text": "J'aimerais que nous soyons en couple. Je préfère que nous définissions ensemble ce que cela signifie : l'exclusivité ou une relation non exclusive, avec des mots clairs.",
        "choices": [
          {
            "id": "yes",
            "text": "Oui, un couple non exclusif, avec sincérité.",
            "next": "yes",
            "agreementChoice": "commit-nonexclusive"
          },
          {
            "id": "exclusive",
            "text": "Oui, je souhaite un couple exclusif.",
            "next": "exclusive",
            "agreementChoice": "commit-exclusive"
          },
          {
            "id": "wait",
            "text": "Je préfère attendre avant de nous engager.",
            "next": "wait"
          }
        ]
      },
      "yes": {
        "speaker": "lily",
        "text": "D'accord. Je souhaite aussi une relation non exclusive, tant que nous parlons sincèrement de nos autres engagements.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "lily",
            "action": "commit"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "agreement",
            "value": "nonexclusive"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "score",
            "dimension": "commitment",
            "delta": 10
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "arc.lily.bond",
            "category": "moment",
            "value": "couple",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "relationship-agreement",
            "category": "moment",
            "value": "nonexclusive",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "lily",
        "text": "Je vais laisser la question comme elle est. On pourra y revenir avec un peu de recul.",
        "end": true,
        "effects": []
      },
      "exclusive": {
        "speaker": "lily",
        "text": "Oui. Nous choisissons de garder nos relations amoureuses exclusives. Je suis heureuse que nous en ayons parlé.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "lily",
            "action": "commit"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "agreement",
            "value": "exclusive"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "score",
            "dimension": "commitment",
            "delta": 10
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "arc.lily.bond",
            "category": "moment",
            "value": "couple",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "relationship-agreement",
            "category": "moment",
            "value": "exclusive",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "opening": {
        "speaker": "lily",
        "text": "J’ai tourné un mot et son contraire pendant tout le trajet. J’aimerais vous entendre avant de décider lequel me convient.",
        "next": "hello"
      }
    },
    "interaction": "romantic",
    "repeat": "cooldown",
    "cooldown": 16
  },
  {
    "id": "arc.lily.deep",
    "title": "Imaginer la suite",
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
    "priority": 14,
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
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "bond",
        "value": "couple"
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "arc",
        "actor": "lily",
        "atLeast": 2
      },
      {
        "type": "afterEvent",
        "actor": "lily",
        "event": "commit",
        "minSlots": 12,
        "since": "separation"
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "lily",
        "text": "Je ne veux pas imaginer toute notre histoire toute seule. J'aimerais qu'on puisse parler de la suite et de ce qu'on désire chacun. Vous aussi ?",
        "choices": [
          {
            "id": "yes",
            "text": "Oui, j'aimerais que nous construisions cet avenir ensemble.",
            "next": "yes"
          },
          {
            "id": "wait",
            "text": "Je veux encore prendre le temps d'y réfléchir.",
            "next": "wait"
          }
        ]
      },
      "yes": {
        "speaker": "lily",
        "text": "Alors, inventons la suite ensemble, sans exiger qu'elle ressemble à un roman.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "lily",
            "action": "deepen"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "score",
            "dimension": "commitment",
            "delta": 10
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "arc.lily.bond",
            "category": "moment",
            "value": "deep",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "lily",
        "text": "D’accord. J’avais besoin de dire ça à haute voix, et ça m’a déjà fait du bien.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "lily",
        "text": "D’habitude, je corrige les phrases où je dis « plus tard ». Celle que j’ai en tête me plaît, même si je ne sais pas à quoi on ressemblera d’ici là.",
        "next": "hello"
      }
    },
    "interaction": "couple",
    "repeat": "cooldown",
    "cooldown": 16
  },
  {
    "id": "arc.lily.separate-couple",
    "title": "Parler de notre relation",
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
    "priority": -5,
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
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "bond",
        "value": "couple"
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "player",
        "text": "J'aimerais parler de notre relation.",
        "choices": [
          {
            "id": "end",
            "text": "Je souhaite mettre fin à notre relation amoureuse.",
            "next": "end"
          },
          {
            "id": "keep",
            "text": "Je préfère continuer cette relation.",
            "next": "keep"
          }
        ]
      },
      "end": {
        "speaker": "lily",
        "text": "J'aurais aimé une autre fin. Mais je préfère que vous me disiez ce que vous ressentez vraiment. Je vais prendre un peu de recul.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "lily",
            "action": "separate"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "arc.lily.bond",
            "category": "moment",
            "value": "separated",
            "tone": "mixed",
            "source": "experienced"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.lily.separated"
          }
        ]
      },
      "keep": {
        "speaker": "lily",
        "text": "Je veux bien rester un peu. Mettons des mots précis sur ce qui nous a amenés ici avant une autre fois.",
        "end": true,
        "effects": []
      }
    },
    "repeat": "cooldown",
    "cooldown": 4,
    "manual": true
  },
  {
    "id": "arc.lily.separate-deep",
    "title": "Parler de notre relation",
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
    "priority": -5,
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
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "bond",
        "value": "deep"
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "player",
        "text": "J'aimerais parler de notre relation.",
        "choices": [
          {
            "id": "end",
            "text": "Je souhaite mettre fin à notre relation amoureuse.",
            "next": "end"
          },
          {
            "id": "keep",
            "text": "Je préfère continuer cette relation.",
            "next": "keep"
          }
        ]
      },
      "end": {
        "speaker": "lily",
        "text": "Je t’ai entendu. Je vais prendre une autre rue pour rentrer. Il me faut un peu de calme avant de pouvoir en reparler.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "lily",
            "action": "separate"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "arc.lily.bond",
            "category": "moment",
            "value": "separated",
            "tone": "mixed",
            "source": "experienced"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.lily.separated"
          }
        ]
      },
      "keep": {
        "speaker": "lily",
        "text": "J’aimerais rester avec toi. Il faudra qu’on trouve les mots pour ce qui risque de nous ramener à cette conversation.",
        "end": true,
        "effects": []
      }
    },
    "repeat": "cooldown",
    "cooldown": 4,
    "manual": true
  },
  {
    "id": "arc.lily.result",
    "title": "Le Manuscrit — Une étape franchie",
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
    "priority": 11,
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
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "closenessAtLeast",
        "value": "familiar"
      },
      {
        "type": "arc",
        "actor": "lily",
        "atLeast": 3
      },
      {
        "type": "completed",
        "scene": "arc.lily.project"
      },
      {
        "type": "after",
        "scene": "arc.lily.update-2",
        "minSlots": 4
      }
    ],
    "start": "opening",
    "nodes": {
      "hello": {
        "speaker": "lily",
        "text": "J’ai fait lire le texte à quelques personnes. Une lectrice m’a dit qu’elle avait appelé sa sœur en rentrant. Je n’avais pas pensé qu’on puisse faire ça après avoir lu mon histoire.",
        "choices": [
          {
            "id": "congrats",
            "text": "Certains livres me donnent aussi envie d’écrire à quelqu’un.",
            "next": "congrats"
          },
          {
            "id": "listen",
            "text": "Vous lui avez demandé ce qu’elle avait retenu ?",
            "next": "listen"
          }
        ]
      },
      "congrats": {
        "speaker": "lily",
        "text": "Je lui ai demandé si la conversation s’était bien passée. On en a parlé une minute entre deux passages en caisse.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.lily.stage-3"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "arc.lily.result",
            "category": "moment",
            "value": "congratulated",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "listen": {
        "speaker": "lily",
        "text": "La sœur, justement. Je pensais qu’on me parlerait surtout de la lettre. Ça me donne envie de relire ce chapitre.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.lily.stage-3"
          }
        ]
      },
      "opening": {
        "speaker": "lily",
        "text": "Pendant la lecture, quelqu’un a ri exactement à l’endroit où je croyais avoir écrit mon passage le plus sérieux. J’ai failli rire avec elle.",
        "next": "hello"
      }
    }
  },
  {
    "id": "arc.esteban.update-1",
    "title": "Les Visages de Lunéa — En cours",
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
    "priority": 9,
    "requires": [
      {
        "type": "completed",
        "scene": "arc.esteban.project"
      },
      {
        "type": "arc",
        "actor": "esteban",
        "atLeast": 1
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.esteban.stage-2"
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.esteban.stage-3"
      },
      {
        "type": "after",
        "scene": "arc.esteban.project",
        "minSlots": 4
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "Une des personnes que j’ai photographiées n’aime pas son portrait. Elle dit qu’on dirait qu’elle attend qu’on lui donne la parole. Je lui ai proposé de refaire la séance.",
        "choices": [
          {
            "id": "support",
            "text": "À sa place, j’aimerais choisir avec vous.",
            "next": "support"
          },
          {
            "id": "listen",
            "text": "Je lui demanderais ce qu’elle voudrait montrer.",
            "next": "listen"
          }
        ]
      },
      "support": {
        "speaker": "esteban",
        "text": "Je vais lui donner les épreuves. Elle pourra garder celles qui lui ressemblent, même si elles finissent dans un tiroir.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.esteban.stage-1"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "arc.esteban.stage-1",
            "category": "attention",
            "value": "encouraged",
            "tone": "positive",
            "source": "told"
          }
        ]
      },
      "listen": {
        "speaker": "esteban",
        "text": "Elle m’a déjà parlé de son balcon. Je lui demanderai si on peut commencer là la prochaine fois.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.esteban.stage-1"
          }
        ]
      }
    }
  },
  {
    "id": "arc.esteban.update-2",
    "title": "Les Visages de Lunéa — En cours",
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
    "priority": 9,
    "requires": [
      {
        "type": "completed",
        "scene": "arc.esteban.project"
      },
      {
        "type": "arc",
        "actor": "esteban",
        "atLeast": 2
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.esteban.stage-3"
      },
      {
        "type": "after",
        "scene": "arc.esteban.update-1",
        "minSlots": 4
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "Il me reste deux tirages pour un seul emplacement. Sur l’un, la baie est superbe. Sur l’autre, on voit surtout deux voisins qui discutent dans le cadre d’une porte.",
        "choices": [
          {
            "id": "support",
            "text": "J’irais voir de plus près les deux voisins.",
            "next": "support"
          },
          {
            "id": "listen",
            "text": "Je commencerais par la baie, pour situer le quartier.",
            "next": "listen"
          }
        ]
      },
      "support": {
        "speaker": "esteban",
        "text": "Je vais essayer de l’accrocher à hauteur des yeux. Leurs visages sont petits. Il faudra s’approcher.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.esteban.stage-2"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "arc.esteban.stage-2",
            "category": "attention",
            "value": "encouraged",
            "tone": "positive",
            "source": "told"
          }
        ]
      },
      "listen": {
        "speaker": "esteban",
        "text": "Alors je pourrais déplacer la baie près de l’entrée. Elle donne envie de chercher ce qui se passe dans les rues derrière.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.esteban.stage-2"
          }
        ]
      }
    }
  },
  {
    "id": "arc.raven.update-1",
    "title": "Les Nuits du Raven — En cours",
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
    "priority": 9,
    "requires": [
      {
        "type": "completed",
        "scene": "arc.raven.project"
      },
      {
        "type": "arc",
        "actor": "raven",
        "atLeast": 1
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.raven.stage-2"
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.raven.stage-3"
      },
      {
        "type": "after",
        "scene": "arc.raven.project",
        "minSlots": 4
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "raven",
        "text": "Le premier groupe veut jouer tard parce qu’il a peur de faire la salle vide. L’autre veut rentrer avant le dernier bus. J’essaie d’écrire un ordre que tout le monde puisse tenir.",
        "choices": [
          {
            "id": "support",
            "text": "Je viens volontiers dès le début d’un concert.",
            "next": "support"
          },
          {
            "id": "listen",
            "text": "À leur place, le dernier bus compterait beaucoup.",
            "next": "listen"
          }
        ]
      },
      "support": {
        "speaker": "raven",
        "text": "Ça m’aide de l’entendre. Je vais mettre l’heure du premier morceau sur l’affiche, en gros.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.raven.stage-1"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "arc.raven.stage-1",
            "category": "attention",
            "value": "encouraged",
            "tone": "positive",
            "source": "told"
          }
        ]
      },
      "listen": {
        "speaker": "raven",
        "text": "Je vais vérifier les horaires avec eux avant d’imprimer une seule affiche.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.raven.stage-1"
          }
        ]
      }
    }
  },
  {
    "id": "arc.raven.update-2",
    "title": "Les Nuits du Raven — En cours",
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
    "priority": 9,
    "requires": [
      {
        "type": "completed",
        "scene": "arc.raven.project"
      },
      {
        "type": "arc",
        "actor": "raven",
        "atLeast": 2
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.raven.stage-3"
      },
      {
        "type": "after",
        "scene": "arc.raven.update-1",
        "minSlots": 4
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "raven",
        "text": "À la répétition, la chanteuse a demandé qu’on éloigne la première table. Elle entendait chaque verre posé. On l’a déplacée de vingt centimètres. Elle a repris tout le morceau.",
        "choices": [
          {
            "id": "support",
            "text": "Les petits bruits me déconcentrent aussi.",
            "next": "support"
          },
          {
            "id": "listen",
            "text": "J’aime bien quand la salle reste proche.",
            "next": "listen"
          }
        ]
      },
      "support": {
        "speaker": "raven",
        "text": "Je ferai les balances porte fermée. Elle pourra m’expliquer ce qu’elle entend, sans devoir hausser la voix.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.raven.stage-2"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "arc.raven.stage-2",
            "category": "attention",
            "value": "encouraged",
            "tone": "positive",
            "source": "told"
          }
        ]
      },
      "listen": {
        "speaker": "raven",
        "text": "Je préfère aussi voir les visages. On a éloigné la table juste assez pour qu’elle puisse entendre son retour.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.raven.stage-2"
          }
        ]
      }
    }
  },
  {
    "id": "arc.noah.update-1",
    "title": "Les Saveurs du Littoral — En cours",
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
    "priority": 9,
    "requires": [
      {
        "type": "completed",
        "scene": "arc.noah.project"
      },
      {
        "type": "arc",
        "actor": "noah",
        "atLeast": 1
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.noah.stage-2"
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.noah.stage-3"
      },
      {
        "type": "after",
        "scene": "arc.noah.project",
        "minSlots": 4
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "noah",
        "text": "J’ai écrit trois pages sur la soupe de mon père. En les relisant, je me suis aperçu que je n’avais pas noté quand on met les oignons. Ça ferait un drôle de livre de cuisine.",
        "choices": [
          {
            "id": "support",
            "text": "Je lirais quand même l’histoire avant de cuisiner.",
            "next": "support"
          },
          {
            "id": "listen",
            "text": "J’aime savoir d’un coup d’œil où reprendre la recette.",
            "next": "listen"
          }
        ]
      },
      "support": {
        "speaker": "noah",
        "text": "Alors je vais les garder sur la page de gauche. À droite, on pourra mettre les doigts pleins de farine sans rien rater.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.noah.stage-1"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "arc.noah.stage-1",
            "category": "attention",
            "value": "encouraged",
            "tone": "positive",
            "source": "told"
          }
        ]
      },
      "listen": {
        "speaker": "noah",
        "text": "C’est vrai. On retourne moins facilement les pages avec une cuillère à la main. Je vais essayer deux pages côte à côte.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.noah.stage-1"
          }
        ]
      }
    }
  },
  {
    "id": "arc.noah.update-2",
    "title": "Les Saveurs du Littoral — En cours",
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
    "priority": 9,
    "requires": [
      {
        "type": "completed",
        "scene": "arc.noah.project"
      },
      {
        "type": "arc",
        "actor": "noah",
        "atLeast": 2
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.noah.stage-3"
      },
      {
        "type": "after",
        "scene": "arc.noah.update-1",
        "minSlots": 4
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "noah",
        "text": "Une amie a testé le gâteau de mon carnet. Elle n’a pas le même moule que moi. Le sien est sorti tout pâle et elle l’a terminé au four pendant le dîner.",
        "choices": [
          {
            "id": "support",
            "text": "Je cuisine souvent avec ce que j’ai sous la main.",
            "next": "support"
          },
          {
            "id": "listen",
            "text": "J’aurais aimé qu’on me dise à quoi il doit ressembler.",
            "next": "listen"
          }
        ]
      },
      "support": {
        "speaker": "noah",
        "text": "Je vais essayer dans mon vieux plat à gratin. Si ça marche, j’ajoute les deux temps de cuisson.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.noah.stage-2"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "arc.noah.stage-2",
            "category": "attention",
            "value": "encouraged",
            "tone": "positive",
            "source": "told"
          }
        ]
      },
      "listen": {
        "speaker": "noah",
        "text": "Je vais décrire le bord du gâteau. C’est lui qui dore en premier, avant que le milieu ait l’air cuit.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.noah.stage-2"
          }
        ]
      }
    }
  },
  {
    "id": "arc.lily.update-1",
    "title": "Le Manuscrit — En cours",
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
    "priority": 9,
    "requires": [
      {
        "type": "completed",
        "scene": "arc.lily.project"
      },
      {
        "type": "arc",
        "actor": "lily",
        "atLeast": 1
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.lily.stage-2"
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.lily.stage-3"
      },
      {
        "type": "after",
        "scene": "arc.lily.project",
        "minSlots": 4
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "lily",
        "text": "J’ai enfin écrit ce qu’il y avait dans la lettre. Maintenant, j’ai un chapitre entier où mon personnage fait semblant de lire le journal devant sa sœur.",
        "choices": [
          {
            "id": "support",
            "text": "Je reconnais la façon de faire comme si de rien n’était.",
            "next": "support"
          },
          {
            "id": "listen",
            "text": "J’aurais plus envie d’entendre la sœur parler.",
            "next": "listen"
          }
        ]
      },
      "support": {
        "speaker": "lily",
        "text": "Alors je vais laisser un peu plus de place aux gestes. Elle est en train de tourner les pages à l’envers.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.lily.stage-1"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "arc.lily.stage-1",
            "category": "attention",
            "value": "encouraged",
            "tone": "positive",
            "source": "told"
          }
        ]
      },
      "listen": {
        "speaker": "lily",
        "text": "Elle demande juste si elle peut ouvrir la fenêtre. Je crois que je vais garder ça au lieu de lui faire expliquer ce qu’elle a compris.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.lily.stage-1"
          }
        ]
      }
    }
  },
  {
    "id": "arc.lily.update-2",
    "title": "Le Manuscrit — En cours",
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
    "priority": 9,
    "requires": [
      {
        "type": "completed",
        "scene": "arc.lily.project"
      },
      {
        "type": "arc",
        "actor": "lily",
        "atLeast": 2
      },
      {
        "type": "notKnows",
        "actor": "player",
        "fact": "arc.lily.stage-3"
      },
      {
        "type": "after",
        "scene": "arc.lily.update-1",
        "minSlots": 4
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "lily",
        "text": "J’ai lu la fin à voix haute hier. J’avais ajouté deux pages pour dire ce que chacune avait compris. Je me suis entendue les lire et je les ai enlevées.",
        "choices": [
          {
            "id": "support",
            "text": "J’aime garder un peu de place pour ma propre lecture.",
            "next": "support"
          },
          {
            "id": "listen",
            "text": "Je tiens à savoir où en sont les personnages à la fin.",
            "next": "listen"
          }
        ]
      },
      "support": {
        "speaker": "lily",
        "text": "Je leur laisse le dernier geste. La phrase qui l’expliquait me faisait moins d’effet chaque fois que je la lisais.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.lily.stage-2"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "arc.lily.stage-2",
            "category": "attention",
            "value": "encouraged",
            "tone": "positive",
            "source": "told"
          }
        ]
      },
      "listen": {
        "speaker": "lily",
        "text": "Je vais relire les dernières lignes avec ça en tête. Leur façon de se quitter doit suffire pour qu’on les situe.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.lily.stage-2"
          }
        ]
      }
    }
  },
  {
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
    "manual": true,
    "repeat": "cooldown",
    "cooldown": 28,
    "id": "arc.esteban.reconnect",
    "title": "Reprendre contact après la séparation",
    "priority": 33,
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
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "bond",
        "value": "none"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "knows",
        "actor": "player",
        "fact": "arc.esteban.separated"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "intent",
        "value": "undecided",
        "side": "player"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "intent",
        "value": "undecided",
        "side": "npc"
      },
      {
        "type": "afterEvent",
        "actor": "esteban",
        "event": "separation",
        "minSlots": 28
      }
    ],
    "start": "opening",
    "nodes": {
      "intro": {
        "speaker": "esteban",
        "text": "Nous avons partagé de belles choses. Et j'ai besoin que ce qui s'est passé ne devienne pas une obligation de recommencer. Une amitié, à notre rythme, te conviendrait-elle ?",
        "choices": [
          {
            "id": "friend",
            "text": "Je voudrais retrouver le plaisir de parler avec toi, sans prévoir la suite.",
            "next": "friend"
          },
          {
            "id": "wait",
            "text": "Je préfère garder un peu de distance. Je te ferai signe si ça change.",
            "next": "wait"
          }
        ]
      },
      "friend": {
        "speaker": "esteban",
        "text": "D'accord. Repartons de ce que nous pouvons partager aujourd'hui, sans chercher à retrouver le passé.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "esteban",
            "action": "intent",
            "side": "player",
            "value": "friendly"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "intent",
            "side": "npc",
            "value": "friendly"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "relationship-renewal",
            "category": "moment",
            "value": "friendship-rebuilt",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "esteban",
        "text": "D’accord. Si nos chemins se recroisent, on pourra commencer par un signe de la main.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "esteban",
        "text": "J’ai recommencé à prendre le chemin le long de la baie. La première fois que je vous y ai aperçu, je n’ai pas su si je pouvais faire signe.",
        "next": "intro"
      }
    }
  },
  {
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
    "manual": true,
    "repeat": "cooldown",
    "cooldown": 28,
    "id": "arc.esteban.reconsider-friendship",
    "title": "Parler de nos sentiments",
    "priority": 32,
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
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "bond",
        "value": "none"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "intent",
        "value": "friendly",
        "side": "player"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "intent",
        "value": "friendly",
        "side": "npc"
      },
      {
        "type": "afterEvent",
        "actor": "esteban",
        "event": "friendship",
        "minSlots": 28
      },
      {
        "type": "afterEvent",
        "actor": "esteban",
        "event": "friendly-date",
        "minSlots": 1,
        "since": "friendship"
      }
    ],
    "start": "opening",
    "nodes": {
      "intro": {
        "speaker": "esteban",
        "text": "Je tiens à notre amitié. Depuis quelque temps, je me demande si nous pourrions aussi explorer autre chose. Sans promesse de ce que cela deviendra.",
        "choices": [
          {
            "id": "romance",
            "text": "J’ai envie d’essayer. J’aimerais qu’on se dise quand on a besoin d’espace.",
            "next": "romance",
            "agreementChoice": "romance"
          },
          {
            "id": "friend",
            "text": "J’aime le temps qu’on passe ensemble, et je le vois comme une amitié.",
            "next": "friend"
          },
          {
            "id": "wait",
            "text": "J’ai besoin de temps pour savoir quelle place j’ai envie de te faire.",
            "next": "wait"
          }
        ]
      },
      "romance": {
        "speaker": "esteban",
        "text": "Oui, j'en ai envie aussi. Apprenons à nous retrouver, sans nous presser.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "esteban",
            "action": "intent",
            "side": "player",
            "value": "romantic"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "intent",
            "side": "npc",
            "value": "romantic"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "relationship-renewal",
            "category": "moment",
            "value": "new-approach",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "friend": {
        "speaker": "esteban",
        "text": "Notre amitié me convient. Rien ne nous oblige à lui donner un autre nom.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "esteban",
            "action": "intent",
            "side": "player",
            "value": "friendly"
          },
          {
            "type": "relation",
            "actor": "esteban",
            "action": "intent",
            "side": "npc",
            "value": "friendly"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "relationship-renewal",
            "category": "moment",
            "value": "friendship-confirmed",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "esteban",
        "text": "Prends le temps. Je saurai apprécier la prochaine promenade, quelle que soit ta réponse.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "esteban",
        "text": "Cette fois, je sais ce que j’apprécie dans nos silences. Je voulais vous en parler avant de me cacher derrière un voyage.",
        "next": "intro"
      }
    }
  },
  {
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
    "manual": true,
    "repeat": "cooldown",
    "cooldown": 28,
    "id": "arc.raven.reconnect",
    "title": "Reprendre contact après la séparation",
    "priority": 33,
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
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "bond",
        "value": "none"
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "knows",
        "actor": "player",
        "fact": "arc.raven.separated"
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "intent",
        "value": "undecided",
        "side": "player"
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "intent",
        "value": "undecided",
        "side": "npc"
      },
      {
        "type": "afterEvent",
        "actor": "raven",
        "event": "separation",
        "minSlots": 28
      }
    ],
    "start": "opening",
    "nodes": {
      "intro": {
        "speaker": "raven",
        "text": "Ça a été compliqué, mais je ne veux pas que notre histoire nous interdise de nous parler. Si on se retrouve comme amis, je veux que ce soit un vrai choix.",
        "choices": [
          {
            "id": "friend",
            "text": "On peut repartir sur une sortie entre amis, tranquille.",
            "next": "friend"
          },
          {
            "id": "wait",
            "text": "J’ai encore besoin d’espace. Je préfère être clair avec toi.",
            "next": "wait"
          }
        ]
      },
      "friend": {
        "speaker": "raven",
        "text": "Alors on repart sur une amitié, sans dette ni promesse cachée.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "raven",
            "action": "intent",
            "side": "player",
            "value": "friendly"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "intent",
            "side": "npc",
            "value": "friendly"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "relationship-renewal",
            "category": "moment",
            "value": "friendship-rebuilt",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "raven",
        "text": "Entendu. Je ne vais pas t’envoyer des messages sous prétexte de te faire écouter un disque.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "raven",
        "text": "J’ai failli vous envoyer un morceau trois fois. À la quatrième, j’ai compris que je cherchais simplement une excuse pour parler.",
        "next": "intro"
      }
    }
  },
  {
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
    "manual": true,
    "repeat": "cooldown",
    "cooldown": 28,
    "id": "arc.raven.reconsider-friendship",
    "title": "Parler de nos sentiments",
    "priority": 32,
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
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "bond",
        "value": "none"
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "intent",
        "value": "friendly",
        "side": "player"
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "intent",
        "value": "friendly",
        "side": "npc"
      },
      {
        "type": "afterEvent",
        "actor": "raven",
        "event": "friendship",
        "minSlots": 28
      },
      {
        "type": "afterEvent",
        "actor": "raven",
        "event": "friendly-date",
        "minSlots": 1,
        "since": "friendship"
      }
    ],
    "start": "opening",
    "nodes": {
      "intro": {
        "speaker": "raven",
        "text": "Notre amitié compte pour moi. Je me surprends à avoir envie d'autre chose. Je veux savoir si c'est aussi ton envie, pas seulement la mienne.",
        "choices": [
          {
            "id": "romance",
            "text": "Tu me plais aussi. On se le dit si l’un de nous a un doute ?",
            "next": "romance",
            "agreementChoice": "romance"
          },
          {
            "id": "friend",
            "text": "Je tiens à toi. Pour moi, c’est de l’amitié.",
            "next": "friend"
          },
          {
            "id": "wait",
            "text": "Je ne sais pas encore. J’aimerais pouvoir te le dire quand j’en serai sûr.",
            "next": "wait"
          }
        ]
      },
      "romance": {
        "speaker": "raven",
        "text": "D'accord. On explore ça ensemble, et chacun garde le droit de changer d'avis.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "raven",
            "action": "intent",
            "side": "player",
            "value": "romantic"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "intent",
            "side": "npc",
            "value": "romantic"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "relationship-renewal",
            "category": "moment",
            "value": "new-approach",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "friend": {
        "speaker": "raven",
        "text": "Très bien. On ne va pas abîmer une amitié qui fonctionne.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "raven",
            "action": "intent",
            "side": "player",
            "value": "friendly"
          },
          {
            "type": "relation",
            "actor": "raven",
            "action": "intent",
            "side": "npc",
            "value": "friendly"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "relationship-renewal",
            "category": "moment",
            "value": "friendship-confirmed",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "raven",
        "text": "Marché conclu. Aucune échéance cachée. Je saurai attendre que tu aies quelque chose à me dire.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "raven",
        "text": "J’aime être votre amie. C’est précisément pour ça que ça m’agace de vous voir repartir avant de vous avoir dit ce que je pense.",
        "next": "intro"
      }
    }
  },
  {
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
    "manual": true,
    "repeat": "cooldown",
    "cooldown": 28,
    "id": "arc.noah.reconnect",
    "title": "Reprendre contact après la séparation",
    "priority": 33,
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
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "bond",
        "value": "none"
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "knows",
        "actor": "player",
        "fact": "arc.noah.separated"
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "intent",
        "value": "undecided",
        "side": "player"
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "intent",
        "value": "undecided",
        "side": "npc"
      },
      {
        "type": "afterEvent",
        "actor": "noah",
        "event": "separation",
        "minSlots": 28
      }
    ],
    "start": "opening",
    "nodes": {
      "intro": {
        "speaker": "noah",
        "text": "Il m'a fallu du temps pour retrouver mes repères. J'aimerais que nous puissions nous parler de nouveau, sans essayer de faire comme si rien ne s'était passé.",
        "choices": [
          {
            "id": "friend",
            "text": "J’aimerais qu’on puisse s’asseoir ensemble et reprendre contact doucement.",
            "next": "friend"
          },
          {
            "id": "wait",
            "text": "Je crois que je rentrerais avec trop de questions. J’ai encore besoin de temps.",
            "next": "wait"
          }
        ]
      },
      "friend": {
        "speaker": "noah",
        "text": "Une amitié me ferait plaisir. Nous pouvons prendre le temps de reconstruire ce lien.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "noah",
            "action": "intent",
            "side": "player",
            "value": "friendly"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "intent",
            "side": "npc",
            "value": "friendly"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "relationship-renewal",
            "category": "moment",
            "value": "friendship-rebuilt",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "noah",
        "text": "Je comprends. Tu pourras venir prendre un café quand ça te conviendra, on pourra garder les choses simples.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "noah",
        "text": "J’ai changé le trajet de mes promenades un moment. C’était plus facile de compter les rues que d’admettre que j’ignorais ce qu’on pouvait encore se dire.",
        "next": "intro"
      }
    }
  },
  {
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
    "manual": true,
    "repeat": "cooldown",
    "cooldown": 28,
    "id": "arc.noah.reconsider-friendship",
    "title": "Parler de nos sentiments",
    "priority": 32,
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
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "bond",
        "value": "none"
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "intent",
        "value": "friendly",
        "side": "player"
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "intent",
        "value": "friendly",
        "side": "npc"
      },
      {
        "type": "afterEvent",
        "actor": "noah",
        "event": "friendship",
        "minSlots": 28
      },
      {
        "type": "afterEvent",
        "actor": "noah",
        "event": "friendly-date",
        "minSlots": 1,
        "since": "friendship"
      }
    ],
    "start": "opening",
    "nodes": {
      "intro": {
        "speaker": "noah",
        "text": "J'apprécie ce que nous avons construit comme amis. Je me demande si nos sentiments ont changé. Je ne voudrais pas que l'un de nous se sente obligé de suivre l'autre.",
        "choices": [
          {
            "id": "romance",
            "text": "Je me surprends à attendre ces moments aussi. J’aimerais voir où ça nous mène.",
            "next": "romance",
            "agreementChoice": "romance"
          },
          {
            "id": "friend",
            "text": "J’aimerais continuer à venir prendre un café et te retrouver comme ami.",
            "next": "friend"
          },
          {
            "id": "wait",
            "text": "J’ai besoin de quelques jours avant de savoir ce que je ressens.",
            "next": "wait"
          }
        ]
      },
      "romance": {
        "speaker": "noah",
        "text": "J'en ai envie aussi. Prenons le temps de vivre de nouveaux moments, avant de parler de couple.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "noah",
            "action": "intent",
            "side": "player",
            "value": "romantic"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "intent",
            "side": "npc",
            "value": "romantic"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "relationship-renewal",
            "category": "moment",
            "value": "new-approach",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "friend": {
        "speaker": "noah",
        "text": "Je suis heureux que nous puissions nous parler aussi franchement. Restons amis.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "noah",
            "action": "intent",
            "side": "player",
            "value": "friendly"
          },
          {
            "type": "relation",
            "actor": "noah",
            "action": "intent",
            "side": "npc",
            "value": "friendly"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "relationship-renewal",
            "category": "moment",
            "value": "friendship-confirmed",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "noah",
        "text": "Je préfère que tu me le dises quand tu auras eu le temps d’y penser. On se voit pour la promenade comme prévu.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "noah",
        "text": "J’ai passé une bonne journée après notre sortie. Je m’en suis aperçu au café, le lendemain, quand j’ai mis le même disque pour la troisième fois.",
        "next": "intro"
      }
    }
  },
  {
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
    "manual": true,
    "repeat": "cooldown",
    "cooldown": 28,
    "id": "arc.lily.reconnect",
    "title": "Reprendre contact après la séparation",
    "priority": 33,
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
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "bond",
        "value": "none"
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "knows",
        "actor": "player",
        "fact": "arc.lily.separated"
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "intent",
        "value": "undecided",
        "side": "player"
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "intent",
        "value": "undecided",
        "side": "npc"
      },
      {
        "type": "afterEvent",
        "actor": "lily",
        "event": "separation",
        "minSlots": 28
      }
    ],
    "start": "opening",
    "nodes": {
      "intro": {
        "speaker": "lily",
        "text": "J'ai repensé à notre histoire. Je ne voudrais pas la réécrire en oubliant les passages difficiles. Peut-être pouvons-nous simplement reprendre une conversation, comme amis.",
        "choices": [
          {
            "id": "friend",
            "text": "Je serais d’accord pour une promenade, si on y va comme deux amis.",
            "next": "friend"
          },
          {
            "id": "wait",
            "text": "Je ne trouverais pas les bons mots aujourd’hui. Laissons passer un peu de temps.",
            "next": "wait"
          }
        ]
      },
      "friend": {
        "speaker": "lily",
        "text": "Oui. Une amitié, sans attendre qu'elle devienne nécessairement autre chose.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "lily",
            "action": "intent",
            "side": "player",
            "value": "friendly"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "intent",
            "side": "npc",
            "value": "friendly"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "relationship-renewal",
            "category": "moment",
            "value": "friendship-rebuilt",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "lily",
        "text": "Je peux laisser le livre de côté. Tu sauras où le trouver si tu as envie qu’on reparle.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "lily",
        "text": "J’ai gardé le livre que je vous avais promis. Plusieurs fois, j’ai remis le marque-page à sa place. Je crois qu’on peut encore choisir de se le rendre.",
        "next": "intro"
      }
    }
  },
  {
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
    "manual": true,
    "repeat": "cooldown",
    "cooldown": 28,
    "id": "arc.lily.reconsider-friendship",
    "title": "Parler de nos sentiments",
    "priority": 32,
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
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "closenessAtLeast",
        "value": "close"
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "bond",
        "value": "none"
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "clearBoundary",
        "value": true
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "clearConflict",
        "value": true
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "intent",
        "value": "friendly",
        "side": "player"
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "intent",
        "value": "friendly",
        "side": "npc"
      },
      {
        "type": "afterEvent",
        "actor": "lily",
        "event": "friendship",
        "minSlots": 28
      },
      {
        "type": "afterEvent",
        "actor": "lily",
        "event": "friendly-date",
        "minSlots": 1,
        "since": "friendship"
      }
    ],
    "start": "opening",
    "nodes": {
      "intro": {
        "speaker": "lily",
        "text": "Depuis quelque temps, j'ai l'impression que mes sentiments ont changé. J'aimerais t'en parler, plutôt que d'imaginer une réponse à ta place.",
        "choices": [
          {
            "id": "romance",
            "text": "J’ai commencé à imaginer la suite, moi aussi. J’aimerais qu’on la découvre ensemble.",
            "next": "romance",
            "agreementChoice": "romance"
          },
          {
            "id": "friend",
            "text": "Ce que je ressens pour toi, c’est de l’amitié, et ça compte beaucoup pour moi.",
            "next": "friend"
          },
          {
            "id": "wait",
            "text": "J’aimerais répondre avec mes propres mots. Je ne les ai pas encore trouvés.",
            "next": "wait"
          }
        ]
      },
      "romance": {
        "speaker": "lily",
        "text": "Je ressens la même envie. Écrivons la suite doucement, sans décider de la fin à l'avance.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "lily",
            "action": "intent",
            "side": "player",
            "value": "romantic"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "intent",
            "side": "npc",
            "value": "romantic"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "relationship-renewal",
            "category": "moment",
            "value": "new-approach",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "friend": {
        "speaker": "lily",
        "text": "D'accord. J'aime notre amitié et je ne veux pas qu'elle devienne une attente.",
        "end": true,
        "effects": [
          {
            "type": "relation",
            "actor": "lily",
            "action": "intent",
            "side": "player",
            "value": "friendly"
          },
          {
            "type": "relation",
            "actor": "lily",
            "action": "intent",
            "side": "npc",
            "value": "friendly"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "relationship-renewal",
            "category": "moment",
            "value": "friendship-confirmed",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "wait": {
        "speaker": "lily",
        "text": "On peut finir cette promenade avant de songer à la suite. C’est ce que je préfère faire, là, tout de suite.",
        "end": true,
        "effects": []
      },
      "opening": {
        "speaker": "lily",
        "text": "J’aime bien l’amitié qu’on a retrouvée. Ces derniers jours, chaque fois que je me suis dit que ça me suffisait, j’ai eu envie de vous écrire.",
        "next": "intro"
      }
    }
  }
];

// These scenes give each relationship quieter moments between formal milestones.
const relationshipScenes = {
 esteban:[
  ["Le portrait de dos",
   "On m’a demandé un portrait pour une expo. J’ai accepté avant de comprendre qu’on voulait le mien.",
   "Je leur ai envoyé un autoportrait de dos. La personne m’a téléphoné pour savoir si je m’étais trompé de fichier. Vous auriez fait quoi ?",
   "J’aurais choisi une image où je me reconnais, même de dos.",
   "Je garde celle-là, alors. La prochaine fois qu’on me verra de face, ce sera parce que j’aurai enfin choisi l’endroit.",
   "J’aurais demandé un coup de main à quelqu’un de proche.",
   "Si je vous tends un jour l’appareil, faites-moi signe de me retourner. Je me connais, je regarderai la lumière."],
  ["Une adresse qu’on peut donner",
   "On m’a demandé où me joindre en cas d’annulation. J’ai donné l’adresse de l’atelier avant celle de l’hôtel.",
   "Je peux m’absenter quelques jours et vous prévenir. J’ai mis du temps à comprendre que je n’avais pas besoin d’attendre d’avoir tous les détails.",
   "Un petit mot me suffit. Je peux continuer ma journée.",
   "Alors je peux déjà vous dire que j’aurai le temps de faire un tour sur la plage en revenant. Ça me donne envie de choisir le retour du matin.",
   "Je préfère savoir quand on peut se reparler.",
   "Je peux vous écrire de la gare et vous proposer un moment au retour. J’ai envie qu’on ait le temps de se raconter ce qu’on a fait chacun de son côté."],
  ["Le pied de la lampe",
   "La lampe de l’atelier penche depuis des mois. Elle tient grâce à une enveloppe pliée en quatre.",
   "J’ai enfin pris rendez-vous pour la faire réparer. Je me demande si je serai encore capable de travailler avec cette ombre parfaitement droite.",
   "On peut lui trouver une autre place ensemble.",
   "Près de la chaise que je t’ai laissée, peut-être. Je l’imagine très bien allumée quand je ferme la grande lumière.",
   "J’aime bien ce coin comme il est. Tu peux reprendre ton temps.",
   "Je veux la réparer. Pour le reste, on verra à quoi ressemble l’atelier quand on l’allume, sans se précipiter."]
 ],
 raven:[
  ["Les choses qu’on demande",
   "J’ai une liste de gens à rappeler et je repousse toujours le seul numéro qui pourrait m’aider.",
   "Sous le numéro j’ai écrit « demander cinq minutes ». Ça a l’air minuscule sur le papier. Sur mon téléphone, mon pouce ne trouve plus le bouton.",
   "Je peux rester à côté pendant que tu appelles.",
   "Reste juste là, d’accord. Si j’ai besoin de quelque chose, je saurai que je peux le demander une deuxième fois.",
   "Je peux te laisser le faire à ton rythme.",
   "Merci. Je vais ranger le téléphone et garder la liste devant moi. Je veux encore me donner une chance aujourd’hui."],
  ["Le ton qui vous échappe",
   "Quand tu m’as demandé si je voulais parler, j’ai répondu « bien sûr » avec exactement la voix que je prends quand quelqu’un me demande une tournée offerte.",
   "Si ça t’a donné envie de me laisser tranquille, je comprends. J’aurais dû te dire que j’étais contente de te voir et que j’avais la tête ailleurs.",
   "J’aime mieux que tu me le dises comme maintenant.",
   "D’accord. La prochaine fois, j’essaierai de te le dire avant de faire cette tête-là. Si tu la vois, tu as le droit de me poser la question.",
   "Je veux bien qu’on reprenne quand tu en as envie.",
   "J’en ai envie maintenant. Avant de recommencer, je vais juste aller chercher une chaise. Debout, on dirait encore que je bosse."],
  ["Une heure sans les clés",
   "J’ai mis une collègue en charge de la fermeture. À une heure du matin, j’ai regardé mon téléphone. Rien.",
   "Je lui ai demandé le lendemain comment ça s’était passé. Elle m’a répondu qu’elle avait fermé la porte. Je ne sais pas à quoi je m’attendais.",
   "Ça te dirait qu’on garde une de ces soirées pour nous ?",
   "Oui. Une soirée, on choisit ensemble et on rentre quand on a envie. Je vais faire un effort pour laisser ma montre sur la table.",
   "Cette heure-là peut aussi être pour toi toute seule.",
   "Tu sais quoi ? J’aimerais bien les deux. Si j’ai une soirée pour moi et une autre avec toi, je n’aurai pas besoin de choisir sur le trottoir."]
 ],
 noah:[
  ["Le carnet de commandes",
   "J’ai demandé à quelqu’un de prendre les commandes pendant que je goûtais ma recette. J’ai quand même failli me relever à chaque fois que la porte s’ouvrait.",
   "J’ai finalement tenu jusqu’à la fin de mon assiette. Ça faisait un moment que je n’avais pas goûté quelque chose préparé pour moi.",
   "Tu pourrais en faire une habitude une fois par semaine.",
   "Je peux écrire « déjeuner » en toutes lettres sur le planning de mardi. J’y inscris bien la livraison du lait.",
   "Qu’est-ce que tu as pensé de ton plat ?",
   "J’ai enfin remarqué que je le faisais trop salé. Ça valait la peine de le manger assis."],
  ["Une invitation à recevoir",
   "Je t’invite souvent à goûter ou à marcher. Je me suis rendu compte que je deviens bête quand quelqu’un me dit juste de venir.",
   "Je suis très bon pour apporter de quoi nourrir six personnes en arrivant. Il faudrait peut-être que j’essaie avec les mains vides.",
   "Ça me ferait plaisir de prévoir quelque chose pour toi.",
   "Alors demande-moi de venir. J’essaierai de dire oui tout de suite et de tenir la promesse jusqu’à la porte.",
   "Tu peux apporter une seule chose si ça te met à l’aise.",
   "Une seule. J’apporterai les mandarines et je vous laisserai choisir ce qu’on fait du reste de l’après-midi."],
  ["La première case du calendrier",
   "J’ai ouvert le calendrier pour y noter mes livraisons. Sur la première ligne, j’ai écrit notre prochaine promenade.",
   "D’habitude je me dis que je calerai le reste si je trouve de la place. Cette fois, la place est déjà prise.",
   "J’aimerais qu’on garde aussi du temps pour chacun.",
   "Moi aussi. Je peux protéger mon mercredi et te proposer un autre jour. J’aimerais qu’on soit tous les deux contents quand on se retrouve.",
   "J’aime l’idée d’avoir quelque chose qu’on attend ensemble.",
   "Moi aussi. Je ne sais pas encore ce qu’on fera après le quai. J’aime pouvoir laisser une partie de la journée vide."]
 ],
 lily:[
  ["La marge assez large",
   "Une lectrice m’a dit qu’elle aurait choisi une autre fin à mon histoire. J’ai voulu lui expliquer la mienne avant même d’entendre la sienne.",
   "Puis je lui ai donné le crayon. Il y avait assez de marge pour sa fin et pour mes objections au-dessous.",
   "Je serais curieux de lire vos deux versions.",
   "Alors je vous les montrerai dans l’ordre où elles ont été écrites. Quand on lit la mienne d’abord, je suis un peu moins tentée de défendre chaque mot.",
   "Je trouve difficile de montrer quelque chose que j’ai écrit.",
   "Moi aussi. Je peux vous montrer une toute petite page, et vous n’aurez pas besoin d’en dire quoi que ce soit si vous voulez juste la lire."],
  ["L’invitation en une phrase",
   "J’ai passé du temps à écrire une invitation. Je lui ai trouvé deux débuts différents, et j’ai fini par oublier ce que je proposais.",
   "Alors voilà : est-ce que ça vous dirait de passer un moment tranquille ensemble un de ces jours ? On pourra laisser le programme pour après.",
   "Oui, appelle-moi quand tu auras une idée.",
   "Merci. La première idée qui m’est venue, c’est de marcher jusqu’à la rue où il y a toujours des chats aux fenêtres. On pourrait commencer par là.",
   "Oui, et j’aimerais pouvoir te proposer quelque chose aussi.",
   "Dis-le dès que tu en as envie. Je n’ai pas besoin de faire tenir ma première idée dans une invitation absolument parfaite."],
  ["La dernière ligne",
   "À chaque fois que j’achève une histoire, je garde l’ancienne dernière ligne sur un bout de papier. Je sais à peu près qui j’étais quand elle me plaisait.",
   "Cette semaine j’ai relu une des premières. Elle disait que les gens ne se disaient jamais ce qu’ils espéraient. J’ai souri. On s’en sort un peu mieux.",
   "J’aimerais qu’on continue à se demander ce qu’on espère.",
   "Je peux commencer doucement. J’espère que tu me diras quand tu auras envie de repartir de la librairie, et quand tu voudras rester avec moi.",
   "Parfois, il me faut du temps pour dire ce que j’espère.",
   "Tu peux me dire ça en attendant. Je connais bien le temps que ça prend entre le premier et le dernier mot."]
 ]
};

const interludePlaces = {esteban:["atelier",[0,1,2]],raven:["restaurant",[2,3]],noah:["cafe",[0,1]],lily:["books",[0,1,2]]};
for(const [actor,entries] of Object.entries(relationshipScenes)){
 const [loc,periods]=interludePlaces[actor];
 for(const [index,[title,opening,question,a,replyA,b,replyB]] of entries.entries()){
  const id="arc."+actor+".interlude-"+(index+1);
  const gate=index===0
   ? {type:"relation",actor,test:"contact",value:true}
   : {type:"relation",actor,test:index===1?"closenessAtLeast":"bonded",value:index===1?"close":true};
  const reply=(text,choice)=>({speaker:actor,text,end:true,effects:[
   {type:"memory",action:"record",actor,subject:"player",key:id,category:"moment",value:choice,tone:"neutral",source:"experienced"}
  ]});
  personalScenes.push({
   id,title,kind:"talk",partner:actor,participants:[actor],locations:[loc],periods,priority:4,
   requires:[{type:"completed",scene:"prologue.arrival"},gate,
    {type:"relation",actor,test:"clearConflict",value:true},{type:"relation",actor,test:"clearBoundary",value:true}],
   start:"opening",nodes:{
    opening:{speaker:actor,text:opening,next:"hello"},
    hello:{speaker:actor,text:question,choices:[{id:"a",text:a,next:"a"},{id:"b",text:b,next:"b"}]},
    a:reply(replyA,"first"),b:reply(replyB,"second")
   }
  });
 }
}
