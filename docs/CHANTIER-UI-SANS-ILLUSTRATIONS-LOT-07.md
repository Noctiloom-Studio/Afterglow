# Afterglow — revue UX sans illustrations · lot 07
Branche dev. 22 routes, mode ARTWORK_ENABLED=false.
- Paramètres : préférences explicites avec état accessible (switch), distinction entre préférences enregistrées et fonctions audio/narratives futures ; sauvegardes et gestion de partie séparées.
- Import JSON v1 : validation avant aperçu, confirmation avant remplacement, annulation sans modification, conservation des préférences booléennes compatibles ; aucun serveur, aucune migration de la clé afterglow-ux-v1.
- Modales : retour du focus, focus initial sur Annuler, confinement de Tab, arrière-plan inerte, Échap pour fermer. La réinitialisation reste confirmée.
- Navigation : un onglet principal réinitialise même son propre historique ; agenda, paramètres, photomaton, profil et moments conservent le contexte de leur onglet d'origine quand présent.
- Tests ajoutés : import invalide, aperçu sans mutation, annulation, confirmation, préférences, contexte téléphone/moi, confirmation de reset.
Le lot 06 (ee7d3d5) a réussi les deux suites Chromium et le déploiement. Le lot 07 reste à recetter. Le test d'import exerce le parseur et le parcours de confirmation, pas encore le sélecteur de fichiers natif ni le téléchargement réel sur appareil. Aucun changement de main ou d'assets. Prochaine étape : dimensionnement des cadres à partir des mesures navigateur, puis audit final.
