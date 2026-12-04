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
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "Mon projet Les Visages de Lunéa est né d'une envie : photographier les habitants sans réduire leur histoire à un visage. C'est cette idée qui guide mes portraits.",
        "choices": [
          {
            "id": "support",
            "text": "J'aimerais savoir comment ce projet avance.",
            "next": "support"
          },
          {
            "id": "distance",
            "text": "Je vous souhaite de réussir ce projet.",
            "next": "distance"
          }
        ]
      },
      "support": {
        "speaker": "esteban",
        "text": "C'est exactement ce que je cherche. Des regards différents, pas une liste de personnes à faire poser.",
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
        "text": "Je comprends. Je vais continuer à chercher mon propre angle.",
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
    "start": "hello",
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
    "start": "hello",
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
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "Je me surprends à attendre nos rencontres. Ce n'est pas seulement le plaisir de parler de photographie. J'aimerais explorer ce qu'il y a entre nous, si vous le souhaitez aussi.",
        "choices": [
          {
            "id": "romance",
            "text": "Oui. J'aimerais explorer cette relation avec vous.",
            "next": "romance",
            "agreementChoice": "romance"
          },
          {
            "id": "friend",
            "text": "Je tiens à vous, mais je préfère une amitié.",
            "next": "friend"
          },
          {
            "id": "wait",
            "text": "Je ne suis pas encore prêt à décider.",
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
        "text": "D'accord. Je n'ai pas envie de transformer cette conversation en ultimatum.",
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
        "type": "after",
        "scene": "date.photo-walk.romantic",
        "minSlots": 4
      },
      {
        "type": "after",
        "scene": "arc.esteban.intent",
        "minSlots": 4
      }
    ],
    "start": "hello",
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
        "text": "D'accord. Je n'ai pas envie de transformer cette conversation en ultimatum.",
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
        "type": "after",
        "scene": "arc.esteban.commit",
        "minSlots": 12
      }
    ],
    "start": "hello",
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
        "text": "D'accord. Je n'ai pas envie de transformer cette conversation en ultimatum.",
        "end": true,
        "effects": []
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
        "text": "D'accord. On peut continuer à parler de ce qui nous importe.",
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
        "text": "D'accord. On peut continuer à parler de ce qui nous importe.",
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
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "L'exposition est ouverte. Les portraits ont trouvé leur place. Je suis heureux d'avoir mené ce projet jusqu'au bout.",
        "choices": [
          {
            "id": "congrats",
            "text": "Félicitations pour tout ce travail.",
            "next": "congrats"
          },
          {
            "id": "listen",
            "text": "Merci de m'avoir donné de vos nouvelles.",
            "next": "listen"
          }
        ]
      },
      "congrats": {
        "speaker": "esteban",
        "text": "Merci. Je tenais à aller jusqu'au bout de cette étape.",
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
        "text": "Merci d'avoir pris le temps de m'écouter.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.esteban.stage-3"
          }
        ]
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
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "raven",
        "text": "L'idée derrière Les Nuits du Raven, c'est de faire de ce bar un vrai lieu pour les groupes indépendants. Pas juste un endroit où on vient boire un verre.",
        "choices": [
          {
            "id": "support",
            "text": "J'aimerais savoir comment ce projet avance.",
            "next": "support"
          },
          {
            "id": "distance",
            "text": "Je vous souhaite de réussir ce projet.",
            "next": "distance"
          }
        ]
      },
      "support": {
        "speaker": "raven",
        "text": "Voilà. Des gens qui ont quelque chose à dire, même s'ils ne remplissent pas encore des salles.",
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
        "text": "Ça marche. Je ne manque pas d'idées, de toute façon.",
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
    "start": "hello",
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
    "start": "hello",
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
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "raven",
        "text": "Bon. Je vais faire simple : vous me plaisez. Et je ne parle pas seulement de vous taquiner. Est-ce que l'envie est partagée ?",
        "choices": [
          {
            "id": "romance",
            "text": "Oui. J'aimerais explorer cette relation avec vous.",
            "next": "romance",
            "agreementChoice": "romance"
          },
          {
            "id": "friend",
            "text": "Je tiens à vous, mais je préfère une amitié.",
            "next": "friend"
          },
          {
            "id": "wait",
            "text": "Je ne suis pas encore prêt à décider.",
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
        "text": "D'accord. Vous n'avez pas à répondre pour me faire plaisir.",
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
        "type": "after",
        "scene": "date.sunset-raven.romantic",
        "minSlots": 4
      },
      {
        "type": "after",
        "scene": "arc.raven.intent",
        "minSlots": 4
      }
    ],
    "start": "hello",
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
        "text": "D'accord. Vous n'avez pas à répondre pour me faire plaisir.",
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
        "type": "after",
        "scene": "arc.raven.commit",
        "minSlots": 12
      }
    ],
    "start": "hello",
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
        "text": "D'accord. Vous n'avez pas à répondre pour me faire plaisir.",
        "end": true,
        "effects": []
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
        "text": "D'accord. On peut continuer à parler de ce qui nous importe.",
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
        "text": "D'accord. On peut continuer à parler de ce qui nous importe.",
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
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "raven",
        "text": "La programmation est lancée. Les premiers groupes ont joué. Ça fait du bien de voir le bar devenir ce que j'avais en tête.",
        "choices": [
          {
            "id": "congrats",
            "text": "Félicitations pour tout ce travail.",
            "next": "congrats"
          },
          {
            "id": "listen",
            "text": "Merci de m'avoir donné de vos nouvelles.",
            "next": "listen"
          }
        ]
      },
      "congrats": {
        "speaker": "raven",
        "text": "Merci. Je tenais à aller jusqu'au bout de cette étape.",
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
        "text": "Merci d'avoir pris le temps de m'écouter.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.raven.stage-3"
          }
        ]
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
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "noah",
        "text": "Je rassemble depuis longtemps des recettes et des souvenirs du café familial. Mon envie est d'en faire un livre. Je n'en parle pas beaucoup.",
        "choices": [
          {
            "id": "support",
            "text": "J'aimerais savoir comment ce projet avance.",
            "next": "support"
          },
          {
            "id": "distance",
            "text": "Je vous souhaite de réussir ce projet.",
            "next": "distance"
          }
        ]
      },
      "support": {
        "speaker": "noah",
        "text": "Merci. J'aimerais m'accorder du temps pour ce projet, même quand le café est très occupé.",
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
        "text": "Je vais continuer à mon rythme. C'est déjà important pour moi d'en avoir parlé.",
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
    "start": "hello",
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
    "start": "hello",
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
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "noah",
        "text": "J'aime les moments que nous passons ensemble. Et je crois que ce que je ressens va au-delà de l'amitié. Est-ce que vous ressentez quelque chose de semblable ?",
        "choices": [
          {
            "id": "romance",
            "text": "Oui. J'aimerais explorer cette relation avec vous.",
            "next": "romance",
            "agreementChoice": "romance"
          },
          {
            "id": "friend",
            "text": "Je tiens à vous, mais je préfère une amitié.",
            "next": "friend"
          },
          {
            "id": "wait",
            "text": "Je ne suis pas encore prêt à décider.",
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
        "text": "Prenez le temps qu'il vous faut. Vous ne me devez aucune réponse.",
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
        "type": "after",
        "scene": "date.seaside-break.romantic",
        "minSlots": 4
      },
      {
        "type": "after",
        "scene": "arc.noah.intent",
        "minSlots": 4
      }
    ],
    "start": "hello",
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
        "text": "Prenez le temps qu'il vous faut. Vous ne me devez aucune réponse.",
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
        "type": "after",
        "scene": "arc.noah.commit",
        "minSlots": 12
      }
    ],
    "start": "hello",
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
        "text": "Prenez le temps qu'il vous faut. Vous ne me devez aucune réponse.",
        "end": true,
        "effects": []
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
        "text": "D'accord. On peut continuer à parler de ce qui nous importe.",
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
        "text": "D'accord. On peut continuer à parler de ce qui nous importe.",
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
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "noah",
        "text": "J'ai présenté mon projet de livre à un éditeur. Je ne sais pas encore ce qu'il en fera, mais j'ai enfin osé franchir cette étape.",
        "choices": [
          {
            "id": "congrats",
            "text": "Félicitations pour tout ce travail.",
            "next": "congrats"
          },
          {
            "id": "listen",
            "text": "Merci de m'avoir donné de vos nouvelles.",
            "next": "listen"
          }
        ]
      },
      "congrats": {
        "speaker": "noah",
        "text": "Merci. Je tenais à aller jusqu'au bout de cette étape.",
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
        "text": "Merci d'avoir pris le temps de m'écouter.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.noah.stage-3"
          }
        ]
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
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "lily",
        "text": "J'écris aussi, depuis plusieurs années. Un roman. Je n'en parle pas souvent. J'ai dû apprendre à avancer au lieu de recommencer sans cesse les premiers chapitres.",
        "choices": [
          {
            "id": "support",
            "text": "J'aimerais savoir comment ce projet avance.",
            "next": "support"
          },
          {
            "id": "distance",
            "text": "Je vous souhaite de réussir ce projet.",
            "next": "distance"
          }
        ]
      },
      "support": {
        "speaker": "lily",
        "text": "Merci. Je crois que je dois accepter qu'un texte puisse être imparfait et tout de même exister.",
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
        "text": "Je comprends. Je vais continuer à écrire, de toute façon.",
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
    "start": "hello",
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
    "start": "hello",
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
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "lily",
        "text": "J'avais préparé cette phrase trois fois. Finalement, je vais la dire simplement : j'aimerais que notre histoire devienne un peu plus qu'une amitié, si c'est aussi votre envie.",
        "choices": [
          {
            "id": "romance",
            "text": "Oui. J'aimerais explorer cette relation avec vous.",
            "next": "romance",
            "agreementChoice": "romance"
          },
          {
            "id": "friend",
            "text": "Je tiens à vous, mais je préfère une amitié.",
            "next": "friend"
          },
          {
            "id": "wait",
            "text": "Je ne suis pas encore prêt à décider.",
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
        "text": "Bien sûr. On n'a pas besoin de connaître la fin tout de suite.",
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
        "type": "after",
        "scene": "date.reading-walk.romantic",
        "minSlots": 4
      },
      {
        "type": "after",
        "scene": "arc.lily.intent",
        "minSlots": 4
      }
    ],
    "start": "hello",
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
        "text": "Bien sûr. On n'a pas besoin de connaître la fin tout de suite.",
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
        "type": "after",
        "scene": "arc.lily.commit",
        "minSlots": 12
      }
    ],
    "start": "hello",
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
        "text": "Bien sûr. On n'a pas besoin de connaître la fin tout de suite.",
        "end": true,
        "effects": []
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
        "text": "D'accord. On peut continuer à parler de ce qui nous importe.",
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
        "text": "D'accord. On peut continuer à parler de ce qui nous importe.",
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
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "lily",
        "text": "J'ai envoyé mon manuscrit à un éditeur. Rien n'est encore décidé, mais je suis fière d'avoir arrêté de le garder dans un tiroir.",
        "choices": [
          {
            "id": "congrats",
            "text": "Félicitations pour tout ce travail.",
            "next": "congrats"
          },
          {
            "id": "listen",
            "text": "Merci de m'avoir donné de vos nouvelles.",
            "next": "listen"
          }
        ]
      },
      "congrats": {
        "speaker": "lily",
        "text": "Merci. Je tenais à aller jusqu'au bout de cette étape.",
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
        "text": "Merci d'avoir pris le temps de m'écouter.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.lily.stage-3"
          }
        ]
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
        "atLeast": 1,
        "atMost": 1
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "J'ai sélectionné les premiers portraits. Certains ne sont pas techniquement parfaits, mais ils racontent quelque chose de plus juste.",
        "choices": [
          {
            "id": "support",
            "text": "C'est une belle étape. Bon courage pour la suite.",
            "next": "support"
          },
          {
            "id": "listen",
            "text": "Merci de m'avoir raconté comment cela avance.",
            "next": "listen"
          }
        ]
      },
      "support": {
        "speaker": "esteban",
        "text": "Merci. Je vais continuer à mon rythme.",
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
        "text": "Merci de m'avoir écouté.",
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
        "atLeast": 2,
        "atMost": 2
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "Les tirages sont prêts. J'ai passé du temps à les disposer pour que chacun puisse respirer à côté du suivant.",
        "choices": [
          {
            "id": "support",
            "text": "C'est une belle étape. Bon courage pour la suite.",
            "next": "support"
          },
          {
            "id": "listen",
            "text": "Merci de m'avoir raconté comment cela avance.",
            "next": "listen"
          }
        ]
      },
      "support": {
        "speaker": "esteban",
        "text": "Merci. Je vais continuer à mon rythme.",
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
        "text": "Merci de m'avoir écouté.",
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
        "atLeast": 1,
        "atMost": 1
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "raven",
        "text": "J'ai retenu quelques groupes. Il reste à trouver un équilibre entre les styles et les disponibilités de chacun.",
        "choices": [
          {
            "id": "support",
            "text": "C'est une belle étape. Bon courage pour la suite.",
            "next": "support"
          },
          {
            "id": "listen",
            "text": "Merci de m'avoir raconté comment cela avance.",
            "next": "listen"
          }
        ]
      },
      "support": {
        "speaker": "raven",
        "text": "Merci. Je vais continuer à mon rythme.",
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
        "text": "Merci de m'avoir écouté.",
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
        "atLeast": 2,
        "atMost": 2
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "raven",
        "text": "Les dates se précisent. On prépare le son et les répétitions. J'ai hâte de voir ce que ça donnera, mais je ne veux pas brûler les étapes.",
        "choices": [
          {
            "id": "support",
            "text": "C'est une belle étape. Bon courage pour la suite.",
            "next": "support"
          },
          {
            "id": "listen",
            "text": "Merci de m'avoir raconté comment cela avance.",
            "next": "listen"
          }
        ]
      },
      "support": {
        "speaker": "raven",
        "text": "Merci. Je vais continuer à mon rythme.",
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
        "text": "Merci de m'avoir écouté.",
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
        "atLeast": 1,
        "atMost": 1
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "noah",
        "text": "J'ai commencé à écrire les histoires qui accompagnent les recettes. Ce n'est pas facile de choisir ce que je veux raconter.",
        "choices": [
          {
            "id": "support",
            "text": "C'est une belle étape. Bon courage pour la suite.",
            "next": "support"
          },
          {
            "id": "listen",
            "text": "Merci de m'avoir raconté comment cela avance.",
            "next": "listen"
          }
        ]
      },
      "support": {
        "speaker": "noah",
        "text": "Merci. Je vais continuer à mon rythme.",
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
        "text": "Merci de m'avoir écouté.",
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
        "atLeast": 2,
        "atMost": 2
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "noah",
        "text": "Le livre est relu. Il y a encore des détails à régler, mais pour une fois je n'ai pas abandonné mon projet en cours de route.",
        "choices": [
          {
            "id": "support",
            "text": "C'est une belle étape. Bon courage pour la suite.",
            "next": "support"
          },
          {
            "id": "listen",
            "text": "Merci de m'avoir raconté comment cela avance.",
            "next": "listen"
          }
        ]
      },
      "support": {
        "speaker": "noah",
        "text": "Merci. Je vais continuer à mon rythme.",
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
        "text": "Merci de m'avoir écouté.",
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
        "atLeast": 1,
        "atMost": 1
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "lily",
        "text": "J'ai avancé dans les chapitres au lieu de recommencer encore le début. Ce n'est pas une révolution, mais pour moi ça compte.",
        "choices": [
          {
            "id": "support",
            "text": "C'est une belle étape. Bon courage pour la suite.",
            "next": "support"
          },
          {
            "id": "listen",
            "text": "Merci de m'avoir raconté comment cela avance.",
            "next": "listen"
          }
        ]
      },
      "support": {
        "speaker": "lily",
        "text": "Merci. Je vais continuer à mon rythme.",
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
        "text": "Merci de m'avoir écouté.",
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
        "atLeast": 2,
        "atMost": 2
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "lily",
        "text": "J'ai terminé le roman. Je l'ai relu et j'ai accepté de laisser certaines imperfections. Maintenant, il faut que je décide à qui le montrer.",
        "choices": [
          {
            "id": "support",
            "text": "C'est une belle étape. Bon courage pour la suite.",
            "next": "support"
          },
          {
            "id": "listen",
            "text": "Merci de m'avoir raconté comment cela avance.",
            "next": "listen"
          }
        ]
      },
      "support": {
        "speaker": "lily",
        "text": "Merci. Je vais continuer à mon rythme.",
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
        "text": "Merci de m'avoir écouté.",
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
  }
];
