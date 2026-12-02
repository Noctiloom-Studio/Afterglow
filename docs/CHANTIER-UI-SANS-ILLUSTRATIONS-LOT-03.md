# Afterglow — revue UX sans illustrations · lot 03
Le mode sans illustrations reste actif ; aucun asset, aucune route et aucune mécanique ajoutés.
## Travail
- Dialogues et scènes : séparation du décor, de la parole et des choix. Alignement à gauche des réponses, hiérarchie plus lisible, cibles tactiles de 44 px en portrait.
- Rendez-vous : six destinations conservées, flèches nommées pour les lecteurs d'écran, indicateur de sélection visible et suppression du doublon du nom du lieu. Miniatures compactes, cadre principal flexible.
- Messagerie mobile : sélecteur direct des quatre conversations au lieu du bouton Contacts qui ouvrait les fiches. La conversation sélectionnée est identifiée, la dernière page est affichée au changement. Réponses toujours présentes en pied.
## QA
Le commit 21d4ba0 avait terminé les deux workflows Chromium et le déploiement avec succès. Le test Portrait smoke est complété par des assertions de changement de conversation, sélection des destinations et choix narratif. Les nouvelles captures et mesures restent produites par le workflow existant.
Le lot n'est pas une validation visuelle finale. Les dimensions des emplacements sont encore des cadres CSS adaptatifs ; les masters graphiques ne sont pas définis par ce lot. Aucun changement de main.
