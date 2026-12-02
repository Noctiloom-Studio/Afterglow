# Afterglow — Copper Midnight V3

Pack de 115 PNG candidats, avec les cinq planches sources dans `reference/`, un manifeste de dimensions et une galerie HTML autonome.

## Installation dans le dépôt
Copier le dossier `assets/ui/copper-midnight/` dans le dépôt sans écraser `assets/ui/copper-midnight.css`, `assets/icons/` ou `assets/app-icons/`. La galerie est optionnelle et peut rester hors production.

## Intégration fonctionnelle à réaliser
- Conserver les cinq onglets existants et les six applications du téléphone. Les icônes de la planche ne sont pas une demande de nouvelles fonctionnalités.
- Garder le texte et les contrôles HTML. Adapter les images par ratio ou découpe 9-slice avec ornements centraux séparés si nécessaire, sans étirement des bordures.
- Préserver les jauges dynamiques à 0–100 : les quatre états dessinés sont des références, pas une quantification du score.
- Garder les anciennes icônes PWA jusqu’à validation de la variante ; fichiers candidats fournis dans `app/`.
- Certains pictogrammes métier n’existent pas dans la planche et devront rester en SVG ou recevoir une nouvelle déclinaison. Les cadres de portrait sont opaques et nécessitent une adaptation avant superposition.
- Respecter ARTWORK_ENABLED=false et les règles de AGENTS.md ; ne pas modifier personnages, décors, sauvegardes ni routes.
- Tester les 22 routes, les 9 résolutions prescrites et la PWA avant publication. Aucun test navigateur du jeu n’a été exécuté avec ce pack.

## Publication
Les fichiers sont préparés localement ; aucun commit ni push n’a été effectué. La branche main a été consultée pour vérifier les chemins. Selon AGENTS.md, intégrer sur dev, tester, puis synchroniser main/dev après validation.
