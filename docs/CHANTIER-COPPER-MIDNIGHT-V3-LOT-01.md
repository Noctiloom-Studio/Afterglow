# Copper Midnight V3 — intégration réelle, lot 01
Branche : dev. Référence : CHARTE-UI-UX-COPPER-MIDNIGHT-V3.md et planche validée.
## Périmètre
- Centralisation de la palette et des alias dans assets/ui/tokens.css ; extraction du CSS de disposition dans layout.css et traduction des teintes rose/mauve historiques dans le chrome uniquement.
- Couche de composants copper-midnight.css : boutons, navigation, cartes, jauges, fenêtres, champs, messages, états et focus.
- Écran titre : logo lisible, décor officiel, actions en pied sur mobile portrait, sans étiquette de prototype.
- Compagnon : scène officielle et sprite officiel inchangés, commandes et panneau relation en cuivre.
- Rencontres : quatre portraits originaux WebP associés directement à leur identifiant, recadrage proportionnel, statut conservé.
- Les autres routes héritent du socle ; leur composition détaillée n'est pas encore validée.
## Invariants
Aucun asset personnage/décor changé. Aucun changement de sauvegarde, données narratives ou actions. Aucune route supplémentaire ni exploration libre. Main non modifiée.
## Recette
Le test midnight-signature vérifie les classes de route réelles au lieu d'attendre un titre de document inexistant. Les actions de navigation visibles sont comptées sans exiger leur duplication dans le contenu. Les vérifications de débordement et d'actions restent actives. Les workflows de dev doivent confirmer le résultat ; aucune recette visuelle ou sur appareil physique n'est revendiquée à ce stade.
