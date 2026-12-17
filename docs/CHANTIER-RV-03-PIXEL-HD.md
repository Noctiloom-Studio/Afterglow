# Revamp RV-03 — Téléphone, Souvenirs et Moi en pixel art HD

**Statut : sur dev, à valider par le responsable du projet avant toute promotion sur main.**

Suite de [RV-02](CHANTIER-RV-02-PIXEL-HD.md), lancée le 17/12/2026 à la demande du responsable du projet (« Lancer RV-03 »). Même densité : un pixel du dessin pour un point d'écran sur mobile.

## Ce que change RV-03

- **Téléphone** : fond d'écran d'origine = la baie de Lunéa en pixel HD, à la période en cours ; icônes d'applications, horloge et cadre aux couleurs des scènes. Les fonds achetés (cartes GPS) restent ceux de la boutique.
- **Messages, Contacts** : miniatures au visage pixel HD du personnage (Esteban, Raven, Noah, Lily). Bulles du joueur bordeaux, bulles reçues au cadre des scènes.
- **Agenda, Journal, Réglages, Guide Urbain, Lieu, Boutique, Fond d'écran** : panneaux, boutons et onglets au cadre des scènes. Le lieu affiche son décor pixel HD quand il existe.
- **Souvenirs** : chaque carte d'album montre le buste du personnage dans le lieu du souvenir (lieu de la scène du catalogue, ou lieu et période de la photo). Les cartes verrouillées laissent deviner le lieu du personnage, désaturé. Le détail d'un souvenir reprend la même composition en grand.
- **Photomaton** : les quatre cases du tirage sont prises dans le décor choisi ; les personnages y apparaissent en buste, le joueur en silhouette teintée de sa tenue.
- **Moi, Appartement, Garde-robe, Inventaire** : la carte Moi s'ouvre sur l'appartement (Cuivre ou Lavande selon l'ambiance, à la période en cours) avec l'initiale du prénom ; l'Appartement montre son décor pixel HD (Minuit reprend la vue Cuivre de nuit) ; la Garde-robe pose la silhouette, teintée de la tenue, dans l'appartement.
- **Rendez-vous** : la vitrine du lieu et les panneaux suivent le même habillage.

La mise en page de Glass Horizon (grilles, hauteurs, pagination mobile) ne change pas : `assets/pixel-hd/ui.css` ne touche qu'à la peinture (fonds, liserés, coins crantés, couleurs, titres). Mécaniques, tarifs, textes et sauvegardes inchangés.

## Visuels

| Élément | Fichiers | Source |
| --- | --- | --- |
| Visages d'Esteban, Raven, Noah et Lily | `assets/pixel-hd/characters/<nom>-face.webp` (110 × 110) | carré autour de la tête dans le buste pixel HD de RV-02, sans rééchantillonnage |
| Décors, bustes | ceux de RV-01 et RV-02 | — |
| Silhouette du joueur | dessinée dans la page (SVG aux bords nets, à la taille des bustes) | provisoire jusqu'aux avatars de RV-04 |

Les visages sont produits par `python tools/pixel-hd.py`, comme le reste.

## Fonctionnement

- `img()` passe d'abord par `pxImg()` : personnage → buste devant le décor de son lieu (ou visage pour les miniatures `face`), lieu → décor pixel HD, appartement → décor de l'ambiance choisie. Sans équivalent pixel HD, l'ancien rendu (cadre de maquette) est conservé.
- Le décor est posé en fond de l'image du buste (`px-fit`) et mis à l'échelle du buste par `pxFit`, comme dans les fenêtres de RV-02 : les pixels gardent la même taille à l'écran.
- La classe `.px-ui` est posée sur `main` pour toutes les routes de `PX_UI_ROUTES` (onglets Compagnon, Rencontres, Téléphone, Souvenirs et Moi), ce qui suit aussi la pagination mobile.

## Hors ligne

Cache PWA v53 : `ui.css` et les quatre visages s'ajoutent aux fichiers de RV-01 et RV-02.

## Tests ajustés

- `pwa.mjs` : cache v53, `ui.css` et visages disponibles hors ligne. Le contrôle du fond d'écran acheté (carte GPS) reste inchangé.

## Limites connues

- Pas encore d'avatar dessiné : silhouette ou initiale jusqu'à RV-04.
- Une seule pose par personnage ; les lieux sans décor validé prennent la baie.
- L'ambiance Minuit de l'appartement reprend la vue Cuivre de nuit en attendant son décor.
- Les vignettes de l'inventaire et de la boutique restent des icônes.

## Suite proposée

1. **RV-04** — Expressions (environ six par personnage), avatars joueur, illustrations d'événements, décors des lieux manquants et de l'appartement Minuit : production d'images nécessaire. Première partie, sans crédit : voir [RV-04](CHANTIER-RV-04-PIXEL-HD.md).
2. **RV-05** — Ambiance sonore, transitions entre périodes, recette complète.
