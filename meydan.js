'use strict';
const Meydan=(()=>{
 // Sabit numara, görseli ve ona bağlı sohbeti birlikte tutar. Sıralama değişebilir.
 const readings=[
  {id:1,topic:'Genel',level:'A1',title:'A table for two',audio:'menu',
   en:'I have a table by the window. There are two cups on it. One is for you.',
   tr:'Pencere kenarında bir masam var. Üzerinde iki fincan var. Biri senin için.',
   start:'I’d like ',example:'I’d like tea, please.'},
  {id:2,topic:'İstanbul',level:'A1',title:'The last ferry',audio:'walkQ0',
   en:'We run to the pier. The last ferry is already on the water. My friend looks at me and laughs.',
   tr:'İskeleye koşuyoruz. Son vapur çoktan açılmış. Arkadaşım bana bakıp gülüyor.',
   start:'Let’s ',example:'Let’s take the bus.'},
  {id:3,topic:'İngilizce',level:'A1',title:'One ticket, please',audio:'whereTo',
   en:'Today I buy a ticket in English for the first time. I say, “One ticket, please.” The woman smiles and asks me a question.',
   tr:'Bugün ilk kez İngilizce konuşarak bilet alıyorum. “Bir bilet, lütfen” diyorum. Kadın gülümseyip bana bir soru soruyor.',
   start:'To ',example:'To Kadıköy, please.'},
  {id:4,topic:'Yemek',level:'A1',title:'Sunday breakfast',audio:'walkQ3',
   en:'On Sundays, my brother buys warm simit. I make tea. We sit on the balcony and watch the birds.',
   tr:'Pazar günleri kardeşim sıcak simit alır. Ben çay demlerim. Balkonda oturup kuşları izleriz.',
   start:'I need ',example:'I need bread and cheese.'},
  {id:5,topic:'Yemek',level:'A1',title:'A bag of cherries',audio:'thirsty',
   en:'We have enough money for one bag of fruit. The cherries look good, but the peaches smell amazing.',
   tr:'Bir torba meyve alacak kadar paramız var. Kirazlar güzel görünüyor ama şeftaliler harika kokuyor.',
   start:'I’d like some ',example:'I’d like some peaches.'},
  {id:6,topic:'İngilizce',level:'A2',title:'A letter on the tram',audio:'walkQ8',
   en:'I found a letter on the red tram. It had no name, just a drawing of a cat. When I got off, I saw the same cat at the stop.',
   tr:'Kırmızı tramvayda bir mektup buldum. Üzerinde isim yoktu, sadece bir kedi resmi vardı. İnince aynı kediyi durakta gördüm.',
   start:'The cat ',example:'The cat followed me home.'},
  {id:7,topic:'İstanbul',level:'A1',title:'Galata at sunset',audio:'walkQ1',
   en:'The sky is pink and the lights are on. I take a photo of the tower. My phone is full, so I just sit and look.',
   tr:'Gökyüzü pembe ve ışıklar yanıyor. Kulenin fotoğrafını çekiyorum. Telefonumun hafızası dolu, ben de oturup manzarayı seyrediyorum.',
   start:'I think it’s ',example:'I think it’s beautiful.'},
  {id:8,topic:'Müzik',level:'A2',title:'Side B',audio:'walkA9',
   en:'I found an old tape in a box. On the first side, my dad is singing. On the other side, he is teaching me a song on the guitar.',
   tr:'Bir kutuda eski bir kaset buldum. İlk yüzünde babam şarkı söylüyor. Diğer yüzünde bana gitarda bir şarkı öğretiyor.',
   start:'I can ',example:'I can play one song on the guitar.'},
  {id:9,topic:'Müzik',level:'A2',title:'Midnight radio',audio:'walkQ10',
   en:'At midnight, a song comes on the radio. I close my eyes. I can almost hear the rain on the roof. Listen to your favourite song for a moment.',
   tr:'Gece yarısı radyoda bir şarkı çalıyor. Gözlerimi kapatıyorum. Neredeyse çatıya düşen yağmuru duyabiliyorum. Bir an için en sevdiğin şarkıyı dinle.',
   start:'It sounds like ',example:'It sounds like waves on the beach.'}
 ];
 const topics=['Genel','İstanbul','Yemek','Müzik','İngilizce'];
 // Her konuya bir sesli soru ve başlangıç kalıbı. İçerik, kullanıcının
 // yazdığı metinden ayrı tutulur. Taslağa yalnızca kullanıcı isterse girer.
 const ideas=[
  ['What made you smile today?','Bugün seni ne gülümsetti?','Today I ','Bugün ben…'],
  ['Where do you like to go in Istanbul?','İstanbul’da nereye gitmeyi seversin?','I like going to ','… gitmeyi severim.'],
  ['What do you usually have for breakfast?','Kahvaltıda genelde ne yersin?','For breakfast, I usually have ','Kahvaltıda genelde … yerim.'],
  ['What song do you play on repeat?','Hangi şarkıyı tekrar tekrar dinlersin?','I love listening to ','… dinlemeyi seviyorum.'],
  ['What new word did you learn today?','Bugün hangi yeni kelimeyi öğrendin?','Today I learned ','Bugün … öğrendim.']
 ];
 const translations=['Çay istiyorum, lütfen.','Otobüse binelim.','Kadıköy’e, lütfen.','Ekmeğe ve peynire ihtiyacım var.','Biraz şeftali istiyorum.','Kedi beni eve kadar takip etti.','Bence çok güzel.','Bir şarkı çalabiliyorum.','Sahildeki dalgalar gibi geliyor.'];
 let ideaIndex=0;
 const ideaOf=()=>topic?topics.indexOf(topic):ideaIndex;
 function promptCard(){
  const i=ideaOf(),[q,tr]=ideas[i];
  return `<div class="mCardIdea">
   <div class="mIdeaText">
    <span class="mHint">${icon('bulb',16)} Sohbet fikri · ${topics[i]}</span>
    <div class="mAsk"><strong lang="en">${q}</strong>${speaker('prompt'+i,'Örnek soruyu dinle')}</div>
    <p>${tr}</p>
   </div>
   <div class="mActions"><button class="mUse" data-m="use-idea">${icon('edit',17)} Soruyu kullan</button>
    ${topic?'':`<button class="link" data-m="next-idea">${icon('retry',16)} Başka soru</button>`}</div>
   </div>`;
 }
 function ideasFor(topicName){
  const i=Math.max(0,topics.indexOf(topicName)),[q,tr,start,mean]=ideas[i];
  return `<div class="mExample"><button type="button" data-m="phrase" data-id="${i}"><span lang="en">${q}</span><small>${tr}</small></button>
   ${speaker('prompt'+i,'Örnek soruyu dinle')}</div>
   <button type="button" class="mPattern" data-m="phrase" data-part="start" data-id="${i}"><span lang="en">${start}…</span><small>${mean}</small></button>`;
 }
 const api=MeydanAPI,ns='lingoverse-meydan-',prefix='#meydan/kart/';
 const atPage=()=>window.location?.hash==='#meydan'||window.location?.hash?.startsWith(prefix);
 const today=()=>readings[day()%readings.length];
 const findStory=id=>readings.find(r=>r.id===id);
 const question=r=>phrases[r.audio][0];
 const esc=value=>escapeHtml(String(value??''));
 const positive=id=>Number.isSafeInteger(id)&&id>0;
 const cleanBody=t=>t.trim().length>0&&t.length<=280&&!/(?:https?:|www\.|[\w.+-]+@[\w.-]+\.|(?:\d[\s().+-]*){10}|[\u202a-\u202e\u2066-\u2069])/iu.test(t);
 const cleanName=t=>/^[\p{L}\p{N}][\p{L}\p{N}_ -]{1,19}$/u.test(t)&&!/(?:\d[ _-]*){7}/.test(t)&&!/^(lingoverse|admin|moderator|moderatör|yönetici)$/iu.test(t);
 let topic='',savedOnly=false,feed=[],counts={},more=false,loading=false,requestId=0,warning='',incoming;
 function get(k,base){
  try{return JSON.parse(localStorage.getItem(ns+k))??base}catch{return base}
 }
 function put(k,value){
  try{localStorage.setItem(ns+k,JSON.stringify(value));return true}catch{return false}
 }
 const starList=get('okuma',[]),saved=new Set(Array.isArray(starList)?starList.filter(findStory):[]);
 const keyOf=d=>d.card?'kart':d.thread;
 const drafts=new Map();
 const stored=get('taslaklar',[]);
 if(Array.isArray(stored))for(const d of stored){
  if(d&&Number.isSafeInteger(d.thread)&&d.thread>=-readings.length&&typeof d.body==='string'&&topics.includes(d.topic))drafts.set(keyOf(d),d);
 }
 function rememberDraft(d){
  if(d.body.trim())drafts.set(keyOf(d),d);else drafts.delete(keyOf(d));
  updateDraftLink();
  return put('taslaklar',[...drafts.values()]);
 }
 function invite(){
  return `<button class="mInvite" data-action="meydan"><span class="homeArt"><img alt="" src="assets/bolum${today().id}.webp"></span>
   <span><b>${icon('chat',16)} Meydan · Günün sorusu</b><em lang="en">${question(today())}</em></span>${icon('forward',21)}</button>`;
 }
 function reading(r,main=false){
  const marked=saved.has(r.id),n=counts[r.id]||0,slot=(main?'lead-':'')+r.id;
  return `<article class="mRead${main?' mLead':''}" id="my-read-${slot}">
   <div class="mArt"><img src="assets/bolum${r.id}.webp" alt="" ${main?'fetchpriority="high"':'loading="lazy"'} width="506" height="335"></div>
   <div class="mCopy">
    <div class="mMeta"><span>${main?'Günün sorusu':r.topic}</span><span class="mLevel">${r.level}</span>
     <button type="button" data-m="save" data-id="${r.id}" aria-label="${marked?'Kaydedilenlerden çıkar':'Yazıyı kaydet'}" aria-pressed="${marked}">${icon('bookmark',19)}</button>
    </div>
    <h${main?2:3} lang="en">${r.title}</h${main?2:3}>
    <p lang="en">${r.en}</p>
    <div class="mQuestion"><strong lang="en">${question(r)}</strong>${speaker(r.audio,'Soruyu dinle')}</div>
    <div class="mMeaning" id="my-tr-${slot}" hidden>${r.tr} <b>${phrases[r.audio][1]}</b></div>
    <div class="mActions">
     <button class="${main?'primary':'mAnswer'}" data-m="reply" data-id="-${r.id}">${icon('chat',18)}<span>${n?Number(n)+' yanıt':'Yanıtla'}</span></button>
     <button class="link" data-m="translate" aria-expanded="false" aria-controls="my-tr-${slot}">${icon('tr',18)}<span>Türkçesi</span></button>
    </div>
   </div></article>`;
 }
 function options(value,all=false){
  return (all?'<option value="">Tüm konular</option>':'')+topics.map(t=>`<option${value===t?' selected':''}>${t}</option>`).join('');
 }
 function library(){
  const available=readings.filter(r=>(savedOnly?saved.has(r.id):r!==today())&&(!topic||r.topic===topic));
  return available.map(r=>reading(r)).join('')||`<p class="mEmpty">${savedOnly?'Bir yazının sağ üstündeki ayraçla buraya kaydedebilirsin.':'Bu konudaki yazıyı yukarıda bulabilirsin.'}</p>`;
 }
 function draftLabel(){return drafts.size?'Taslaklarım ('+drafts.size+')':''}
 function updateDraftLink(){
  const b=$('my-drafts');
  if(b){b.textContent=draftLabel();b.hidden=!drafts.size}
 }
 function page(){
  ideaIndex=day()%ideas.length;
  requestId++;loading=false;
  incoming=readLink();
  return `<section id="meydan-page">
    <div class="mHeading"><h1>Meydan</h1>
     <div class="mTools"><button class="link" id="my-drafts" data-m="drafts" ${drafts.size?'':'hidden'}>${draftLabel()}</button>
     <button class="primary" data-m="write">${icon('edit',19)} Yazı yaz</button></div>
      <p>Bir yazı oku, tek bir İngilizce cümleyle sohbete katıl.</p></div>
    ${incomingHTML()}
    <div class="mLeadWrap">${reading(today(),true)}</div>
    <div class="mTabs">
     ${api.enabled?'<h2>Sohbetler</h2>':''}
     <div class="mTopics" role="group" aria-label="Konu seç">${['',...topics].map((t,i)=>`<button data-m="topic" data-id="${i}" aria-pressed="${t===topic}">${t||'Tümü'}</button>`).join('')}</div>
     <label class="mFilter"><span class="sr-only">Konu seç</span><select id="my-topic">${options(topic,true)}</select></label>
     ${api.enabled?`<button class="link" data-m="reload" aria-label="Yenile" title="Yenile">${icon('retry',17)}<span>Yenile</span></button>`:''}</div>
    ${api.enabled?`<section class="mTalk" aria-label="Sohbetler">
     <p id="my-status" role="status"></p>
     <button id="my-new" aria-live="polite" class="mNew" data-m="reload" hidden></button>
     <div id="my-active"></div>
     <div id="my-feed">${feedHTML()}</div></section>`:''}
    <button class="link mHelp" data-m="help">${icon('bulb',17)} Nasıl yazılır?</button>
    <div class="mRow"><h2>İstanbul’dan kısa yazılar</h2>
     <button class="link" data-m="saved" aria-pressed="${savedOnly}">${icon('bookmark',17)} Kaydettiklerim</button></div>
    <div class="mLibrary" id="my-library">${library()}</div>
   </section>`;
 }
 let watching=false;
 function mount(){
  if(!api.enabled)return;
  if(!watching){
   watching=true;
   setInterval(checkUpdates,20000);
   document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkUpdates()});
   window.addEventListener('online',checkUpdates);
  }
  loadFeed();
 }
 function setTopic(t){
  if(t===topic)return;
  if(playing.startsWith('prompt'))stopAudio();
  topic=t;feed=[];more=false;
  $('my-topic').value=t;
  document.querySelectorAll('[data-m="topic"]').forEach(b=>b.setAttribute('aria-pressed',String((topics[+b.dataset.id-1]||'')===topic)));
  if(api.enabled){$('my-feed').innerHTML='';showCounts();loadFeed()}
  refreshCards();
 }
 function refreshCards(){
  $('my-library').innerHTML=library();
  syncSound();
 }
 function showCounts(){
  const active=readings.filter(r=>counts[r.id]>0&&(!topic||topic===r.topic)).sort((a,b)=>counts[b.id]-counts[a.id]);
  if($('my-active'))$('my-active').innerHTML=active.length?`<div class="mOngoing"><span>${icon('chat',16)} Yazılardaki sohbetler</span>
    ${active.map(r=>`<button data-m="reply" data-id="-${r.id}"><span lang="en">${r.title}</span> · ${Number(counts[r.id])} yanıt</button>`).join('')}</div>`:'';
  readings.forEach(r=>{
   document.querySelectorAll(`.mRead [data-m="reply"][data-id="-${r.id}"] span`).forEach(el=>el.textContent=counts[r.id]?Number(counts[r.id])+' yanıt':'Yanıtla');
  });
 }
 function mark(id){
  if(!findStory(id))return;
  if(saved.has(id))saved.delete(id);else saved.add(id);
  const ok=put('okuma',[...saved]),on=saved.has(id);
  document.querySelectorAll(`[data-m="save"][data-id="${id}"]`).forEach(btn=>{
   btn.setAttribute('aria-pressed',String(on));
   btn.setAttribute('aria-label',on?'Kaydedilenlerden çıkar':'Yazıyı kaydet');
  });
  if(savedOnly)refreshCards();
  toast(!ok?'Değişiklik yalnızca bu sekmede kalacak.':on?'Yazıyı kaydettin.':'Yazı kaydedilenlerden çıkarıldı.');
 }

 // Ortak akış. Ana yazı 0, bir yazıya yanıt pozitif, bir okumaya yanıt negatif kimlik taşır.
 function postHTML(p,reply=false){
  if(!positive(p.id))return '';
  const initial=String(p.nick||'').trim().slice(0,1).toLocaleUpperCase('tr-TR');
  const when=new Date(p.created_at).toLocaleString('tr-TR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  return `<article class="mPost" data-post="${p.id}">
    <div class="mBy"><i aria-hidden="true" class="mInitial hue${(initial.charCodeAt(0)||0)%4}">${esc(initial)}</i><b dir="auto">${esc(p.nick)}</b>${p.mine?'<span>Sen</span>':''}<span>${esc(p.topic)}</span><time>${esc(when)}</time></div>
    <p dir="auto">${esc(p.body)}</p>
    <div class="mActions">
     ${reply?(p.mine?'':`<button class="mAnswer" data-m="address" data-id="${p.id}">${icon('chat',17)} Yanıtla</button>`):`<button class="mAnswer"  data-m="reply" data-id="${p.id}">${icon('chat',17)} ${p.replies?Number(p.replies)+' yanıt':'Yanıtla'}</button>`}
     <button class="link mHeart" data-id="${p.id}" data-m="like" aria-pressed="${!!p.liked}" aria-label="Beğen">${icon('heart',17)} <span>${Number(p.likes)||0}</span></button>
     <button class="link mMuted" data-m="${p.mine?'delete':'report'}" data-id="${p.id}">${p.mine?'Sil':'Bildir'}</button>
    </div></article>`;
 }
 function feedHTML(){
  if(!feed.length)return loading||warning?'':`<div id="my-idea">${promptCard()}</div>`;
  return feed.map(p=>postHTML(p)).join('')+(more?'<button class="link" data-m="more">Daha çok yazı göster</button>':'');
 }
 async function loadFeed(append=false){
  if(view!=='meydan'||!api.enabled||(append&&loading))return;
  const id=++requestId,box=$('my-feed');
  loading=true;warning='';$('my-new').hidden=true;
  $('my-status').textContent='Sohbetler yükleniyor…';
  try{
   const data=await api.list(0,topic,append?feed.at(-1)?.id:null);
   if(id!==requestId||view!=='meydan')return;
   feed=(append?feed:[]).concat(data.posts);
   counts=data.counts||{};more=data.more;
   showCounts();
  }catch(e){
   if(id!==requestId||view!=='meydan')return;
   warning=api.message(e);
  }finally{
   if(id===requestId&&view==='meydan'){
    loading=false;
    $('my-status').textContent=warning;
    box.innerHTML=feedHTML();syncSound();
   }
  }
 }
 // Bir konuşma açıkken sadece o diziyi denetle. Oturum açmadan da
 // okunabilir. Kullanıcı yazı okurken, yazarken veya sayfalama yaparken
 // mevcut listeyi baştan çizme, yeni yazıları bir düğmeyle haber ver.
 let replies=[],nextReply=false,replyLoad=0,checking=false,busyActions=0;
 async function checkUpdates(){
  if(!api.enabled||checking||loading||busyActions||view!=='meydan'||document.hidden||navigator.onLine===false)return;
  const modal=$('modal'),reply=modal.open;
  const box=reply?$('my-replies'):$('my-feed'),notice=reply?$('my-new-replies'):$('my-new');
  if(!box||!notice||box.getAttribute('aria-busy')==='true'||(reply&&(!composing?.thread||composing.byLink||$('my-form')?.dataset.busy)))return;
  const version=reply?replyLoad:requestId,thread=reply?composing.thread:0;
  checking=true;
  try{
   const data=await api.list(thread,reply?'':topic);
   if(!box.isConnected||modal.open!==reply||version!==(reply?replyLoad:requestId)||busyActions||view!=='meydan')return;
   if(!reply){
    const changed=Object.keys({...counts,...data.counts}).some(k=>counts[k]!==data.counts?.[k]);
    if(changed){counts=data.counts||{};showCounts()}
   }
   const current=reply?replies:feed,latest=data.posts;
   if(!reply&&warning&&!current.length&&latest.length){
    feed=latest;more=data.more;box.innerHTML=feedHTML();
    notice.hidden=true;
   }else{
    const was=current.slice(0,20);
    const changed=was.length!==latest.length||latest.some((p,i)=>p.id!==was[i]?.id||p.replies!==was[i]?.replies||p.likes!==was[i]?.likes||p.liked!==was[i]?.liked);
    notice.hidden=!changed;
    if(changed){
     const n=latest.filter(p=>p.id>(was[0]?.id||0)).length;
     notice.textContent=n?`${n}${n===20&&data.more?'+':''} yeni ${reply?'yanıt':'yazı'} göster`:reply?'Yanıtları güncelle':'Sohbetleri güncelle';
    }
   }
   if(!reply&&warning){warning='';$('my-status').textContent='';if(!latest.length)box.innerHTML=feedHTML()}
  }catch{
   // Geçici kesintide taslağı ve okunmakta olan yazıları koru.
  }finally{checking=false}
 }
 function drawReplies(box){
  box.innerHTML=(replies.length?replies.map(p=>postHTML(p,true)).join(''):'<p>Henüz yanıt yok. İlk cümleyi sen yaz.</p>')+
   (nextReply?'<button class="link" data-m="older">Önceki yanıtlar</button>':'');
 }
 async function loadReplies(thread,append=false){
  const box=$('my-replies'),id=++replyLoad;
  if(!box||!api.enabled)return;
  box.setAttribute('aria-busy','true');
  try{
   const data=await api.list(thread,'',append?replies.at(-1)?.id:null);
   if(id!==replyLoad||!box.isConnected)return;
   replies=(append?replies:[]).concat(data.posts);
   nextReply=data.more;
   drawReplies(box);
   $('my-new-replies').hidden=true;
  }catch(e){
   if(id===replyLoad&&box.isConnected)box.innerHTML=`<p>${esc(api.message(e))}</p><button class="link" data-m="refresh">Tekrar dene</button>`;
  }finally{if(id===replyLoad)box.removeAttribute('aria-busy')}
 }
 async function reactTo(b,id,kind){
  if(!api.enabled||!positive(id))return;
  const p=[...feed,...replies].find(p=>p.id===id);
  if(!p)return;
  if(kind==='delete'&&!window.confirm('Yazın ve altındaki yanıtlar silinsin mi?'))return;
  if(kind==='report'&&!window.confirm('Bu yazıyı inceleme için bildirmek istiyor musun?'))return;
  if(kind==='like'&&p.liked)kind='unlike';
  b.disabled=true;busyActions++;
  try{
   const result=await api.action(id,kind);
   if(kind==='like'||kind==='unlike'){
    p.liked=kind==='like';p.likes=result.likes;
    b.setAttribute('aria-pressed',String(p.liked));
    b.querySelector('span').textContent=p.likes;
   }else{
    toast(kind==='delete'?'Yazın silindi.':'Bildirimin alındı. Yazı artık sana gösterilmeyecek.');
    if(view==='meydan'){
     if($('modal').open&&$('my-replies'))loadReplies(composing.thread);
     loadFeed();
    }
   }
  }catch(e){if($('modal').open&&$('my-error'))$('my-error').textContent=api.message(e);else toast(api.message(e))}
  finally{b.disabled=false;busyActions--}
 }
 // Kartın içeriği, alıcı bağlantıyı açtığında yalnızca tarayıcıda okunur.
 // Her yeni kart sadece gönderenin kendi cümlesini taşır.
 function cardURL(nick,body,story){
  const value=JSON.stringify([nick,body,story]);
  const payload=btoa(String.fromCharCode(...new TextEncoder().encode(value))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const base=window.location.protocol==='file:'?'https://evrnkir.github.io/lingoverse/':window.location.origin+window.location.pathname;
  return base+prefix+payload;
 }
 function readLink(){
  const hash=window.location?.hash||'';
  if(!hash.startsWith(prefix))return null;
  try{
   const encoded=hash.slice(prefix.length);
   if(!/^[\w-]{1,2000}$/.test(encoded))throw Error();
   const binary=atob(encoded.replace(/-/g,'+').replace(/_/g,'/'));
   const [nick,body,story]=JSON.parse(new TextDecoder().decode(Uint8Array.from(binary,c=>c.charCodeAt(0))));
   if(typeof nick!=='string'||!cleanName(nick)||typeof body!=='string'||!cleanBody(body)||!(story===0||findStory(story)))throw Error();
   return {nick,body,story};
  }catch{return {invalid:true}}
 }
 function incomingHTML(){
  if(!incoming)return '';
  const r=findStory(incoming.story);
  return `<article class="mPost mIncoming">
    <div class="mBy"><span>Bağlantıyla gelen kart</span><button class="link" data-m="dismiss">Kapat ${icon('x',16)}</button></div>
    ${incoming.invalid?'<p>Bu bağlantı eksik veya bozuk. Gönderenden yeni bir kart isteyebilirsin.</p>':`
    <h2 dir="auto">${esc(incoming.nick)}</h2>
    ${r?`<b lang="en">${question(r)}</b>`:''}
    <p dir="auto">${esc(incoming.body)}</p>
    <button class="secondary" data-m="respond">${icon('chat',18)} Yanıt kartı yaz</button>
    <small>Takma ad doğrulanmaz. Yanıtını bir bağlantıyla arkadaşına geri gönderebilirsin.</small>`}
   </article>`;
 }
 function makeCard(){
  const draft=fields();
  if(!validate(draft))return;
  const share=$('my-share'),url=cardURL(draft.nick,draft.body.trim(),Math.max(0,-draft.thread));
  share.hidden=false;
  share.innerHTML=`<label>Kart bağlantısı<input id="my-url" readonly aria-label="Kart bağlantısı"></label>
   <button type="button" class="secondary" data-m="copy">Bağlantıyı kopyala</button>
   ${navigator.share?'<button type="button" class="secondary" data-m="share">Gönder</button>':''}
   <p role="status" id="my-copied">Bağlantıyı arkadaşına gönder. Yanıtını yeni bir kartla sana iletebilir.</p>`;
  $('my-url').value=url;share.scrollIntoView({block:'nearest'});
 }
 async function copyCard(native){
  const field=$('my-url'),note=$('my-copied');
  try{
   if(native)await navigator.share({title:'Lingoverse · Meydan',url:field.value});
   else{await navigator.clipboard.writeText(field.value);note.textContent='Bağlantı kopyalandı.'}
  }catch(e){
   if(e.name!=='AbortError'){field.focus();field.select();note.textContent='Seçilen bağlantıyı kopyalayıp gönderebilirsin.'}
  }
 }

 let composing;
 const fields=()=>({...composing,nick:$('my-nick').value.trim(),topic:$('my-category').value,body:$('my-text').value});
 function record(){
  const d=fields();
  $('my-share').hidden=true;
  $('my-error').textContent='';
  $('my-length').textContent=d.body.length+' / 280';
  const stored=rememberDraft(d);
  $('my-local').textContent=!d.body.trim()?'':stored?'Taslak bu tarayıcıda saklandı.':'Taslak yalnızca bu sekmede saklanıyor.';
 }
 function validate(d){
  const msg=$('my-error');
  msg.textContent='';
  if(!cleanName(d.nick)){
   msg.textContent='2–20 karakterlik bir takma ad seç. Harf, rakam, boşluk, kısa çizgi ve alt çizgi kullanabilirsin.';
   $('my-nick').focus();return false;
  }
  if(!cleanBody(d.body)){
   msg.textContent=d.body.trim()?'Bağlantı, e-posta veya telefon bilgisi eklemeden yaz.':'Önce bir cümle yaz.';
   $('my-text').focus();return false;
  }
  return true;
 }
 function dialog(title,html){
  openModal(title,html);
  $('modal').className='mDialog';
  $('modal').scrollTop=0;
 }
 function listDrafts(){
  if(!drafts.size){$('modal').close();return}
  dialog('Taslaklarım',`<p>Yalnızca bu tarayıcıda görünür. Hiçbiri kendiliğinden paylaşılmaz.</p>
   ${[...drafts].reverse().map(([key,d])=>{
    const target=d.card?'Yanıt kartı':d.thread<0?findStory(-d.thread).title:d.thread?'Sohbete yanıt':'Yeni yazı';
    return `<div class="mDraft"><button data-m="resume" data-id="${key}"><b>${target}</b><span dir="auto">${esc(d.body)}</span></button>
     <button data-m="discard" data-id="${key}" class="link">Sil</button></div>`;
   }).join('')}`);
 }
 function addText(text,front=false){
  const field=$('my-text');
  if(!field||field.disabled)return;
  const current=field.value;
  const join=current.trim()&&!/\s$/.test(current)?' ':'';
  const next=front?text+current:current+join+text;
  if(current.includes(text.trim())){$('my-error').textContent='Bu ifade zaten yazında var.';field.focus();return}
  if(next.length>280){$('my-error').textContent='Bu ifade için yer kalmadı. Yazını biraz kısalt.';return}
  field.value=next;record();field.focus();field.setSelectionRange?.(next.length,next.length);
 }
 function compose(thread,card=false,prompt=-1){
  stopAudio();
  const story=findStory(-thread),root=feed.find(p=>p.id===thread);
  const d=drafts.get(card?'kart':thread);
  if(thread<0&&!story||thread>0&&!root&&!d)return;
  const isReply=thread!==0,publicMode=api.enabled&&!card;
  const hasReplies=publicMode&&(story?counts[story.id]:root?.replies);
  const category=story?.topic||root?.topic||d?.topic||topics[prompt]||topic||topics[0];
  const starter=story?.start||(isReply||card?'I think ':'Today I ');
  const example=story?.example||(isReply||card?'I think that’s a good idea.':'Today I learned a new word. What did you learn?');
  const canChoose=publicMode&&thread<=0;
  const byLink=!publicMode||(canChoose&&!!d&&d.byLink!==false);
  const publicLabel=isReply?'Yanıtı paylaş':'Meydan’da paylaş';
  const linkLabel='Kart bağlantısı oluştur';
  composing={thread,card,byLink};
  const quote=card&&incoming?.body?incoming:root;
  const suggested=story?`<button type="button" class="mPattern" data-m="sample"><span lang="en">${story.example}</span><small>${translations[story.id-1]}</small></button>`:
    isReply||card?[['I agree because ','Katılıyorum çünkü…'],['What about you?','Peki ya sen?'],['Can you give an example?','Bir örnek verebilir misin?']].map(([en,tr],i)=>`<button type="button" class="mPattern" data-m="sample"><span lang="en">${en}${i?'':'…'}</span><small>${tr}</small></button>`).join(''):ideasFor(category);
  const title=card?'Yanıt kartı':isReply?'Sohbete katıl':'Yazı yaz';
  dialog(title,`
   ${story?`<div class="mPrompt"><div><b lang="en">${question(story)}</b><small>${phrases[story.audio][1]}</small></div>${speaker(story.audio,'Soruyu dinle')}</div>`:''}
   ${quote?`<blockquote><b>${esc(quote.nick)}</b><p dir="auto">${esc(quote.body)}</p></blockquote>`:''}
   ${hasReplies?`<button class="link mJump" data-m="jump">${icon('chat',16)} ${Number(hasReplies)} yanıtı gör ${icon('down',16)}</button>`:''}
   <form id="my-form">
    ${canChoose?`<fieldset class="mDestination"><legend class="sr-only">Yazını nasıl paylaşacaksın?</legend>
     <label><input type="radio" name="delivery" value="public" ${byLink?'':'checked'}><span>${icon('chat',16)} Meydan</span></label>
     <label><input type="radio" name="delivery" value="link" ${byLink?'checked':''}><span>${icon('edit',16)} Arkadaşa kart</span></label>
    </fieldset>`:''}
    <div class="mPair">
     <label>Takma ad<input type="text" id="my-nick" placeholder="Örn. Martı" maxlength="20" autocomplete="off" required></label>
     <label ${isReply||card?'hidden':''}>Konu<select id="my-category">${options(category)}</select></label>
    </div>
    <label>${isReply||card?'Yanıtın':'Yazın'}<textarea id="my-text" lang="en" placeholder="${esc(example)}" maxlength="280" required rows="3"></textarea></label>
    <div class="mCounter"><button type="button" data-m="starter" class="link">${icon('bulb',16)} <span lang="en" id="my-starter">${isReply||card?starter:ideas[topics.indexOf(category)][2]}…</span> ile başla</button>
    <small id="my-length">0 / 280</small></div>
    <details class="mSuggestions" ${!isReply&&!card&&!d?.body&&prompt<0?'open':''}>
      <summary>${isReply||card?'Yanıt önerileri':'Cümle önerileri'}</summary>
      <div class="mSuggest" id="my-suggest">${suggested}</div>
    </details>
    <small id="my-local"></small>
    ${publicMode?`<div id="my-public" ${byLink?'hidden':''}><label class="mAccept"><input id="my-consent" type="checkbox" ${byLink?'':'required'}>
      <span>Takma adım ve yazım herkese açık olacak. Saygılı yazacağım ve kişisel bilgilerimi paylaşmayacağım.</span></label>
     <details><summary>Yazım nerede saklanır?</summary><p>Yazın, takma adın, zaman ve anonim oturum kimliğin Supabase’de saklanır. Oturumun bu tarayıcıya bağlı. Site verilerini silersen yazını silme erişimini kaybedebilirsin. Bir ana yazıyı silmek yanıtlarını da kaldırır. Bildirimler diğer ziyaretçilere gösterilmez.</p></details></div>`:''}
    <p class="mExplain" id="my-private" ${byLink?'':'hidden'}>${card?'Yanıtını yeni bir bağlantıyla gönder.':publicMode?'Kartın Meydan’da görünmez.':'Ortak akış henüz açık değil. Arkadaşına bir sohbet kartı gönderebilirsin.'} Bağlantıya sahip herkes takma adını ve yazını okuyabilir. Kişisel bilgi ekleme. Gönderilen bağlantı geri alınamaz.</p>
    <p role="alert" id="my-error"></p>
    <div class="mTools">
     <button type="button" class="link" data-action="close">Kapat</button>
     <button type="submit" id="my-send" class="primary">${byLink?linkLabel:publicLabel}</button>
    </div>
    <div id="my-share" hidden></div>
   </form>
   ${isReply&&publicMode?`<div class="mRow"><h3>Yanıtlar</h3><button class="link" data-m="refresh">${icon('retry',16)} Yenile</button></div><button id="my-new-replies" aria-live="polite" class="mNew" data-m="refresh" hidden></button><div id="my-replies" tabindex="-1">Yanıtlar yükleniyor…</div>`:''}`);
  const form=$('my-form'),field=$('my-text');
  $('my-nick').value=d?.nick||get('takma-ad','');
  field.value=d?.body||'';
  $('my-length').textContent=field.value.length+' / 280';
  form.oninput=e=>{if(['my-text','my-nick','my-category'].includes(e.target.id))record()};
  form.onchange=e=>{
   if(e.target.id==='my-category'&&!isReply&&!card){
    if(playing.startsWith('prompt'))stopAudio();
    $('my-suggest').innerHTML=ideasFor(e.target.value);
    $('my-starter').textContent=ideas[topics.indexOf(e.target.value)][2]+'…';
    record();return;
   }
   if(e.target.name!=='delivery')return;
   composing.byLink=e.target.value==='link';
   $('my-public').hidden=composing.byLink;
   $('my-consent').required=!composing.byLink;
   $('my-consent').checked=false;
   $('my-private').hidden=!composing.byLink;
   $('my-send').textContent=composing.byLink?linkLabel:publicLabel;
   record();
  };
  form.onsubmit=e=>{
   e.preventDefault();
   if(composing.byLink)makeCard();
   else if(publicMode)publish(form);
  };
  form.querySelector('[data-m="starter"]').onclick=()=>{
   const phrase=isReply||card?starter:ideas[topics.indexOf($('my-category').value)][2];
   if(!field.value.trim()){field.value=phrase;record()}
   else if(!field.value.startsWith(phrase))addText(phrase,!field.value.trimStart().startsWith('@'));
   field.focus();
  };
  if(prompt>=0){
   if(!field.value.trim()){field.value=ideas[prompt][0];record()}
   else $('my-error').textContent='Mevcut taslağını açtık. Yazını değiştirmedik.';
  }
  replies=[];
  if(isReply&&publicMode)loadReplies(thread);
 }
 async function publish(form){
  if(form.dataset.busy||composing.byLink||!$('my-consent').checked)return;
  const d=fields();
  if(!validate(d))return;
  form.dataset.busy='yes';
  const msg=$('my-error');
  const controls=[...form.querySelectorAll('button:not([data-action="close"]),input,textarea,select')];
  controls.forEach(x=>x.disabled=true);
  msg.textContent='Paylaşılıyor…';
  try{
   const ownId=await api.post({...d,body:d.body.trim()});
   if(!positive(ownId))throw Error();
   put('takma-ad',d.nick);
   if(drafts.get(keyOf(d))?.body===d.body)rememberDraft({...d,body:''});
   if(form.isConnected&&$('modal').open){
    if(d.thread){
     $('my-text').value='';$('my-consent').checked=false;
     $('my-length').textContent='0 / 280';$('my-local').textContent='';
     msg.textContent='Yanıtın paylaşıldı.';
     loadReplies(d.thread);
    }else{
     $('modal').close();toast('Yazın Meydan’da paylaşıldı.');
     topic='';$('my-topic').value='';
     document.querySelectorAll('[data-m="topic"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id==='0')));
     refreshCards();
     document.querySelector('.mTalk')?.scrollIntoView({block:'nearest'});
    }
   }else toast('Yazın Meydan’da paylaşıldı.');
   loadFeed();
  }catch(e){
   msg.textContent=api.message(e);
   if(!form.isConnected||!$('modal').open)toast(msg.textContent);
  }finally{delete form.dataset.busy;controls.forEach(x=>x.disabled=false)}
 }
 function help(){
  dialog('Meydan’da nasıl yazılır?',`<div class="mGuide">
   <h3>Bir soruyla başla</h3>
   <p>Hoparlöre dokunarak soruyu dinle. Türkçesi ile metnin anlamını gör. Yanıtla düğmesi sana bir cümle başlangıcı önerir.</p>
   <h3>Kendi konunu aç</h3>
   <p>Yazı yaz’a dokun ve bir takma ad seç. Cümle önerilerinden birini seçip kendi sözlerinle değiştirebilirsin. Örneğin <b lang="en">“I love music. What’s your favourite song?”</b> yazabilirsin.</p>
   <h3>${api.enabled?'Sohbete katıl':'Bir arkadaşını davet et'}</h3>
   <p>${api.enabled?'Bir yazıyı beğenebilir, yanıtlarını okuyabilir veya kendi yanıtını paylaşabilirsin. Sohbetleri açıkken 20 saniyede bir kontrol ederiz. Yeni yazılar için çıkan düğmeye dokun. Bir yanıta cevap verirsen yazarın takma adı mesajının başına eklenir. Bu yanıtı herkes görür. Uygunsuz içerik görürsen Bildir’i seç. Bir arkadaşına yazmak için Arkadaşa kart seçeneğiyle bağlantı oluştur.':'Ortak akış henüz açık değil. Kart bağlantısı oluştur, kopyala ve arkadaşına gönder. Arkadaşın kendi kartının bağlantısını sana geri gönderebilir. Kartlar herkese açık akışta görünmez.'}</p>
   <p>Taslaklarını bu tarayıcıda bulabilir ve silebilirsin. Telefon, adres ve okul gibi kişisel bilgileri paylaşma.</p></div>`);
 }
 document.addEventListener('change',e=>{
  if(e.target.id!=='my-topic')return;
  setTopic(e.target.value);
 });
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-m]');
  if(!b||b.disabled||view!=='meydan')return;
  const {m,id:key}=b.dataset,id=Number(key),draftKey=key==='kart'?'kart':id;
  switch(m){
   case 'topic':setTopic(topics[id-1]||'');break;
   case 'next-idea':
    if(playing.startsWith('prompt'))stopAudio();
    ideaIndex=(ideaIndex+1)%ideas.length;$('my-idea').innerHTML=promptCard();
    $('my-idea').querySelector('[data-m="next-idea"]').focus({preventScroll:true});break;
   case 'use-idea':compose(0,false,ideaOf());break;
   case 'phrase':addText(ideas[id][b.dataset.part?2:0]);break;
   case 'sample':addText(b.querySelector('span').textContent.replace(/…$/,''));break;
   case 'address':{
    const p=replies.find(r=>r.id===id);
    if(p){addText('@'+p.nick+' ',true);$('my-text').scrollIntoView({block:'center'})}
    break;
   }
   case 'help':help();break;
   case 'jump':$('my-replies').focus();$('my-replies').scrollIntoView({block:'start'});break;
   case 'translate':{
    const panel=$(b.getAttribute('aria-controls'));
    panel.hidden=!panel.hidden;
    b.setAttribute('aria-expanded',String(!panel.hidden));
    b.querySelector('span').textContent=panel.hidden?'Türkçesi':'Türkçeyi gizle';break;
   }
   case 'save':mark(id);break;
   case 'saved':savedOnly=!savedOnly;b.setAttribute('aria-pressed',String(savedOnly));refreshCards();break;
   case 'write':compose(0);break;
   case 'reply':compose(id);break;
   case 'reload':case 'more':loadFeed(m==='more');break;
   case 'refresh':case 'older':loadReplies(composing.thread,m==='older');break;
   case 'like':case 'report':case 'delete':reactTo(b,id,m);break;
   case 'drafts':listDrafts();break;
   case 'resume':{const d=drafts.get(draftKey);if(d)compose(d.thread,!!d.card);break}
   case 'discard':if(window.confirm('Bu taslak silinsin mi?')){rememberDraft({...drafts.get(draftKey),body:''});listDrafts()}break;
   case 'dismiss':window.history.replaceState(null,'','#meydan');incoming=null;b.closest('article').remove();break;
   case 'respond':if(incoming?.body)compose(-incoming.story,true);break;
   case 'copy':case 'share':copyCard(m==='share');break;
  }
 });
 return {page,mount,invite,atPage};
})();
