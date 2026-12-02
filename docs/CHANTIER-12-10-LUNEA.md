# Chantier 12-10 — Vie de Lunéa
Statut : calendrier initial remplacé par le [chantier 12-10.1](CHANTIER-12-10.1-CALENDRIER-CIVIL.md), sur dev ; à valider. Bible I et II inchangées.

## Calendrier
Calendrier civil : 365 jours, 12 mois, semaines continues. Voir 12-10.1 pour les dates et règles définitives proposées. Deux ouvertures professionnelles uniques au J28 (28 janvier, année 1), exposition Esteban et concerts Raven. Les lieux existants et les scènes restent inchangés.

## Moteur
city-calendar.mjs : cityDate, eventsAt, eventCalendar, eventDuty, validateCity. Aucun temps réel, aucune présence dépendante du joueur. eventDuty remplace le créneau hebdomadaire des participants publics ; pas de dédoublement. Les participants ne sont pas disponibles pour un rendez-vous ou un SMS pendant cette obligation. Les dates sont connues à l'avance, pas d'annulation surprise. Les événements ne réservent pas le temps du joueur ; un rendez-vous accepté reste prioritaire, le joueur peut manquer une fête sans sanction. Le moteur sélectionne event à partir du lieu et du créneau exact ; cityEvent vérifie aussi le cast et l'unicité sur le créneau. Aucun événement déclenché uniquement par un score. Les festivals sont accessibles seul, une variante collective est disponible si tous les participants sont connus. Les ouvertures professionnelles permettent une première présentation si le personnage est inconnu, ou une conversation familière sinon. Le joueur apprend la réussite publique d'Esteban/Raven uniquement en assistant à l'ouverture ou via les scènes d'arc ; le manuscrit de Lily et le projet de Noah restent privés. Pas de révélation omnisciente. La Nuit des Promesses ne crée pas de promesse romantique ou d'engagement imposé ; le texte personnel reste abstrait, sans saisie libre.

## Contenu
12 nouvelles scènes (4 solo, 4 collectives, 4 variantes d'ouverture), soit 109 scènes cumulées, plus 8 sujets SMS. Les festivals et les ouvertures progressent même si personne ne vient : calendrier dérivé, aucun effet de participation automatique. Les souvenirs de groupe ne concernent que les participants explicitement présents. Les absences, échanges saisonniers, météo, décoration et événements publics supplémentaires pourront être enrichis ultérieurement. Aucun changement de UI, CSS, SW ou sauvegardes historiques. Les textes attendent validation.

## Tests
node tests/narrative-city.mjs : saisons, récurrence, ouvertures uniques, compatibilité lieux, présence unique, sélection, absence de romance imposée, confidentialité, priorité des obligations et projet indépendant. Suites précédentes conservées. Prochain : 12-11 intégration et sauvegardes.
