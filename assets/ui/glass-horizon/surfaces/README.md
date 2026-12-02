# Glass Horizon — Pack 03 · Surfaces

Statut : pack validé graphiquement par le responsable du projet le 02/12/2026, synchronisation sur dev et main autorisée. Non activé dans le jeu ; recette navigateur et intégration au prototype à effectuer.

La scène pixel art HD reste la vedette. Le verre dépoli n'est utilisé que pour les informations courtes et sur une seule couche par région. Les dialogues, formulaires, fenêtres de confirmation et textes longs restent sur un fond stable, quasi opaque. Aucun cadre décoratif, halo, texture métallique, reflet animé ou image de bordure. Aucun nouveau décor ni personnage.

| Surface | Classe | Usage |
|---|---|---|
| Panneau stable | gh-panel | Profil, paramètres, informations |
| Verre léger | gh-glass | Informations superposées au décor |
| Lecture | gh-reading | Texte narratif, choix |
| Panneau contextuel | gh-sheet | Actions contextuelles |
| Fenêtre de confirmation | gh-modal | Dialog natif avec arrière-plan occulté |
| Carte | gh-card | Personnages et destinations |
| Illustration | gh-media | Paysage 16:9, cover centré si composition compatible |
| Portrait | gh-portrait | 3:4, contain, ancrage bas, jamais étiré |
| Souvenir | gh-memory | Photo 4:3, contain, marge nacre |
| Souvenir non découvert | gh-locked | Aucune image cachée chargée dans la démo, cadenas et libellé |

Scope .gh-surfaces, data-gh-theme="light" pour la variante claire et data-gh-effects="off" pour la version sans filtre. Rayon 14 px, bordure fine 1 px, blur 8 px maximum, surfaces opaques en repli navigateur. Désactivation possible pour appareils modestes ; aucun blur dans un blur. Préserve les proportions, ne force pas les cadres du registre existant : les ratios du kit sont des propositions de démonstration à adapter aux gabarits réels.

[Planche interactive](preview.html) : utilise les portraits et décors déjà présents dans le dépôt, avec les commandes du pack Controls validé. Permet de basculer fond clair/sombre et verre, changer le décor, sélectionner un protagoniste et ouvrir une confirmation native. Exemples textuels et valeurs uniquement illustratifs, pas de modification de sauvegarde. La planche est une page de catalogue et peut défiler ; les écrans du jeu restent soumis à la contrainte sans scroll global.

Avant intégration : vérifier en navigateur réel la lisibilité sur chaque variante de décor, centrage et recadrage des images, performances sur appareils modestes, repli sans filtre, contraste, focus/clavier et safe areas. Les tests navigateur et la recette responsive ne sont pas exécutés à ce stade. Ne pas charger surfaces.css dans index.html avant validation du prototype.
