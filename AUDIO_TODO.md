# AUDIO_TODO — v1.2

L'application utilise provisoirement `expo-speech` en **fr-FR** pour la narration française lorsqu'aucun MP3 humain n'est déclaré. Les phrases arabes ne sont **jamais** synthétisées.

## Narration française à enregistrer

Placer les fichiers dans `assets/audio/narration/fr/<id>.mp3`, puis décommenter leur mapping dans `src/data/audio.ts`.

| ID | Fichier | Texte exact à enregistrer |
|---|---|---|
| wudu-1 | `wudu-1.mp3` | Je me prépare avec l’intention de faire mes ablutions, puis je dis : BismiLlah. |
| wudu-2 | `wudu-2.mp3` | Je lave mes deux mains jusqu’aux poignets. |
| wudu-3 | `wudu-3.mp3` | Je prends un peu d’eau dans ma bouche puis je la rejette. |
| wudu-4 | `wudu-4.mp3` | J’inspire doucement un peu d’eau par le nez puis je la rejette. |
| wudu-5 | `wudu-5.mp3` | Je lave soigneusement tout mon visage. |
| wudu-6 | `wudu-6.mp3` | Je lave mes avant-bras jusqu’aux coudes, en commençant par le côté droit. |
| wudu-7 | `wudu-7.mp3` | Avec les mains mouillées, je passe doucement sur ma tête. |
| wudu-8 | `wudu-8.mp3` | Je passe mes doigts mouillés sur l’intérieur et l’extérieur de mes oreilles. |
| wudu-9 | `wudu-9.mp3` | Je lave mes pieds jusqu’aux chevilles, en commençant par le pied droit. |
| salat-1 | `salat-1.mp3` | Je me tiens debout face à la qibla et je me prépare intérieurement à accomplir ma prière. |
| salat-2 | `salat-2.mp3` | Je lève les mains et je dis : Allahu Akbar. |
| salat-3 | `salat-3.mp3` | Je me tiens calmement et je porte mon attention sur ma prière. |
| salat-4 | `salat-4.mp3` | Je récite Al-Fatiha puis ce que j’ai appris du Coran selon l’étape de la prière. |
| salat-5 | `salat-5.mp3` | Je dis Allahu Akbar, je m’incline et je pose mes mains sur mes genoux en gardant le dos droit. |
| salat-6 | `salat-6.mp3` | Je me relève de l’inclinaison jusqu’à être de nouveau debout. |
| salat-7 | `salat-7.mp3` | Je dis Allahu Akbar puis je me prosterne avec calme et respect. |
| salat-8 | `salat-8.mp3` | Je me relève de la prosternation, je m’assois calmement puis je demande pardon à Allah. |
| salat-9 | `salat-9.mp3` | Je fais une seconde prosternation comme la première. |
| salat-10 | `salat-10.mp3` | Quand vient le moment du tachahhoud, je m’assois et je récite les paroles apprises. |
| salat-11 | `salat-11.mp3` | À la fin de la prière, je récite le tachahhoud puis la prière sur le Prophète ﷺ. |
| salat-12 | `salat-12.mp3` | Je tourne la tête à droite puis à gauche en prononçant le salâm. |
| salat-13 | `salat-13.mp3` | Je peux rester quelques instants pour faire du dhikr et des invocations. |

## Arabe — enregistrement humain obligatoire

Placer dans `assets/audio/arabic/<id>.mp3` et décommenter le mapping correspondant.

| ID | Fichier | Texte exact |
|---|---|---|
| salat-2 | `salat-2.mp3` | الله أكبر |
| salat-5 | `salat-5.mp3` | سبحان ربي العظيم |
| salat-6 | `salat-6.mp3` | سمع الله لمن حمده — ربنا ولك الحمد |
| salat-7 | `salat-7.mp3` | سبحان ربي الأعلى |
| salat-8 | `salat-8.mp3` | رب اغفر لي |
| salat-12 | `salat-12.mp3` | السلام عليكم ورحمة الله |

## Effets sonores

`assets/audio/sfx/click.wav`, `correct.wav`, `wrong.wav` et `complete.wav` ont été régénérés en version douce (bip, carillon de réussite, erreur neutre, mini-fanfare). Ils sont 100 % originaux, générés localement par `scripts/generate-sfx.py`, sans échantillon tiers.
