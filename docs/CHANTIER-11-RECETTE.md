# Chantier 11 — Registre de recette et peaufinages

Checklist du responsable conservée. Ne cocher qu'après validation réelle.

- [ ] Affichage plein écran et format portrait
- [ ] Ergonomie et navigation entre les écrans
- [ ] Centrage des illustrations
- [ ] Guide Urbain et marqueurs
- [ ] Destinations et déplacements
- [ ] Rendez-vous et temporalité
- [ ] Commerces et transactions
- [ ] Inventaire et utilisation des objets
- [ ] Personnalisation du téléphone
- [ ] Sauvegarde et conservation des acquisitions
- [ ] Redondances de textes et de fonctionnalités

## Remontée 01 — 02/12/2026

| ID | Remontée | État |
|---|---|---|
| P11-01 | Guide Urbain : carte plein espace utile au zoom 100 % | Correctif dev, recette à faire |
| P11-02 | Notifications dans le bandeau supérieur, sans masquer les commandes | Correctif dev, recette à faire |
| P11-03 | Rendez-vous et moments à deux : contexte de lieu et personnages présents | Contexte indépendant corrigé sur dev ; scènes multipersonnages à spécifier et valider |

Le zoom 100 % remplit la surface utile sans déformer le raster 3:4 ; si le ratio diffère, une portion peut être hors cadre mais reste accessible par déplacement tactile/souris. Filtres dans un bandeau compact ; fiche de lieu repliable. Notification dans le header, entre titre et métadonnées si place, ligne réservée sur cadre étroit. Aucune modification du format portrait global. Cache V18. Ne pas considérer les tests navigateur comme acquis.

## P11-03 — Scènes contextuelles à plusieurs personnages (proposition)

Source : [Bible narrative, volume II](BIBLE-NARRATIVE-02-PERSONNAGES.md), sections 5, 7 et 10. Le partenaire invité ne doit pas être remplacé par le propriétaire du lieu. Exemple demandé : joueur + Raven invitée à L'Atelier Valdés + Esteban hôte si présent. Leurs liens préexistants doivent influencer leurs réactions sans imposer une romance ni révéler les secrets au joueur prématurément. Le canon établit un baiser il y a deux ans et une amitié teintée de provocations, sans relation amoureuse actuelle. Esteban peut prendre ses distances en cas de jalousie, Raven peut devenir plus directe ; réactions non systématiques.

Proposition de moteur : contexte de scène explicite (type, partenaire, lieu, période, hôtes/participants disponibles, identifiant narratif) indépendant du dernier lieu visité ; six relations préexistantes distinctes des cinq statistiques joueur–personnage ; mémoire de ce que chaque PNJ a observé ou appris ; choix et réactions contextuels, conséquences ciblées, pas de connaissance omnisciente. Définir scènes et disponibilités avant programmation. L'hôte n'est présent que si le scénario et la période le justifient. Une visite privée, une activité à deux et un rendez-vous ne doivent pas partager implicitement le lieu précédent. Premier prototype suggéré : séance photo à l'atelier avec Raven et Esteban, avec choix de complicité, ouverture ou discrétion. Les scènes à trois restent non implémentées à ce stade ; aucune modification du canon ni des statistiques existantes.

## Promotion de la première remontée
Promotion main demandée explicitement par le responsable. Fusion sans écrasement du correctif d'identifiant PWA absolu `/Afterglow/` déjà sur main. Cache V19. CI du commit 088558d : Midnight viewport checks, 1 débordement ; audit multiplateforme, 18 défauts signalés (notamment paysage 844×390) ; PWA, assertion texte Appartement sensible à la transformation CSS en majuscules, corrigée en comparant textContent. Les tests de géométrie restent à corriger et relancer, sans suppression d'assertions. Les scènes multipersonnages restent à développer. Version de recette, non finale.
