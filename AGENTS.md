# Afterglow — Beyond Midnight | Guide de travail
## Règles de collaboration
- Développer sur dev ; après validation des étapes et réussite des contrôles, synchroniser main et dev pour garder les deux branches à jour, conformément à la décision utilisateur du 02/12/2026. Ne pas écraser les travaux présents uniquement sur une branche ni promouvoir des changements non validés. Conserver les mécaniques, les sauvegardes et les 5 onglets du prototype.
- À chaque étape validée, committer les fichiers de référence sur dev, remplacer les anciens documents/maquettes UI devenus obsolètes et vérifier les liens. Ne supprimer un asset utilisé que lorsqu'un remplacement fonctionnel est intégré. Vérifier la présence et l'intégrité de tout fichier annoncé comme uploadé.
- Les rôles suivants sont des responsabilités de revue, pas des agents autonomes installés : direction artistique, UI/UX gaming, character design, pixel art, intégration web, QA.
## Direction artistique officielle : Glass Horizon — Signature Edition
Direction validée le 02/12/2026. Interface contemporaine en verre dépoli discret, palette obsidienne #151E2B, ardoise #40536B, horizon #91ACBF, champagne #E7C49B, nacre #F3F0EA. Variations temporelles subtiles, pictogrammes libres, priorité aux illustrations pixel art HD. Copper Midnight V3 devient une référence historique, non réactivable. Voir [Glass Horizon — Iconography](assets/ui/glass-horizon/iconography/README.md). Ne pas introduire les fonctions ou valeurs fictives des maquettes ; conserver le casting, les décors et les règles existants.
## Périmètre du téléphone (décision validée le 02/12/2026)
- 22 routes jouables. Six applications : Messages, Agenda, Contacts, Galerie, Journal, Réglages. Aucun appel vocal ni visio, même simulés. Rencontres reste dans la navigation principale.
- Messagerie narrative locale exclusivement textuelle à ce stade. Extension future aux photos du photomaton et émoticônes propres à Afterglow, selon [MESSAGERIE-LOCALE.md](docs/MESSAGERIE-LOCALE.md). Ne pas créer de bouton factice ni ajouter de service externe.
- Préserver les anciennes sauvegardes et leurs drapeaux historiques.
## Personnages et pipeline
Les quatre PNG existants sous assets/characters/sprites/ sont les bases à préserver. Respecter les fiches validées : Esteban (cheveux noirs mi-longs, imberbe, bijoux dorés), Raven (noir/bordeaux, rose tatouée), Noah (châtain cuivré, barbe légère, crème/olive), Lily (blond cendré, lunettes rondes, lavande/crème).
- Expressions et tenues : même silhouette, proportions, palette, cadrage et point d'ancrage que le sprite de référence. Ne pas remplacer un original sans validation.
- Master PNG RGBA, sans arrière-plan ni texte ; dérivé WebP avec alpha si la qualité est suffisante. Contrôler bords, transparence, taille et cadrage.
- Décors indépendants des sprites, déclinaisons portrait/paysage si nécessaire ; zones libres pour personnages et dialogues. Aucune déformation.
- Icônes : même grille, silhouette lisible et états actif/inactif. Boutons et textes restent interactifs en HTML.
## Responsive
- Mobile portrait et paysage : aucune zone de jeu à défilement vertical ou horizontal ; préférer pagination, navigation explicite, panneaux dédiés et choix accessibles. Ne pas simplement masquer les débordements.
- Tablette : composition adaptée, portraits et informations côte à côte quand la place le permet. PC : espace exploité sans agrandir disproportionnellement les textes et boutons.
- Préserver les safe areas, taille tactile, focus clavier, contraste, préférence de réduction des animations, et ratio des images.
## Critères QA avant validation
- Tester en navigateur réel 320x568, 360x640, 390x844, 430x932, 844x390, 768x1024, 1024x768, 1366x768, 1920x1080 (pixels CSS).
- Explorer tous les écrans, toutes les pages et modales ; confirmer aucun contrôle masqué ou inaccessible, aucune exception JS, aucun asset manquant, aucune régression sauvegarde.
- Sur mobile, vérifier scrollWidth/clientWidth et scrollHeight/clientHeight des pages visibles, ainsi que l'absence de data-overflow. La présence d'overflow:hidden ne suffit pas. Tester textes longs et clavier virtuel.
- Documenter les résultats et les limites ; ne jamais annoncer un test navigateur non exécuté.
## Ordre de réalisation
1. Socle graphique et responsive.
2. Écrans titre, compagnon et rencontres.
3. Dialogues, rendez-vous et téléphone.
4. Album, appartement, avatar et paramètres.
5. Décors HD et kit UI, puis expressions, tenues et animations.
6. QA complète, validation des étapes puis synchronisation des deux branches.

## Revue graphique sans illustrations
Le mode ARTWORK_ENABLED=false reste actif. Consulter [le registre des cadres V2](docs/REGISTRE-CADRES-V2.md) et les derniers artefacts Portrait smoke avant toute génération. Ne pas confondre pixels CSS et dimensions de masters ; les formats proposés ne sont pas validés définitivement.

## Décision UI du 02/12/2026 — retour à la sobriété
Le pack décoratif Copper Midnight (médaillons PNG, cadres et boutons ornés) est retiré de l'interface active à la demande utilisateur. Conserver le socle CSS et les pictogrammes SVG simples antérieurs. Le pack retiré est conservé uniquement dans [l’historique Git antérieur au nettoyage](https://github.com/Noctiloom-Studio/Afterglow/tree/59c6785d39ccb04b402936fe128986419106dcc7/assets/ui/copper-midnight), sans fichiers décoratifs dans l’arbre courant. Le socle `assets/ui/copper-midnight.css` reste actif. Ne pas réactiver l'overlay ou lancer son installateur sans validation explicite. L'icône PWA reste inchangée.

## Activation Glass Horizon — 02/12/2026
Packs 01–04 raccordés via assets/ui/glass-horizon/runtime.css sur autorisation utilisateur. Conserver le mode wireframe et les mécaniques ; voir [activation](docs/CHANTIER-GLASS-HORIZON-ACTIVATION.md). Recette navigateur requise, packs Romance et Signature à venir.

## Validation des packs 01–04 et calendrier des finitions — 02/12/2026
Le responsable du projet confirme avoir testé les quatre packs sur main et valide ces chantiers. Les peaufinages sont regroupés après production de tous les packs, immédiatement avant l'audit général. Pack 05 Romance raccordé sur dev pour validation ; voir [son référentiel](assets/ui/glass-horizon/romance/README.md).

## Pack 06 Signature — 02/12/2026
Dernier pack graphique raccordé sur dev : quatre ambiances pilotées par s.period, transitions discrètes et sans changement de règles. Voir [Signature](assets/ui/glass-horizon/signature/README.md). Packs 05 et 06 à valider avant promotion ; peaufinages groupés puis audit général.

## Validation finale des packs — 02/12/2026
Romance et Signature validés graphiquement par le responsable du projet. Les six packs sont approuvés ; synchronisation de la version de travail autorisée dans le cadre du revamp, sans prétendre à une recette finale. Les peaufinages sont regroupés avant audit général. Voir [liste des peaufinages](docs/GLASS-HORIZON-PEAUFINAGES.md).

## Guide Urbain — chantier 07
Septième application du téléphone approuvée ; route guide sur dev. Voir [référentiel](docs/CHANTIER-07-GPS-LUNEA.md). La carte et ses quatre variantes sont validées graphiquement ; fichiers WebP à transférer. Le plan provisoire ne constitue pas un asset officiel. Les cinq onglets principaux restent inchangés.

## Affichage mobile centré — correction du 02/12/2026
À la demande du responsable, suppression du wrapper portrait-shell et de la conversion aux container queries. #app reste le conteneur original, centré sur body avec fond latéral bleu nuit Glass Horizon. Même principe qu'Aetherium : à partir de 700px de fenêtre, hauteur disponible moins 24px et largeur 65% de la hauteur, plafond 550px, plancher 320px pour la lisibilité. Mobile étroit : toute la surface. Les déclarations et seuils des mises en page préexistantes restent identiques ; seules les conditions de largeur sont interprétées selon la largeur réelle du jeu plutôt que du moniteur, et les unités vw suivent cette largeur. Pas de nouvelle logique d'écrans ni modification des assets/sauvegardes. Cache v13. Recette navigateur requise.

## Fond extérieur temporel — 02/12/2026
Le fond latéral du format portrait suit la période de jeu via le même data-gh-period que Signature : matin bleu brumeux, après-midi bleu maritime, soirée prune cuivrée, nuit bleu profond. Dégradé discret, transition 400 ms désactivée si mouvement réduit. Titre/création conservent la nuit comme Signature. Aucun changement de géométrie ou de sauvegarde. Cache v14, tests temporels complétés.

## Chantier 08 — Destinations et déplacements
V1 sur dev : 13 visites, trajet instantané gratuit, activités solo avec confirmation et coût d'une période, dialogue et rendez-vous via les flux existants. Voir [référentiel](docs/CHANTIER-08-DESTINATIONS.md). Horaires indicatifs, commerces et gare futurs. Attendre validation du responsable avant promotion main.

## Chantier 09 — Commerces
Quatre boutiques et 20 références sur dev. Achats permanents/consommables, monnaie unique, fermeture nocturne, inventaire v1 rétrocompatible. Équipement des nouvelles références au chantier 10. Voir [référentiel](docs/CHANTIER-09-COMMERCES.md). Tarifs et recette à valider.

## Chantier 10 — Inventaire et personnalisation
V1 sur dev. Inventaire sous Moi, choix persistants sans second paiement, vrais fonds d’écran à partir des quatre cartes approuvées. Tenues et ambiances : sélection et aperçu de palette, nouveaux visuels dédiés à produire. Voir [référentiel](docs/CHANTIER-10-INVENTAIRE.md). Recette et validation avant promotion.

## Chantier 11 — Peaufinages
Checklist et remontées à conserver dans [docs/CHANTIER-11-RECETTE.md](docs/CHANTIER-11-RECETTE.md). P11-01/P11-02 et séparation des contextes de scène corrigés sur dev. P11-03 : moteur multipersonnages proposé, pas de changement du canon sans validation. Cache V18 ; recette avant promotion.

## Bêta privée — décision du 03/12/2026
Le responsable est l'unique bêta-testeur. La compatibilité des anciennes sauvegardes n'est plus obligatoire pendant la bêta privée ; une réinitialisation est autorisée si nécessaire. Cette décision prime sur les anciennes consignes de préservation de sauvegardes. La sauvegarde, le chargement et l'export de la version courante doivent rester fonctionnels. Documenter les ruptures et ne pas effacer de données sans nécessité technique.

## B09 — Parité ergonomique (03/12/2026)
Même arborescence, mêmes actions et mêmes fonctionnalités sur tous les appareils. Adapter les tailles, la disposition et la pagination uniquement ; supprimer les doublons dans le HTML commun, jamais via un breakpoint. Cinq onglets préservés. Téléphone : Messages, Agenda, Contacts, Journal, Réglages, Guide Urbain ; Galerie regroupée dans Souvenirs (avec Photomaton). Moi : Appartement, Garde-robe, Inventaire, Travail. Compagnon : Parler, Rendez-vous, Cadeau, Avancer, raccourcis Messages et Profil. Le faux écran À deux est retiré ; aucun accès ne simule une invitation à domicile. Les raccourcis contextuels utiles (contacts, rendez-vous, inventaire filtré) restent autorisés. Réglages accessibles depuis Téléphone et écran titre. Recette des actions accessibles sur les neuf résolutions ; aucune suppression sélective par CSS. Exceptions de capacité matérielle et pagination de données permises.

## Chantier 13-01 — Temps de vie et Glow (validé le 03/12/2026)
Capital de départ 300 Glow (symbole ◈). Quatre périodes civiles, sommeil au moins une période chaque jour ; à la nuit, si aucun repos n'a été pris, seules les activités temporelles de sommeil sont autorisées. Le repos peut être anticipé pour les rencontres nocturnes. Travail +100 Glow et une période, aucune interaction pendant le créneau ; SMS reçus au passage du temps. Conversation individuelle 20 Glow, groupe 25, activité solitaire 30, rendez-vous amical 50, romantique 80 ; une période et débit unique à la conclusion. Prologue gratuit. Bonjour SMS 5 Glow, lecture/réponses/invitation sans frais distincts (sortie facturée à la réalisation), cadeaux et achats aux prix existants sans temps supplémentaire. Pas de dette, sommeil et travail sans frais, pas de revenu passif. Suppression du bouton Avancer ; Dormir sur Compagnon, Travail sur Moi, Agenda indique le repos. Aucun changement de DA, mêmes commandes sur tous appareils. Sauvegardes V2 existantes : sleptDay absent normalisé à 0, capital existant non écrasé. Les nouvelles parties démarrent à 300.

## Nettoyage du dépôt — 03/12/2026
Ne conserver dans l'arbre courant que les ressources utiles au jeu ou aux références de production actives. Les packs UI abandonnés et outils d'installation historiques sont consultables via le commit d'archive ; ne pas les réintroduire. Préserver les illustrations validées, les assets encore référencés (y compris les ressources temporairement désactivées), les tests, les bibles et la charte Glass Horizon. Vérifier les références locales et le précache avant chaque suppression. Voir [rapport de nettoyage](docs/NETTOYAGE-DEPOT.md).

## Réactivation progressive des illustrations — écran titre (03/12/2026)
Le fond titre officiel validé le 03/12/2026 est `assets/scenes/title-lunea.webp` (941 × 1672, quatre protagonistes sur une terrasse de Lunéa au crépuscule). Remplace l'extrait provisoire `city.webp` au titre uniquement ; conserver cet ancien fichier pour ses autres références. Conserver les commandes, la DA, le cadrage proportionnel et ARTWORK_ENABLED=false pour les autres écrans. Précharger le fond titre dans le cache PWA v25. Vérifier ses dimensions, le rendu aux neuf tailles et hors ligne. Ne réactiver les autres illustrations qu'après validation séparée.

## Écran titre — composition et plein écran (03/12/2026)
Conserver l'illustration officielle intacte. Titre, zone illustrée et menu sont trois rangées distinctes ; le menu ne recouvre pas les personnages. Cadrage proportionnel centré sur le groupe, commandes sur deux colonnes identiques aux neuf résolutions. Bouton plein écran accessible dès le titre (si API disponible, hors PWA déjà plein écran), demande sur geste réel : bouton, toucher de l'illustration, nouvelle partie ou continuer. Aucun navigateur ne doit être forcé au plein écran sans geste. Conserver le cadre portrait du jeu sur tablette/PC. Cache v26 ; tests de séparation des zones et de demande plein écran avant promotion.

## 03/12 — Titre immersif
Illustration officielle intacte, en fond bord à bord du cadre de jeu, titre dans le ciel et commandes compactes en bas sur dégradé. Aucun bouton plein écran au titre : premier clic réel dans le titre (illustration ou commande) demande le plein écran si disponible ; refus silencieux, PWA fullscreen, option de secours conservée dans les paramètres. Sur écran large, cadre portrait conservé comme Aetherium. Cache v27.

## Chantier 13-02 — Revenus dégressifs (validé le 04/12/2026)
Prime sur 13-01 pour le travail uniquement : première période travaillée de la journée +100 Glow, deuxième +50, troisième impossible. Plafond journalier 150 Glow ; compteur workCount sauvegardé, remis à zéro au changement de jour civil (pas au sommeil). Sauvegarde V2 sans compteur : migration à zéro, aucun Glow retiré ; aucun coût fixe ajouté. Repos gratuit toujours accessible, y compris à zéro Glow après épuisement du travail ; possibilité de passer au lendemain. Tarifs et autres règles inchangés. Cache V32. Recette CI requise.

## B10-R02 — Photomaton narratif (validé le 04/12/2026)
Proposition facultative à la réplique terminale d’une rencontre réelle, accord explicite de tous les participants, amical dès familiarité sans limite/conflit actif, romantique à deux selon réciprocité et règles existantes. Aucune photo pendant une séparation ; refus sans sanction. Une seule photo par scène/créneau, prise et conclusion atomiques, aucun débit ni temps ni score supplémentaire. Album en consultation hors scène ; anciennes photos conservées sans preuve de présence rétroactive. Sauvegarde V2 : métadonnées photo version 2 reliées à l’historique ; rechargement avant conclusion revient à la réplique terminale, proposition à refaire. Envoi SMS différé. Cache V34.

## B10-R03 — Fiabilité des rendez-vous (04/12/2026)
Premier rendez-vous compatible accepté manqué : souvenir neutre et discussion ; deuxième avec même personne à moins de 28 créneaux depuis dernière réparation : conflit missed-meeting. Invitations expirées, annulées, rendez-vous incompatibles et anciennes absences non marquées exclus. Réconciliation via une conversation spécifique, 20 Glow / une période, retour possible après quatre créneaux. Seul l'accord écrit de réparation résout ce conflit, sans effacer autres limites, couple, intentions ni points. Aucun déclencheur d'exclusivité. Cache V36.

## B10-R03 — Limites personnelles (lot 3)
Au stade proche, discussion privée manuelle unique par personnage. Respect ou report sans sanction ; insister malgré un refus explicite déclenche privacy-pressure + need-space. Excuses écrites résolvent seulement le conflit ; nouvelle discussion après au moins quatre créneaux pour lever explicitement la limite si les deux le souhaitent. Aucun effet sur autres conflits/limites, intentions, couple, scores, autres PNJ. Pas de jalousie ni de réconciliation après séparation implicite. Cache V37.

## B10-R04 — Accords explicites (lot 2, dev)
Engagement : choix réciproque exclusif/non exclusif ou report. Aucun accord rétroactif ; les couples antérieurs non définis peuvent discuter. Accord exclusif incompatible avec autre engagement/intention romantique du joueur ; nouvel engagement non exclusif exige l'accord non exclusif des autres couples. Les amitiés restent possibles. Renégociation et clôture amicale via scènes manuelles ; séparation met fin à l'accord. Blocage préventif, pas de trahison automatique ni de connaissance omnisciente. Les préférences individuelles et réactions de jalousie supplémentaires ne sont pas encore définies. Cache V38.

## B10-R04 lot 5 — Reprise relationnelle (dev)
Séparation réelle → au moins 28 créneaux → proposition manuelle d'amitié ; amitié déclarée → au moins 28 créneaux et nouvelle sortie amicale → discussion facultative des sentiments. Accord mutuel, pas de rétablissement automatique. Report sans sanction (28 créneaux avant nouvelle tentative). Limites/conflits et exclusivité restent applicables. Nouveau rapprochement → nouveau rendez-vous romantique terminé → délai 4 créneaux → engagement ; approfondissement après 12 créneaux depuis dernier engagement, pas d'ancien événement réutilisé. Historique conservé. Cache V41.

## Revamp RV-01 — Scènes en pixel art HD (dev, 17/12/2026)
Demande du responsable : faire d'Afterglow un dating sim en pixel art HD. « J'insiste sur le HD » : densité retenue, un pixel du dessin pour un point d'écran sur mobile ; les gros pixels sont écartés. Les routes `dialog` et `scene` deviennent des scènes plein cadre : décor pixel HD par période, personnages à la même densité, éclairage dynamique, carte de lieu, boîte de dialogue intégrée, choix numérotés et retours relationnels lus dans les effets déclarés. Dérivés produits par `tools/pixel-hd.py` (masters conservés, WebP sans perte, `assets/pixel-hd/manifest.json`). `ARTWORK_ENABLED=false` reste en vigueur hors scènes jusqu'à RV-02. Mécaniques, tarifs, textes et sauvegardes inchangés. Lieux sans décor validé : vue provisoire de la baie. Cache v51. Voir [référentiel RV-01](docs/CHANTIER-RV-01-PIXEL-HD.md). Validation du responsable requise avant promotion main.

## Revamp RV-02 — Compagnon, Rencontres, Profil en pixel art HD (dev, 17/12/2026)
Compagnon = scène vivante (moteur RV-01 : décor du lieu du personnage à la période, sprite en pied, lumières, panneau au cadre des scènes, jauges en pixels). Rencontres et Profil = buste pixel HD (`<nom>-bust.webp`, haut du sprite découpé sans rééchantillonnage) devant une fenêtre sur le décor, à la même échelle. Habillage scopé par `.px-ui` (posé sur `main` pour suivre la pagination) dans `assets/pixel-hd/screens.css` ; mise en page Glass Horizon inchangée. Pastille joueur : initiale du prénom jusqu'aux avatars RV-04. Le portrait du Profil n'est plus un cadre de maquette : `midnight-signature` attend le buste pixel HD, jamais le master. Cache v52. Voir [référentiel RV-02](docs/CHANTIER-RV-02-PIXEL-HD.md). Validation du responsable requise avant promotion main.

## Revamp RV-03 — Téléphone, Souvenirs, Moi en pixel art HD (dev, 17/12/2026)
`img()` passe d'abord par `pxImg()` : buste pixel HD devant le décor du lieu (`px-fit`, mis à l'échelle par `pxFit`), visage pixel HD (`<nom>-face.webp`, 110 × 110) pour les miniatures `face`, décor pixel HD pour les lieux et l'appartement ; sinon ancien rendu. Souvenirs : décor du lieu de la scène (`locations[0]` du catalogue) ou de la photo. Photomaton : cases dans le décor, joueur en silhouette teintée de la tenue. Fond d'écran d'origine du téléphone = baie pixel HD ; fonds achetés inchangés (cartes GPS). `.px-ui` étendu à `PX_UI_ROUTES` ; habillage dans `assets/pixel-hd/ui.css`, peinture seulement (aucune dimension). Avatar joueur : silhouette ou initiale jusqu'à RV-04. Cache v53. Voir [référentiel RV-03](docs/CHANTIER-RV-03-PIXEL-HD.md). Validation du responsable requise avant promotion main.

## Revamp RV-04, première partie sans crédit — expressions, Minuit, plans d'événement (dev, 17/12/2026)
SpriteCook à 2 crédits : le responsable a choisi de commencer sans crédit. Expressions dérivées par retouche locale des sprites pixel HD (`EXPR` dans `tools/pixel-hd.py`, coordonnées du sprite ; yeux clos : contour de l'œil ouvert dessiné à la main, repeint en ton de peau fondu puis trait de cils) : `blush`, `blink` (yeux clos), `glow` (les deux), plus `<nom>-bust-blush`. Scène : rougeur si le temps en cours a un effet `relation`/`score` positif pour l'acteur ; plan d'événement (`vn-cg` : bandes, halo, principal en `glow`) au dernier temps des scènes `first.*`, `date.*`, `memory.*` ou de type `date`/`event`. Compagnon : rougeur si affinité ≥ 70. Clignement par échange de `src` (`data-blink`, image préchargée, arrêté si mouvement réduit). Ambiance Minuit = Lavande étalonnée (`midnight()`), quatre périodes. Avatars joueur, expressions dessinées, décors manquants et illustrations dessinées : seconde partie, crédits nécessaires (~390). Personnages, bustes et visages : `pxCrisp` choisit le rendu selon l'échelle à l'écran (entière : pixels nets ; < 1 : lissé ; entre deux entiers : copie agrandie d'un facteur entier puis réduite en lissant), sans toucher à `src` ni à la mise en page ; les tests attendent `window.pxSettled()`. Cache v56. Voir [référentiel RV-04](docs/CHANTIER-RV-04-PIXEL-HD.md). Validation du responsable requise avant promotion main.

## Menu principal 2.1 — titre, nouvelle partie, sauvegardes, options (dev, 17/12/2026)
Maquette validée par le responsable (« Garder les deux » : emplacements de sauvegarde et réglages de lecture). Titre pixel HD (`manifest.title`, logo, médaillon, carte « Continuer »). Nouvelle partie en un écran (route `create`, `custom` = alias) : avatar en calques (`manifest.avatars`, masters `assets/characters/avatars/player-*.png`), onglets Identité / Apparence / Rencontres ; la préférence ne règle que le premier suivi. Route `saves` (modes charger / sauvegarder) : sauvegarde auto (clé inchangée) + 3 emplacements `…:slot:n`, confirmation avant remplacement ou chargement, réglages actuels conservés au chargement. Options à onglets (Lecture, Son, Affichage, Partie), onglets dans `.heading` pour rester visibles en pagination. Réglages `textSpeed`, `textSize`, `auto`, `skipRead`, `calm` branchés dans `sceneHTML` (`mmReveal`, `mmSceneTimers`) ; l'avance automatique et le texte déjà lu (`…:seen`, commun à l'appareil) n'agissent que sur « Continuer », jamais sur un choix. `music`/`sound` deviennent des volumes 0–100 (anciens booléens convertis). Nouvelle partie et réinitialisation gardent les réglages. Styles dans `assets/pixel-hd/menu.css`. Cache v57. Voir [référentiel Menu 2.1](docs/CHANTIER-MENU-2.1.md). Validation du responsable requise avant promotion main.

## Interface 2.1 — format téléphone unique et habillage des écrans (dev, 17/12/2026)
Demande du responsable : taille unique sur mobile, tablette et PC (« Format téléphone partout »). Au-delà de 500 px de large, `#app` = cadre 390 × 844 en proportions (hauteur `min(100dvh−24px,932px)`, largeur 320–430 px) ; seuils média 699/700 → 500/501, seuils de hauteur recalculés. Écrans de jeu habillés dans le langage du menu 2.1 par `assets/pixel-hd/interface.css` (peinture seulement) et décor voilé `pxBackdropFor` / `PX_BACKDROP` (lieux réels uniquement). Cache v58. Voir [référentiel Interface 2.1](docs/CHANTIER-INTERFACE-2.1.md). Validation du responsable requise avant promotion main.
