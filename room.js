'use strict';
let roomTab='owned',moving=null,objectAnswer=null,objectMode='';
const deskPos=[[10,84],[26,91],[41,85],[55,92],[71,85],[89,91]];
const thingImg=id=>`<img draggable="false" src="city/thing${id}.webp" alt="">`;
function room(){
 const u=cityData(),shop=roomTab==='shop',edit=moving!==null;
 return `<div class="heading between"><div><span class="kicker">KARAKÖY · ÇATI KATI</span><h1>Odam</h1></div><button class="${shop?'secondary':'primary'}" data-action="${shop?'myThings':'shop'}">${icon(shop?'room':'bag',18)} ${shop?'Eşyalarım':'Mağaza'}</button></div>
 <section class="loft"><img class="loftView" src="city/loft.webp" alt="Galata Kulesi ve Boğaz’a bakan çalışma odam">
 ${u.slots.map((id,j)=>{
  const [l,t]=deskPos[j],thing=inventory[id];
  if(!edit&&!thing)return '';
  return `<button data-action="${edit?'place':'use'}" data-key="${edit?j:id}" class="deskItem ${edit?'editSlot':''} ${moving===id&&edit?'moveFrom':''}" style="left:${l}%;top:${t}%;width:${thing?thing[3]:13}%;z-index:${j%2+1}" aria-label="${edit?j+1+'. yere taşı':thing[0]+' · '+thing[4]}">
  ${thing?thingImg(id):''}${edit?`<span>${j+1}</span>`:id===0?'<i class="steam"></i>':''}</button>`
 }).join('')}
 ${!edit?`<button class="ambience" data-action="ambient" aria-pressed="${amb}">${icon('mute',18)}${icon('sound',18)} Vapur sesi</button>`:''}</section>
 <div class="deskHelp between">${edit?`<p>${inventory[moving][0]} için bir numara seç. Doluysa iki eşya yer değiştirir.</p><button class="link" data-action="myThings">Vazgeç</button>`:`<p>Bir etkinlik açmak için masadaki eşyaya dokun.</p><button class="link" data-action="wallet">${money(coins())} Lingocoin</button>`}</div>
 <div class="shopTabs"><button data-action="myThings" aria-pressed="${!shop}">Eşyalarım (${u.owned.length})</button><button data-action="shop" aria-pressed="${shop}">Mağaza</button></div>
 <div class="products">${inventory.map(([name,eng,price,w,what],id)=>{
  const owned=u.owned.includes(id),placed=u.slots.includes(id);
  if(!shop&&!owned)return '';
  return `<article class="card product">
  <div class="productInfo">${thingImg(id)}<div><small lang="en">${eng}</small><h3>${name}</h3><p>${what}</p></div></div>
  <div class="productActions">${!owned?`<button class="${price>coins()?'secondary':'primary'}" data-action="buyInfo" data-key="${id}">${money(price)} ${price>coins()?'İncele':'Satın al'}</button>`:
  `<button class="secondary" data-action="use" data-key="${id}">${icon('play',15)} Kullan</button><button class="link" data-action="move" data-key="${id}">${icon('move',16)}${placed?'Taşı':'Yerleştir'}</button>
  ${placed?`<button class="circle" data-action="remove" data-key="${id}" aria-label="${name} eşyasını masadan kaldır" title="Masadan kaldır">${icon('x',17)}</button>`:''}`}</div></article>`
 }).join('')}</div>`;
}
function purchaseInfo(id){
 const [name,eng,price,,what]=inventory[id],enough=coins()>=price;
 if(cityData().owned.includes(id))return;
 openModal(name,`<div class="previewThing">${thingImg(id)}<b>${eng} · ${what}</b></div>
 <div class="setting"><span>Fiyat</span>${money(price)}</div>
 <div class="setting"><span>Bakiyen</span>${money(coins())}</div>
 <p>${enough?'Masanın boş bir yerine eklenecek. Alışverişten sonra '+(coins()-price)+' Lingocoin kalacak.':(price-coins())+' Lingocoin daha gerekiyor. Yeni bir hikâye sonu keşfet veya bir günlük görevi bitir.'}</p>
 <button class="primary wide" data-action="${enough?'purchase':'city'}" data-key="${id}">${enough?'Al ve masaya koy':'Şehre dön'}</button><button class="link wide" data-action="close">Vazgeç</button>`);
}
function purchase(id){
 const u=cityData();
 if(!inventory[id]||u.owned.includes(id)||inventory[id][2]>coins())return;
 const slot=u.slots.indexOf(null);
 if(slot<0)return;
 u.owned.push(id);u.slots[slot]=id;moving=null;roomTab='owned';
 jumpTo('room');react('hit');toast(inventory[id][0]+' masanda!');
}
function placeItem(j){
 const u=cityData();
 if(moving===null||!u.owned.includes(moving)||!deskPos[j])return;
 const old=u.slots.indexOf(moving);
 if(old>=0)u.slots[old]=u.slots[j];
 else if(u.slots[j]!==null)u.slots[u.slots.indexOf(null)]=u.slots[j];
 u.slots[j]=moving;moving=null;render();soundEffect('pick');toast('Masan düzenlendi.');
}
const bookPages=[
 ['The spare ticket','Emma has two tickets. She sees an old man at the pier. He has no ticket. Emma gives him one. On the ferry, he plays a song for her.','Emma’nın iki bileti var. İskelede bileti olmayan yaşlı bir adam görüyor. Ona bir bilet veriyor. Adam vapurda onun için bir şarkı çalıyor.','What does Emma give the man?',['A ticket','A guitar','A photo'],0],
 ['A very small concert','Jack plays his guitar in the rain. The street is empty. A black cat sits on his bag. Jack smiles. He has a fan.','Jack yağmurda gitar çalıyor. Sokak boş. Siyah bir kedi çantasına oturuyor. Jack gülümsüyor. Bir hayranı var.','Who listens to Jack?',['A tourist','A cat','A sailor'],1],
 ['The red book','Arthur opens the shop at nine. A red book is on the floor. Inside, there is a note. It says, “Happy birthday, Dad!”','Arthur dükkânı dokuzda açıyor. Yerde kırmızı bir kitap var. İçinde bir not var. “Doğum günün kutlu olsun baba!” yazıyor.','Where is the note?',['On the desk','By the door','In the book'],2]
];
const photoPages=[
 [0,'What is on the table?',['Tea and a simit','Two books','A camera'],0,'Masada çay ve simit var.'],
 [3,'What time of day is it?',['Morning','Night','Afternoon'],1,'Ay ve kentin ışıkları görünüyor. Gece olmuş.'],
 ['friend1','What instrument does Jack play?',['The violin','The piano','The guitar'],2,'Jack gitar çalıyor.']
];
function objectQuiz(mode){
 objectMode=mode;objectAnswer=null;
 const u=cityData(),read=mode==='read',n=u[mode],item=read?bookPages[n]:photoPages[n];
 let prompt,opts,key;
 if(read)[,,,prompt,opts,key]=item;else [,prompt,opts,key]=item;
 openModal(read?'Öykü '+(n+1)+' / 3':'Fotoğraf '+(n+1)+' / 3',`${read?`<div class="bookPage" lang="en"><h2>${item[0]}</h2><p>${item[1]}</p><details lang="tr"><summary>Türkçesini gör</summary><p>${item[2]}</p></details></div>`:`<img class="shot" alt="${item[4]}" src="city/${n===2?item[0]:'city'+item[0]}.webp">`}
 <h3 lang="en">${prompt}</h3>
 <div class="choices">${opts.map((t,j)=>`<button class="choice" data-action="objectPick" data-key="${j}" lang="en">${t}</button>`).join('')}</div>
 <div id="objectResult" role="status"></div>`);
 $('modal').scrollTop=0;
}
function objectPick(j){
 if(objectAnswer===true)return;
 const read=objectMode==='read',n=cityData()[objectMode],item=(read?bookPages:photoPages)[n];
 const ok=j===item[read?5:3];objectAnswer=ok;
 document.querySelectorAll('#modal .choice').forEach((el,index)=>{
  el.classList.toggle('wrong',!ok&&index===j);el.classList.toggle('correct',ok&&index===j);
  el.disabled=ok;
 });
 trackDay(ok);save();topBar();
 $('objectResult').innerHTML=outcome(ok,ok?'Doğru!':'Tekrar dene',ok?(read?item[2]:item[4]):read?'Öyküyü bir kez daha oku veya çeviriyi aç.':'Fotoğraftaki ayrıntılara dikkat et.')+(ok?'<button class="primary wide" data-action="objectNext">'+(n===2?'Tamamla':'Sıradaki')+'</button>':'');
 react(ok?'hit':'miss',$('modal'));$('objectResult').scrollIntoView({block:'nearest'});
}
function roomAction(a,k,i){
 const u=cityData();
 switch(a){
 case 'shop':case 'myThings':
  moving=null;roomTab=a==='shop'?'shop':'owned';
  if(view!=='room'||$('modal').open)jumpTo('room');else render();
  if(a==='shop')document.querySelector('.shopTabs')?.scrollIntoView({block:'start'});
  break;
 case 'buyInfo':purchaseInfo(i);break;
 case 'purchase':purchase(i);break;
 case 'move':if(u.owned.includes(i)){moving=i;render();document.querySelector('.loft')?.scrollIntoView({block:'center'})}break;
 case 'place':placeItem(i);break;
 case 'remove':u.slots=u.slots.map(v=>v===i?null:v);moving=null;render();toast('Eşya kaldırıldı. İstediğinde yeniden yerleştirebilirsin.');break;
 case 'use':
  if(!u.owned.includes(i))break;
  moving=null;render();
  if(i===0)enter(0);
  if(i===1)startQuiz('quiz');
  if(i===2||i===3)objectQuiz(i===2?'read':'photo');
  if(i===4)go('radio');
  if(i===5)openModal('Jack’in plakları',`<p>Galata sokaklarından üç gitar kaydı. Parçaya tekrar dokunarak durdurabilirsin.</p><div class="trackList">${songs.map((_,j)=>playTune(j)).join('')}</div><button class="link wide" data-action="meet" data-key="1">Jack ile konuş</button>`);
  break;
 case 'objectPick':objectPick(i);break;
 case 'objectNext':
  u[objectMode]=(u[objectMode]+1)%3;save();
  if(!u[objectMode])$('modal').close();else objectQuiz(objectMode);
  break;
 }
}
