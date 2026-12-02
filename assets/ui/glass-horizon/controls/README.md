# Glass Horizon — Pack 02 · Controls

Statut : pack validé graphiquement par le responsable du projet le 02/12/2026. Non activé dans le jeu ; recette navigateur et intégration au prototype à effectuer.

Le kit utilise CSS + HTML sémantique, sans images de boutons, dépendance ni bibliothèque. Scope obligatoire : ancêtre .gh-controls, option data-gh-theme="light". Palette officielle du pack Iconography. Les éléments du jeu existant ne sont pas ciblés.

| Composant | Classe / état |
|---|---|
| Action principale, secondaire, discrète, sensible | gh-button ; data-variant="primary", "quiet", "danger", ou absent |
| Commande iconique | gh-icon-button ; nom accessible et SVG 20 px |
| Choix narratif | gh-choice ; aria-pressed |
| Sélecteur segmenté | gh-segment-group, gh-segment ; aria-pressed |
| Interrupteur | gh-switch ; role="switch", aria-checked, nom accessible |
| Champ / liste | gh-field, gh-select ; aria-invalid si nécessaire |
| Message d'erreur | gh-error ; lié par aria-describedby |

États normal, survol, pression, focus clavier, désactivé ; sélection explicite par forme et position. Cible 44 px minimum, choix 48 px, champs 16 px. Pas de médaillon, de cadre épais, d'ombre lumineuse ni de texture. Une action principale par contexte ; aucune réponse narrative mise en valeur comme « bonne » avant décision. Interrupteurs réellement actionnés par le code de l'application lors de l'intégration. Le fond verre dépoli sera traité au pack Surfaces ; les commandes restent lisibles sur une surface stable.

[Planche interactive](preview.html). Les interactions sont locales à la démo, sans modification de données. Le bouton sensible ne réinitialise rien.

Contrôle avant intégration : navigateur réel, clavier, lecteur d'écran, contrastes sur décor, vues mobiles compactes, états disabled et focus, réduction du mouvement et couleurs forcées. Aucun contrôle navigateur effectué lors de la production initiale. Ne pas importer controls.css dans index.html avant validation du prototype.
