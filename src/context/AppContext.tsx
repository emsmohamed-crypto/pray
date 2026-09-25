import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ModuleId, ProgressState } from '../types';
const KEY='ppp-state-v2'; const LANDING='ppp-landing-seen';
type State={ready:boolean; landingSeen:boolean; sounds:boolean; reduceMotion:boolean; progress:ProgressState; setLandingSeen:()=>Promise<void>; markStep:(m:ModuleId,id:string)=>void; completeModule:(m:ModuleId)=>void; saveQuiz:(score:number)=>void; setSounds:(v:boolean)=>void; setReduceMotion:(v:boolean)=>void; reset:()=>Promise<void>};
const initial:ProgressState={seen:{ablutions:[],prayer:[]},completed:[],bestQuizScore:0,badges:[]};
const C=createContext<State|undefined>(undefined);
export function AppProvider({children}:{children:React.ReactNode}){const [ready,setReady]=useState(false); const [landingSeen,setLanding]=useState(false); const [sounds,setSoundsState]=useState(true); const [reduceMotion,setReduceMotionState]=useState(false); const [progress,setProgress]=useState<ProgressState>(initial);
useEffect(()=>{(async()=>{try{const [raw,l]=await Promise.all([AsyncStorage.getItem(KEY),AsyncStorage.getItem(LANDING)]); if(raw){const x=JSON.parse(raw) as {progress?:ProgressState;sounds?:boolean;reduceMotion?:boolean}; if(x.progress)setProgress(x.progress); if(typeof x.sounds==='boolean')setSoundsState(x.sounds); if(typeof x.reduceMotion==='boolean')setReduceMotionState(x.reduceMotion);} setLanding(l==='1');}finally{setReady(true)}})()},[]);
const persist=(p:ProgressState,s=sounds,r=reduceMotion)=>{setProgress(p); void AsyncStorage.setItem(KEY,JSON.stringify({progress:p,sounds:s,reduceMotion:r}))};
const markStep=(m:ModuleId,id:string)=>{if(progress.seen[m].includes(id))return; persist({...progress,seen:{...progress.seen,[m]:[...progress.seen[m],id]}})};
const completeModule=(m:ModuleId)=>{const badge=m==='ablutions'?'Maître des ablutions':'Découverte de la prière'; persist({...progress,completed:Array.from(new Set([...progress.completed,m])),badges:Array.from(new Set([...progress.badges,badge]))})};
const saveQuiz=(score:number)=>persist({...progress,bestQuizScore:Math.max(progress.bestQuizScore,score),badges:score>=4?Array.from(new Set([...progress.badges,'As du quiz'])):progress.badges});
const setSounds=(v:boolean)=>{setSoundsState(v); void AsyncStorage.setItem(KEY,JSON.stringify({progress,sounds:v,reduceMotion}))}; const setReduceMotion=(v:boolean)=>{setReduceMotionState(v);void AsyncStorage.setItem(KEY,JSON.stringify({progress,sounds,reduceMotion:v}))};
const reset=async()=>{setProgress(initial);await AsyncStorage.setItem(KEY,JSON.stringify({progress:initial,sounds,reduceMotion}))}; const setLandingSeen=async()=>{setLanding(true);await AsyncStorage.setItem(LANDING,'1')};
const value=useMemo(()=>({ready,landingSeen,sounds,reduceMotion,progress,setLandingSeen,markStep,completeModule,saveQuiz,setSounds,setReduceMotion,reset}),[ready,landingSeen,sounds,reduceMotion,progress]); return <C.Provider value={value}>{children}</C.Provider>}
export const useApp=()=>{const x=useContext(C);if(!x)throw new Error('AppProvider manquant');return x};
