import { AudioSource } from 'expo-audio';

// Enregistrements humains facultatifs. Un fichier déclaré ici a priorité sur expo-speech.
// Décommenter uniquement quand le fichier correspondant existe réellement.
export const narrationAudio: Record<string, AudioSource | undefined> = {
  // 'wudu-1': require('../../assets/audio/narration/fr/wudu-1.mp3'),
  // 'wudu-2': require('../../assets/audio/narration/fr/wudu-2.mp3'),
  // 'salat-1': require('../../assets/audio/narration/fr/salat-1.mp3'),
  // 'salat-5': require('../../assets/audio/narration/fr/salat-5.mp3'),
};

// Arabe : enregistrements humains uniquement. Ne jamais utiliser de synthèse vocale pour ces phrases.
export const arabicAudio: Record<string, AudioSource | undefined> = {
  // 'salat-2': require('../../assets/audio/arabic/salat-2.mp3'),
  // 'salat-5': require('../../assets/audio/arabic/salat-5.mp3'),
};

export const sfx = {
  click: require('../../assets/audio/sfx/click.wav'),
  correct: require('../../assets/audio/sfx/correct.wav'),
  wrong: require('../../assets/audio/sfx/wrong.wav'),
  complete: require('../../assets/audio/sfx/complete.wav'),
};

// Compatibilité avec l'ancien composant AudioButton : aucun enregistrement par étape n'est fourni.
export const stepAudio: Record<string, AudioSource | undefined> = {};
export const slowStepAudio: Record<string, AudioSource | undefined> = {};
