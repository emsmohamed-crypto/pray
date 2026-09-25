# Petit Pas vers la Prière — V2

Application éducative Expo / React Native TypeScript, hors ligne, sans publicité ni collecte de données.

## Prérequis
- Node.js 22.13+
- npm
- Expo / EAS pour les builds Android

## Installation reproductible
Le dépôt doit contenir `package-lock.json`. Après une modification volontaire des dépendances, utiliser `npx expo install <paquet>` pour les modules Expo/React Native puis committer le lockfile.

```bash
npm ci
npx expo-doctor@latest
npx tsc --noEmit
npx expo start
```

## Build GitHub
`.github/workflows/android-build.yml` utilise `npm ci`, JDK 17, EAS local et produit :
- APK preview
- AAB production

Le secret GitHub `EXPO_TOKEN` est requis. Les identifiants/signatures EAS restent hors du dépôt.

## Audios
Placer les enregistrements humains dans `assets/audio/steps/` puis décommenter leur mapping dans `src/data/audio.ts` :
- `wudu-1.mp3`, etc.
- `salat-5.mp3`, etc.
- variante lente facultative : `salat-5-slow.mp3`

Aucune synthèse vocale n'est utilisée pour les phrases arabes. Les SFX actuels sont des WAV silencieux provisoires clairement nommés dans `assets/audio/sfx/`.

## Illustrations
Les ablutions et les étapes 1–4 de la prière utilisent les illustrations existantes avec `resizeMode="contain"`. Les étapes de prière 5–12 affichent volontairement un placeholder neutre : les images de l'archive sont mal découpées et aucune planche source HD n'est présente dans `assets/source/`.

À fournir : illustrations HD individuelles sans texte incrusté, audios humains validés, effets sonores finaux et icône finale. Les fichiers `assets/app/*.png` sont provisoires.

## Fonctionnalités V2
Landing premier lancement, menu principal, navigation native, retour Android contrôlé, leçons avec progression persistante, écran de fin, quiz quittable, badges conditionnels, réglages parents, sons activables, réduction des animations, Safe Area et accessibilité de base.

## Contenu religieux
Les textes religieux existants n'ont pas été réécrits. Ils doivent être relus par la personne qualifiée choisie par l'éditeur avant publication.

## Illustrations de prière V2.1

Les positions de prière à partir du roukoû‘ utilisent maintenant les nouvelles illustrations validées. Les visuels intégrés sont recadrés panneau par panneau sans les bandeaux de texte de la planche, placés sur un canevas 1024×720 et affichés avec `resizeMode="contain"` afin d'éviter le rognage dans l'application.

La planche maîtresse est conservée dans `assets/source/prayer-illustrations-master.png`. Les étapes 1 à 4 conservent leurs illustrations existantes ; les nouvelles positions remplacent les anciens visuels incorrects des étapes suivantes.
