# Afterglow — Référentiel de dimensionnement graphique V1 (historique)

**Référence courante : [REGISTRE-CADRES-V2.md](REGISTRE-CADRES-V2.md).** Les anciennes mesures ci-dessous sont conservées pour retracer les corrections.
## Statut et provenance
Mesures réelles extraites de dimensions.json dans l'artefact afterglow-wireframe du workflow [Portrait smoke 46867530213](https://github.com/Noctiloom-Studio/Afterglow/actions/runs/46867530213), commit 461d27672cec2675a2e71a992288fe6a23c94e78. Les deux tests Chromium et Pages ont réussi pour ce commit. 89 pages mesurées (41 en 320×568, 25 en 390×844, 23 en 430×932), 25 captures de référence 390×844. [Artefact source](https://github.com/Noctiloom-Studio/Afterglow/actions/runs/46867530213/artifacts/15595587994).
Les nombres ci-dessous sont les boîtes DOM arrondies en pixels CSS, non les dimensions de fichiers ni la surface effectivement occupée par un sprite contain. Les données décrivent la version avant les corrections du lot 08. Aucun master n'est autorisé en production avant revue des nouvelles captures et validation utilisateur.
## Inventaire des 22 routes — 390×844
| Route | Emplacements mesurés | Cadrage |
|---|---|---|
| title | décor 390×844 | cover |
| create | 2 avatars 180×594 | cover, à corriger (lot 08 : contain 2:3) |
| custom | avatar 370×309 | cover |
| companion | décor + sprite 374×722 ; miniature 34×34 | cover / contain |
| encounters | 4 portraits 180×253 | cover |
| profile | portrait 370×309 | cover |
| dialog | décor + sprite 370×361 | cover / contain |
| dates | décor principal 370×303 ; miniatures 117–119×51 | cover |
| scene | décor + sprite 370×431 | cover / contain |
| phone | fond 372×683 ; miniatures 32×32 | cover |
| messages | miniature 32×32 | cover |
| agenda | aucun | — |
| contacts | 4 miniatures 44×44 | cover |
| notes | aucun | — |
| memories | cartes 181×118, verrouillées incluses | cover |
| memory | visuel 370×201 (souvenir narratif du scénario testé) | cover |
| photo | 4 cellules 177×242 | cover |
| me | fond 372×114 ; miniature 68×68 | cover |
| apartment | décor 370×228 | cover |
| wardrobe | avatar 370×293, 2 pages | contain, à compacter (lot 08) |
| moments | décor 370×228 | cover |
| settings | aucun | — |
## Écarts sur petits/grands mobiles (mesures avant lot 08)
| Cadre | 320×568 | 430×932 |
|---|---|---|
| Titre | 320×568 | 430×932 |
| Création, par avatar | 145×319 | 200×680 |
| Compagnon, scène | 304×446 | 414×810 |
| Rencontres, portrait | 145×108–120 | 200×294 |
| Profil, portrait | 300×178 | 410×395 |
| Dialogue, scène | 300×84 | 410×447 |
| Rendez-vous, lieu | 300×178 | 410×378 |
| Scène narrative | 300×143 | 410×516 |
| Photo, cellule | 142×105 | 197×286 |
| Appartement | 300×163 | 410×228 |
| Garde-robe | 300×197 | 410×298 |
Le fond du téléphone n'est pas mesuré à 320×568 parce que la pagination décompose le lanceur. Ne pas traiter cette absence comme une mesure de taille nulle. Le détail d'une photo enregistrée (quatre cellules) n'est pas représenté par la capture de détail du souvenir narratif. Le dialogue 84 px à 320×568 exige une variante de mise en scène ou une pagination maîtrisée avant de fixer sa composition.
## Formats de production proposés (à valider, pas des dimensions mesurées)
| Famille | Master proposé | Règles |
|---|---|---|
| Écran titre, fond téléphone | 1080×2400, portrait | composition centrale, dégager la zone basse des commandes ; variante paysage dédiée pour PC si nécessaire |
| Décors des lieux | 1920×1080 paysage + variante portrait 1080×1920 lorsque nécessaire | quatre moments de la journée depuis la même composition ; zones de parole et de personnage dégagées |
| Sprites officiels | 1024×1536 PNG RGBA (format approuvé existant) | contain, ancrage bas, même silhouette et point d'ancrage |
| Portraits et avatars | 1024×1536 portrait, avec dérivé carré 512×512 si nécessaire | visage dans la zone centrale, éviter accessoires coupés ; aucun remplacement des originaux sans validation |
| Miniatures contacts | 256×256 carré | recadrage depuis les portraits, pas une nouvelle génération ; visage lisible à 29–68 CSS px |
| Souvenirs narratifs | 1536×1024 paysage | recadrage pour cartes 181×118 et détail, composition centrale |
| Photomaton | composition HTML de quatre cadres, ressources portrait 1024×1536 réutilisées | pas de collage aplati à générer ; conserver métadonnées et proportions |
| Fonds d'appartement / bannière Moi | réutiliser master du décor ; dérivé recadré 1200×400 si nécessaire | éviter détail important dans la bande basse ; avatar indépendant |
## Zones de sécurité
Les pourcentages suivants sont des consignes de travail, à confirmer sur les vraies captures : titre dégager le haut pour le logo et les 30–40 % inférieurs pour les commandes ; compagnon conserver le visage et le buste dans la zone centrale supérieure, éviter la barre latérale et le panneau relation en bas ; dialogue ne pas intégrer de parole au décor, prévoir le sprite indépendant ; portrait préserver yeux/visage dans le tiers supérieur et garder le bas compatible avec les cartouches. Aucune typographie ni commande incrustée dans les images. Pour chaque famille, contrôler cover/contain sur les trois tailles historiques et sur les tailles supplémentaires.
## Lot 08
Corrections : avatars de création en 2:3 contain sur portrait mobile, garde-robe compacte avec tentative de disposition sur une page, fallback de pagination conservé. Ajout du format 360×640 à Portrait smoke ; toasts transitoires retirés des captures de revue. Les dimensions ci-dessus seront à actualiser après le nouveau workflow. La validation définitive des cadres et l'audit tablette/PC restent ouverts. ARTWORK_ENABLED=false ; icônes conservées ; main intacte.

## Relevé lot 08 — mesures confirmées
Source : [Portrait smoke 46868071880](https://github.com/Noctiloom-Studio/Afterglow/actions/runs/46868071880), commit 078f9c1. 115 pages : 41 (320×568), 27 (360×640), 24 (390×844), 23 (430×932). 24 captures 390×844 inspectées. Deux suites et Pages réussies.
| Cadre | 320×568 | 360×640 | 390×844 | 430×932 |
|---|---|---|---|---|
| Avatar création (contain) | 145×217 | 165×247 | 180×269 | 200×299 |
| Dialogue décor/sprite | 300×84 | 340×166 | 370×361 | 410×447 |
| Garde-robe (contain) | 300×197 | 340×138 | 370×332 | 410×417 |
Les corrections de création et de garde-robe ont été confirmées à 390×844. Le dialogue de 84 px et les paramètres en deux pages à 390×844 font l'objet du lot audit. Les mesures précédentes des autres cadres restent identiques à cette résolution. Les propositions de masters restent soumises à validation.
