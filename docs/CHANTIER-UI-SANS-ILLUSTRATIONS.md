# Afterglow — revue de disposition sans illustrations
Branche dev. Le mode temporaire est activé dans index.html via ARTWORK_ENABLED=false. Les personnages, lieux, avatars, fonds, sprites, souvenirs et miniatures ne chargent aucun fichier artistique. Des cadres neutres avec libellés de type remplacent les illustrations sans changer les éléments de mise en page. Les icônes SVG existantes restent intactes.
Les fichiers graphiques originaux restent archivés à leur emplacement dans le dépôt (aucune suppression irréversible). Pour réactiver les illustrations, remettre ARTWORK_ENABLED=true et adapter les cadrages selon les mesures de recette.
## Dimensions
Le workflow Portrait smoke parcourt les 22 routes sur 320×568, 360×640, 390×844 et 430×932. L'artefact afterglow-wireframe contient les captures 390×844 et dimensions.json (route, page, taille réelle de l'emplacement en pixels CSS, ratio, type de cadrage et chemin d'asset prévu).
Les dimensions sont des dimensions de cadre, non des tailles de fichier master. Le master d'un sprite approuvé est 1024×1536 PNG RGBA. Les rectangles de contrôle ne redéfinissent pas les proportions des assets originaux.
## Invariants
La revue sans illustrations préserve la narration, les sauvegardes, les icônes et main. Révision ultérieure validée : retrait des deux routes appel/visio, soit 22 routes actives. Les tests échouent si un fichier assets/characters ou assets/scenes est demandé pendant la revue. Les tests de débordement restent actifs. Résultats à confirmer après exécution du workflow.

## Référentiel de production
Voir [DIMENSIONNEMENT-GRAPHIQUE-V1.md](DIMENSIONNEMENT-GRAPHIQUE-V1.md), fondé sur les mesures réelles du lot 07 et les corrections du lot 08.

## 03/12/2026 — Réactivation du titre uniquement
Le fond préexistant `assets/scenes/city.webp` est à nouveau affiché sans le cadre neutre, via une exception limitée à l'écran titre. Il s'agit de l'extrait provisoire du prototype, non du master HD séparé validé le 30/11. L'interface Glass Horizon, le cadrage proportionnel et les boutons sont inchangés. Tous les autres écrans restent en mode sans illustrations ; le Guide Urbain reste illustré comme auparavant. Cache v24, tests de titre aux neuf tailles et hors ligne. CI avant promotion.

## 03/12/2026 — Fond officiel du titre
Le responsable a rejeté le visuel provisoire et validé la nouvelle illustration de groupe au crépuscule. `assets/scenes/title-lunea.webp` : WebP qualité 94, 941 × 1672, 484678 octets, blob Git `e9709b690317be96d49db317fe6632f87356767d`. Source PNG convertie sans recadrage ni redimensionnement. Fond titre seul, texte et commandes HTML inchangés ; `city.webp` conservé pour les autres références. PWA v25 ; recette automatique aux neuf tailles et hors ligne avant promotion.

## 03/12 — Titre : composition et plein écran
Le menu est séparé de l'image (deux colonnes, pas de superposition), le titre est en bandeau, l'image en zone centrale proportionnelle. La source WebP approuvée est inchangée. Bouton plein écran dès le titre, toucher de l'image ou démarrage comme gestes réels ; repli si refus navigateur, PWA déjà plein écran inchangée. Recette neuf tailles et hors ligne ; cache v26.

## 03/12 — Titre immersif
Illustration officielle intacte, en fond bord à bord du cadre de jeu, titre dans le ciel et commandes compactes en bas sur dégradé. Aucun bouton plein écran au titre : premier clic réel dans le titre (illustration ou commande) demande le plein écran si disponible ; refus silencieux, PWA fullscreen, option de secours conservée dans les paramètres. Sur écran large, cadre portrait conservé comme Aetherium. Cache v27.
