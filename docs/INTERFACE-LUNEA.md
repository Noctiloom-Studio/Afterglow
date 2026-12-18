# Afterglow · Interface mobile 2.4

[Voir les huit écrans en taille réelle](interface-lunea.png)

![Accueil, compagnon, rendez-vous, dialogue, téléphone, messages, journal et relecture](interface-lunea.png)

La planche montre une partie de test en 390 × 844 pixels. Les contacts, les rendez-vous et les 1 200 Glow servent à présenter des écrans déjà débloqués. Une partie neuve commence avec 300 Glow.

## Parcours mobile

- Dans **Compagnon**, touchez un prénom ou balayez la zone libre horizontalement. Le jeu mémorise ce choix sans faire avancer l’heure. Les indications de lieu et d’horaire proviennent du calendrier du personnage. Pendant un rendez-vous, « Y aller » ouvre le lieu de rencontre avec le partenaire suivi. Si vous suivez une autre personne, « Agenda » ouvre le planning.
- En **dialogue**, les réponses apparaissent sous la réplique. Le livre ouvre le fil de la scène et suspend l’avance automatique. En mode Auto, une barre sur « Continuer » indique le délai de lecture lorsque les animations sont activées. Les choix restent manuels. Quitter une scène en cours demande confirmation.
- Après un **choix**, une pastille affiche la progression prévue et le souvenir éventuel. Le montant tient compte du plafond de 100. Le jeu applique les points une seule fois, quand vous terminez la scène. Si la place manque au-dessus du dialogue, la pastille remplace brièvement la date. La réduction des animations conserve le message et désactive la pulsation.
- Dans **Messages**, les échanges sont regroupés par créneau et les réponses sont placées au bas de l’écran. Si la personne suivie ne figure pas encore dans les contacts, l’ouverture du premier fil disponible conserve la sélection de Compagnon. Toucher explicitement un contact permet de le suivre.
- Pour **relire une rencontre**, utilisez « Relire » dans Compagnon ou le Journal, ou ouvrez le souvenir associé dans l’album. Balayez le texte, utilisez les boutons ou les flèches du clavier. La relecture suit les choix enregistrés et respecte le moment où les personnages se présentent. Elle ne modifie ni les relations, ni l’heure, ni les Glow.

Le lecteur reconstruit les répliques à partir du catalogue installé, de l’historique et des souvenirs antérieurs. Une réécriture du scénario pourra donc changer le texte relu. Si une ancienne branche ne peut plus être reconstruite, le lecteur indique que la relecture est indisponible.

- Dans **Téléphone**, ouvrez le Guide Urbain pour sélectionner une destination dans la liste. La vue carte conserve ses repères sur fond vide.
- Dans **Options**, les réglages de lecture et la réduction des animations restent disponibles. La préférence de mouvement du système est également respectée.

## Présentation sans illustrations

Les cadres des portraits, avatars, décors, cartes, photos, souvenirs et fonds d’écran restent vides. Les données de personnalisation et les choix d’équipement persistent dans les sauvegardes V2. Les sources graphiques sont conservées dans le dépôt. Le jeu ne les charge pas. Le cache hors ligne v63 contient le code, les styles, les polices et le manifeste. Les pictogrammes interactifs restent en SVG intégré et les icônes d’installation sont déclarées dans le manifeste.

Les styles de [l’interface mobile](../assets/pixel-hd/mobile.css), des [rencontres et dialogues](../assets/pixel-hd/immersive.css) et des [messages](../assets/pixel-hd/chat.css) complètent [la typographie de Lunéa](../assets/pixel-hd/lunea.css). Les polices locales Cormorant Garamond et DM Sans sont livrées avec leurs [licences OFL](../assets/pixel-hd/fonts/).

## Vérification

Servir le dépôt à la racine sur le port 8080. Avec Node, Playwright et Chromium installés, lancer les contrôles depuis la racine du dépôt.

```sh
node tests/narrative-replay.mjs
node tests/immersion-browser.mjs http://127.0.0.1:8080/
node tests/mobile-ui.mjs http://127.0.0.1:8080/
node tests/full-ux-audit.mjs http://127.0.0.1:8080/
node tests/lunea-browser.mjs http://127.0.0.1:8080/
node tests/pwa.mjs http://127.0.0.1:8080/
node tests/portrait-smoke.mjs http://127.0.0.1:8080/
node tests/menu-browser.mjs
node tests/midnight-signature.mjs
node tests/narrative-browser.mjs
node tests/active-story-viewport.mjs
node tests/multi-contact-browser.mjs
```

L’audit Chromium couvre 26 écrans et leurs variantes sur neuf formats, dont 320 × 568 et 844 × 390. Il vérifie la géométrie des contrôles, les dimensions des cadres et le cycle d’export, d’import et de reprise. Le test mobile vérifie les cinq onglets, les dialogues et l’absence de requêtes d’illustrations. Le test de relecture parcourt 863 branches de 367 scènes. Le test d’interface associé couvre sept formats, dont 568 × 320 en paysage, les répliques longues en très grand texte et la conservation de la sauvegarde. La réduction de l’espace disponible pendant la saisie du prénom a été simulée. La validation sur appareils physiques reste à faire.
