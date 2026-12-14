import {stats} from './config.js'
const roles={
 shield:['Orrin','Shieldbearer','Bulwark','Guard adjacent allies for 1 less damage. Activate for +2 armor to self and neighbors this round.'],
 spear:['Tala','Longspear','Skewer','+2 against charging raiders. Pierce for +2 damage without retaliation.'],
 bow:['Ivy','Hill archer','Deadeye','Gain 25% accuracy and +2 damage. Pines block arrows.'],
 flag:['Sol','Standard healer','Rally','Restore 5 HP to self and adjacent allies. Grant +1 attack this round.'],
 raid:['Raider'], brute:['Mauler'], hunter:['Poacher'], chief:['Captain Varr','Captain','Sunder','+2 damage every third attack cycle.']
}
export function unit(kind,p){
 const [max,mv,atk,def,min,range,hit]=stats[kind]
 const [name,role,skill,tip]=roles[kind]
 return {kind,p,max,hp:max,mv,atk,def,min,range,hit,name,role,skill,tip,enemy:!role||kind==='chief',cd:0,armor:0,buff:0}
}
