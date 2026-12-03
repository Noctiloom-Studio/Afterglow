# Afterglow — PWA et plein écran
- Manifest à la racine, scope et URL de démarrage relatifs pour GitHub Pages sous /Afterglow/.
- display fullscreen, avec standalone comme alternative déclarée ; iOS utilise les métadonnées et l'icône Apple.
- Icône officielle HD validée : médaillon cuivré, croissant, étoile et Lunéa. Voir [ICONE-APPLICATION.md](ICONE-APPLICATION.md).
- Premier clic utilisateur sur Continuer/Nouvelle partie demande le plein écran si disponible. Un refus ne bloque pas la partie. Le réglage permet de quitter/activer le plein écran ; aucune relance automatique après sortie. Le navigateur peut interdire la fonction (WebView, iOS, politique iframe). L'installation dépend des capacités du navigateur ; aucun APK créé.
- Cache de l'interface PWA, network-first, sans requête vers les décors ou personnages en mode sans illustrations. Sauvegardes v1 et clé locale inchangées. Aucun serveur requis. Cache hors ligne des futurs assets à revoir lors de leur réactivation.
- Tests Chromium : manifest, dimensions PNG, reprise hors ligne de l'interface et repli sur refus de plein écran. Les tests ne prouvent pas l'installation sur un appareil iOS/Android physique.
- Dernier audit complet précédent : 238 pages, aucune anomalie, import/export réussi. Portrait smoke signalait un débordement de messagerie à 320×568 avec historique plus long ; le présent lot compacte les réponses sur ce format. Les résultats après modification restent à confirmer.

## 03/12 — Accès depuis le titre
Le plein écran peut être demandé avant le démarrage via le bouton en haut du titre ou un appui sur l'illustration. Les boutons Continuer/Nouvelle partie conservent la demande automatique au premier geste. Le navigateur doit autoriser l'API ; pas de plein écran automatique au chargement sans interaction. Le cadre portrait reste la référence sur tablette/PC. Test du refus et de la présence du bouton à l'écran titre ; cache v26.

## 03/12 — Titre immersif
Illustration officielle intacte, en fond bord à bord du cadre de jeu, titre dans le ciel et commandes compactes en bas sur dégradé. Aucun bouton plein écran au titre : premier clic réel dans le titre (illustration ou commande) demande le plein écran si disponible ; refus silencieux, PWA fullscreen, option de secours conservée dans les paramètres. Sur écran large, cadre portrait conservé comme Aetherium. Cache v27.

Le bouton Charger une sauvegarde réserve son geste utilisateur au sélecteur de fichiers ; le plein écran automatique reste disponible au prochain appui sur le titre. Cache v28.
