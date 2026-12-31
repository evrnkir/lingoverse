'use strict';
// Eski damgaların kimlikleri ve İstanbul bilgi soruları korunur.
const xModules={semt:['pin','Semtler'],mutfak:['cup','Mutfak'],tarih:['clock','Tarih'],muzik:['notes','Müzik']};
// [id, modül, başlık, metin, İngilizce, Türkçe, soru, doğru, yanlış, yanlış]
const xEntries=[
 ['kadikoy','semt','Kadıköy','Anadolu yakasında, vapur iskelesi, çarşısı ve Moda sahiliyle bilinir.','Let’s walk by the sea.','Deniz kenarında yürüyelim.','Kadıköy hangi yakada?','Anadolu','Avrupa','Adalar'],
 ['galata','semt','Galata','Galata Kulesi’nden Haliç’i, Boğaz’ı ve tarihî yarımadayı görebilirsin.','The view is beautiful.','Manzara çok güzel.','“View” ne demek?','Manzara','Bilet','Köprü'],
 ['sultanahmet','semt','Sultanahmet','Ayasofya, Sultanahmet Camii ve Topkapı Sarayı birbirine yürüme mesafesindedir. Sultanahmet Camii altı minaresiyle tanınır.','Where is the museum?','Müze nerede?','Sultanahmet Camii’nin kaç minaresi var?','Altı','Dört','İki'],
 ['menemen','mutfak','Menemen','İki kişilik menemen için iki yeşil biberi yağda kavur. Üç domatesi ekleyip pişir. Üç yumurta kır, tuz ekle ve hafifçe karıştır.','I need three eggs.','Üç yumurtaya ihtiyacım var.','“Egg” ne demek?','Yumurta','Biber','Tuz'],
 ['mercimek','mutfak','Mercimek çorbası','Bir soğanı ve bir havucu yağda kavur. Bir bardak kırmızı mercimek ve altı bardak sıcak su ekle. Mercimekler yumuşayınca blenderdan geçir.','The soup is hot.','Çorba sıcak.','“Soup” ne demek?','Çorba','Salata','Tatlı'],
 ['ayran','mutfak','Ayran','Bir buçuk bardak yoğurda bir bardak soğuk su ve biraz tuz ekle. Köpürene kadar çırp.','Add some cold water.','Biraz soğuk su ekle.','“Cold” ne demek?','Soğuk','Sıcak','Tatlı'],
 ['kostantin','tarih','330 · Yeni başkent','İmparator Konstantin, Byzantion kentini Roma İmparatorluğu’nun yeni başkenti yaptı. Kent Konstantinopolis adıyla anıldı.','It is a very old city.','Çok eski bir şehir.','“Old” ne demek?','Eski','Büyük','Uzak'],
 ['ayasofya','tarih','537 · Ayasofya','İmparator I. Justinianus döneminde yapılan Ayasofya 537’de ibadete açıldı.','When was it built?','Ne zaman inşa edildi?','Ayasofya hangi yıl açıldı?','537','1453','1923'],
 ['fetih','tarih','1453 · Fetih','II. Mehmed komutasındaki Osmanlı ordusu şehri aldı. İstanbul Osmanlı’nın başkenti oldu.','The city changed forever.','Şehir sonsuza dek değişti.','Şehri hangi padişah aldı?','II. Mehmed','I. Süleyman','I. Selim'],
 ['baglama','muzik','Bağlama','Uzun saplı, telli bir çalgıdır. Halk müziğinin en tanınan çalgılarından biridir.','Can you play it?','Onu çalabiliyor musun?','Bağlama nasıl bir çalgıdır?','Telli','Üflemeli','Vurmalı'],
 ['ney','muzik','Ney','Kamıştan yapılan üflemeli bir çalgıdır. Mevlevi müziğinde önemli bir yeri vardır.','It sounds calm.','Sesi huzurlu.','“Calm” ne demek?','Sakin, huzurlu','Hızlı','Gürültülü'],
 ['darbuka','muzik','Darbuka','Kadeh biçimli bir vurmalı çalgıdır. Parmaklarla çalınır ve ritmi taşır.','Keep the beat!','Ritmi koru!','Darbuka nasıl bir çalgıdır?','Vurmalı','Telli','Üflemeli']
];
const xIds=xEntries.map(e=>e[0]);

// Durak sırası, ses dosyaları ve deftere kaydedilen ifadeler için sabittir.
// [ses, anlam, iki çeldirici, dinleme ipucu, cevap parçaları, fazladan parça, kullanım]
const xLines=[
 ["What shall we do now?","Şimdi ne yapalım?","Şimdi neredeyiz?","Dün ne yaptık?","“Now” şimdi demek. “What shall we do?” birlikte ne yapabileceğinizi sorar.","Let’s|walk|by|the sea","swim","“Let’s” birini birlikte bir şey yapmaya davet eder. “By the sea” deniz kenarında demek."],
 ["What do you think of the view?","Manzara hakkında ne düşünüyorsun?","Kuleye nasıl çıkabilirim?","Manzaranın fotoğrafını çeker misin?","“What do you think” fikrini sorar. “View” manzara demek.","The view|is|beautiful","cold","Bir yeri tarif ederken ismin ardından “is” ve bir sıfat getirebilirsin. “The view is beautiful.”"],
 ["Can I help you?","Sana yardım edebilir miyim?","Bana yardım edebilir misin?","Beni duyabiliyor musun?","“Can I” ile konuşan kişi yardım teklif eder. “Can you” ile senden yardım ister.","Where|is|the museum","When","Bir yerin nerede olduğunu sormak için “Where is” kullan. “When” ile zamanı sorarsın."],
 ["What do you need for breakfast?","Kahvaltı için neye ihtiyacın var?","Kahvaltı kaçta?","Öğle yemeği için ne istiyorsun?","“Need” ihtiyaç duymak, “breakfast” kahvaltı demek.","I|need|three|eggs","two","“I need” ile ihtiyacını söyle. Üç yumurta için “three eggs” derken “egg” sonuna çoğul eki gelir."],
 ["How’s the soup?","Çorba nasıl?","Çorba ne kadar?","Çorbayı kim yaptı?","“How’s” burada “How is” anlamında. Fiyat sorarken “How much” duyarsın.","The soup|is|hot","cold","Sıcak için “hot”, soğuk için “cold” kullanabilirsin."],
 ["This is too thick. What can I do?","Bu çok koyu. Ne yapabilirim?","Bu çok tuzlu. Su ister misin?","Bu çok sıcak. Biraz beklesem mi?","“Too thick” bir içeceğin gereğinden koyu olduğunu anlatır.","Add|some|cold|water","hot","Tariflerde “Add” ile ne ekleneceğini söylersin. “Some” burada biraz anlamına gelir."],
 ["Tell me about Istanbul.","Bana İstanbul’u anlat.","İstanbul’a ne zaman geldin?","İstanbul’a nasıl giderim?","“Tell me about” bir konuyu anlatmanı ister.","It|is|a very|old|city","new","“Very” sıfatın anlamını güçlendirir. “A very old city” çok eski bir şehir demek."],
 ["Look at this beautiful building!","Şu güzel binaya bak!","Şu binaya ne zaman girdin?","Bu binayı kim yaptı?","“Look at” dikkatini bir şeye yöneltir. “Building” bina demek.","When|was|it|built","Where","“When” zamanı sorar. “Was built” geçmişte yapılmış bir binayı anlatır."],
 ["What happened after that?","Bundan sonra ne oldu?","Bundan önce ne oldu?","Bu nerede oldu?","“After” sonra, “before” önce demek. Olayların sırasına dikkat et.","The city|changed|forever","yesterday","“Changed” değişti, “forever” sonsuza dek demek."],
 ["That’s my favourite instrument.","Bu benim en sevdiğim çalgı.","Bu benim en sevdiğim şarkı.","Bu çalgıyı sen mi yaptın?","“Instrument” burada müzik aleti demek. “Favourite” en sevdiğin şeyi belirtir.","Can|you|play|it","hear","Bir çalgıyı çalmak için “play” kullan. “It” daha önce söz edilen çalgının yerini tutar."],
 ["What does it sound like?","Sesi nasıl?","Nasıl görünüyor?","Nasıl çalınıyor?","“Sound” sesle, “look” görünüşle ilgilidir.","It|sounds|calm","loud","“Sounds” bir sesin bıraktığı izlenimi anlatır. “Calm” sakin, “loud” yüksek sesli demek."],
 ["How can I help with the music?","Müzik konusunda nasıl yardımcı olabilirim?","Müziği duyabiliyor musun?","Müzik ne zaman başlıyor?","“How can I help” birine nasıl yardımcı olabileceğini sorar.","Keep|the|beat","song","“Beat” müzikteki düzenli vuruştur. “Keep the beat” ritmi koru demek."]
];
// Aynı dosyadan dokuz ayrı kartpostal gösterilir. Semtler haritadan yakın planlardır.
function xPicture(n){
 const [x,y]=n<3?[[73,50],[28,20],[20,65]][n]:[(n-3)%3*50,Math.floor((n-3)/3)*50];
 const src=n<3?'city/istanbul-map.webp':'city/postcards.webp';
 return `<span class="postArt ${n<3?'districtArt':''}" aria-hidden="true"><img src="${src}" alt="" style="--x:${x}%;--y:${y}%"></span>`;
}
const xQ=n=>'walkQ'+n,xA=n=>'walkA'+n;
xEntries.forEach((e,n)=>{
 phrases[xQ(n)]=xLines[n].slice(0,2);
 phrases[xA(n)]=e.slice(4,6);
});
const walkRoutes=[[0,3,1],[11,5,7],[4,0,9],[3,11,2],[6,8,7],[9,10,11],[5,4,3],[1,2,0]];
function walkToday(){
 const d=day();
 if(s.walk?.d!==d){
  // İlk iki durak, iki damgası olmayan bir oyuncu için her zaman bu yakada.
  const r=s.stamps.length<2?0:(d%7)+1;
  s.walk={d,r,done:[]};
 }
 return s.walk;
}
const walkStops=()=>walkRoutes[walkToday().r];
const walkNext=()=>walkStops().find(n=>!walkToday().done.includes(n));
const xStamped=n=>s.stamps.includes(xIds[n]);
function grantStop(n){
 const w=walkToday(),stamp=!xStamped(n),bridge=stamp&&s.stamps.length===1;
 if(stamp)s.stamps.push(xIds[n]);
 if(walkStops().includes(n)&&!w.done.includes(n))w.done.push(n);
 const bonus=w.done.length===3&&!s.walkDays.includes(w.d);
 if(bonus)s.walkDays.push(w.d);
 markPlan('lesson');
 return {stamp,bridge,bonus};
}

let xTab='all',xRound=null;
function exploreHead(map){
 return `<div class="between atlasHead"><h1>İstanbul’u <em>keşfet</em></h1>
 <div class="atlasTabs"><button data-action="street">${icon('streets',18)} Açık Dünya</button><button data-action="world" aria-pressed="${map}">${icon('map',18)} Harita</button>
 <button data-action="passport" aria-pressed="${!map}">${icon('passport',18)} Pasaport <span>${s.stamps.length}/12</span></button></div></div>`;
}
function passportGrid(){
 return `<div class="passportIntro"><div><b>Damga koleksiyonun</b><p>Bir konuşmayı tamamla, her yeni durak için 5 Lingocoin kazan.</p></div>
 <div class="xTabs">${[['all',['grid','Tümü']],...Object.entries(xModules)].map(([k,[ic,name]])=>`<button data-action="xtab" data-key="${k}" aria-pressed="${xTab===k}">${icon(ic,16)}${name}</button>`).join('')}</div></div>
 <div class="passGrid">${xEntries.map(([id,m,title],n)=>xTab!=='all'&&xTab!==m?'':`<button class="passCard card" data-action="xopen" data-key="${n}">
 ${xPicture(n)}${xStamped(n)?`<span class="passStamp" aria-hidden="true">${icon(xModules[m][0],23)}</span>`:''}<span class="passLabel">${xModules[m][1]} · ${pad(n+1)}</span>
 <b>${title}</b><span class="passFoot ${xStamped(n)?'inked':''}">${xStamped(n)?icon('check',15)+' Damgalandı':icon('chat',15)+' Konuşmayı başlat'}</span></button>`).join('')}</div>`;
}

function openStop(n,back){
 if(!xEntries[n])return;
 const parts=xLines[n][5].split('|');
 let bank=shuffle([...parts,xLines[n][6]]);
 if(bank[0]===parts[0])bank.push(bank.shift());
 xRound={n,back,stage:0,show:false,options:shuffle([0,1,2]),parts,bank,words:[],wrong:-1,miss:[false,false],
  hint:false,heard:false,fun:shuffle([0,1,2]),funPick:-1};
 jumpTo('explore');
 if(s.auto)say(xQ(n));
}
function xListen(key,show,answer=false){
 const [en,tr]=phrases[key];
 return `<div class="walkSpeech">
 <div class="between"><b>${icon(answer?'mic':'listen',17)} ${answer?'Senin cevabın':'Sokaktan bir ses'}</b>
 ${!answer&&xRound.stage===0?`<button class="link" data-action="xshow">${icon('tr',16)} ${show?'Metni gizle':'Metni göster'}</button>`:''}</div>
 ${show?`<h3 lang="en">${en}</h3>${xRound.stage?`<p>${tr}</p>`:''}`:''}
 <div class="soundStrip">${wave(key)}<button class="speed" data-action="speed" aria-label="Dinleme hızını değiştir">${s.speed===1?'1':'0,75'}×</button>
 <button class="circle bookmark" data-action="fav" data-key="${key}" aria-pressed="${s.words.includes(key)}" aria-label="İfadeyi deftere kaydet">${icon('bookmark',19)}</button></div></div>`;
}
function xStage(q){
 const {n,stage,wrong}=q,[,,title,,en,tr]=xEntries[n],line=xLines[n],bad=wrong>=0,
 cue=xQ(n),ans=xA(n);
 if(!stage)return `${xListen(cue,q.show)}
 <h2 id="walkFocus" tabindex="-1">Ne söyledi?</h2>${!s.auto&&!q.show&&!q.heard?'<p class="listenGuide">Kaydı dinle veya metni aç. Ardından Türkçesini seç.</p>':''}
 <div class="choices">${q.options.map((o,i)=>`<button class="choice ${wrong===o?'wrong':''}" data-action="xpick" data-key="${o}">
 <span class="letter">${wrong===o?icon('x',16):'ABC'[i]}</span>${line[o+1]}</button>`).join('')}</div>
 ${bad?outcome(false,'Bir daha dinle',line[4],`<button class="nudge" data-action="slow" data-key="${cue}">${icon('listen',17)} Yavaş dinle</button>`):''}`;
 if(stage===1){
  const chosen=q.words.length;
  return `${xListen(cue,true)}
  <div class="between"><h2 id="walkFocus" tabindex="-1">Sıra sende</h2><button class="link" data-action="xhint" aria-pressed="${q.hint}">${icon('bulb',17)} İpucu</button></div>
  <p class="walkPrompt">“${tr}” demek için parçaları sırayla seç.</p>
  <div class="line walkLine" aria-label="Cevabın">${q.parts.map((w,i)=>i<chosen?`<button class="word" data-action="xundo" data-key="${i}" lang="en">${w}${icon('x',14)}</button>`:`<span class="blank ${i===chosen?'now':''}">${i+1}</span>`).join('')}</div>
  <div class="bank">${q.bank.map((w,i)=>`<button class="word ${wrong===i?'wrong':''}" data-action="xword" data-key="${i}" lang="en" ${q.words.includes(w)?'disabled':''}>${w}</button>`).join('')}</div>
  ${bad?outcome(false,'Buraya hangi parça gelir?',q.bank[wrong]===line[6]?line[7]:`“${q.bank[wrong]}” biraz sonra geliyor. ${chosen?'Sıradaki parça':'Cümlenin ilk parçası'} “${q.parts[chosen]}”.`):''}
  ${q.hint?`<div class="walkHint">${speaker(ans,'Örnek yanıtı dinle')}<span>${line[7]}<b lang="en">${en}</b></span></div>`:''}`;
 }
 const {stamp,bridge,bonus}=q.reward,amount=(stamp?5:0)+(bonus?10:0),next=walkNext();
 return `<div class="walkWon"><span class="reward">${icon('passport',28)}</span><div><h2 tabindex="-1" id="walkFocus">${bonus?'Günün rotası tamam!':stamp?'Yeni damga!':'Konuşma tamam!'}</h2>
 <p>${title}${amount?' · +'+amount+' Lingocoin':''}</p></div></div>
 ${bridge?`<p class="bridgeOpen">${icon('map')} İkinci damganı aldın. Artık köprüden geçebilirsin!</p>`:''}
 ${xListen(ans,true,true)}<p class="walkTip">${line[7]}</p>
 <button class="link rehearsal" data-action="studio" data-key="${ans}">${icon('mic',18)} Ses provası yap</button>
 <div class="actions walkActions"><button class="secondary" data-action="world">${icon('map',18)} Harita</button>
 ${next!==undefined?`<button class="primary" data-action="xnext" aria-label="Sıradaki durak, ${xEntries[next][2]}">${xEntries[next][2]} ${icon('forward',16)}</button>`:`<button class="primary" data-action="passport">Pasaportum ${icon('passport',18)}</button>`}</div>`;
}

function explorePage(){
 const q=xRound;
 if(!q)return exploreHead(false)+passportGrid();
 const {n,stage}=q,[,mod,title,info,,,ask,...choices]=xEntries[n];
 return `<div class="between atlasHead tripHead"><div><span class="kicker">${xModules[mod][1].toLocaleUpperCase('tr')} · DURAK ${pad(n+1)}</span><h1>${title}</h1></div>
 <button class="circle" data-action="${q.back}" aria-label="${q.back==='world'?'Haritaya dön':'Pasaporta dön'}">${icon('x',23)}</button></div>
 <div class="walkDuo"><aside class="walkPost card">
 ${xPicture(n)}<div class="walkFact"><p>${info}</p>
 <details ${q.funPick>=0?'open':''}><summary>İstanbul sorusu</summary><b>${ask}</b>
 <div class="choices">${q.fun.map(i=>`<button class="choice ${i===q.funPick?(i===0?'correct':'wrong'):''}" data-action="xfact" data-key="${i}" ${q.funPick===0?'disabled':''}>${choices[i]}</button>`).join('')}</div>
 <small role="status">${q.funPick<0?'':q.funPick===0?'Doğru!':'Yukarıdaki bilgiye bir daha bak.'}</small></details></div></aside>
 <section class="card walkGame"><div class="walkProgress">${['Dinle','Cevapla','Damga'].map((k,i)=>`<span class="${stage>=i?'lit':''}">${stage>i?icon('check',15):'0'+(i+1)} ${k}</span>`).join('')}</div>
 ${xStage(q)}</section></div>`;
}
function xUpdate(effect,message){
 render(false,'walkFocus');
 if(effect)react(effect);
 $('announce').textContent=message;
 const el=effect==='miss'?document.querySelector('.walkGame .feedback'):document.querySelector('.walkGame');
 el?.scrollIntoView({block:effect==='miss'?'nearest':'start'});
}
function exploreAction(a,k){
 const q=xRound,i=Number(k);
 if(a==='explore'){worldAction('world');return}
 if(a==='passport'||a==='xtab'){
  xRound=null;
  if(a==='xtab')xTab=k;
  jumpTo('explore');return;
 }
 if(a==='xopen'||a==='xnext'){
  const n=a==='xnext'?walkNext():i;
  if(n===undefined)return;
  if(a==='xnext'||view==='world')wSelectStop(n);
  openStop(n,view==='world'||a==='xnext'?'world':'passport');return;
 }
 if(!q||view!=='explore')return;
 const {stage,n}=q;
 if(a==='xfact'&&q.funPick!==0){
  q.funPick=i;render();react(i===0?'hit':'miss',document.querySelector('.walkFact'));
  document.querySelector('.walkFact details')?.scrollIntoView({block:'nearest'});return;
 }
 if(a==='xshow'){q.show=!q.show;render();return}
 if(a==='xpick'&&!stage){
  if(!q.heard&&!q.show){
   if(s.auto)say(xQ(n));toast('Önce dinle veya metni göster.');return;
  }
  if(i!==0){
   q.wrong=i;q.miss[0]=true;review(xQ(n),false);trackDay(false);
   xUpdate('miss',xLines[n][4]);return;
  }
  review(xQ(n),!q.miss[0]&&q.heard);trackDay(true);
  q.stage=1;q.wrong=-1;
  xUpdate('hit','Doğru. Şimdi İngilizce cevabı kur.');return;
 }
 if(stage!==1)return;
 if(a==='xhint'){
  q.hint=!q.hint;if(q.hint)q.miss[1]=true;render();
  document.querySelector(q.hint?'.walkHint':'.walkGame .bank')?.scrollIntoView({block:'nearest'});return;
 }
 if(a==='xundo'){q.words.length=i;q.wrong=-1;render();document.querySelector('.walkGame .bank button:enabled')?.focus({preventScroll:true});return}
 if(a!=='xword'||!q.bank[i]||q.words.includes(q.bank[i]))return;
 if(q.bank[i]!==q.parts[q.words.length]){
  q.wrong=i;q.miss[1]=true;review(xA(n),false);trackDay(false);
  xUpdate('miss','Sıradaki parça '+q.parts[q.words.length]);return;
 }
 q.wrong=-1;q.words.push(q.bank[i]);
 if(q.words.length===q.parts.length){
  review(xA(n),!q.miss[1]);trackDay(true);q.stage=2;
  q.reward=grantStop(n);xUpdate('finish','Konuşma tamamlandı. '+phrases[xA(n)].join(' '));
 }else{
  render();$('announce').textContent=q.words.join(' ');
  const el=document.querySelector('.walkLine .word:last-of-type');
  react('pick',el);
  document.querySelector('.walkGame .bank button:enabled')?.focus({preventScroll:true});
 }
}
