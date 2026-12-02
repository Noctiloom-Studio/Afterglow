# Chantier 12-05 — Mémoire émotionnelle

Statut : socle technique et 8 scènes proposées sur dev. Aucun raccordement à l'UI historique. Sources : Bible I/II, chantiers 12-01 à 12-04.

## Modèle
emotionalMemory.events : propriétaire unique, sujet, clé, catégorie (préférence, moment, attention, confidence, blessure, réparation, observation), valeur symbolique, tonalité (positive/neutre/négative/mixte), source (vécu/observé/rapporté), scène, fin, créneau et lieu. Historique non écrasé ; latestMemory donne la dernière valeur. Aucun score n'est automatiquement changé, aucun sentiment déduit. Les effets explicites sont atomiques à la fin de la scène et annulables avant. Pas de transmission automatique. share doit être écrit explicitement, source et destinataire présents, fait connu de la source, provenance conservée ; le sujet absent ne reçoit pas de notification. La revue narrative doit vérifier que le partage est justifié, notamment pour les confidences. Les faits de connaissances du 12-01 restent distincts des souvenirs.

emotionalMemory.promises : clé, émetteur, destinataire, créneau, échéance facultative, statut pending/kept/broken/released. Overdue est une vue dérivée après échéance, pas une rupture automatique ni sanction. Une promesse ne se résout que par effet explicite des parties présentes. Une nouvelle promesse après résolution est possible ; historique conservé. Pas de relance automatique ou de pénalité relationnelle arbitraire.

## Catalogue
Effets type memory, action record/share/promise/resolve. Conditions type memory, test remembered/value/promise. Les auteurs contrôlent les émotions, la provenance et les conséquences. L'état est sérialisable. Les quatre préférences initiales alimentent les mémoires à partir des choix déjà écrits. Huit scènes supplémentaires (2 par personnage) rappellent une préférence puis, si modifiée, la nouvelle. Catalogue à assembler : [...openingScenes,...memoryScenes]. Aucun secret du canon divulgué. Les nouveaux dialogues sont des propositions à valider. Les promesses et blessures n'ont pas encore de scènes jouables dédiées ; les mécanismes sont testés. Les variantes sont ponctuelles ; contenu quotidien plus vaste à écrire.

## Recette
node tests/narrative-memory.mjs. Tests de mémoire individuelle, préférence révisée, provenance, transmission explicite, échéance, résolution, annulation et égalité des scores avec des parcours distincts. Les quatre suites précédentes restent actives. Migration et validation des sauvegardes, ordre chronologique garanti par l'appelant, UI et planification des conséquences : lots suivants. Le moteur ne doit pas exposer les mémoires privées au joueur via l'interface.

Prochain : 12-06 interactions multipersonnages, témoins, réactions liées au contexte et aux relations préexistantes.
