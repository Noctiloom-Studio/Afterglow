# 13-02 — Équilibrage économique, audit V1 (04/12/2026)

## Règles conservées (13-01)
Capital 300 Glow ; quatre périodes par jour dont au moins une de sommeil ; travail +100 par période ; conversation 20, groupe 25, activité solo 30, rendez-vous amical 50, romantique 80, bonjour SMS 5. Cadeau générique 50 ; objets aux tarifs catalogue ; aucune dette, aucun revenu passif. Les achats et les menus ne consomment pas de période supplémentaire. Pas de nouveau loyer, frais fixes ou plafond de travail sans validation.

## Projections à 28 jours
Hypothèse : une période de sommeil quotidienne, trois autres actions aux tarifs constants, sans cadeau, SMS ou commerce. Les créneaux de rendez-vous réels dépendent des horaires et du récit ; ce tableau n'est pas une simulation de disponibilité.

| Rythme | Variation quotidienne | Solde théorique J28 |
|---|---:|---:|
| Trois travaux | +300 | 8700 |
| Un travail, deux conversations | +60 | 1980 |
| Un travail, un rendez-vous amical, une conversation | +30 | 1140 |
| Un travail, un rendez-vous romantique, une conversation | 0 | 300 |
| Un travail, deux rendez-vous romantiques | -60 | -1380 (non réalisable : solde bloqué après 5 jours) |
| Deux travaux, un rendez-vous romantique | +120 | 3660 |

Catalogue complet : 2360 Glow (1880 permanents et 480 consommables, un exemplaire de chaque). Trois travaux par jour rapportent l'équivalent du catalogue en 7 jours depuis 300 Glow. Une tenue coûte 140–260 ; un cadeau 50–120. Les achats uniques n'absorbent pas une accumulation durable.

## Diagnostic et propositions à valider
- Le cœur de la boucle est viable : un travail finance un rendez-vous romantique et une conversation, ou deux conversations et laisse 60 Glow. Le solde zéro reste récupérable gratuitement par travail, après sommeil obligatoire si nécessaire.
- L'accumulation excessive provient surtout de la répétition du travail. Proposition : une période normale de travail par jour (+100), deuxième période facultative à revenu réduit (+50), troisième interdite. Ne pas ajouter de dépenses obligatoires à ce stade. Préserver la possibilité de reprendre une activité même à zéro Glow. Cela réduirait le revenu maximum à 150/jour sans supprimer les journées de rattrapage. Alternative : un travail seulement, plus simple mais plus contraignant. Aucune de ces propositions n'est activée.
- Un tarif nouveau ou un plafond de travail exige validation et adaptation des recettes de progression longue. Ne pas introduire d'usure, loyer, dette, punition ou microtransaction sans décision.
- Correction concrète V1 : retrait du bouton SMS « Avancer le temps » devenu inopérant depuis 13-01, remplacement par une indication des commandes réelles. Cache V31. Aucune autre règle changée.

## Recette
tests/narrative-economy.mjs exécute les boucles réelles de 28 jours (travail/repos/solo), la récupération à zéro selon période et repos, l'annulation gratuite d'une scène et la facturation unique, le catalogue et les projections arithmétiques. tests/narrative-browser.mjs contrôle l'absence de l'ancien bouton et l'information SMS. La recette des quatre arcs et des relations simultanées préexistante reste active. CI à confirmer. Les projections ne prétendent pas reproduire les créneaux et disponibilités de toutes les sorties.

## V2 — Validation et implémentation du 04/12
Le responsable valide la proposition : 100 puis 50, deux travaux maximum par jour, sans loyer ni frais supplémentaires. Compteur journalier workCount, reset uniquement au changement de jour, sauvegarde V2 rétrocompatible (ancien compteur absent = 0 pour le jour de migration). Repos répétable gratuitement si quota atteint, notamment à zéro Glow. Interface Moi et confirmation d'abandon de rendez-vous indiquent le montant réel. Projection maximale J28 : 4500 Glow au lieu de 8700 ; deux travaux et un rendez-vous romantique : 2260 Glow après 28 jours. Tests de progression adaptés à la rémunération réelle et au repos si quota épuisé. Cache V32, CI en attente. Aucun autre tarif modifié.
