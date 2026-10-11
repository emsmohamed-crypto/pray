# ILLUSTRATIONS_TODO — profil fille intégré

Format actif des scènes de leçon : **PNG 1024 × 720**, sans texte incrusté, avec composition adaptée à `resizeMode="contain"`.

## Garçon — intégré

Les **9 scènes d’ablutions** et les **13 scènes de prière** du profil garçon restent dans `assets/illustrations/boy/`.

## Fille — intégré depuis `planche_decoupee.zip`

**22 fichiers actifs** sont maintenant dans `assets/illustrations/girl/`, tous préparés en **1024 × 720** :

- Ablutions disponibles : mains, bouche, nez, visage, bras, tête, oreilles, pieds.
- Prière disponible : debout, ouverture/takbir, lecture/qiyam, inclinaison, relèvement, prosternation, assise et salutation.

Pour correspondre aux clés déjà utilisées par l’application sans modifier le contenu religieux :

- `prayer-qiyam.png` et `prayer-recitation.png` utilisent actuellement la même scène « lecture » de la planche.
- `prayer-sujud.png` et `prayer-sujud-second.png` utilisent actuellement la même scène de prosternation.
- `prayer-sitting-between.png`, `prayer-tashahhud.png` et `prayer-final-tashahhud.png` utilisent actuellement la même scène assise.

Ces réutilisations sont visuelles uniquement : **aucun texte religieux ni aucune logique de leçon n’a été modifié**.

### Deux illustrations fille encore manquantes

Créer plus tard, dans le même personnage et le même style :

1. `wudu-intention.png` — étape préparation/intention — **1024 × 720**.
2. `prayer-after-prayer.png` — écran après la prière — **1024 × 720**.

Tant qu’elles n’existent pas, `src/data/illustrations.ts` utilise automatiquement l’image garçon correspondante grâce au fallback déjà prévu.

### Variantes distinctes souhaitables pour la version finale

Pour éviter la répétition d’une même pose, créer ensuite des variantes HD distinctes pour :

- `prayer-qiyam.png`
- `prayer-sujud-second.png`
- `prayer-tashahhud.png`
- `prayer-final-tashahhud.png`

Les vues du modèle et les expressions originales de la planche sont conservées dans `assets/illustrations/girl/reference/` pour servir de référence de cohérence visuelle.

## Vie quotidienne

Les 10 scènes de vie quotidienne restent dans `assets/illustrations/daily/` et ne sont pas injectées dans les leçons religieuses existantes sans validation de leur contenu.
