# entre nous. — V0.1

Application web progressive (PWA) locale pour deux personnes, avec passage de relais par export/import JSON.

## Fonctionnalités
- Stockage local dans IndexedDB.
- Deux profils modifiables.
- Questions par catégories et sélection d'une question du jour.
- Réponses personnelles, masquées dans l'interface tant que l'autre profil n'a pas répondu.
- Historique des sessions et réponses.
- Export JSON complet et import avec confirmation de remplacement.
- Passage automatique du profil actif à l'autre après export lorsqu'une seule réponse est enregistrée.
- Cache PWA pour utilisation hors connexion après première visite.

## Mise en ligne gratuite avec GitHub Pages
1. Créer un dépôt GitHub public ou privé (selon les possibilités Pages du compte).
2. Ajouter tous les fichiers de ce dossier à la racine du dépôt.
3. Dans Settings → Pages, choisir Deploy from a branch, branche `main`, dossier `/ (root)`.
4. Ouvrir l'URL HTTPS fournie sur chaque iPhone dans Safari.
5. Safari → Partager → Ajouter à l'écran d'accueil.

## Passage de relais
1. La personne active répond.
2. Elle ouvre l'onglet Relais et choisit « Exporter la sauvegarde ».
3. Elle enregistre le fichier JSON dans le dossier iCloud Drive partagé.
4. L'autre personne ouvre ENTRE NOUS sur son iPhone et importe ce fichier.
5. Elle continue, puis exporte à son tour.

**Important :** toujours importer le dernier fichier avant de modifier les données. L'import remplace les données locales. Conservez plusieurs sauvegardes datées si vous souhaitez un historique de secours.

## Limites de la V0.1
- Le partage JSON est manuel : pas de synchronisation automatique entre téléphones.
- Les réponses ne sont pas chiffrées dans le fichier JSON. Le dossier iCloud partagé doit donc être réservé à vous deux.
- Le verrouillage des réponses est une règle d'interface, pas une protection cryptographique : le contenu de la sauvegarde JSON peut être lu avec un éditeur de texte.
- Les polices distantes peuvent ne pas être disponibles hors connexion ; les polices système prennent alors le relais.
