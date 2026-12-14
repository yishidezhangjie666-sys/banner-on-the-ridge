import assert from 'node:assert/strict'
import {battle,checkOutcome,advance,nextRound,retry} from '../game/src/state.js'
import {unit} from '../game/src/units.js'
import {inRange,paths} from '../game/src/board.js'
import {preview,fight,support} from '../game/src/combat.js'
import {decide,threats} from '../game/src/ai.js'
import {preset} from '../game/src/shots.js'
import {seeded} from '../game/src/random.js'

const s=battle(1)
const clear='.'.repeat(80)
const tile=(p,type)=>clear.slice(0,p)+type+clear.slice(p+1)
const bow=unit('bow',21),foe=unit('raid',24)
s.units=[bow,foe]
s.map=tile(22,'w')
assert(!paths(s,bow).has(22))
assert(!paths(s,bow).has(23))
s.map=clear
assert(paths(s,bow).has(23))
assert(!paths(s,bow).has(24))
assert.deepEqual([22,23,24,25].map(p=>inRange(s,bow,p)),[false,true,true,false])
const base=preview(s,bow,foe)
s.map=tile(22,'f')
assert(!inRange(s,bow,24))
s.map=tile(24,'f')
const cover=preview(s,bow,foe)
assert.equal(cover.hit,base.hit-15)
assert.equal(cover.low,base.low-1)
s.map=tile(21,'h')
assert(inRange(s,bow,25))
assert.equal(preview(s,bow,foe).low,base.low+1)
s.map=clear
const spear=unit('spear',23)
s.units=[spear,foe]
const events=fight(s,spear,foe)
assert.equal(events.length,2)
assert(spear.hp<spear.max&&foe.hp<foe.max)
assert(!preview(s,spear,foe,true).counter)
const guard=unit('shield',22)
s.units.push(guard)
assert(preview(s,foe,spear).guard)
support(s,guard)
assert.equal(spear.armor,2)
nextRound(s)
assert.equal(spear.armor,0)
assert.equal(guard.cd,2)
const medic=unit('flag',13)
s.units.push(medic)
support(s,medic)
assert.equal(spear.hp,spear.max)
assert.equal(spear.buff,1)

const enemy=battle(1)
const r=unit('raid',45),a=unit('shield',41)
enemy.map=clear
enemy.units=[a,r]
enemy.party=[a]
enemy.phase='enemy'
assert(threats(enemy).has(41))
const plan=decide(enemy,r)
assert.deepEqual(plan.route,[44,43,42])
assert.equal(plan.target,a)
r.p=plan.route.at(-1)
fight(enemy,r,plan.target)
assert(a.hp<a.max)
nextRound(enemy)
assert.equal(enemy.phase,'player')
assert.equal(enemy.turn,2)
a.hp=0
checkOutcome(enemy)
assert.equal(enemy.phase,'defeat')
const route=battle(1)
route.party[0].hp=3
route.party[2].hp=0
for(let index=0,stage=route;index<3;index++){
 assert.equal(stage.index,index)
 assert.equal(stage.map.length,80)
 assert.equal(stage.party[2].hp,0)
 if(index===1){
  assert.equal(stage.party[0].hp,10)
  assert.equal(retry(stage).party[0].hp,10)
 }
 stage.units.filter(u=>u.enemy).forEach(u=>u.hp=0)
 checkOutcome(stage)
 assert.equal(stage.phase,index===2?'victory':'results')
 if(index<2)stage=advance(stage)
}
const timeout=battle()
timeout.turn=timeout.level.limit
nextRound(timeout)
assert.equal(timeout.phase,'defeat')
const shot=preset('cover',1)
assert(inRange(shot,shot.selected,shot.target.p))
assert.equal(seeded(45)(),seeded(45)())
console.log('PASS')
