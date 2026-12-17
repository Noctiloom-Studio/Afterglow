# Revamp RV-02 — Compagnon, Rencontres et Profil en pixel art HD

**Statut : sur dev, à valider par le responsable du projet avant toute promotion sur main.**

Suite de [RV-01](CHANTIER-RV-01-PIXEL-HD.md), lancée le 17/12/2026 à la demande du responsable du projet (« Lancer RV-02 »). Même densité : un pixel du dessin pour un point d'écran sur mobile.

## Ce que change RV-02

- **Compagnon** : l'écran devient une scène vivante. Le personnage suivi apparaît en pied dans son lieu (Atelier Valdés, The Raven, Café Littoral, L'Encre de Lune), au décor de la période en cours. On retrouve le moteur des scènes : panoramique lent, halos de lumière, poussières, respiration du personnage. Le panneau du bas (nom, statut, jauges, Parler / Rendez-vous / Cadeau, Dormir) prend le cadre de la boîte de dialogue. Les jauges deviennent des barres en pixels.
- **Rencontres** : chaque carte ouvre une fenêtre sur le lieu du personnage, avec son buste en pixel HD.
- **Profil** : buste du personnage devant son lieu, cartouche de statut bordeaux, onglets et panneaux au cadre des scènes.
- **Identité du joueur** : en attendant les avatars de RV-04, la pastille du Compagnon affiche l'initiale du prénom au lieu du cadre de maquette.

La mise en page de Glass Horizon (grilles, hauteurs, pagination mobile) ne change pas : seuls l'habillage et les couches d'image sont remplacés. Mécaniques, tarifs, textes et sauvegardes inchangés. Les autres écrans restent en mode maquette jusqu'à RV-03.

## Visuels

| Élément | Fichiers | Source |
| --- | --- | --- |
| Bustes d'Esteban, Raven, Noah et Lily | `assets/pixel-hd/characters/<nom>-bust.webp` | haut (40 %) du sprite pixel HD de RV-01, découpé sans rééchantillonnage |
| Décors | ceux de RV-01 (`assets/pixel-hd/scenes/`) | — |

Les bustes sont produits par `python tools/pixel-hd.py`, comme le reste. Dans une carte ou un profil, le décor prend l'échelle du buste pour que les pixels gardent la même taille à l'écran (`pxFit`, recalculé quand le cadre change de taille).

## Hors ligne

Cache PWA v52 : `screens.css` et les quatre bustes s'ajoutent aux fichiers de RV-01.

## Tests ajustés

- `midnight-signature.mjs` : le portrait du Profil est désormais le buste pixel HD (`assets/pixel-hd/characters/<nom>-bust.webp`), jamais le master. Les contrôles de géométrie du portrait (pleine largeur, centré, `contain`, au-dessus de la légende) sont inchangés.
- `pwa.mjs` : cache v52, `screens.css` et bustes disponibles hors ligne.

## Contrôles effectués

Voir le journal du studio pour le détail ; captures en 390 × 844, 320 × 568, 844 × 390, 768 × 1024 et 1920 × 1080 (quatre personnages, quatre périodes, Rencontres, trois onglets du Profil). Aucune requête vers les masters (`assets/characters`, `assets/scenes`).

## Suite proposée

1. **RV-03** — Téléphone, Moi, Souvenirs et Album : voir [RV-03](CHANTIER-RV-03-PIXEL-HD.md).
2. **RV-04** — Expressions (environ six par personnage), avatars joueur, illustrations d'événements, décors des lieux manquants : production d'images nécessaire.
3. **RV-05** — Ambiance sonore, transitions entre périodes, recette complète.
