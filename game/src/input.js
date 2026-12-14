import {el} from './hud.js'
import {unlock} from './audio.js'
export function controls(command,hover){
 const board=el('board')
 function tile(e){
  const r=board.getBoundingClientRect()
  return Math.floor((e.clientX-r.left)*10/r.width)+10*Math.floor((e.clientY-r.top)*8/r.height)
 }
 board.onpointermove=e=>{if(e.pointerType==='mouse')hover(tile(e))}
 board.onpointerleave=()=>hover(null)
 document.onclick=e=>{
  unlock()
  if(e.target===board)return command('tile',tile(e))
  const b=e.target.closest('button')
  if(b)command(b.id||'unit',Number(b.dataset.unit))
  else if(e.target===el('overlay'))command('backdrop')
 }
 const keys={e:'end',m:'mute',t:'threat',p:'pause',escape:'cancel',tab:'cycle',enter:'confirm'}
 document.onkeydown=e=>{
  const action=keys[e.key.toLowerCase()]
  if(!action||e.ctrlKey||e.metaKey||e.altKey)return
  e.preventDefault()
  if(!e.repeat){unlock();command(action)}
 }
}
