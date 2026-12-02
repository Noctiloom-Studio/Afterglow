# Chantier 12-04 — Temporalité et disponibilités

Statut : socle technique proposé sur dev ; pas de modification de l'interface actuelle ni des sauvegardes. Références : Bible I et II, 12-01 à 12-03, Guide Urbain.

## Calendrier
Cycle fictif de sept jours, quatre périodes (0 matin, 1 après-midi, 2 soirée, 3 nuit), Jour 1 sans date réelle. 112 créneaux (4 acteurs × 7 jours × 4 périodes). Un PNJ possède une activité et au plus un lieu par période. Aucun temps réel, aucun déplacement en arrière-plan. advanceClock est pur, l'appelant applique le temps après confirmation de la scène. Les horaires sont des propositions de game design, pas des faits canoniques supplémentaires.

## Activités
Esteban photographie sur le littoral, travaille à l'atelier, passe à la galerie, librairie ou bar ; une journée extérieure de commandes. Raven prépare son bar, assure le service, passe parfois au café après ses nuits ; une journée de repos. Noah travaille au café, expérimente des recettes et profite du littoral. Lily travaille en librairie, fréquente le café et écrit en privé la nuit. Les activités n'avancent pas encore automatiquement les arcs personnels (12-09).

public : interaction ordinaire possible, pas acceptation automatique d'un rendez-vous ; busy : physiquement présent mais non disponible ; private : lieu personnel non exposé ; away : hors ville. Les heures de destination restent indicatives, la disponibilité réelle prime. Les horaires peuvent être ajustés ultérieurement, notamment jours de repos et service.

## API et sélection
scheduleAt, presentAt, availableAt, nextAvailability, worldSlot, advanceClock, validateWorld. worldCandidates(catalog,state,visit) compose les contextes d'ouverture réellement possibles à partir des présences publiques. beginWorldScene refuse les scènes non éligibles. Les scènes de groupe nécessitent tous les participants ; un simple habitué présent n'est pas ajouté automatiquement au dialogue. Priorité prologue > groupe > première rencontre > conversation, puis priorité d'auteur et ID stable. L'appelant pourra choisir un candidat explicite. Le prologue ne consomme pas la première période ; une scène physique terminée réserve son créneau, et une discussion de retour attend au moins le lendemain de la première présentation. Pas de temps consommé à l'annulation. Le module ne gère pas encore la réservation, les invitations, les changements d'horaires, les festivals, ni l'acceptation d'un rendez-vous ; ces aspects restent aux lots 12-07 et 12-10. Aucun événement personnel déclenché par le calendrier seul.

## QA
node tests/narrative-world.mjs vérifie les 112 créneaux, la périodicité, le non-dédoublement, les destinations, les disponibilités, les transitions, la sélection intégrée, l'accessibilité de chaque scène 12-03 au moins une fois par semaine. Tests des modules précédents conservés. Le jeu historique n'utilise pas encore ce module ; recette UI et migration restent au 12-11. Prochain : 12-05 mémoire émotionnelle.
