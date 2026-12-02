# Chantier 12-10.1 — Calendrier civil de Lunéa

Statut : correction du 12-10 demandée avant validation ; dev uniquement. Bible I et II conservées.

## Règles
Années civiles de 365 jours, 12 mois (31/28/31/30/31/30/31/31/30/31/30/31), sept jours de semaine lundi–dimanche. Départ proposé lundi 1er janvier, année 1, matin. Noms français usuels. Années 1, 2, etc., aucun lien avec la date réelle. Pas d'année bissextile : chaque année a exactement 365 jours selon la demande ; février reste à 28 jours. Cette simplification et les saisons météorologiques (mars–mai, juin–août, septembre–novembre, décembre–février) sont des choix explicités pour validation. Le lundi n'est pas réinitialisé chaque année : 1er janvier année 2 est mardi. Le compteur absolu day reste la source de vérité pour rendez-vous, souvenirs, SMS, projets, cooldowns et emploi du temps hebdomadaire. 4 périodes par jour inchangées.

## API
civil-calendar.mjs : YEAR_DAYS, DAY_PERIODS, monthLength, civilDay (conversion inverse), civilDate (année, mois, numéro, jour de semaine, saison), formatCivilDate, formatCivilTime. Sans Date ni timezone. L'interface pourra afficher par exemple « Lundi 1er janvier — année 1 · Matin ». Les SMS de rendez-vous utilisent déjà ce format. Les chaînes de présentation de l'interface historique restent inchangées jusqu'au raccordement 12-11.

## Événements
21 mars : Premières Fleurs, 21 juin : Mille Lanternes, 21 septembre : Rencontres d'Horizon, 31 décembre : Nuit des Promesses. Les dates fixes sont des propositions reprises de la discussion. Récurrence annuelle à 1460 périodes ; les deux ouvertures uniques demeurent J28 (28 janvier, année 1) pour préserver les arcs du 12-09. Les scènes, lieux et participants du 12-10 ne changent pas. Les obligations priment sur les horaires ordinaires, le calendrier des événements peut être consulté jusqu'à une année. Aucun effet de participation automatique.

## Vérification
tests/narrative-civil-calendar.mjs : conversion réversible de 3650 journées, limites des mois, semaines sur plusieurs années, passage de minuit au nouvel an, récurrence des fêtes, rendez-vous et SMS à cheval sur deux années. tests/narrative-city.mjs mis à jour. Toutes les suites précédentes conservées. Pas de modification de sauvegarde existante, de CSS ni du service worker. L'interface, le vieillissement, les anniversaires et les jours fériés supplémentaires restent à intégrer ou définir. Les délais internes de projet restent les mêmes ; aucune obligation d'attendre un an réel.
