import { ImageSourcePropType } from 'react-native';
import { CharacterChoice } from '../types';

type CharacterMap = Record<string, ImageSourcePropType>;

const boy: CharacterMap = {
  intention: require('../../assets/illustrations/boy/wudu-intention.png'),
  hands: require('../../assets/illustrations/boy/wudu-hands.png'),
  mouth: require('../../assets/illustrations/boy/wudu-mouth.png'),
  nose: require('../../assets/illustrations/boy/wudu-nose.png'),
  face: require('../../assets/illustrations/boy/wudu-face.png'),
  arms: require('../../assets/illustrations/boy/wudu-arms.png'),
  head: require('../../assets/illustrations/boy/wudu-head.png'),
  ears: require('../../assets/illustrations/boy/wudu-ears.png'),
  feet: require('../../assets/illustrations/boy/wudu-feet.png'),
  'standing-ready': require('../../assets/illustrations/boy/prayer-standing-ready.png'),
  takbir: require('../../assets/illustrations/boy/prayer-takbir.png'),
  qiyam: require('../../assets/illustrations/boy/prayer-qiyam.png'),
  recitation: require('../../assets/illustrations/boy/prayer-recitation.png'),
  ruku: require('../../assets/illustrations/boy/prayer-ruku.png'),
  rise: require('../../assets/illustrations/boy/prayer-rise.png'),
  sujud: require('../../assets/illustrations/boy/prayer-sujud.png'),
  'sitting-between': require('../../assets/illustrations/boy/prayer-sitting-between.png'),
  'sujud-second': require('../../assets/illustrations/boy/prayer-sujud-second.png'),
  tashahhud: require('../../assets/illustrations/boy/prayer-tashahhud.png'),
  'final-tashahhud': require('../../assets/illustrations/boy/prayer-final-tashahhud.png'),
  taslim: require('../../assets/illustrations/boy/prayer-taslim.png'),
  'after-prayer': require('../../assets/illustrations/boy/prayer-after-prayer.png'),
};

// Profil fille : illustrations issues de la planche validée par l'utilisateur.
const girl: CharacterMap = {
  intention: require('../../assets/illustrations/girl/wudu-intention.png'),
  hands: require('../../assets/illustrations/girl/wudu-hands.png'),
  mouth: require('../../assets/illustrations/girl/wudu-mouth.png'),
  nose: require('../../assets/illustrations/girl/wudu-nose.png'),
  face: require('../../assets/illustrations/girl/wudu-face.png'),
  arms: require('../../assets/illustrations/girl/wudu-arms.png'),
  head: require('../../assets/illustrations/girl/wudu-head.png'),
  ears: require('../../assets/illustrations/girl/wudu-ears.png'),
  feet: require('../../assets/illustrations/girl/wudu-feet.png'),
  'standing-ready': require('../../assets/illustrations/girl/prayer-standing-ready.png'),
  takbir: require('../../assets/illustrations/girl/prayer-takbir.png'),
  qiyam: require('../../assets/illustrations/girl/prayer-qiyam.png'),
  recitation: require('../../assets/illustrations/girl/prayer-recitation.png'),
  ruku: require('../../assets/illustrations/girl/prayer-ruku.png'),
  rise: require('../../assets/illustrations/girl/prayer-rise.png'),
  sujud: require('../../assets/illustrations/girl/prayer-sujud.png'),
  'sitting-between': require('../../assets/illustrations/girl/prayer-sitting-between.png'),
  'sujud-second': require('../../assets/illustrations/girl/prayer-sujud-second.png'),
  tashahhud: require('../../assets/illustrations/girl/prayer-tashahhud.png'),
  'final-tashahhud': require('../../assets/illustrations/girl/prayer-final-tashahhud.png'),
  taslim: require('../../assets/illustrations/girl/prayer-taslim.png'),
  'after-prayer': require('../../assets/illustrations/girl/prayer-after-prayer.png'),
};

export function getIllustration(character: CharacterChoice, key: string): ImageSourcePropType | undefined {
  const primary = character === 'girl' ? girl : boy;
  const fallback = character === 'girl' ? boy : girl;
  return primary[key] ?? fallback[key];
}
