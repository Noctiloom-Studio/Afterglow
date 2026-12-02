// Non-canonical fixtures for the 12-01 engine only; not wired into the live game.
export const fixtureScenes = [
  {
    "id": "demo.noah.first",
    "title": "Un café pour commencer",
    "kind": "first",
    "participants": [
      "noah"
    ],
    "partner": "noah",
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
        "type": "notMet",
        "actor": "noah"
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "La porte du Café Littoral s'ouvre sur une odeur de café fraîchement moulu.",
        "next": "welcome"
      },
      "welcome": {
        "speaker": "noah",
        "text": "Bonjour ! Vous découvrez Lunéa ? La table près de la fenêtre est libre.",
        "choices": [
          {
            "id": "coffee",
            "text": "Merci. Un café noir, s'il vous plaît.",
            "next": "coffee"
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
        "text": "Un café noir, bien sûr. Au fait, je m'appelle Noah.",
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
          }
        ]
      },
      "quiet": {
        "speaker": "noah",
        "text": "Prenez votre temps. Moi, c'est Noah. Bienvenue à Lunéa.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "noah"
          }
        ]
      }
    }
  },
  {
    "id": "demo.noah.coffee",
    "title": "Comme la dernière fois",
    "kind": "talk",
    "participants": [
      "noah"
    ],
    "partner": "noah",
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
        "type": "met",
        "actor": "noah"
      },
      {
        "type": "knows",
        "actor": "noah",
        "fact": "player.likes-black-coffee"
      }
    ],
    "repeat": "cooldown",
    "cooldown": 4,
    "start": "greeting",
    "nodes": {
      "greeting": {
        "speaker": "noah",
        "text": "Bonjour ! Un café noir, comme la dernière fois ?",
        "end": true
      }
    }
  },
  {
    "id": "demo.noah.return",
    "title": "Un habitué de passage",
    "kind": "talk",
    "participants": [
      "noah"
    ],
    "partner": "noah",
    "locations": [
      "cafe"
    ],
    "periods": [
      0,
      1
    ],
    "requires": [
      {
        "type": "met",
        "actor": "noah"
      }
    ],
    "repeat": "cooldown",
    "cooldown": 4,
    "start": "greeting",
    "nodes": {
      "greeting": {
        "speaker": "noah",
        "text": "Bonjour ! Content de vous revoir. Qu'est-ce qui vous ferait plaisir aujourd'hui ?",
        "end": true
      }
    }
  },
  {
    "id": "demo.atelier.group",
    "title": "Une visite à trois",
    "kind": "group",
    "participants": [
      "esteban",
      "raven"
    ],
    "partner": "raven",
    "locations": [
      "atelier"
    ],
    "periods": [
      1
    ],
    "requires": [
      {
        "type": "met",
        "actor": "raven"
      }
    ],
    "start": "hello",
    "nodes": {
      "hello": {
        "speaker": "esteban",
        "text": "Raven ? Je ne savais pas que tu passais. Vous venez voir les tirages ?",
        "next": "raven"
      },
      "raven": {
        "speaker": "raven",
        "text": "Seulement si tu promets de ne pas nous faire poser pendant une heure.",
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
