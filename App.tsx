import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { ScreenKey } from './src/types';
import { HomeScreen } from './src/screens/HomeScreen';
import { LessonPlayer } from './src/components/LessonPlayer';
import { ablutionSteps, prayerSteps } from './src/data/content';
import { FivePrayersScreen } from './src/screens/FivePrayersScreen';
import { QuizScreen } from './src/screens/QuizScreen';
import { GamesScreen, ParentsScreen, ProgressScreen } from './src/screens/SimpleScreens';

export default function App() {
  const [screen, setScreen] = useState<ScreenKey>('home');
  const [lastScore, setLastScore] = useState<number | null>(null);
  const home = () => setScreen('home');

  let body = <HomeScreen go={setScreen} />;
  if (screen === 'ablutions') body = <LessonPlayer title="Mes ablutions pas à pas" steps={ablutionSteps} onDone={home} />;
  if (screen === 'prayer') body = <LessonPlayer title="J’apprends la prière" steps={prayerSteps} onDone={home} />;
  if (screen === 'fivePrayers') body = <FivePrayersScreen onBack={home} />;
  if (screen === 'games') body = <GamesScreen onQuiz={() => setScreen('quiz')} onBack={home} />;
  if (screen === 'quiz') body = <QuizScreen onFinish={(score) => { setLastScore(score); setScreen('progress'); }} />;
  if (screen === 'progress') body = <ProgressScreen lastScore={lastScore} onBack={home} />;
  if (screen === 'parents') body = <ParentsScreen onBack={home} />;

  return <View style={{ flex: 1 }}><StatusBar style="dark" />{body}</View>;
}
