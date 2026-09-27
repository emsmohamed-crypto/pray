import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { useAudioPlayer } from 'expo-audio';
import { theme } from '../theme/theme';
import { sfx } from '../data/audio';
import { useApp } from '../context/AppContext';

export function PrimaryButton({label,onPress,secondary=false}:{label:string;onPress:()=>void;secondary?:boolean}) {
  const {sounds}=useApp();
  const click=useAudioPlayer(sfx.click);

  const press=()=>{
    if(sounds){
      // Ne pas utiliser .then(() => play()) : onPress peut naviguer et démonter
      // ce composant avant la résolution de seekTo(), libérant le player natif.
      void click.seekTo(0);
      click.play();
    }
    onPress();
  };

  return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={press} style={({pressed})=>[s.button,secondary&&s.secondary,pressed&&s.pressed]}><Text style={[s.label,secondary&&s.secondaryLabel]}>{label}</Text></Pressable>;
}

const s=StyleSheet.create({button:{minHeight:52,backgroundColor:theme.colors.primaryDark,paddingHorizontal:20,borderRadius:18,alignItems:'center',justifyContent:'center',marginTop:10},secondary:{backgroundColor:'#E6EFED'},pressed:{opacity:.8},label:{color:'#fff',fontSize:17,fontWeight:'800'},secondaryLabel:{color:theme.colors.primaryDark}});
