import {battle,advance,retry,resetSelection,checkOutcome,nextRound} from './state.js'
import {at,paths,inRange} from './board.js'
import {fight,support} from './combat.js'
import {decide} from './ai.js'
import {sound,mute} from './audio.js'
import {draw,el} from './hud.js'
import {paint} from './render.js'
import {controls} from './input.js'
import {preset} from './shots.js'
import {terrain} from './config.js'
const params=new URLSearchParams(location.search)
const seed=Number(params.get('seed')??1)
let s=preset(params.get('shot'),seed)
function log(msg){s.log=msg;draw(s)}
function select(u){
 resetSelection(s,u)
 sound('select')
 log(!u?'Select a teal unit.':u.acted?'Already acted. Tab cycles ready units.':u.name+' · '+(u.moved?'Choose a target or skill.':'Move to a blue tile or attack in place.'))
}
function cycle(){
 const i=s.party.indexOf(s.selected)
 select([...s.party.slice(i+1),...s.party.slice(0,i+1)].find(u=>u.hp&&!u.acted))
 if(!s.selected)log('Squad finished · End turn to continue.')
}
// Timers advance only during live play. Restarting abandons the old sequence.
async function wait(ms){
 const current=s
 while(ms>0||s.paused){
  await new Promise(resolve=>setTimeout(resolve,25))
  if(current!==s)return false
  if(!s.paused)ms-=25
 }
 return true
}
async function walk(u,route){
 s.busy=true
 for(const p of route){
  u.p=p;s.inspect=p
  sound('step');draw(s)
  if(!await wait(105))return false
 }
 u.moved=true
 return true
}
async function effects(events){
 s.effects=events
 sound(events[0].sound)
 if(events[1]&&events[0].msg)setTimeout(()=>sound(events[1].sound),160)
 draw(s)
 for(let i=0;i<10;i++){
  if(!await wait(50))return false
  events.forEach(e=>e.lift=i*2)
  paint(el('board'),s)
 }
 s.effects=null
 return true
}
async function act(skill=false){
 const u=s.selected
 s.busy=true
 s.undo=null
 const events=skill?support(s,u):fight(s,u,s.target,s.special)
 resetSelection(s,u)
 if(!await effects(events))return
 s.busy=false
 if(!checkOutcome(s)){
  resetSelection(s,s.party.find(v=>v.hp&&!v.acted))
  if(!s.selected)s.log+=' · End turn'
 }
 draw(s)
}
async function enemyPhase(){
 s.phase='enemy';s.busy=true;s.undo=null
 resetSelection(s)
 sound('horn');log('Enemy advance')
 if(!await wait(400))return
 for(const u of s.units.filter(v=>v.enemy&&v.hp)){
  s.active=u
  const {route,target}=decide(s,u)
  u.charging=route.length>=2
  draw(s)
  if(!await wait(240)||!await walk(u,route))return
  if(target){
   if(!await wait(180))return
   if(!await effects(fight(s,u,target,u.kind==='chief'&&!u.cd)))return
  }
  u.acted=true
  s.active=null
  if(checkOutcome(s)){s.busy=false;draw(s);return}
  draw(s)
  if(!await wait(230))return
 }
 s.busy=false
 nextRound(s);sound('horn');draw(s)
}
async function clickTile(p){
 const u=s.selected,b=at(s,p)
 if(b&&!b.enemy)return select(b)
 s.inspect=p
 if(!u||u.acted)return log('Select a ready ally first. Tab cycles units.')
 if(b){
  if(!inRange(s,u,p)){
   s.target=null
   return log('Target out of range or blocked by pines.')
  }
  if(s.target===b)return act()
  s.target=b;sound('select')
  return log('Click the target again or press Enter to attack.')
 }
 s.target=null
 if(s.map[p]==='w')return log('The river is impassable. Use a bridge.')
 if(u.moved)return log('Already moved. Choose a foe or use a skill.')
 const route=paths(s,u).get(p)
 if(!route)return log('Beyond move range · '+terrain[s.map[p]].join(' · '))
 s.undo={u,p:u.p}
 if(!await walk(u,route))return
 s.busy=false
 log(u.name+' moved · '+terrain[s.map[p]].join(' · '))
}
function command(key,value){
 if(key==='mute'){mute();return draw(s)}
 if(key==='restart'){s=battle(seed);return draw(s)}
 if(key==='pause'&&['player','enemy'].includes(s.phase))s.paused=!s.paused
 else if(s.paused){
  if(['proceed','confirm','cancel'].includes(key))s.paused=false
 }else if(!['player','enemy'].includes(s.phase)){
  if(['proceed','confirm'].includes(key)||key==='backdrop'&&s.phase==='title'){
   s=s.phase==='defeat'?retry(s):s.phase==='results'?advance(s):battle(seed)
   sound('horn')
  }
 }else if(key==='threat')s.threat=!s.threat
 else if(s.busy||s.phase!=='player')return
 else if(key==='tile'||key==='unit')return clickTile(key==='tile'?value:s.units[value].p)
 else if(key==='undo'&&s.undo){
  const {u,p}=s.undo
  u.p=p
  u.moved=false
  s.undo=null
  return select(u)
 }
 else if(key==='cycle')return cycle()
 else if(key==='cancel')return select(s.target||s.special?s.selected:null)
 else if(key==='end')return enemyPhase()
 else if(key==='confirm')return s.target?act():log('Choose a foe to preview first.')
 else if(key==='skill'){
  if(['shield','flag'].includes(s.selected.kind))return act(true)
  s.special=!s.special
  return log(s.special?'Skill armed · Select a foe to strike.':'Normal attack selected.')
 }
 draw(s)
}
controls(command,p=>{
 if(s.hover===p||s.phase!=='player'||s.busy)return
 s.hover=p
 el('board').title=p==null?'':terrain[s.map[p]].join(' · ')
 paint(el('board'),s)
})
draw(s)
