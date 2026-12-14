import {terrain,colors} from './config.js'
import {seeded} from './random.js'
import {tiles,paths,inRange} from './board.js'
import {threats} from './ai.js'
let c
const ink='#19272a',gold='#ffd269',white='#fff2cf'
function poly(fill,points,line=ink,w=3){
 c.beginPath()
 for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
 c.closePath()
 c.fillStyle=fill;c.fill()
 if(line){c.lineJoin='round';c.lineWidth=w;c.strokeStyle=line;c.stroke()}
}
function oval(x,y,rx,ry,color,line=null,w=3){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,7)
 c.fillStyle=color;c.fill()
 if(line){c.strokeStyle=line;c.lineWidth=w;c.stroke()}
}
function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function stroke(color,w,...pts){
 c.beginPath();c.strokeStyle=color;c.lineWidth=w;c.lineCap='round'
 for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1])
 c.stroke()
}
function label(text,x,y,size,color){
 c.font='900 '+size+'px system-ui';c.textAlign='center'
 c.lineWidth=6;c.strokeStyle=ink;c.strokeText(text,x,y)
 c.fillStyle=color;c.fillText(text,x,y)
}
function pine(x,y,k){
 c.save();c.translate(x,y);c.scale(k,k)
 oval(3,0,23,7,'#183a2f55')
 rect(-4,-17,8,18,'#63462c')
 for(let i=0;i<3;i++){
  const r=23-i*4,t=-10-i*16
  poly(['#20523d','#31704a','#48824d'][i],[-r,t,0,t-32,r,t,0,t+5],'#244736',2)
  poly('#a9ce72aa',[-r+2,t-1,0,t-30,-5,t-7],null)
 }
 c.restore()
}
function landscape(s,p){
 const t=s.map[p],r=seeded(591+p*325)
 rect(0,0,100,100,terrain[t][2])
 rect(0,0,100,100,(p+Math.floor(p/10))%2?'#ffedbb18':'#36452409')
 if('wb'.includes(t)){
  for(let i=0;i<12;i++){
   const x=6+r()*68,y=5+r()*90
   stroke(i%3?'#ade4da88':'#30678288',2,x,y,x+9,y-2,x+18,y)
  }
  for(const side of [-1,1]){
   if('wb'.includes(s.map[p+side]))continue
   c.save()
   if(side===1){c.translate(100,0);c.scale(-1,1)}
   poly('#ecda99',[0,0,8,0,13,30,7,60,10,100,0,100],null)
   stroke('#fff2ca',3,9,0,14,30,8,60,11,100)
   c.restore()
  }
  if(t==='b'){
   for(let i=0;i<8;i++)rect(i*13,16,12,70,i%2?'#b57a44':'#d49954')
   for(const y of [18,82]){stroke('#65432e',8,0,y,100,y);stroke('#edbc76',3,0,y-2,100,y-2)}
  }
 }else{
  for(let i=0;i<10;i++){
   const x=8+r()*83,y=9+r()*85
   if(i%3)oval(x,y,2+r()*4,1.7,'#6f85394d')
   else stroke('#73843988',2,x-4,y-4,x,y,x+2,y-6)
   if(r()<.14)oval(x,y-5,2.6,2.6,white)
  }
  if(t==='f'){pine(52,69,.95);pine(26,90,.86);pine(73,92,.72)}
  if(t==='h'){
   poly('#ac6f3d',[6,61,20,43,71,33,92,51,94,73,73,88,33,86,7,76],'#855934',2)
   for(let i=19;i<90;i+=15)stroke('#815331',3,i,60,i-4,74+r()*8)
   poly('#f3cf78',[6,60,22,30,67,23,93,49,80,65,33,70],'#976339',2)
   stroke('#fff1b1',4,17,49,29,34,63,28)
   stroke('#9b6836',4,39,54,51,44,63,54)
  }
  if(t==='c'){
   rect(12,37,76,48,'#786553')
   for(let j=0;j<3;j++)for(let i=0;i<4;i++)rect(13+i*19,38+j*15,17,13,'#d4c5a5')
   for(let i=0;i<3;i++)rect(12+i*30,24,16,17,'#ece0bd')
   oval(50,69,12,14,ink);rect(38,70,24,16,ink)
  }
 }
 c.strokeStyle='#35452c66';c.lineWidth=2;c.strokeRect(0,0,100,100)
}
// Figures face the opposing army. Each silhouette is built around a different class emblem.
function figure(u){
 const k=u.kind,red=u.enemy,cloth=red?'#c5452a':'#008986',light=red?'#ff8550':'#4edbc1'
 const steel=red?'#657079':'#b0c9cd',bow=u.min===2
 c.save();c.translate(50,48)
 if(red)c.scale(-1,1)
 oval(0,29,34,9,'#19212565')
 poly(cloth,[-17,-8,-35,24,-8,28,11,18])
 poly(light,[-19,0,-28,20,-17,14],null)
 for(const x of [-11,11])oval(x,24,10,7,'#543932',ink)
 poly(cloth,[-17,-6,12,-6,22,18,0,23,-21,18])
 stroke(gold,4,-17,14,0,17,17,14)
 oval(-15,1,10,9,steel,ink)
 if(k==='flag'){
  stroke(ink,6,-21,24,-30,-40)
  poly('#00aa97',[-29,-39,-6,-42,9,-39,1,-30,10,-23,-27,-20])
  stroke(gold,4,-20,-34,-13,-27,-7,-34)
 }
 if(k==='shield'||k==='spear'){
  poly(cloth,[-6,-26,-13,-40,-27,-39,-35,-24,-24,-29,-15,-20])
  stroke(light,3,-30,-33,-19,-37,-13,-34)
 }
 if(bow||k==='flag'){
  poly(cloth,[-23,-9,-21,-26,-8,-38,10,-35,23,-20,20,-3,0,4])
  stroke(light,4,-18,-22,-8,-33,5,-32)
 }else{
  oval(0,-15,22,20,steel,ink)
  poly(steel,[-22,-16,22,-16,21,0,12,5,-16,1,-21,-3])
  stroke('#f7f0ca',4,-16,-22,-10,-28,-2,-30)
  if(k==='chief')poly(gold,[-20,-22,-23,-39,-8,-31,0,-43,9,-31,21,-38,18,-21])
  else if(red)for(const d of [-1,1])poly(white,[d*16,-25,d*31,-35,d*26,-17,d*19,-13])
 }
 oval(5,-11,16,10,ink)
 for(const x of [-1,12])oval(x,-12,2.6,3.7,red?'#ffb45e':white)
 if(!bow&&k!=='flag')stroke(gold,4,5,-28,5,-5)
 stroke(cloth,6,-12,1,2,5,14,2)
 if(bow){
  stroke(ink,3,22,-27,15,2,24,27)
  for(const [color,w] of [[ink,8],[gold,4]])stroke(color,w,22,-27,34,-14,37,3,33,18,24,27)
  stroke(white,3,9,0,41,0)
  poly(white,[36,-5,46,0,36,5],ink,2)
 }else if(k==='shield'){
  poly(gold,[0,2,19,-5,38,1,35,19,20,32,4,20])
  poly(cloth,[6,5,19,1,32,5,30,16,20,25,10,17],null)
  poly(white,[19,4,26,12,19,20,13,12],null)
 }else if(k==='flag'){
  stroke(ink,7,25,23,29,-19)
  oval(29,-20,11,11,white,ink)
  stroke('#c13f2a',4,29,-26,29,-14);stroke('#c13f2a',4,23,-20,35,-20)
 }else{
  stroke(ink,7,18,26,32,-24);stroke('#ce8849',3,18,26,32,-24)
  if(k==='spear')poly(white,[25,-22,38,-46,39,-21,30,-14])
  else if(k==='brute')poly(steel,[17,-32,45,-24,40,-6,12,-13])
  else poly(white,[20,0,31,-33,41,-38,39,-21,29,3])
  stroke(gold,5,16,-2,34,4)
  oval(22,10,6,6,'#a96a43',ink)
 }
 c.restore()
}
export function portrait(canvas,u){
 c=canvas.getContext('2d');c.setTransform(canvas.width/100,0,0,canvas.height/100,0,0)
 c.clearRect(0,0,100,100);c.translate(0,6);figure(u)
}
function tile(p,fn){
 c.save();c.translate(p%10*100,Math.floor(p/10)*100);fn();c.restore()
}
function tint(color,alpha,inset){
 rect(1,1,98,98,color+alpha)
 c.lineWidth=3;c.strokeStyle=color;c.strokeRect(inset,inset,100-2*inset,100-2*inset)
}
export function paint(canvas,s){
 c=canvas.getContext('2d');c.setTransform(1.6,0,0,1.6,0,0)
 const u=s.selected,active=s.phase==='player'&&u?.hp&&!u.acted
 const moves=active&&!u.moved?paths(s,u):new Map(),danger=s.threat?threats(s):new Set()
 for(const p of tiles)tile(p,()=>{
  landscape(s,p)
  if(s.map[p]==='w')return
  if(danger.has(p))tint(colors.threat,'55',2)
  if(moves.has(p)){tint(colors.move,'73',3);oval(50,50,6,6,'#065969bb',white,1)}
  if(active&&inRange(s,u,p)){
   if(!moves.has(p))tint(colors.attack,'55',4)
   else oval(50,50,11,11,'#0000','#ffab19',4)
  }
  if(s.target?.p===p)tint('#ff4f30','95',3)
 })
 for(const v of s.units.filter(v=>v.hp))tile(v.p,()=>{
  if(v===u||v===s.target||v===s.active){
   const color=v.enemy?'#ff5237':'#fff176'
   c.lineWidth=6;c.strokeStyle=ink;c.strokeRect(3,3,94,94)
   c.lineWidth=4;c.strokeStyle=color;c.strokeRect(3,3,94,94)
   if(!v.enemy)rect(6,6,88,88,'#fff67c66')
  }
  figure(v)
  rect(9,82,82,14,ink)
  rect(12,85,76*v.hp/v.max,8,v.enemy?'#ff674b':'#4aeec4')
  for(let j=4;j<v.max;j+=4)rect(12+76*j/v.max,85,2,8,ink)
  if(v.acted)label('✓',14,25,23,white)
  if(v.armor||v.buff)label('↑',84,25,24,gold)
 })
 if(s.hover!=null)tile(s.hover,()=>{c.lineWidth=3;c.strokeStyle=white;c.strokeRect(2,2,96,96)})
 for(const e of s.fixed?[s.fixed]:s.effects||[])tile(e.p,()=>label(e.text,50,24-(e.lift||0),32,e.text.startsWith('+')?'#92ffba':white))
}
