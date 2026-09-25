export type RootStackParamList = {
  Landing: undefined; Menu: undefined; Ablutions: undefined; Prayer: undefined; FivePrayers: undefined;
  Games: undefined; Quiz: undefined; Progress: undefined; Parents: undefined;
  ModuleComplete: { module: 'ablutions' | 'prayer'; title: string };
};
export type ModuleId = 'ablutions' | 'prayer';
export type LessonStep = { id:string; title:string; text:string; helper?:string; arabic?:string; transliteration?:string; repeat?:number; illustrationKey:string; };
export type QuizQuestion = { id:string; prompt:string; options:string[]; correctIndex:number; explanation:string; };
export type ProgressState = { seen: Record<ModuleId,string[]>; completed: ModuleId[]; bestQuizScore:number; badges:string[]; };
