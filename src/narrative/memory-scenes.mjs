// Proposed scenes, pending narrative approval. Combine with openingScenes before validation.
export const memoryScenes = [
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
    "priority": 12,
    "start": "hello",
    "id": "memory.noah.recall",
    "title": "Comme la dernière fois",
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
        "type": "memory",
        "actor": "noah",
        "test": "value",
        "key": "drink",
        "value": "black-coffee"
      }
    ],
    "nodes": {
      "hello": {
        "speaker": "noah",
        "text": "Bonjour ! Vous aviez pris un café noir la dernière fois. Vous en voulez encore un ?",
        "choices": [
          {
            "id": "same",
            "text": "Oui, avec plaisir.",
            "next": "same"
          },
          {
            "id": "change",
            "text": "Un thé aujourd'hui, plutôt.",
            "next": "change"
          }
        ]
      },
      "same": {
        "speaker": "noah",
        "text": "Avec plaisir, je vous prépare ça.",
        "end": true
      },
      "change": {
        "speaker": "noah",
        "text": "Un thé, alors. Merci de me le préciser.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "drink",
            "category": "preference",
            "value": "tea",
            "tone": "neutral",
            "source": "told"
          }
        ]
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
    "priority": 12,
    "start": "hello",
    "id": "memory.noah.revised",
    "title": "Une nouvelle préférence",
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
        "type": "memory",
        "actor": "noah",
        "test": "value",
        "key": "drink",
        "value": "tea"
      }
    ],
    "nodes": {
      "hello": {
        "speaker": "noah",
        "text": "Bonjour ! Un thé aujourd'hui, ou autre chose ?",
        "end": true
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
    "priority": 12,
    "start": "hello",
    "id": "memory.lily.recall",
    "title": "Un livre de côté",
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
        "type": "memory",
        "actor": "lily",
        "test": "value",
        "key": "reading",
        "value": "travel-stories"
      }
    ],
    "nodes": {
      "hello": {
        "speaker": "lily",
        "text": "Vous m'aviez parlé des histoires qui font voyager. J'ai pensé à un titre en rangeant les rayons.",
        "choices": [
          {
            "id": "same",
            "text": "Oui, avec plaisir.",
            "next": "same"
          },
          {
            "id": "change",
            "text": "Aujourd'hui, j'aimerais plutôt un roman policier.",
            "next": "change"
          }
        ]
      },
      "same": {
        "speaker": "lily",
        "text": "Je vous le montre. Dites-moi ce que vous en pensez.",
        "end": true
      },
      "change": {
        "speaker": "lily",
        "text": "Bien sûr. Je vais chercher du côté des romans policiers.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "reading",
            "category": "preference",
            "value": "mystery",
            "tone": "neutral",
            "source": "told"
          }
        ]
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
    "priority": 12,
    "start": "hello",
    "id": "memory.lily.revised",
    "title": "Une nouvelle préférence",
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
        "type": "memory",
        "actor": "lily",
        "test": "value",
        "key": "reading",
        "value": "mystery"
      }
    ],
    "nodes": {
      "hello": {
        "speaker": "lily",
        "text": "J'ai repéré quelques romans policiers depuis notre dernière conversation. Vous voulez les voir ?",
        "end": true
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
    "priority": 12,
    "start": "hello",
    "id": "memory.raven.recall",
    "title": "Une soirée en musique",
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
        "type": "memory",
        "actor": "raven",
        "test": "value",
        "key": "music",
        "value": "live-music"
      }
    ],
    "nodes": {
      "hello": {
        "speaker": "raven",
        "text": "Vous m'aviez dit que la musique vous avait donné envie d'entrer. On prépare quelques soirées avec des groupes.",
        "choices": [
          {
            "id": "same",
            "text": "Oui, avec plaisir.",
            "next": "same"
          },
          {
            "id": "change",
            "text": "Ce soir, je préfère une ambiance calme.",
            "next": "change"
          }
        ]
      },
      "same": {
        "speaker": "raven",
        "text": "Je vous dirai quand la programmation sera prête.",
        "end": true
      },
      "change": {
        "speaker": "raven",
        "text": "Je comprends. Une soirée plus calme, ça fait du bien aussi.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "music",
            "category": "preference",
            "value": "quiet-evening",
            "tone": "neutral",
            "source": "told"
          }
        ]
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
    "priority": 12,
    "start": "hello",
    "id": "memory.raven.revised",
    "title": "Une nouvelle préférence",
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
        "type": "memory",
        "actor": "raven",
        "test": "value",
        "key": "music",
        "value": "quiet-evening"
      }
    ],
    "nodes": {
      "hello": {
        "speaker": "raven",
        "text": "Si vous cherchez une ambiance tranquille aujourd'hui, le coin au fond est plus calme.",
        "end": true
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
    "priority": 12,
    "start": "hello",
    "id": "memory.esteban.recall",
    "title": "Le regard sur la ville",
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
        "test": "value",
        "key": "interest",
        "value": "photography"
      }
    ],
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "Vous vous intéressiez à mes photos, l'autre jour. J'ai quelques nouveaux tirages du littoral.",
        "choices": [
          {
            "id": "same",
            "text": "Oui, avec plaisir.",
            "next": "same"
          },
          {
            "id": "change",
            "text": "Je m'intéresse plutôt à l'architecture aujourd'hui.",
            "next": "change"
          }
        ]
      },
      "same": {
        "speaker": "esteban",
        "text": "Regardez ceux-ci, la lumière change complètement d'une image à l'autre.",
        "end": true
      },
      "change": {
        "speaker": "esteban",
        "text": "Bien sûr. Vous avez remarqué les anciennes façades des ateliers ?",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "interest",
            "category": "preference",
            "value": "architecture",
            "tone": "neutral",
            "source": "told"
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
    "priority": 12,
    "start": "hello",
    "id": "memory.esteban.revised",
    "title": "Une nouvelle préférence",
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
        "test": "value",
        "key": "interest",
        "value": "architecture"
      }
    ],
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "Vous m'aviez parlé d'architecture. Les vieux ateliers sont un sujet fascinant, vous ne trouvez pas ?",
        "end": true
      }
    }
  }
];
