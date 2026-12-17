# Revamp RV-04 — Expressions, ambiance Minuit et plans d'événement (première partie, sans crédit)

**Statut : sur dev, à valider par le responsable du projet avant toute promotion sur main.**

Suite de [RV-03](CHANTIER-RV-03-PIXEL-HD.md), lancée le 17/12/2026 à la demande du responsable du projet (« Lancer RV-04 »). Même densité : un pixel du dessin pour un point d'écran sur mobile.

## Pourquoi en deux parties

RV-04 demande de nouvelles images : environ 43 en tout (20 expressions, 2 avatars joueur, 12 décors de lieux manquants et l'ambiance Minuit, environ 8 illustrations d'événements), soit environ 390 crédits SpriteCook en qualité moyenne. Le compte SpriteCook du studio n'a que 2 crédits (offre gratuite). Le dépôt n'a aucune source exploitable pour les avatars ni pour les lieux manquants (les avatars `assets/characters/avatar-*.webp` sont des vignettes provisoires de 69 × 89).

Le responsable a choisi de commencer **sans crédit** : cette première partie tire tout ce qui est possible des illustrations validées. La seconde partie (avatars, nouvelles expressions, décors manquants, illustrations dessinées) attend des crédits.

## Ce que change cette première partie

- **Expressions dérivées** pour Esteban, Raven, Noah et Lily, retouchées au pixel dans le sprite pixel HD, sans redessiner le personnage :
  - *rougeur* : voile rose et petites hachures sur les joues, limité à la peau (les lunettes de Lily, les cheveux et les traits ne sont pas touchés) ;
  - *yeux clos* : l'œil ouvert (iris, blanc, reflets, cils) est entièrement repeint dans le ton de la peau voisine, fondu sur trois pixels et ramené à la palette du visage, puis fermé par un trait de cils courbe, plus épais au centre et effilé aux coins ; un pli de paupière discret pour Esteban, Raven garde son fard et son eye-liner, Lily son trait au coin extérieur ;
  - *radieux* : yeux clos et rougeur.
- **Clignement** : les personnages en scène et au Compagnon clignent des yeux de temps en temps (désactivé si l'appareil demande moins d'animations). Un personnage qui rougit cligne sans perdre sa rougeur.
- **Quand les expressions apparaissent** :
  - dans une scène, un personnage rougit quand le temps de dialogue en cours améliore sa relation (effets déclarés) ;
  - au Compagnon, le personnage suivi rougit quand son affinité atteint 70 ;
  - dans les Souvenirs (cartes et détail), les bustes rougissent ; les photos du Photomaton restent au naturel.
- **Plans d'événement** : au dernier temps des premières rencontres, des rendez-vous et des moments forts (scènes `first.*`, `date.*`, `memory.*` et scènes de type rendez-vous ou événement), la scène passe en plan d'événement : bandes cinéma, halo chaud, personnage principal radieux, les autres en retrait. Aucun agrandissement : les pixels gardent leur taille.
- **Ambiance Minuit** de l'appartement : quatre décors (matin, après-midi, soir, nuit) dérivés de l'appartement Lavande par un étalonnage bleu nuit qui garde les lampes et les bougies dorées. Elle remplace la vue Cuivre de nuit utilisée provisoirement en RV-03.

Mécaniques, tarifs, textes et sauvegardes inchangés. La mise en page Glass Horizon ne change pas.

## Visuels

| Élément | Fichiers | Source |
| --- | --- | --- |
| Expressions | `assets/pixel-hd/characters/<nom>-{blink,blush,glow}.webp` | sprite pixel HD de RV-01, retouche locale (`EXPR` dans `tools/pixel-hd.py`) |
| Bustes rougissants | `assets/pixel-hd/characters/<nom>-bust-blush.webp` | haut de l'expression `blush`, comme les bustes de RV-02 |
| Ambiance Minuit | `assets/pixel-hd/scenes/apartment-midnight-<période>.webp` | `assets/scenes/apartment-lavender-<période>.png`, étalonnage `midnight()` avant la réduction de palette |

Tout est produit par `python tools/pixel-hd.py` (Pillow seul, déterministe) ; les fichiers des lots précédents sont inchangés. Les zones retouchées sont décrites en coordonnées du sprite dans `EXPR` : pour chaque œil, le bord haut (`top`) et le bas (`bottom`) de l'œil ouvert et la ligne de fermeture (`lash`), trois points chacun (coin intérieur, milieu, coin extérieur) ; pour les joues, des ellipses. À reprendre si un sprite est régénéré.

## Hors ligne

Cache PWA v54 : les 16 expressions et les 4 décors Minuit s'ajoutent au préchargement (environ 3,8 Mo). Cache v55 : yeux clos retouchés. Cache v56 : netteté des personnages (voir plus bas).

## Tests ajustés

- `pwa.mjs` : cache v56, expressions et décor Minuit disponibles hors ligne.
- `full-ux-audit.mjs` et `midnight-signature.mjs` : attendent la fin des copies nettes (`window.pxSettled()`) avant de vérifier que les images sont chargées.

## Correctif des yeux clos (17/12/2026)

Le responsable a signalé un défaut aux yeux sur les quatre visages. Il touchait les versions *yeux clos* et *radieux*, donc chaque clignement et les plans d'événement : des pixels de l'œil ouvert restaient visibles (reflets, points d'iris lavande chez Lily), la paupière formait un aplat dont le contour se voyait, le trait de cils finissait par un crochet, et l'œil droit de Lily débordait sur la monture.

La retouche est refaite : contour de chaque œil tracé à la main dans `EXPR`, comblement depuis la peau voisine avec fondu et palette du visage, trait de cils sans crochet. Seules les huit images `<nom>-blink` et `<nom>-glow` changent ; la rougeur, les bustes et les décors sont identiques.

## Netteté des personnages (17/12/2026)

Après le correctif des yeux clos, le responsable a jugé les yeux encore à reprendre. Cause : l'échelle d'affichage des personnages n'est presque jamais un nombre entier de pixels d'écran. Mesures en jeu : 0,84 pixel d'écran par pixel du dessin en 1366 × 768, 1,07 en 1920 × 1080, 1,66 sur un téléphone de densité 2, 2,49 de densité 3 ; les bustes des Rencontres et du Profil descendent jusqu'à 0,56 sur PC. En rendu « plus proche voisin », le navigateur saute ou double alors des rangées entières de pixels. Les yeux, faits de traits d'un pixel, en souffrent le plus : cils coupés ou épaissis, monture de Lily interrompue.

Correctif (`pxCrisp`, peinture seulement) pour les sprites en scène et au Compagnon, les bustes et les visages :

| Échelle à l'écran | Rendu |
| --- | --- |
| Entière (1, 2, 3…) | pixels nets tels quels |
| Inférieure à 1 | réduction lissée par le navigateur (aucun trait perdu) |
| Entre deux entiers | copie agrandie d'un facteur entier (2, 3 ou 4) en pixels nets, préparée une fois dans le navigateur, que le navigateur réduit en lissant ; tous les pixels gardent la même taille, avec un bord d'un pixel d'écran au plus |

L'attribut `src`, les dimensions et la mise en page ne changent pas (la copie passe par `srcset`). Le clignement utilise la copie de l'image yeux clos. Aucun fichier ajouté au dépôt. Les décors gardent le rendu précédent.

## Reste à faire (seconde partie, crédits nécessaires)

- Avatars joueur (femme et homme), en pied et en buste : la silhouette et l'initiale restent en place d'ici là.
- Nouvelles expressions dessinées (surprise, tristesse, colère, rire…), environ cinq par personnage.
- Décors des lieux sans illustration : Rooftop, Marché couvert, Jardin des Camélias, Belvédère des Étoiles, Vieux phare, Jetée des Souvenirs, Galerie Horizon, quatre boutiques, Gare de Lunéa (la baie reste affichée d'ici là).
- Illustrations d'événements dessinées (deux par personnage environ), à la place des plans composés.

Estimation : environ 390 crédits SpriteCook en qualité moyenne (1K). La recharge est à faire par le responsable du projet.

## Suite proposée

1. **RV-04, seconde partie** — dès que les crédits sont disponibles.
2. **RV-05** — Ambiance sonore, transitions entre périodes, recette complète.
