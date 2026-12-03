> Référence historique, remplacée par Glass Horizon — Signature Edition. Le kit graphique décoratif est conservé dans l'historique Git et non dans l'arbre courant.

# Afterglow — Beyond Midnight
## Charte UI/UX V3 · Copper Midnight
Noctiloom Studio — 2 décembre 2026  
Statut : charte et planche du kit graphique V3 validées par le responsable du projet le 2 décembre 2026 ; intégration et recette des écrans à poursuivre.  
Branche de travail : `dev`. Ce document remplace la dominante rose de Midnight V2, sans modifier la bible narrative ni les règles du jeu.

### 1. Intention artistique

Romance contemporaine nocturne, intime et adulte, accueillante pour tout public. Le cuivre patiné, le bronze, les reflets d'ambre, le verre fumé et l'ivoire évoquent les lumières de Lunéa. Le décor pixel art HD reste la vedette. L'inspiration Love and Deepspace concerne la mise en scène des personnages, la hiérarchie des actions et la navigation contextuelle, jamais la reproduction d'assets, logos ou écrans. Ne pas déduire une préférence visuelle du genre du joueur.

Conserver impérativement les quatre protagonistes officiels Esteban Valdés, Raven Moreau, Noah Bennett et Lily Andersen, leurs expressions et silhouettes, les décors approuvés et leurs variantes temporelles. Aucune recolorisation globale des illustrations. Les quatre romances partagent la même UI ; leurs couleurs propres restent des accents locaux dans le portrait ou la fiche.

### 2. Palette sémantique

| Token | Hex | Usage |
|---|---|---|
| bg | #18131A | fond de nuit |
| surface | #241A24 | verre fumé, fenêtres |
| surface-raised | #2E2428 | cartes et champs |
| copper-dark | #6E4B3A | relief décoratif, pas de petit texte |
| bronze | #8B6148 | état de base des commandes métalliques |
| copper-mid | #B78263 | liserés et icônes secondaires |
| copper | #D39A72 | sélection, focus et bordure principale |
| amber | #E6B07E | reflets, extrémités de dégradés |
| ivory | #F2E1CF | texte sur fond sombre |
| text | #F3E6D8 | texte principal |
| muted | #CBB8A8 | texte secondaire |
| quiet | #9B877B | métadonnées non essentielles sur nuit |
| disabled | #5F514A | surface désactivée |
| danger | #B86A5B | avertissement, jamais seul indicateur |
| success | #A8B59A | confirmation, accompagnée de texte ou icône |

Bouton principal : dégradé #E6B07E vers #B78263, texte #18131A. Si variante bronze sombre #6E4B3A, texte #F3E6D8. Ne pas utiliser l'ivoire sur cuivre clair pour du petit texte. Bord actif #D39A72 et marqueur de forme (icône, soulignement ou coche). Aucune dominante rose, magenta ou mauve saturée hors illustrations officielles. Un seul accent dominant par écran.

Contraste cible WCAG AA : 4,5:1 pour texte courant, 3:1 pour grands textes et composants essentiels. Vérifier les combinaisons réelles, notamment sur fonds photographiques. Placer un voile opaque derrière les textes lorsque nécessaire.

### 3. Typographie et rythme

- Titres : Georgia ou serif système élégante ; logo officiel prioritaire si disponible. Texte courant : system-ui sans-serif, français.
- Titre d'écran 22–26 px ; titre personnage 26–34 px ; texte narratif 15–17 px avec interligne 1,45 ; corps 14–16 px ; libellé de navigation 11–12 px ; métadonnées 11–12 px. Champs de formulaire 16 px minimum.
- Grille d'espacement : 4, 8, 12, 16, 24 px. Marges portrait 10–16 px. Rayon des cartes 12–16 px ; boutons 10–14 px ; pastilles circulaires réservées aux raccourcis iconiques.
- Un titre utile maximum par écran, pas de surtitre « Prototype », pas de décor répétitif prenant de la place. État de développement dans les paramètres ou la documentation.

### 4. Kit de composants

| Composant | Spécification | États |
|---|---|---|
| Bouton principal | 48 px cible, 44 px minimum ; cuivre satiné, filet clair, texte nuit | normal, pressé, focus, désactivé |
| Bouton secondaire | verre fumé, contour cuivre discret, texte ivoire | normal, pressé, focus, désactivé |
| Bouton iconique | zone 44×44 px minimum, icône 20–24 px, libellé ou nom accessible | normal, sélection, focus |
| Cadre standard | surface nuit, filet cuivre 1 px, ombre légère, rayon 12–16 px | normal, sélection |
| Cadre cinématique | illustration dominante, voile local, légende en bas | décor/heure/personnage variables |
| Carte personnage | portrait proportionné, nom, statut, accent propre au protagoniste | disponible, compagnon actuel |
| Carte destination | décor HD recadré sans étirement, nom, indicateur de sélection | normal, sélectionné |
| Carte souvenir | image, légende ; voile + cadenas pour verrouillé | découvert, verrouillé |
| Jauge relation | fond sombre, remplissage cuivre, valeur numérique et nom | 0 à 100 |
| Onglet | groupe compact, sélection cuivre + texte/forme | actif, inactif, focus |
| Navigation basse | 5 entrées, icônes unifiées, texte visible, accent actif | actif, inactif |
| Bulle de dialogue | panneau nuit fumée, nom du locuteur, texte ivoire | narration, parole, conséquence |
| Messagerie | bulles alignées à gauche/droite, réponse du joueur cuivre sombre | reçu, envoyé |
| Interrupteur | forme et libellé explicites ; ne pas dépendre de la couleur | activé, désactivé |
| Modale | titre, conséquence, confirmer/annuler ; fond occulté | ouverte, fermée |
| Pagination | précédent/suivant, indicateur n/N ; focus visible | début, milieu, fin |
| Toast | message bref non bloquant, annoncé par lecteur d'écran | info, succès, erreur |
| Champ / select | 44 px minimum, 16 px de texte, label persistant | normal, focus, invalide |

Illustrations : décor en cover uniquement lorsque le recadrage respecte la composition ; sprites en contain, ancrés en bas. Ne jamais étirer. Le pixel art HD n'impose pas une police pixel illisible. Icônes de même famille, trait 1,5–2 px, pas de mélange emoji et icônes pour les actions principales. Les ornements sont discrets : ligne, petit éclat cuivré, reflet ; pas de fleurs ou cœurs répétitifs.

### 5. Composition mobile et navigation

Référence de maquette 390 × 844 CSS px. Vérifier 320 × 568, 360 × 640, 390 × 844, 430 × 932, tablette 768 × 1024 et PC 1366 × 768. Utiliser la hauteur dynamique disponible (100dvh avec repli 100vh), zones de sécurité système, flex/grid avec min-height:0 et min-width:0. Ne pas réduire tout l'écran par transform:scale.

- Haut : barre compacte 44–52 px + safe area, jour/période/solde lorsqu'utiles.
- Centre : zone flexible, décor ou contenu principal ; actions prioritaires visibles.
- Bas : navigation 56–64 px + safe area ; cinq entrées Compagnon, Rencontres, Téléphone, Souvenirs, Moi. Sous-écrans contextuels avec retour.
- Exceptions de la bible : titre, création, dialogue et scène peuvent masquer le menu inférieur pour l'immersion ; retour/fin toujours disponibles.
- Aucun défilement global horizontal ou vertical. Si contenu long, le répartir en pages explicites sans supprimer de commandes ni tronquer de dialogue. Le clavier virtuel et le zoom accessible doivent permettre de retrouver les champs ; une exception de scroll local est préférable à une action inaccessible, mais doit être détectée comme défaut de recette normale.
- Tablette/PC : composition adaptative en deux colonnes lorsque pertinent, sans étirement ni bandes de vide disproportionnées.
- Animations 120–240 ms, fondu/translation légère, respecter prefers-reduced-motion. Aucun geste obligatoire : carrousels utilisables aussi par boutons et clavier.

### 6. Spécification des 22 écrans

| Route | Composition et priorité | Action principale / secondaire |
|---|---|---|
| title | décor officiel plein écran, logo, voile bas, menu vertical cuivre | Continuer ; nouvelle partie, import, options |
| create | deux cartes avatars équilibrées, sélection lisible | Continuer |
| custom | aperçu avatar et formulaire compact paginé, valeurs persistantes | Commencer |
| companion | sprite dans décor temporel, identité en haut, rail latéral, panneau relation bas | Parler ; inviter, cadeau, moments, profil, temps |
| encounters | casting 2×2 portrait, nom/statut en pied | choisir un des quatre |
| profile | grand portrait, trois onglets Relation/Portrait/Souvenirs | discuter ou inviter selon onglet |
| dialog | sprite + décor, cartouche de parole, choix bas | répondre, terminer ou retour |
| dates | lieu sélectionné en grand, carrousel + miniatures | planifier, agenda |
| scene | décor correspondant au rendez-vous, dialogue et choix | répondre, terminer |
| phone | fond urbain, horloge fictive, grille de six applications (3 colonnes × 2 rangées) | choisir une application |
| messages | contact compact, bulles, réponses accessibles en bas | répondre, changer de contact |
| agenda | quatre périodes du jour, cartes de rendez-vous | planifier/participer, avancer, travailler |
| contacts | liste des quatre portraits, nom, métier | ouvrir profil |
| notes | journal en cartes paginées, accent par personnage | consulter |
| memories | grille 2 colonnes, filtres Tous/Découverts/À découvrir | ouvrir souvenir, photomaton |
| memory | visuel grand format, titre, jour | retour album |
| photo | cadre photo ivoire, composition, commande de capture | conserver, autre cadre |
| me | carte avatar, solde, grille personnelle | appartement, garde-robe, agenda, travail, paramètres, photo |
| apartment | décor approuvé, ambiance et prix affichés | sélectionner, inviter |
| wardrobe | avatar proportionné, grille des tenues | sélectionner |
| moments | décor et activités en tuiles compactes | choisir une activité |
| settings | sections préférences et sauvegardes, états explicites | régler, exporter/importer, retour titre, reset confirmé |

Ne pas inventer d'écran de gacha, d'exploration libre, de nouvelle devise ni de fonction payante. Les appels et la visio sont supprimés du périmètre. Les tenues restent au niveau de simulation déjà implémenté ; le design ne doit pas faire croire à une fonctionnalité inexistante. Le téléphone regroupe Messages, Agenda, Contacts, Galerie, Journal et Réglages. Les futures pièces jointes de photomaton et émoticônes spécifiques sont documentées dans [la feuille de route messagerie](MESSAGERIE-LOCALE.md).

### 7. Ordre de réalisation

1. Maquette du kit graphique : palette, boutons, cadres, navigation, cartes, dialogues, états. **Validée le 02/12/2026.**
2. Planche de maquettes : titre, compagnon, rencontres, profil, dialogues, rendez-vous, téléphone, souvenirs, photomaton, moi, agenda, paramètres. Vérifier le casting et les décors réels avant validation.
3. Déclinaisons des dix autres routes ; validation des écrans petits formats.
4. Centraliser les tokens dans assets/ui/tokens.css et les composants dans un fichier CSS dédié ; supprimer les couleurs dupliquées et overrides incompatibles, sans casser les styles propres aux assets. Aucun remplacement de l'illustration par une maquette aplatie.
5. Intégrer de vrais composants HTML/CSS/JS sur dev. Conserver data-act, arborescence et sauvegarde afterglow-ux-v1. Réutiliser les ressources HD approuvées.
6. Recette Chromium, appareils Android/iOS si disponibles ; comparer captures réelles aux maquettes ; corriger avant validation.
7. Présenter les résultats et le lien de test. Ne pas promouvoir vers main sans accord ; résoudre la divergence de branches sans perte des bibles narratives.

### 8. Critères d'acceptation

- 22 routes accessibles, aucune erreur JavaScript, tous les boutons visibles/atteignables sur les pages testées.
- Aucun débordement horizontal/vertical global, aucune page de secours scrollable en recette nominale. Vérification des pages longues, noms longs, messages, notes, clavier et rotation.
- Tous les parcours existants conservés : création, quatre romances, dialogue, rendez-vous et souvenir, messages, temps, cadeaux, travail, personnalisation, import/export et reprise de sauvegarde.
- Contrastes et cibles tactiles vérifiés ; texte jamais dépendant uniquement de la couleur ; focus clavier et modales utilisables.
- Aucun asset officiel modifié, aucune image déformée, aucune régression de la sauvegarde ; jeu statique et gratuit.
- Le test tests/portrait-smoke.mjs et son workflow existant sont une base à compléter ; une réussite syntaxique ou simulation DOM ne vaut pas validation visuelle.
- La charte est une spécification ; son archivage seul ne signifie pas que Copper Midnight est déjà implémenté.

### 9. Gouvernance

Cette charte prévaut sur la palette Midnight V2 pour les prochains travaux UI. Les valeurs techniques proposées (rayons, tailles, durées) sont ajustables par les tests sans dénaturer l'identité. Toute modification des personnages, des décors validés, de la narration, des règles de progression ou du périmètre de jeu nécessite une décision distincte. Tenir à jour les références de maquettes, les commits et les résultats de recette.

### 10. Validation et archivage

Charte et planche Copper Midnight V3 validées le 02/12/2026. Toute nouvelle étape validée doit être enregistrée sur `dev`, avec retrait ou remplacement des références UI obsolètes après vérification de leurs usages. Les ressources officielles de personnages et décors ne sont pas concernées.

La référence graphique validée est le fichier `KIT-GRAPHIQUE-COPPER-MIDNIGHT-V3.png` (1536 × 1024, PNG original, SHA-256 `5f78ef495153247c88d6af86f3c39282946690ac8768a2a558f24d5437828124`). Planche PNG originale : [KIT-GRAPHIQUE-COPPER-MIDNIGHT-V3.png](https://github.com/Noctiloom-Studio/Afterglow/blob/59c6785d39ccb04b402936fe128986419106dcc7/docs/ui/KIT-GRAPHIQUE-COPPER-MIDNIGHT-V3.png). Archivée sur `dev`, blob Git vérifié identique à l'original (`a33ca592978052049419687fe834b0cb2f253504`). La planche est un guide artistique, non un atlas découpé ni une spécification de nouvelles mécaniques : les exemples de chiffres et libellés n'altèrent pas la bible du jeu. L'ancienne planche rose n'est pas une référence active.
