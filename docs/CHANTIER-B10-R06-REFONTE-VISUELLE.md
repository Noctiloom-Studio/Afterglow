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


## Ordre des lots suivants
02 The Raven ; 03 Ateliers Valdés ; 04 L'Encre de Lune ; 05 Plage ; 06 Appartement ; 07 autres destinations ; 08 titre ; 09 portraits/sprites ; 10 illustrations narratives.
