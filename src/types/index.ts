export type CharacterChoice = 'boy' | 'girl';
export type AppLanguage = 'fr' | 'ar' | 'en';
export type AutoSpeed = 'slow' | 'normal';
export type ModuleId = 'ablutions' | 'prayer';
export type GameId = 'order' | 'position' | 'trueFalse' | 'match' | 'quiz';
export type PrayerId = 'fajr' | 'dhohr' | 'asr' | 'maghrib' | 'isha';

export type RootStackParamList = {
  Landing: undefined;
  CharacterSetup: { fromParents?: boolean } | undefined;
  Menu: undefined;
  Ablutions: undefined;
  Prayer: undefined;
  FivePrayers: undefined;
  PrayerJourney: { prayerId: PrayerId; name: string; rakats: number };
  Games: undefined;
  OrderGame: undefined;
  PositionGame: undefined;
  TrueFalseGame: undefined;
  MatchGame: undefined;
  Quiz: undefined;
  Progress: undefined;
  ParentGate: undefined;
  Parents: undefined;
  ModuleComplete: { module: ModuleId; title: string };
};

export type LessonStep = {
  id: string;
  title: string;
  text: string;
  helper?: string;
  arabic?: string;
  transliteration?: string;
  repeat?: number;
  illustrationKey: string;
};

export type QuizQuestion = { id:string; prompt:string; options:string[]; correctIndex:number; explanation:string; };

export type ProgressState = {
  seen: Record<ModuleId, string[]>;
  completed: ModuleId[];
  bestQuizScore: number;
  badges: string[];
  gameStars: Partial<Record<GameId, number>>;
  prayerJourneys: PrayerId[];
  learningDays: string[];
};

// Compatibilité avec l'ancien écran HomeScreen (navigation actuelle : RootStackParamList).
export type ScreenKey = 'ablutions' | 'prayer' | 'fivePrayers' | 'games' | 'progress' | 'parents';
