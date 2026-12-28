
'use strict';
let context, soundBus;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
function quiet(){
 if(soundBus){
  soundBus.gain.setTargetAtTime(.00001,context.currentTime,.01);
  soundBus=null;
 }
}
function soundEffect(kind){
 if(!s.effects||(!player.paused&&kind==='pick'))return;
 try{
  const Engine=window.AudioContext||window.webkitAudioContext;
  if(!Engine)return;
  if(!context||context.state==='closed')context=new Engine();
  if(context.state!=='running')context.resume().catch(()=>{});
  quiet();
  soundBus=context.createGain();soundBus.connect(context.destination);
  const motifs={pick:[[0,540,680,.08,.038]],miss:[[0,370,311,.16,.1],[.12,277,220,.24,.1]],hit:[[0,659,659,.26,.08],[.09,988,988,.33,.08]],finish:[[0,523,523,.3,.07],[.09,659,659,.3,.07],[.18,784,784,.35,.07],[.3,1047,1047,.5,.07]]};
  const start=context.currentTime+.005;
  for(const [delay,f,to,d,vol] of motifs[kind]){
    const o=context.createOscillator(),g=context.createGain(),t=start+delay;
    o.type=kind==='miss'?'triangle':'sine';
    o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+d*.74);
    g.gain.setValueAtTime(.00001,t);g.gain.linearRampToValueAtTime(vol,t+.011);g.gain.exponentialRampToValueAtTime(.00001,t+d);
    o.connect(g);g.connect(soundBus);o.start(t);o.stop(t+d+.01);o.onended=()=>{o.disconnect();g.disconnect()};
  }
 }catch{}
}
function react(kind,el=$('app')){
 if(kind!=='pick')stopAudio();
 soundEffect(kind);
 if(!el||reduce.matches||!s.motion)return;
 el.classList.add('fx-'+kind);
 if(kind==='hit'||kind==='finish'){
  const big=kind==='finish'||Boolean(el.querySelector('.goal-hit'));
  const target=el.querySelector('.reward,.badge-symbol,.result-top,.score');
  if(!target)return;
  const parts=document.createElement('span');parts.className='sparkles';parts.setAttribute('aria-hidden','true');
  const n=big?35:9;
  for(let i=0;i<n;i++){
   const p=document.createElement('i'),angle=i/n*2*Math.PI;
   const r=big?65+Math.random()*155:24+Math.random()*13;
   const dx=Math.cos(angle)*r,dy=big?-50-Math.random()*100:Math.sin(angle)*r;
   p.style.cssText=`--dx:${dx}px;--dy:${dy}px;--end:${big?90+Math.random()*100:dy+11}px;animation-delay:${Math.random()*(big?230:60)}ms;background:${['#ffb621','#7254f1','#28bf97','#ff8066','#68a7ff'][i%5]}`;
   parts.append(p);
  }
  target.append(parts);
  setTimeout(()=>parts.remove(),1700);
 }
}

