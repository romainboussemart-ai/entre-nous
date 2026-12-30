# entre nous. — V0.3

Application web progressive (PWA) locale pour deux personnes, avec passage de relais par export/import JSON.

## Nouveautés V0.3
- Roulette de questions : tirage au hasard dans toute la bibliothèque ou dans une catégorie choisie.
- Évite de tirer deux fois de suite la même question.
- 20 questions dans la catégorie **Hot** : complicité, séduction, envies et intimité, dans un esprit adulte, respectueux et sans obligation.
- 140 questions au total.
- La roulette permet de choisir la question tirée comme question du jour.
- Mise à jour automatique de la bibliothèque sans effacer les réponses ni l'historique.

## Fonctionnalités
- Stockage local dans IndexedDB.
- Deux profils modifiables.
- Questions par catégories et sélection d'une question du jour.
- Réponses personnelles, masquées dans l'interface tant que l'autre profil n'a pas répondu.
- Historique des sessions et réponses.
- Export JSON complet et import avec confirmation de remplacement.
- Passage automatique du profil actif à l'autre après export lorsqu'une seule réponse est enregistrée.
- Cache PWA pour utilisation hors connexion après première visite.

## Mise à jour sur GitHub Pages
1. Décompresser l'archive.
2. Ouvrir le dossier `entre-nous-v01` et téléverser son contenu à la racine du dépôt GitHub, en remplaçant les anciens fichiers.
3. Commit les changements sur la branche `main`.
4. Ouvrir ENTRE NOUS dans Safari et actualiser. Le cache PWA V0.3 est renouvelé automatiquement.

## Passage de relais
1. La personne active répond.
2. Elle ouvre l'onglet Relais et choisit « Exporter la sauvegarde ».
3. Elle enregistre le fichier JSON dans le dossier iCloud Drive partagé.
4. L'autre personne ouvre ENTRE NOUS sur son iPhone et importe ce fichier.
5. Elle continue, puis exporte à son tour.

**Important :** toujours importer le dernier fichier avant de modifier les données. L'import remplace les données locales. Conservez plusieurs sauvegardes datées si vous souhaitez un historique de secours.

## Vie privée et limites
- Le partage JSON est manuel : pas de synchronisation automatique entre téléphones.
- Les réponses ne sont pas chiffrées dans le fichier JSON. Le dossier iCloud partagé doit donc être réservé à vous deux.
- Le verrouillage des réponses est une règle d'interface, pas une protection cryptographique : le contenu de la sauvegarde JSON peut être lu avec un éditeur de texte.
- La catégorie Hot est conçue pour des adultes consentants ; chacun peut passer une question sans avoir à se justifier.


## V0.4 — Modes à deux
- **Duel** : une personne devine la réponse de l’autre, qui révèle ensuite sa vraie réponse.
- **Pari** : chacun prédit la réponse de l’autre et écrit sa propre réponse ; comparaison après le deuxième passage.
- **Soirée** : trois questions progressives, de l’insolite à l’intime/Hot.
- Les parties et réponses sont incluses dans l’export JSON et suivent le même relais entre téléphones.
- Les sauvegardes V0.3 restent compatibles.
