import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Alert, Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LessonStep, ModuleId, RootStackParamList } from '../types';
import { theme } from '../theme/theme';
import { translate, isRtl } from '../i18n';
import { IllustrationCard } from './IllustrationCard';
import { PrimaryButton } from './PrimaryButton';
import { AppHeader } from './AppHeader';
import { Screen } from './Screen';
import { StepAudioControls } from './StepAudioControls';
import { useApp } from '../context/AppContext';

type Props={title:string;steps:LessonStep[];module:ModuleId;navigation:NativeStackScreenProps<RootStackParamList>['navigation']};
export function LessonPlayer({title,steps,module,navigation}:Props){
  const [index,setIndex]=useState(0); const [autoMode,setAutoMode]=useState(false); const [autoPaused,setAutoPaused]=useState(false); const [resumeNonce,setResumeNonce]=useState(0); const [audioInstance,setAudioInstance]=useState(0); const [systemReduce,setSystemReduce]=useState(false);
  const scroll=useRef<ScrollView>(null); const fade=useRef(new Animated.Value(1)).current; const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const {markStep,completeModule,reduceMotion,autoNarration,sounds,language}=useApp(); const rtl=isRtl(language); const label=(key:import('../i18n').TranslationKey)=>translate(language,key); const step=steps[index]; const last=index===steps.length-1;
  const motionReduced=reduceMotion||systemReduce;
  useEffect(()=>{void AccessibilityInfo.isReduceMotionEnabled().then(setSystemReduce);const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',setSystemReduce);return()=>sub.remove()},[]);
  useEffect(()=>{markStep(module,step.id);scroll.current?.scrollTo({y:0,animated:false});if(!motionReduced){fade.setValue(0);Animated.timing(fade,{toValue:1,duration:220,useNativeDriver:true}).start()}},[index]);
  useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
  const clearTimer=()=>{if(timer.current){clearTimeout(timer.current);timer.current=null}};
  const pauseAuto=(stopAudio=false)=>{if(!autoMode)return;clearTimer();setAutoPaused(true);if(stopAudio)setAudioInstance(v=>v+1)};
  const quit=()=>Alert.alert('Quitter la leçon ?','Ta progression déjà vue sera conservée.',[{text:'Continuer',style:'cancel'},{text:'Quitter',style:'destructive',onPress:()=>navigation.goBack()}]);
  useEffect(()=>navigation.addListener('beforeRemove',e=>{if(index===0||last)return;e.preventDefault();Alert.alert('Quitter la leçon ?','Ta progression déjà vue sera conservée.',[{text:'Continuer',style:'cancel'},{text:'Quitter',style:'destructive',onPress:()=>navigation.dispatch(e.data.action)}])}),[navigation,index,last]);
  const finishOrNext=()=>{clearTimer();if(last){completeModule(module);navigation.replace('ModuleComplete',{module,title})}else setIndex(v=>v+1)};
  const onNarrationDone=()=>{if(!autoMode||autoPaused)return;timer.current=setTimeout(finishOrNext,sounds?2000:6000)};
  const autoToken=(autoMode&&!autoPaused)||autoNarration?`${index}-${resumeNonce}`:undefined;
  return <Screen><AppHeader title={language==='ar'?(module==='ablutions'?'وضوئي خطوة بخطوة':'أتعلم الصلاة'):title} onBack={index>0?quit:()=>navigation.goBack()}/><ScrollView ref={scroll} contentContainerStyle={s.container}>
    <View style={s.autoRow}><Pressable accessibilityRole="button" accessibilityLabel="Activer le mode automatique" onPress={()=>{clearTimer();setAutoMode(true);setAutoPaused(false);setResumeNonce(v=>v+1)}} style={[s.autoBtn,autoMode&&s.autoOn]}><Text style={s.autoText}>{`▶️ ${label("auto")}`}</Text></Pressable>{autoMode?<Pressable accessibilityRole="button" accessibilityLabel={autoPaused?'Reprendre le mode automatique':'Mettre le mode automatique en pause'} onPress={()=>{if(autoPaused){setAutoPaused(false);setResumeNonce(v=>v+1)}else pauseAuto(true)}} style={s.autoBtn}><Text style={s.autoText}>{autoPaused?`▶ ${label('resume')}`:`⏸ ${label('pause')}`}</Text></Pressable>:null}</View>
    <Text style={s.progress}>{language==='ar'?`الخطوة ${index+1} / ${steps.length}`:`Étape ${index+1} / ${steps.length}`}</Text><View style={s.track}><View style={[s.fill,{width:`${((index+1)/steps.length)*100}%`}]}/></View>
    <View style={s.dots}>{steps.map((x,i)=><Pressable key={x.id} accessibilityRole="button" accessibilityLabel={`Aller à l’étape ${i+1}`} hitSlop={12} onPress={()=>{pauseAuto(true);setIndex(i)}} style={[s.dot,i===index&&s.dotActive]}/>)}</View>
    <Animated.View style={{opacity:fade}}><IllustrationCard illustrationKey={step.illustrationKey} title={step.title}/><Text style={s.title}>{step.title}</Text><Text style={s.text}>{step.text}</Text>{step.helper?<Text style={s.helper}>{step.helper}</Text>:null}{step.arabic?<Text style={s.arabic}>{step.arabic}</Text>:null}{step.transliteration?<Text style={s.translit}>{step.transliteration}</Text>:null}{step.repeat?<Text style={s.repeat}>À répéter : {step.repeat} fois</Text>:null}<StepAudioControls key={`${step.id}-${audioInstance}`} step={step} autoPlayToken={autoToken} onNarrationDone={onNarrationDone} onInteraction={()=>pauseAuto(false)}/></Animated.View>
    <PrimaryButton label={last?(language==='ar'?'إنهاء الدرس':'Terminer le module'):label('next')} onPress={()=>{pauseAuto(true);finishOrNext()}}/>{index>0?<PrimaryButton label={label("previous")} secondary onPress={()=>{pauseAuto(true);setIndex(v=>v-1)}}/>:null}
  </ScrollView></Screen>;
}
const s=StyleSheet.create({container:{padding:20,paddingBottom:36},autoRow:{flexDirection:'row',gap:10,flexWrap:'wrap',marginBottom:14},autoBtn:{minHeight:48,paddingHorizontal:15,borderRadius:16,borderWidth:1,borderColor:theme.colors.border,justifyContent:'center',backgroundColor:theme.colors.card},autoOn:{backgroundColor:'#FFF3CF',borderColor:theme.colors.accent},autoText:{fontSize:16,fontWeight:'800',color:theme.colors.text},progress:{fontSize:16,color:theme.colors.muted,marginBottom:8},track:{height:8,backgroundColor:'#DEE9E6',borderRadius:8,overflow:'hidden'},fill:{height:8,backgroundColor:theme.colors.secondary},dots:{flexDirection:'row',justifyContent:'center',gap:7,flexWrap:'wrap',marginVertical:16},dot:{width:24,height:24,borderRadius:12,backgroundColor:'#D6DFDC'},dotActive:{backgroundColor:theme.colors.primaryDark},title:{fontSize:28,lineHeight:34,fontWeight:'900',color:theme.colors.text},text:{fontSize:18,lineHeight:28,color:theme.colors.text,marginTop:12},helper:{fontSize:16,lineHeight:24,color:theme.colors.muted,marginTop:10},arabic:{fontSize:32,lineHeight:52,textAlign:'right',writingDirection:'rtl',marginTop:20,color:theme.colors.primaryDark},translit:{fontSize:17,fontStyle:'italic',marginTop:8,color:theme.colors.text},repeat:{fontSize:16,marginTop:10,fontWeight:'800',color:theme.colors.primaryDark}});
