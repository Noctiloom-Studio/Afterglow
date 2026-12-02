# Chantier 12-03 — Arrivée et premières rencontres

Statut : catalogue français proposé sur dev, à valider avant promotion. Références : Bible I et II, 12-01 et 12-02.

## Contenu
- Prologue Les dernières lueurs : Jour 1, matin, appartement. Le train est une narration, la gare reste future dans le Guide Urbain. Trois orientations libres, mémorisées chez le joueur uniquement, sans déplacement automatique ni romance imposée.
- Huit premières rencontres : deux par protagoniste, chacune trois choix, sans coordonnées ni intention romantique. Esteban atelier / plage le matin ; Raven bar soirée / nuit ; Noah café matin / après-midi ; Lily librairie journée / soirée. Les périodes reprennent les recommandations actuelles des destinations ; la présence réelle doit être fournie par le futur ordonnanceur (12-04).
- Quatre retours et quatre conversations de projet : choix d'échange de coordonnées ou report sans pénalité. Accord des deux personnes narré avant effet contact. Les conversations de projet restent publiques et ne révèlent pas les secrets du canon.
- Quatre présentations indirectes : Noah présente Raven ou Lily ; Raven présente Esteban ; Lily présente Esteban. Hôte déjà rencontré, invité inconnu, présence réelle des deux requise. L'introduction directe devient ensuite inéligible.

Total : 21 scènes. Le catalogue ne contient ni rendez-vous romantique, ni révélation privée. La sélection exige l'achèvement du prologue ; les anciens joueurs nécessiteront une migration au 12-11. Aucun nouvel événement historique n'est posé comme canon : dialogues et circonstances à valider. Les orientations sont des faits mémorisés, non des commandes de navigation. Les variantes sont déterministes selon période et lieu, non aléatoires. Le moteur de disponibilités et l'écart temporel entre visites relèvent du 12-04 et du raccordement ; les tests simulent des visites ultérieures sans imposer de jour minimum. Les deux parties peuvent refuser un échange (le PNJ offre ici uniquement dans ces scènes écrites, le joueur peut reporter). Pas de tutoiement supposé lors des premières rencontres.

## Recette
node tests/narrative-opening.mjs : validation du catalogue, lieux existants, parcours des 24 branches directes et 8 indirectes, trois orientations du prologue, non-répétition, isolation des connaissances, coordonnées et familiarité, délai de répétition. Les tests précédents restent actifs.

Aucun changement dans index.html, sw.js ou les sauvegardes. Le catalogue n'est pas encore accessible depuis l'interface actuelle ; intégration 12-11 après consolidation. Prochain : 12-04 temporalité et disponibilités.
