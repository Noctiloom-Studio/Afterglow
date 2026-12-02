# Afterglow — Audit UX complet · rapport initial
## Base auditée
Commit 078f9c1 (dev). Portrait smoke, Midnight UI viewport checks et Pages réussis. Relevé de 115 pages sur quatre tailles portrait ; 24 captures 390×844 inspectées, représentant les 22 routes. Deux pages pour Souvenirs et Paramètres, les autres routes une page sur ce format. Mode sans illustrations maintenu.
## Constats
- Création : ratio 2:3 confirmé (180×269). Garde-robe : une page (370×332). Les deux améliorations du lot 08 sont confirmées.
- Dialogue sur 320×568 : décor réduit à 300×84. Déclencher la pagination si la scène descend sous 130 px ; réserver au moins 135 px à l'illustration sur le format portrait paginé.
- Paramètres : deux pages à 390×844 ; tentative de composition compacte directe avec fallback de pagination.
- Création depuis une ancienne partie : le bandeau affichait le jour et solde anciens. Afficher Nouvelle histoire pendant create/custom.
- La navigation est cohérente dans les captures ; certaines pages à contenu court (Contacts, Moi, Journal) comportent volontairement de l'espace libre. Les zones de cadrage réelles ne doivent pas être confondues avec la taille source.
## Recette élargie
Ajout de tests/full-ux-audit.mjs : les 22 routes sur les neuf tailles de la charte (198 combinaisons nominales), inspection des pages, actions hors cadre, débordements y compris desktop, erreurs JS/HTTP, absence de requêtes vers assets de lieux/personnages, dimensions, captures tablette/PC/portrait. Test réel export via téléchargement Chromium, sélection de fichier via filechooser, confirmation et reprise après rechargement. Le contrôle utilise des données de test ; il ne touche pas à une partie du joueur.
## Statut
Corrections intégrées à dev ; le nouveau workflow doit établir leurs résultats. Pas de validation finale anticipée. Les éventuels défauts desktop, clavier virtuel, Safari iOS et appareils physiques restent à examiner. Aucun fichier artistique ni main modifié. Ne pas réactiver les illustrations avant validation utilisateur.

## Résultats de l'audit initial
Le workflow 46875866931 a inspecté 251 pages ; l'import/export réel a réussi. Trois débordements ont été détectés (844×390 garde-robe, 1024×768 et 1366×768 messages). Voir [AUDIT-NETTOYAGE-CADRAGE.md](AUDIT-NETTOYAGE-CADRAGE.md) pour le nettoyage des 22 routes et la recette renforcée.
