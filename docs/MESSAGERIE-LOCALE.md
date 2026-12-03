# Afterglow — Messagerie narrative locale
Décision validée le 02/12/2026 : téléphone à six applications, échanges textuels, aucun appel vocal ni visio. Les cinq onglets principaux restent inchangés. Le jeu reste gratuit, sans compte ni serveur obligatoire.
## Version actuelle
- Messages scénarisés et choix de réponses, historique individuel des quatre protagonistes, pagination et changement direct de conversation.
- Les autres applications sont Agenda, Contacts, Galerie, Journal et Réglages.
- Aucun bouton de pièce jointe ou sticker avant leur fonctionnement effectif.
## Extensions futures (périmètre validé ; modalités techniques proposées, non implémentées)
- Photos du photomaton : sélectionner un souvenir photographique déjà conservé localement, montrer un aperçu, confirmer l'envoi au protagoniste choisi et afficher une vignette dans l'historique. Une réponse narrative peut dépendre de la photo, de la relation et du contexte. Pas de partage extérieur ni import de photos personnelles.
- Émoticônes/stickers exclusifs Afterglow : collection locale en pixel art HD, expressions et identité des quatre protagonistes, illustrations originales et sélection compacte. Libellé textuel accessible ; aucune obligation d'achat ni tirage aléatoire.
- Autres évolutions envisageables : messages spontanés scénarisés, indicateurs non lus, invitations et rappels des souvenirs partagés. Pas de génération de conversations externe.
## Contraintes proposées pour la future intégration
Prévoir des messages discriminés par type (text, photo, sticker), avec référence stable à un souvenir ou un sticker local plutôt qu'une image encodée en base64 dans chaque message. Les anciens messages {text,mine} doivent rester lisibles ; versionner toute migration et tester import/export. Pas de migration dans ce lot. Les messages en attente et les notifications suivent le temps fictif. Pas de gains relationnels automatiques répétables par envoi de médias.
Sur mobile, conserver l'historique paginé et les réponses accessibles ; ouvrir les sélecteurs de médias dans un panneau dédié, puis mesurer leurs emplacements avant production des assets. Respecter Copper Midnight V3, proportions et contraste.

## B05 — Stabilisation du 03/12/2026
Les réponses conversationnelles et les décisions de rendez-vous ont des files indépendantes ; annuler une invitation retire ses décisions en attente. Un bonjour n'est proposé que lorsqu'il est effectivement disponible. Le compteur par contact et le compteur de l'application se mettent à jour à l'ouverture du fil ; les SMS reçus lors d'une avance du temps, d'une activité ou d'une scène sont annoncés dans le bandeau existant. L'ouverture d'un fil le considère lu, sans distinction par page. Les sujets spontanés privilégient le contact dont le dernier sujet est le plus ancien. Les extensions médias restent hors périmètre. La DA active est Glass Horizon.
