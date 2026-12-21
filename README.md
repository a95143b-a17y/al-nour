# AL NOUR — النور

**La lumière du savoir, la beauté de la foi.**

Application web statique indépendante. Ce dépôt n'est pas lié à NOVEXA.

## Prévisualisation
La branche de travail est `repair/al-nour-public-preview`. La prévisualisation Vercel est distincte du site de production Netlify.

## Bibliothèques documentaires
Le module `catalogues.js` charge les corpus depuis leurs API sources :
- Hadiths : HaditHub, corpus et traductions disponibles selon la langue.
- Histoire : fiches publiées Islam Museum (classe `event`), avec filtrage de certains sujets violents.
- Connaissances : fiches publiées Islam Museum (classe `concept`).
- Quiz : questions de compréhension construites à partir des fiches de connaissances, avec quatre choix et un lien de source.

L'application vise 500 fiches par bibliothèque et 500 questions. Les données sont chargées à l'ouverture puis mises en cache localement pendant sept jours après un chargement complet. Elles ne sont pas encore embarquées comme fichiers JSON statiques : une indisponibilité des API peut donc empêcher le premier chargement. Le nombre réellement disponible est affiché dans l'interface et ne garantit pas une traduction dans chaque langue.

## Sources et licences
Les index Islam Museum déclarent les métadonnées sous CC0 1.0 et les textes sous CC BY-SA 4.0. Les fiches affichent les liens de source et de licence. Les contenus religieux sont documentaires et ne constituent pas des avis religieux ni une validation savante.

## Déploiement
- Vercel : prévisualisation sur la branche de travail.
- Netlify : production toujours rattachée à `main` ; aucune publication de cette branche n'a été effectuée.
