import {tiles,paths,distance,inRange} from './board.js'
import {preview} from './combat.js'
export function threats(s){
 const danger=new Set()
 for(const u of s.units.filter(u=>u.enemy&&u.hp))
  for(const p of paths(s,u).keys())
   for(const q of tiles)if(inRange(s,u,q,p))danger.add(q)
 return danger
}
export function decide(s,u){
 const routes=paths(s,u,80)
 let best={score:-Infinity}
 for(const target of s.units.filter(v=>!v.enemy&&v.hp)){
  for(const [p,path] of routes){
   if(!inRange(s,u,target.p,p))continue
   const reachable=path.length<=u.mv
   const route=path.slice(0,u.mv),end=route.at(-1)??u.p
   const view=preview(s,{...u,p},target)
   const safety=({f:2,h:2,c:3}[s.map[end]]||0)
   const score=(reachable?100+view.low*2+(target.hp<=view.low?15:0)-Number(view.counter)*3: -path.length*6)
    +safety+ (u.min===2?distance(p,target.p):0)-target.hp/target.max*5+s.random()
   if(score>best.score)best={score,route,target:reachable?target:null}
  }
 }
 return best.route?best:{route:[]}
}
