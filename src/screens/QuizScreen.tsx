import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { quizQuestions } from '../data/content';
import { theme } from '../theme/theme';
import { PrimaryButton } from '../components/PrimaryButton';

export function QuizScreen({ onFinish }: { onFinish: (score: number) => void }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const q = quizQuestions[index];
  const answered = selected !== null;

  const next = () => {
    const newScore = score + (selected === q.correctIndex ? 1 : 0);
    if (index === quizQuestions.length - 1) onFinish(newScore);
    else { setScore(newScore); setIndex(index + 1); setSelected(null); }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.kicker}>Quiz {index + 1}/{quizQuestions.length}</Text>
      <Text style={styles.title}>{q.prompt}</Text>
      {q.options.map((option, i) => (
        <Pressable key={option} onPress={() => !answered && setSelected(i)} style={[styles.option, selected === i && styles.selected]}>
          <Text style={styles.optionText}>{option}</Text>
        </Pressable>
      ))}
      {answered ? (
        <View style={styles.feedback}>
          <Text style={styles.feedbackTitle}>{selected === q.correctIndex ? 'Bravo !' : 'On continue !'}</Text>
          <Text style={styles.feedbackText}>{q.explanation}</Text>
          <PrimaryButton label={index === quizQuestions.length - 1 ? 'Voir mon résultat' : 'Question suivante'} onPress={next} />
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: theme.colors.background, flexGrow: 1 },
  kicker: { marginTop: 26, color: theme.colors.primaryDark, fontWeight: '800' },
  title: { fontSize: 30, lineHeight: 38, fontWeight: '900', color: theme.colors.text, marginTop: 10, marginBottom: 20 },
  option: { padding: 18, borderRadius: 18, borderWidth: 1, borderColor: theme.colors.border, backgroundColor: theme.colors.card, marginBottom: 12 },
  selected: { borderColor: theme.colors.primaryDark, backgroundColor: '#EAF3F0' },
  optionText: { fontSize: 17, color: theme.colors.text, fontWeight: '700' },
  feedback: { marginTop: 12, padding: 18, backgroundColor: '#FFF7DD', borderRadius: 18 },
  feedbackTitle: { fontWeight: '900', fontSize: 20, color: theme.colors.text },
  feedbackText: { marginTop: 6, lineHeight: 21, color: theme.colors.muted }
});
