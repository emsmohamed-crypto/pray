import React, { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { Screen } from '../components/Screen';
import { AppHeader } from '../components/AppHeader';
import { theme } from '../theme/theme';

type Challenge = {
  left: number;
  right: number;
  correct: number;
  answers: number[];
};

function shuffle(values: number[]) {
  return [...values].sort(() => Math.random() - 0.5);
}

function makeChallenge(): Challenge {
  const left = Math.floor(Math.random() * 8) + 2;
  const right = Math.floor(Math.random() * 8) + 2;
  const correct = left * right;
  const wrong = new Set<number>();

  while (wrong.size < 2) {
    const delta = Math.floor(Math.random() * 9) - 4;
    const candidate = correct + (delta === 0 ? 5 : delta);
    if (candidate > 0 && candidate !== correct) wrong.add(candidate);
  }

  return { left, right, correct, answers: shuffle([correct, ...wrong]) };
}

export function ParentGateScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'ParentGate'>) {
  const [challenge, setChallenge] = useState<Challenge>(() => makeChallenge());
  const [message, setMessage] = useState('Cette petite question est destinée à un adulte.');

  const newChallenge = useCallback(() => {
    setChallenge(makeChallenge());
    setMessage('Nouvelle question : demande à un adulte.');
  }, []);

  const choose = (n: number) => {
    if (n === challenge.correct) {
      navigation.replace('Parents');
      return;
    }
    setMessage('Ce n’est pas la bonne réponse. Une nouvelle question arrive.');
    newChallenge();
  };

  return (
    <Screen>
      <AppHeader title="Accès parents" onBack={() => navigation.goBack()} />
      <View style={s.container}>
        <Text style={s.icon}>🔐</Text>
        <Text style={s.title}>Espace réservé aux parents</Text>
        <Text style={s.question}>Combien font {challenge.left} × {challenge.right} ?</Text>
        <Text accessibilityLiveRegion="polite" style={s.message}>{message}</Text>
        <View style={s.row}>
          {challenge.answers.map((n) => (
            <Pressable
              key={n}
              accessibilityRole="button"
              accessibilityLabel={`Réponse ${n}`}
              onPress={() => choose(n)}
              style={s.answer}
            >
              <Text style={s.answerText}>{n}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center', alignItems: 'center' },
  icon: { fontSize: 52 },
  title: { fontSize: 27, fontWeight: '900', color: theme.colors.text, textAlign: 'center', marginTop: 12 },
  question: { fontSize: 25, fontWeight: '900', color: theme.colors.primaryDark, marginTop: 28 },
  message: { fontSize: 16, lineHeight: 24, color: theme.colors.muted, textAlign: 'center', marginVertical: 18 },
  row: { flexDirection: 'row', gap: 12 },
  answer: { minWidth: 72, minHeight: 56, borderRadius: 18, backgroundColor: theme.colors.card, borderWidth: 1, borderColor: theme.colors.border, alignItems: 'center', justifyContent: 'center' },
  answerText: { fontSize: 20, fontWeight: '900', color: theme.colors.text },
});
