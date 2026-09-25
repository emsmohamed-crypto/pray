import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme/theme';

const illustrations: Record<string, number> = {
  intention: require('../../assets/illustrations/wudu-intention.png'),
  hands: require('../../assets/illustrations/wudu-hands.png'),
  mouth: require('../../assets/illustrations/wudu-mouth.png'),
  nose: require('../../assets/illustrations/wudu-nose.png'),
  face: require('../../assets/illustrations/wudu-face.png'),
  arms: require('../../assets/illustrations/wudu-arms.png'),
  head: require('../../assets/illustrations/wudu-head.png'),
  ears: require('../../assets/illustrations/wudu-ears.png'),
  feet: require('../../assets/illustrations/wudu-feet.png'),
  'standing-ready': require('../../assets/illustrations/prayer-standing-ready.png'),
  takbir: require('../../assets/illustrations/prayer-takbir.png'),
  qiyam: require('../../assets/illustrations/prayer-qiyam.png'),
  recitation: require('../../assets/illustrations/prayer-recitation.png'),
  ruku: require('../../assets/illustrations/prayer-ruku.png'),
  rise: require('../../assets/illustrations/prayer-rise.png'),
  sujud: require('../../assets/illustrations/prayer-sujud.png'),
  'sitting-between': require('../../assets/illustrations/prayer-sitting-between.png'),
  'sujud-second': require('../../assets/illustrations/prayer-sujud-second.png'),
  tashahhud: require('../../assets/illustrations/prayer-tashahhud.png'),
  'final-tashahhud': require('../../assets/illustrations/prayer-final-tashahhud.png'),
  taslim: require('../../assets/illustrations/prayer-taslim.png'),
  'after-prayer': require('../../assets/illustrations/prayer-after-prayer.png'),
};

export function IllustrationCard({ illustrationKey, title }: { illustrationKey: string; title: string }) {
  const source = illustrations[illustrationKey];

  return (
    <View style={styles.box}>
      {source ? (
        <Image
          source={source}
          style={styles.image}
          resizeMode="contain"
          accessible
          accessibilityRole="image"
          accessibilityLabel={`Illustration de l'étape : ${title}`}
          accessibilityIgnoresInvertColors
        />
      ) : (
        <View style={styles.placeholder} accessibilityLabel={`Illustration à fournir : ${title}`}>
          <Text style={styles.icon}>✦</Text>
          <Text style={styles.placeholderTitle}>{title}</Text>
          <Text style={styles.note}>Illustration HD à fournir</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: '100%',
    aspectRatio: 1024 / 720,
    maxHeight: 360,
    borderRadius: 28,
    backgroundColor: '#F7F3EA',
    overflow: 'hidden',
    marginBottom: 20,
  },
  image: { width: '100%', height: '100%' },
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  icon: { fontSize: 52, color: theme.colors.primary },
  placeholderTitle: { fontSize: 22, fontWeight: '900', color: theme.colors.text, textAlign: 'center', marginTop: 8 },
  note: { fontSize: 16, color: theme.colors.muted, marginTop: 8 },
});
