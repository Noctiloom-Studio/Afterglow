# B10 — Audit final général de la bêta privée

Date : 03/12/2026. Périmètre : état publié main `a60b1af8322d73dc8e9befaa400ebdfa53ba407f`, dev `c8062ce7f2f71222bab94b6a1d77de3e249a2da6`, arbre identique `a319dd3363fbc4a9d181e95bf5000ca7e9175ec2` au moment de la recette. Audit documentaire et technique : lecture des modules, du catalogue, des tests, de la charte et des journaux CI. Aucune nouvelle mécanique ni modification du code de jeu.

## Verdict de recette
Les dix lots B01–B10 ont été traités ; le socle est validé par les contrôles automatisés existants, sans prétendre à une certification exhaustive ni à une version finale publique. B10 constitue le bilan, pas une autorisation de changer les règles narratives. Validation du responsable et playtest réel restent nécessaires.

| Contrôle main | Résultat | Preuve |
|---|---|---|
| Narrative engine | 12 suites vertes | [47076826867](https://github.com/Noctiloom-Studio/Afterglow/actions/runs/47076826867) |
| Midnight UI | 9 tailles et recette narrative Chromium vertes | [47076826857](https://github.com/Noctiloom-Studio/Afterglow/actions/runs/47076826857) |
| Portrait smoke | Portrait, 354 pages/écrans audités, zéro anomalie, import/export réel passé, PWA passée | [47076827244](https://github.com/Noctiloom-Studio/Afterglow/actions/runs/47076827244) |
| GitHub Pages | Build et déploiement réussis | [47076824446](https://github.com/Noctiloom-Studio/Afterglow/actions/runs/47076824446) |

Résolutions CSS : 320×568, 360×640, 390×844, 430×932, 844×390, 768×1024, 1024×768, 1366×768, 1920×1080. 26 routes dans les tableaux de recette (le message console historique de portrait-smoke annonce à tort 27 et Copper Midnight). Le rapport 354 correspond aux écrans, variantes et pages parcourues, non à 354 écrans distincts. Les commandes accessibles sont comparées par union des pages ; les collections internes et destinations en liste ont leur propre contrôle. La carte et ses gestes sont également testés dans PWA.

## Catalogue inspecté
113 scènes, 475 nœuds, 105 nœuds de choix, 240 nœuds terminaux ; comptage direct des six modules du catalogue.
- Ouverture : 21 (prologue, huit premières rencontres, retours, introductions).
- Mémoire : 8.
- Social : 12.
- Rendez-vous : 16 (dont 6 variantes de visite à l'atelier).
- Arcs personnels : 44.
- Événements : 12.

Calendrier civil 365 jours, 12 mois, 7 jours et 4 périodes ; 10 ans de conversions calendaires testés. 112 créneaux hebdomadaires des quatre personnages contrôlés. Les quatre arcs amitié/romance/couple/approfondissement/séparation passent les tests du moteur, de même que les invitations, conflits de réservation, réponses différées, mémoire individuelle, cadeaux et reprise de partie. Les 18 branches de rendez-vous à l'atelier sont couvertes par assertions.

## Bilan fonctionnel
| Lot | Recette |
|---|---|
| B01 rendez-vous | Réservation, annulation, expiration, rendez-vous manqué, présence au créneau ; vert |
| B02 ouverture | 3 chemins, 4 premières rencontres, reprise ; vert |
| B03 planning | Horaires, absence, prochain créneau, événements ; vert |
| B04 collectif | Hôtes, variantes conditionnelles, mémoire des participants ; vert |
| B05 SMS | Contact requis, files séparées, compteurs, réponses, notifications ; vert |
| B06 relations | États distincts, réciprocité, progression narrative, journal ; vert |
| B07 économie | Transactions, inventaire, présence pour les cadeaux, limite quotidienne ; vert |
| B08 sauvegardes | Validation structurelle, import/export, reprise de scène et rendez-vous ; vert |
| B09 UX | 5 onglets, suppression des doublons, parité, pagination ; vert |
| B10 audit | Bilan et limites consignés |

## Écarts et limites après lecture du code
Aucun échec bloquant reproduit dans les suites existantes. Les points ci-dessous ne sont pas déclarés résolus :
- B10-R01 — Rendez-vous accepté devenu injouable : `sceneButtons` et `agendaHTML` affichent Rejoindre à l'heure prévue sur le seul statut accepté ; `appointmentCandidates` recontrôle relation/disponibilité et peut retourner zéro scène (ex. séparation avant une sortie romantique). Risque établi par lecture, parcours complet de reproduction non exécuté. À corriger en définissant le traitement du rendez-vous devenu incompatible ; pas d'annulation silencieuse.
- B10-R02 — Photo : `photoSave` ne vérifie que met, aucune présence ni accord de la personne, et déduplique par personnage/cadre. La règle précise de prise de photo doit être validée avant changement.
- B10-R03 — Les effets relationnels boundary/conflict sont supportés et testés au niveau moteur, mais aucun des 113 scénarios ne produit directement ces effets. Un rendez-vous manqué écrit un souvenir neutre, sans conflit ni réparation automatique. Les tensions entre PNJ utilisent un autre mécanisme. Les futures conditions émotionnelles restent à spécifier.
- B10-R04 — Exclusivité / romances parallèles : volontairement non décidée (12-02 et 12-09). Les intentions sont indépendantes par personnage. L'amitié choisie et la séparation bloquent une nouvelle romance jusqu'à écriture d'une reconsidération/réconciliation. Ne pas imposer de politique sans validation.
- B10-R05 — Couverture de recette : l'audit UX global utilise une fixture après la rencontre de Noah et un rendez-vous achevé ; dialog/scene sans active affichent l'écran de retour. La recette narrative réelle utilise Chromium 390×844. Il manque la recette de dialogues actifs, choix longs et modales sur les 9 formats, le parcours navigateur complet jusqu'à la relation profonde pour les 4 routes, et des sessions longues avec plusieurs romances/contacts. Les 4 arcs sont testés par le moteur avec recherche de créneaux et réponses directes, pas avec toute la messagerie/UI réelle.
- B10-R06 — DA : ARTWORK_ENABLED=false volontairement ; les cadres, ratios et placeholders sont contrôlés, pas le rendu final des vrais portraits/sprites/décors. Audio et préférence de saut de scènes intimes sont enregistrés mais ne pilotent pas de contenu effectif. Pas de recette Safari/iOS, Firefox, clavier virtuel, ni appareil physique exhaustive.
- B10-R07 — Sauvegardes : validateur structurel (pas replay des effets ni anti-triche). Le test d'export/import réel passe ; la durée indéfinie, les pannes de quota et les versions antérieures ne sont pas certifiées. Pas de migration obligatoire pendant la bêta privée.
- B10-R08 — Documentation : README cite encore Copper Midnight V3, alors que Glass Horizon est active ; message de test portrait-smoke annonce 27 routes alors que la liste en compte 26. À actualiser sans spoiler lors du prochain passage documentaire.

## Prochaine phase
Recueillir les conditions du responsable ; distinguer corrections (bouton indisponible, cohérence d'état), arbitrages narratifs (accords relationnels, photos, jalousie, limites, changements d'intention) et améliorations de contenu. Pour chaque règle : prérequis, effet, cas interdit, rétroaction UI, tests moteur et navigateur. Ne pas ajouter de contraintes sans validation. Maintenir cinq onglets, parité fonctionnelle entre appareils, DA Glass Horizon et sauvegarde courante utilisable. Ne pas reprendre le chantier graphique sans décision du responsable.

Le code de jeu de main et dev était identique au moment de cet audit ; le commit de rapport sur dev ne change que la documentation.

## Suivi du 03/12 — B10-R01 (sur dev)
Le chantier 13-01 avait déjà retiré le bouton Rejoindre lorsqu'une scène est incompatible. Cette passe centralise le diagnostic d'accessibilité dans appointmentReadiness, distingue motif relationnel, disponibilité, absence de scène et blocage économique, et fournit un accès direct à l'agenda depuis le lieu. Le rendez-vous reste accepté jusqu'à une décision explicite ou son échéance normale ; aucune pénalité ou annulation automatique nouvelle. Tests unitaires (limite relationnelle, récupération, absence de scène, annulation) et scénario navigateur d'incompatibilité après acceptation ajoutés. Cache v29. CI à vérifier avant promotion. R02–R07 restent ouverts ; R08 : documentation plein écran actualisée, compteur console à vérifier séparément.

## Suivi du 04/12 — B10-R05, lot 1 (sur dev)
R01 : trois workflows verts au commit 8a0c402. R05 : nouvelle recette Chromium dédiée sur neuf tailles, prologue réel, premières rencontres des quatre personnages, reprise des scènes actives, rendez-vous accepté via fixture moteur, intégralité des commandes et contrôle de géométrie des textes, confirmation de réinitialisation sans effet (clavier et inert). La pagination revient à la première page à chaque nouvelle réplique. Cache V30. Le rapport est archivé dans qa-captures/active-story-audit.json. CI en attente ; ce lot ne couvre pas encore les quatre arcs profonds en navigateur ni les sessions longues multipersonnages. Aucune modification du canon, de la DA, des prix ou du format de sauvegarde.

### B10-R05.1 — Synchronisation de la recette (04/12)
Premier run 47345659146 : 6/9 formats, 90 répliques et 6 modales validés ; trois échecs « missing continue » à 768×1024, 1024×768 et 1366×768 sans erreur JS. Midnight signature, parcours narratif historique et Portrait smoke verts. Le test attend désormais le bouton Continuer visible après rechargement asynchrone, comme la recette historique, avant de vérifier strictement la reprise de scène. Aucun contrôle supprimé, aucun changement de jeu ni de cache. Nouvelle CI à confirmer.

## 04/12 — B10-R05, lot 2 (sur dev)
Lot 1 confirmé vert sur main c347d1a (trois workflows). Nouvelle recette Chromium 390×844 : quatre parties indépendantes, prologue, premières rencontres, coordonnées, invitations amicales et romantiques via SMS, attente et présence via agenda, travail/sommeil réels, progression et projets jusqu'au jour 28, confidence, amitié (branche isolée), romance, couple, approfondissement, séparation et rechargement. Le moteur est seulement interrogé pour identifier les scènes écrites accessibles ; les actions sont réalisées par les boutons de l'interface et les états relationnels ne sont pas injectés. Restauration d'une sauvegarde réellement gagnée pour la branche alternative. Rapport qa-captures/deep-arcs-audit.json. Aucun changement de gameplay, de DA, du cache ou du canon. CI à confirmer. Les sessions longues à plusieurs partenaires simultanés et les autres navigateurs restent hors périmètre de ce lot.

## 04/12 — B10-R05, lot 3 (sur dev)
Lot 2 confirmé vert sur dev 9762c48 et promu sur main f4afd02. Recette Chromium 390×844 d'une partie continue : quatre contacts, deux invitations concurrentes au même créneau, contre-proposition ou refus, absence de double réservation/double action physique, lecture SMS ciblée, quatre rapprochements, deux intentions romantiques et deux amicales, deux engagements parallèles conformément au moteur actuel (sans arbitrage d'exclusivité), tension dirigée Esteban/Raven, rendez-vous à l'atelier dans sa variante tendue, réparation, scène de trio et filtres du journal, séparation isolée et reprise après au moins 28 jours. Aucun état de relation injecté ; lecture du moteur pour rechercher les créneaux, restauration de la sauvegarde réellement gagnée pour la recette de reprise. Rapport qa-captures/multi-contact-audit.json. Aucun changement de gameplay, de DA, du canon, de prix ou de cache. CI à confirmer.

## 04/12 — B10-R02, socle technique
13-02 : trois workflows verts au commit 428251f, promu sur main c0ff6c2. Capture atomique et contrôle des métadonnées du Photomaton sur dev ; commande interdite hors écran photo ; aucune modification des critères de présence/accord en attente d'arbitrage. Proposition V2 dans docs/CHANTIER-B10-R02-PHOTOMATON.md. Cache V33 ; CI à confirmer.

## B10-R02 V2 — correctif de recette (04/12)
Premier workflow moteur 47352367550 : 11 suites antérieures vertes, erreur de syntaxe dans narrative-runtime.mjs (identifiant terminal déclaré deux fois), suite économique non exécutée. Renommage du helper photoTerminal dans le seul nouveau bloc de tests. Aucune assertion retirée, aucune règle ni cache modifié. Portrait smoke du premier lot réussi ; recette Midnight UI encore en cours au moment du correctif. Relance CI nécessaire avant promotion.

## 04/12 — B10-R03, socle technique
B10-R02 V2 : moteur après correction 47352664167, Midnight UI 47352664094 et Portrait smoke 47352367524 verts ; promotion main bd27ab2. R03 : visibilité des conflits et limites dans Profil et Rendez-vous, sans modification des règles. Recette des états existants via fixture, cache V35, CI à confirmer. Proposition de déclenchement et réparation documentée dans docs/CHANTIER-B10-R03-CONFLITS.md ; aucun déclencheur nouveau avant validation.

## 04/12 — B10-R04, état de référence
B10-R03 lot 3 vert sur dev 2fa0cba (moteur 47355436684, portrait 47355437077, Midnight UI 47355437076). B10-R04 : nouvelle recette des six paires dans les deux ordres et de quatre engagements, confidentialité et effets ciblés. Proposition d'accords explicites dans docs/CHANTIER-B10-R04-ACCORDS.md. Aucun arbitrage d'exclusivité activé, aucun changement de jeu/cache. Main préservée sur demande. CI de référence à confirmer.

## B10-R04 — lot 3
Accords : moteur vert sur cc88a07 (47357881745), portrait vert sur le code précédent identique (47357749448). Réactions à l'atelier selon accord et choix observé, 5 scènes supplémentaires, sans conflit ni omniscience. Tests moteur ajoutés dans les suites sociales et rendez-vous. Cache V39 ; CI à confirmer, main inchangée.

## B10-R04 — lot 4
Lot 3 promu et trois workflows verts sur main 7f2c4f5, arbre identique à dev 4387887. Lot 4 : neuf scènes d'émotions situées (Raven, Noah, Lily) et tests de groupe/suivi privé ; cache V40, CI à confirmer. Pas de nouvelle règle d'accord ni de sanction.
