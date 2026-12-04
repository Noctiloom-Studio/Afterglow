# B10-R03 — Conflits et réconciliation

## État du moteur (04/12/2026)
Les limites et conflits sont déjà distincts, par relation, sans propagation automatique aux autres protagonistes. Ils bloquent les interactions romantiques, le couple et l'approfondissement, mais laissent les interactions neutres accessibles. Un couple existant n'est pas automatiquement rompu. Un rendez-vous accepté devenu incompatible reste dans l'agenda, annulable sans débit. Les rendez-vous manqués enregistrent aujourd'hui un souvenir neutre ; aucun des scénarios existants ne déclenche directement une limite ou un conflit joueur–PNJ. Les tensions Esteban/Raven entre PNJ utilisent un autre mécanisme. Aucun lien automatique avec l'exclusivité.

## Socle technique sur dev
Affichage explicite des limites et conflits existants dans Profil > Relation et Rendez-vous. Conservation du statut de couple, des intentions, des autres relations et de l'économie. La recette navigateur réutilise le cas de rendez-vous incompatible, vérifie les deux messages, le blocage de l'option romantique, l'isolation des autres personnages et l'absence de message après restauration. Les états de conflit de cette recette sont des fixtures, pas des événements de jeu nouvellement accessibles. Cache V35. CI à confirmer.

## Proposition narrative V1 — à valider avant activation

### Déclencheurs
- Un rendez-vous annulé à temps, une invitation déclinée, un refus de photo, une demande d'espace ou une préférence amicale ne constituent jamais une faute.
- Premier rendez-vous accepté manqué : souvenir contextuel et possibilité d'en parler, sans perte automatique de points. Deuxième rendez-vous accepté manqué avec la même personne dans les sept jours glissants : désaccord sur la fiabilité, limité à cette relation. Ne pas compter les invitations expirées ni les rendez-vous devenus incompatibles pour des raisons relationnelles.
- Les limites explicites (p.ex. besoin d'espace, refus d'une interaction) proviennent de dialogues écrits. Les désaccords supplémentaires proviennent de choix narratifs identifiables, non de l'inactivité ou du simple fait de parler à d'autres.
- Aucun déclencheur de jalousie lié à des romances parallèles avant décision B10-R04.

### Effets
- Conserver les souvenirs, la familiarité, les intentions et le couple. Suspendre les rendez-vous romantiques, l'approfondissement et les photos selon les règles actuelles, sans rupture forcée ni baisse automatique de scores.
- Une discussion neutre et les messages restent possibles. Les rendez-vous acceptés incompatibles affichent la raison et une annulation volontaire gratuite. L'autre protagoniste n'apprend pas automatiquement un désaccord privé.
- Indiquer clairement le désaccord dans la fiche de relation et le rendez-vous.

### Réconciliation
Une discussion spécifique par protagoniste, au lieu/horaires habituels, avec au moins trois possibilités : écouter/reconnaître les faits, demander du temps, minimiser le problème. Le coût et le temps sont ceux d'une conversation habituelle (20 Glow, une période) et non un supplément ou un achat du pardon. Proposer une issue écrite qui peut résoudre le conflit de fiabilité après une réponse respectueuse ; demander du temps conserve le conflit sans sanction additionnelle, et la scène doit pouvoir être revue après une journée au moins. Minimiser ne résout rien. Aucun cadeau, SMS répétitif ou passage du temps ne supprime automatiquement le conflit. Une limite ne se retire que si le personnage exprime lui-même qu'elle a changé ; une réconciliation ne l'efface pas automatiquement. Pas de reformation du couple ni de romance imposée.

### Recette à produire après validation
Quatre parcours de déclenchement et résolution, première absence neutre, deuxième absence ciblée, annulation et refus sans sanction, autres relations intactes, refus respecté, sauvegarde et reprise, nouvelle tentative, couple préservé, rendez-vous incompatible et récupération. Vérifier répétabilité, disponibilité hebdomadaire et absence de blocage économique. Décision séparée pour les romances parallèles et les règles de réconciliation après séparation.

## Lot 2 — 04/12 : mécanique de fiabilité activée sur dev
Socle V35 confirmé vert (Portrait smoke 47353607229, Midnight UI 47353607188). Rendez-vous réellement compatible et accepté manqué : mémoire privée non résolue ; deuxième dans les 28 créneaux précédents (strictement moins de 28), depuis la dernière réconciliation : conflit missed-meeting. Les anciennes absences sans marquage unattended ne sont pas comptées rétroactivement. Les rencontres incompatibles restent neutres. Quatre conversations de réparation spécifiques, manuelles, accessibles selon le planning public, coût normal 20 Glow et une période. Écouter résout seulement ce conflit et réinitialise son compteur ; demander du temps ou minimiser conserve le désaccord, nouvelle tentative après quatre créneaux. Pas de modification des autres limites, intentions, couples, scores ou autres PNJ. Les déclencheurs supplémentaires par choix blessants et limites explicites restent à écrire (lot suivant) ; aucune jalousie automatique. Recette moteur ciblée, autres recettes existantes conservées, cache V36. CI en attente.
