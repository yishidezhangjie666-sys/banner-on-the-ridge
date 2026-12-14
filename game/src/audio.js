let ctx,bus
export let muted=false
export function unlock(){
 if(ctx){ctx.resume();return}
 ctx=new AudioContext()
 bus=ctx.createGain()
 bus.connect(ctx.destination)
 bus.gain.value=muted?0:.15
 const noise=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate)
 const data=noise.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()-.5
 const wind=ctx.createBufferSource(),filter=ctx.createBiquadFilter()
 wind.buffer=noise
 wind.loop=true
 filter.frequency.value=350
 wind.connect(filter).connect(bus)
 wind.start()
}
export function mute(){muted=!muted;if(bus)bus.gain.value=muted?0:.15}
const notes={select:[660],step:[115],hit:[140,60],arrow:[1200,550,210],block:[430,864],heal:[440,554,660,880],down:[330,220,110],horn:[196,294,392]}
export function sound(key){
 if(!ctx||muted)return
 notes[key].forEach((f,i)=>{
  const o=ctx.createOscillator(),g=ctx.createGain()
  const long=['horn','heal','down'].includes(key)
  const t=ctx.currentTime+i*(long?.11:.032)
  o.type=['hit','step','block'].includes(key)?'sawtooth':'triangle'
  o.frequency.value=f
  o.connect(g).connect(bus)
  g.gain.setValueAtTime(.42,t)
  g.gain.exponentialRampToValueAtTime(.001,t+(long?.55:.14))
  o.start(t);o.stop(t+.6)
 })
}
