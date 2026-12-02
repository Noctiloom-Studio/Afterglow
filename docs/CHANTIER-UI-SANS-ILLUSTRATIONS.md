# Afterglow — revue de disposition sans illustrations
Branche dev. Le mode temporaire est activé dans index.html via ARTWORK_ENABLED=false. Les personnages, lieux, avatars, fonds, sprites, souvenirs et miniatures ne chargent aucun fichier artistique. Des cadres neutres avec libellés de type remplacent les illustrations sans changer les éléments de mise en page. Les icônes SVG existantes restent intactes.
Les fichiers graphiques originaux restent archivés à leur emplacement dans le dépôt (aucune suppression irréversible). Pour réactiver les illustrations, remettre ARTWORK_ENABLED=true et adapter les cadrages selon les mesures de recette.
## Dimensions
Le workflow Portrait smoke parcourt les 24 routes sur 320×568, 390×844 et 430×932. L'artefact afterglow-wireframe contient les captures 390×844 et dimensions.json (route, page, taille réelle de l'emplacement en pixels CSS, ratio, type de cadrage et chemin d'asset prévu).
Les dimensions sont des dimensions de cadre, non des tailles de fichier master. Le master d'un sprite approuvé est 1024×1536 PNG RGBA. Les rectangles de contrôle ne redéfinissent pas les proportions des assets originaux.
## Invariants
Aucune modification de la narration, des actions, des sauvegardes, des 24 routes, des icônes ni de main. Les tests échouent si un fichier assets/characters ou assets/scenes est demandé pendant la revue. Les tests de débordement restent actifs. Résultats à confirmer après exécution du workflow.
