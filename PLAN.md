# AL NOUR — état de la prévisualisation

## Fonctions présentes
- Accueil responsive, identité AL NOUR et navigation.
- Catalogue des 114 sourates, texte arabe, traductions selon les éditions disponibles et lecteur audio.
- Sélecteur de langue d'interface et de contenu (ne garantit pas que chaque source possède une traduction dans les neuf langues).
- Rubriques Hadiths, Histoire, Connaissances et Quiz alimentées par des API externes.
- Cible de 500 entrées Hadiths, 500 fiches historiques, 500 fiches de connaissances et 500 questions.
- Filtres, recherche, affichage progressif, attribution des sources et liens de licence.
- Banque de quiz produite à partir des fiches de connaissances ; distracteurs privilégiant la même catégorie.
- Cache local de sept jours après chargement complet des trois bibliothèques.
- Favoris/préférences locales et export/restauration JSON.

## Vérifications et limites
- Les index Islam Museum recensent 5 671 événements et 5 335 concepts bruts ; un contrôle API a identifié 712 événements et 949 concepts publiés répondant aux filtres actuels en français/anglais. Le code sélectionne au plus 500 fiches dans chaque catégorie.
- Vérification API HaditHub : les cinq premières pages renvoient 500 entrées avec 500 identifiants distincts. L'application les charge et les déduplique. Les traductions et classements dépendent des métadonnées disponibles ; ils ne sont pas tous présents pour chaque hadith/langue.
- Les 500 questions sont des questions de repérage/compréhension générées à partir des titres et extraits ; elles ne sont pas encore relues individuellement par un spécialiste. Elles ne doivent pas être présentées comme des évaluations de connaissance religieuse.
- Les données sont chargées depuis des services externes puis mises en cache localement ; elles ne sont pas encore livrées en JSON embarqué. Un premier chargement exige donc une connexion et la disponibilité des API.
- L'accessibilité VoiceOver/WCAG, les flux audio, les traductions sur appareils réels et les interactions complètes restent à tester sur navigateurs et mobiles réels.
- Aucun compte ni synchronisation cloud n'est configuré.

## Déploiement
Cette branche reste une prévisualisation. La production Netlify sur `main` n'a pas été modifiée et aucune fusion n'a été effectuée.
