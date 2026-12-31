'use strict';
// İlk ziyaret, önerilen görev ve günlük çalışma planı.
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

function cityNote(){
 const [text,key]=istanbulNotes[day()%istanbulNotes.length],ph=key&&phrases[key];
 return `<section class="card cityNote"><span class="noteIcon">${icon('pin',22)}</span>
  <div class="noteBody"><span class="kicker">BUGÜN İSTANBUL’DA</span><p class="noteFact">${text}</p>
  ${ph?`<div class="noteWord"><span lang="en">${ph[0]}</span><small lang="tr">${ph[1]}</small>${recordings.has(key)?speaker(key,'İfadeyi dinle'):''}</div>`:''}<button class="link" data-action="world">${icon('map',17)} İstanbul haritası</button></div></section>`;
}

// Use a single recommendation on the home page and in the optional help.
// The navigation tab always opens the street for free movement.
function recommendation(){
 const n=next9(),saved=s.street.pending[0];
 if(n===undefined)return {
  where:'İstanbul',meta:'12 / 12 görev',title:'İstanbul’u',accent:'keşfettin!',
  text:'Tüm sokak görevlerini tamamladın. Üç kısa soruyla öğrendiklerini hatırla.',button:'Tekrar yap'
 };
 const job=streetJobs[n],where=districts[jobArea(n)].name;
 if(!saved&&n===0&&!total9())return {
  n,where,meta:'Başlangıç · 3 adım',title:'İstanbul’da',accent:'İngilizce öğren.',
  text:'İskele Kafe’de bir kahve sipariş et. Baristayı dinle ve İngilizce cevabını seç.',button:'İlk göreve başla'
 };
 return {n,where,meta:saved?`Adım ${saved.step+1} / ${job.steps.length}`:job.steps.length+' adım',
  title:saved?'Kaldığın yer':'Sıradaki görev',accent:job.name,
  text:job.goal+'.',button:saved?'Devam et':'Göreve başla'};
}
function beginRecommended(){
 const {n}=recommendation();
 if(n===undefined){startQuiz('quiz');return}
 closeDialogQuietly();
 if(view!=='street')handle('street');
 goto9(n);
}
function missionIntro(){
 const r=recommendation();
 return `<div class="cityIntro">
 <div class="routeHint">${icon('pin',17)} ${r.where} <i></i> ${r.meta}</div>
 <h1>${r.title} <em>${r.accent}</em></h1>
 <p>${r.text}</p>
 <div class="launchRow">
  <button class="primary" data-action="guided">${r.button} ${icon('arrow9',21)}</button>
  <button class="link" data-action="intro" aria-haspopup="dialog">${icon('info9',18)} Nasıl oynanır?</button>
 </div></div>`;
}
function openIntro(){
 s.introSeen=true;save();
 const r=recommendation();
 openModal('Nasıl oynanır?',`<ol class="introSteps">
  <li>${icon('compass',24)}<div><b>Göreve git</b><p>Ana sayfadaki turuncu düğmeye dokun. Karakterin seni konuşmaya götürür.</p></div></li>
  <li>${icon('chat',24)}<div><b>İngilizce cevap ver</b><p>Bir cevap seç ya da sözcükleri sırayla diz. Takılırsan “Türkçe” veya “İpucu” düğmesini kullan.</p></div></li>
  <li>${icon('streets',24)}<div><b>İstediğin gibi gez</b><p>Açık Dünya’da bir kişiye ya da kapıya dokun. İki farklı ana görevi bitirince Çarşı açılır.</p></div></li>
 </ol><button class="primary wide" data-action="guided">${r.button} ${icon('arrow9',19)}</button>`);
 $('modal').className='introModal';
}
function openDirectory(){
 const items=[
  ['words','book','Defterim','Kaydettiğin kelimeler ve cümleler'],
  ['world','map','Harita ve pasaport','Yeni duraklar keşfet, damga topla'],
  ['room','room','Odam','Kazandığın jetonlarla odanı düzenle'],
  ['stories','album','Sokak hikâyeleri','Bir karakter seç, hikâyenin sonunu değiştir'],
  ['stats','graph','İlerlemem','Hedefler, dersler ve tekrarlar'],
  ['settings','settings','Ayarlar','Ses, animasyon ve yedekleme'],
  ['intro','info9','Nasıl oynanır?','Üç adımda öğren']
 ];
 openModal('Menü',`<div class="menuList">${items.map(([to,ic,title,detail])=>`<button data-action="directory-go" data-key="${to}">
  <span>${icon(ic,21)}</span><span>${title}<small>${detail}</small></span>${icon('forward',17)}
 </button>`).join('')}</div>`);
 $('modal').className='directoryPanel';
}
function openStories(){
 openModal('Sokak hikâyeleri',`<p>Konuşmak istediğin kişiyi seç. Verdiğin cevaplar hikâyenin sonunu değiştirir.</p>
 <div class="castGrid">${cast.map(personTile).join('')}</div>
 <button class="link wide" data-action="memories">${icon('album',18)} Anılarım · ${endingCount()}/18</button>`);
 $('modal').className='storyPicker';
}
function planCard(){
 if(!s.street.done.length)return '<p class="dayLock">'+icon('lock',16)+' İlk görevini bitirince günün planı açılır.</p>';
 const p=planToday(),i=timeNow(),person=sceneTarget();
 const list=[
  ['lesson','street','compass','Açık Dünya','Sokaklarda gez ve konuş','streets/'+districts[s.street.area].file+'.webp'],
  ['story','stories','chat','Sokak hikâyeleri','Hikâyenin sonunu sen seç','city/friend'+person+'.webp'],
  ['task','task','listen','Dinle ve seç','Üç kısa soruyu yanıtla','assets/bolum8.webp']
 ];
 const count=list.filter(([key])=>p[key]).length;
 return `<section class="dayPlan" aria-labelledby="planTitle">
 <div class="between dayTop"><h2 id="planTitle">Günün planı</h2>
 <div class="dayScore" role="group" aria-label="${count} etkinlik tamamlandı. Üçü bitince 10 Lingocoin.">
  <span aria-hidden="true">${list.map((_,j)=>`<i class="${j<count?'filled':''}"></i>`).join('')}</span>
  <b>${count===3?'Tamamlandı':count+' / 3'}</b> ${money('+10')}
 </div></div>
 <div class="dayOptions">${list.map(([key,action,ic,label,sub,img])=>`<button class="dayStop day-${key} ${p[key]?'done':''}" data-action="${action}"${key==='task'?' data-key="'+i+'"':''}>
  <img src="${img}" alt="">${key==='lesson'?traveler9(s.street.look,true):''}
  <span class="stopMark">${icon(p[key]?'check':ic,21)}</span>
  <span class="stopText"><b>${label}</b><small>${p[key]?'Bugün tamamlandı':sub}</small></span>
  <span class="stopArrow">${icon('arrow9',19)}</span>
 </button>`).join('')}</div></section>`;
}
