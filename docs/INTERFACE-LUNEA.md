# Afterglow · Lunéa

[Planche des huit écrans en taille réelle](interface-lunea.png)

![Titre, compagnon, rencontres, rendez-vous, création, relation, téléphone et messages](interface-lunea.png)

Captures de la version de développement en 390 × 844. La partie de test fournit des contacts, un rendez-vous, des messages et un solde de démonstration. Une partie neuve commence toujours avec 300 Glow.

## Parcours à essayer

- **Accueil.** Démarrez une partie ou reprenez la sauvegarde automatique. Les choix d’apparence se retrouvent dans le portrait du joueur sur Compagnon et Moi.
- **Compagnon.** Touchez un portrait en haut pour suivre Esteban, Raven, Noah ou Lily. Le changement est enregistré sans avancer l’heure. Les rendez-vous acceptés disposent d’un accès à l’agenda pendant le créneau concerné.
- **Dialogue.** Le livre suspend la lecture et ouvre le fil de la scène, y compris les réponses choisies. Avant et Après parcourent les répliques. Reprendre ou Échap rend la main à la scène. Auto s’arrête aux choix et aux conclusions. Le réglage est partagé avec les options de lecture.
- **Téléphone.** Le point rose signale un message non lu. Les derniers SMS accompagnent les réponses dès que la place le permet. La pagination conserve le reste du fil.

## Intégration

La feuille [lunea.css](../assets/pixel-hd/lunea.css) complète le [format téléphone](CHANTIER-INTERFACE-2.1.md). Les quatre dessins de référence, les décors par période et les calques d’avatar proviennent des ressources Pixel HD existantes. Les polices latines Cormorant Garamond 600 et DM Sans variable proviennent de Fontsource 5.3.1. Les [licences OFL](../assets/pixel-hd/fonts/) accompagnent les fichiers locaux. Le cache PWA v59 inclut les polices et la feuille de style.

Le journal reconstitue la scène depuis le nœud initial jusqu’à la réplique courante en suivant les choix enregistrés. Cette lecture utilise les variantes du moteur et respecte le moment où chaque identité est révélée. Elle n’applique aucun effet narratif. Le format de sauvegarde V2 reste inchangé.

## Recette

Avec le dépôt servi sur le port 8080, Node, Playwright et Chromium installés, exécuter les contrôles suivants.

```sh
node tests/lunea-browser.mjs http://127.0.0.1:8080/
node tests/full-ux-audit.mjs http://127.0.0.1:8080/
node tests/portrait-smoke.mjs http://127.0.0.1:8080/
node tests/active-story-viewport.mjs
node tests/midnight-signature.mjs
node tests/menu-browser.mjs
node tests/pwa.mjs http://127.0.0.1:8080/
```

Sous Chromium, le parcours de 26 routes et de leurs variantes sur les neuf formats de référence a validé la géométrie des contrôles, la parité des actions et l’aller-retour du fichier de sauvegarde. Les tests de scènes ont couvert 27 répliques et une modale par format. Un essai complémentaire a simulé la réduction du viewport pendant la saisie du prénom. La recette tactile sur appareils physiques et la validation artistique par le studio restent ouvertes. Les tenues spécifiques à chaque scène et les décors encore provisoires conservent les limites de la version Pixel HD existante.
