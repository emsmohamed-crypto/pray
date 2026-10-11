# CONTENT_TO_REVIEW — validation religieuse requise

`src/data/content.ts` n'a pas été modifié pour la v1.2.

## Logique des parcours « Les 5 prières » — À VALIDER

Le fichier `src/data/prayerJourney.ts` construit automatiquement un parcours à partir des **étapes existantes** de `prayerSteps`, sans dupliquer ni réécrire leurs textes. La logique implémentée suit la demande produit : préparation et takbîr d'ouverture, puis pour chaque rak'a les étapes debout/récitation, inclinaison, redressement, deux prosternations avec assise ; tachahhoud intermédiaire après la deuxième rak'a lorsque la prière en comporte 3 ou 4 ; dernier tachahhoud et taslîm à la fin.

Cette séquence est marquée `// À VALIDER` dans le code. Un relecteur qualifié doit vérifier l'ordre et l'adéquation pédagogique avant publication. Aucune précision supplémentaire sur récitation à voix haute/basse, sourates ou autres règles n'a été ajoutée.

## Jeu « Vrai ou Faux » — À VALIDER

Les affirmations sont générées uniquement en comparant l'ordre des **titres déjà présents** dans `content.ts` (ex. une étape vient avant la suivante). La génération est marquée `// À VALIDER` pour contrôle éditorial.

## Audio

La synthèse `expo-speech` est limitée à la narration française du champ `text`. Le champ `arabic` n'est jamais envoyé à la synthèse vocale. Les futurs enregistrements arabes humains et les narrations humaines devront être relus/écoutés avant publication.
