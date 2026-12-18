# Afterglow · Interface mobile 2.3

[Voir les huit écrans en taille réelle](interface-lunea.png)

![Accueil, compagnon, rencontres, rendez-vous, création, relation, téléphone et messages](interface-lunea.png)

La planche montre une partie de test en 390 × 844 pixels. Les contacts, les rendez-vous et les 1 200 Glow servent à présenter des écrans déjà débloqués. Une partie neuve commence avec 300 Glow.

## Parcours mobile

- Depuis **Compagnon**, touchez un prénom ou balayez la zone libre horizontalement. Le jeu mémorise le personnage choisi sans faire avancer l’heure. Les actions Parler, Rendez-vous et Cadeau restent juste au-dessus des cinq onglets.
- Pendant un **dialogue**, le bouton livre ouvre l’historique et suspend la lecture automatique. Fermez le panneau pour reprendre la scène. Les choix restent manuels.
- Dans **Téléphone**, ouvrez le Guide Urbain pour sélectionner une destination dans la liste. La vue carte conserve ses repères sur fond vide.
- Dans **Options**, les réglages de lecture et la réduction des animations restent disponibles. La préférence de mouvement du système est également respectée.

## Présentation sans illustrations

Les cadres des portraits, avatars, décors, cartes, photos, souvenirs et fonds d’écran restent vides. Les données de personnalisation et les choix d’équipement persistent dans les sauvegardes V2. Les sources graphiques sont conservées dans le dépôt. Le jeu ne les charge pas. Le cache hors ligne v61 contient le code, les styles, les polices et le manifeste. Les pictogrammes interactifs restent en SVG intégré et les icônes d’installation sont déclarées dans le manifeste.

Les styles de [l’interface mobile](../assets/pixel-hd/mobile.css) complètent [la typographie de Lunéa](../assets/pixel-hd/lunea.css). Les polices locales Cormorant Garamond et DM Sans sont livrées avec leurs [licences OFL](../assets/pixel-hd/fonts/).

## Vérification

Servir le dépôt à la racine sur le port 8080. Avec Node, Playwright et Chromium installés, lancer les contrôles depuis la racine du dépôt.

```sh
node tests/mobile-ui.mjs http://127.0.0.1:8080/
node tests/full-ux-audit.mjs http://127.0.0.1:8080/
node tests/lunea-browser.mjs http://127.0.0.1:8080/
node tests/pwa.mjs http://127.0.0.1:8080/
node tests/portrait-smoke.mjs http://127.0.0.1:8080/
node tests/menu-browser.mjs
node tests/midnight-signature.mjs
node tests/narrative-browser.mjs
node tests/active-story-viewport.mjs
```

L’audit Chromium couvre 26 écrans et leurs variantes sur neuf formats, dont 320 × 568 et 844 × 390. Il vérifie la géométrie des contrôles, les dimensions des cadres et le cycle d’export, d’import et de reprise. Le test mobile vérifie les cinq onglets, les dialogues et l’absence de requêtes d’illustrations. La réduction de l’espace disponible pendant la saisie du prénom a été simulée. La validation sur appareils physiques reste à faire.
