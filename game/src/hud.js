import {paint,portrait} from './render.js'
import {terrain} from './config.js'
import {preview} from './combat.js'
import {muted} from './audio.js'
import {at} from './board.js'
export const el=id=>document.getElementById(id)
const stats=entries=>entries.map(([label,value])=>'<div><b>'+value+'</b>'+label+'</div>').join('')
function forecast(s,u,b){
 const v=preview(s,u,b,s.special),risk=preview(s,b,u)
 return '<div class="label">Attack forecast</div><strong>'+b.name+' · '+b.hp+'/'+b.max+' HP</strong>'+
 '<div class="numbers">'+stats([['HIT',v.hit+'%'],['DAMAGE',v.low+'–'+v.high],['COUNTER',v.counter?risk.low+'–'+risk.high:'None']])+'</div>'+
 '<small>'+terrain[s.map[b.p]][0]+(v.cover?' · −15% hit':'')+(v.counter?' · Counter if alive, '+risk.hit+'%':' · No retaliation')+'</small><button id="confirm">Confirm attack <kbd>↵</kbd></button>'
}
function overlay(s){
 const title=s.phase==='title',lost=s.phase==='defeat',won=s.phase==='victory'
 const losses=s.party.filter(u=>!u.hp).length
 const cleared=s.index+Number(!lost&&!s.paused)
 const heading=s.paused?'Orders paused':title?'Banner on the Ridge':lost?'Banner fallen':won?'The ridge is ours':'Crossing secured'
 const keys='<hr><p>Click a unit → move → pick a foe → click again to strike.<br>Tab cycles units · Esc cancels · Enter confirms<br>E ends turn · T shows threats · P pauses · M mutes</p>'
 const summary='<p>'+s.level.name+' · '+s.turn+' turns · '+(losses-s.roster.filter(h=>h===0).length)+' lost</p><hr><div class="label">Campaign record</div><div class="numbers">'+stats([['CLEARED',cleared+'/3'],['TURNS',s.turns+s.turn],['LOST',losses]])+'</div>'
 const rating=losses?'C':s.turn<=Math.ceil(s.level.limit*.65)?'A':'B'
 el('sheet').innerHTML='<i>✦</i><div class="label">'+(title?'A three-battle campaign':s.paused?'Field orders':lost?'Defeat':(won?'Campaign victory':'Victory')+' · Rating '+rating)+'</div><h1>'+(!won&&!title&&!lost&&!s.paused&&s.index===0?'Ridge secured':heading)+'</h1>'+
 (title?'<p>Hold the ridge. Rout the raiders. Keep your banner flying.</p>'+keys:s.paused?keys+summary:summary+(lost?'<p>'+(s.party.some(u=>u.hp)?'Time ran out.':'Your squad fell.')+'</p>':won?'':'<p>Survivors recover 40% of maximum HP. Fallen allies stay behind.</p>'))+
 '<button id="proceed">'+(title?'Click to begin':s.paused?'Resume':lost?'Retry level':won?'Play again':'Next level →')+'</button>'+(!title&&!won?'<button id="restart">New campaign</button>':'')
}
export function draw(s){
 paint(el('board'),s)
 el('level').textContent='0'+(s.index+1)+'  /  '+s.level.name
 el('goal').textContent='Rout all enemies · '+s.units.filter(u=>u.hp&&u.enemy).length+' remaining'
 el('phase').innerHTML='TURN '+s.turn+' / '+s.level.limit+'<b>'+(s.phase==='enemy'?'Enemy phase':'Player phase')+'</b>'
 const u=s.selected||s.party.find(v=>v.hp)||s.party[0]
 el('order').innerHTML=''
 el('order').previousElementSibling.textContent='Turn order  ·  '+s.party.filter(v=>v.hp&&!v.acted).length+' allies ready'
 s.units.forEach((v,i)=>{
  if(!v.hp)return
  const button=document.createElement('button')
  button.dataset.unit=i
  button.title=v.name+' · '+v.hp+' HP'+(v.acted?' · Acted':'')
  button.className=(v.enemy?'foe ':'')+(v.acted?'used ':'')+((s.active||s.selected)===v?'current':'')
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=100
  portrait(canvas,v);button.append(canvas);el('order').append(button)
 })
 portrait(el('portrait'),u)
 el('identity').innerHTML='<div class="label">'+u.role+'</div><h2>'+u.name+'</h2><b>'+u.hp+' / '+u.max+' HP</b>'
 el('stats').innerHTML=stats([['MOVE',u.moved?0:u.mv],['ATK',u.atk+u.buff+Number(s.map[u.p]==='h')],['DEF',u.def+u.armor],['RANGE',u.min===2?'2–'+(u.range+Number(s.map[u.p]==='h')):u.range]])
 el('undo').hidden=s.undo?.u!==u||s.busy
 el('skill').disabled=!!(u.cd||u.acted||!s.selected||s.phase!=='player'||s.busy)
 el('skill').className=s.special?'on':''
 el('skill').textContent='✦  '+u.skill+'  ·  '+(u.cd?u.cd+' turns':s.special?'Armed':'Ready')
 const p=s.inspect??u.p,t=terrain[s.map[p]],v=at(s,p)
 el('info').innerHTML=s.target?forecast(s,u,s.target):
 '<div class="label">'+(v?.enemy?v.name+' · '+v.hp+' HP':'Terrain')+'</div><strong>'+t[0]+'</strong><div>'+t[1]+'</div><div>'+(v?.enemy?'ATK '+v.atk+' · DEF '+v.def+' · Range '+v.min+'–'+v.range+(v.skill?' · '+v.skill+' +2':''):u.tip)+'</div>'
 el('log').textContent=s.log
 el('mute').textContent=muted?'Unmute M':'Sound M'
 el('threat').className=s.threat?'on':''
 el('end').disabled=s.phase!=='player'||s.busy
 el('overlay').hidden=!s.paused&&['player','enemy'].includes(s.phase)
 if(!el('overlay').hidden)overlay(s)
}
