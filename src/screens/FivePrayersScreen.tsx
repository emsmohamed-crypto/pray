import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { fivePrayers } from '../data/content';
import { theme } from '../theme/theme';
import { PrimaryButton } from '../components/PrimaryButton';

export function FivePrayersScreen({ onBack }: { onBack: () => void }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Les 5 prières</Text>
      <Text style={styles.subtitle}>Découvre le nombre de rak‘ât de chaque prière obligatoire.</Text>
      {fivePrayers.map(p => (
        <View style={styles.card} key={p.name}>
          <Text style={styles.icon}>{p.icon}</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{p.name}</Text>
            <Text style={styles.rakat}>{p.rakats} rak‘ât</Text>
          </View>
        </View>
      ))}
      <PrimaryButton label="Retour à l’accueil" onPress={onBack} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: theme.colors.background, flexGrow: 1 },
  title: { marginTop: 26, fontSize: 32, fontWeight: '900', color: theme.colors.text },
  subtitle: { marginTop: 8, marginBottom: 20, color: theme.colors.muted, fontSize: 17, lineHeight: 24 },
  card: { backgroundColor: theme.colors.card, borderRadius: 20, padding: 18, marginBottom: 12, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border },
  icon: { fontSize: 34, marginRight: 16 },
  name: { fontWeight: '800', fontSize: 19, color: theme.colors.text },
  rakat: { color: theme.colors.primaryDark, fontWeight: '700', marginTop: 4 }
});
