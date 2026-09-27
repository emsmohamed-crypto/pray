import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AccessibilityInfo } from 'react-native';
import { AppLanguage, AutoSpeed, CharacterChoice, GameId, ModuleId, PrayerId, ProgressState } from '../types';

const KEY = 'ppp-state-v12';
const LEGACY_KEY = 'ppp-state-v2';
const LANDING = 'ppp-landing-seen';
const PROFILE = 'ppp-character-profile';

type Profile = { character: CharacterChoice; name: string };
type Persisted = {
  progress?: Partial<ProgressState> & { seen?: Partial<Record<ModuleId, string[]>> };
  sounds?: boolean;
  reduceMotion?: boolean;
  autoNarration?: boolean;
  autoSpeed?: AutoSpeed;
  language?: AppLanguage;
};

type State = {
  ready: boolean;
  landingSeen: boolean;
  profileReady: boolean;
  character: CharacterChoice;
  childName: string;
  sounds: boolean;
  reduceMotion: boolean;
  autoNarration: boolean;
  autoSpeed: AutoSpeed;
  language: AppLanguage;
  progress: ProgressState;
  setLandingSeen: () => Promise<void>;
  setProfile: (character: CharacterChoice, name: string) => Promise<void>;
  markStep: (module: ModuleId, id: string) => void;
  completeModule: (module: ModuleId) => void;
  saveQuiz: (score: number, total: number) => void;
  saveGameStars: (game: GameId, stars: number) => void;
  completePrayerJourney: (prayer: PrayerId) => void;
  setSounds: (value: boolean) => void;
  setReduceMotion: (value: boolean) => void;
  setAutoNarration: (value: boolean) => void;
  setAutoSpeed: (value: AutoSpeed) => void;
  setLanguage: (value: AppLanguage) => void;
  reset: () => Promise<void>;
};

const initialProgress: ProgressState = {
  seen: { ablutions: [], prayer: [] }, completed: [], bestQuizScore: 0, badges: [], gameStars: {}, prayerJourneys: [], learningDays: [],
};
const C = createContext<State | undefined>(undefined);

function normalizeProgress(raw?: Persisted['progress']): ProgressState {
  return {
    seen: { ablutions: raw?.seen?.ablutions ?? [], prayer: raw?.seen?.prayer ?? [] },
    completed: raw?.completed ?? [], bestQuizScore: raw?.bestQuizScore ?? 0, badges: raw?.badges ?? [],
    gameStars: raw?.gameStars ?? {}, prayerJourneys: raw?.prayerJourneys ?? [], learningDays: raw?.learningDays ?? [],
  };
}
const todayKey = () => new Date().toISOString().slice(0, 10);
const addLearningDay = (p: ProgressState): ProgressState => ({ ...p, learningDays: Array.from(new Set([...p.learningDays, todayKey()])).sort() });

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [landingSeen, setLanding] = useState(false);
  const [profileReady, setProfileReady] = useState(false);
  const [character, setCharacter] = useState<CharacterChoice>('boy');
  const [childName, setChildName] = useState('');
  const [sounds, setSoundsState] = useState(true);
  const [reduceMotionSetting, setReduceMotionState] = useState(false);
  const [systemReduceMotion, setSystemReduceMotion] = useState(false);
  const reduceMotion = reduceMotionSetting || systemReduceMotion;
  const [autoNarration, setAutoNarrationState] = useState(false);
  const [autoSpeed, setAutoSpeedState] = useState<AutoSpeed>('normal');
  const [language, setLanguageState] = useState<AppLanguage>('fr');
  const [progress, setProgress] = useState<ProgressState>(initialProgress);

  useEffect(() => { void AccessibilityInfo.isReduceMotionEnabled().then(setSystemReduceMotion); const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setSystemReduceMotion); return () => sub.remove(); }, []);
  useEffect(() => { void (async () => {
    try {
      const [raw, legacy, landing, profileRaw] = await Promise.all([
        AsyncStorage.getItem(KEY), AsyncStorage.getItem(LEGACY_KEY), AsyncStorage.getItem(LANDING), AsyncStorage.getItem(PROFILE),
      ]);
      const parsed = JSON.parse(raw ?? legacy ?? '{}') as Persisted;
      setProgress(normalizeProgress(parsed.progress));
      if (typeof parsed.sounds === 'boolean') setSoundsState(parsed.sounds);
      if (typeof parsed.reduceMotion === 'boolean') setReduceMotionState(parsed.reduceMotion);
      if (typeof parsed.autoNarration === 'boolean') setAutoNarrationState(parsed.autoNarration);
      if (parsed.autoSpeed === 'slow' || parsed.autoSpeed === 'normal') setAutoSpeedState(parsed.autoSpeed);
      if (parsed.language === 'fr' || parsed.language === 'en' || parsed.language === 'ar') setLanguageState(parsed.language);
      setLanding(landing === '1');
      if (profileRaw) {
        const p = JSON.parse(profileRaw) as Profile;
        if (p.character === 'boy' || p.character === 'girl') { setCharacter(p.character); setChildName(p.name ?? ''); setProfileReady(true); }
      }
    } finally { setReady(true); }
  })(); }, []);

  const persist = (p: ProgressState, patch: Partial<Persisted> = {}) => {
    setProgress(p);
    const value: Persisted = { progress: p, sounds, reduceMotion: reduceMotionSetting, autoNarration, autoSpeed, language, ...patch };
    void AsyncStorage.setItem(KEY, JSON.stringify(value));
  };
  const withBadge = (p: ProgressState, badge: string) => ({ ...p, badges: Array.from(new Set([...p.badges, badge])) });

  const markStep = (module: ModuleId, id: string) => {
    if (progress.seen[module].includes(id)) return;
    persist(addLearningDay({ ...progress, seen: { ...progress.seen, [module]: [...progress.seen[module], id] } }));
  };
  const completeModule = (module: ModuleId) => {
    const badge = module === 'ablutions' ? 'Toutes les étapes des ablutions' : 'Parcours prière terminé';
    let p = addLearningDay({ ...progress, completed: Array.from(new Set([...progress.completed, module])) });
    p = withBadge(p, badge); persist(p);
  };
  const saveQuiz = (score: number, total: number) => {
    let p = addLearningDay({ ...progress, bestQuizScore: Math.max(progress.bestQuizScore, score) });
    if (score === total) p = withBadge(p, 'Quiz sans faute');
    persist(p);
  };
  const saveGameStars = (game: GameId, stars: number) => {
    const best = Math.max(progress.gameStars[game] ?? 0, stars);
    let p = addLearningDay({ ...progress, gameStars: { ...progress.gameStars, [game]: best } });
    if (game === 'order' && best === 3) p = withBadge(p, '3 étoiles au jeu de l’ordre');
    persist(p);
  };
  const completePrayerJourney = (prayer: PrayerId) => {
    let p = addLearningDay({ ...progress, prayerJourneys: Array.from(new Set([...progress.prayerJourneys, prayer])) });
    if (prayer === 'maghrib') p = withBadge(p, 'Parcours Maghrib terminé');
    persist(p);
  };

  const saveSetting = (patch: Partial<Persisted>) => persist(progress, patch);
  const setSounds = (v: boolean) => { setSoundsState(v); saveSetting({ sounds: v }); };
  const setReduceMotion = (v: boolean) => { setReduceMotionState(v); saveSetting({ reduceMotion: v }); };
  const setAutoNarration = (v: boolean) => { setAutoNarrationState(v); saveSetting({ autoNarration: v }); };
  const setAutoSpeed = (v: AutoSpeed) => { setAutoSpeedState(v); saveSetting({ autoSpeed: v }); };
  const setLanguage = (v: AppLanguage) => { setLanguageState(v); saveSetting({ language: v }); };
  const setProfile = async (c: CharacterChoice, name: string) => { setCharacter(c); setChildName(name.trim()); setProfileReady(true); await AsyncStorage.setItem(PROFILE, JSON.stringify({ character: c, name: name.trim() })); };
  const reset = async () => { setProgress(initialProgress); await AsyncStorage.setItem(KEY, JSON.stringify({ progress: initialProgress, sounds, reduceMotion: reduceMotionSetting, autoNarration, autoSpeed, language })); };
  const setLandingSeen = async () => { setLanding(true); await AsyncStorage.setItem(LANDING, '1'); };

  const value = useMemo<State>(() => ({ ready, landingSeen, profileReady, character, childName, sounds, reduceMotion, autoNarration, autoSpeed, language, progress, setLandingSeen, setProfile, markStep, completeModule, saveQuiz, saveGameStars, completePrayerJourney, setSounds, setReduceMotion, setAutoNarration, setAutoSpeed, setLanguage, reset }), [ready, landingSeen, profileReady, character, childName, sounds, reduceMotion, autoNarration, autoSpeed, language, progress]);
  return <C.Provider value={value}>{children}</C.Provider>;
}

export const useApp = () => { const value = useContext(C); if (!value) throw new Error('AppProvider manquant'); return value; };
