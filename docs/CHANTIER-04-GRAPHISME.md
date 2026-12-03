# Chantier 04 — Kit graphique officiel

## Lot 04.1 — Socle de ressources

Extraction sans réencodage des 15 WebP intégrés au prototype V2, 23 icônes SVG et palette CSS partagée. Les illustrations issues de planches restent provisoires ; aucune n'est déclarée sprite détouré final. `index.html` consomme les fichiers locaux du dépôt. Pas de modification des règles narratives ni du système de sauvegarde. La branche main reste stable.

## Référence visuelle
Pixel art HD, cuivre patiné, bronze, nuit profonde, ambre et ivoire ; éclairage chaud et nocturne. Pour l'interface, la [charte Copper Midnight V3](CHARTE-UI-UX-COPPER-MIDNIGHT-V3.md) validée le 02/12/2026 remplace la dominante rose historique. Les ressources des personnages et décors restent inchangées. Esteban : brun noir mi-long, imberbe ; Raven : femme aux cheveux noirs, noir/bordeaux ; Noah : cuivré, vert olive ; Lily : blond cendré, lunettes, lavande. Les quatre fiches individuelles approuvées priment sur toute nouvelle planche.

## Lots suivants
- 04.2 : quatre silhouettes détourées à résolution homogène, portraits, neuf expressions par personnage ; contrôler identité, alpha, marges et absence de texte.
- 04.3 : huit tenues par personnage, avec ancrage et cadrage communs.
- 04.4 : décors originaux propres, sans personnage, interface ni texte ; variantes temporelles à valider.
- 04.5 : habillage, boutons, cartes, états et tests mobile sans scroll.

## Vérification 04.1
Les cinq onglets principaux passent les contrôles Chromium à 320×568, 390×844 et 430×932 sans défilement. Les tests injectent en mémoire les ressources extraites et les tokens CSS, car la navigation directe vers le serveur de test est bloquée dans cet environnement. Les empreintes Git du HTML et des six images de personnages concordent avec les fichiers locaux. Le chargement HTTP réel reste à vérifier. Sur PC (1366×768), un défilement interne demeure dans Rencontres. Une tentative de planche de sprites ne respectait pas le format isolé et modifiait Raven : elle n'a pas été intégrée.

Consulter `assets/manifest.json` et `kit-preview.html` pour l'inventaire. Aucun décor basse résolution du prototype ne doit être agrandi et déclaré HD. La page d'inventaire est un outil de travail, non un écran du jeu.

## Lot 04.2 — Sprites de base intégrés

Quatre PNG RGBA 1024 × 1536 dans `assets/characters/sprites/`. Les empreintes Git correspondent aux fichiers du pack HD approuvé. Pas de recompression ni de déformation. Le hub Compagnon, Rencontres, le profil romance, les dialogues, les scènes, les appels et la visio superposent les sprites aux décors provisoires. Les anciens portraits restent utilisés dans certaines vignettes et la messagerie. Expressions et tenues alternatives restent à produire.

Tests Chromium sur les sept écrans à 320×568, 390×844, 430×932 et 1366×768 : images chargées, aucune exception JS, aucun débordement horizontal ou vertical du document et aucune page mobile active coupée. Tests par injection des fichiers locaux en data URI, accès HTTP direct bloqué par l'environnement. Aucun changement de sauvegarde ou de gameplay. Main inchangée.

## Nettoyage 03/12/2026
Les 23 SVG du kit 04.1 sont remplacés dans l'inventaire par les 31 références Glass Horizon, déjà intégrées en ligne au jeu. Les illustrations provisoires encore référencées sont conservées ainsi que les quatre sprites HD et les décors validés. L'ancienne iconographie est consultable dans [l'archive Git](https://github.com/Noctiloom-Studio/Afterglow/tree/59c6785d39ccb04b402936fe128986419106dcc7/assets/icons).
