# Nettoyage du dépôt — 03/12/2026

Base : `59c6785d39ccb04b402936fe128986419106dcc7`. Archive intégrale consultable dans [l'arbre Git précédent](https://github.com/Noctiloom-Studio/Afterglow/tree/59c6785d39ccb04b402936fe128986419106dcc7). Aucun effacement de l'historique ni modification du code du jeu.

## Suppressions

- 153 fichiers du pack décoratif Copper Midnight abandonné : PNG, manifestes de pack et dérivés runtime.
- 23 anciennes icônes SVG, remplacées par les 31 références Glass Horizon (pictogrammes du jeu déjà intégrés en ligne).
- 8 autres fichiers historiques : overlay CSS inactif, installateur Python, maquettes/rapports/instructions du pack abandonné et planche PNG historique.

Total : **184 fichiers**, **10 919 428 octets** de fichiers retirés de l'arbre courant avant les petites mises à jour documentaires. Les anciens objets Git restent dans l'historique ; ce chiffre n'est pas une réduction garantie de la taille du clone complet.

## Conservation et références
Le CSS actif `assets/ui/copper-midnight.css` reste indispensable au socle de disposition. Toutes les cartes WebP, les quatre sprites PNG approuvés, les vingt décors horaires, les icônes PWA officielles, la bannière, les assets provisoires encore référencés, les kits Glass Horizon, les bibles narratives, l'ensemble des tests et les rapports utiles sont préservés. Le manifeste d'inventaire et la page d'inventaire utilisent l'iconographie active ; la charte historique pointe vers la planche archivée. Le README public nomme correctement Glass Horizon. Le fichier `src/narrative/fixtures.mjs` est conservé car utilisé par les tests moteur.

## Recette
L'analyse de références confirme qu'aucun chemin supprimé n'est utilisé par index.html, sw.js, l'inventaire actualisé ou la page de prévisualisation actualisée. Le test PWA vérifie en plus l'absence des anciens packs et l'existence des chemins de l'inventaire et du précache. Cache v23 inchangé : aucune ressource supprimée ne faisait partie du cache actif. Aucune modification du gameplay, des scènes, de l'interface active ni des sauvegardes. Contrôles CI requis avant promotion.
