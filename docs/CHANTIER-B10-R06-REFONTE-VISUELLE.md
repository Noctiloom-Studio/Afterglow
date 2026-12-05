# B10-R06 — Refonte visuelle immersive

## Périmètre
Refonte des illustrations uniquement. Conserver Glass Horizon — Signature Edition, le canon, les identités physiques, les mécaniques et les sauvegardes. Développer sur dev ; promouvoir sur main seulement après validation et CI réussie. Ne pas réactiver globalement ARTWORK_ENABLED avant recette et validation séparée.

## Référence artistique proposée : Lunéa — Cinematic Pixel Art
Pixel art HD cinématique, perspective à hauteur humaine, décors contemporains côtiers crédibles, profondeur, lumière directionnelle, ombres naturelles, palette cuivre/ambre/bleu nuit/violet. Aucun texte, UI ni personnage incrusté dans les fonds. Les sprites restent séparés. Composition sûre pour cover et ratios réels du REGISTRE-CADRES-V2.md ; contrôler neuf résolutions, sans déformation. Chaque lieu : quatre fichiers individuels, même caméra, même architecture et même mobilier ; seules les conditions lumineuses, le ciel et les éléments temporels évoluent.

## B10-R06.01 — Café Littoral
Référence journée validée par le responsable du projet le 04/12/2026. Image source originale : `a_detailed_pixel_art_scene_of_an_inviting_coastal.png` (1024 × 1536, RGB, PNG).
SHA-256 : `4833aa2615aaea8cfdf5f5b4ab9e6a68143cd94847bac2f02a8588ad9691db59`.
La référence binaire originale est archivée sur dev dans `assets/scenes/cafe-afternoon.png`, avec les trois autres PNG originaux validés. Les empreintes Git correspondent exactement aux fichiers sources.

Canon : établissement familial rénové par Noah, face à la mer. Composition validée : comptoir à gauche, vitrine de pâtisseries, machine à café, deux suspensions cuivre, photographies murales, baies sur la promenade et le phare, banquette et tables à droite, allée centrale libre. Aucun changement de composition autorisé pour les variantes.

- Matin : validé — `assets/scenes/cafe-morning.png`.
- Journée : validée — `assets/scenes/cafe-afternoon.png`.
- Soir : validé — `assets/scenes/cafe-evening.png`.
- Nuit : validée — `assets/scenes/cafe-night.png`.

Les quatre illustrations ont été validées par le responsable du projet le 04/12/2026. PNG originaux 1024 × 1536, sans conversion ni perte ; transfert des WebP sans perte bloqué, donc chemins PNG utilisés dans timedScenes et manifeste. Les anciens WebP restent présents jusqu'à la recette graphique et au contrôle des références. ARTWORK_ENABLED=false demeure inchangé ; aucune réactivation globale, aucun changement de gameplay. Recette CI et rendu graphique réel à vérifier séparément avant promotion sur main.


## B10-R06.02 — The Raven
Les quatre décors intérieurs sont validés par le responsable du projet le 04/12/2026. La version du soir est la référence artistique : comptoir en bois sombre à gauche, suspensions cuivrées, banquettes bordeaux, allée centrale et grandes baies donnant sur Lunéa et son phare. Les variantes conservent le cadrage et le mobilier ; les essais de façade extérieure et la planche comparative sont écartés.

- Matin : `assets/scenes/raven-morning.png`.
- Après-midi : `assets/scenes/raven-afternoon.png`.
- Soir (référence) : `assets/scenes/raven-evening.png`.
- Nuit : `assets/scenes/raven-night.png`.

PNG originaux 1024 × 1536, sans conversion ni perte ; empreintes Git vérifiées contre les sources. Raccordement à timedScenes.restaurant et au manifeste. Les anciens WebP sont conservés jusqu'à la recette graphique. ARTWORK_ENABLED=false reste inchangé ; aucun changement de gameplay. Recette CI et rendu graphique à vérifier avant promotion.

## B10-R06.03 — Les Ateliers Valdés
Les quatre décors du studio photographique d'Esteban sont validés le 04/12/2026. La version du soir est la référence artistique : deux fenêtres cintrées sur la côte de Lunéa, canapé en cuir à gauche, bureau, étagère d'appareils photo, trois photographies encadrées, trépied et fond de shooting à droite, espace central libre. Les variantes conservent la composition générale ; seules les ambiances lumineuses évoluent, avec de légères variations de détails dues à la génération. Les essais hors sujet et planches groupées sont écartés.

- Matin : `assets/scenes/atelier-morning.png`.
- Après-midi : `assets/scenes/atelier-afternoon.png`.
- Soir (référence) : `assets/scenes/atelier-evening.png`.
- Nuit : `assets/scenes/atelier-night.png`.

PNG originaux 1024 × 1536, sans conversion ni perte ; empreintes Git vérifiées contre les sources. Raccordement à timedScenes.atelier et au manifeste. Les anciens WebP sont conservés jusqu'à la recette graphique. ARTWORK_ENABLED=false reste inchangé ; aucun changement de gameplay. Recette CI et rendu graphique à vérifier avant promotion.

## B10-R06.04 — L’Encre de Lune
Les quatre décors de la librairie de Lily sont validés le 04/12/2026. La version du soir est la référence artistique : bibliothèques en bois sombre, mezzanine, échelle, fauteuil bordeaux, grandes baies sur la rue de Lunéa, suspensions cuivrées et tapis lunaire. Les variantes conservent la composition générale et modifient principalement les ambiances lumineuses.

- Matin : `assets/scenes/books-morning.png`.
- Après-midi : `assets/scenes/books-afternoon.png`.
- Soir (référence) : `assets/scenes/books-evening.png`.
- Nuit : `assets/scenes/books-night.png`.

PNG originaux 1024 × 1536, sans conversion ni perte ; empreintes Git vérifiées contre les sources. Raccordement à timedScenes.books et au manifeste. Les anciens WebP sont conservés jusqu’à la recette graphique. ARTWORK_ENABLED=false reste inchangé ; aucun changement de gameplay. Recette CI et rendu graphique à vérifier avant promotion.

## B10-R06.05 — Plage de Lunéa
Les quatre décors de la plage de Lunéa sont validés le 04/12/2026. La version du soir est la référence artistique : promenade en bois, palmier, café fleuri, plage et ville côtière. Les variantes conservent le cadrage général et déclinent les ambiances lumineuses.

- Matin : `assets/scenes/beach-morning.png`.
- Après-midi : `assets/scenes/beach-afternoon.png`.
- Soir (référence originale) : `assets/scenes/beach-evening.png`.
- Nuit : `assets/scenes/beach-night.png`.

PNG originaux 1024 × 1536, sans conversion ni perte ; empreintes Git vérifiées contre les fichiers transférés. Raccordement à timedScenes.beach et au manifeste. Les anciens WebP sont conservés jusqu’à la recette graphique. ARTWORK_ENABLED=false reste inchangé ; aucun changement de gameplay. Recette CI et rendu graphique à vérifier avant promotion.

## B10-R06.06 — Appartement : Cuivre
Les quatre ambiances temporelles Cuivre sont validées le 04/12/2026. Décor paysage natif 1672 × 941, proche du 16:9 ; originaux préservés, pas de rééchantillonnage artificiel. Cible 1920 × 1080 et bandeau 1200 × 400 à vérifier lors de la recette. Le PNG après-midi est réencodé sans perte pour la limite de transfert ; pixels identiques, original préservé en transit privé.

- morning : `assets/scenes/apartment-copper-morning.png` (Git 586ded48ce96b5452c6db75fd1551168b11672f7).
- afternoon : `assets/scenes/apartment-copper-afternoon.png` (Git 2ddee2ca120374cdf52365b51e523ef2afc4d7cf).
- evening : `assets/scenes/apartment-copper-evening.png` (Git 86914b01ef78deff842757060ef219066ed9ba03).
- night : `assets/scenes/apartment-copper-night.png` (Git 8e369a2fe67a306d7bddf934f28bb7bd90dc3ed6).

Sélection par thème équipé et période pour room et apartment ; bandeau Moi utilise la même sélection. Les autres thèmes (Minuit, Maison du littoral, Atelier bohème) gardent leur illustration de repli historique en attendant leurs quatre variantes respectives. ARTWORK_ENABLED reste false ; anciens fichiers conservés. Aucun changement de gameplay. Recette CI et rendu graphique à vérifier.

## B10-R06.06 — Appartement : Lavande
Les quatre ambiances sont validées le 05/12/2026. Décor paysage natif 1672 × 941, palette lavande, crème et bois ; même composition et mobilier pour les quatre périodes, variations lumineuses et légères variations de texture issues de la génération. PNG originaux transférés sans conversion ni perte ; empreintes Git identiques aux sources.

- morning : `assets/scenes/apartment-lavender-morning.png` (Git 757fbb852dee3a5c0f1fb01b30163c73340fa035).
- afternoon : `assets/scenes/apartment-lavender-afternoon.png` (Git 563e2568f77d46543db2d5839fdb6d23440bc78c).
- evening : `assets/scenes/apartment-lavender-evening.png` (Git 651f69045c099b173bcfe7dbf2f92a687deb0ec7).
- night : `assets/scenes/apartment-lavender-night.png` (Git a0cf871948383afc884310de25d2661526ff5f01).

Sélection par thème équipé et période pour room et apartment, y compris le bandeau Moi. ARTWORK_ENABLED reste false ; aucun changement de gameplay. Recette CI et rendu graphique à vérifier avant promotion.

## Ordre des lots suivants
06 Appartement (trois thèmes restants) ; 07 autres destinations ; 08 titre ; 09 portraits/sprites ; 10 illustrations narratives.
