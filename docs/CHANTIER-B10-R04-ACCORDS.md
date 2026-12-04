# B10-R04 — Accords relationnels, exclusivité et jalousie

## État de référence — 04/12/2026
B10-R03 lot 3 entièrement vert (Narrative engine 47355436684, Midnight UI 47355437076, Portrait smoke 47355437077). 129 scènes. Main préservée selon consigne. Les intentions et les engagements actuels sont indépendants par personnage : plusieurs couples simultanés sont techniquement possibles, sans accord explicite ni conflit automatique. La bible II ne fixe pas de politique d'exclusivité. L'audit B10-R05 lot 3 vérifie Esteban/Raven en parallèle et la confidentialité ; la nouvelle recette baseline couvre les six paires dans les deux ordres, quatre engagements simultanés, conflit/séparation ciblés, confidentialité et conservation du canon. Ces tests décrivent le moteur actuel, pas une validation narrative de quatre couples.

## Proposition à arbitrer
Recommandation : accords explicites par relation, pas d'exclusivité implicite au premier flirt. Distinguer attraction, couple et accord. Ne pas traiter une orientation, une amitié, un cadeau, un refus ou un rendez-vous amical comme une trahison.

| Stade | Proposition |
|---|---|
| Familiarité / complicité | Amitiés et exploration libres |
| Rapprochement | Plusieurs romances possibles tant qu'aucun accord contraire n'est conclu |
| Proposition de couple | Discussion explicite : exclusivité, relation non exclusive si les deux l'acceptent, ou report |
| Couple exclusif | Engagement mutuel ; avant une nouvelle romance, possibilité de discuter et renégocier ou de rompre explicitement |
| Couple non exclusif | Seulement si les partenaires concernés ont exprimé leur accord ; règles de transparence à écrire |
| Séparation | Fin de l'accord de cette relation, souvenirs conservés ; aucune remise en couple automatique |

Aucune préférence relationnelle de personnage n'est déduite automatiquement de sa personnalité. Esteban valorise sa liberté, Raven son autonomie, Noah la fiabilité et Lily la clarté ; ces traits orientent les dialogues, pas une attribution arbitraire du modèle de couple. Définir les préférences et conditions de chaque protagoniste avant de produire les dialogues.

## Réactions et connaissance
- Distinguer un sentiment de jalousie (réaction écrite, non nécessairement fautive) d'un conflit de confiance (accord explicite rompu).
- Un PNJ réagit à ce qu'il a effectivement vécu, observé ou appris dans un dialogue. Un rendez-vous privé ou un SMS à un tiers ne devient pas automatiquement public. Les photos restent privées tant qu'elles ne sont pas montrées. Les hôtes réagissent seulement à ce qu'ils observent ; la scène à l'atelier peut avoir des réactions nuancées sans impliquer une trahison.
- Ne pas punir la relation amicale avec un autre personnage. Pas de score de jalousie global, pas d'espionnage, pas de rupture forcée.
- Si l'on souhaite permettre la violation consciente d'un accord, écrire un avertissement au joueur et une découverte crédible, puis un dialogue individuel de désaccord et de réparation ; ne pas appliquer un conflit à un PNJ absent au moment du choix. Alternative plus simple : bloquer les actions incompatibles en expliquant la règle et proposer une discussion d'accord. Choix à valider.

## Mise en œuvre envisagée après validation
Accord relationnel explicite (non défini / exclusif / non exclusif) avec traces de conclusion et renégociation. Les anciennes relations engagées restent sans accord défini jusqu'à une discussion ; aucun conflit rétroactif. Distinguer contrôle d'accès du joueur et connaissance du PNJ. Étendre prérequis, effets, validateur et interface de profil ; traiter invitations déjà acceptées sans annulation silencieuse. Prévoir dialogues spécifiques et tests des six paires, réactions témoin/non-témoin, négociation, désaccord, séparation, reprise, non-rétroactivité. Ajouter le partage volontaire de photos par SMS uniquement dans son chantier dédié.

## Recette du socle
tests/narrative-parallel-baseline.mjs : fixtures relationnelles isolées, douze paires ordonnées, confidentialité, conflits et séparation isolés, quatre engagements simultanés. Pas de changement de runtime, de sauvegarde, d'UI, de tarifs, de cache ni de canon. CI à confirmer. Ce chantier reste en attente d'arbitrage du responsable sur les accords et les conditions propres aux protagonistes.

## Lot 2 — Accords explicites, implémentation sur dev
Validation interprétée de la demande de pousser sur dev. Politique choisie : contrôle préventif, pas de simulation de trahison ni divulgation automatique. Les quatre scènes d'engagement offrent désormais un accord exclusif ou non exclusif explicitement accepté, ou un report. Le choix historique yes correspond à une acceptation non exclusive pour conserver le chemin de sauvegarde ; les couples déjà terminés ne sont pas modifiés et restent à définir. Aucun accord exclusif tant qu'un autre engagement ou une intention amoureuse du joueur subsiste. Un nouveau couple non exclusif demande que les autres couples existants aient explicitement accepté la non-exclusivité ; les anciens couples peuvent négocier sans impasse. Les quatre personnages sont disposés à discuter les deux modèles dans cette version, sans préférence imposée (choix provisoire). Huit scènes supplémentaires : renégociation d'accord, clôture amicale d'un rapprochement, une par acteur et par type. Une séparation termine son accord sans effacer les souvenirs. Les choix romantiques incompatibles sont masqués, les appels moteur refusés, les invitations/photographies romantiques bloquées par interactionAllowed ; rendez-vous acceptés incompatibles annulables gratuitement. Affichage d'accord et de blocage dans le profil et les rendez-vous. Aucune sanction ni découverte automatique. Les réactions contextuelles de jalousie supplémentaires et éventuelles préférences individuelles restent à écrire après validation ; aucun mensonge/trahison jouable dans ce lot. Catalogue 137 scènes, cache V38, CI en attente. Les anciens états sans accord sont compatibles. Le test de baseline reste un test du comportement sans accords ; les recettes d'arcs réels vérifient les accords non exclusifs. Main préservée.

Correctif recette : le nouveau test avançait le prologue avec le choix home avant les deux répliques linéaires. Il suit désormais chaque réplique avant le choix. Le premier workflow moteur 47357749513 a validé les suites existantes et échoué sur ce nouveau test ; aucune assertion retirée. Nouvelle recette requise.

## Lot 3 — Réactions contextualisées à l'atelier
Deux variantes de rendez-vous amical Raven/Esteban et deux de rencontre collective selon l'accord propre d'Esteban (exclusif ou non exclusif). Le personnage peut se réjouir d'un moment partagé, exprimer un léger pincement lorsqu'il se sent à l'écart, ou accueillir favorablement une demande de photo. Le texte ne suppose jamais une romance avec Raven, ni une connaissance de ses messages ou rendez-vous privés. Les variantes d'attente et de tension professionnelle existantes gardent leur priorité. La réaction est un souvenir individuel d'Esteban, pas une faute, un conflit, une perte de score ou une rupture. Une discussion facultative permet de parler de ce sentiment, coût normal 20 Glow/une période ; reporter est sans sanction. La photo reste soumise au Photomaton V2. Catalogue 142 scènes, cache V39. Tests des deux contextes et accords, six branches chacun, priorité, confidentialité, préservation des relations et discussion. Lot limité à l'atelier, aucun changement des préférences individuelles ni des autres scènes, aucun système de trahison. CI à confirmer. Main préservée.
