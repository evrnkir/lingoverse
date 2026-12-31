'use strict';
// v0.11 · Açık dünya hikâyesi: Kayıp Mektup (Kadıköy)
(()=>{
const key='lingoverse-gorev';
// [x, y, simge, görev, anlatım, İngilizce replik, Türkçesi, doğru cevap, yanlış cevap]
const steps=[
 [260,890,'✉','Rıhtımdaki mektubu al','Yerde bir mektup var. Üstünde bir isim yazıyor.','This letter is for Mr. Demir.','Bu mektup Bay Demir için.','I will find him.','Goodbye, letter.'],
 [640,930,'💬','Büfeciye Bay Demir’i sor','Büfeci gülümsüyor. Ona ne sorarsın?','Hello! Can I help you?','Merhaba! Yardım edebilir miyim?','Where is Mr. Demir?','What time is it?'],
 [900,860,'👴','Mektubu Bay Demir’e ver','Vapurun yanında Bay Demir bekliyor.','Is that my letter?','O benim mektubum mu?','Yes, here you are.','No, thank you.'],
 [300,900,'🧣','Kızına mavi bir atkı al','Bay Demir kızına hediye istiyor: mavi bir atkı.','What would you like?','Ne istersiniz?','The blue scarf, please.','The red scarf, please.'],
 [620,930,'💰','Fiyatını sor','Atkıyı beğendin. Fiyatını öğren.','Here you are.','Buyurun.','How much is it?','What time is it?'],
 [830,870,'👴','Hediyeyi Bay Demir’e ver','Bay Demir Çarşı’da seni bekliyor.','Did you find a scarf?','Bir atkı buldun mu?','Yes, here it is.','Yes, I am.']
];
let n=0;try{n=Math.min(6,Math.max(0,Number(localStorage.getItem(key))||0))}catch{}
const store=()=>{try{localStorage.setItem(key,n)}catch{}};
const bar=document.createElement('div'),mark=document.createElement('button');
bar.className='qBar';mark.className='qMark';
[bar,mark].forEach(el=>['pointerdown','pointerup','click'].forEach(t=>el.addEventListener(t,e=>e.stopPropagation())));
let active=false;
const near=()=>{const [x,y]=steps[n],g=game9||s.street;return Math.hypot(g.x-x,(g.y-y)*.38)<70};

function audioLine(i,en,tr){
 return `<div class="mPrompt audioLine"><div><b lang="en">${en}</b><small>${tr}</small></div>${speaker('parcel'+i,'Repliği dinle')}</div>`;
}
function playStep(i){stopAudio();if(s.auto)say('parcel'+i)}
function talk(){
 const [,,,,story,en,tr,good,bad]=steps[n],ways=[[good,1],[bad,0]];
 if(Math.random()<.5)ways.reverse();
 openModal('Kayıp Mektup',`<p>${story}</p>${audioLine(n,en,tr)}${ways.map(([a,ok])=>`<button class="secondary wide" data-q="${ok}" lang="en">${a}</button>`).join('')}<p id="qNote" role="status"></p>`);
 playStep(n);
 $('modal').querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{
  if(b.dataset.q!=='1'){$('qNote').textContent='Bu cevap duruma uymuyor. Bir daha dene.';return}
  n++;store();
  if(n===2){
   openModal('Büfecinin ipucu',audioLine(6,'He is near the ferry.','Vapurun yanında.')+'<button class="primary wide" data-action="close">Sokağa dön</button>');
   playStep(6);return;
  }
  if(n!==3&&n!==6){$('modal').close();return}
  openModal('Görev tamamlandı',audioLine(7,'Thank you! My daughter is coming!','Teşekkürler! Kızım geliyor!'));
  playStep(7);active=false;reward(n===3?'mektup':'hediye');
 });
}
function act(){
 if(n>=6){n=0;store();return}
 if(near())talk();else walkTo9(steps[n][0],steps[n][1]);
}
mark.onclick=act;
bar.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(!active)active=true;else if(b.classList.contains('qClose'))active=false;else act()};

setInterval(()=>{
 const eye=$('eye9'),stage=$('stage9');
 document.body.classList.toggle('qOn',view==='street'&&active);
 if(view!=='street'||!eye||!stage)return;
 if(!s.street.done.length||n>=6){active=false;bar.remove();mark.remove();return}
 if(bar.parentNode!==eye)eye.append(bar);
 const chapter=n<3?0:1,here=s.street.area===chapter,done=n>=6;
 let title=chapter?'Yeni bölüm Çarşı’da (2 ana görevle açılır)':'Görev Kadıköy’de seni bekliyor',label='';
 if(done){title='Mektup ve hediye tamam ✓';label='Tekrar oyna'}
 else if(here){
  const x=steps[n][0],px=(game9||s.street).x,close=near();
  title=steps[n][3]+(close?'':x<px?' · ← solda':' · sağda →');label=close?'Konuş':'Oraya git';
 }
 const html=!active?`<button>${chapter?'🧣':'✉'} Yan görev</button>`:`<button class="qClose" aria-label="Yan görevi kapat">✕</button><span><small>${chapter?'HEDİYE':'KAYIP MEKTUP'}${done?'':' · '+(n%3+1)+' / 3'}</small><b>${title}</b></span>${label?`<button>${label}</button>`:''}`;
 if(bar.dataset.html!==html){bar.dataset.html=html;bar.innerHTML=html}
 bar.classList.toggle('qMini',!active);
 if(!active||!here){mark.remove();return}
 const [x,y,sign]=steps[n];
 if(mark.parentNode!==stage)stage.append(mark);
 if(mark.textContent!==sign){mark.textContent=sign;mark.setAttribute('aria-label',steps[n][3])}
 mark.style.left=x/10+'%';mark.style.top=y/10+'%';
},250);
})();
