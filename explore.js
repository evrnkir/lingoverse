'use strict';
// v0.6 · Keşfet: kısa okuma, bir İngilizce cümle, bir soru, bir damga.
const xModules={semt:['pin','Semtler'],mutfak:['cup','Mutfak'],tarih:['clock','Tarih'],muzik:['notes','Müzik']};
// [id, modül, başlık, metin, İngilizce, Türkçe, soru, doğru, yanlış, yanlış]
const xEntries=[
 ['kadikoy','semt','Kadıköy','Anadolu yakasında, vapur iskelesi, çarşısı ve Moda sahiliyle bilinir.','Let’s walk by the sea.','Deniz kenarında yürüyelim.','Kadıköy hangi yakada?','Anadolu','Avrupa','Adalar'],
 ['galata','semt','Galata','Galata Kulesi’nden Haliç’i, Boğaz’ı ve tarihî yarımadayı görebilirsin.','The view is beautiful.','Manzara çok güzel.','“View” ne demek?','Manzara','Bilet','Köprü'],
 ['sultanahmet','semt','Sultanahmet','Ayasofya, Sultanahmet Camii ve Topkapı Sarayı birbirine yürüme mesafesindedir.','Where is the museum?','Müze nerede?','Sultanahmet Camii’nin kaç minaresi var?','Altı','Dört','İki'],
 ['menemen','mutfak','Menemen','2 kişilik: 2 yeşil biber, 3 domates, 3 yumurta, yağ, tuz. Biberi kavur, domatesi ekleyip pişir, yumurtaları kır ve hafifçe karıştır.','I need three eggs.','Üç yumurtaya ihtiyacım var.','“Egg” ne demek?','Yumurta','Biber','Tuz'],
 ['mercimek','mutfak','Mercimek çorbası','4 kişilik: 1 bardak kırmızı mercimek, 1 soğan, 1 havuç, yağ, 6 bardak sıcak su, tuz. Sebzeleri kavur, mercimekle suyu ekle, yumuşayınca blenderdan geçir.','The soup is hot.','Çorba sıcak.','“Soup” ne demek?','Çorba','Salata','Tatlı'],
 ['ayran','mutfak','Ayran','2 bardak: 1,5 bardak yoğurt, 1 bardak soğuk su, biraz tuz. Köpürene kadar çırp.','Add some cold water.','Biraz soğuk su ekle.','“Cold” ne demek?','Soğuk','Sıcak','Tatlı'],
 ['kostantin','tarih','330: Yeni başkent','İmparator Konstantin, Byzantion kentini Roma İmparatorluğu’nun yeni başkenti yaptı. Kent Konstantinopolis adıyla anıldı.','It is a very old city.','Çok eski bir şehir.','“Old” ne demek?','Eski','Büyük','Uzak'],
 ['ayasofya','tarih','537: Ayasofya','İmparator I. Justinianus döneminde yapılan Ayasofya 537’de ibadete açıldı.','When was it built?','Ne zaman inşa edildi?','Ayasofya hangi yıl açıldı?','537','1453','1923'],
 ['fetih','tarih','1453: Fetih','II. Mehmed komutasındaki Osmanlı ordusu şehri aldı. İstanbul Osmanlı’nın başkenti oldu.','The city changed forever.','Şehir sonsuza dek değişti.','Şehri hangi padişah aldı?','II. Mehmed','I. Süleyman','I. Selim'],
 ['baglama','muzik','Bağlama','Uzun saplı, telli bir çalgıdır. Halk müziğinin en tanınan sesidir.','Can you play it?','Onu çalabiliyor musun?','Bağlama nasıl bir çalgıdır?','Telli','Üflemeli','Vurmalı'],
 ['ney','muzik','Ney','Kamıştan yapılan üflemeli bir çalgıdır. Mevlevi müziğinde önemli bir yeri vardır.','It sounds calm.','Sesi huzurlu.','“Calm” ne demek?','Sakin, huzurlu','Hızlı','Gürültülü'],
 ['darbuka','muzik','Darbuka','Kadeh biçimli bir vurmalı çalgıdır. Parmaklarla çalınır ve ritmi taşır.','Keep the beat!','Ritmi koru!','Darbuka nasıl bir çalgıdır?','Vurmalı','Telli','Üflemeli']
];
const xIds=xEntries.map(e=>e[0]);
let xTab='semt',xOpen=null,xOpts=[],xPick='';

function explorePage(){
 const e=xEntries.find(v=>v[0]===xOpen),has=id=>s.stamps.includes(id);
 if(e){
  const [id,,title,text,en,tr,ask]=e,done=xPick!==''&&xOpts[xPick]===e[7];
  return `<div class="heading between"><h1>${title}</h1><button class="circle" data-action="xtab" data-key="${xTab}" aria-label="Listeye dön">${icon('x',23)}</button></div>
  <section class="card xCard"><p class="xText">${text}</p>
  <div class="between xPhrase"><div><b lang="en">${en}</b><p>${tr}</p></div><button class="circle" data-action="xspeak" aria-label="İngilizce cümleyi dinle">${icon('sound',20)}</button></div>
  <h3>${ask}</h3><div class="choices">${xOpts.map((o,i)=>`<button class="choice ${xPick===i?(done?'correct':'wrong'):''}" data-action="xpick" data-key="${i}" ${done?'disabled':''}>${o}</button>`).join('')}</div>
  <p role="status">${done?'Doğru! Damga pasaportunda.':xPick!==''?'Metne tekrar bak ve bir daha dene.':''}</p>
  ${done?`<button class="primary wide" data-action="xtab" data-key="${xTab}">${wBack?'Haritaya dön':'Sıradakini seç'}</button>`:''}</section>`;
 }
 return `<div class="heading"><h1>Keşfet</h1><p>Oku, dinle, bir soru çöz ve pasaportuna damga topla: ${s.stamps.length} / ${xEntries.length}</p></div>
 <button class="primary wide" data-action="world">${icon('map',18)} Açık dünyada yürü</button>
 <div class="xTabs">${Object.entries(xModules).map(([k,[ic,name]])=>`<button data-action="xtab" data-key="${k}" aria-pressed="${xTab===k}">${icon(ic,18)} ${name}</button>`).join('')}</div>
 <div class="xList">${xEntries.filter(v=>v[1]===xTab).map(v=>`<button class="card" data-action="xopen" data-key="${v[0]}"><b>${v[2]}</b><span>${has(v[0])?icon('check',18)+' Damgalandı':'+5 Lingocoin'}</span></button>`).join('')}</div>`;
}

function exploreAction(a,k){
 const e=xEntries.find(v=>v[0]===xOpen);
 if(a==='explore'){xOpen=null;wBack=false;jumpTo('explore')}
 else if(a==='xtab'&&wBack){wBack=false;xOpen=null;jumpTo('world')}
 else if(a==='xtab'){xTab=k;xOpen=null;render(true)}
 else if(a==='xopen'){xOpen=k;xPick='';xOpts=shuffle(xEntries.find(v=>v[0]===k).slice(7));render(true)}
 else if(a==='xspeak'&&e){
  if(!window.speechSynthesis){toast('Bu tarayıcıda sesli okuma yok.');return}
  stopAudio();speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(e[4]);u.lang='en-GB';u.rate=s.speed;speechSynthesis.speak(u);
 }else if(a==='xpick'&&e){
  xPick=Number(k);const ok=xOpts[xPick]===e[7];
  trackDay(ok);
  if(ok){
   if(!s.stamps.includes(e[0])){s.stamps.push(e[0]);toast('Yeni damga! +5 Lingocoin')}
   markPlan('lesson');
  }
  render();react(ok?'hit':'miss');
 }
}
