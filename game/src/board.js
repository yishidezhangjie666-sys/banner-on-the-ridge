export const tiles=Array.from({length:80},(_,i)=>i)
export const distance=(a,b)=>Math.abs(a%10-b%10)+Math.abs(Math.floor(a/10)-Math.floor(b/10))
export const at=(s,p)=>s.units.find(u=>u.hp>0&&u.p===p)
export const neighbors=p=>[p-10,p+10,p-1,p+1].filter(q=>q>=0&&q<80&&distance(p,q)===1)
export function paths(s,u,max=u.mv){
 const routes=new Map([[u.p,[]]])
 for(const [p,path] of routes){
  if(path.length>=max) continue
  for(const q of neighbors(p))
   if(!routes.has(q)&&s.map[q]!=='w'&&!at(s,q)) routes.set(q,[...path,q])
 }
 return routes
}
export function inRange(s,u,to,from=u.p){
 const d=distance(from,to)
 if(d<u.min||d>u.range+Number(u.min===2&&s.map[from]==='h')) return false
 if(u.min===1)return true
 const dx=to%10-from%10,dy=Math.floor(to/10)-Math.floor(from/10)
 const steps=Math.max(Math.abs(dx),Math.abs(dy))
 for(let i=1;i<steps;i++){
  const p=Math.round(from%10+dx*i/steps)+10*Math.round(Math.floor(from/10)+dy*i/steps)
  if(s.map[p]==='f')return false
 }
 return true
}
