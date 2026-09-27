import { prayerSteps } from './content';
import { LessonStep } from '../types';

export type PrayerJourneyItem = { key: string; step: LessonStep; raka: number };

// À VALIDER — logique pédagogique de construction d'une prière rak'a par rak'a.
// Elle ne crée aucun nouveau texte religieux : elle référence uniquement prayerSteps.
export function buildPrayerJourney(rakats: number): PrayerJourneyItem[] {
  const byId = Object.fromEntries(prayerSteps.map(step => [step.id, step])) as Record<string, LessonStep>;
  const result: PrayerJourneyItem[] = [
    { key: 'prepare', step: byId['salat-1'], raka: 1 },
    { key: 'opening-takbir', step: byId['salat-2'], raka: 1 },
  ];
  for (let raka = 1; raka <= rakats; raka += 1) {
    ['salat-3','salat-4','salat-5','salat-6','salat-7','salat-8','salat-9'].forEach(id => result.push({ key: `r${raka}-${id}`, step: byId[id], raka }));
    if (raka === 2 && rakats > 2) result.push({ key: `r${raka}-intermediate-tashahhud`, step: byId['salat-10'], raka });
  }
  result.push({ key: 'final-tashahhud', step: byId['salat-11'], raka: rakats });
  result.push({ key: 'taslim', step: byId['salat-12'], raka: rakats });
  return result;
}
