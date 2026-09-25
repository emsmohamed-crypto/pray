import { LessonStep, QuizQuestion } from '../types';

export const ablutionSteps: LessonStep[] = [
  {
    id: 'wudu-1',
    title: 'Je me prépare',
    text: 'Je me prépare avec l’intention de faire mes ablutions, puis je dis : BismiLlah.',
    helper: 'L’intention se trouve dans le cœur : il n’est pas nécessaire de la prononcer.',
    illustrationKey: 'intention'
  },
  {
    id: 'wudu-2',
    title: 'Je lave mes mains',
    text: 'Je lave mes deux mains jusqu’aux poignets.',
    helper: 'Je veille à faire passer l’eau entre les doigts.',
    repeat: 3,
    illustrationKey: 'hands'
  },
  {
    id: 'wudu-3',
    title: 'Je rince ma bouche',
    text: 'Je prends un peu d’eau dans ma bouche puis je la rejette.',
    repeat: 3,
    illustrationKey: 'mouth'
  },
  {
    id: 'wudu-4',
    title: 'Je nettoie mon nez',
    text: 'J’inspire doucement un peu d’eau par le nez puis je la rejette.',
    repeat: 3,
    illustrationKey: 'nose'
  },
  {
    id: 'wudu-5',
    title: 'Je lave mon visage',
    text: 'Je lave soigneusement tout mon visage.',
    repeat: 3,
    illustrationKey: 'face'
  },
  {
    id: 'wudu-6',
    title: 'Je lave mes avant-bras',
    text: 'Je lave mes avant-bras jusqu’aux coudes, en commençant par le côté droit.',
    repeat: 3,
    illustrationKey: 'arms'
  },
  {
    id: 'wudu-7',
    title: 'Je passe les mains sur ma tête',
    text: 'Avec les mains mouillées, je passe doucement sur ma tête.',
    illustrationKey: 'head'
  },
  {
    id: 'wudu-8',
    title: 'Je nettoie mes oreilles',
    text: 'Je passe mes doigts mouillés sur l’intérieur et l’extérieur de mes oreilles.',
    illustrationKey: 'ears'
  },
  {
    id: 'wudu-9',
    title: 'Je lave mes pieds',
    text: 'Je lave mes pieds jusqu’aux chevilles, en commençant par le pied droit.',
    repeat: 3,
    illustrationKey: 'feet'
  }
];

export const prayerSteps: LessonStep[] = [
  {
    id: 'salat-1',
    title: 'Je me place pour prier',
    text: 'Je me tiens debout face à la qibla et je me prépare intérieurement à accomplir ma prière.',
    illustrationKey: 'standing-ready'
  },
  {
    id: 'salat-2',
    title: 'Je commence la prière',
    text: 'Je lève les mains et je dis : Allahu Akbar.',
    arabic: 'الله أكبر',
    transliteration: 'Allâhou Akbar',
    illustrationKey: 'takbir'
  },
  {
    id: 'salat-3',
    title: 'Je reste debout',
    text: 'Je me tiens calmement et je porte mon attention sur ma prière.',
    helper: 'Je peux placer ma main droite sur ma main gauche.',
    illustrationKey: 'qiyam'
  },
  {
    id: 'salat-4',
    title: 'Je récite',
    text: 'Je récite Al-Fatiha puis ce que j’ai appris du Coran selon l’étape de la prière.',
    illustrationKey: 'recitation'
  },
  {
    id: 'salat-5',
    title: 'Je m’incline',
    text: 'Je dis Allahu Akbar, je m’incline et je pose mes mains sur mes genoux en gardant le dos droit.',
    arabic: 'سبحان ربي العظيم',
    transliteration: 'Soubhâna Rabbiyal ‘Adhîm',
    repeat: 3,
    illustrationKey: 'ruku'
  },
  {
    id: 'salat-6',
    title: 'Je me redresse',
    text: 'Je me relève de l’inclinaison jusqu’à être de nouveau debout.',
    arabic: 'سمع الله لمن حمده — ربنا ولك الحمد',
    transliteration: 'Sami‘aLlâhou liman hamidah — Rabbanâ wa lakal hamd',
    illustrationKey: 'rise'
  },
  {
    id: 'salat-7',
    title: 'Je me prosterne',
    text: 'Je dis Allahu Akbar puis je me prosterne avec calme et respect.',
    arabic: 'سبحان ربي الأعلى',
    transliteration: 'Soubhâna Rabbiyal A‘lâ',
    repeat: 3,
    illustrationKey: 'sujud'
  },
  {
    id: 'salat-8',
    title: 'Je m’assois entre les deux prosternations',
    text: 'Je me relève de la prosternation, je m’assois calmement puis je demande pardon à Allah.',
    arabic: 'رب اغفر لي',
    transliteration: 'Rabbi-ghfir lî',
    illustrationKey: 'sitting-between'
  },
  {
    id: 'salat-9',
    title: 'Je me prosterne une deuxième fois',
    text: 'Je fais une seconde prosternation comme la première.',
    illustrationKey: 'sujud-second'
  },
  {
    id: 'salat-10',
    title: 'Le tachahhoud',
    text: 'Quand vient le moment du tachahhoud, je m’assois et je récite les paroles apprises.',
    helper: 'Le texte complet peut être écouté depuis le bouton audio de l’écran.',
    illustrationKey: 'tashahhud'
  },
  {
    id: 'salat-11',
    title: 'Le dernier tachahhoud',
    text: 'À la fin de la prière, je récite le tachahhoud puis la prière sur le Prophète ﷺ.',
    illustrationKey: 'final-tashahhud'
  },
  {
    id: 'salat-12',
    title: 'Je termine la prière',
    text: 'Je tourne la tête à droite puis à gauche en prononçant le salâm.',
    arabic: 'السلام عليكم ورحمة الله',
    transliteration: 'Assalâmou ‘alaykoum wa rahmatouLlâh',
    illustrationKey: 'taslim'
  },
  {
    id: 'salat-13',
    title: 'Après la prière',
    text: 'Je peux rester quelques instants pour faire du dhikr et des invocations.',
    illustrationKey: 'after-prayer'
  }
];

export const fivePrayers = [
  { name: 'Fajr / Sobh', rakats: 2, icon: '🌙' },
  { name: 'Dhohr', rakats: 4, icon: '☀️' },
  { name: '‘Asr', rakats: 4, icon: '🌤️' },
  { name: 'Maghrib', rakats: 3, icon: '🌅' },
  { name: '‘Isha', rakats: 4, icon: '🌙' }
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: 'Quelle étape fait partie des ablutions ?',
    options: ['Laver les mains', 'Mettre ses chaussures', 'Ranger son tapis'],
    correctIndex: 0,
    explanation: 'Le lavage des mains fait partie des premières étapes des ablutions.'
  },
  {
    id: 'q2',
    prompt: 'Comment s’appelle la position inclinée de la prière ?',
    options: ['Soujoûd', 'Roukoû‘', 'Taslîm'],
    correctIndex: 1,
    explanation: 'Le roukoû‘ est l’inclinaison avec les mains posées sur les genoux.'
  },
  {
    id: 'q3',
    prompt: 'Que fait-on à la fin de la prière ?',
    options: ['Le taslîm', 'Les ablutions', 'Le roukoû‘'],
    correctIndex: 0,
    explanation: 'Le taslîm termine la prière en tournant la tête à droite puis à gauche.'
  },
  {
    id: 'q4',
    prompt: 'Combien de rak‘ât comporte Maghrib ?',
    options: ['2', '3', '4'],
    correctIndex: 1,
    explanation: 'La prière de Maghrib comporte trois rak‘ât.'
  },
  {
    id: 'q5',
    prompt: 'Après le lavage des avant-bras, quelle étape vient ensuite dans ce parcours ?',
    options: ['Passer les mains sur la tête', 'Commencer la prière', 'Faire le taslîm'],
    correctIndex: 0,
    explanation: 'Le parcours continue avec le passage des mains mouillées sur la tête.'
  }
];
