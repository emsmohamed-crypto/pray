import { AudioSource } from 'expo-audio';

// Ajoute les enregistrements humains dans assets/audio/steps puis décommente les lignes voulues.
// Aucun texte arabe n'est synthétisé par l'application.
export const stepAudio: Record<string, AudioSource | undefined> = {
  // 'wudu-1': require('../../assets/audio/steps/wudu-1.mp3'),
  // 'salat-5': require('../../assets/audio/steps/salat-5.mp3'),
};
export const slowStepAudio: Record<string, AudioSource | undefined> = {
  // 'salat-5': require('../../assets/audio/steps/salat-5-slow.mp3'),
};
export const sfx = {
  click: require('../../assets/audio/sfx/silent-click.wav'),
  correct: require('../../assets/audio/sfx/silent-correct.wav'),
  wrong: require('../../assets/audio/sfx/silent-wrong.wav'),
  complete: require('../../assets/audio/sfx/silent-complete.wav'),
};
