# Afterglow — PWA et plein écran
- Manifest à la racine, scope et URL de démarrage relatifs pour GitHub Pages sous /Afterglow/.
- display fullscreen, avec standalone comme alternative déclarée ; iOS utilise les métadonnées et l'icône Apple.
- Icône originale Copper Midnight : croissant cuivré, étoile, horizon de Lunéa, sans texte. PNG 192, 512, 512 maskable (fond plein, motifs dans la zone de sécurité), 180 Apple.
- Premier clic utilisateur sur Continuer/Nouvelle partie demande le plein écran si disponible. Un refus ne bloque pas la partie. Le réglage permet de quitter/activer le plein écran ; aucune relance automatique après sortie. Le navigateur peut interdire la fonction (WebView, iOS, politique iframe). L'installation dépend des capacités du navigateur ; aucun APK créé.
- Cache de l'interface PWA, network-first, sans requête vers les décors ou personnages en mode sans illustrations. Sauvegardes v1 et clé locale inchangées. Aucun serveur requis. Cache hors ligne des futurs assets à revoir lors de leur réactivation.
- Tests Chromium : manifest, dimensions PNG, reprise hors ligne de l'interface et repli sur refus de plein écran. Les tests ne prouvent pas l'installation sur un appareil iOS/Android physique.
- Dernier audit complet précédent : 238 pages, aucune anomalie, import/export réussi. Portrait smoke signalait un débordement de messagerie à 320×568 avec historique plus long ; le présent lot compacte les réponses sur ce format. Les résultats après modification restent à confirmer.
