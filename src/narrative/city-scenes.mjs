// 12-10 — public festivities and professional openings, proposed dialogue.
export const cityScenes = [
  {
    "id": "city.first-flowers.solo",
    "title": "Fête des Premières Fleurs",
    "kind": "event",
    "cityEvent": "first-flowers",
    "partner": null,
    "participants": [],
    "locations": [
      "garden"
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
        "type": "city",
        "event": "first-flowers"
      }
    ],
    "priority": 5,
    "repeat": "cooldown",
    "cooldown": 1460,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Les vitrines de Lunéa sont décorées de fleurs. Au jardin, des habitants échangent des bouquets modestes.",
        "next": "choice"
      },
      "choice": {
        "speaker": "narrator",
        "text": "Une fleur peut dire merci, bonjour ou simplement je pense à vous. Rien ne vous oblige à en offrir une.",
        "choices": [
          {
            "id": "participate",
            "text": "Prendre une fleur pour le plaisir.",
            "next": "participate"
          },
          {
            "id": "observe",
            "text": "Observer simplement les festivités.",
            "next": "observe"
          }
        ]
      },
      "participate": {
        "speaker": "narrator",
        "text": "Vous gardez de ce moment un souvenir qui vous appartient.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.first-flowers.attended"
          }
        ]
      },
      "observe": {
        "speaker": "narrator",
        "text": "Vous profitez de l'atmosphère à votre rythme.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.first-flowers.attended"
          }
        ]
      }
    }
  },
  {
    "id": "city.thousand-lanterns.solo",
    "title": "Nuit des Mille Lanternes",
    "kind": "event",
    "cityEvent": "thousand-lanterns",
    "partner": null,
    "participants": [],
    "locations": [
      "jetty"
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
        "type": "city",
        "event": "thousand-lanterns"
      }
    ],
    "priority": 5,
    "repeat": "cooldown",
    "cooldown": 1460,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Une multitude de lanternes éclaire la jetée et les fenêtres. La mer renvoie leurs reflets.",
        "next": "choice"
      },
      "choice": {
        "speaker": "narrator",
        "text": "Une vieille tradition voulait qu'une lumière guide les proches qui rentraient de la mer. Ce soir, chacun l'interprète à sa façon.",
        "choices": [
          {
            "id": "participate",
            "text": "Prendre un moment pour contempler les lumières.",
            "next": "participate"
          },
          {
            "id": "observe",
            "text": "Observer simplement les festivités.",
            "next": "observe"
          }
        ]
      },
      "participate": {
        "speaker": "narrator",
        "text": "Vous gardez de ce moment un souvenir qui vous appartient.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.thousand-lanterns.attended"
          }
        ]
      },
      "observe": {
        "speaker": "narrator",
        "text": "Vous profitez de l'atmosphère à votre rythme.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.thousand-lanterns.attended"
          }
        ]
      }
    }
  },
  {
    "id": "city.horizon-meetings.solo",
    "title": "Rencontres d'Horizon",
    "kind": "event",
    "cityEvent": "horizon-meetings",
    "partner": null,
    "participants": [],
    "locations": [
      "gallery"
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
        "type": "city",
        "event": "horizon-meetings"
      }
    ],
    "priority": 5,
    "repeat": "cooldown",
    "cooldown": 1460,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "La galerie accueille les œuvres du festival. Des conversations sur les livres, les images et la musique se croisent.",
        "next": "choice"
      },
      "choice": {
        "speaker": "narrator",
        "text": "Les Rencontres d'Horizon rappellent combien la ville s'est reconstruite grâce à ses artistes et à ses commerces.",
        "choices": [
          {
            "id": "participate",
            "text": "Prendre le temps de regarder les œuvres.",
            "next": "participate"
          },
          {
            "id": "observe",
            "text": "Observer simplement les festivités.",
            "next": "observe"
          }
        ]
      },
      "participate": {
        "speaker": "narrator",
        "text": "Vous gardez de ce moment un souvenir qui vous appartient.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.horizon-meetings.attended"
          }
        ]
      },
      "observe": {
        "speaker": "narrator",
        "text": "Vous profitez de l'atmosphère à votre rythme.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.horizon-meetings.attended"
          }
        ]
      }
    }
  },
  {
    "id": "city.night-promises.solo",
    "title": "Nuit des Promesses",
    "kind": "event",
    "cityEvent": "night-promises",
    "partner": null,
    "participants": [],
    "locations": [
      "belvedere"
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
        "type": "city",
        "event": "night-promises"
      }
    ],
    "priority": 5,
    "repeat": "cooldown",
    "cooldown": 1460,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Au belvédère, les habitants prennent un moment pour écrire leurs promesses. La baie brille au loin.",
        "next": "choice"
      },
      "choice": {
        "speaker": "narrator",
        "text": "Certains lisent leur texte à voix haute. D'autres le replient et le gardent pour eux.",
        "choices": [
          {
            "id": "participate",
            "text": "Écrire une promesse pour moi-même.",
            "next": "participate"
          },
          {
            "id": "observe",
            "text": "Observer simplement les festivités.",
            "next": "observe"
          }
        ]
      },
      "participate": {
        "speaker": "narrator",
        "text": "Vous gardez de ce moment un souvenir qui vous appartient.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.night-promises.attended"
          }
        ]
      },
      "observe": {
        "speaker": "narrator",
        "text": "Vous profitez de l'atmosphère à votre rythme.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.night-promises.attended"
          }
        ]
      }
    }
  },
  {
    "id": "city.first-flowers.known",
    "title": "Fête des Premières Fleurs",
    "kind": "event",
    "cityEvent": "first-flowers",
    "partner": null,
    "participants": [
      "noah",
      "lily"
    ],
    "locations": [
      "garden"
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
        "type": "city",
        "event": "first-flowers"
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
    "priority": 20,
    "repeat": "cooldown",
    "cooldown": 1460,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Noah et Lily regardent les fleurs disposées près du jardin.",
        "next": "a"
      },
      "a": {
        "speaker": "noah",
        "text": "Ces fleurs me rappellent celles que mes grands-parents plaçaient sur les tables du café.",
        "next": "b"
      },
      "b": {
        "speaker": "lily",
        "text": "J'aime bien cette tradition. Une fleur n'a pas besoin d'être une déclaration.",
        "next": "choice"
      },
      "choice": {
        "speaker": "narrator",
        "text": "Comment souhaitez-vous participer ?",
        "choices": [
          {
            "id": "join",
            "text": "Offrir une fleur en signe d'amitié.",
            "next": "join"
          },
          {
            "id": "quiet",
            "text": "Je préfère observer un peu.",
            "next": "quiet"
          }
        ]
      },
      "join": {
        "speaker": "lily",
        "text": "Merci. C'est une attention qui fait plaisir.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.first-flowers.attended"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "city-first-flowers",
            "category": "moment",
            "value": "shared-festival",
            "tone": "neutral",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "city-first-flowers",
            "category": "moment",
            "value": "shared-festival",
            "tone": "neutral",
            "source": "experienced"
          }
        ]
      },
      "quiet": {
        "speaker": "lily",
        "text": "On peut simplement profiter du jardin.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.first-flowers.attended"
          }
        ]
      }
    }
  },
  {
    "id": "city.thousand-lanterns.known",
    "title": "Nuit des Mille Lanternes",
    "kind": "event",
    "cityEvent": "thousand-lanterns",
    "partner": null,
    "participants": [
      "esteban",
      "noah"
    ],
    "locations": [
      "jetty"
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
        "type": "city",
        "event": "thousand-lanterns"
      },
      {
        "type": "met",
        "actor": "esteban"
      },
      {
        "type": "met",
        "actor": "noah"
      }
    ],
    "priority": 20,
    "repeat": "cooldown",
    "cooldown": 1460,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Esteban observe les reflets sur l'eau. Noah s'arrête près de lui.",
        "next": "a"
      },
      "a": {
        "speaker": "esteban",
        "text": "Les lanternes donnent un autre visage à la baie. Je pourrais passer des heures à les regarder.",
        "next": "b"
      },
      "b": {
        "speaker": "noah",
        "text": "Mes grands-parents me racontaient cette histoire de lumière laissée à la fenêtre.",
        "next": "choice"
      },
      "choice": {
        "speaker": "narrator",
        "text": "Comment souhaitez-vous participer ?",
        "choices": [
          {
            "id": "join",
            "text": "Écouter l'histoire des lanternes.",
            "next": "join"
          },
          {
            "id": "quiet",
            "text": "Je préfère observer un peu.",
            "next": "quiet"
          }
        ]
      },
      "join": {
        "speaker": "noah",
        "text": "Les gens la racontent chacun à leur manière. Ce qui compte, c'est le souvenir de ceux qui attendaient.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.thousand-lanterns.attended"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "city-thousand-lanterns",
            "category": "moment",
            "value": "shared-festival",
            "tone": "neutral",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "city-thousand-lanterns",
            "category": "moment",
            "value": "shared-festival",
            "tone": "neutral",
            "source": "experienced"
          }
        ]
      },
      "quiet": {
        "speaker": "noah",
        "text": "Oui. Profitons juste de la lumière.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.thousand-lanterns.attended"
          }
        ]
      }
    }
  },
  {
    "id": "city.horizon-meetings.known",
    "title": "Rencontres d'Horizon",
    "kind": "event",
    "cityEvent": "horizon-meetings",
    "partner": null,
    "participants": [
      "esteban",
      "raven",
      "noah",
      "lily"
    ],
    "locations": [
      "gallery"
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
        "type": "city",
        "event": "horizon-meetings"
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
        "type": "met",
        "actor": "noah"
      },
      {
        "type": "met",
        "actor": "lily"
      }
    ],
    "priority": 20,
    "repeat": "cooldown",
    "cooldown": 1460,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Les quatre habitués se retrouvent devant les œuvres de la Galerie Horizon.",
        "next": "a"
      },
      "a": {
        "speaker": "esteban",
        "text": "On a fait du chemin depuis les Rencontres de l'année dernière.",
        "next": "b"
      },
      "b": {
        "speaker": "raven",
        "text": "Et on a encore des projets. Tant mieux, sinon je risquerais de m'ennuyer.",
        "next": "noah"
      },
      "noah": {
        "speaker": "noah",
        "text": "J'aime surtout que les gens prennent le temps de se rencontrer ici.",
        "next": "lily"
      },
      "lily": {
        "speaker": "lily",
        "text": "Et qu'on découvre des choses différentes sans devoir tout aimer.",
        "next": "choice"
      },
      "choice": {
        "speaker": "narrator",
        "text": "Comment souhaitez-vous participer ?",
        "choices": [
          {
            "id": "join",
            "text": "Écouter chacun parler de ce qui l'inspire.",
            "next": "join"
          },
          {
            "id": "quiet",
            "text": "Je préfère observer un peu.",
            "next": "quiet"
          }
        ]
      },
      "join": {
        "speaker": "raven",
        "text": "C'est agréable de voir tout ce que Lunéa peut faire naître.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.horizon-meetings.attended"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "city-horizon-meetings",
            "category": "moment",
            "value": "shared-festival",
            "tone": "neutral",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "city-horizon-meetings",
            "category": "moment",
            "value": "shared-festival",
            "tone": "neutral",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "city-horizon-meetings",
            "category": "moment",
            "value": "shared-festival",
            "tone": "neutral",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "city-horizon-meetings",
            "category": "moment",
            "value": "shared-festival",
            "tone": "neutral",
            "source": "experienced"
          }
        ]
      },
      "quiet": {
        "speaker": "raven",
        "text": "On peut aussi regarder les œuvres tranquillement.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.horizon-meetings.attended"
          }
        ]
      }
    }
  },
  {
    "id": "city.night-promises.known",
    "title": "Nuit des Promesses",
    "kind": "event",
    "cityEvent": "night-promises",
    "partner": null,
    "participants": [
      "raven",
      "lily"
    ],
    "locations": [
      "belvedere"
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
        "type": "city",
        "event": "night-promises"
      },
      {
        "type": "met",
        "actor": "raven"
      },
      {
        "type": "met",
        "actor": "lily"
      }
    ],
    "priority": 20,
    "repeat": "cooldown",
    "cooldown": 1460,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven et Lily se tiennent un peu à l'écart, face aux lumières de la baie.",
        "next": "a"
      },
      "a": {
        "speaker": "raven",
        "text": "Je préfère les promesses qu'on peut tenir. Pas celles qu'on prononce pour faire joli.",
        "next": "b"
      },
      "b": {
        "speaker": "lily",
        "text": "On peut en écrire une pour soi. Et personne n'est obligé de la lire.",
        "next": "choice"
      },
      "choice": {
        "speaker": "narrator",
        "text": "Comment souhaitez-vous participer ?",
        "choices": [
          {
            "id": "join",
            "text": "Écrire une promesse pour moi, sans la partager.",
            "next": "join"
          },
          {
            "id": "quiet",
            "text": "Je préfère observer un peu.",
            "next": "quiet"
          }
        ]
      },
      "join": {
        "speaker": "lily",
        "text": "Elle vous appartient. Gardez-la si vous en avez envie.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.night-promises.attended"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "city-night-promises",
            "category": "moment",
            "value": "shared-festival",
            "tone": "neutral",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "city-night-promises",
            "category": "moment",
            "value": "shared-festival",
            "tone": "neutral",
            "source": "experienced"
          }
        ]
      },
      "quiet": {
        "speaker": "lily",
        "text": "Bien sûr. On n'a pas besoin d'écrire quoi que ce soit.",
        "end": true,
        "effects": [
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.night-promises.attended"
          }
        ]
      }
    }
  },
  {
    "id": "city.portraits-opening.first",
    "title": "Les Visages de Lunéa — ouverture",
    "kind": "event",
    "cityEvent": "portraits-opening",
    "partner": null,
    "participants": [
      "esteban"
    ],
    "locations": [
      "gallery"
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
        "type": "city",
        "event": "portraits-opening"
      },
      {
        "type": "notMet",
        "actor": "esteban"
      }
    ],
    "priority": 20,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Les portraits des habitants de Lunéa sont accrochés à la galerie. Chaque tirage est accompagné d'un court texte.",
        "next": "hello"
      },
      "hello": {
        "speaker": "esteban",
        "text": "Bonjour. Je suis Esteban Valdés, le photographe de cette exposition. Prenez le temps de regarder les images.",
        "choices": [
          {
            "id": "support",
            "text": "Félicitations pour ce projet.",
            "next": "support"
          },
          {
            "id": "observe",
            "text": "Merci. Je vais découvrir tranquillement.",
            "next": "observe"
          }
        ]
      },
      "support": {
        "speaker": "esteban",
        "text": "Merci. Si vous avez le temps, regardez le dernier tirage. Je l’ai accroché à la dernière minute, au moment où j’ai cessé d’hésiter.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "esteban"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.esteban.project"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.esteban.stage-3"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.portraits-opening.attended"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "city-portraits-opening",
            "category": "moment",
            "value": "congratulated",
            "tone": "neutral",
            "source": "experienced"
          }
        ]
      },
      "observe": {
        "speaker": "esteban",
        "text": "Faites le tour à votre rythme. Les portraits près de la porte changent presque de couleur quand le jour baisse.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "esteban"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.esteban.project"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.esteban.stage-3"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.portraits-opening.attended"
          }
        ]
      }
    }
  },
  {
    "id": "city.portraits-opening.known",
    "title": "Les Visages de Lunéa — ouverture",
    "kind": "event",
    "cityEvent": "portraits-opening",
    "partner": null,
    "participants": [
      "esteban"
    ],
    "locations": [
      "gallery"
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
        "type": "city",
        "event": "portraits-opening"
      },
      {
        "type": "met",
        "actor": "esteban"
      }
    ],
    "priority": 20,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Les portraits des habitants de Lunéa sont accrochés à la galerie. Chaque tirage est accompagné d'un court texte.",
        "next": "hello"
      },
      "hello": {
        "speaker": "esteban",
        "text": "Je suis heureux que vous soyez là. Les portraits ont enfin trouvé leur place.",
        "choices": [
          {
            "id": "support",
            "text": "Félicitations pour ce projet.",
            "next": "support"
          },
          {
            "id": "observe",
            "text": "Merci. Je vais découvrir tranquillement.",
            "next": "observe"
          }
        ]
      },
      "support": {
        "speaker": "esteban",
        "text": "Merci. Si vous avez le temps, regardez le dernier tirage. Je l’ai accroché à la dernière minute, au moment où j’ai cessé d’hésiter.",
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
            "fact": "arc.esteban.stage-3"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.portraits-opening.attended"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "city-portraits-opening",
            "category": "moment",
            "value": "congratulated",
            "tone": "neutral",
            "source": "experienced"
          }
        ]
      },
      "observe": {
        "speaker": "esteban",
        "text": "Faites le tour à votre rythme. Les portraits près de la porte changent presque de couleur quand le jour baisse.",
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
            "fact": "arc.esteban.stage-3"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.portraits-opening.attended"
          }
        ]
      }
    }
  },
  {
    "id": "city.raven-opening.first",
    "title": "Les Nuits du Raven — ouverture",
    "kind": "event",
    "cityEvent": "raven-opening",
    "partner": null,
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
        "type": "city",
        "event": "raven-opening"
      },
      {
        "type": "notMet",
        "actor": "raven"
      }
    ],
    "priority": 20,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "The Raven accueille les premiers groupes de sa nouvelle programmation. Le public écoute les premières notes.",
        "next": "hello"
      },
      "hello": {
        "speaker": "raven",
        "text": "Bonsoir. Raven, je tiens cet endroit. Bienvenue pour cette première soirée.",
        "choices": [
          {
            "id": "support",
            "text": "Félicitations pour ce projet.",
            "next": "support"
          },
          {
            "id": "observe",
            "text": "Merci. Je vais découvrir tranquillement.",
            "next": "observe"
          }
        ]
      },
      "support": {
        "speaker": "raven",
        "text": "Alors je transmets au groupe. Ils étaient persuadés qu’on leur demanderait de jouer plus bas dès le premier morceau.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "raven"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.raven.project"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.raven.stage-3"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.raven-opening.attended"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "city-raven-opening",
            "category": "moment",
            "value": "congratulated",
            "tone": "neutral",
            "source": "experienced"
          }
        ]
      },
      "observe": {
        "speaker": "raven",
        "text": "Passez du côté gauche de la scène, on entend mieux la basse. Si ça ne vous plaît pas, je ne vous ai rien dit.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "raven"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.raven.project"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "arc.raven.stage-3"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.raven-opening.attended"
          }
        ]
      }
    }
  },
  {
    "id": "city.raven-opening.known",
    "title": "Les Nuits du Raven — ouverture",
    "kind": "event",
    "cityEvent": "raven-opening",
    "partner": null,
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
        "type": "city",
        "event": "raven-opening"
      },
      {
        "type": "met",
        "actor": "raven"
      }
    ],
    "priority": 20,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "The Raven accueille les premiers groupes de sa nouvelle programmation. Le public écoute les premières notes.",
        "next": "hello"
      },
      "hello": {
        "speaker": "raven",
        "text": "Vous voilà ! La programmation est enfin lancée. Ça fait plaisir de voir les musiciens sur scène.",
        "choices": [
          {
            "id": "support",
            "text": "Félicitations pour ce projet.",
            "next": "support"
          },
          {
            "id": "observe",
            "text": "Merci. Je vais découvrir tranquillement.",
            "next": "observe"
          }
        ]
      },
      "support": {
        "speaker": "raven",
        "text": "Alors je transmets au groupe. Ils étaient persuadés qu’on leur demanderait de jouer plus bas dès le premier morceau.",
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
            "fact": "arc.raven.stage-3"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.raven-opening.attended"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "city-raven-opening",
            "category": "moment",
            "value": "congratulated",
            "tone": "neutral",
            "source": "experienced"
          }
        ]
      },
      "observe": {
        "speaker": "raven",
        "text": "Passez du côté gauche de la scène, on entend mieux la basse. Si ça ne vous plaît pas, je ne vous ai rien dit.",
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
            "fact": "arc.raven.stage-3"
          },
          {
            "type": "learn",
            "actor": "player",
            "fact": "city.raven-opening.attended"
          }
        ]
      }
    }
  }
];
