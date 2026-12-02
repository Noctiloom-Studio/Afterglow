# Glass Horizon — Pack 04 · Navigation

Statut : produit sur dev, en attente de validation graphique. Non activé dans le jeu.

Cinq onglets officiels : Compagnon, Rencontres, Téléphone, Souvenirs, Moi. Les icônes de la planche sont les SVG individuels validés du pack 01, repris en ligne pour currentColor. État actif champagne sur sombre, bronze sur clair, filet de 16 × 2 px, libellé visible, aria-current="page". Aucun médaillon, badge fictif, halo ou changement de route.

| Composant | Classes / état |
|---|---|
| Barre principale | gh-nav-bar, gh-nav-item, gh-nav-label |
| En-tête contextuel | gh-nav-header, gh-nav-title, gh-nav-back |
| Onglets et filtres | gh-nav-tabs, gh-nav-tab, aria-pressed |
| Pagination | gh-nav-pager, gh-nav-page-button, gh-nav-count |
| Indicateurs facultatifs | gh-nav-dots, gh-nav-dot, data-current |

Scope .gh-navigation, thème clair data-gh-theme="light". Cibles tactiles >=44 px en hauteur ; grille à cinq colonnes égales, largeur minimale à vérifier sur 320 px. En portrait barre de 56 px + marges et safe area, en paysage compact icône et libellé côte à côte. Focus visible, désactivation des bornes de pagination, transition 140 ms uniquement sur couleurs/fond, réduction du mouvement et couleurs forcées. Aucun geste obligatoire, aucune animation de flou.

La planche preview.html est interactive : navigation de démonstration, sous-écran et retour, onglets de profil, filtres d'album, pagination 4 pages, thème clair/sombre et cadre de 320/390 px. Le décor est issu des assets existants. La planche est un catalogue défilant, pas un écran de jeu. Aucun changement de sauvegarde. Les 6 applications du téléphone restent Messages, Agenda, Contacts, Galerie, Journal, Réglages.

À l'intégration : préserver les 22 routes, les règles de rattachement des sous-écrans et les exceptions du menu pour titre, création, dialogue et scène. Réutiliser la pagination et l'historique existants ; le kit ne remplace pas le routeur. Ne pas ajouter de navigation factice. La variante compacte du catalogue ne remplace pas un test de viewport. Vérifier navigateur réel, largeur 320/360/390/430, paysage, tablette/PC, safe areas, clavier, focus, débordements, et conservation des pages au retour. Aucune recette navigateur exécutée à ce stade. Ne pas importer navigation.css dans index.html avant validation du prototype.
