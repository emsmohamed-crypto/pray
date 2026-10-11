# Petit Pas vers la Prière — v1.2

Application Expo SDK 57 / React Native / TypeScript destinée aux enfants. Fonctionnement principal hors ligne, sans publicité, sans compte et sans collecte de données.

## Installation

Prérequis : Node.js 22.13+ et npm.

```bash
npm install expo@~57.0.25
npx expo install @react-native-async-storage/async-storage expo-asset expo-audio expo-build-properties expo-speech expo-splash-screen expo-status-bar expo-system-ui react-native-gesture-handler react-native-safe-area-context react-native-screens
npm install @react-navigation/native @react-navigation/native-stack
npx expo install --check
npx expo-doctor@latest
npx tsc --noEmit
npx expo start
```

Après la première installation validée, conserver et committer `package-lock.json`. Le CI utilise uniquement `npm ci`.

## v1.2

- choix local du personnage garçon/fille et prénom facultatif ;
- narration française via fichier humain prioritaire, sinon `expo-speech` fr-FR ;
- arabe uniquement via enregistrements humains ;
- mode automatique avec pause/reprise et vitesse ;
- parcours des cinq prières construit à partir de `prayerSteps` ;
- quatre mini-jeux + quiz, étoiles et badges ;
- série locale de jours d’apprentissage ;
- espace parents protégé et réglages persistants ;
- i18n d’interface structurée pour français, anglais et arabe ;
- permissions Android réseau/stockage/superposition bloquées ;
- quatre effets sonores WAV originaux générés par synthèse ;
- anciennes découpes de prière 117×195 retirées du mapping actif.

## Audio à fournir

Voir `AUDIO_TODO.md`.

- Narration humaine : `assets/audio/narration/fr/<step-id>.mp3`
- Arabe humain : `assets/audio/arabic/<step-id>.mp3`
- Mapping : `src/data/audio.ts`

Aucune synthèse vocale n’est utilisée pour le champ arabe.

## Illustrations

Voir `ILLUSTRATIONS_TODO.md`.

- Garçon : `assets/illustrations/boy/`
- Fille : `assets/illustrations/girl/`
- Mapping et repli automatique : `src/data/illustrations.ts`

Format cible des scènes : PNG 1024×720 sans texte incrusté.

## Contenu à relire

Voir `CONTENT_TO_REVIEW.md`. `src/data/content.ts` n’a pas été modifié pour la v1.2.

## Builds Android

- `preview` : APK interne, architectures arm64-v8a + armeabi-v7a via configuration conditionnelle `expo-build-properties`.
- `production` : AAB, cible de publication, sans limitation d’architectures.

Le workflow `.github/workflows/android-build.yml` exécute `npm ci`, Expo Doctor, TypeScript puis les builds EAS locaux.

## Publication

Voir `PLAY_STORE.md` pour le brouillon de fiche, les captures à produire et la préparation « Sécurité des données ».
