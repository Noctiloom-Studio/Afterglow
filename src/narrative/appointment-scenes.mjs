// 12-07 — authored appointment scenes, assembled with previous catalogues.
export const appointmentScenes = [
  {
    "id": "date.photo-walk.friendly",
    "title": "Photographier le littoral",
    "kind": "date",
    "activity": "photo-walk",
    "purpose": "friendly",
    "interaction": "neutral",
    "partner": "esteban",
    "participants": [
      "esteban"
    ],
    "locations": [
      "beach"
    ],
    "periods": [
      0,
      1
    ],
    "repeat": "cooldown",
    "cooldown": 1,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Esteban range son appareil pour marcher à votre rythme.",
        "next": "hello"
      },
      "hello": {
        "speaker": "esteban",
        "text": "La lumière est belle aujourd'hui. Vous préférez regarder les détails ou simplement profiter de la promenade ?",
        "choices": [
          {
            "id": "talk",
            "text": "Parlons un peu de ce qui nous entoure.",
            "next": "talk"
          },
          {
            "id": "quiet",
            "text": "Profitons simplement de ce moment.",
            "next": "quiet"
          }
        ]
      },
      "talk": {
        "speaker": "esteban",
        "text": "J'aime bien ce que vous avez remarqué. Je n'aurais pas regardé cet endroit de la même façon.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-photo-walk",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "quiet": {
        "speaker": "esteban",
        "text": "Alors laissons l'appareil dans le sac un moment.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-photo-walk",
            "category": "moment",
            "value": "shared-quiet",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      }
    }
  },
  {
    "id": "date.photo-walk.romantic",
    "title": "Photographier le littoral",
    "kind": "date",
    "activity": "photo-walk",
    "purpose": "romantic",
    "interaction": "romantic",
    "partner": "esteban",
    "participants": [
      "esteban"
    ],
    "locations": [
      "beach"
    ],
    "periods": [
      0,
      1
    ],
    "repeat": "cooldown",
    "cooldown": 1,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Esteban range son appareil pour marcher à votre rythme.",
        "next": "setup"
      },
      "hello": {
        "speaker": "esteban",
        "text": "J’avais prévu de vous montrer la dernière lumière sur les vitres. Si vous avez déjà trouvé mieux, je vous suis.",
        "choices": [
          {
            "id": "talk",
            "text": "On pourrait chercher ensemble un endroit où revenir.",
            "next": "talk-reply"
          },
          {
            "id": "quiet",
            "text": "Je préfère qu’on marche encore un peu, tranquillement.",
            "next": "quiet-reply"
          },
          {
            "id": "share",
            "text": "J’ai passé du temps à chercher un endroit où j’aurais envie de rester. Toi, tu en as trouvé un ?",
            "next": "share-reply"
          }
        ]
      },
      "talk": {
        "speaker": "esteban",
        "text": "Là, près de ce banc ? D’accord. Je viendrai sans regarder la météo.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-photo-walk",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "quiet": {
        "speaker": "esteban",
        "text": "Si on se perd, tant mieux. J’aime bien pouvoir marcher avec vous sans me demander ce que je vais en rapporter.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-photo-walk",
            "category": "moment",
            "value": "shared-quiet",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "setup": {
        "speaker": "esteban",
        "text": "J’ai laissé l’appareil dans son étui. Pour cette promenade, j’aimerais que vous puissiez voir ce que je regarde quand je ne travaille pas.",
        "next": "hello"
      },
      "talk-reply": {
        "speaker": "esteban",
        "text": "Promis, je peux prendre un chemin que je n’ai pas repéré. J’ai même envie que vous le choisissiez.",
        "next": "talk"
      },
      "quiet-reply": {
        "speaker": "esteban",
        "text": "Bien sûr. Je ralentis. Au retour, on verra l’ombre des maisons reculer dans l’autre sens.",
        "next": "quiet"
      },
      "share": {
        "speaker": "esteban",
        "text": "J’aimerais pouvoir dire ça aussi. Il faut que je pense davantage à prendre des nouvelles en chemin.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-photo-walk",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "date-disclosure",
            "category": "preference",
            "value": "roots",
            "tone": "neutral",
            "source": "told"
          }
        ]
      },
      "share-reply": {
        "speaker": "esteban",
        "text": "Je ne le savais pas encore sur le moment. Quand je repartais d’ici enfant, la baie me paraissait encore tout près après plusieurs heures de route.",
        "next": "share-followup"
      },
      "share-followup": {
        "speaker": "esteban",
        "text": "Aujourd’hui, je sais quand un endroit me manque. Je ne l’avais jamais vraiment dit à voix haute.",
        "choices": [
          {
            "id": "a",
            "text": "Je garde mes attaches même quand je pars loin.",
            "next": "share"
          },
          {
            "id": "b",
            "text": "Pour moi, je sais que je suis chez moi quand j’ai quelqu’un à retrouver.",
            "next": "share-other"
          }
        ]
      },
      "share-other": {
        "speaker": "esteban",
        "text": "J’ai envie de faire partie des gens qui comptent dans ce sens-là. Il faudra qu’on se laisse le temps.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-photo-walk",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "date-disclosure",
            "category": "preference",
            "value": "roots",
            "tone": "neutral",
            "source": "told"
          }
        ]
      }
    }
  },
  {
    "id": "date.seaside-break.friendly",
    "title": "Une pause au bord de l'eau",
    "kind": "date",
    "activity": "seaside-break",
    "purpose": "friendly",
    "interaction": "neutral",
    "partner": "noah",
    "participants": [
      "noah"
    ],
    "locations": [
      "beach"
    ],
    "periods": [
      1,
      2
    ],
    "repeat": "cooldown",
    "cooldown": 1,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Noah arrive sans tablier, les mains libres.",
        "next": "hello"
      },
      "hello": {
        "speaker": "noah",
        "text": "Ça fait du bien de ne pas entendre la machine à café. On marche un peu ?",
        "choices": [
          {
            "id": "talk",
            "text": "Parlons un peu de ce qui nous entoure.",
            "next": "talk"
          },
          {
            "id": "quiet",
            "text": "Profitons simplement de ce moment.",
            "next": "quiet"
          }
        ]
      },
      "talk": {
        "speaker": "noah",
        "text": "C'est agréable de parler d'autre chose que du travail.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "appointment-seaside-break",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "quiet": {
        "speaker": "noah",
        "text": "On peut aussi marcher sans parler. Ça me convient.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "appointment-seaside-break",
            "category": "moment",
            "value": "shared-quiet",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      }
    }
  },
  {
    "id": "date.seaside-break.romantic",
    "title": "Une pause au bord de l'eau",
    "kind": "date",
    "activity": "seaside-break",
    "purpose": "romantic",
    "interaction": "romantic",
    "partner": "noah",
    "participants": [
      "noah"
    ],
    "locations": [
      "beach"
    ],
    "periods": [
      1,
      2
    ],
    "repeat": "cooldown",
    "cooldown": 1,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Noah arrive sans tablier, les mains libres.",
        "next": "setup"
      },
      "hello": {
        "speaker": "noah",
        "text": "J’aime descendre jusqu’à l’eau après le service. Aujourd’hui, j’ai demandé de l’aide pour fermer à l’heure. J’avais envie de venir ici sans être en retard.",
        "choices": [
          {
            "id": "talk",
            "text": "On regarde ce que tu as apporté et on partage ?",
            "next": "talk-reply"
          },
          {
            "id": "quiet",
            "text": "Je profiterais bien du paysage avant de manger.",
            "next": "quiet-reply"
          },
          {
            "id": "share",
            "text": "Quand j’apprécie vraiment quelqu’un, j’ai du mal à demander du temps pour moi.",
            "next": "share-reply"
          }
        ]
      },
      "talk": {
        "speaker": "noah",
        "text": "Ça me plaît de vous le faire goûter ici. Je passe trop de temps à attendre qu’on ait fini pour demander si c’était bon.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "appointment-seaside-break",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "quiet": {
        "speaker": "noah",
        "text": "Regardez, le premier bateau a déjà allumé ses feux. On peut attendre le deuxième si vous voulez.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "appointment-seaside-break",
            "category": "moment",
            "value": "shared-quiet",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "setup": {
        "speaker": "noah",
        "text": "Le sac paraît lourd car j’ai emporté de quoi goûter. J’ai aussi pensé qu’on pourrait décider en marchant de ce qui nous fait envie.",
        "next": "hello"
      },
      "talk-reply": {
        "speaker": "noah",
        "text": "Volontiers. J’ai coupé le gâteau de travers. La plus grosse moitié est pour la personne qui s’en aperçoit.",
        "next": "talk"
      },
      "quiet-reply": {
        "speaker": "noah",
        "text": "On peut prendre nos chaises imaginaires et s’asseoir sur le sable. Je crois que j’ai surtout apporté le sac pour me donner une contenance.",
        "next": "quiet"
      },
      "share": {
        "speaker": "noah",
        "text": "On peut se le dire simplement quand ça arrive. Si je te propose une promenade, tu as le droit de vouloir la faire toi-même.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "appointment-seaside-break",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "date-disclosure",
            "category": "preference",
            "value": "alone-time",
            "tone": "neutral",
            "source": "told"
          }
        ]
      },
      "share-reply": {
        "speaker": "noah",
        "text": "Je comprends ce que tu veux dire. Il m’a fallu du temps pour oser dire que je voulais garder un soir libre avant de le remplir de quelque chose.",
        "next": "share-followup"
      },
      "share-followup": {
        "speaker": "noah",
        "text": "Si on a besoin d’un soir chacun, on peut en parler pendant qu’on a encore envie de se revoir.",
        "choices": [
          {
            "id": "a",
            "text": "J’ai besoin d’un soir de libre de temps en temps.",
            "next": "share"
          },
          {
            "id": "b",
            "text": "J’ai surtout besoin de pouvoir dire que je suis fatigué sans inquiéter l’autre.",
            "next": "share-other"
          }
        ]
      },
      "share-other": {
        "speaker": "noah",
        "text": "Je comprends. Si tu me dis que tu as besoin de repos, je te croirai. On se retrouvera quand tu auras récupéré.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "appointment-seaside-break",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "date-disclosure",
            "category": "preference",
            "value": "alone-time",
            "tone": "neutral",
            "source": "told"
          }
        ]
      }
    }
  },
  {
    "id": "date.reading-walk.friendly",
    "title": "Une promenade littéraire",
    "kind": "date",
    "activity": "reading-walk",
    "purpose": "friendly",
    "interaction": "neutral",
    "partner": "lily",
    "participants": [
      "lily"
    ],
    "locations": [
      "beach"
    ],
    "periods": [
      1,
      2
    ],
    "repeat": "cooldown",
    "cooldown": 1,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Lily tient un livre sous le bras mais le garde fermé.",
        "next": "hello"
      },
      "hello": {
        "speaker": "lily",
        "text": "Vous trouvez aussi que certains endroits donnent envie d'inventer une histoire ?",
        "choices": [
          {
            "id": "talk",
            "text": "Parlons un peu de ce qui nous entoure.",
            "next": "talk"
          },
          {
            "id": "quiet",
            "text": "Profitons simplement de ce moment.",
            "next": "quiet"
          }
        ]
      },
      "talk": {
        "speaker": "lily",
        "text": "J'aime cette façon de voir les choses. On pourrait imaginer la suite.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "appointment-reading-walk",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "quiet": {
        "speaker": "lily",
        "text": "Oui, le bruit des vagues suffit parfois.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "appointment-reading-walk",
            "category": "moment",
            "value": "shared-quiet",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      }
    }
  },
  {
    "id": "date.reading-walk.romantic",
    "title": "Une promenade littéraire",
    "kind": "date",
    "activity": "reading-walk",
    "purpose": "romantic",
    "interaction": "romantic",
    "partner": "lily",
    "participants": [
      "lily"
    ],
    "locations": [
      "beach"
    ],
    "periods": [
      1,
      2
    ],
    "repeat": "cooldown",
    "cooldown": 1,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Lily tient un livre sous le bras mais le garde fermé.",
        "next": "setup"
      },
      "hello": {
        "speaker": "lily",
        "text": "J’ai répété une question en marchant, puis j’ai oublié laquelle en te voyant. Il y avait une barque qui grinçait exactement au bon moment.",
        "choices": [
          {
            "id": "talk",
            "text": "J’aimerais savoir ce que tu aurais eu envie de me demander.",
            "next": "talk-reply"
          },
          {
            "id": "quiet",
            "text": "On peut laisser la question revenir toute seule.",
            "next": "quiet-reply"
          },
          {
            "id": "share",
            "text": "Je me rappelle souvent d’un lieu à cause de la personne avec qui j’y étais.",
            "next": "share-reply"
          }
        ]
      },
      "talk": {
        "speaker": "lily",
        "text": "Maintenant, je choisirais peut-être le moment où j’ai perdu ma question. Il me plaît, ce silence avant de se reconnaître.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "appointment-reading-walk",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "quiet": {
        "speaker": "lily",
        "text": "J’aurais du mal à raconter ça à quelqu’un qui n’était pas là. Ça me donne envie d’en garder une phrase, rien que pour moi.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "appointment-reading-walk",
            "category": "moment",
            "value": "shared-quiet",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "setup": {
        "speaker": "lily",
        "text": "J’ai apporté un livre sans marque-page. J’ai eu envie de voir si je pouvais revenir ici sans avoir une citation toute prête.",
        "next": "hello"
      },
      "talk-reply": {
        "speaker": "lily",
        "text": "Je crois que c’était : qu’est-ce que tu aurais envie de garder de cette journée ? Je ne savais pas très bien comment le dire sans avoir l’air de la terminer.",
        "next": "talk"
      },
      "quiet-reply": {
        "speaker": "lily",
        "text": "D’accord. On peut écouter encore un peu la barque. Si quelqu’un nous entend, on dira que c’était du temps très bien employé.",
        "next": "quiet"
      },
      "share": {
        "speaker": "lily",
        "text": "Je peux t’en laisser la première phrase. On verra plus tard si je me souviens de la même façon que toi.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "appointment-reading-walk",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "date-disclosure",
            "category": "preference",
            "value": "shared-places",
            "tone": "neutral",
            "source": "told"
          }
        ]
      },
      "share-reply": {
        "speaker": "lily",
        "text": "Je comprends. Je cherchais le meilleur point de vue pour ce soir et je n’ai même pas vérifié où le soleil se couchait en arrivant.",
        "next": "share-followup"
      },
      "share-followup": {
        "speaker": "lily",
        "text": "Je saurai quand même très bien vous dire de quel bout de la plage je parle.",
        "choices": [
          {
            "id": "a",
            "text": "Je garde ces souvenirs par écrit.",
            "next": "share"
          },
          {
            "id": "b",
            "text": "Je préfère laisser les souvenirs revenir d’eux-mêmes.",
            "next": "share-other"
          }
        ]
      },
      "share-other": {
        "speaker": "lily",
        "text": "Alors je te laisserai les retrouver. J’aime ce que tu remarques quand je n’ai pas encore eu le temps de te raconter ma version.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "appointment-reading-walk",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "lily",
            "subject": "player",
            "key": "date-disclosure",
            "category": "preference",
            "value": "shared-places",
            "tone": "neutral",
            "source": "told"
          }
        ]
      }
    }
  },
  {
    "id": "date.sunset-raven.friendly",
    "title": "Une promenade loin du bar",
    "kind": "date",
    "activity": "sunset-raven",
    "purpose": "friendly",
    "interaction": "neutral",
    "partner": "raven",
    "participants": [
      "raven"
    ],
    "locations": [
      "beach"
    ],
    "periods": [
      1,
      2
    ],
    "repeat": "cooldown",
    "cooldown": 1,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven arrive sans avoir à surveiller le comptoir.",
        "next": "hello"
      },
      "hello": {
        "speaker": "raven",
        "text": "Pas de commandes, pas de verres à ranger. Ça change. Vous voulez marcher ou vous poser ?",
        "choices": [
          {
            "id": "talk",
            "text": "Parlons un peu de ce qui nous entoure.",
            "next": "talk"
          },
          {
            "id": "quiet",
            "text": "Profitons simplement de ce moment.",
            "next": "quiet"
          }
        ]
      },
      "talk": {
        "speaker": "raven",
        "text": "Ça me plaît. On change d'air un peu.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-sunset-raven",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "quiet": {
        "speaker": "raven",
        "text": "Bonne idée. Pas besoin de remplir chaque minute.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-sunset-raven",
            "category": "moment",
            "value": "shared-quiet",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      }
    }
  },
  {
    "id": "date.sunset-raven.romantic",
    "title": "Une promenade loin du bar",
    "kind": "date",
    "activity": "sunset-raven",
    "purpose": "romantic",
    "interaction": "romantic",
    "partner": "raven",
    "participants": [
      "raven"
    ],
    "locations": [
      "beach"
    ],
    "periods": [
      1,
      2
    ],
    "repeat": "cooldown",
    "cooldown": 1,
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven arrive sans avoir à surveiller le comptoir.",
        "next": "setup"
      },
      "hello": {
        "speaker": "raven",
        "text": "Ça m’a fait bizarre de prendre cette rue sans avoir une caisse à fermer. Pour une fois, j’ai envie de voir où on en arrive sans regarder l’heure.",
        "choices": [
          {
            "id": "talk",
            "text": "J’aime les sorties où on peut changer d’avis en chemin.",
            "next": "talk-reply"
          },
          {
            "id": "quiet",
            "text": "J’ai envie qu’on s’assoie et qu’on regarde la mer.",
            "next": "quiet-reply"
          },
          {
            "id": "share",
            "text": "Je vais te confier quelque chose : j’ai eu le trac avant de venir.",
            "next": "share-reply"
          }
        ]
      },
      "talk": {
        "speaker": "raven",
        "text": "Le muret me plaît. On peut s’y poser ? Je peux enfin entendre ce que tu dis à moins de deux mètres.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-sunset-raven",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "quiet": {
        "speaker": "raven",
        "text": "Je pensais que le silence me gênerait. Là, je pourrais rester un bon moment.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-sunset-raven",
            "category": "moment",
            "value": "shared-quiet",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "setup": {
        "speaker": "raven",
        "text": "J’ai laissé les clés à mon équipe. Je les ai vérifiées deux fois dans ma poche avant de comprendre que j’étais libre.",
        "next": "hello"
      },
      "talk-reply": {
        "speaker": "raven",
        "text": "Très bien. J’avais élaboré un plan en deux points : marcher, puis jeter mon plan. On a déjà bien avancé.",
        "next": "talk"
      },
      "quiet-reply": {
        "speaker": "raven",
        "text": "Je prends le côté vent. J’ai la veste pour ça. Et si je me plains, je saurai à qui m’en prendre.",
        "next": "quiet"
      },
      "share": {
        "speaker": "raven",
        "text": "Alors je garde ma blague sur la veste pour la prochaine sortie. Elle gagnera à avoir un peu de recul.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-sunset-raven",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "date-disclosure",
            "category": "preference",
            "value": "date-nerves",
            "tone": "neutral",
            "source": "told"
          }
        ]
      },
      "share-reply": {
        "speaker": "raven",
        "text": "Attends. Ça me soulage de l’entendre. J’ai changé de veste trois fois et je n’ai trouvé personne à qui raconter ça.",
        "next": "share-followup"
      },
      "share-followup": {
        "speaker": "raven",
        "text": "La prochaine fois, on pourra simplement se dire qu’on a le trac. Je viendrai quand même.",
        "choices": [
          {
            "id": "a",
            "text": "Je me détends quand on peut rire ensemble.",
            "next": "share"
          },
          {
            "id": "b",
            "text": "Je suis à l’aise quand je sais que je peux te dire ce que je ressens.",
            "next": "share-other"
          }
        ]
      },
      "share-other": {
        "speaker": "raven",
        "text": "Tu peux commencer même si c’est maladroit. Je viens de te parler de ma veste trois fois, tu vois ce que ça donne.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-sunset-raven",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "date-disclosure",
            "category": "preference",
            "value": "date-nerves",
            "tone": "neutral",
            "source": "told"
          }
        ]
      }
    }
  },
  {
    "id": "date.quiet-coffee.first",
    "title": "Un café hors du service",
    "kind": "date",
    "activity": "quiet-coffee",
    "purpose": "friendly",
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
      0,
      1
    ],
    "repeat": "once",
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
        "text": "Raven vous retrouve devant le café. Le gérant vous accueille au comptoir.",
        "next": "host"
      },
      "host": {
        "speaker": "noah",
        "text": "Raven, bonjour ! Et bienvenue au Café Littoral. Je suis Noah.",
        "next": "raven"
      },
      "raven": {
        "speaker": "raven",
        "text": "Une pause café, sans parler boulot. Ça vous va ?",
        "choices": [
          {
            "id": "share",
            "text": "Prenons un café ensemble si Noah est libre.",
            "next": "share"
          },
          {
            "id": "quiet",
            "text": "Je préfère un moment tranquille avec toi.",
            "next": "quiet"
          }
        ]
      },
      "share": {
        "speaker": "noah",
        "text": "Je vous installe. Je passerai vous saluer si le service me le permet.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "noah"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-quiet-coffee",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "appointment-quiet-coffee",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "observed"
          }
        ]
      },
      "quiet": {
        "speaker": "raven",
        "text": "D'accord, on s'installe près de la fenêtre.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "noah"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-quiet-coffee",
            "category": "moment",
            "value": "shared-quiet",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      }
    }
  },
  {
    "id": "date.quiet-coffee.known",
    "title": "Un café hors du service",
    "kind": "date",
    "activity": "quiet-coffee",
    "purpose": "friendly",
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
      0,
      1
    ],
    "repeat": "cooldown",
    "cooldown": 1,
    "requires": [
      {
        "type": "met",
        "actor": "noah"
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven vous retrouve devant le café. Noah vous accueille au comptoir.",
        "next": "host"
      },
      "host": {
        "speaker": "noah",
        "text": "Raven ! Bonjour à tous les deux. Je vous laisse choisir une table.",
        "next": "raven"
      },
      "raven": {
        "speaker": "raven",
        "text": "Une pause café, sans parler boulot. Ça vous va ?",
        "choices": [
          {
            "id": "share",
            "text": "Prenons un café ensemble si Noah est libre.",
            "next": "share"
          },
          {
            "id": "quiet",
            "text": "Je préfère un moment tranquille avec toi.",
            "next": "quiet"
          }
        ]
      },
      "share": {
        "speaker": "noah",
        "text": "Je vous installe. Je passerai vous saluer si le service me le permet.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-quiet-coffee",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "noah",
            "subject": "player",
            "key": "appointment-quiet-coffee",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "observed"
          }
        ]
      },
      "quiet": {
        "speaker": "raven",
        "text": "D'accord, on s'installe près de la fenêtre.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-quiet-coffee",
            "category": "moment",
            "value": "shared-quiet",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      }
    }
  },
  {
    "id": "date.studio-visit.first",
    "title": "Découvrir les tirages de l'atelier",
    "kind": "date",
    "activity": "studio-visit",
    "purpose": "friendly",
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
      0,
      1,
      2
    ],
    "repeat": "once",
    "requires": [
      {
        "type": "notMet",
        "actor": "esteban"
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven s'arrête devant les tirages. Le photographe vient vous accueillir.",
        "next": "host"
      },
      "host": {
        "speaker": "esteban",
        "text": "Raven ! Et qui t'accompagne ? Moi, c'est Esteban. Bienvenue à l'atelier.",
        "next": "raven"
      },
      "raven": {
        "speaker": "raven",
        "text": "On peut prendre le temps de regarder, ou juste discuter un peu.",
        "choices": [
          {
            "id": "share",
            "text": "Regardons les tirages ensemble.",
            "next": "share"
          },
          {
            "id": "quiet",
            "text": "Je préfère un moment tranquille avec toi.",
            "next": "quiet"
          },
          {
            "id": "ask",
            "text": "Une photo de nous deux, si tout le monde est d'accord ?",
            "next": "ask"
          }
        ]
      },
      "share": {
        "speaker": "esteban",
        "text": "Avec plaisir. Je vous montre les tirages près de la porte.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "esteban"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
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
            "category": "moment",
            "value": "shared-art",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "quiet": {
        "speaker": "raven",
        "text": "D'accord. On pourra revenir voir les photos une autre fois.",
        "end": true,
        "effects": [
          {
            "type": "meet",
            "actor": "esteban"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-quiet",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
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
            "category": "moment",
            "value": "time-with-raven",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "ask": {
        "speaker": "raven",
        "text": "Pourquoi pas ? Mais on regarde le résultat avant de décider si on la garde.",
        "next": "ask-end"
      },
      "ask-end": {
        "speaker": "esteban",
        "text": "Bien sûr. Je vous montrerai le cadrage d'abord. Pas de photo conservée ni publiée sans votre accord.",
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
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      }
    }
  },
  {
    "id": "date.studio-visit.known",
    "title": "Découvrir les tirages de l'atelier",
    "kind": "date",
    "activity": "studio-visit",
    "purpose": "friendly",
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
      0,
      1,
      2
    ],
    "repeat": "cooldown",
    "cooldown": 1,
    "requires": [
      {
        "type": "met",
        "actor": "esteban"
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven s'arrête devant les tirages. Esteban vient vous accueillir.",
        "next": "host"
      },
      "host": {
        "speaker": "esteban",
        "text": "Raven, bonjour ! Et vous voilà aussi. Vous voulez regarder les tirages ?",
        "next": "raven"
      },
      "raven": {
        "speaker": "raven",
        "text": "On peut prendre le temps de regarder, ou juste discuter un peu.",
        "choices": [
          {
            "id": "share",
            "text": "Regardons les tirages ensemble.",
            "next": "share"
          },
          {
            "id": "quiet",
            "text": "Je préfère un moment tranquille avec toi.",
            "next": "quiet"
          },
          {
            "id": "ask",
            "text": "Une photo de nous deux, si tout le monde est d'accord ?",
            "next": "ask"
          }
        ]
      },
      "share": {
        "speaker": "esteban",
        "text": "Avec plaisir. Je vous montre les tirages près de la porte.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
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
            "category": "moment",
            "value": "shared-art",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "quiet": {
        "speaker": "raven",
        "text": "D'accord. On pourra revenir voir les photos une autre fois.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-quiet",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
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
            "category": "moment",
            "value": "time-with-raven",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "ask": {
        "speaker": "raven",
        "text": "Pourquoi pas ? Mais on regarde le résultat avant de décider si on la garde.",
        "next": "ask-end"
      },
      "ask-end": {
        "speaker": "esteban",
        "text": "Bien sûr. Je vous montrerai le cadrage d'abord. Pas de photo conservée ni publiée sans votre accord.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      }
    }
  },
  {
    "id": "date.studio-visit.expected",
    "title": "Découvrir les tirages de l'atelier",
    "kind": "date",
    "activity": "studio-visit",
    "purpose": "friendly",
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
      0,
      1,
      2
    ],
    "repeat": "cooldown",
    "cooldown": 1,
    "requires": [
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
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven s'arrête devant les tirages. Esteban vient vous accueillir.",
        "next": "host"
      },
      "host": {
        "speaker": "esteban",
        "text": "Ah, vous voilà. Je pensais qu'on regarderait les tirages tous les deux, comme prévu. Je n'avais pas compris que Raven vous accompagnait.",
        "next": "raven"
      },
      "raven": {
        "speaker": "raven",
        "text": "On peut repasser si vous aviez prévu autre chose. Qu'est-ce qui vous ferait plaisir ?",
        "choices": [
          {
            "id": "share",
            "text": "Regardons les tirages ensemble.",
            "next": "share"
          },
          {
            "id": "quiet",
            "text": "Je préfère un moment tranquille avec toi.",
            "next": "quiet"
          },
          {
            "id": "ask",
            "text": "Une photo de nous deux, si tout le monde est d'accord ?",
            "next": "ask"
          }
        ]
      },
      "share": {
        "speaker": "esteban",
        "text": "D'accord. Regardons-les ensemble aujourd'hui. Nous pourrons reprendre notre échange une autre fois.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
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
            "category": "moment",
            "value": "shared-art",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "quiet": {
        "speaker": "raven",
        "text": "D'accord, on te laisse travailler, Esteban.",
        "next": "quiet-end"
      },
      "ask": {
        "speaker": "raven",
        "text": "Pourquoi pas ? Mais on regarde le résultat avant de décider si on la garde.",
        "next": "ask-end"
      },
      "ask-end": {
        "speaker": "esteban",
        "text": "Bien sûr. Je vous montrerai le cadrage d'abord. Pas de photo conservée ni publiée sans votre accord.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "quiet-end": {
        "speaker": "esteban",
        "text": "D'accord. Je vous laisse votre moment. On reparlera des tirages une prochaine fois.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-quiet",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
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
            "category": "moment",
            "value": "time-with-raven",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      }
    },
    "priority": 20
  },
  {
    "id": "date.studio-visit.interested",
    "title": "Découvrir les tirages de l'atelier",
    "kind": "date",
    "activity": "studio-visit",
    "purpose": "friendly",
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
      0,
      1,
      2
    ],
    "repeat": "cooldown",
    "cooldown": 1,
    "requires": [
      {
        "type": "met",
        "actor": "esteban"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "intent",
        "side": "npc",
        "value": "romantic"
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven s'arrête devant les tirages. Esteban vient vous accueillir.",
        "next": "host"
      },
      "host": {
        "speaker": "esteban",
        "text": "Raven, bonjour. Je suis content de vous revoir aussi. J'avoue que je ne m'attendais pas à vous voir arriver ensemble.",
        "next": "raven"
      },
      "raven": {
        "speaker": "raven",
        "text": "Eh bien, nous sommes là pour les photos. À moins que vous ayez une autre idée ?",
        "choices": [
          {
            "id": "share",
            "text": "Regardons les tirages ensemble.",
            "next": "share"
          },
          {
            "id": "quiet",
            "text": "Je préfère un moment tranquille avec toi.",
            "next": "quiet"
          },
          {
            "id": "ask",
            "text": "Une photo de nous deux, si tout le monde est d'accord ?",
            "next": "ask"
          }
        ]
      },
      "share": {
        "speaker": "esteban",
        "text": "Avec plaisir. Je vous montre ma série préférée ; votre regard m'intéresse.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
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
            "category": "moment",
            "value": "shared-art",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-reaction",
            "category": "moment",
            "value": "pleased-to-share",
            "tone": "positive",
            "source": "observed"
          }
        ]
      },
      "quiet": {
        "speaker": "raven",
        "text": "D'accord, on te laisse travailler, Esteban.",
        "next": "quiet-end"
      },
      "ask": {
        "speaker": "raven",
        "text": "Pourquoi pas ? Mais on regarde le résultat avant de décider si on la garde.",
        "next": "ask-end"
      },
      "ask-end": {
        "speaker": "esteban",
        "text": "Bien sûr. Je vous montrerai le cadrage d'abord. Pas de photo conservée ni publiée sans votre accord.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "quiet-end": {
        "speaker": "esteban",
        "text": "D'accord, je vous laisse profiter de votre sortie.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-quiet",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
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
            "category": "moment",
            "value": "time-with-raven",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      }
    },
    "priority": 15
  },
  {
    "id": "date.studio-visit.hesitant",
    "title": "Découvrir les tirages de l'atelier",
    "kind": "date",
    "activity": "studio-visit",
    "purpose": "friendly",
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
      0,
      1,
      2
    ],
    "repeat": "cooldown",
    "cooldown": 1,
    "requires": [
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
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "intent",
        "side": "npc",
        "value": "romantic"
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven s'arrête devant les tirages. Esteban vient vous accueillir.",
        "next": "host"
      },
      "host": {
        "speaker": "esteban",
        "text": "Raven… Vous êtes venus ensemble ? Je pensais avoir un moment pour les tirages avec vous, juste tous les deux. Je suis un peu déçu de ne pas l'avoir compris.",
        "next": "raven"
      },
      "raven": {
        "speaker": "raven",
        "text": "Si on tombe mal, dis-le. On peut revenir. Personne n'a besoin de choisir à la place des autres.",
        "choices": [
          {
            "id": "share",
            "text": "Regardons les tirages ensemble.",
            "next": "share"
          },
          {
            "id": "quiet",
            "text": "Je préfère un moment tranquille avec toi.",
            "next": "quiet"
          },
          {
            "id": "ask",
            "text": "Une photo de nous deux, si tout le monde est d'accord ?",
            "next": "ask"
          }
        ]
      },
      "share": {
        "speaker": "esteban",
        "text": "Merci de le préciser. Regardons les images ensemble, sans nous presser. On gardera notre conversation pour un autre moment.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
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
            "category": "moment",
            "value": "shared-art",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "quiet": {
        "speaker": "raven",
        "text": "D'accord, on te laisse travailler, Esteban.",
        "next": "quiet-end"
      },
      "ask": {
        "speaker": "raven",
        "text": "Pourquoi pas ? Mais on regarde le résultat avant de décider si on la garde.",
        "next": "ask-end"
      },
      "ask-end": {
        "speaker": "esteban",
        "text": "Bien sûr. Je vous montrerai le cadrage d'abord. Pas de photo conservée ni publiée sans votre accord.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "quiet-end": {
        "speaker": "esteban",
        "text": "D'accord. Je suis un peu surpris, mais je respecte votre choix.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-quiet",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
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
            "category": "moment",
            "value": "time-with-raven",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-reaction",
            "category": "moment",
            "value": "expectation-disappointed",
            "tone": "mixed",
            "source": "observed"
          }
        ]
      }
    },
    "priority": 30
  },
  {
    "id": "date.studio-visit.strained",
    "title": "Découvrir les tirages de l'atelier",
    "kind": "date",
    "activity": "studio-visit",
    "purpose": "friendly",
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
      0,
      1,
      2
    ],
    "repeat": "cooldown",
    "cooldown": 1,
    "requires": [
      {
        "type": "met",
        "actor": "esteban"
      },
      {
        "type": "social",
        "from": "raven",
        "to": "esteban",
        "test": "tensionAtLeast",
        "value": 4
      }
    ],
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven s'arrête devant les tirages. Esteban vient vous accueillir.",
        "next": "host"
      },
      "host": {
        "speaker": "esteban",
        "text": "Bonjour. Raven, je sais que notre discussion sur l'affiche n'était pas idéale. Ce n'est pas le moment de la reprendre si vous êtes ici pour les tirages.",
        "next": "raven"
      },
      "raven": {
        "speaker": "raven",
        "text": "Exactement. On est venus pour une pause, pas pour parler boulot.",
        "choices": [
          {
            "id": "share",
            "text": "Regardons les tirages ensemble.",
            "next": "share"
          },
          {
            "id": "quiet",
            "text": "Je préfère un moment tranquille avec toi.",
            "next": "quiet"
          },
          {
            "id": "ask",
            "text": "Une photo de nous deux, si tout le monde est d'accord ?",
            "next": "ask"
          }
        ]
      },
      "share": {
        "speaker": "esteban",
        "text": "Entendu. Je vous montre les tirages. Pour l'affiche, on en reparlera quand on aura le temps.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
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
            "category": "moment",
            "value": "shared-art",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "quiet": {
        "speaker": "raven",
        "text": "D'accord, on te laisse travailler, Esteban.",
        "next": "quiet-end"
      },
      "ask": {
        "speaker": "raven",
        "text": "Pourquoi pas ? Mais on regarde le résultat avant de décider si on la garde.",
        "next": "ask-end"
      },
      "ask-end": {
        "speaker": "esteban",
        "text": "Bien sûr. Je vous montrerai le cadrage d'abord. Pas de photo conservée ni publiée sans votre accord.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      },
      "quiet-end": {
        "speaker": "esteban",
        "text": "Bien sûr. Bonne promenade à tous les deux.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-quiet",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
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
            "category": "moment",
            "value": "time-with-raven",
            "tone": "positive",
            "source": "experienced"
          }
        ]
      }
    },
    "priority": 40
  },
  {
    "id": "date.studio-visit.exclusive",
    "title": "Découvrir les tirages de l'atelier",
    "kind": "date",
    "activity": "studio-visit",
    "purpose": "friendly",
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
      0,
      1,
      2
    ],
    "repeat": "cooldown",
    "cooldown": 1,
    "requires": [
      {
        "type": "met",
        "actor": "esteban"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "intent",
        "side": "npc",
        "value": "romantic"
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
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven s'arrête devant les tirages. Esteban vient vous accueillir.",
        "next": "host"
      },
      "host": {
        "speaker": "esteban",
        "text": "Raven, bonjour. Et toi aussi. Je suis heureux de te voir. Je ne savais pas que vous aviez prévu de passer ensemble.",
        "next": "raven"
      },
      "raven": {
        "speaker": "raven",
        "text": "Eh bien, nous sommes là pour les photos. À moins que vous ayez une autre idée ?",
        "choices": [
          {
            "id": "share",
            "text": "Regardons les tirages ensemble.",
            "next": "share"
          },
          {
            "id": "quiet",
            "text": "Je préfère un moment tranquille avec toi.",
            "next": "quiet"
          },
          {
            "id": "ask",
            "text": "Une photo ensemble, si chacun en a envie ?",
            "next": "ask"
          }
        ]
      },
      "share": {
        "speaker": "esteban",
        "text": "Ça me plaît de partager ce moment tous les trois. Nos amitiés ont toute leur place, même quand on est en couple.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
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
            "category": "moment",
            "value": "shared-art",
            "tone": "positive",
            "source": "experienced"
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
      "quiet": {
        "speaker": "raven",
        "text": "D'accord, on te laisse travailler, Esteban.",
        "next": "quiet-end"
      },
      "ask": {
        "speaker": "raven",
        "text": "Pourquoi pas ? Mais on regarde le résultat avant de décider si on la garde.",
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
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "experienced"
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
      },
      "quiet-end": {
        "speaker": "esteban",
        "text": "Je vous laisse ce moment. Je me sens un peu à l'écart aujourd'hui, mais je sais que notre accord ne remet pas tes amitiés en cause.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-quiet",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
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
            "category": "moment",
            "value": "time-with-raven",
            "tone": "positive",
            "source": "experienced"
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
      }
    },
    "priority": 18
  },
  {
    "id": "date.studio-visit.nonexclusive",
    "title": "Découvrir les tirages de l'atelier",
    "kind": "date",
    "activity": "studio-visit",
    "purpose": "friendly",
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
      0,
      1,
      2
    ],
    "repeat": "cooldown",
    "cooldown": 1,
    "requires": [
      {
        "type": "met",
        "actor": "esteban"
      },
      {
        "type": "relation",
        "actor": "esteban",
        "test": "intent",
        "side": "npc",
        "value": "romantic"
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
    "start": "arrival",
    "nodes": {
      "arrival": {
        "speaker": "narrator",
        "text": "Raven s'arrête devant les tirages. Esteban vient vous accueillir.",
        "next": "host"
      },
      "host": {
        "speaker": "esteban",
        "text": "Raven ! Et toi aussi. Je ne m'attendais pas à vous voir ensemble. Ça me fait plaisir, même si j'ai parfois encore besoin de trouver ma place.",
        "next": "raven"
      },
      "raven": {
        "speaker": "raven",
        "text": "Eh bien, nous sommes là pour les photos. À moins que vous ayez une autre idée ?",
        "choices": [
          {
            "id": "share",
            "text": "Regardons les tirages ensemble.",
            "next": "share"
          },
          {
            "id": "quiet",
            "text": "Je préfère un moment tranquille avec toi.",
            "next": "quiet"
          },
          {
            "id": "ask",
            "text": "Une photo ensemble, si chacun en a envie ?",
            "next": "ask"
          }
        ]
      },
      "share": {
        "speaker": "esteban",
        "text": "Ça fait du bien de vous voir apprécier les mêmes images. Je suis heureux qu'on puisse partager ce moment.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-conversation",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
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
            "category": "moment",
            "value": "shared-art",
            "tone": "positive",
            "source": "experienced"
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
      "quiet": {
        "speaker": "raven",
        "text": "D'accord, on te laisse travailler, Esteban.",
        "next": "quiet-end"
      },
      "ask": {
        "speaker": "raven",
        "text": "Pourquoi pas ? Mais on regarde le résultat avant de décider si on la garde.",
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
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "observed"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "photo-discussed",
            "tone": "positive",
            "source": "experienced"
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
      },
      "quiet-end": {
        "speaker": "esteban",
        "text": "D'accord. J'éprouve un petit pincement, je l'avoue. Notre accord n'efface pas toutes les émotions ; je respecte votre envie de passer du temps ensemble.",
        "end": true,
        "effects": [
          {
            "type": "memory",
            "action": "record",
            "actor": "raven",
            "subject": "player",
            "key": "appointment-studio-visit",
            "category": "moment",
            "value": "shared-quiet",
            "tone": "positive",
            "source": "experienced"
          },
          {
            "type": "memory",
            "action": "record",
            "actor": "esteban",
            "subject": "player",
            "key": "atelier-visit",
            "category": "moment",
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
            "category": "moment",
            "value": "time-with-raven",
            "tone": "positive",
            "source": "experienced"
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
      }
    },
    "priority": 18
  }
];
