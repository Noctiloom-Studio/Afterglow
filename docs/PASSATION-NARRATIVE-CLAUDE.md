# Passation à Claude — Afterglow: Beyond Midnight

Le chantier narratif est intégré sur `dev` dans le dépôt `Noctiloom-Studio/Afterglow`. Le commit de référence pour l’enrichissement des dialogues est `557ed3100d8e77352d64f5caa3bdb551a5f184c4`. Les vérifications GitHub **Narrative engine**, **Portrait smoke** et **Midnight UI viewport checks** ont réussi sur ce commit.

## Ce qui a été livré

- Le choix du prologue mène directement à l’introduction de Noah, Lily, Esteban ou Raven. Une rencontre est donc garantie en début de partie. Les jauges d’affinité et de confiance sont plus lisibles.
- Chaque protagoniste dispose de 19 conversations du quotidien et de 62 répliques distinctes dans son arc. Les conversations tournent selon les disponibilités du personnage et peuvent mémoriser ce que le joueur lui confie dans ses réponses.
- Chaque arc contient trois scènes supplémentaires qui se débloquent à mesure que le lien évolue. Les jalons du projet personnel restent accessibles dans l’ordre même si le joueur y revient tard.
- Les quatre rendez-vous romantiques ont chacun 10 répliques distinctes réparties entre leurs branches. La branche de confidence ouvre un second choix de réponse.
- Le test de catalogue vérifie qu’une même réplique parlée n’est attribuée qu’à un seul protagoniste. Le total de répliques distinctes dans les scènes du catalogue est de 240 pour Esteban, 228 pour Raven, 203 pour Noah et 203 pour Lily. Ces chiffres regroupent toutes les branches.

## Où reprendre

| Sujet | Source |
|---|---|
| Référence canonique des personnages | [Bible narrative, volume II](BIBLE-NARRATIVE-02-PERSONNAGES.md) |
| Début de partie et premières rencontres | [opening.mjs](../src/narrative/opening.mjs) |
| Conversations du quotidien | [daily-scenes.mjs](../src/narrative/daily-scenes.mjs) et [world.mjs](../src/narrative/world.mjs) |
| Arcs personnels et progression du lien | [personal-scenes.mjs](../src/narrative/personal-scenes.mjs) |
| Rendez-vous | [appointment-scenes.mjs](../src/narrative/appointment-scenes.mjs) |
| Rotation, réponses mémorisées et répliques uniques | [narrative-runtime.mjs](../tests/narrative-runtime.mjs) |

Pour poursuivre l’écriture, garde la façon de parler et d’agir propre à chacun. Esteban observe le concret avant de parler de ce qu’il ressent. Raven plaisante quand elle se sent exposée et exprime son attachement par des gestes. Noah prend soin des autres et apprend à formuler ses propres besoins. Lily choisit ses mots avec attention et laisse aux silences le temps d’exister.

Les sauvegardes référencent les identifiants de scènes, les nœuds et les choix du joueur. Conserve les anciens chemins lors d’un enrichissement et teste la reprise d’une scène active. Les dialogues passent aussi par la recette Chromium aux neuf formats d’écran du projet. Les prochaines modifications se font sur `dev` conformément au guide du dépôt.

[Vérifications du commit narratif](https://github.com/Noctiloom-Studio/Afterglow/commit/557ed3100d8e77352d64f5caa3bdb551a5f184c4/checks)
