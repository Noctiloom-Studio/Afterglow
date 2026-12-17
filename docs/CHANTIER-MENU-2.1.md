# Menu principal 2.1 — écran titre, nouvelle partie, sauvegardes, options (pixel art HD)

**Statut : sur dev, à valider par le responsable du projet avant toute promotion sur main.**

Lancé le 17/12/2026 à la demande du responsable (« Revamp d'Afterglow 2.1 » : reprendre les codes les plus populaires du genre, UI et UX de premier plan, DA pixel art HD). Maquette validée : quatre écrans interactifs sur Claude Design ; le responsable a retenu les deux ajouts proposés (« Garder les deux ») : plusieurs emplacements de sauvegarde et de nouveaux réglages de lecture. Intégration sur dev demandée le même jour (« Oui, sur dev »).

## Ce que change ce chantier

- **Écran titre** : visuel de Lunéa en pixel HD (dérivé du master `title-lunea`), logo calligraphié et médaillon, poussières lumineuses, menu en bas. Avec une partie en cours, une carte « Continuer » montre le visage du personnage suivi, la date et le moment. Entrées : Nouvelle partie, Charger une sauvegarde, Options. L'import de fichier passe dans l'écran de chargement. Sur les cadres bas (téléphone en paysage), le menu passe sur une rangée de trois.
- **Nouvelle partie en un écran** (route `create` ; `custom` reste un alias) : aperçu de l'avatar en calques (base, teint, cheveux, yeux) au-dessus d'un panneau à trois onglets :
  - *Identité* : prénom ;
  - *Apparence* : nuanciers cheveux (4), yeux (4), teint (5) ;
  - *Rencontres* : préférence Tous / Hommes / Femmes. Les quatre romances restent accessibles ; la préférence ne fait que choisir le premier personnage suivi, comme avant.

  Choix Homme / Femme au-dessus de l'aperçu. Sur un téléphone en paysage, l'écran se pagine (aperçu, puis personnalisation), comme les autres écrans.
- **Emplacements de sauvegarde** (route `saves`, deux modes) :
  - *Charger* : la sauvegarde automatique (la partie en cours, clé inchangée) plus trois emplacements. Chaque carte montre une vignette (décor du lieu du personnage suivi et son visage), la date du jeu, le prénom, le personnage suivi et son affinité en cœurs, ainsi que la date d'enregistrement et les Glow. Viennent ensuite « Reprendre / Charger la partie », Importer, Exporter et un résumé des quatre relations.
  - *Sauvegarder* (depuis Options › Partie) : les trois emplacements. Remplacer un emplacement occupé demande une confirmation.
  - Charger un emplacement par-dessus une partie en cours demande une confirmation. Les réglages actuels du joueur sont conservés au chargement.
- **Options à onglets** :
  - *Lecture* : aperçu d'une réplique, vitesse du texte (5 crans, de Lente à Instantanée), avance automatique, passer le texte déjà lu, taille du texte (3 tailles), passer les scènes intimes (préférence existante) ;
  - *Son* : curseurs Musique et Bruitages, de 0 à 100 %. Préférence enregistrée, l'audio est toujours à venir ;
  - *Affichage* : plein écran (sur les appareils compatibles), réduire les animations ;
  - *Partie* : état de la sauvegarde, sauvegarder dans un emplacement, charger, exporter, importer, retour au titre, réinitialiser.

  Les onglets restent en haut de chaque page quand l'écran se pagine.
- **Réglages branchés dans les scènes** :
  - la vitesse règle le délai d'apparition par mot (70, 50, 34, 18 ou 0 ms ; 34 ms comme avant par défaut) ;
  - la taille agrandit le texte de la boîte de dialogue (×1, ×1,12, ×1,25), et le calibrage de la boîte (`vnSettle`) en tient compte ;
  - avance automatique : la réplique suivante arrive seule après un délai proportionnel à sa longueur. Elle n'agit que sur « Continuer » : jamais sur un choix ni sur la fin d'une scène ;
  - texte déjà lu : les répliques lues (identifiant `scène:nœud`, mémorisé pour toutes les parties de l'appareil) s'affichent d'un coup et défilent seules. Le défilement s'arrête au premier choix ou au premier texte nouveau ;
  - réduire les animations : coupe le panoramique, les poussières, le clignement, les fondus et l'apparition mot à mot, en plus de la préférence « mouvement réduit » de l'appareil.
- **Préférences conservées** : commencer une nouvelle partie ou réinitialiser garde les réglages du joueur ; avant, ils revenaient aux valeurs par défaut.

Mécaniques de jeu, tarifs et textes narratifs inchangés. Les cinq onglets principaux et la mise en page Glass Horizon ne changent pas.

## Sauvegardes

- La partie en cours reste sous la même clé (`afterglow-narrative-v2:<chemin>`) ; export et import inchangés.
- Nouvelles clés locales :
  - `…:slot:1` à `…:slot:3` : `{at, state}` ;
  - `…:saved-at` : date de la dernière sauvegarde automatique ;
  - `…:seen` : répliques déjà lues.
- `settings` passe à `{music, sound, skip, textSpeed, auto, skipRead, textSize, calm}`. Une ancienne sauvegarde se charge : `music` et `sound` booléens deviennent 80 % (vrai) ou 0 (faux), les valeurs hors bornes sont ignorées. Aucune rupture.

## Visuels

| Élément | Fichiers | Source |
| --- | --- | --- |
| Écran titre | `assets/pixel-hd/scenes/title-lunea.webp` (507 × 900) | `assets/scenes/title-lunea.webp`, même chaîne que les décors |
| Logo | `assets/pixel-hd/ui/logo.webp` (313 × 100) | tracé à la police Gabriola, dégradé cuivre, contour pixel |
| Médaillon | `assets/pixel-hd/ui/emblem.webp` (64 × 64) | icône de l'application |
| Avatars joueur | `assets/pixel-hd/avatars/{m,f}-{base,skin-0…4,hair-*,eyes-*}.webp` (212 × 392 et 203 × 380) | masters `assets/characters/avatars/player-{m,f}.png`, générés sur SpriteCook (compte v***, 24 crédits, accord du responsable), réduits puis découpés en calques recolorables |

Tout sort de `python tools/pixel-hd.py menu` (Pillow seul, déterministe ; seule la partie menu est recalculée, les lots précédents ne changent pas). Les calques sont identiques au pixel près à ceux de la maquette. Les avatars sont nets à toute échelle grâce à `pxCrisp`, étendu à la classe `px-crisp`.

## Hors ligne

Cache PWA v57 : `menu.css`, l'écran titre, le logo, le médaillon et les 30 calques d'avatar s'ajoutent au préchargement.

## Tests

- Nouveau `tests/menu-browser.mjs` (ajouté à la CI Midnight UI). Il vérifie :
  - le titre et la création en un écran (calques, prénom gardé d'un onglet à l'autre) ;
  - la vitesse, la taille, l'avance automatique et le texte déjà lu sur une vraie nouvelle partie (défilement jusqu'au premier choix, puis arrêt) ;
  - les curseurs, les emplacements (enregistrer, confirmation de remplacement, chargement avec réglages conservés) ;
  - les anciens réglages booléens et la carte « Continuer ».
- `midnight-signature.mjs` : titre pixel HD, menu compact en bas, création en un écran à toutes les tailles.
- `pwa.mjs` : cache v57 ; titre, logo, médaillon et calques d’avatar disponibles hors ligne.
- `portrait-smoke.mjs` : l'interrupteur vérifié devient « Avance automatique », car la musique est un curseur.
- `full-ux-audit.mjs` : export depuis Options › Partie, import depuis l'écran de chargement.
- `narrative-browser`, `active-story-viewport`, `deep-arcs-browser`, `multi-contact-browser` : la nouvelle partie ne passe plus par un second écran.

## Hors champ

- L'avatar n'apparaît pour l'instant que dans la création. La pastille joueur et la silhouette du Photomaton restent celles de RV-03.
- L'audio reste à venir : les volumes sont enregistrés mais ne pilotent rien.
- Pas d'historique des répliques (backlog) dans ce chantier.
