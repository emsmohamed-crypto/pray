import React from 'react';
import { Image, Text, StyleSheet, ScrollView } from 'react-native';
import { ScreenKey } from '../types';
import { PrimaryButton } from '../components/PrimaryButton';
import { theme } from '../theme/theme';

export function HomeScreen({ go }: { go: (screen: ScreenKey) => void }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.brand}>Petit Pas vers la Prière</Text>
      <Text style={styles.title}>Apprendre en douceur, étape par étape.</Text>
      <Text style={styles.subtitle}>Ablutions, prière, jeux et progression dans une expérience pensée pour les enfants et les familles.</Text>
      <Image source={require('../../assets/illustrations/home.png')} style={styles.hero} resizeMode="cover" />
      <PrimaryButton label="Mes ablutions" onPress={() => go('ablutions')} />
      <PrimaryButton label="J’apprends la prière" onPress={() => go('prayer')} />
      <PrimaryButton label="Les 5 prières" onPress={() => go('fivePrayers')} secondary />
      <PrimaryButton label="Jeux & Quiz" onPress={() => go('games')} secondary />
      <PrimaryButton label="Mes progrès" onPress={() => go('progress')} secondary />
      <PrimaryButton label="Espace parents" onPress={() => go('parents')} secondary />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, flexGrow: 1, backgroundColor: theme.colors.background, justifyContent: 'center' },
  brand: { fontSize: 16, fontWeight: '800', color: theme.colors.primaryDark },
  title: { fontSize: 34, lineHeight: 40, fontWeight: '900', color: theme.colors.text, marginTop: 10 },
  subtitle: { fontSize: 17, lineHeight: 25, color: theme.colors.muted, marginTop: 12 },
  hero: { width: '100%', height: 250, borderRadius: 28, marginVertical: 24, backgroundColor: '#EAF3F0' },
});
