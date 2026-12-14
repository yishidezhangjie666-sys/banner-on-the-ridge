import {levels} from './levels.js'
import {unit} from './units.js'
import {seeded} from './random.js'
export function battle(seed=1,index=0,roster=[null,null,null,null],turns=0){
 const level=levels[index]
 const party=['shield','spear','bow','flag'].map((k,i)=>{
  const u=unit(k,level.start[i])
  u.hp=roster[i]??u.max
  return u
 })
 const foes=Object.entries(level.foes).flatMap(([k,list])=>list.map(p=>unit(k,p)))
 return {seed,index,level,map:level.rows.join(''),roster,turns,party,units:[...party,...foes],
  random:seeded(seed+index),phase:'player',turn:1,selected:party.find(u=>u.hp),
  log:'Select a teal unit, then choose a blue tile to move.'}
}
export const retry=s=>battle(s.seed,s.index,s.roster,s.turns)
export const advance=s=>battle(s.seed,s.index+1,s.party.map(u=>u.hp?Math.min(u.max,u.hp+Math.ceil(u.max*.4)):0),s.turns+s.turn)
export function checkOutcome(s,roundOver=false){
 if(!s.party.some(u=>u.hp))s.phase='defeat'
 else if(!s.units.some(u=>u.enemy&&u.hp))s.phase=s.index===levels.length-1?'victory':'results'
 else if(roundOver&&s.turn>=s.level.limit)s.phase='defeat'
 return !['player','enemy'].includes(s.phase)
}
export function resetSelection(s,u=null){
 s.selected=u
 s.target=null
 s.special=false
 s.inspect=u?.p
}
export function nextRound(s){
 if(checkOutcome(s,true))return
 s.turn++
 for(const u of s.units){
  u.acted=u.moved=false
  u.cd=Math.max(0,u.cd-1)
  u.armor=u.buff=0
 }
 s.phase='player'
 resetSelection(s,s.party.find(u=>u.hp))
}
