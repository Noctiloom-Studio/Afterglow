> **ARCHIVÉ — 02/12/2026.** Le pack décoratif a été retiré du jeu à la demande utilisateur. Les instructions ci-dessous sont historiques ; ne pas exécuter l'installateur sans nouvelle validation. L'interface active utilise le socle CSS et les pictogrammes SVG simples.

# Afterglow — Copper Midnight V3 : intégration candidate

Le pack contient les 115 PNG de référence et 33 dérivés runtime. Les boutons, panneaux et dialogues utilisent des bordures 9-slice, les cinq icônes de navigation ont des états normal/actif, les interrupteurs utilisent les PNG. Les trois pictogrammes manquants (contacts, téléphone, galerie) reprennent les tracés SVG existants sur le médaillon de la planche. Les petites icônes non couvertes restent en SVG. Les jauges gardent leurs valeurs continues. Les variantes PWA restent des propositions, sans remplacement de l'icône actuelle. Tous les masters ne sont pas utilisés par le CSS candidat.

## Installation locale

Depuis le dossier extrait, exécuter `python install_copper_midnight.py /chemin/vers/Afterglow --check` puis la même commande sans `--check`. Le script copie les assets, ajoute une feuille CSS après Copper Midnight V3, enrichit le helper SVG sans modifier les routes et ajoute les ressources référencées au cache PWA. Il refuse les conflits et est idempotent. Aucun commit ni push automatique.

## QA et publication

Au moment de la consultation, main et dev étaient identiques. Respecter AGENTS.md : installer sur dev, lancer les contrôles existants (portrait-smoke, full-ux-audit, midnight-signature, pwa) et inspecter les écrans avant de promouvoir sur main. Le test Chromium d'une maquette isolée (CSS et PNG intégrés dans la page) passe sans débordement à 8 résolutions sur 9 ; la maquette déborde à 844×390. Les cinq icônes et la jauge à 37 % sont présentes aux 9 résolutions. Les contrôles des 22 routes, du service worker réel et des sauvegardes n'ont pas été exécutés. Le dépôt distant n'a pas été modifié. Le pack n'est pas une release prête à déployer sans QA.
