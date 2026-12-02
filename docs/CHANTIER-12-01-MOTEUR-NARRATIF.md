# Chantier 12-01 — Socle narratif

Statut : prototype technique sur dev, à valider. Aucun nouveau canon ni changement d'interface.

## Références obligatoires
- [Bible I : Lunéa](BIBLE-NARRATIVE-01-LUNEA.md)
- [Bible II : Les âmes de Lunéa](BIBLE-NARRATIVE-02-PERSONNAGES.md)
- [P11-03 : contexte multipersonnages](CHANTIER-11-RECETTE.md)

## Architecture
`src/narrative/engine.mjs` est indépendant du DOM, du stockage et du réseau. Le catalogue est déclaratif. Les fixtures de `fixtures.mjs` servent uniquement à éprouver les règles : leurs textes ne sont ni validés ni intégrés au jeu. Les vrais contenus seront séparés des règles du moteur.

Une scène possède id stable, titre, kind (first/talk/date/moment/group/message/event/prologue), participants explicites, partenaire facultatif distinct des participants, lieux, périodes (0 matin, 1 après-midi, 2 soirée, 3 nuit), priorité, politique de répétition et prérequis, nœud initial et graphe. Chaque nœud a un locuteur, un texte et une seule transition : suite, 2–3 choix ou fin. Les effets ne sont appliqués qu'à la confirmation de la fin. Pas d'effet sur une scène annulée. Les effets meet/learn sont idempotents. Les choix sont historisés. Les dialogues sont écrits, non générés par une IA.

Le contexte (jour, période, lieu, type, partenaire, participants réellement disponibles) est fourni par l'appelant. Le moteur ne simule pas encore les horaires ou la disponibilité. La liste de participants correspond exactement à la scène : pas d'hôte ajouté par supposition. Le joueur est implicite. La sélection filtre les conditions, les scènes déjà vues et le cooldown exprimé en périodes, puis trie par priorité décroissante et identifiant stable. Une conversation personnelle, un rendez-vous, un moment ou un message avec un partenaire inconnu est refusé. Pas de fallback romantique automatique ; un catalogue vide implique qu'aucune scène ne convient.

La mémoire de connaissance est séparée par acteur (joueur + quatre personnages). Un fait n'est inscrit que chez un acteur présent désigné par l'effet. Le canon omniscient n'est pas injecté en mémoire. Les six relations inter-PNJ, les cinq dimensions existantes, les niveaux relationnels, les limites, la progression du monde et les contacts sont à implémenter dans les lots suivants ; aucun seuil définitif n'est décidé ici.

## API
- createNarrativeState() : état neuf sérialisable (version 1 du sous-module, distincte de la version de sauvegarde du jeu).
- validateCatalog(catalog) : contrôle IDs, prérequis, cast, graphes sans cycle, locuteurs, transitions, effets.
- eligibleScenes(catalog,state,context) : candidats déterministes.
- beginScene(catalog,state,context,sceneId?) : ouvre une scène éligible.
- currentBeat(catalog,state) : vue du nœud sans révéler les effets.
- advanceScene(catalog,state,choiceId?) : progression.
- finishScene(catalog,state) : commit atomique dans un nouvel état.
- cancelScene(state) : abandon sans récompense.

L'appelant valide le catalogue au chargement, fournit un contexte exact, conserve l'état retourné et ne fait avancer l'horloge qu'une fois la transaction achevée. Les sauvegardes actuelles ne sont pas modifiées. La migration, la validation des états importés, les effets de statistiques, la gestion des scènes interrompues à travers les versions de contenu et le raccordement UI/PWA sont à traiter avant intégration réelle. Ne pas activer un moteur partiel dans index.html.

## Recette
`node tests/narrative-engine.mjs` — tests sans navigateur, sans dépendance. Workflow dédié sur push/PR. Le contrôle navigateur global reste distinct.

## Suite
12-02 états relationnels et conditions d'accès ; 12-03 prologue et premières rencontres ; 12-04 temporalité et disponibilités ; 12-05 mémoire émotionnelle ; 12-06 multipersonnages ; 12-07 invitations et activités ; 12-08 messagerie ; 12-09 arcs personnels ; 12-10 vie de Lunéa ; 12-11 intégration et migration ; 12-12 audit narratif. Validation du responsable avant promotion main.
