import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import * as Speech from 'expo-speech';
import { useApp } from '../context/AppContext';
import { arabicAudio, narrationAudio } from '../data/audio';
import { LessonStep } from '../types';
import { theme } from '../theme/theme';
import { translate } from '../i18n';

type Props = { step: LessonStep; autoPlayToken?: string; onNarrationDone?: () => void; onInteraction?: () => void };

export function StepAudioControls({ step, autoPlayToken, onNarrationDone, onInteraction }: Props) {
  const { sounds, autoSpeed, language } = useApp();
  const [slow, setSlow] = useState(autoSpeed === 'slow');
  const narrationSource = language === 'fr' ? narrationAudio[step.id] : undefined;
  // Ne jamais lire le texte français avec une voix arabe ou anglaise.
  const spokenText = language === 'fr' ? step.text : undefined;
  const arabicSource = arabicAudio[step.id];
  const narrationPlayer = useAudioPlayer(narrationSource ?? null);
  const arabicPlayer = useAudioPlayer(arabicSource ?? null);
  const narrationStatus = useAudioPlayerStatus(narrationPlayer);
  const doneRef = useRef<(() => void) | undefined>(undefined);
  const cancelledRef = useRef(false);

  useEffect(() => { setSlow(autoSpeed === 'slow'); }, [autoSpeed]);

  // useAudioPlayer gère lui-même la libération native des players au démontage.
  // Ne jamais appeler pause()/play() dans ce cleanup : le SharedObject peut déjà
  // avoir été libéré par Expo, notamment lors d'un changement rapide d'étape.
  useEffect(() => () => {
    cancelledRef.current = true;
    doneRef.current = undefined;
    void Speech.stop();
  }, [step.id]);

  useEffect(() => {
    if (narrationStatus.didJustFinish && !cancelledRef.current) {
      const cb = doneRef.current;
      doneRef.current = undefined;
      cb?.();
    }
  }, [narrationStatus.didJustFinish]);

  const stopAll = useCallback(() => {
    cancelledRef.current = true;
    doneRef.current = undefined;
    void Speech.stop();
    // Cette fonction n'est appelée que pendant que le composant est monté.
    narrationPlayer.pause();
    arabicPlayer.pause();
  }, [narrationPlayer, arabicPlayer]);

  const playNarration = useCallback((isSlow = slow, automatic = false) => {
    if (!sounds) {
      if (automatic) onNarrationDone?.();
      return;
    }
    if (!automatic) onInteraction?.();

    cancelledRef.current = false;
    doneRef.current = onNarrationDone;
    void Speech.stop();
    arabicPlayer.pause();

    if (narrationSource) {
      narrationPlayer.playbackRate = isSlow ? 0.8 : 1;
      // Expo recommande seekTo(0) puis play(). Ne pas différer play() dans .then(),
      // car le composant peut être démonté entre les deux appels.
      void narrationPlayer.seekTo(0);
      narrationPlayer.play();
    } else if (spokenText) {
      Speech.speak(spokenText, {
        language: language === 'ar' ? 'ar-SA' : language === 'en' ? 'en-US' : 'fr-FR',
        rate: isSlow ? 0.72 : 0.85,
        onDone: () => {
          if (!cancelledRef.current) {
            const cb = doneRef.current;
            doneRef.current = undefined;
            cb?.();
          }
        },
        onError: () => {
          if (!cancelledRef.current) {
            const cb = doneRef.current;
            doneRef.current = undefined;
            cb?.();
          }
        },
      });
    } else {
      // Traduction vocale non disponible : ne pas jouer une narration dans la mauvaise langue.
      doneRef.current = undefined;
      if (automatic) onNarrationDone?.();
    }
  }, [sounds, slow, onNarrationDone, onInteraction, narrationSource, narrationPlayer, arabicPlayer, spokenText, language]);

  useEffect(() => {
    if (autoPlayToken) playNarration(autoSpeed === 'slow', true);
  }, [autoPlayToken]);

  if (!sounds) return null;

  return <View style={s.wrap}>
    <View style={s.row}>
      {spokenText || narrationSource ? <AudioButton label={`🔊 ${translate(language,'listen')}`} onPress={() => playNarration(false)} /> : null}
      {arabicSource ? <AudioButton label={translate(language,'listenArabic')} onPress={() => {
        onInteraction?.();
        stopAll();
        cancelledRef.current = false;
        void arabicPlayer.seekTo(0);
        arabicPlayer.play();
      }} /> : null}
      {spokenText || narrationSource ? <AudioButton label={`🔁 ${translate(language,'repeat')}`} onPress={() => playNarration(slow)} /> : null}
    </View>
    <Pressable accessibilityRole="button" accessibilityState={{ selected: slow }} accessibilityLabel={translate(language,'slow')} onPress={() => { onInteraction?.(); setSlow(v => !v); }} style={[s.slow, slow && s.slowActive]}>
      <Text style={s.slowText}>🐢 {translate(language,'slow')} {slow ? '✓' : ''}</Text>
    </Pressable>
  </View>;
}

function AudioButton({ label, onPress }: { label: string; onPress: () => void }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={s.btn}><Text style={s.btnText}>{label}</Text></Pressable>;
}

const s=StyleSheet.create({wrap:{marginVertical:12},row:{flexDirection:'row',gap:10,flexWrap:'wrap'},btn:{minHeight:48,paddingHorizontal:15,borderRadius:16,backgroundColor:'#E6EFED',justifyContent:'center'},btnText:{fontSize:16,fontWeight:'800',color:theme.colors.primaryDark},slow:{minHeight:48,justifyContent:'center',marginTop:10,paddingHorizontal:14,borderRadius:14,borderWidth:1,borderColor:theme.colors.border},slowActive:{backgroundColor:'#FFF3CF',borderColor:theme.colors.accent},slowText:{fontSize:16,fontWeight:'700',color:theme.colors.text}});
