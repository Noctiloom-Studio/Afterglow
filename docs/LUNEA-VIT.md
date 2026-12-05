# Lunéa vit — scènes du quotidien et SMS supplémentaires

Ce document complète `PASSATION-NARRATIVE-CLAUDE.md`. Le moteur narratif reste celui d'origine ; seul du contenu a été ajouté.

## Contenu
- `src/narrative/life-kit.mjs` : outils d'écriture. `L(...)` décrit une scène, `M(...)` un échange de SMS.
- `life-esteban.mjs`, `life-raven.mjs`, `life-noah.mjs`, `life-lily.mjs` : 15 à 16 scènes et 18 SMS par protagoniste (second souffle dans `life-more.mjs`), avec humour, souvenirs et références entre personnages.
- `life-scenes.mjs` : réunit le tout (`lifeScenes`, `lifeMessages`). Les scènes entrent dans le catalogue de `runtime.mjs`, les SMS s'ajoutent à `messageTopics` dans `message-content.mjs`.

## Règles respectées
- Vouvoiement tant que le lien est « connu » ; tutoiement seulement dans les contenus réservés aux liens proches (`min:"close"`).
- Aucun accord au féminin ou au masculin pour le joueur.
- Une scène : 2 à 3 choix, chaque fin enregistre un souvenir et un petit gain de relation.
- Priorité des scènes : 3 (au-dessus du quotidien de base à 1, sous les arcs et les souvenirs), chaque scène exige la précédente de la chaîne (sans condition, puis « familier », puis « proche »), ne se rejoue pas, et `world.mjs` n’en propose qu’une par personnage et par jour (elle remplace alors le quotidien de base).
- SMS : même chaîne par personnage (sans condition, « familier », « proche ») ; chaque sujet arrive après le précédent, une seule fois, et le moteur n'en ouvre qu'un par personnage et par jour (intervalle de 4 créneaux au lieu de 8). Les moments de la journée (`per`) ne sont plus des conditions : une chaîne stricte serait bloquée par une période jamais disponible.

## Extensions du moteur de SMS (`messaging.mjs`)
Champs facultatifs d'un sujet : `relation` (liste de tests de proximité), `periods`, `after` (sujet déjà utilisé), réponse en liste (plusieurs bulles) et `memory` sur une option. Les anciens sujets fonctionnent sans changement.

## Vérification
`tests/narrative-life.mjs` contrôle le catalogue, les volumes, l'unicité des répliques longues entre protagonistes, la longueur des textes et le tutoiement. Il est lancé par la CI avec les autres tests narratifs.
