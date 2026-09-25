import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';

export function PrimaryButton({ label, onPress, secondary = false }: { label: string; onPress: () => void; secondary?: boolean }) {
  return (
    <Pressable onPress={onPress} style={[styles.button, secondary && styles.secondary]}>
      <Text style={[styles.label, secondary && styles.secondaryLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { backgroundColor: theme.colors.primaryDark, paddingVertical: 15, paddingHorizontal: 20, borderRadius: 18, alignItems: 'center', marginTop: 10 },
  secondary: { backgroundColor: '#E6EFED' },
  label: { color: '#fff', fontSize: 16, fontWeight: '700' },
  secondaryLabel: { color: theme.colors.primaryDark }
});
