# Afterglow — revue UX sans illustrations · lot 05
Branche dev. 22 routes, mode ARTWORK_ENABLED=false.
- Album : filtre persistant durant la pagination, sélection annoncée, compte de souvenirs, entrées récentes en premier, retour à la page d'origine depuis le détail. Aucun déblocage supplémentaire.
- Détail : suppression du titre dupliqué, affichage du personnage et du jour, retour contextuel. Les photos enregistrées sont présentées dans leur composition à quatre emplacements.
- Photomaton : trois cadres sélectionnables directement, aperçu flexible, enregistrement et retour explicites. Séparation de l'index du souvenir et du choix du cadre. Déduplication existante conservée ; message adapté si la photo existe déjà.
- Les nouveaux souvenirs photo reçoivent uniquement des métadonnées optionnelles frame/gender/name, sans image binaire ni migration de la sauvegarde v1. Les anciennes photos sont reconnues par leur titre ; pour celles-ci, l'avatar/nom courant sert de repli faute de métadonnées historiques. Les identifiants existants restent inchangés. Le partage en messagerie n'est pas implémenté.
- Correction du test lot 04 : la pagination décompose le conteneur .journal-entries ; le contrôle cible désormais les cartes .note-entry à l'intérieur de .screen-notes, et conserve les assertions de présence, de filtrage et de contenu.
- Tests ajoutés : filtre album, cadre sélectionné, conservation d'une photo, ouverture, retour et déduplication. Les captures et mesures réelles restent produites en CI.
Le commit 79b21cc avait réussi le test signature et le déploiement, mais échoué au contrôle de sélecteur du journal. Les résultats du lot 05 restent à confirmer. Aucune modification de main ni des illustrations.
