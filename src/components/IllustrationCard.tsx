import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { theme } from '../theme/theme';

const illustrations: Record<string, any> = {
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

export function IllustrationCard({ illustrationKey }: { illustrationKey: string }) {
  const source = illustrations[illustrationKey];
  return (
    <View style={styles.box} accessibilityLabel={`Illustration ${illustrationKey}`}>
      {source ? <Image source={source} style={styles.image} resizeMode="cover" /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    height: 250,
    borderRadius: theme.radius.lg,
    backgroundColor: '#F8F1E5',
    overflow: 'hidden',
    marginBottom: theme.spacing.lg,
  },
  image: { width: '100%', height: '100%' },
});
