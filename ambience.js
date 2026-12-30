import sources from './sound-data.js'

// Crossfade away the encoder padding and close each field with equal power.
// A single looping sample per bed keeps the seam on the audio clock.
function loopBuffer(ac,src){
 const rate=src.sampleRate,skip=Math.round(.17*rate),over=Math.round(rate*1.55)
 const n=src.length-2*skip-over,out=ac.createBuffer(src.numberOfChannels,n,rate)
 for(let c=0;c<src.numberOfChannels;c++){
  const a=src.getChannelData(c),b=out.getChannelData(c)
  b.set(a.subarray(skip+over,skip+over+n))
  for(let j=0;j<over;j++){
    const theta=Math.PI*.5*j/(over-1)
    b[n-over+j]=b[n-over+j]*Math.cos(theta)+a[skip+j]*Math.sin(theta)
  }
 }
 return out
}
export function soundstage(button,icon){
 let ac,bus,rest,enabled=false,init,last=-5,beds={},motor,now=0,failed=false,voices=[],horn,nextHorn=0
 function show(){
  button.innerHTML=icon(enabled?'loud':'quiet')+'<span>'+(enabled?'声音开':'听城市')+'</span>'
  button.setAttribute('aria-pressed',enabled)
  button.title=failed?'声音暂不可用，点击重试':enabled?'关闭城市声音 (M)':'开启城市声音 (M)'
  button.setAttribute('aria-label',button.title.split(' (')[0])
 }
 function fade(node,v,t=.28){
  node.cancelScheduledValues(now)
  node.setTargetAtTime(v,now,t)
 }
 async function make(){
  bus=ac.createGain();bus.gain.value=0
  bus.connect(ac.destination)
  const limiter=ac.createDynamicsCompressor()
  limiter.threshold.value=-12;limiter.knee.value=8;limiter.ratio.value=5
  limiter.attack.value=.004;limiter.release.value=.23;limiter.connect(bus)
  function channel(buffer,offset=0){
   const input=ac.createBufferSource(),eq=ac.createBiquadFilter(),pan=ac.createStereoPanner(),fader=ac.createGain()
   input.loop=true;input.buffer=buffer
   eq.frequency.value=8500;eq.Q.value=.53;fader.gain.value=0
   input.connect(eq).connect(pan).connect(fader).connect(limiter)
   input.start(0,offset)
   return {input,fader,eq,pan}
  }
  await Promise.all(Object.entries(sources).map(async([key,b64])=>{
   const bytes=Uint8Array.from(atob(b64),c=>c.charCodeAt(0)),decoded=await ac.decodeAudioData(bytes.buffer)
   if(key==='horn'){horn={decoded,limiter};return}
   const buf=loopBuffer(ac,decoded)
   if(key==='motor')voices=[0,.32,.66].map(p=>channel(buf,p*buf.duration))
   else beds[key]=channel(buf)
  }))
  const length=ac.sampleRate*5,noise=ac.createBuffer(1,length,ac.sampleRate),x=noise.getChannelData(0)
  for(let i=0;i<length;i++)x[i]=(Math.random()-.5)*(.73+.19*Math.sin(2*Math.PI*i*13.6/ac.sampleRate))
  motor=channel(noise);motor.eq.type='bandpass';motor.eq.Q.value=1.65
  nextHorn=ac.currentTime+6.4
 }
 function volume(){
  if(!ac||!bus)return
  clearTimeout(rest)
  now=ac.currentTime
  const audible=enabled&&!document.hidden
  if(audible&&ac.state==='suspended')ac.resume().catch(()=>{})
  fade(bus.gain,audible?.91:0,.075)
  if(!audible)rest=setTimeout(()=>{if(!enabled||document.hidden)ac?.suspend().catch(()=>{})},720)
 }
 button.onclick=async()=>{
  enabled=!enabled;failed=false;show()
  try{
   if(enabled){
    clearTimeout(rest)
    ac??=new AudioContext()
    await ac.resume()
    init??=make()
    await init
    last=-5
   }
   volume()
  }catch(err){
   enabled=false;failed=true;show()
   if(ac)ac.close().catch(()=>{})
   init=ac=bus=motor=undefined;beds={};voices=[]
  }
 }
 document.addEventListener('visibilitychange',volume)
 window.addEventListener('pagehide',()=>ac?.suspend())
 window.addEventListener('pageshow',()=>{if(enabled)ac?.resume()})
 show()
 return function update({x,y,z,span,a},phase,base){
  if(!enabled||!motor||!base.ferry||document.hidden)return
  now=ac.currentTime
  if(now-last<.045)return
  last=now
  const night=Math.max(0,2*phase-1),near=1/(1+(span/126)**2),cs=Math.cos(a),sn=Math.sin(a)
  const dist=p=>Math.hypot(p.x-x,p.z-z,.66*(p.y-y))
  const side=p=>.82*Math.tanh(((p.x-x)*cs-(p.z-z)*sn)/Math.max(12,span*.34))
  function bed(ch,p,level,cut,spread=.65){
   fade(ch.pan.pan,side(p)*spread)
   fade(ch.eq.frequency,cut)
   fade(ch.fader.gain,level)
  }
  const cars=base.cars,nearest=base.crowds.reduce((p,b)=>dist(p)<dist(b)?p:b)
  const crowd=1/(1+(dist(nearest)/38)**2)
  bed(beds.people,nearest,(.38+.57*crowd*(near+.21))*(1-.49*night),4800+near*5000,.52)
  const dock={x:32,y:1,z:100},garden={x:82,y:7,z:-23}
  bed(beds.quay,dock,.102+.51*near/(1+(dist(dock)/62)**2),4300+near*5600)
  bed(beds.canopy,garden,(.045+.5*near/(1+(dist(garden)/46)**2))*(1-night),7300+near*4200)
  bed(motor,base.ferry,.003+.28*near/(1+(dist(base.ferry)/31)**2),108+near*30,1)
  // Stable, distinct emitters. The nearest car remains assigned until a
  // different one is appreciably closer, then gain and azimuth glide over.
  let taxi=null,score=Infinity
  for(const c of cars){
   c.range=dist(c)
   const cost=c.range+Math.min(c.speed*2.4,13)
   if(c.kind===1&&cost<score){taxi=c;score=cost}
  }
  const taken=new Set()
  for(let i=0;i<voices.length;i++){
   const v=voices[i];let best=null,limit=Infinity
   for(const c of cars){
    if(taken.has(c))continue
    const d=c.range*(v.src===c?.73:1)
    if(d<limit){limit=d;best=c}
   }
   if(!best)continue
   v.src=best;taken.add(best)
   const k=Math.min(1,best.speed/9.6),damp=1/(1+(best.range/19)**2)
   fade(v.input.playbackRate,(best.kind===2?.64:.79)+.35*k+i*.031,.17)
   bed(v,best,(.033+.335*near*damp)*(.55+.57*k),1240+damp*4900,1)
  }
  const focus=voices[0].src
  if(focus)bed(beds.cars,focus,(.48+.38*near/(1+(focus.range/35)**2))*(1-.27*night),4300+near*4700,.29)
  if(taxi&&now>nextHorn){
   nextHorn=now+13+Math.random()*16+13*night
   if(taxi.range<Math.max(62,span*.67)){
    const beep=ac.createBufferSource(),pan=ac.createStereoPanner(),vol=ac.createGain()
    beep.buffer=horn.decoded;beep.playbackRate.value=.89+Math.random()*.18
    pan.pan.value=side(taxi);vol.gain.value=(.31+.17*near)/(1+taxi.range/129)
    beep.connect(pan).connect(vol).connect(horn.limiter)
    beep.start(now,0,Math.random()<.5?.27:.66)
   }
  }
 }
}
