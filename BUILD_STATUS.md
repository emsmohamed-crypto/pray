# État de vérification

Le code V2 et la configuration ont été préparés. Dans cet environnement de génération, l'accès au registre npm a expiré à plusieurs reprises, donc `package-lock.json` n'a pas pu être régénéré et les commandes dépendant de l'installation (`expo-doctor`, `tsc`, `expo start`) n'ont pas pu être exécutées jusqu'au bout ici.

Avant de considérer le build comme validé :
1. Sur une machine avec accès npm : `npx expo install react@19.2.3 react-native@0.86.3 expo-status-bar@~57.0.1 expo-audio expo-splash-screen react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage`.
2. Installer React Navigation si nécessaire, puis générer et committer `package-lock.json`.
3. Exécuter `npx expo-doctor@latest`, `npx tsc --noEmit`, puis `npx expo start`.
4. Ne lancer le workflow GitHub `npm ci` qu'après présence du lockfile.
