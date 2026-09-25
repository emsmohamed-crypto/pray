# Petit Pas vers la Prière — Cahier des charges

## 1. Objectif
Application mobile éducative francophone destinée aux enfants et aux familles pour apprendre les ablutions, découvrir les principales étapes de la prière, mémoriser progressivement et réviser avec des jeux.

## 2. Périmètre MVP
- Accueil
- Parcours ablutions (9 étapes)
- Parcours prière (13 étapes)
- Tableau des 5 prières / nombre de rak‘ât
- Quiz de validation
- Écran progression
- Espace parents
- Fonctionnement simple hors connexion une fois l’application installée

## 3. Arborescence finale
Accueil
├── Mes ablutions
│   ├── Introduction
│   ├── Étapes 1 à 9
│   └── Fin / Révision
├── J’apprends la prière
│   ├── Introduction
│   ├── Étapes 1 à 13
│   └── Fin / Révision
├── Les 5 prières
├── Jeux & Quiz
│   ├── Quiz
│   ├── Remettre dans l’ordre (V1.1)
│   ├── Associer image et terme (V1.1)
│   └── Vrai / Faux (V1.1)
├── Mes progrès
└── Espace parents

## 4. Direction artistique
- Univers doux, contemporain et lisible.
- Palette : bleu-vert doux, vert sauge, beige, jaune lumineux.
- Illustrations entièrement originales.
- Personnages : silhouettes enfantines chaleureuses, proportions simples, expressions sereines.
- Aucun élément graphique du PDF source ne doit être repris.

## 5. Illustration pack à produire
### Ablutions
1. Intention / préparation
2. Lavage des mains
3. Rinçage de la bouche
4. Nettoyage du nez
5. Lavage du visage
6. Lavage des avant-bras
7. Passage des mains sur la tête
8. Oreilles
9. Pieds

### Prière
1. Debout face à la qibla
2. Takbîr
3. Position debout
4. Récitation
5. Roukoû‘
6. Redressement
7. Soujoûd
8. Assise entre deux prosternations
9. Deuxième soujoûd
10. Tachahhoud
11. Dernier tachahhoud
12. Taslîm
13. Après la prière

## 6. Contenu éditorial
Les textes du projet sont reformulés spécifiquement pour l’application. Les formulations religieuses en arabe/translittération doivent faire l’objet d’une validation éditoriale spécialisée avant publication.

## 7. Audio
À prévoir :
- phrases arabes séparées par écran ;
- lecture lente pour enfant ;
- option répétition ;
- bouton audio visible et accessible.

## 8. Progression
- Modules terminés
- Score au quiz
- Badges
- Progression locale
- Plus tard : profils enfant multiples

## 9. V1.1
- Jeux drag-and-drop
- Association image/nom
- Révision aléatoire
- Audio complet
- Sauvegarde AsyncStorage
- Mode français/arabe

## 10. Pré-publication
- Relecture religieuse par une personne qualifiée choisie par l’éditeur
- Relecture linguistique FR/AR
- Test sur enfants / parents
- Vérification accessibilité
- Mentions légales, confidentialité et politique de données
- Validation App Store / Play Store
