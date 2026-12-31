'use strict';
const player=new Audio(),water=new Audio(),mine=new Audio();
water.loop=true;
let playing='',serial=0,amb=false,taking=false,replaying=false,studioKey='',rec=null,stream=null,url='',tick,limit,session=0;
const recorderSupport=()=>Boolean(window.isSecureContext&&navigator.mediaDevices?.getUserMedia&&window.MediaRecorder&&document.featurePolicy?.allowsFeature?.('microphone')!==false);
function volume(){water.volume=playing==='fragman'||taking||replaying?0:playing ? .12 : .41}
function syncSound(){
 volume();
 document.querySelectorAll('[data-track]').forEach(el=>{
  const active=playing===el.dataset.track;
  el.classList.toggle('playing',active);
  if(el.classList.contains('sound'))el.setAttribute('aria-pressed',String(active));
  if(el.classList.contains('trailer'))el.querySelector('span').textContent=playing==='fragman'?'Fragmanı durdur':'Fragmanı dinle';
 });
 document.querySelectorAll('[data-action="ambient"]').forEach(el=>{el.setAttribute('aria-pressed',amb);el.title=amb?'Vapur sesini kapat':'Vapur sesini aç'});
 document.querySelectorAll('.bars').forEach(el=>el.style.setProperty('--at','0%'));
}
function toggleWater(){
 amb=!amb;syncSound();
 if(!amb){water.pause();return}
 if(!water.getAttribute('src'))water.src='assets/iskele.mp3';
 water.play().catch(e=>{if(e.name!=='AbortError'){amb=false;syncSound();toast('Vapur sesi açılamadı.')}});
}
function stopAudio(){
 serial++;player.pause();mine.pause();replaying=false;playing='';syncSound();
 if($('selfListen'))$('selfListen').textContent='Kendini dinle';
}
// Bunlar Defterim'deki kelimelerden bağımsız kısa diyalog kayıtlarıdır.
const hasClip=k=>recordings.has(k)||/^(?:letter[0-5]|parcel[0-7]|prompt[0-4])$/.test(k);
function say(k,rate=s.speed){
 const song=/^song[0-2]$/.test(k);
 if(taking||(!hasClip(k)&&k!=='fragman'&&!song))return;
 quiet();stopAudio();
 const seq=serial;
 const lessonListen=view==='lesson'&&unit().pos===3&&cue()===k&&!$('modal').open;
 const mystery=view==='tape'&&!$('modal').open;
 const fail=()=>{
  if(seq!==serial)return;
  stopAudio();
  if(lessonListen){showTr=true;unit().usedText=true;render()}
  if(mystery){tapeText=true;render()}
  if(view==='explore'&&xRound&&xQ(xRound.n)===k){xRound.show=true;render()}
  if(view==='mission'&&task){task.show=true;render()}
  if(quiz?.kind==='listen'&&!quiz.guess){quiz.reveal=true;askQuiz()}
  toast(song?'Parça açılamadı.':'Kayıt açılamadı. Metinle devam edebilirsin.');
 };
 player.src=iskeleClips[k] || (song||/^(emma|jack|arthur)\d$|^walk[QA]\d{1,2}$/.test(k)?'city/':'assets/')+k+'.mp3';player.playbackRate=k==='fragman'||song?1:rate;player.preservesPitch=true;
 player.onended=()=>{if(seq===serial){playing='';syncSound()}};
 player.onerror=fail;playing=k;syncSound();
 player.play().then(()=>{
  if(seq!==serial)return;
  if(lessonListen)heard=true;
  if(view==='explore'&&xRound&&xQ(xRound.n)===k)xRound.heard=true;
  if(mystery)tapeHeard=true;
  if(quiz)quiz.played=true;
  const frame=()=>{
   if(serial!==seq||playing!==k)return;
   document.querySelectorAll('.playing .bars').forEach(b=>b.style.setProperty('--at',100*player.currentTime/(player.duration||1)+'%'));
   requestAnimationFrame(frame);
  };
  frame();
 }).catch(fail);
}
function speaker(k,label='Dinle'){
 return hasClip(k)?`<button type="button" class="circle sound" data-action="audio" data-key="${k}" data-track="${k}" title="${label}" aria-label="${label}">${icon('sound',20)}${icon('stop',16)}</button>`:'';
}
function wave(k){
 if(!waveData[k])return '';
 const [length,...a]=waveData[k];
 return `<button class="wave" aria-label="Kaydı dinle" data-action="audio" data-key="${k}" data-track="${k}"><span>${icon('play',17)}${icon('stop',16)}</span><span class="bars">${a.map((v,i)=>`<i style="height:${Math.max(9,v)}%;--i:${i}"></i>`).join('')}</span><small>0:0${Math.ceil(length)}</small></button>`;
}
function clearTake(){
 session++;clearTimeout(limit);clearInterval(tick);
 if(rec?.state==='recording')rec.stop();
 stream?.getTracks().forEach(t=>t.stop());stream=rec=null;
 if(url)URL.revokeObjectURL(url);
 mine.pause();mine.removeAttribute('src');url='';taking=replaying=false;volume();
}
function studio(k,info=''){
 studioKey=k;const p=phrases[absKey(k)],supported=recorderSupport();
 openModal('Ses provası',`<div class="studio"><div class="kicker">${waveData[k]?'DİNLE VE TEKRARLA':'YÜKSEK SESLE OKU'}</div><h2 lang="en">${p[0]}</h2><p>${p[1]}</p>
 ${taking?'':wave(k)}
 ${info?`<p role="status">${info}</p>`:''}
 ${supported?`<button class="wide take ${taking?'recording':''}" data-action="record">${icon(taking?'stop':'mic',20)}<span id="recLabel">${taking?'Durdur · 0 sn':url?'Yeniden kaydet':'Sesimi kaydet'}</span></button>`:''}
 ${url?'<button class="primary wide" id="selfListen" data-action="mine">Kendini dinle</button>':''}
 <p class="noteText">${supported?'En fazla 8 saniye kaydedebilirsin. Sesin cihazında kalır ve bu pencereyi kapattığında silinir.':'Mikrofon bu tarayıcıda kullanılamıyor. İfadeyi yüksek sesle tekrarlayabilirsin.'}</p>
 ${waveData[k]&&!taking?`<button class="link" data-action="slow" data-key="${k}">${icon('listen',17)} Yavaş dinle</button>`:''}
 ${taking?'':'<button class="secondary wide" data-action="newStudio">Başka bir replik</button>'}</div>`);
}
async function take(){
 if(taking){if(rec?.state==='recording')rec.stop();return}
 stopAudio();clearTake();const my=session;
 if(!recorderSupport())return studio(studioKey);
 try{
  $('recLabel').textContent='İzin bekleniyor…';
  $('recLabel').closest('button').disabled=true;
  const input=await navigator.mediaDevices.getUserMedia({audio:true});
  if(session!==my||!$('modal').open||document.hidden){
   input.getTracks().forEach(t=>t.stop());
   if(session===my&&$('modal').open)studio(studioKey,'Prova duraklatıldı. Tekrar kaydedebilirsin.');
   return;
  }
  stopAudio();
  stream=input;const r=new MediaRecorder(input),parts=[];rec=r;
  r.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
  r.onstop=()=>{
   input.getTracks().forEach(t=>t.stop());
   if(session!==my||!$('modal').open)return;
   clearInterval(tick);clearTimeout(limit);taking=false;volume();
   if(!parts.length)return studio(studioKey,'Ses alınamadı.');
   url=URL.createObjectURL(new Blob(parts,{type:r.mimeType||parts[0].type}));mine.src=url;studio(studioKey);
  };
  r.start();taking=true;volume();studio(studioKey);
  const t=Date.now();
  tick=setInterval(()=>{if($('recLabel'))$('recLabel').textContent=`Durdur · ${Math.floor((Date.now()-t)/1000)} sn`},250);
  limit=setTimeout(()=>{if(r.state==='recording')r.stop()},8000);
 }catch{if(session===my&&$('modal').open){clearTake();studio(studioKey,'Mikrofona erişilemedi. Kaydetmeden de tekrar edebilirsin.')}}
}
function listenMine(){
 if(replaying)return stopAudio();
 stopAudio();const seq=serial;
 replaying=true;mine.currentTime=0;volume();$('selfListen').textContent='Durdur';
 mine.onended=()=>{if(seq===serial)stopAudio()};
 mine.play().catch(()=>{if(serial===seq){stopAudio();studio(studioKey,'Bu kayıt açılamadı. Yeniden deneyebilirsin.')}});
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(rec?.state==='recording')rec.stop();if(typeof stopMix==='function')stopMix();if(amb)toggleWater();stopAudio()}});
window.addEventListener('pagehide',clearTake);
