# AFTERGLOW — BEYOND MIDNIGHT
## Chantier 03 · Architecture UX et navigation · V1.1
Noctiloom Studio — Révision du périmètre téléphone validée le 02/12/2026

### 1. Références et périmètre

La bible officielle V1.0, la maquette V2 et les fiches graphiques individuelles validées au chantier 02 font autorité. L'expérience est mobile-first, gratuite, narrative, sans exploration libre de la ville ni gacha. Tous les lieux sont accessibles par des événements ou invitations. Le prototype HTML autonome accompagne cette spécification ; ce n'est pas le jeu final.

### 2. Arborescence

```text
Écran titre
├── Continuer → Compagnon (ou création si aucune partie)
├── Nouvelle partie
│   ├── Choix du personnage (homme/femme)
│   └── Personnalisation → Compagnon
├── Charger une sauvegarde → Import JSON
└── Options → Paramètres

Navigation principale (après création)
├── Compagnon
│   ├── Profil romance
│   ├── Dialogue → Choix → Conséquence → Compagnon
│   ├── Inviter → Rendez-vous → Agenda → Scène → Souvenirs
│   ├── Offrir → Confirmation
│   └── Moments à deux → Activité → Scène
├── Rencontres
│   └── Sélection d'un protagoniste → Compagnon
├── Téléphone
│   ├── Messages ↔ Contacts de conversation
│   ├── Agenda → Rendez-vous / Activité
│   ├── Contacts → Profil romance
│   ├── Journal → Mémoire émotionnelle
│   ├── Galerie → Souvenirs
│   └── Réglages → Paramètres
├── Souvenirs
│   ├── Détail d'un souvenir débloqué
│   └── Photomaton → Choix du cadre → Album
└── Moi
    ├── Appartement → Choix d'ambiance / invitation
    ├── Garde-robe → Choix de tenue
    ├── Photomaton → Album
    ├── Activité professionnelle → Monnaie fictive
    ├── Agenda
    └── Paramètres → Préférences / Export / Import / Réinitialisation
```

### 3. Règles d'interface

- La barre inférieure comporte cinq entrées : Compagnon, Rencontres, Téléphone, Souvenirs, Moi. Elle reste accessible sur les écrans principaux et leurs sous-menus, sauf création, conversations immersives et scènes narratives. Ces exceptions disposent d'un retour.
- Les onglets de premier niveau réinitialisent l'historique de navigation interne. Les sous-écrans disposent d'un retour contextuel. Les changements de protagoniste conservent les relations distinctes.
- La barre supérieure indique le jour, la période lorsque la largeur le permet, et le solde de monnaie fictive.
- Sur mobile (jusqu’à 650 px de largeur dans le prototype V2), l’interface occupe exactement la hauteur disponible de la fenêtre. Aucun défilement vertical ou horizontal de l’interface : les contenus longs sont répartis en pages accessibles par Précédent/Suivant, avec indicateur de page. Sur tablette et PC, deux colonnes lorsque le contenu s’y prête ; la disposition existante est conservée.
- Les actions principales doivent être prioritaires. Sur téléphone, les détails, les historiques de messages et les collections sont paginés au lieu de défiler. La barre inférieure reste fixe sur les écrans principaux ; les scènes narratives conservent leurs exceptions. Ne jamais masquer une action pour éviter un débordement : la déplacer sur une page accessible.
- Les interactions importantes ont une confirmation, une conséquence visible ou un message de retour. Aucun geste ou minuteur réel obligatoire.
- Les illustrations et les textes utilisent des zones distinctes. Les images conservent leurs proportions ; leurs recadrages sont à adapter pour les assets définitifs.

### 4. Catalogue des écrans

| Écran | Fonction | Actions principales |
|---|---|---|
| Titre | Entrée | Continuer, nouvelle partie, charger, options |
| Choix personnage | Identité jouable | Homme/femme, continuer |
| Personnalisation | Profil | Prénom, cheveux, yeux, teint, préférences |
| Compagnon | Hub émotionnel | Discuter, inviter, offrir, souvenirs, profil, moments à deux, temps |
| Rencontres | Casting | Sélectionner Esteban, Raven, Noah ou Lily |
| Profil romance | Information | Biographie courte, cinq jauges, dialogue |
| Dialogue | Choix narratifs | Réponse, conséquence, terminer |
| Rendez-vous | Invitations | Lieu, proposer, agenda |
| Scène | Événement narratif | Choix, conséquence, souvenir |
| Téléphone | Hub des applications | Messages, agenda, contacts, galerie, journal, réglages |
| Messagerie | Conversations | Choisir le contact et la réponse |
| Agenda | Temps fictif | Rendez-vous programmés, travail, passer le temps |
| Contacts | Répertoire | Accéder aux profils |
| Journal | Mémoire émotionnelle | Lire les événements retenus |
| Souvenirs | Collection | Voir les entrées, accéder au photomaton |
| Détail souvenir | Album | Consulter, revenir |
| Photomaton | Composition | Changer le cadre, conserver |
| Moi | Espace personnel | Appartement, garde-robe, photomaton, travail, agenda, paramètres |
| Appartement | Personnalisation | Changer l'ambiance, inviter |
| Garde-robe | Personnalisation | Sélectionner une tenue |
| Moments à deux | Activités | Choisir une activité, scène, retour |
| Paramètres | Préférences et sauvegarde | Préférences audio/intimité, export, import, reset, titre |

### 5. Parcours de référence

**Première partie :** titre → nouvelle partie → choix du genre → personnalisation → Compagnon. Le joueur peut rejoindre les quatre protagonistes sans verrou lié au genre. Les préférences initiales orientent le premier personnage, pas l'accès au casting.

**Premier lien :** Rencontres → choisir Noah (ou un autre) → Discuter → réponse → conséquence → Compagnon → profil. Le choix est mémorisé et peut être rappelé lors d'une nouvelle conversation. Les gains du premier dialogue ne se répètent pas indéfiniment.

**Rendez-vous :** Compagnon → Inviter → sélectionner un lieu → Agenda → participer → choix narratif → souvenir → Compagnon. Le prototype avance au créneau prévu si nécessaire ; le contenu définitif devra proposer acceptation, report, refus et annulation contextualisés. Aucun déplacement à effectuer.

**Interaction téléphonique :** Téléphone → Messages → contact → réponse. Les échanges sont exclusivement textuels dans cette version ; aucun appel ni visio. Les conversations sont finies dans la démo. Les photos du photomaton et émoticônes personnalisées sont des extensions futures, voir [MESSAGERIE-LOCALE.md](MESSAGERIE-LOCALE.md).

**Collection :** Souvenirs → détail ou photomaton → composition → enregistrement. Les entrées sont débloquées par le jeu, pas par achat aléatoire.

**Vie personnelle :** Moi → appartement / garde-robe. Le joueur peut gagner des unités de monnaie fictive par une activité rapide ; un cadeau ou une ambiance consomme une partie de ce solde. Les cadeaux ne donnent aucun droit sur une romance.

### 6. États et comportement

Les quatre personnages possèdent chacun cinq jauges de 0 à 100 : affinité, confiance, attirance, complicité, engagement. Les valeurs initiales et gains sont des données de démonstration ; ils ne sont pas un équilibrage final. Les états de la relation dépendent également de drapeaux narratifs. Une relation officielle, la cohabitation et les fins nécessiteront des événements mutuels écrits au chantier narratif ; le prototype ne les implémente pas.

Le temps fictif est divisé en quatre périodes ; le passage de la nuit au matin incrémente le jour. Certaines actions font avancer le temps. Aucun changement lié au temps réel. Le journal conserve les premiers dialogues, cadeaux et événements (les traces historiques d'appels dans les anciennes sauvegardes sont conservées).

L'état de démo est versionné en JSON. Sauvegarde locale via localStorage lorsque le navigateur l'autorise, et commandes d'import/export JSON. Pour le jeu final, la bible prévoit IndexedDB et les migrations de sauvegarde. Aucun compte, serveur ou réseau n'est requis pour le prototype.

### 7. Périmètre du prototype et limites

- 22 écrans navigables, comprenant des sous-écrans complémentaires de la maquette V2.
- Visuels incorporés, recadrés des planches approuvées : références de travail, non sprites de production. Les décors de petite résolution et le photomaton sont provisoires. Les séquences de rendez-vous utilisent principalement les portraits.
- Personnalisation enregistrée mais pas de recomposition graphique dynamique des avatars ; tenues et ambiances changent l'état affiché, pas les sprites définitifs.
- Conversations et événements courts écrits pour éprouver l'UX, pas les 28 chapitres complets. Les invitations sont acceptées automatiquement dans cette démo ; les arcs, fins, vie de couple et refus contextuels seront implémentés ultérieurement.
- Appels et visio retirés. Options audio d'ambiance et intimité enregistrées uniquement. Pas de PWA installable à ce stade.
- Note historique : le prototype initial était local ; la version actuelle est intégrée sur dev et publiée via GitHub Pages.

### 8. Vérifications historiques du prototype initial (avant retrait de la visio)

Chromium, via chargement du HTML dans une page de test (navigation directe bloquée par la politique de l'environnement) : 390 × 844, 768 × 1024, 1366 × 768. Parcours automatisé : création, conversation et conséquences, sélection du casting, rendez-vous, souvenir, photomaton, messages, visio, appartement, garde-robe, préférences et retour titre/continuer en mémoire. Aucun débordement horizontal constaté sur les écrans vérifiés ; aucune exception JavaScript sur ces parcours. La persistance réelle après rechargement et la boîte de téléchargement/import restent à vérifier dans un navigateur autorisant l'ouverture du fichier.

### 9. Conditions de validation du chantier

Valider la barre de navigation, la hiérarchie des écrans, la lisibilité mobile et desktop, l'absence de carte/exploration libre, les parcours conversation-rendez-vous-souvenir, l'accès aux quatre romances et l'organisation du smartphone. Les ressources définitives seront produites au chantier 04, puis les systèmes seront implémentés progressivement.

### Révision UX V2 — mobile sans scroll

Prototype associé : `Afterglow_Prototype_V2.html`. La pagination est calculée selon la place disponible. Les parcours principaux ont été vérifiés sous Chromium en 320 × 568, 390 × 844 et 430 × 932 px, sans débordement relevé sur les pages contrôlées ni exception JavaScript. Le parcours PC 1366 × 768 reste fonctionnel. Les tests sur appareils physiques, clavier virtuel et navigateurs mobiles restent à effectuer.
