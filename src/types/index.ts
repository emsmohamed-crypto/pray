export type ScreenKey =
  | 'home'
  | 'ablutions'
  | 'prayer'
  | 'fivePrayers'
  | 'games'
  | 'quiz'
  | 'progress'
  | 'parents';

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

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};
