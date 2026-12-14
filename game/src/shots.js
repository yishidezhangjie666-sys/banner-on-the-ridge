import {battle,resetSelection} from './state.js'
export function preset(shot,seed){
 const s=battle(seed,['cover','play'].includes(shot)?1:0)
 if(shot==='cover'||shot==='play'){
  s.turn=3
  const spots=[34,53,23,43,35,16,55,27,67]
  s.units.forEach((u,i)=>u.p=spots[i])
  s.party[0].hp=13
  s.party[0].acted=true
  s.units[4].hp=6
  resetSelection(s,s.party[2])
  s.target=s.units[4]
  s.log='Orrin raised Bulwark at the crossing.'
  s.party[0].armor=2
  s.party[0].cd=3
  if(shot==='play'){
   s.phase='enemy'
   s.threat=true
   s.target=null
   s.units[5].p=24
   s.active=s.units[4]
   s.party[0].armor=0
   s.party[0].cd=1
   s.units[4].acted=true
   s.party[0].hp=9
   s.log='Raider hit Orrin for 3'
   s.fixed={p:34,text:'−3'}
  }
 }else if(shot==='end'){
  s.phase='results'
  s.turn=6
  s.log='The ridge is clear.'
  s.units.forEach(u=>{if(u.enemy)u.hp=0})
 }else s.phase='title'
 return s
}
