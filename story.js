'use strict';
const code='KARAKÖY',pad=n=>String(n).padStart(2,'0'),art=i=>'assets/bolum'+(i+1)+'.webp';
const recordingsList=Object.keys(phrases).filter(k=>recordings.has(k));
const stories=[
 ['07.15','Kadıköy','Barista','İskelede eski bir radyo buldun. Üzerindeki notta “Her kasette bir harf var” yazıyor. İlk kaset kafede.','menu','Barista hangi iki içeceği sunuyor?',['Su ve çay','Çay ve kahve','Kahve ve süt'],1,'Kasetin arkasında vapur büfesinin çizimi var.'],
 ['08.20','Boğaz','Büfe görevlisi','Vapur hareket etti. Radyodaki çizimi güvertedeki büfede gördün. Su istemek için sıraya gir.','size','Hangi iki boy arasında seçim yapıyorsun?',['Küçük ve büyük','Orta ve büyük','Küçük ve orta'],0,'Şişe etiketinin altında bir bilet var. Gişeye uğra.'],
 ['09.10','Eminönü','Gişe görevlisi','Gişedeki camın üstünde radyodaki işaret var. Dönüş biletini şimdiden al.','pay','Kayıttaki kişi neyi öğrenmek istiyor?',['Kaç bilet alacağını','Nereye gideceğini','Nasıl ödeyeceğini'],2,'Bilet zarfında susam taneleri buldun. Meydanda tek bir simitçi var.'],
 ['10.45','Meydan','Satıcı','Martılar simit tezgâhının etrafında dönüyor. Satıcının yanında seninkiyle aynı model bir radyo var.','oneortwo','En son duyduğun sayı hangisi?',['Üç','İki','Bir'],1,'Kasetin üstüne bir portakal çizilmiş. Çarşıya gitme zamanı.'],
 ['13.30','Mısır Çarşısı','Manav','Tezgâhtaki portakalları görünce çizimi hatırlıyorsun. Satıcı sıradaki kasetin yerini biliyor olabilir.','thirty','Portakal sandığındaki kayda göre fiyat kaç lira?',['30 ₺','40 ₺','20 ₺'],0,'Fiyat etiketinin arkasında bir tramvay bileti saklı.'],
 ['17.20','Beyoğlu','Yolcu','Tramvayın zilini duyuyorsun ama yolunu kaybettin. Akşam vapuruna yetişmek için yardım iste.','left','Durakta bulduğun kaset seni hangi yöne gönderiyor?',['Dümdüz','Sağa','Sola'],2,'Solundaki yokuşun sonunda Galata Kulesi göründü.'],
 ['19.40','Galata','Garson','Kuleye bakan terasta eski bir teyp çalıyor. Bir çay sipariş et ve son kaydı bul.','evening','Duyduğun selamı ne zaman verirsin?',['Sabah karşılaşınca','Akşam karşılaşınca','Gece vedalaşırken'],1,'Radyo cızırdadı. Harfleri birleştirdiğinde bir semtin adını göreceksin.']
];
const found=i=>s.found.includes(i),ready=()=>s.found.length===7;
const roleName=()=>s.onAir?'Yayıncı':s.found.length>=5?'Ses avcısı':s.found.length>=2?'Muhabir':'Dinleyici';
let expanded=false,tapeHeard=false,tapeText=false,guessNo=-1,misses=0,freq=883,wordSearch='',filter='all';
function streak(){
 let d=day(),n=0;
 if(!s.days.includes(d))d--;
 while(s.days.includes(d--))n++;
 return n;
}
function nextStop(){
 if(!found(s.active)&&(unit().max||unit().errors))return s.active;
 return routes.findIndex((_,i)=>!found(i));
}
function topBar(){cityNav()}
function slots(){
 return `<div class="slots" aria-label="Bulunan harfler">${Array.from(code).map((c,i)=>`<b class="${found(i)?'filled':''}">${found(i)?c:'·'}</b>`).join('')}</div>`;
}
function strip(){
 return `<section class="card strip"><div class="stripTitle"><span class="sym">${icon('tape',27)}</span><div><h3>${s.onAir?'Yayın bulundu':'Yayının şifresi'}</h3><p>${s.found.length} / 7 kaset çözüldü</p></div></div>${slots()}<button class="secondary" data-action="radio">${icon('signal')} ${ready()&&!s.onAir?'Frekansı bul':'Radyoyu aç'}</button></section>`;
}
function episode(i){
 const r=routes[i],u=s.units[i];
 return `<button class="episode" data-action="episode" data-key="${i}" aria-label="${i+1}. ${r.name}, ${placeState(i)}">
 <img src="${art(i)}" alt=""><span class="num">${found(i)?icon('check',18):pad(i+1)}</span>
 <span class="epCopy"><b>${r.name}</b><small>${found(i)?icon('tape',16)+' Çözüldü':u.completions?icon('tape',16)+' Kaset hazır':u.max?icon('bars',16)+` ${u.max} / 5 adım`:icon('clock',15)+' 3 dk'}</small></span>
 <span class="playRing">${icon(u.completions?'tape':'play',16)}</span>
 ${u.max?`<span class="epProgress" style="width:${u.max*20}%"></span>`:''}</button>`;
}
function home(){
 const n=nextStop(),label=ready()?(s.onAir?'Yayını aç':'Frekansı bul'):s.units[n]?.completions?'Kaseti çöz':xp()?'Derse devam et':'İlk derse başla';
 return `<section class="hero"><img class="heroImage" src="assets/frekans.webp" alt="" fetchpriority="high">
 <div class="wrap heroInner"><div class="intro"><div class="eyebrow">${icon('signal',22)} İNGİLİZCE DERSİ <i></i> SEZON 01</div>
 <h1>Kayıp <em>Frekans</em></h1>
 <p>Eski bir radyo, yedi gizemli kaset. İstanbul sokaklarında İngilizce konuşmaları çöz ve kayıp yayının izini sür.</p>
 <div class="meta"><span>${icon('level',18)} A1 · Başlangıç</span><i></i><span>${icon('tape',18)} 7 bölüm</span><i></i><span>${icon('clock',17)} 21 dk</span></div>
 <div class="heroActions"><button class="primary" data-action="${ready()?'radio':'episode'}" data-key="${n}">${icon('play',18)} ${label}</button><button class="secondary trailer" data-track="fragman" data-action="trailer">${icon('bars',20)}<span>Fragmanı dinle</span></button></div></div>
 <button class="ambience" data-action="ambient" aria-pressed="${amb}">${icon('mute',18)}${icon('sound',18)} Vapur sesi</button></div></section>
 <div class="wrap homeContent"><div class="sectionTitle between"><h2>Bölümler</h2><div><button class="link" data-action="map">${icon('map',18)} Harita</button><i></i><button class="link" data-action="expand" aria-expanded="${expanded}">${icon('grid',17)} ${expanded?'Daha az göster':'Tümünü gör'}</button></div></div>
 <div class="episodes">${routes.slice(0,expanded?7:4).map((r,i)=>episode(i)).join('')}${expanded?`<button class="episode" data-action="radio"><img src="${art(8)}" alt=""><span class="num">${icon('signal',17)}</span><span class="epCopy"><b>Son yayın</b><small>${s.found.length} / 7 kaset</small></span></button>`:''}</div>
 ${strip()}<div class="sectionTitle between"><h2>Kısa pratik</h2><button class="link" data-action="practicePage">Tüm pratikler</button></div>${practiceCards()}</div>`;
}
function showMap(){
 openModal('İstanbul rotası',`${mapCanvas()}<h3>${routes[pinned].name}</h3><p>${routes[pinned].desc}</p><button class="primary wide" data-key="${pinned}" data-action="episode">${s.units[pinned].completions?'Kaseti dinle':'Bölüme git'}</button>`);
 $('modal').className='mapModal';
}
function heading(what,title){
 const fromLessons=['lesson','tape','radio'].includes(view);
 return `<div class="heading between"><div><span class="kicker">${what}</span><h1>${title}</h1></div><button class="circle" data-action="${fromLessons?'home':'city'}" aria-label="${fromLessons?'Derslere dön':'Ana sayfaya dön'}">${icon('x',23)}</button></div>`;
}
function scene(tape=false){
 const i=s.active,[time,location,who,desc,clue]=stories[i],listen=!tape&&unit().pos===3;
 const key=tape?clue:cue(),p=phrases[absKey(key)],hide=tape?!tapeText:listen&&!showTr;
 const label=listen||tape?hide?'Metni göster':'Metni gizle':showTr?'Çeviriyi gizle':'Çeviriyi göster';
 return `<section class="card scene"><div class="art"><img src="${art(tape?7:i)}" alt=""><span>${icon('pin',16)} ${location} · ${time}</span></div>
 <div class="deck"><div class="between"><b>${icon('bars',17)} ${tape?'Kaset '+pad(i+1):listen&&i===0?'Müşteri':who}</b><button class="speed" data-action="speed" aria-label="Ses hızını değiştir">${String(s.speed).replace('.',',')}×</button></div>
 <h2 lang="${hide?'tr':'en'}" class="${hide?'hiddenText':''}">${hide?'Dinle ve anlamı bul':p[0]}</h2>${!tape&&!listen&&showTr?`<p>${p[1]}</p>`:''}
 ${wave(key)}
 <div class="between"><button class="link" data-action="${tape?'showTape':'tr'}">${icon('tr',18)} ${label}</button>
 ${hide?`<button class="link" data-action="slow" data-key="${key}">${icon('listen',17)} Yavaş dinle</button>`:`<button class="link" data-action="studio" data-key="${key}">${icon('mic',17)} Ses provası</button>`}</div>
 </div>${tape?`<p class="caption">5 adımı bitirdin. İlk denemede ${unit().lastScore} doğru cevap verdin.</p>`:unit().pos===0?`<p class="caption">${desc}</p>`:''}</section>`;
}
function lesson(){
 const u=unit(),a=step(),last=u.pos===4,writing=last&&mode==='keyboard';
 const input=`<input id="typed" type="text" lang="en" aria-label="İngilizce cevabın" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="90" placeholder="İngilizce yaz…" value="${escapeHtml(typed)}" ${u.solved?'disabled':''}>`;
 return `${heading('BÖLÜM '+pad(s.active+1)+' / 07',route().name)}
 <div class="columns">${scene()}<section class="card stage ${u.solved?'passed':feedback?'missed':''}" style="--prev:${u.pos/(u.pos+1)}">
 <div class="stageHead between"><span>${icon(a.icon,18)} ${a.name}</span><span>${u.pos+1} / 5</span></div>
 <div class="track"><div style="width:${(u.pos+Number(u.solved))*20}%"></div></div>
 <h2 tabindex="-1" id="ask">${a.title}</h2><p>${writing?(s.active===0?'“Kahve, lütfen.” ifadesini İngilizce yaz.':'Bu ifadeyi İngilizce yaz.'):a.text}</p>
 ${last?writing?input:compose(tiles,tokens,u.solved):choices()}
 <div id="feedback">${response()}</div>
 <div class="actions"><div class="actionlinks">${last&&!u.solved?`<button class="link" data-action="mode">${icon(writing?'words':'type',18)} ${writing?'Kelimeler':'Klavyeyle yaz'}</button>`:''}
 ${u.solved?`<button class="link" data-action="fav" data-key="${target()}">${icon('bookmark',17)} ${s.words.includes(target())?'Kaydedildi':'Kaydet'}</button>`:`<button class="link" data-action="tip">${icon('bulb',18)} İpucu</button>`}</div>
 ${mainAction()}</div></section></div>`;
}
function openTape(i){
 if(!s.units[i]?.completions)return;
 stopAudio();s.active=i;view='tape';misses=0;guessNo=-1;tapeHeard=false;tapeText=found(i);render(true);
 if(s.auto&&!found(i))say(stories[i][4]);
}
function enter(i){
 const u=s.units[i];
 if($('modal').open){skipClose=true;$('modal').close()}
 if(u.completions&&[0,5].includes(u.pos)&&!u.solved)openTape(i);
 else start(i);
}
function tapePage(){
 const i=s.active,[,,,,k,ask,opts,answer,note]=stories[i],n=nextStop();
 return `${heading(`KASET ${pad(i+1)} / 07`,found(i)?'Harf bulundu':'Kayıttaki ipucu')}
 <div class="columns">${scene(true)}
 <section class="card stage tapeStage">
 ${found(i)?`<div class="result-top"><strong>${code[i]}</strong><div><span class="kicker">KASET ${pad(i+1)} · 5 LINGOCOIN</span><h2>${route().name}</h2></div></div><div class="sample"><div><b lang="en">${phrases[k][0]}</b><p>${phrases[k][1]}</p></div></div><p>${note}</p>
 <div class="kicker">YAYININ ŞİFRESİ · ${s.found.length} / 7</div>${slots()}`:
 `<span class="kicker">GİZLİ HARF</span><h2>${ask}</h2><div class="choices">${opts.map((c,j)=>`<button class="choice ${guessNo===j?'wrong':''}" data-action="solve" data-key="${j}"><span class="letter">${guessNo===j?icon('x',16):'ABC'[j]}</span>${c}</button>`).join('')}</div>
 ${misses?outcome(false,'Tekrar dinle',misses>=2?phrases[k][1]:'Kaydı yavaşlatabilir veya metni açabilirsin.'):''}`}
 <div class="actions"><button class="link" data-action="launch" data-key="${i}">${icon('retry',16)} Dersi tekrarla</button>
 ${found(i)?`<button class="primary" data-action="${ready()?'radio':'episode'}" data-key="${n}">${icon(ready()?'signal':'play',17)} ${ready()?'Frekansı bul':'Sıradaki bölüm'}</button>`:`<button class="secondary" data-action="audio" data-key="${k}">${icon('listen',16)} Dinle</button>`}</div></section></div>`;
}
function solve(n){
 const i=s.active,t=stories[i];
 if(found(i)||!unit().completions)return;
 if(!tapeHeard&&!tapeText){if(s.auto)say(t[4]);toast('Önce dinle veya metni göster.');return}
 const ok=t[7]===n;
 if(ok){s.found.push(i);tapeText=true}else misses++;
 guessNo=n;trackDay(ok);review(t[4],ok);render();react(ok?'finish':'miss');
 $('announce').textContent=ok?code[i]+' harfi bulundu.':'Tekrar dinle.';
 document.querySelector(ok?'.result-top':'.feedback')?.scrollIntoView({block:'nearest'});
}
const stations=[[883,'Üsküdar','morning'],[964,'Karaköy','evening'],[1032,'Kadıköy','welcome']];
const freqText=f=>(f/10).toFixed(1).replace('.',',');
const station=()=>stations.find(([f])=>f===freq);
function radioPage(){
 const n=nextStop();
 return `${heading('İSTANBUL · FM',s.onAir?'Karaköy yayını':'Kayıp Frekans')}
 <div class="columns"><section class="card receiver">
 <div class="tuner"><div class="between"><span>${icon('signal',25)} FM</span><output id="reading" for="freq">${freqText(freq)} MHz</output></div>
 <label for="freq" id="station">${station()?.[1]||'Sinyal aranıyor'}</label>
 <div class="dial"><input id="freq" type="range" aria-label="Frekans" min="875" max="1080" step="1" value="${freq}"></div>
 <div class="between scale"><span>87,5</span><span>92</span><span>96</span><span>100</span><span>104</span><span>108</span></div></div>
 <div class="presets">${stations.map(([f,name])=>`<button data-action="freq" data-key="${f}" aria-pressed="${freq===f}"><b>${freqText(f)}</b>${name}</button>`).join('')}</div>
 <button class="primary wide" data-action="tune">${icon('play',17)} Yayını dinle</button><div id="signalResult" role="status"></div>
 </section><section class="card scene"><div class="art"><img src="${art(s.onAir?8:7)}" alt=""></div><div class="deck">
 <span class="kicker">${s.onAir?'SEZON FİNALİ':`${s.found.length} / 7 KASET`}</span>
 <h2 class="result-top">${s.onAir?'Mikrofon sende':ready()?'Şifre hangi semt?':'Yedi harf, bir semt'}</h2>
 ${slots()}<p>${s.onAir?'Karaköy’deki küçük stüdyoya ulaştın. Bütün gün duyduğun sesler bir radyo oyununun parçalarıymış. Şimdi sıra sende. Repliklerini seç ve kendi yayınını dinle.':ready()?'Harfleri sırayla oku. Radyoda bu semtin frekansını seçip yayını dinle.':'Kadranı kaydır veya bir semt seç. Her bölümden bir harf al. Yedi harf, kayıp yayının hangi semtten geldiğini söyleyecek.'}</p>
 ${!ready()?`<button data-action="episode" data-key="${n}" class="secondary wide">${icon('tape',17)} ${routes[n].name}</button>`:s.onAir?`<button class="secondary wide" data-action="mix">${icon('bars',19)} Yayınını hazırla</button>`:''}</div></section></div>`;
}
function tune(){
 const sel=station();
 if(!sel){$('signalResult').textContent='Burada yayın yok. Kadranın altındaki üç istasyondan birini seç.';react('miss');return}
 const win=ready()&&freq===964;
 if(win&&!s.onAir){s.onAir=true;render();react('finish');$('announce').textContent='Karaköy yayınını buldun!'}
 say(sel[2]);
 $('signalResult').innerHTML=`<b lang="en">${phrases[sel[2]][0]}</b> · ${phrases[sel[2]][1]}<p>${!ready()?'Kasetlerdeki harfleri topladıktan sonra tekrar gel.':win?'Kayıp yayını buldun!':'İstasyonun adını yedi harfle karşılaştır.'}</p>`;
}
let mixTimer,mixing=false,wasOn=false;
const mixPool=[['hello','morning','evening'],['thirsty','menu','help'],['ordtea','ordcoffee','ordwater'],['here','enjoy','twenty','thirty','forty'],['thanks','night']];
function updateScript(i,k){
 stopMix();
 const m=s.mix;
 m[i]=k;
 if(m[1]==='menu'&&m[2]==='ordwater')m[i===2?1:2]=i===2?'thirsty':'ordtea';
 if(m[3]==='enjoy'&&m[2]!=='ordtea')m[i===3?2:3]=i===3?'ordtea':'here';
 if(m[4]==='night'&&m[0]==='morning')m[i===4?0:4]=i===4?'evening':'thanks';
 document.querySelectorAll('.mixChoice').forEach((el,j)=>{el.value=m[j]});
 save();
}
function mixDesk(){
 if(!s.onAir)return;
 if(!s.mix)s.mix=mixPool.map(a=>a[0]);
 openModal('Kendi radyo oyunun',`<p>Beş replik seç ve diyaloğunu vapur sesi eşliğinde dinle. Diğer satırlar seçimine göre uyarlanır.</p>
 <div class="mixRows">${mixPool.map((items,i)=>`<label>${pad(i+1)}<select class="mixChoice" data-index="${i}" aria-label="${i+1}. replik">${items.map(k=>`<option lang="en" value="${k}" ${s.mix[i]===k?'selected':''}>${phrases[absKey(k)][0]}</option>`).join('')}</select></label>`).join('')}</div>
 <button class="primary wide" data-action="mixPlay" id="mixPlay">${icon('bars',20)} Yayını dinle</button>`);
 save();
}
function stopMix(){
 clearTimeout(mixTimer);
 if(!mixing)return;
 mixing=false;if(!wasOn&&amb)toggleWater();stopAudio();
 if($('mixPlay'))$('mixPlay').textContent='Yayını dinle';
 document.querySelectorAll('.mixRows label').forEach(b=>b.classList.remove('live'));
}
function playMix(){
 if(mixing){stopMix();return}
 mixing=true;wasOn=amb;if(!amb)toggleWater();let i=0;$('mixPlay').textContent='Durdur';
 const next=()=>{
  if(i>=s.mix.length||!$('modal').open){stopMix();return}
  const k=s.mix[i];
  document.querySelectorAll('.mixRows label').forEach((b,j)=>b.classList.toggle('live',j===i));
  say(k,1);mixTimer=setTimeout(next,waveData[k][0]*1000+450);i++;
 };next();
}
function practiceCards(){
 return `<div class="practice">${[['quiz','flash','Kısa tekrar',due().length?due().length+' ifade bekliyor':'3 soruluk mini test'],['listen','listen','Dinle ve seç','Duyduğun ifadeyi bul'],['build','type','Cümle kur','Sözcükleri sırala']].map(([key,ic,name,sub])=>`<button class="card" data-action="practice" data-key="${key}"><span class="sym">${icon(ic,23)}</span><span><b>${name}</b><small>${sub}</small></span></button>`).join('')}</div>`;
}
function practicePage(){
 const k=recordingsList[day()%recordingsList.length];
 return `${heading('GÜNLÜK ÇALIŞMA','Pratik')}
 <div class="practiceTop"><div class="card voiceLab"><div class="deck"><div class="kicker">GÜNÜN REPLİĞİ</div><h2 lang="en">${phrases[k][0]}</h2><p>${phrases[k][1]}</p>${wave(k)}<button class="primary" data-action="studio" data-key="${k}">${icon('mic',20)} Ses provası yap</button></div><img src="${art(8)}" alt=""></div><aside>${goalCard()}<div class="card streakBox">${icon('fire',25)}<strong>${streak()} gün</strong><p>Çalışma serin</p></div></aside></div>
 <div class="sectionTitle"><h2>Üç soruluk turlar</h2></div>${practiceCards()}
 <div class="between sectionTitle"><h2>Tekrar zamanı</h2><button class="link" data-action="words">${icon('book',19)} Defterim</button></div>${due().length?`<div class="vocab">${due().map(entry).join('')}</div>`:'<p>Bugün için bekleyen bir ifaden yok.</p>'}`;
}
function stats(){
 const list=Object.keys(s.review).sort((a,b)=>s.review[a].due-s.review[b].due);
 return `${heading('İLERLEMEM',profileName())}<div class="cityStats"><button data-action="memories" class="link">${icon('album',18)} Anılarım · ${endingCount()}/18</button><button class="link" data-action="room">${icon('room',18)} Odam · ${cityData().owned.length}/6</button><button class="link" data-action="wallet">${money(coins())} Lingocoin</button></div><div class="columns statsGrid"><section class="card deck"><div class="between"><h2>İstanbul rotası</h2><strong>${xp()/10} / 35</strong></div><div class="track"><div style="width:${xp()/350*100}%"></div></div>
 <div class="between summary">${roleName()} · ${xp()} XP <button class="link" data-action="profile">${icon('edit',16)} Profilim</button></div>
 ${routes.map((r,i)=>`<button class="progressRow" data-action="episode" data-key="${i}"><img src="${art(i)}" alt=""><span><b>${r.name}</b><small>${found(i)?'Kaset çözüldü':placeState(i)}</small></span><strong>${s.units[i].max} / 5</strong></button>`).join('')}
 <p class="noteText">Her yeni adım 10 XP kazandırır. Tamamladığın adımları tekrar etmek puanını değiştirmez.</p></section>
 <aside>${goalCard()}<section class="card deck"><h2>Son 7 gün</h2><div class="week">${Array.from({length:7},(_,i)=>{const d=day()+i-6;return `<div class="${s.days.includes(d)?'past':''}"><span>${['Pz','Pt','Sa','Ça','Pe','Cu','Ct'][new Date(d*864e5).getUTCDay()]}</span><b>${s.daily[d]||(s.days.includes(d)?icon('check',17):'–')}</b></div>`}).join('')}</div><p class="noteText">Günlük doğru cevapların · Toplam ${s.days.length} gün çalıştın.</p></section>
 <section class="card deck"><h2>Tekrar takvimi</h2><div class="schedule">${list.length?list.map(k=>`<div class="between reviewrow"><b lang="en">${phrases[k][0]}</b><span>${s.review[k].due<=day()?'Bugün':s.review[k].due===day()+1?'Yarın':`${s.review[k].due-day()} gün sonra`}</span></div>`).join(''):'<p>Çalıştığın ifadeler burada görünür.</p>'}</div><button class="secondary wide" data-action="practice" data-key="quiz">Tekrara başla</button></section></aside></div>${strip()}`;
}
function entry(k){
 return `<article class="card entry" aria-labelledby="entry-${k}">${speaker(k,'İfadeyi dinle')||`<button class="circle" data-action="studio" title="Ses provası" aria-label="Ses provası" data-key="${k}">${icon('mic',20)}</button>`}<div><h3 id="entry-${k}" lang="en">${phrases[k][0]}</h3><p>${phrases[k][1]}</p></div><button class="circle bookmark" data-action="fav" data-key="${k}" aria-pressed="${s.words.includes(k)}" aria-label="İfadeyi kaydet">${icon('bookmark',20)}</button></article>`;
}
function entries(){
 const pool=filter==='all'?Object.keys(phrases):filter==='favs'?s.words:recordingsList;
 const q=wordSearch.toLocaleLowerCase('tr').replaceAll('ı','i').trim();
 const list=pool.filter(k=>phrases[k].join(' ').toLocaleLowerCase('tr').replaceAll('ı','i').includes(q));
 return list.length?`<div class="vocab">${list.map(entry).join('')}</div>`:`<div class="empty card deck"><h3>${q?'İfade bulunamadı.':'Henüz bir ifade kaydetmedin.'}</h3><p>${q?'Başka bir kelime ara.':'Tekrar etmek istediğin ifadeye yer imi ekle.'}</p><button class="secondary" data-action="all">Tümünü göster</button></div>`;
}
function words(){
 return `<div class="heading between"><div><span class="kicker">İNGİLİZCE · TÜRKÇE</span><h1>Defterim</h1></div><button class="primary" data-action="practice" data-key="quiz">Kısa tekrar</button></div>
 <div class="filters"><div>${[['all','Tümü',Object.keys(phrases).length],['favs','Kayıtlı',s.words.length],['voiced','Sesli',recordingsList.length]].map(([k,label,n])=>`<button data-action="${k}" aria-pressed="${filter===k}">${label} (${n})</button>`).join('')}</div><label>${icon('search',19)}<input type="search" aria-label="İfade ara" id="search" value="${escapeHtml(wordSearch)}" placeholder="İfade ara"></label></div>
 <div id="entryList">${entries()}</div>`;
}
function go(page){
 if(view==='world'&&page!=='world'){wKeys.clear();wPath=[];cancelAnimationFrame(wFrame);wFrame=0}
 if(page!=='encounter')wFromMap=false;
 stopAudio();view=page;render(true);
}
function render(jump=false,focus=''){
 if(game9)quitStreet9();
 if(view!=='street')document.documentElement.classList.remove('wide9');
 if(window.location){
  const hash=view==='street'?'#acik-dunya':view==='meydan'?(Meydan.atPage()?window.location.hash:'#meydan'):'';
  if(window.location.hash!==hash&&(hash||streetHash()||Meydan.atPage())){
   try{window.history.replaceState(null,'',hash||window.location.pathname+window.location.search)}catch{}
  }
 }
 document.documentElement.classList.toggle('calm',!s.motion);
 $('app').className=['home','city','street'].includes(view)?'':'wrap sub';$('announce').textContent='';topBar();
 $('app').innerHTML=({city,encounter,mission,room,home,practicePage,words,stats,lesson,tape:tapePage,radio:radioPage,explore:explorePage,world:worldPage,street:streetPage,meydan:Meydan.page}[view])();
 if(view==='street')startStreet9();
 if(view==='meydan')Meydan.mount();
 document.title=({city:'İstanbul’da İngilizce öğren',encounter:cast[friend].title,mission:'Günlük görev',room:'Odam',home:'Kayıp Frekans',lesson:route().name,tape:'Kaset '+pad(s.active+1),radio:'Kayıp yayın',practicePage:'Pratik',words:'Defterim',stats:'İlerlemem',explore:'Keşfet',world:'İstanbul haritası',street:'Açık Dünya',meydan:'Meydan'}[view])+' · Lingoverse';
 if(jump)window.scrollTo(0,0);
 if(focus)$(focus)?.focus({preventScroll:true});
 syncSound();save();
}
let skipClose=false;
function moreActions(a,k,i){
 switch(a){
 case 'map':pinned=nextStop()<0?0:nextStop();showMap();break;
 case 'pin':pinned=i;showMap();document.querySelector('.node.active')?.focus({preventScroll:true});break;
 case 'expand':expanded=!expanded;render();break;
 case 'trailer':if(playing==='fragman')stopAudio();else say('fragman');break;
 case 'ambient':toggleWater();break;
 case 'episode':enter(i);break;
 case 'showTape':tapeText=!tapeText;render();break;
 case 'solve':solve(i);break;
 case 'practicePage':case 'radio':go(a);break;
 case 'freq':$('freq').value=i;$('freq').dispatchEvent(new Event('input',{bubbles:true}));break;
 case 'tune':tune();break;
 case 'mix':stopAudio();mixDesk();break;
 case 'mixPlay':playMix();break;
 case 'studio':stopAudio();studio(k);break;
 case 'newStudio':stopAudio();clearTake();studio(shuffle(recordingsList.filter(v=>v!==studioKey))[0]);break;
 case 'record':take();break;
 case 'mine':listenMine();break;
 default:urbanAction(a,k,i);
 }
}
document.addEventListener('input',e=>{
 if(e.target.id==='search'){wordSearch=e.target.value;$('entryList').innerHTML=entries()}
 if(e.target.id==='freq'){
  stopAudio();freq=+e.target.value;$('reading').textContent=freqText(freq)+' MHz';$('station').textContent=station()?.[1]||'Sinyal aranıyor';
  document.querySelectorAll('.presets button').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.key)===freq));$('signalResult').innerHTML='';
 }
});
document.addEventListener('change',e=>{
 if(e.target.classList.contains('mixChoice')){updateScript(+e.target.dataset.index,e.target.value)}
 if(e.target.id==='ambience')toggleWater();
});
