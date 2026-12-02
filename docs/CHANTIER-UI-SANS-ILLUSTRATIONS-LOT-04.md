# Afterglow — revue UX sans illustrations · lot 04
Branche dev. 22 routes, six applications, mode ARTWORK_ENABLED=false.
- Téléphone : les quatre aperçus sont présentés comme des conversations disponibles plutôt que comme de faux messages récents.
- Agenda : période active signalée, commandes temps/travail regroupées, rendez-vous triés chronologiquement avec indices d'origine conservés, indication explicite lorsque rejoindre implique d'avancer le temps. Aucun changement de coût, gain ou règle de planification.
- Contacts : fiche et message direct accessibles séparément pour les quatre protagonistes.
- Journal : projection lisible des drapeaux existants (dialogues, cadeaux, messages, rendez-vous, moments et anciens appels) ; les booléens et identifiants techniques ne sont pas exposés. Filtre Tous/par protagoniste, non persistant, conservé dans la zone fixe pendant la pagination. Pas de chronologie inventée ni de changement des données sauvegardées.
- Tests portrait étendus : contact/message, filtrage du journal, agenda et accès au rendez-vous.
Les deux tests du commit c3e1ed2 et son déploiement étaient réussis. Le nouveau lot nécessite sa propre recette. Les emplacements graphiques restent neutres ; aucun asset, aucune fonction multimédia et aucune modification de main.
