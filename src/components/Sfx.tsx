import { useAudioPlayer } from 'expo-audio';
import { useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { sfx } from '../data/audio';

export function useSfx() {
  const { sounds } = useApp();
  const click = useAudioPlayer(sfx.click);
  const correct = useAudioPlayer(sfx.correct);
  const wrong = useAudioPlayer(sfx.wrong);
  const complete = useAudioPlayer(sfx.complete);

  const play = useCallback((kind: keyof typeof sfx) => {
    if (!sounds) return;
    const player = { click, correct, wrong, complete }[kind];
    // Lancer immédiatement évite qu'un .then() tente de réutiliser un player
    // après le démontage de l'écran.
    void player.seekTo(0);
    player.play();
  }, [sounds, click, correct, wrong, complete]);

  return play;
}
