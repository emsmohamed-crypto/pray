import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LessonStep } from '../types';
import { theme } from '../theme/theme';
import { IllustrationCard } from './IllustrationCard';
import { PrimaryButton } from './PrimaryButton';

export function LessonPlayer({ title, steps, onDone }: { title: string; steps: LessonStep[]; onDone: () => void }) {
  const [index, setIndex] = useState(0);
  const step = steps[index];
  const last = index === steps.length - 1;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.kicker}>{title}</Text>
      <Text style={styles.progress}>Étape {index + 1} / {steps.length}</Text>
      <View style={styles.track}><View style={[styles.fill, { width: `${((index + 1) / steps.length) * 100}%` }]} /></View>
      <IllustrationCard illustrationKey={step.illustrationKey} />
      <Text style={styles.title}>{step.title}</Text>
      <Text style={styles.text}>{step.text}</Text>
      {step.helper ? <Text style={styles.helper}>{step.helper}</Text> : null}
      {step.arabic ? <Text style={styles.arabic}>{step.arabic}</Text> : null}
      {step.transliteration ? <Text style={styles.translit}>{step.transliteration}</Text> : null}
      {step.repeat ? <Text style={styles.repeat}>À répéter : {step.repeat} fois</Text> : null}
      <PrimaryButton label={last ? 'Terminer le module' : 'Étape suivante'} onPress={() => last ? onDone() : setIndex(index + 1)} />
      {index > 0 ? <PrimaryButton label="Étape précédente" secondary onPress={() => setIndex(index - 1)} /> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: theme.spacing.lg, backgroundColor: theme.colors.background, flexGrow: 1 },
  kicker: { fontSize: 14, color: theme.colors.primaryDark, fontWeight: '800', marginTop: 18 },
  progress: { color: theme.colors.muted, marginTop: 6, marginBottom: 8 },
  track: { height: 8, backgroundColor: '#DEE9E6', borderRadius: 8, overflow: 'hidden', marginBottom: 22 },
  fill: { height: 8, backgroundColor: theme.colors.secondary },
  title: { fontSize: 28, lineHeight: 34, fontWeight: '800', color: theme.colors.text },
  text: { fontSize: 18, lineHeight: 27, color: theme.colors.text, marginTop: 12 },
  helper: { fontSize: 15, lineHeight: 22, color: theme.colors.muted, marginTop: 10 },
  arabic: { fontSize: 30, lineHeight: 48, textAlign: 'right', marginTop: 22, color: theme.colors.primaryDark },
  translit: { fontSize: 17, fontStyle: 'italic', marginTop: 8, color: theme.colors.text },
  repeat: { marginTop: 10, fontWeight: '700', color: theme.colors.primaryDark }
});
