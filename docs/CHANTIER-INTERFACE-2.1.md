# Chantier Interface 2.1 — format téléphone unique et habillage des écrans de jeu

Branche dev, 17/12/2026. Demande du responsable : « Directement sur dev » (pas de maquette), puis
« Taille unique sur mobile, tablette et PC ! » avec le choix « Format téléphone partout ».

## Format unique
- Au-delà de 500 px de large, `#app` est un cadre téléphone aux proportions 390 × 844 :
  hauteur `min(100dvh − 24px, 932px)`, largeur `clamp(320px, hauteur × 0,4621, 430px)`, centré.
  En dessous de 501 px (vrai téléphone), le jeu remplit l'écran comme avant.
- Toutes les requêtes média `max-width:699px` / `min-width:700px` deviennent `500px` / `501px`.
  Les seuils de hauteur liés à l'ancienne largeur `65dvh` (553,85 / 538,46 / 554 / 769 px) ont été
  recalculés sur la nouvelle largeur (803 / 781 / 803 px, et la condition 769 tombe).
- Plus aucune mise en page « tablette » ou « bureau » : mêmes écrans, même pagination partout (B09).
- Test : `tests/midnight-signature.mjs` vérifie la nouvelle formule du cadre.

## Habillage des écrans (`assets/pixel-hd/interface.css`)
Même langage que le menu 2.1, peinture seulement (aucune dimension, marge ni grille modifiée) :
- décor pixel HD voilé derrière chaque écran (`pxBackdropFor`, table `PX_BACKDROP`) : lieu du
  personnage pour Profil, lieux réels fixes ailleurs (café, restaurant, plage, librairie, atelier,
  appartement) ; aucun décor sur Compagnon, scènes, dialogue et photomaton, déjà illustrés ;
- verre marine Glass Horizon pour panneaux, tuiles et bulles, liseré champagne ;
- boutons secondaires en verre, principaux en grenat biseauté ;
- onglets actifs crème (Profil, Souvenirs, Journal, choix du contact) comme les Options ;
- jauges segmentées pixel, barre d'état et barre de navigation au même cadre (onglet courant éclairé).

Cache `afterglow-shell-v58`. Validation du responsable requise avant promotion main.
