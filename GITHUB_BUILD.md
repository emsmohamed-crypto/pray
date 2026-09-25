# Compiler APK + AAB signés avec GitHub Actions

Cette version contient deux profils EAS :
- `preview` -> APK signé, installable directement sur Android.
- `production` -> AAB signé, destiné à Google Play.

## 1. Créer le dépôt GitHub
Créez un dépôt privé puis envoyez tout le contenu de ce dossier à la racine du dépôt.

## 2. Relier le projet à Expo/EAS
Sur votre PC, dans le dossier du projet :

```bash
npm install
npx eas-cli@latest login
npx eas-cli@latest init
```

Acceptez la création/liaison du projet EAS. Le fichier `app.json` contient déjà l'identifiant Android `com.petipaspriere.app`.

## 3. Créer la signature Android une seule fois
Toujours sur votre PC :

```bash
npx eas-cli@latest build --platform android --profile production
```

Lors de la première exécution, choisissez de laisser EAS générer un nouveau keystore Android. EAS conserve alors les credentials de signature associés au projet. Gardez aussi une sauvegarde sécurisée du keystore via la gestion des credentials EAS.

## 4. Créer le secret GitHub
Créez un token d'accès Expo depuis votre compte Expo, puis dans GitHub :
`Settings > Secrets and variables > Actions > New repository secret`

Nom : `EXPO_TOKEN`
Valeur : votre token Expo.

Ne placez jamais un keystore, mot de passe ou token directement dans GitHub ou dans le code source.

## 5. Lancer la compilation GitHub
Dans le dépôt GitHub :
`Actions > Android signed APK and AAB > Run workflow`

Le workflow installe les dépendances, vérifie Expo, puis compile localement sur le runner GitHub avec les credentials EAS déjà associés au projet.

À la fin, ouvrez l'exécution GitHub Actions et téléchargez l'artifact `petit-pas-priere-android`. Il contient :
- `petit-pas-priere.apk`
- `petit-pas-priere.aab`

## Signature et mises à jour
Le même keystore doit être conservé pour les futures mises à jour. Pour Google Play, activez de préférence Play App Signing. Le profil `production` utilise `autoIncrement` pour faire progresser le numéro de build côté EAS.
