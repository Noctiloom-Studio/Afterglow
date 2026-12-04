# B10-R02 — Photomaton narratif

## Constat
Le Photomaton actuel crée un souvenir avec un personnage rencontré, sans contrôle de présence ou de consentement. Il déduplique par personnage/cadre. Ce n'est pas une preuve d'une rencontre réellement vécue. La règle précise nécessite une validation du responsable (audit B10).

## Lot technique — sur dev
Centralisation de la capture dans le runtime, transaction immuable, contrôles du cadre et des métadonnées, refus de la commande hors de l'écran Photomaton. Les anciennes photos sans métadonnées restent lisibles ; les photos existantes valides sont conservées. Pas de modification de la règle V1 ni des tarifs. Recette moteur et navigateur ; cache V33. Aucun nouveau contenu narratif.

## Proposition V2 à valider avant activation
- Le Photomaton devient une activité proposée au terme d'une rencontre ou d'un rendez-vous réellement effectué, pour les personnes présentes dans le contexte narratif.
- Le joueur propose une photo et le personnage doit accepter explicitement par une réplique écrite. Une simple rencontre antérieure, une relation de couple ou une présence dans la ville ne suffisent pas.
- Les photos amicales restent possibles ; aucun geste romantique implicite. Les conditions de refus sont à définir selon la familiarité, les limites et les conflits déjà modélisés. Pour une photo collective, tous les participants doivent accepter. Aucun point de relation automatique.
- Proposition de coût : inclus dans le prix et la période de la rencontre, sans deuxième débit ni seconde période. Refuser ou ne pas prendre la photo n'a aucune pénalité.
- Un souvenir photographique par rencontre acceptée, avec choix du cadre, identifiant stable, jour, période, lieu, participants et identifiant de rencontre. L'album permet de revoir les photos, pas d'inventer une nouvelle prise. Les anciennes photos restent affichées comme souvenirs historiques, sans leur attribuer rétroactivement un lieu ou un accord.
- Envoi SMS de photos existantes : lot ultérieur, confirmation et aperçu, référence locale stable ; pas de service externe ni de partage forcé.

Ces points constituent une proposition, pas une règle active. Après validation, écrire les répliques d'accord/refus et tester présence, annulation, absence, confidentialité, reprise de scène et intégrité des sauvegardes. Aucun arbitrage sur l'exclusivité.

## V2 validée le 04/12 — implémentation
Proposition à la réplique terminale, réponses distinctes des quatre personnages. Accord amical dès familiarité et absence de limite/conflit ; mode romantique seulement avec une personne et réciprocité selon moteur. Séparation exclue. Les participants de la scène font foi, refus si l'un refuse. Conclusion avec photo atomique, coût et temps identiques à une conclusion ordinaire. Métadonnées version 2 : scène/créneau/lieu/participants/consentements/cadre/mode/avatar ; validation de correspondance avec historique. Anciennes photos lisibles. Album hors scène : consultation seulement. En cas de retour ou rechargement avant capture, aucun effet, reprise du terminal et nouvel accord. Aucun envoi SMS ni nouveau visuel, CI à confirmer. Cache V34.
