'use strict';
// v0.10 · Ses, efekt ve "Vapurdaki Mektup" hikâyesi. Mevcut oyun kodunu değiştirmez.
(()=>{
let ctx,last=0,pos='',gull=0;
const on=()=>s.effects!==false,calm=()=>s.motion===false||matchMedia('(prefers-reduced-motion: reduce)').matches;
function tone(f,at=0,len=.12,vol=.06,end=f){
 if(!ctx||!on())return;
 const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+at;
 o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+len);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);
 o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+len);
}
addEventListener('pointerdown',()=>{const A=window.AudioContext||window.webkitAudioContext;if(A){ctx||=new A;ctx.resume()}});
addEventListener('click',e=>{if(e.target.closest('#nav button'))tone(520,0,.07,.04,700)});

window.jParty=party;
function party(n){
 [523,659,784,1047].forEach((f,i)=>tone(f,i*.08,.2));
 const tip=document.createElement('div');tip.className='jGain';tip.textContent=typeof n==='string'?n:'+'+n+' Lingocoin';document.body.append(tip);setTimeout(()=>tip.remove(),1600);
 if(calm())return;
 for(let i=0;i<36;i++){
  const c=document.createElement('i');c.className='jBit';
  c.style.cssText=`--x:${Math.random()*320-160}px;--y:${-Math.random()*260-60}px;background:${['#ff8756','#ffd376','#71d9bb','#8fb8ff'][i%4]}`;
  document.body.append(c);setTimeout(()=>c.remove(),1300);
 }
}

// Sahneler: [anlatım, İngilizce replik, Türkçesi, [[cevap, Türkçesi, sonraki sahne]]]
const scenes=[
 ['Vapurda yerde bir mektup buldun. Yaşlı bir adam yaklaşıyor.','Excuse me, is that my letter?','Affedersin, o benim mektubum mu?',[['Yes, here you are.','Evet, buyurun.',1],['What does it say?','Ne yazıyor?',2]]],
 ['Adam mektubu görünce gülümsüyor.','Thank you! Can you read it to me?','Teşekkürler! Bana okuyabilir misin?',[['Sure, I can.','Tabii, okurum.',3],['Sorry, I am getting off.','Üzgünüm, iniyorum.',5]]],
 ['Adam bir an duraksıyor.','I can’t find my glasses. Can you help me?','Gözlüğümü bulamıyorum. Yardım eder misin?',[['Of course. Where are they?','Elbette. Nerede olabilir?',4],['Here is your letter.','Mektubunuz burada.',1]]],
 ['Son: Müjde. Mektup kızından.','She is coming to Istanbul tomorrow!','Yarın İstanbul’a geliyor!',[]],
 ['Son: Gözlük hep yanındaymış.','Oh! They are on my head!','A! Başımın üstündeymiş!',[]],
 ['Son: Vapur iskeleye yanaştı.','No problem. Have a nice day.','Sorun değil. İyi günler.',[]]
];
const key='lingoverse-mektup';
const seen=()=>{try{return JSON.parse(localStorage.getItem(key))||[]}catch{return[]}};
function say(t){if(!window.speechSynthesis||!on())return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.9;speechSynthesis.speak(u)}
function scene(i){
 const [tr,en,mean,ways]=scenes[i];let found=seen();
 if(!ways.length&&!found.includes(i)){found=[...found,i];try{localStorage.setItem(key,JSON.stringify(found))}catch{}party0();reward('hikaye')}
 openModal('Vapurdaki Mektup',`<p>${tr}</p><button class="jLine" data-say="${i}"><b lang="en">${en}</b><small>${mean}</small><span>Dinle</span></button>
 ${ways.map(([a,b,n])=>`<button class="secondary wide jWay" data-j="${n}"><b lang="en">${a}</b><small>${b}</small></button>`).join('')}
 ${ways.length?'':`<p>Bulduğun son: ${found.length} / 3</p><button class="primary wide" data-j="0">Başka bir yol dene</button>`}`);
 say(en);
}
const party0=()=>[523,784,1047].forEach((f,i)=>tone(f,i*.1,.25));
addEventListener('click',e=>{
 const w=e.target.closest('[data-j]'),l=e.target.closest('[data-say]');
 if(w)scene(Number(w.dataset.j));else if(l)say(scenes[l.dataset.say][1]);
});

const fab=document.createElement('button');
fab.className='jFab';fab.dataset.j='0';fab.textContent='✉ Kısa hikâye: Vapurdaki Mektup';

addEventListener('DOMContentLoaded',()=>{
 last=coins();
 setInterval(()=>{
  const now=coins();if(now>last)party(now-last);last=now;
  const plan=document.querySelector('.dayPlan');if(view==='city'&&plan&&fab.parentNode!==plan)plan.append(fab);
  if(view!=='street'){pos='';return}
  const p=s.street?s.street.x+','+s.street.y:'';
  if(pos&&p!==pos)tone(150,0,.06,.05,70);
  pos=p;
  if(++gull%45===0){tone(1400,0,.18,.025,900);tone(1500,.25,.2,.02,950)}
 },280);
});
})();
