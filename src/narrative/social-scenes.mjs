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
  },
  {
    "id": "social.raven.shared-moment.exclusive",
    "family": "social.raven.shared-moment",
    "title": "Entre deux morceaux",
    "kind": "group",
    "partner": "raven",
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
    "priority": 12,
    "manual": true,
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
        "test": "bonded",
        "value": true
      },
      {
        "type": "after",
        "scene": "social.bar.trio",
        "minSlots": 4
      },
      {
        "type": "met",
        "actor": "noah"
      },
      {
        "type": "met",
        "actor": "lily"
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "agreement",
        "value": "exclusive"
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
      }
    ],
    "start": "intro",
    "nodes": {
      "intro": {
        "speaker": "raven",
        "text": "On a trouvé quelques textes pour la soirée. Il reste à choisir la musique. Vous voulez regarder la liste avec nous ?",
        "choices": [
          {
            "id": "together",
            "text": "Oui, partageons ce moment ensemble.",
            "next": "together"
          },
          {
            "id": "other",
            "text": "Je voulais demander à Lily ce qu'elle pense du passage qu'on vient de lire.",
            "next": "other"
          },
          {
            "id": "later",
            "text": "Pas aujourd'hui, je dois y aller.",
            "next": "later"
          }
        ]
      },
      "together": {
        "speaker": "raven",
        "text": "Ça me plaît, ce genre de moment. Chacun apporte sa petite touche et personne ne décide pour les autres.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "shared-moment-feeling",
            "category": "observation",
            "value": "shared-joy",
            "tone": "positive",
            "source": "observed"
          }
        ]
      },
      "other": {
        "speaker": "lily",
        "text": "Avec plaisir. Je te montrerai le passage qui m'intéresse.",
        "next": "reaction"
      },
      "reaction": {
        "speaker": "raven",
        "text": "Allez-y. Je me sens un peu en retrait aujourd'hui, mais je ne vais pas décider à votre place.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "shared-moment-feeling",
            "category": "observation",
            "value": "uneasy",
            "tone": "mixed",
            "source": "observed"
          }
        ]
      },
      "later": {
        "speaker": "raven",
        "text": "Bien sûr. Passe une bonne soirée, on se retrouvera une autre fois.",
        "end": true,
        "effects": []
      }
    }
  },
  {
    "id": "social.raven.shared-moment.nonexclusive",
    "family": "social.raven.shared-moment",
    "title": "Entre deux morceaux",
    "kind": "group",
    "partner": "raven",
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
    "priority": 12,
    "manual": true,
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
        "test": "bonded",
        "value": true
      },
      {
        "type": "after",
        "scene": "social.bar.trio",
        "minSlots": 4
      },
      {
        "type": "met",
        "actor": "noah"
      },
      {
        "type": "met",
        "actor": "lily"
      },
      {
        "type": "relation",
        "actor": "raven",
        "test": "agreement",
        "value": "nonexclusive"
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
      }
    ],
    "start": "intro",
    "nodes": {
      "intro": {
        "speaker": "raven",
        "text": "On a trouvé quelques textes pour la soirée. Il reste à choisir la musique. Vous voulez regarder la liste avec nous ?",
        "choices": [
          {
            "id": "together",
            "text": "Oui, partageons ce moment ensemble.",
            "next": "together"
          },
          {
            "id": "other",
            "text": "Je voulais demander à Lily ce qu'elle pense du passage qu'on vient de lire.",
            "next": "other"
          },
          {
            "id": "later",
            "text": "Pas aujourd'hui, je dois y aller.",
            "next": "later"
          }
        ]
      },
      "together": {
        "speaker": "raven",
        "text": "Ça me plaît, ce genre de moment. Chacun apporte sa petite touche et personne ne décide pour les autres.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "shared-moment-feeling",
            "category": "observation",
            "value": "shared-joy",
            "tone": "positive",
            "source": "observed"
          }
        ]
      },
      "other": {
        "speaker": "lily",
        "text": "Avec plaisir. Je te montrerai le passage qui m'intéresse.",
        "next": "reaction"
      },
      "reaction": {
        "speaker": "raven",
        "text": "Je vous laisse en parler. Petit pincement de mon côté, rien qui vous oblige à changer de programme.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "shared-moment-feeling",
            "category": "observation",
            "value": "uneasy",
            "tone": "mixed",
            "source": "observed"
          }
        ]
      },
      "later": {
        "speaker": "raven",
        "text": "Bien sûr. Passe une bonne soirée, on se retrouvera une autre fois.",
        "end": true,
        "effects": []
      }
    }
  },
  {
    "id": "social.raven.shared-moment-feelings",
    "title": "Reparler de ce moment",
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
    "priority": 34,
    "manual": true,
    "repeat": "cooldown",
    "cooldown": 4,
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
        "test": "bonded",
        "value": true
      },
      {
        "type": "memory",
        "actor": "raven",
        "key": "shared-moment-feeling",
        "test": "value",
        "value": "uneasy"
      }
    ],
    "start": "intro",
    "nodes": {
      "intro": {
        "speaker": "raven",
        "text": "Au bar, j'ai eu un petit pincement en vous voyant discuter. Je préfère te le dire plutôt que faire semblant. Ça ne veut pas dire que tu dois changer tes fréquentations.",
        "choices": [
          {
            "id": "listen",
            "text": "Merci de me le dire. Je veux qu'on puisse parler de nos ressentis librement.",
            "next": "heard"
          },
          {
            "id": "later",
            "text": "J'aimerais en reparler une autre fois.",
            "next": "later"
          }
        ]
      },
      "heard": {
        "speaker": "raven",
        "text": "Merci de m'avoir écoutée. On garde nos libertés, et on peut toujours se parler.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "shared-moment-feeling",
            "category": "repair",
            "value": "heard",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "later": {
        "speaker": "raven",
        "text": "On range la question pour ce soir. J’ai encore envie de passer du temps avec toi.",
        "end": true,
        "effects": []
      }
    }
  },
  {
    "id": "social.noah.shared-moment.exclusive",
    "family": "social.noah.shared-moment",
    "title": "Une table pour trois",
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
    "priority": 12,
    "manual": true,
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
        "test": "bonded",
        "value": true
      },
      {
        "type": "after",
        "scene": "social.cafe.raven-noah",
        "minSlots": 4
      },
      {
        "type": "met",
        "actor": "raven"
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "agreement",
        "value": "exclusive"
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
      }
    ],
    "start": "intro",
    "nodes": {
      "intro": {
        "speaker": "noah",
        "text": "Raven m'aide à choisir les boissons de la prochaine soirée. On s'est gardé une table près de la fenêtre. Tu veux te joindre à nous ?",
        "choices": [
          {
            "id": "together",
            "text": "Oui, partageons ce moment ensemble.",
            "next": "together"
          },
          {
            "id": "other",
            "text": "J'aimerais surtout parler de la programmation avec Raven.",
            "next": "other"
          },
          {
            "id": "later",
            "text": "Pas aujourd'hui, je dois y aller.",
            "next": "later"
          }
        ]
      },
      "together": {
        "speaker": "noah",
        "text": "Je suis content qu'on puisse profiter de cette table ensemble. Ça change de mes journées derrière le comptoir.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "shared-moment-feeling",
            "category": "observation",
            "value": "shared-joy",
            "tone": "positive",
            "source": "observed"
          }
        ]
      },
      "other": {
        "speaker": "raven",
        "text": "Ça marche, je te montre les deux idées qui me restent.",
        "next": "reaction"
      },
      "reaction": {
        "speaker": "noah",
        "text": "Bien sûr. J'avais envie de passer un peu de temps avec toi, mais on trouvera un autre moment. Continuez.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "shared-moment-feeling",
            "category": "observation",
            "value": "uneasy",
            "tone": "mixed",
            "source": "observed"
          }
        ]
      },
      "later": {
        "speaker": "noah",
        "text": "Pas de souci. Prends soin de toi.",
        "end": true,
        "effects": []
      }
    }
  },
  {
    "id": "social.noah.shared-moment.nonexclusive",
    "family": "social.noah.shared-moment",
    "title": "Une table pour trois",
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
    "priority": 12,
    "manual": true,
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
        "test": "bonded",
        "value": true
      },
      {
        "type": "after",
        "scene": "social.cafe.raven-noah",
        "minSlots": 4
      },
      {
        "type": "met",
        "actor": "raven"
      },
      {
        "type": "relation",
        "actor": "noah",
        "test": "agreement",
        "value": "nonexclusive"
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
      }
    ],
    "start": "intro",
    "nodes": {
      "intro": {
        "speaker": "noah",
        "text": "Raven m'aide à choisir les boissons de la prochaine soirée. On s'est gardé une table près de la fenêtre. Tu veux te joindre à nous ?",
        "choices": [
          {
            "id": "together",
            "text": "Oui, partageons ce moment ensemble.",
            "next": "together"
          },
          {
            "id": "other",
            "text": "J'aimerais surtout parler de la programmation avec Raven.",
            "next": "other"
          },
          {
            "id": "later",
            "text": "Pas aujourd'hui, je dois y aller.",
            "next": "later"
          }
        ]
      },
      "together": {
        "speaker": "noah",
        "text": "Je suis content qu'on puisse profiter de cette table ensemble. Ça change de mes journées derrière le comptoir.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "shared-moment-feeling",
            "category": "observation",
            "value": "shared-joy",
            "tone": "positive",
            "source": "observed"
          }
        ]
      },
      "other": {
        "speaker": "raven",
        "text": "Ça marche, je te montre les deux idées qui me restent.",
        "next": "reaction"
      },
      "reaction": {
        "speaker": "noah",
        "text": "Je vous laisse discuter. J'espérais partager ce moment avec toi aussi, mais je préfère te le dire plus tard tranquillement.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "shared-moment-feeling",
            "category": "observation",
            "value": "uneasy",
            "tone": "mixed",
            "source": "observed"
          }
        ]
      },
      "later": {
        "speaker": "noah",
        "text": "Pas de souci. Prends soin de toi.",
        "end": true,
        "effects": []
      }
    }
  },
  {
    "id": "social.noah.shared-moment-feelings",
    "title": "Reparler de ce moment",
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
    "priority": 34,
    "manual": true,
    "repeat": "cooldown",
    "cooldown": 4,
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
        "test": "bonded",
        "value": true
      },
      {
        "type": "memory",
        "actor": "noah",
        "key": "shared-moment-feeling",
        "test": "value",
        "value": "uneasy"
      }
    ],
    "start": "intro",
    "nodes": {
      "intro": {
        "speaker": "noah",
        "text": "Au café, j'avais envie de partager un moment avec toi. J'ai eu un peu de mal à le dire. Ce n'est pas à toi de renoncer à tes amis pour me rassurer.",
        "choices": [
          {
            "id": "listen",
            "text": "Merci de me le dire. Je veux qu'on puisse parler de nos ressentis librement.",
            "next": "heard"
          },
          {
            "id": "later",
            "text": "J'aimerais en reparler une autre fois.",
            "next": "later"
          }
        ]
      },
      "heard": {
        "speaker": "noah",
        "text": "Merci. Je vais essayer de dire ce que je ressens plus simplement, sans en faire une obligation pour toi.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "shared-moment-feeling",
            "category": "repair",
            "value": "heard",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "later": {
        "speaker": "noah",
        "text": "On peut finir de se promener et laisser ça pour une autre fois. Prends le temps de voir ce qui te convient.",
        "end": true,
        "effects": []
      }
    }
  },
  {
    "id": "social.lily.shared-moment.exclusive",
    "family": "social.lily.shared-moment",
    "title": "Les mots autour d'un café",
    "kind": "group",
    "partner": "lily",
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
    "priority": 12,
    "manual": true,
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
        "test": "bonded",
        "value": true
      },
      {
        "type": "after",
        "scene": "social.cafe.lily-noah",
        "minSlots": 4
      },
      {
        "type": "met",
        "actor": "noah"
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "agreement",
        "value": "exclusive"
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
      }
    ],
    "start": "intro",
    "nodes": {
      "intro": {
        "speaker": "lily",
        "text": "Noah et moi avons apporté quelques idées pour la lecture. Il y a un texte sur les voyages qui me plaît beaucoup. Tu veux le découvrir avec nous ?",
        "choices": [
          {
            "id": "together",
            "text": "Oui, partageons ce moment ensemble.",
            "next": "together"
          },
          {
            "id": "other",
            "text": "J'aimerais parler avec Noah de l'ambiance de cette soirée.",
            "next": "other"
          },
          {
            "id": "later",
            "text": "Pas aujourd'hui, je dois y aller.",
            "next": "later"
          }
        ]
      },
      "together": {
        "speaker": "lily",
        "text": "J'aime beaucoup quand une conversation prend cette forme. On découvre les choses ensemble, sans avoir à trouver les mots parfaits.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "shared-moment-feeling",
            "category": "observation",
            "value": "shared-joy",
            "tone": "positive",
            "source": "observed"
          }
        ]
      },
      "other": {
        "speaker": "noah",
        "text": "Volontiers. J'avais justement une idée à te montrer.",
        "next": "reaction"
      },
      "reaction": {
        "speaker": "lily",
        "text": "D'accord. J'avais imaginé qu'on lirait ce texte ensemble, mais je ne veux pas te retenir. On aura d'autres occasions.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "shared-moment-feeling",
            "category": "observation",
            "value": "uneasy",
            "tone": "mixed",
            "source": "observed"
          }
        ]
      },
      "later": {
        "speaker": "lily",
        "text": "Bien sûr. Je garde le texte pour une autre fois, si tu en as envie.",
        "end": true,
        "effects": []
      }
    }
  },
  {
    "id": "social.lily.shared-moment.nonexclusive",
    "family": "social.lily.shared-moment",
    "title": "Les mots autour d'un café",
    "kind": "group",
    "partner": "lily",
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
    "priority": 12,
    "manual": true,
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
        "test": "bonded",
        "value": true
      },
      {
        "type": "after",
        "scene": "social.cafe.lily-noah",
        "minSlots": 4
      },
      {
        "type": "met",
        "actor": "noah"
      },
      {
        "type": "relation",
        "actor": "lily",
        "test": "agreement",
        "value": "nonexclusive"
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
      }
    ],
    "start": "intro",
    "nodes": {
      "intro": {
        "speaker": "lily",
        "text": "Noah et moi avons apporté quelques idées pour la lecture. Il y a un texte sur les voyages qui me plaît beaucoup. Tu veux le découvrir avec nous ?",
        "choices": [
          {
            "id": "together",
            "text": "Oui, partageons ce moment ensemble.",
            "next": "together"
          },
          {
            "id": "other",
            "text": "J'aimerais parler avec Noah de l'ambiance de cette soirée.",
            "next": "other"
          },
          {
            "id": "later",
            "text": "Pas aujourd'hui, je dois y aller.",
            "next": "later"
          }
        ]
      },
      "together": {
        "speaker": "lily",
        "text": "J'aime beaucoup quand une conversation prend cette forme. On découvre les choses ensemble, sans avoir à trouver les mots parfaits.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "shared-moment-feeling",
            "category": "observation",
            "value": "shared-joy",
            "tone": "positive",
            "source": "observed"
          }
        ]
      },
      "other": {
        "speaker": "noah",
        "text": "Volontiers. J'avais justement une idée à te montrer.",
        "next": "reaction"
      },
      "reaction": {
        "speaker": "lily",
        "text": "Bien sûr. Je me sens un peu à côté de la conversation, mais je sais que ça ne dit rien de ce qui compte entre nous.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "shared-moment-feeling",
            "category": "observation",
            "value": "uneasy",
            "tone": "mixed",
            "source": "observed"
          }
        ]
      },
      "later": {
        "speaker": "lily",
        "text": "Bien sûr. Je garde le texte pour une autre fois, si tu en as envie.",
        "end": true,
        "effects": []
      }
    }
  },
  {
    "id": "social.lily.shared-moment-feelings",
    "title": "Reparler de ce moment",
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
    "priority": 34,
    "manual": true,
    "repeat": "cooldown",
    "cooldown": 4,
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
        "test": "bonded",
        "value": true
      },
      {
        "type": "memory",
        "actor": "lily",
        "key": "shared-moment-feeling",
        "test": "value",
        "value": "uneasy"
      }
    ],
    "start": "intro",
    "nodes": {
      "intro": {
        "speaker": "lily",
        "text": "Au café, je me suis sentie un peu en retrait. J'ai tendance à imaginer ce que les autres pensent au lieu de demander. Je voulais simplement te dire ce que j'ai ressenti.",
        "choices": [
          {
            "id": "listen",
            "text": "Merci de me le dire. Je veux qu'on puisse parler de nos ressentis librement.",
            "next": "heard"
          },
          {
            "id": "later",
            "text": "J'aimerais en reparler une autre fois.",
            "next": "later"
          }
        ]
      },
      "heard": {
        "speaker": "lily",
        "text": "Merci de m'avoir écoutée. C'est plus simple de parler que d'essayer de deviner.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "shared-moment-feeling",
            "category": "repair",
            "value": "heard",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "later": {
        "speaker": "lily",
        "text": "On peut garder la question en suspens. J’aime assez finir la journée en sachant qu’on pourra y revenir.",
        "end": true,
        "effects": []
      }
    }
  }
];
