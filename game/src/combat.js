import {distance,inRange} from './board.js'
import {accuracy} from './config.js'
export function preview(s,a,b,special=false){
 const tile=s.map[b.p],cover=tile==='f'||tile==='c'
 const guard=s.units.some(u=>u.hp>0&&u.kind==='shield'&&u.enemy===b.enemy&&distance(u.p,b.p)===1)
 const armor=b.def+b.armor+Number(guard)+(tile==='c'?2:Number(cover))
 const high=s.map[a.p]==='h'
 const charge=a.kind==='spear'&&b.kind==='raid'&&b.charging
 const low=Math.max(1,a.atk+a.buff+Number(high)+(special?2:0)+(charge?2:0)-armor)
 return {low,high:low+1,hit:accuracy(a.hit,cover,special&&a.kind==='bow'?25:0),
  counter:!(special&&a.kind==='spear')&&inRange(s,b,a.p),cover,guard}
}
export function fight(s,a,b,special=false){
 const events=[]
 function strike(x,y,boost){
  const v=preview(s,x,y,boost)
  const roll=1+Math.floor(s.random()*100)
  const damage=roll<=v.hit?v.low+Math.floor(s.random()*2):0
  y.hp=Math.max(0,y.hp-damage)
  const msg=damage?x.name+' hit '+y.name+' for '+damage+(y.hp?'':' · Fallen'):x.name+' missed · rolled '+roll+' vs '+v.hit+'%'+(v.cover?' in cover':'')
  events.push({p:y.p,text:damage?'−'+damage:'Miss',sound:!damage?'block':!y.hp?'down':x.min===2?'arrow':'hit',msg})
  return v.counter
 }
 if(strike(a,b,special)&&b.hp)strike(b,a,false)
 a.acted=true
 if(special)a.cd=3
 s.log=events.map(e=>e.msg).join(' / ')
 return events
}
export function support(s,a){
 const heal=a.kind==='flag'
 const targets=s.units.filter(b=>b.hp&&!b.enemy&&distance(a.p,b.p)<=1)
 const events=targets.map(b=>{
  const amount=Math.min(5,b.max-b.hp)
  if(heal){b.hp+=amount;b.buff=1}
  else b.armor=2
  return {p:b.p,text:heal?'+'+amount+' HP':'+2 DEF',sound:heal?'heal':'block'}
 })
 a.acted=true
 a.cd=3
 s.log=a.name+' used '+a.skill+' on '+targets.length+' allies including self.'
 return events
}
