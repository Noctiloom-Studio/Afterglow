# Revamp RV-01 — Scènes en pixel art HD

**Statut : sur dev, à valider par le responsable du projet avant toute promotion sur main.**

## Décision

Le 17/12/2026, le responsable du projet demande de faire d'Afterglow un dating sim « pixel art HD triple A ». Une première maquette à gros pixels (un pixel du dessin pour deux points d'écran) a été écartée : « Pixel art HD, et j'insiste sur le HD ». La densité retenue, validée sur maquette le même jour, est **un pixel du dessin pour un point d'écran** sur mobile.

## Ce que change RV-01

Les scènes de dialogue et de rendez-vous (routes `dialog` et `scene`) deviennent des scènes de jeu plein cadre :

- **Décor pixel art HD** du lieu et de la période (matin, après-midi, soirée, nuit), avec un panoramique lent et un étalonnage propre à chaque période.
- **Éclairage dynamique** : halos sur les sources lumineuses détectées automatiquement dans chaque décor (lampes, bougies, fenêtres), plus forts le soir et la nuit, et poussières en suspension.
- **Personnages en scène** à la même densité de pixels que le décor, tailles relatives conservées. Jusqu'à trois participants : celui qui parle est au premier plan, les autres en retrait.
- **Carte de lieu** à l'ouverture (quartier, lieu, titre de la scène), puis une étiquette discrète.
- **Boîte de dialogue** avec cartouche du personnage (« Inconnue » tant que l'identité n'est pas révélée), cœurs d'affinité une fois la rencontre faite, et texte qui apparaît mot à mot. Un toucher termine l'apparition, un second avance.
- **Choix numérotés** (touches 1 à 4 au clavier) au-dessus de la boîte, dans la scène.
- **Retours relationnels** : lorsqu'un nœud déclare un effet de relation ou un souvenir, des cœurs et une bulle l'indiquent (« Raven · Affinité ▲ », « Raven s'en souviendra »). L'affichage lit les effets déclarés dans le catalogue ; il ne modifie ni les scores ni le moment où ils sont appliqués.

Aucune mécanique, aucun tarif, aucune sauvegarde ni aucun texte narratif n'est modifié. Les autres écrans restent en mode maquette (`ARTWORK_ENABLED=false`) jusqu'aux lots suivants.

## Petits écrans

Le moteur choisit l'une de trois densités de texte pour que la boîte et les choix tiennent dans la scène sans défilement. Si le cadre reste trop bas (téléphone en paysage), les choix passent sur une seconde page avec le pagineur existant, comme avant.

## Visuels

| Élément | Fichiers | Source (master conservé) |
| --- | --- | --- |
| Café Littoral, The Raven, L'Encre de Lune, Atelier Valdés, Plage des Silences | `assets/pixel-hd/scenes/<lieu>-<période>.webp`, 600 × 900 | `assets/scenes/*-<période>.png` |
| Appartement Cuivre et Lavande | `apartment-copper-*`, `apartment-lavender-*`, 1599 × 900 | `assets/scenes/apartment-*-*.png` |
| Vue générique de la baie (provisoire) | `lunea-bay.webp` | ciel et baie de `title-lunea.webp`, sans personnage |
| Esteban, Raven, Noah, Lily | `assets/pixel-hd/characters/<nom>.webp` | `assets/characters/sprites/*.png` |

Les dérivés sont produits par `python tools/pixel-hd.py` : réduction, accentuation légère, 128 couleurs (décors) ou 96 couleurs (personnages), sans tramage, alpha binaire, WebP sans perte. Le script est déterministe ; il réécrit `assets/pixel-hd/manifest.json` et `manifest.js` (dimensions, empreintes des sources, lumières détectées).

**Lieux sans décor validé** : Marché couvert, Jardin des Camélias, Belvédère des Étoiles, Jetée des Souvenirs, Galerie Horizon, Rooftop, Vieux phare, boutiques et gare. Ils affichent provisoirement la vue de la baie. Les vignettes `roof.webp`, `city.webp`, `room.webp`, `romance.webp` et `apartment.webp` sont trop petites (moins de 300 px) pour une passe HD.

## Hors ligne

Cache PWA v51 : la feuille `scene.css`, `manifest.js` et les 33 images pixel HD (11,2 Mo) sont préchargés.

## Contrôles effectués

- `tests/active-story-viewport.mjs` : 27 étapes de dialogue sur les neuf formats (320 × 568 à 1920 × 1080), sans texte rogné, débordement ni commande masquée.
- `narrative-browser`, `deep-arcs-browser`, `multi-contact-browser`, `midnight-signature`, `portrait-smoke` (27 routes × 4 formats), `full-ux-audit` (345 écrans, aller-retour de sauvegarde) et `pwa` (cache v51, scènes pixel HD hors ligne) : réussis.
- Les 17 tests unitaires du moteur narratif : réussis.
- Captures de contrôle en 390 × 844, 320 × 568, 844 × 390 et 1920 × 1080 : arrivée, premier choix, Raven au Raven, Lily à L'Encre de Lune, retours relationnels.

Le titre de la scène reste présent pour les lecteurs d'écran (`.heading`, masqué à l'œil) et ne nomme que les personnages déjà présentés.

## Suite proposée

1. **RV-02** — Compagnon, Rencontres et Profil dans le même style : livré sur dev, voir [RV-02](CHANTIER-RV-02-PIXEL-HD.md).
2. **RV-03** — Téléphone, Moi, Souvenirs et Album.
3. **RV-04** — Expressions (environ six par personnage), avatars joueur, illustrations d'événements, décors des lieux manquants : production d'images nécessaire.
4. **RV-05** — Ambiance sonore, transitions entre périodes, recette complète.
