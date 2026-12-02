# Afterglow — Audit de nettoyage et cadrage
Base : commit 87c300d, workflow 46875866931. 251 pages, neuf résolutions, import/export réel réussi. Trois défauts : garde-robe 844×390, messages 1024×768 et 1366×768. Inspection de la planche 390×844 et lecture des 22 routes. Le mode sans illustrations reste actif.
| Route | Nettoyage |
|---|---|
| title | Supprimer le deuxième cartouche de titre |
| create | Conserver le choix et la précision d'accès aux romances |
| custom | Supprimer prénom et légende dupliqués dans l'aperçu ; avatar contain centré |
| companion | Supprimer rappel jour/période, raccourci Agenda et lien Moi redondant ; garder profil, message, temps, quatre actions relationnelles |
| encounters | Supprimer le sous-titre décoratif ; portraits centrés |
| profile | Supprimer le prénom répété ; conserver métier/âge dans cartouche distinct, cinq jauges |
| dialog | Titre Dialogue, nom affiché par le locuteur ; un seul emplacement de lieu |
| dates | Supprimer texte Choix du lieu ; conserver flèches et choix direct, complémentaires |
| scene | Supprimer lieu du sous-titre, conservé dans la scène |
| phone | Six applications uniquement, supprimer liste doublon des conversations ; garder horloge fictive |
| messages | Un historique, un sélecteur de contact, un bloc de réponses ; pagination sur tous les formats |
| agenda | Supprimer jour du titre et travail (reste dans Moi) ; conserver cycle et rendez-vous |
| contacts | Fiche et message distincts, pas de doublon |
| notes | Supprimer sous-titre décoratif, garder filtre |
| memories | Supprimer mention Photo redondante avec le titre ; garder accès photomaton |
| memory | Un seul Retour en en-tête ; retirer bouton Album doublon de navigation pour un souvenir valide |
| photo | Supprimer Retour en pied et mention avec/jour répétée ; garder trois cadres et conservation |
| me | Supprimer jour/solde déjà en barre haute ; six accès préservés |
| apartment | Supprimer solde dupliqué et légende d'ambiance déjà indiquée dans les choix |
| wardrobe | Supprimer tenue répétée et texte technique ; ajuster paysage |
| moments | Supprimer nom et jour répétés, libellé générique des activités |
| settings | Supprimer nom/jour redondants dans résumé ; préserver avertissements de sauvegarde |
Les raccourcis réellement contextuels et les six applications précédemment validées sont conservés. Le travail reste accessible depuis Moi ; agenda depuis téléphone/Moi/rendez-vous ; aucune fonctionnalité perdue.
## Cadrage
Centrage horizontal des portraits, avatars, sprites et décors ; contain pour avatars de personnalisation, garde-robe et détail de souvenir, cover centré pour portraits de rencontre, décor et cellules photo. Sprites 2:3 indépendants du décor, ancrés en bas. Limites explicites sur les images et conteneurs. Cartouche de profil distinct du portrait, pas de dégradé masquant l'avatar ou le souvenir. Suppression du label de décor superposé au label de lieu. Le test relève aussi coordonnées, dimensions naturelles des gabarits, centrage et débordement des images, actions dupliquées sur la page. Les mesures de gabarits ne prouvent pas le cadrage d'assets finaux, qui restent désactivés.
Les nouveaux résultats doivent être confirmés en CI. Ne pas modifier main.

## Correctif du profil (signalement sur Android)
Les captures utilisateur montrent un vide à gauche sur Relation, Portrait et Souvenirs. Le test du commit a185c94 confirme le décentrage et les débordements du profil. La grille interne imposait les rangées mais pas sa colonne, et conservait un alignement hérité du mode flex. Le correctif impose une seule colonne pleine largeur, des zones explicites portrait/cartouche, un alignement stretch et une hauteur bornée en pagination. Le test de régression couvre les quatre personnages, les trois onglets et les neuf tailles, compare largeur et centrage de l'image et du cartouche et vérifie leur empilement. Suppression supplémentaire du bouton Pas maintenant en doublon du Retour de Dialogue, signalé par l'audit. Aucun changement de sauvegarde ou d'asset. Le résultat CI reste à confirmer.
