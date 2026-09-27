import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { getIllustration } from '../data/illustrations';
import { theme } from '../theme/theme';

export function IllustrationCard({ illustrationKey, title }: { illustrationKey: string; title: string }) {
  const { character } = useApp();
  const source = getIllustration(character, illustrationKey);
  return <View style={styles.box}>
    {source ? <Image source={source} style={styles.image} resizeMode="contain" accessible accessibilityRole="image" accessibilityLabel={`Illustration : ${title}`} accessibilityIgnoresInvertColors /> :
      <View style={styles.placeholder} accessible accessibilityRole="image" accessibilityLabel={`Illustration provisoire : ${title}`}>
        <View style={styles.iconCircle}><Text style={styles.icon}>✦</Text></View>
        <Text style={styles.placeholderTitle}>{title}</Text><Text style={styles.note}>Nouvelle illustration HD en préparation</Text>
      </View>}
  </View>;
}
const styles=StyleSheet.create({box:{width:'100%',aspectRatio:1024/720,maxHeight:360,borderRadius:28,backgroundColor:'#F2EBDD',overflow:'hidden',marginBottom:20,borderWidth:1,borderColor:'#E5D9C5'},image:{width:'100%',height:'100%'},placeholder:{flex:1,alignItems:'center',justifyContent:'center',padding:24},iconCircle:{width:72,height:72,borderRadius:36,backgroundColor:'#E4F0EC',alignItems:'center',justifyContent:'center'},icon:{fontSize:40,color:theme.colors.primaryDark},placeholderTitle:{fontSize:23,fontWeight:'900',color:theme.colors.text,textAlign:'center',marginTop:14},note:{fontSize:16,color:theme.colors.muted,marginTop:8,textAlign:'center'}});
