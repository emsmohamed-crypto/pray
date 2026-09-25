import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { theme } from '../theme/theme';

export function GamesScreen({ onQuiz, onBack }: { onQuiz: () => void; onBack: () => void }) {
  return <View style={styles.container}><Text style={styles.title}>Jeux & Quiz</Text><Text style={styles.text}>Version MVP : quiz interactif. Les jeux de classement, d’association et de remise en ordre sont prévus dans la V1.1.</Text><PrimaryButton label="Commencer le quiz" onPress={onQuiz} /><PrimaryButton label="Retour" secondary onPress={onBack} /></View>;
}

export function ProgressScreen({ lastScore, onBack }: { lastScore: number | null; onBack: () => void }) {
  return <View style={styles.container}><Text style={styles.title}>Mes progrès</Text><Text style={styles.text}>{lastScore === null ? 'Tu n’as pas encore terminé de quiz.' : `Dernier résultat : ${lastScore}/5`}</Text><Text style={styles.badge}>⭐ Premier parcours</Text><Text style={styles.badge}>💧 Apprenti des ablutions</Text><Text style={styles.badge}>🌙 Découverte de la prière</Text><PrimaryButton label="Retour" onPress={onBack} /></View>;
}

export function ParentsScreen({ onBack }: { onBack: () => void }) {
  return <View style={styles.container}><Text style={styles.title}>Espace parents</Text><Text style={styles.text}>L’application est conçue pour accompagner l’apprentissage, pas pour remplacer la présence d’un parent, d’un enseignant ou d’une personne de confiance. Avancez avec l’enfant à son rythme, écoutez ensemble les audios et encouragez la répétition.</Text><Text style={styles.text}>Avant publication, les textes religieux, translittérations et audios devront être relus par une personne qualifiée choisie par l’éditeur.</Text><PrimaryButton label="Retour" onPress={onBack} /></View>;
}

const styles = StyleSheet.create({
  container: { padding: 24, flex: 1, justifyContent: 'center', backgroundColor: theme.colors.background },
  title: { fontSize: 32, fontWeight: '900', color: theme.colors.text, marginBottom: 14 },
  text: { fontSize: 17, lineHeight: 25, color: theme.colors.muted, marginBottom: 18 },
  badge: { padding: 14, borderRadius: 16, backgroundColor: theme.colors.card, marginBottom: 10, fontWeight: '700', color: theme.colors.text }
});
