// Afterglow 12-06 — proposed social scenes; combine with opening and memory catalogues.
export const socialScenes = [
  {
    "family": "atelier.visit",
    "title": "Un regard à trois",
    "kind": "group",
    "partner": "raven",
    "host": "esteban",
    "participants": [
      "raven",
      "esteban"
    ],
    "locations": [
      "atelier"
    ],
    "periods": [
      1
    ],
    "start": "arrival",
    "id": "social.atelier.first",
    "priority": 30,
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
        "test": "closenessAtLeast",
        "value": "familiar"
      },
      {
        "type": "notMet",
        "actor": "esteban"
      }
    ],
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven s'arrête devant quelques tirages. Le photographe relève la tête en vous apercevant.",
        "next": "est"
      },
      "est": {
        "speaker": "esteban",
        "text": "Raven ? Je ne savais pas que tu passais. Et qui t'accompagne ?",
        "next": "raven"
      },
      "raven": {
        "speaker": "raven",
        "text": "Je te présente quelqu'un qui découvre Lunéa. Et non, tu n'as pas le droit de sortir ton appareil sans demander.",
        "next": "explain"
      },
      "explain": {
        "speaker": "esteban",
        "text": "Esteban Valdés. Enchanté. Vous pouvez regarder les tirages, si cela vous intéresse.",
        "choices": [
          {
            "id": "art",
            "text": "J'aimerais découvrir les photos avec vous deux.",
            "next": "art"
          },
          {
            "id": "raven",
            "text": "Je voulais surtout passer du temps avec Raven. On peut revenir.",
            "next": "private"
          },
          {
            "id": "ask",
            "text": "Est-ce qu'on peut faire une photo ensemble, si vous en avez envie ?",
            "next": "ask"
          }
        ]
      },
      "art": {
        "speaker": "raven",
        "text": "D'accord. Mais tu nous expliques la photo, pas tout le contenu de ton appareil.",
        "next": "art-end"
      },
      "art-end": {
        "speaker": "esteban",
        "text": "Marché conclu. Regardez celle-ci : c'est la lumière qui a fait toute la différence.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "esteban"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "shared-art",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "shared-art",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "esteban",
            "to": "raven",
            "dimension": "rapport",
            "delta": 2,
            "reason": "shared-art"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "raven",
            "to": "esteban",
            "dimension": "rapport",
            "delta": 2,
            "reason": "shared-art"
          }
        ]
      },
      "private": {
        "speaker": "raven",
        "text": "Ça me va. Esteban, on te laisse travailler ?",
        "next": "private-end"
      },
      "private-end": {
        "speaker": "esteban",
        "text": "Bien sûr. Profitez de votre sortie. On pourra se revoir une autre fois.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "esteban"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "time-with-raven",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "time-with-raven",
            "tone": "neutral",
            "source": "observed"
          }
        ]
      },
      "ask": {
        "speaker": "raven",
        "text": "Une seule, alors. Et je veux voir le résultat avant que tu en fasses quoi que ce soit.",
        "next": "ask-end"
      },
      "ask-end": {
        "speaker": "esteban",
        "text": "D'accord. Je vous la montrerai avant de la conserver. On ne fera rien sans votre accord.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "esteban"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "photo-discussed",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "photo-discussed",
            "tone": "neutral",
            "source": "observed"
          }
        ]
      }
    }
  },
  {
    "family": "atelier.visit",
    "title": "Un regard à trois",
    "kind": "group",
    "partner": "raven",
    "host": "esteban",
    "participants": [
      "raven",
      "esteban"
    ],
    "locations": [
      "atelier"
    ],
    "periods": [
      1
    ],
    "start": "arrival",
    "id": "social.atelier.friendly",
    "priority": 10,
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
        "test": "closenessAtLeast",
        "value": "familiar"
      },
      {
        "type": "met",
        "actor": "esteban"
      }
    ],
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven s'arrête devant quelques tirages. Esteban relève la tête en vous apercevant.",
        "next": "est"
      },
      "est": {
        "speaker": "esteban",
        "text": "Raven ! Et vous voilà aussi. Vous venez voir les tirages ou me faire prendre une pause ?",
        "next": "raven"
      },
      "raven": {
        "speaker": "raven",
        "text": "Les tirages, éventuellement. On ne t'a rien promis pour la pause.",
        "next": "explain"
      },
      "explain": {
        "speaker": "esteban",
        "text": "Dans ce cas, prenez votre temps. Rien n'est prévu d'avance.",
        "choices": [
          {
            "id": "art",
            "text": "J'aimerais découvrir les photos avec vous deux.",
            "next": "art"
          },
          {
            "id": "raven",
            "text": "Je voulais surtout passer du temps avec Raven. On peut revenir.",
            "next": "private"
          },
          {
            "id": "ask",
            "text": "Est-ce qu'on peut faire une photo ensemble, si vous en avez envie ?",
            "next": "ask"
          }
        ]
      },
      "art": {
        "speaker": "raven",
        "text": "D'accord. Mais tu nous expliques la photo, pas tout le contenu de ton appareil.",
        "next": "art-end"
      },
      "art-end": {
        "speaker": "esteban",
        "text": "Marché conclu. Regardez celle-ci : c'est la lumière qui a fait toute la différence.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "shared-art",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "shared-art",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "esteban",
            "to": "raven",
            "dimension": "rapport",
            "delta": 2,
            "reason": "shared-art"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "raven",
            "to": "esteban",
            "dimension": "rapport",
            "delta": 2,
            "reason": "shared-art"
          }
        ]
      },
      "private": {
        "speaker": "raven",
        "text": "Ça me va. Esteban, on te laisse travailler ?",
        "next": "private-end"
      },
      "private-end": {
        "speaker": "esteban",
        "text": "Bien sûr. Profitez de votre sortie. On pourra se revoir une autre fois.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "time-with-raven",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "time-with-raven",
            "tone": "neutral",
            "source": "observed"
          }
        ]
      },
      "ask": {
        "speaker": "raven",
        "text": "Une seule, alors. Et je veux voir le résultat avant que tu en fasses quoi que ce soit.",
        "next": "ask-end"
      },
      "ask-end": {
        "speaker": "esteban",
        "text": "D'accord. Je vous la montrerai avant de la conserver. On ne fera rien sans votre accord.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "photo-discussed",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "photo-discussed",
            "tone": "neutral",
            "source": "observed"
          }
        ]
      }
    }
  },
  {
    "family": "atelier.visit",
    "title": "Un regard à trois",
    "kind": "group",
    "partner": "raven",
    "host": "esteban",
    "participants": [
      "raven",
      "esteban"
    ],
    "locations": [
      "atelier"
    ],
    "periods": [
      1
    ],
    "start": "arrival",
    "id": "social.atelier.expected",
    "priority": 20,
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
        "test": "closenessAtLeast",
        "value": "familiar"
      },
      {
        "type": "met",
        "actor": "esteban"
      },
      {
        "type": "memory",
        "actor": "esteban",
        "key": "review-together",
        "test": "promise",
        "value": "pending"
      }
    ],
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven s'arrête devant quelques tirages. Esteban relève la tête en vous apercevant.",
        "next": "est"
      },
      "est": {
        "speaker": "esteban",
        "text": "Ah, vous voilà. Je pensais qu'on ferait le point sur les tirages tous les deux, comme prévu. Je n'avais pas compris que Raven venait aussi.",
        "next": "raven"
      },
      "raven": {
        "speaker": "raven",
        "text": "On peut repasser. Je ne veux pas interrompre quelque chose.",
        "next": "explain"
      },
      "explain": {
        "speaker": "esteban",
        "text": "Non, ce n'est pas un problème. On peut en parler et décider ensemble.",
        "choices": [
          {
            "id": "art",
            "text": "J'aimerais découvrir les photos avec vous deux.",
            "next": "art"
          },
          {
            "id": "raven",
            "text": "Je voulais surtout passer du temps avec Raven. On peut revenir.",
            "next": "private"
          },
          {
            "id": "ask",
            "text": "Est-ce qu'on peut faire une photo ensemble, si vous en avez envie ?",
            "next": "ask"
          }
        ]
      },
      "art": {
        "speaker": "raven",
        "text": "D'accord. Mais tu nous expliques la photo, pas tout le contenu de ton appareil.",
        "next": "art-end"
      },
      "art-end": {
        "speaker": "esteban",
        "text": "Marché conclu. Regardez celle-ci : c'est la lumière qui a fait toute la différence.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "shared-art",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "shared-art",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "esteban",
            "to": "raven",
            "dimension": "rapport",
            "delta": 2,
            "reason": "shared-art"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "raven",
            "to": "esteban",
            "dimension": "rapport",
            "delta": 2,
            "reason": "shared-art"
          }
        ]
      },
      "private": {
        "speaker": "raven",
        "text": "Ça me va. Esteban, on te laisse travailler ?",
        "next": "private-end"
      },
      "private-end": {
        "speaker": "esteban",
        "text": "Bien sûr. Profitez de votre sortie. On pourra se revoir une autre fois.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "time-with-raven",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "time-with-raven",
            "tone": "neutral",
            "source": "observed"
          }
        ]
      },
      "ask": {
        "speaker": "raven",
        "text": "Une seule, alors. Et je veux voir le résultat avant que tu en fasses quoi que ce soit.",
        "next": "ask-end"
      },
      "ask-end": {
        "speaker": "esteban",
        "text": "D'accord. Je vous la montrerai avant de la conserver. On ne fera rien sans votre accord.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "photo-discussed",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "photo-discussed",
            "tone": "neutral",
            "source": "observed"
          }
        ]
      }
    }
  },
  {
    "family": "atelier.visit",
    "title": "Un regard à trois",
    "kind": "group",
    "partner": "raven",
    "host": "esteban",
    "participants": [
      "raven",
      "esteban"
    ],
    "locations": [
      "atelier"
    ],
    "periods": [
      1
    ],
    "start": "arrival",
    "id": "social.atelier.hesitant",
    "priority": 25,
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
        "test": "closenessAtLeast",
        "value": "familiar"
      },
      {
        "type": "met",
        "actor": "esteban"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "intent",
        "value": "romantic",
        "side": "npc"
      },
      {
        "type": "memory",
        "actor": "esteban",
        "key": "review-together",
        "test": "promise",
        "value": "pending"
      }
    ],
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven s'arrête devant quelques tirages. Esteban relève la tête en vous apercevant.",
        "next": "est"
      },
      "est": {
        "speaker": "esteban",
        "text": "Raven… Vous êtes venus ensemble ? Je pensais que nous aurions un moment pour les tirages, juste tous les deux.",
        "next": "raven"
      },
      "raven": {
        "speaker": "raven",
        "text": "Si on tombe mal, dis-le. On peut revenir.",
        "next": "explain"
      },
      "explain": {
        "speaker": "esteban",
        "text": "Il pose son appareil avant de répondre. « Non. Je suis un peu surpris, c'est tout. Qu'est-ce qui vous ferait plaisir ? »",
        "choices": [
          {
            "id": "art",
            "text": "J'aimerais découvrir les photos avec vous deux.",
            "next": "art"
          },
          {
            "id": "raven",
            "text": "Je voulais surtout passer du temps avec Raven. On peut revenir.",
            "next": "private"
          },
          {
            "id": "ask",
            "text": "Est-ce qu'on peut faire une photo ensemble, si vous en avez envie ?",
            "next": "ask"
          }
        ]
      },
      "art": {
        "speaker": "raven",
        "text": "D'accord. Mais tu nous expliques la photo, pas tout le contenu de ton appareil.",
        "next": "art-end"
      },
      "art-end": {
        "speaker": "esteban",
        "text": "Marché conclu. Regardez celle-ci : c'est la lumière qui a fait toute la différence.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "shared-art",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "shared-art",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "esteban",
            "to": "raven",
            "dimension": "rapport",
            "delta": 2,
            "reason": "shared-art"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "raven",
            "to": "esteban",
            "dimension": "rapport",
            "delta": 2,
            "reason": "shared-art"
          }
        ]
      },
      "private": {
        "speaker": "raven",
        "text": "Ça me va. Esteban, on te laisse travailler ?",
        "next": "private-end"
      },
      "private-end": {
        "speaker": "esteban",
        "text": "Bien sûr. Profitez de votre sortie. On pourra se revoir une autre fois.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "time-with-raven",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "time-with-raven",
            "tone": "neutral",
            "source": "observed"
          }
        ]
      },
      "ask": {
        "speaker": "raven",
        "text": "Une seule, alors. Et je veux voir le résultat avant que tu en fasses quoi que ce soit.",
        "next": "ask-end"
      },
      "ask-end": {
        "speaker": "esteban",
        "text": "D'accord. Je vous la montrerai avant de la conserver. On ne fera rien sans votre accord.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "photo-discussed",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "photo-discussed",
            "tone": "neutral",
            "source": "observed"
          }
        ]
      }
    }
  },
  {
    "id": "social.esteban.plan",
    "title": "Deux regards sur les tirages",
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
        "type": "met",
        "actor": "esteban"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "contact",
        "value": true
      },
      {
        "type": "memory",
        "actor": "esteban",
        "key": "atelier-visit",
        "test": "remembered",
        "value": false
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "J'aimerais un regard extérieur sur mes tirages. On pourrait les regarder ensemble, tranquillement, une prochaine fois ?",
        "choices": [
          {
            "id": "yes",
            "text": "D'accord. Je reviendrai pour qu'on en parle tous les deux.",
            "next": "yes"
          },
          {
            "id": "later",
            "text": "Je préfère ne rien prévoir pour l'instant.",
            "next": "later"
          }
        ]
      },
      "yes": {
        "speaker": "esteban",
        "text": "Merci. On prendra le temps de faire ça, sans se presser.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "promise",
            "key": "review-together",
            "from": "player",
            "to": "esteban"
          }
        ]
      },
      "later": {
        "speaker": "esteban",
        "text": "Bien sûr. Je vous les montrerai si l'occasion se présente.",
        "end": true,
        "effects": []
      }
    }
  },
  {
    "id": "social.esteban.followup",
    "title": "Reprendre la conversation",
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
    "priority": 18,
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
        "type": "memory",
        "actor": "esteban",
        "key": "atelier-visit",
        "test": "remembered",
        "value": true
      },
      {
        "type": "memory",
        "actor": "esteban",
        "key": "review-together",
        "test": "promise",
        "value": "pending"
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "L'autre jour, nous n'avons pas vraiment eu l'occasion de regarder les tirages tous les deux. Est-ce que ça vous intéresse toujours ?",
        "choices": [
          {
            "id": "keep",
            "text": "Oui, regardons-les maintenant, si vous avez le temps.",
            "next": "keep"
          },
          {
            "id": "release",
            "text": "Je préfère ne pas maintenir cette promesse. Désolé.",
            "next": "release"
          }
        ]
      },
      "keep": {
        "speaker": "narrator",
        "text": "Vous examinez ensemble les photographies. Esteban écoute vos remarques et en note quelques-unes.",
        "next": "done"
      },
      "done": {
        "speaker": "esteban",
        "text": "Merci d'avoir pris le temps. Ça m'aide à voir cette série autrement.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "resolve",
            "key": "review-together",
            "from": "player",
            "to": "esteban",
            "value": "kept"
          }
        ]
      },
      "release": {
        "speaker": "esteban",
        "text": "D'accord. Merci de me l'avoir dit. On laisse tomber, alors.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "resolve",
            "key": "review-together",
            "from": "player",
            "to": "esteban",
            "value": "released"
          }
        ]
      }
    },
    "family": "atelier.review"
  },
  {
    "id": "social.cafe.raven-noah",
    "title": "Une pause bien méritée",
    "kind": "group",
    "partner": "raven",
    "host": "noah",
    "participants": [
      "raven",
      "noah"
    ],
    "locations": [
      "cafe"
    ],
    "periods": [
      0
    ],
    "priority": 8,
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
        "type": "met",
        "actor": "noah"
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "noah",
        "text": "Raven, tu as encore fermé toi-même hier soir ?",
        "next": "raven"
      },
      "raven": {
        "speaker": "raven",
        "text": "Et toi, tu as encore ouvert avant que le soleil se lève. On a vraiment de bonnes habitudes, tous les deux.",
        "choices": [
          {
            "id": "support",
            "text": "Vous méritez tous les deux une vraie pause.",
            "next": "support"
          },
          {
            "id": "listen",
            "text": "Je vous laisse profiter de votre café.",
            "next": "listen"
          }
        ]
      },
      "support": {
        "speaker": "noah",
        "text": "Une pause, ça me semble une excellente idée. Raven, tu veux que je te garde une place ?",
        "next": "end"
      },
      "end": {
        "speaker": "raven",
        "text": "D'accord. Mais tu t'assois aussi, cette fois.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "cafe-pause",
            "category": "observation",
            "value": "supported",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "cafe-pause",
            "category": "observation",
            "value": "supported",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "raven",
            "to": "noah",
            "dimension": "rapport",
            "delta": 2,
            "reason": "mutual-rest"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "noah",
            "to": "raven",
            "dimension": "rapport",
            "delta": 2,
            "reason": "mutual-rest"
          }
        ]
      },
      "listen": {
        "speaker": "noah",
        "text": "Merci. Installez-vous où vous voulez.",
        "end": true,
        "effects": []
      }
    }
  },
  {
    "id": "social.cafe.lily-noah",
    "title": "Des histoires et des saveurs",
    "kind": "group",
    "partner": "lily",
    "host": "noah",
    "participants": [
      "lily",
      "noah"
    ],
    "locations": [
      "cafe"
    ],
    "periods": [
      1
    ],
    "priority": 8,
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
        "type": "met",
        "actor": "noah"
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "lily",
        "text": "Noah, je pensais à la prochaine lecture. On pourrait choisir des textes qui parlent de voyages.",
        "next": "noah"
      },
      "noah": {
        "speaker": "noah",
        "text": "Et moi, je pourrais préparer quelque chose qui évoque les lieux dont parlent les textes. Qu'en pensez-vous ?",
        "choices": [
          {
            "id": "help",
            "text": "Ce serait une belle soirée. Je peux donner un avis sur le programme.",
            "next": "help"
          },
          {
            "id": "listen",
            "text": "Je viendrai peut-être écouter, sans participer à l'organisation.",
            "next": "listen"
          }
        ]
      },
      "help": {
        "speaker": "lily",
        "text": "Volontiers. On en reparlera quand on aura choisi les textes.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "reading-project",
            "category": "observation",
            "value": "player-offered-help",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "reading-project",
            "category": "observation",
            "value": "player-offered-help",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "lily",
            "to": "noah",
            "dimension": "rapport",
            "delta": 2,
            "reason": "reading-project"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "noah",
            "to": "lily",
            "dimension": "rapport",
            "delta": 2,
            "reason": "reading-project"
          }
        ]
      },
      "listen": {
        "speaker": "noah",
        "text": "Avec plaisir. Il y aura toujours une place pour les personnes qui veulent simplement écouter.",
        "end": true,
        "effects": []
      }
    }
  },
  {
    "id": "social.bar.trio",
    "title": "Une soirée qui se prépare",
    "kind": "group",
    "partner": "lily",
    "host": "raven",
    "participants": [
      "raven",
      "noah",
      "lily"
    ],
    "locations": [
      "restaurant"
    ],
    "periods": [
      2
    ],
    "priority": 9,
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
        "type": "met",
        "actor": "noah"
      },
      {
        "type": "met",
        "actor": "lily"
      }
    ],
    "start": "raven",
    "nodes": {
      "raven": {
        "speaker": "raven",
        "text": "Lily, tu m'avais parlé d'une soirée de lecture. Et si on essayait ici, entre deux concerts ?",
        "next": "lily"
      },
      "lily": {
        "speaker": "lily",
        "text": "Une lecture au milieu d'un bar ? Il faudrait trouver une façon de ne pas perdre l'attention des gens.",
        "next": "noah"
      },
      "noah": {
        "speaker": "noah",
        "text": "On pourrait commencer par une petite soirée. Qu'est-ce qui vous donnerait envie de rester écouter ?",
        "choices": [
          {
            "id": "music",
            "text": "Des textes courts et un peu de musique entre les lectures.",
            "next": "music"
          },
          {
            "id": "quiet",
            "text": "Un moment calme, où chacun pourrait écouter sans pression.",
            "next": "quiet"
          }
        ]
      },
      "music": {
        "speaker": "raven",
        "text": "Ça, je peux organiser. Lily, à toi de choisir les textes.",
        "next": "music-end"
      },
      "music-end": {
        "speaker": "lily",
        "text": "Je vais y réfléchir. Ça pourrait être une expérience intéressante.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "bar-idea",
            "category": "observation",
            "value": "music-and-texts",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "bar-idea",
            "category": "observation",
            "value": "music-and-texts",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "bar-idea",
            "category": "observation",
            "value": "music-and-texts",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "raven",
            "to": "lily",
            "dimension": "rapport",
            "delta": 2,
            "reason": "reading-idea"
          }
        ]
      },
      "quiet": {
        "speaker": "lily",
        "text": "J'aime bien cette idée. Une soirée où les gens n'ont pas besoin de se montrer.",
        "next": "quiet-end"
      },
      "quiet-end": {
        "speaker": "raven",
        "text": "Alors on commencera doucement, et on verra ce que ça donne.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "bar-idea",
            "category": "observation",
            "value": "quiet-reading",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "bar-idea",
            "category": "observation",
            "value": "quiet-reading",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "bar-idea",
            "category": "observation",
            "value": "quiet-reading",
            "tone": "neutral",
            "source": "observed"
          }
        ]
      }
    }
  },
  {
    "id": "social.esteban.review",
    "title": "Reprendre la conversation",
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
    "priority": 17,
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
        "type": "memory",
        "actor": "esteban",
        "key": "review-together",
        "test": "promise",
        "value": "pending"
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "Vous vous souvenez de notre discussion sur les tirages ? Si vous avez un peu de temps, on peut les regarder ensemble.",
        "choices": [
          {
            "id": "keep",
            "text": "Oui, regardons-les maintenant, si vous avez le temps.",
            "next": "keep"
          },
          {
            "id": "release",
            "text": "Je préfère ne pas maintenir cette promesse. Désolé.",
            "next": "release"
          }
        ]
      },
      "keep": {
        "speaker": "narrator",
        "text": "Vous examinez ensemble les photographies. Esteban écoute vos remarques et en note quelques-unes.",
        "next": "done"
      },
      "done": {
        "speaker": "esteban",
        "text": "Merci d'avoir pris le temps. Ça m'aide à voir cette série autrement.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "resolve",
            "key": "review-together",
            "from": "player",
            "to": "esteban",
            "value": "kept"
          }
        ]
      },
      "release": {
        "speaker": "esteban",
        "text": "D'accord. Merci de me l'avoir dit. On laisse tomber, alors.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "resolve",
            "key": "review-together",
            "from": "player",
            "to": "esteban",
            "value": "released"
          }
        ]
      }
    },
    "family": "atelier.review"
  },
  {
    "kind": "group",
    "partner": "esteban",
    "host": "raven",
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
    "start": "raven",
    "id": "social.bar.deadline",
    "title": "Deux calendriers",
    "priority": 9,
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
        "type": "met",
        "actor": "raven"
      }
    ],
    "nodes": {
      "raven": {
        "speaker": "raven",
        "text": "Esteban, j'aurais besoin d'une photo pour l'affiche de samedi. Tu aurais le temps ?",
        "next": "esteban"
      },
      "esteban": {
        "speaker": "esteban",
        "text": "Samedi ? Je termine une commande. J'aurais préféré que tu me préviennes plus tôt.",
        "next": "reply"
      },
      "reply": {
        "speaker": "raven",
        "text": "Je te demande justement si c'est possible. Je ne t'ai encore rien imposé.",
        "choices": [
          {
            "id": "option",
            "text": "Il y a peut-être une photo déjà disponible que vous pourriez utiliser.",
            "next": "option"
          },
          {
            "id": "space",
            "text": "Je vous laisse en discuter. Je ne connais pas vos contraintes.",
            "next": "space"
          }
        ]
      },
      "option": {
        "speaker": "esteban",
        "text": "J'ai des tirages dont les droits sont disponibles. On peut les regarder, si ça te va.",
        "next": "ok"
      },
      "ok": {
        "speaker": "raven",
        "text": "Ça me va. Et si rien ne convient, je trouverai une autre idée.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "bar-deadline",
            "category": "observation",
            "value": "alternative-proposed",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "bar-deadline",
            "category": "observation",
            "value": "alternative-proposed",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "raven",
            "to": "esteban",
            "dimension": "rapport",
            "delta": 2,
            "reason": "deadline-alternative"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "esteban",
            "to": "raven",
            "dimension": "rapport",
            "delta": 2,
            "reason": "deadline-alternative"
          }
        ]
      },
      "space": {
        "speaker": "esteban",
        "text": "Je préfère dire non plutôt que te livrer quelque chose qui ne me plaît pas.",
        "next": "unresolved"
      },
      "unresolved": {
        "speaker": "raven",
        "text": "D'accord. J'aurais simplement aimé qu'on puisse en parler sans que tu te braques. On verra plus tard.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "bar-deadline",
            "category": "observation",
            "value": "discussion-unresolved",
            "tone": "mixed",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "bar-deadline",
            "category": "observation",
            "value": "discussion-unresolved",
            "tone": "mixed",
            "source": "observed"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "raven",
            "to": "esteban",
            "dimension": "tension",
            "delta": 4,
            "reason": "deadline-disagreement"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "esteban",
            "to": "raven",
            "dimension": "tension",
            "delta": 2,
            "reason": "deadline-disagreement"
          }
        ]
      }
    }
  },
  {
    "kind": "group",
    "partner": "esteban",
    "host": "raven",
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
    "start": "raven",
    "id": "social.bar.repair",
    "title": "Une autre manière de travailler",
    "priority": 16,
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
        "type": "met",
        "actor": "raven"
      },
      {
        "type": "completed",
        "scene": "social.bar.deadline"
      },
      {
        "type": "social",
        "from": "raven",
        "to": "esteban",
        "test": "tensionAtLeast",
        "value": 4
      }
    ],
    "nodes": {
      "raven": {
        "speaker": "raven",
        "text": "Au fait, pour cette histoire d'affiche… J'ai trouvé une autre solution. Je ne veux pas qu'on reste sur une mauvaise discussion.",
        "next": "esteban"
      },
      "esteban": {
        "speaker": "esteban",
        "text": "Moi non plus. J'aurais pu t'expliquer mon planning sans prendre les choses de travers.",
        "choices": [
          {
            "id": "listen",
            "text": "Je vous écoute.",
            "next": "listen"
          },
          {
            "id": "space",
            "text": "Je vous laisse régler ça tranquillement.",
            "next": "space"
          }
        ]
      },
      "listen": {
        "speaker": "raven",
        "text": "La prochaine fois, je te demanderai plus tôt. Et tu me diras simplement si c'est possible.",
        "next": "end"
      },
      "space": {
        "speaker": "raven",
        "text": "Merci. On a surtout besoin de se mettre d'accord sur nos disponibilités.",
        "next": "end"
      },
      "end": {
        "speaker": "esteban",
        "text": "Entendu. Ça me paraît raisonnable.",
        "end": true,
        "effects": [
          {
            "type": "social",
            "action": "adjust",
            "from": "raven",
            "to": "esteban",
            "dimension": "tension",
            "delta": -4,
            "reason": "deadline-repair"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "esteban",
            "to": "raven",
            "dimension": "tension",
            "delta": -2,
            "reason": "deadline-repair"
          }
        ]
      }
    }
  },
  {
    "family": "atelier.visit",
    "title": "Un regard à trois",
    "kind": "group",
    "partner": "raven",
    "host": "esteban",
    "participants": [
      "raven",
      "esteban"
    ],
    "locations": [
      "atelier"
    ],
    "periods": [
      1
    ],
    "start": "arrival",
    "id": "social.atelier.exclusive",
    "priority": 18,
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
        "test": "closenessAtLeast",
        "value": "familiar"
      },
      {
        "type": "met",
        "actor": "esteban"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "bonded",
        "value": true
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "agreement",
        "value": "exclusive"
      }
    ],
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven s'arrête devant quelques tirages. Esteban relève la tête en vous apercevant.",
        "next": "est"
      },
      "est": {
        "speaker": "esteban",
        "text": "Raven, bonjour. Et toi aussi. Je suis heureux de te voir. Je ne savais pas que vous aviez prévu de passer ensemble.",
        "next": "raven"
      },
      "raven": {
        "speaker": "raven",
        "text": "Les tirages, éventuellement. On ne t'a rien promis pour la pause.",
        "next": "explain"
      },
      "explain": {
        "speaker": "esteban",
        "text": "Dans ce cas, prenez votre temps. Rien n'est prévu d'avance.",
        "choices": [
          {
            "id": "art",
            "text": "J'aimerais découvrir les photos avec vous deux.",
            "next": "art"
          },
          {
            "id": "raven",
            "text": "Je voulais surtout passer du temps avec Raven. On peut revenir.",
            "next": "private"
          },
          {
            "id": "ask",
            "text": "Est-ce qu'on peut faire une photo ensemble, si vous en avez envie ?",
            "next": "ask"
          }
        ]
      },
      "art": {
        "speaker": "raven",
        "text": "D'accord. Mais tu nous expliques la photo, pas tout le contenu de ton appareil.",
        "next": "art-end"
      },
      "art-end": {
        "speaker": "esteban",
        "text": "Ça me plaît de partager ce moment tous les trois. Nos amitiés ont toute leur place, même quand on est en couple.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "shared-art",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "shared-art",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "esteban",
            "to": "raven",
            "dimension": "rapport",
            "delta": 2,
            "reason": "shared-art"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "raven",
            "to": "esteban",
            "dimension": "rapport",
            "delta": 2,
            "reason": "shared-art"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-agreement-reaction",
            "category": "observation",
            "value": "shared-joy",
            "tone": "positive",
            "source": "observed"
          }
        ]
      },
      "private": {
        "speaker": "raven",
        "text": "Ça me va. Esteban, on te laisse travailler ?",
        "next": "private-end"
      },
      "private-end": {
        "speaker": "esteban",
        "text": "Je vous laisse ce moment. Je me sens un peu à l'écart aujourd'hui, mais je sais que notre accord ne remet pas tes amitiés en cause.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "time-with-raven",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "time-with-raven",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-agreement-reaction",
            "category": "observation",
            "value": "uneasy",
            "tone": "mixed",
            "source": "observed"
          }
        ]
      },
      "ask": {
        "speaker": "raven",
        "text": "Une seule, alors. Et je veux voir le résultat avant que tu en fasses quoi que ce soit.",
        "next": "ask-end"
      },
      "ask-end": {
        "speaker": "esteban",
        "text": "Bien sûr, si chacun souhaite être sur la photo. Une photo entre amis, c'est un beau souvenir.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "photo-discussed",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "photo-discussed",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-agreement-reaction",
            "category": "observation",
            "value": "photo-welcome",
            "tone": "positive",
            "source": "observed"
          }
        ]
      }
    }
  },
  {
    "family": "atelier.visit",
    "title": "Un regard à trois",
    "kind": "group",
    "partner": "raven",
    "host": "esteban",
    "participants": [
      "raven",
      "esteban"
    ],
    "locations": [
      "atelier"
    ],
    "periods": [
      1
    ],
    "start": "arrival",
    "id": "social.atelier.nonexclusive",
    "priority": 18,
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
        "test": "closenessAtLeast",
        "value": "familiar"
      },
      {
        "type": "met",
        "actor": "esteban"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "bonded",
        "value": true
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "agreement",
        "value": "nonexclusive"
      }
    ],
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven s'arrête devant quelques tirages. Esteban relève la tête en vous apercevant.",
        "next": "est"
      },
      "est": {
        "speaker": "esteban",
        "text": "Raven ! Et toi aussi. Je ne m'attendais pas à vous voir ensemble. Ça me fait plaisir, même si j'ai parfois encore besoin de trouver ma place.",
        "next": "raven"
      },
      "raven": {
        "speaker": "raven",
        "text": "Les tirages, éventuellement. On ne t'a rien promis pour la pause.",
        "next": "explain"
      },
      "explain": {
        "speaker": "esteban",
        "text": "Dans ce cas, prenez votre temps. Rien n'est prévu d'avance.",
        "choices": [
          {
            "id": "art",
            "text": "J'aimerais découvrir les photos avec vous deux.",
            "next": "art"
          },
          {
            "id": "raven",
            "text": "Je voulais surtout passer du temps avec Raven. On peut revenir.",
            "next": "private"
          },
          {
            "id": "ask",
            "text": "Est-ce qu'on peut faire une photo ensemble, si vous en avez envie ?",
            "next": "ask"
          }
        ]
      },
      "art": {
        "speaker": "raven",
        "text": "D'accord. Mais tu nous expliques la photo, pas tout le contenu de ton appareil.",
        "next": "art-end"
      },
      "art-end": {
        "speaker": "esteban",
        "text": "Ça fait du bien de vous voir apprécier les mêmes images. Je suis heureux qu'on puisse partager ce moment.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "shared-art",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "shared-art",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "esteban",
            "to": "raven",
            "dimension": "rapport",
            "delta": 2,
            "reason": "shared-art"
          },
          {
            "type": "social",
            "action": "adjust",
            "from": "raven",
            "to": "esteban",
            "dimension": "rapport",
            "delta": 2,
            "reason": "shared-art"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-agreement-reaction",
            "category": "observation",
            "value": "shared-joy",
            "tone": "positive",
            "source": "observed"
          }
        ]
      },
      "private": {
        "speaker": "raven",
        "text": "Ça me va. Esteban, on te laisse travailler ?",
        "next": "private-end"
      },
      "private-end": {
        "speaker": "esteban",
        "text": "D'accord. J'éprouve un petit pincement, je l'avoue. Notre accord n'efface pas toutes les émotions ; je respecte votre envie de passer du temps ensemble.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "time-with-raven",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "time-with-raven",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-agreement-reaction",
            "category": "observation",
            "value": "uneasy",
            "tone": "mixed",
            "source": "observed"
          }
        ]
      },
      "ask": {
        "speaker": "raven",
        "text": "Une seule, alors. Et je veux voir le résultat avant que tu en fasses quoi que ce soit.",
        "next": "ask-end"
      },
      "ask-end": {
        "speaker": "esteban",
        "text": "Avec plaisir, si chacun en a envie. On choisira ensemble avant de conserver quoi que ce soit.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "photo-discussed",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "observation",
            "value": "photo-discussed",
            "tone": "neutral",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-agreement-reaction",
            "category": "observation",
            "value": "photo-welcome",
            "tone": "positive",
            "source": "observed"
          }
        ]
      }
    }
  },
  {
    "id": "social.esteban.atelier-feelings",
    "title": "Reparler du moment à l'atelier",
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
    "cooldown": 4,
    "priority": 34,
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
        "type": "memory",
        "actor": "esteban",
        "key": "atelier-agreement-reaction",
        "test": "value",
        "value": "uneasy"
      }
    ],
    "start": "intro",
    "nodes": {
      "intro": {
        "speaker": "esteban",
        "text": "À l'atelier, j'ai ressenti un peu de jalousie. Ce n'est pas un reproche. Je crois que j'avais besoin de mettre des mots sur ce sentiment.",
        "choices": [
          {
            "id": "listen",
            "text": "Merci de me le dire. On peut en parler sans remettre en cause nos libertés.",
            "next": "listen"
          },
          {
            "id": "later",
            "text": "J'aimerais en reparler un autre jour.",
            "next": "later"
          }
        ]
      },
      "listen": {
        "speaker": "esteban",
        "text": "Merci de m'avoir écouté. Je ne veux pas que tu changes tes amitiés pour me rassurer. Je me sens mieux d'avoir pu en parler.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-agreement-reaction",
            "category": "repair",
            "value": "heard",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "later": {
        "speaker": "esteban",
        "text": "D'accord. Je respecte ton choix. On pourra y revenir.",
        "end": true,
        "effects": []
      }
    }
  }
];
