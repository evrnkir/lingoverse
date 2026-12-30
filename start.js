'use strict';
// v0.5 · İlk kullanım rehberi, günlük plan ve günün İstanbul notu.
// Ders motoru ve kayıt anahtarı değişmedi; mevcut ilerlemeler olduğu gibi açılır.

// Günün notları. Her not kısa bir İstanbul bilgisi ve isteğe bağlı bir İngilizce ifade içerir.
const istanbulNotes=[
 ['Boğaz, İstanbul’u Avrupa ve Asya yakalarına ayırır. Vapurla Kadıköy ile Karaköy arasını yaklaşık yirmi dakikada geçebilirsin.','ferry'],
 ['Simit, susamla kaplı halka biçiminde bir ekmektir. Vapurda, meydanda ve sokakta en çok tercih edilen atıştırmalıklardan biridir.','one'],
 ['Türk çayı genellikle ince belli bardakta servis edilir. Kafelerde ve esnaf lokantalarında sık sık ikram edilir.','canTea'],
 ['Kapalıçarşı, yüzyıllardır alışveriş yapılan tarihî bir çarşıdır ve içinde çok sayıda dükkân barındırır.','price'],
 ['Ayasofya 537’de tamamlandı. Yüzyıllar boyunca kilise, cami ve müze olarak kullanıldı.',null],
 ['T1 tramvayı Kabataş ile Bağcılar arasında çalışır ve Sultanahmet gibi tarihî semtlerin yanından geçer.','stop'],
 ['Kadıköy’ün Moda semti, sahil boyunca yürüyüş yapmak ve kahve içmek için sevilen bir yerdir.','canCoffee'],
 ['Çay, İstanbul’da sohbetin eşlikçisidir. Birinin çayını servis ettiğinde duyabileceğin bu ifadeyi dinle.','enjoy']
];

// Bir günlük plan üç adımdan oluşur. Her adım gün içinde bir kez işaretlenir.
const planSteps=[
 ['task','clock','Günlük görev','Bir vakit görevini bitir','planTask'],
 ['story','album','Sokak hikâyesi','Bir karakterle bir sahneyi bitir','planStory'],
 ['lesson','tape','Ders veya açık dünya','Bir ders adımını veya konuşmayı bitir','planLesson']
];

// Yeni oyuncu: henüz hiçbir ders, görev veya hikâye sonu yok.
const isNewPlayer=()=>!s.street.done.length&&s.stamps.length===0&&xp()===0&&cityData().tasks.length===0&&endingCount()===0&&!s.onAir;

function planToday(){
 const d=day();
 if(!s.plan||s.plan.d!==d)s.plan={d,task:false,story:false,lesson:false};
 return s.plan;
}

function markPlan(kind){
 const p=planToday();
 if(p[kind])return;
 p[kind]=true;
 if(p.task&&p.story&&p.lesson&&!s.planDays.includes(p.d)){
  s.planDays.push(p.d);
  save();
  react('finish');
  toast('Günün planı tamam! +10 Lingocoin');
  return;
 }
 save();
}

// Açık bir sahne varsa onu, yoksa henüz tamamlanmamış ilk karakteri seçer.
function sceneTarget(){
 const u=cityData(),open=u.scenes.findIndex(x=>x&&x.end===-1);
 if(open>=0)return open;
 const next=cast.findIndex((_,i)=>u.ends[i].length<6);
 return next<0?0:next;
}

function closeDialogQuietly(){
 if($('modal').open){skipClose=true;stopMix();clearTake();quiz=null;$('modal').close()}
}

function startFirst(){
 closeDialogQuietly();
 start(0);
}

function planTask(){openTask(timeNow())}
function planStory(){startMeet(sceneTarget())}
function planLesson(){
 if(ready()){go('radio');return}
 enter(Math.max(0,nextStop()));
}

function openIntro(){
 s.introSeen=true;save();
 openModal('Lingoverse’e hoş geldin',`<p class="introLead">Açık dünyada sokakta yürüyüp bir kapıya ya da birine dokun. Hazır olduğunda İngilizce konuşmaya başla.</p>
  <ol class="introSteps">
   <li><span>1</span><div><b>Dinle</b><p>Gerçek İngilizce replikleri dinle. Anlamakta zorlanırsan metni aç.</p></div></li>
   <li><span>2</span><div><b>Seç</b><p>Doğru cevabı bul. Yanlış seçersen ipucu al ve tekrar dene.</p></div></li>
   <li><span>3</span><div><b>Kazan</b><p>Günlük planını tamamla, serini koru ve kazandığın Lingocoin ile odanı süsle.</p></div></li>
  </ol>
  <button class="primary wide" data-action="startFirst" autofocus>${icon('play',18)} İlk dersi başlat</button>
  <button class="secondary wide" data-action="street">${icon("streets",19)} Açık dünyaya gir</button>`);
 $('modal').className='introModal';
}

// Yalnızca hiç ilerlemesi olmayan oyuncuya, ve yalnızca bir kez gösterilir.
function maybeIntro(){if(!s.introSeen&&isNewPlayer())openIntro()}

function planCard(){
 const p=planToday(),n=streak(),done=planSteps.filter(([key])=>p[key]).length;
 return `<section class="card planCard" aria-labelledby="planTitle">
  <div class="between planHead"><div><span class="kicker">BUGÜN</span><h2 id="planTitle">Günün planı</h2></div>
   <button class="link" data-action="intro">${icon('bulb',17)} Nasıl oynanır?</button></div>
  <div class="planSteps">${planSteps.map(([key,ic,title,desc,action],i)=>`<button class="planStep ${p[key]?'done':''}" data-action="${action}">
    <span class="planIcon">${p[key]?icon('check',20):icon(ic,20)}</span>
    <span class="planCopy"><small>ADIM ${i+1}</small><b>${title}</b><span>${p[key]?'Bugün tamamlandı':desc}</span></span></button>`).join('')}</div>
  <div class="between planFoot"><span>${icon('fire',18)} ${n?`${n} günlük serin var`:'Bir adım tamamlayınca serin başlar'}</span><b>${done} / 3</b></div>
 </section>`;
}

function cityNote(){
 const [text,key]=istanbulNotes[day()%istanbulNotes.length],ph=key&&phrases[key];
 return `<section class="card cityNote"><span class="noteIcon">${icon('pin',22)}</span>
  <div class="noteBody"><span class="kicker">BUGÜN İSTANBUL’DA</span><p class="noteFact">${text}</p>
  ${ph?`<div class="noteWord"><span lang="en">${ph[0]}</span><small lang="tr">${ph[1]}</small>${recordings.has(key)?speaker(key,'İfadeyi dinle'):''}</div>`:''}<button class="link" data-action="world">${icon('map',17)} İstanbul haritasını aç</button></div></section>`;
}
