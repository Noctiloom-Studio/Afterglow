# Chantier 12-02 — États relationnels

Statut : socle technique proposé sur dev ; ni dialogues canoniques ni raccordement au jeu historique. Références : [bible II](BIBLE-NARRATIVE-02-PERSONNAGES.md), [12-01](CHANTIER-12-01-MOTEUR-NARRATIF.md).

## Trois couches indépendantes

- Cinq scores 0–100 : affinity, trust, attraction, complicity, commitment ; valeurs neuves 0 dans le sous-module, sans migration des jauges historiques. Les seuils de scènes sont configurables ; aucune jauge ne déclenche automatiquement un changement d'état.
- Familiarité : inconnu (met absent), connaissance (known), familiarité (familiar), complicité (close). Les transitions sont explicites, par étape. Une amitié peut rester à close indéfiniment.
- Intentions distinctes joueur/PNJ (undecided, friendly, romantic) ; rapprochement si réciprocité et familiarité, couple uniquement par effet commit explicite après close, relation profonde par deepen. Une séparation explicite remet les intentions en question sans effacer les souvenirs. Pas de règle d'exclusivité ou de polyamour décidée à ce stade ; les accords seront spécifiés avant les scènes concernées.

## Règles d'accès

Interaction neutral par défaut, romantic ou couple par déclaration de l'auteur. Contact échangé explicitement avant message. Date/moment au moins familiar ; pas d'acceptation d'invitation implicite : disponibilité et acceptation relèvent des futurs lots. Une limite ou un conflit ouvert suspend pour l'instant les scènes classées romantic/couple, sans couper les conversations neutres. Cette politique conservatrice est provisoire : les limites spécifiques et le consentement au cas par cas seront affinés, un état de couple n'autorise jamais automatiquement un geste intime. Le rapprochement est une vue dérivée, non un compteur. Les limites/conflicts ont des IDs stables. Aucun score n'est automatiquement attribué en cas de refus. Toute modification d'une intention, d'un contact, d'un conflit ou d'une limite doit correspondre à un acte narratif écrit et explicite.

## Catalogue et transaction

Nouveau prérequis {type:"relation",actor:"raven",test:"closenessAtLeast",value:"familiar"}. Autres tests : stage, scoreAtLeast (dimension), intent (side), mutual, contact, clearConflict, boundary/conflict (key), bond. Nouvel effet {type:"relation",actor:"raven",action:"score",dimension:"trust",delta:5}. Actions : score, closeness, intent, contact, boundary, conflict, commit, deepen, separate. Effets validés et limités aux participants, appliqués dans l'ordre à la fin ; une erreur ne modifie pas l'état initial. Pour une première rencontre, meet doit précéder les effets relationnels. Les effets ne prouvent pas à eux seuls que le texte exprime un consentement : revue humaine du catalogue nécessaire.

Les six liens historiques sont accessibles via canonLink(a,b) ; aucun couple préexistant. Ce sont des métadonnées internes, pas un écran de révélations. L'évolution des liens PNJ–PNJ et les réactions conditionnelles restent au 12-06. Les données de relation sont séparées par PNJ.

## Recette et limites

node tests/narrative-engine.mjs ; node tests/narrative-relations.mjs. Workflow dédié. Pas de changement d'index.html, service worker ou sauvegarde existante. Les fixtures d'intégration sont techniques et non canoniques. L'interface actuelle n'applique donc pas encore les nouvelles règles. Les auteurs devront déclarer les scènes romantiques et leurs prérequis ; aucune classification automatique du texte. Migration et validation des sauvegardes importées au 12-11. Prochain chantier 12-03 : arrivée et premières rencontres. Main après validation explicite.
