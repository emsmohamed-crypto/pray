export type Difficulty='facile'|'moyen'|'difficile';
export const difficultyCount=(d:Difficulty)=>d==='facile'?4:d==='moyen'?6:9;
export function shuffled<T>(items:T[]):T[]{return [...items].map(value=>({value,sort:Math.random()})).sort((a,b)=>a.sort-b.sort).map(x=>x.value)}
export const starsForErrors=(errors:number)=>errors===0?3:errors<=2?2:1;
