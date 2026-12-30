'use strict';
const urbanIcons={
 passport:'<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="10" r="4.5"/><path d="M7.5 10h9M9 18h6M12 5.5q-4 4.5 0 9 4-4.5 0-9"/>',
 lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 14v3"/>',
 forward:'<path d="m9 5 7 7-7 7"/>',
 city:'<path d="M2 21h20M5 21V10l5-7 5 7v11M4 10h12M7 14h6m-3 4v3m5-9 5-3v12"/>',
 room:'<path d="M3 10 12 3l9 7v10H3zM9 20v-7h6v7"/>',
 chat:'<path d="M20 11a8.4 8.4 0 0 1-8.5 8c-1.1 0-2.1-.2-3.1-.6L3 20l1.5-5A8.1 8.1 0 0 1 3 11a8.5 8.5 0 1 1 17 0ZM8 11h.1m3.5 0h.1m3.4 0h.1"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 rain:'<path d="M7 14a4 4 0 1 1 0-8 6 6 0 0 1 11 2 3 3 0 1 1 0 6M6 17l-1 3m7-5-2 6m7-4-1 3"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 moon:'<path d="M19.8 14.7A9 9 0 0 1 9.3 4.2a8.6 8.6 0 1 0 10.5 10.5Z"/><path d="M17 2v6m-3-3h6"/>',
 bag:'<path d="M4 8h16l1 13H3zM8 11V7a4 4 0 0 1 8 0v4"/>',
 notes:'<path d="M9 17V5l12-2v12M9 9l12-2"/><ellipse cx="6" cy="17.5" rx="3" ry="2.5"/><ellipse cx="18" cy="15.5" rx="3" ry="2.5"/>',
 album:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m4 18 5-4 3 2 4-5 5 6"/>',
 move:'<path d="M2 12h20M12 2v20m-3-3 3 3 3-3M9 5l3-3 3 3M5 9l-3 3 3 3m14-6 3 3-3 3"/>'
};
const money=(amount)=>`<span class="money"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#de8424"/><circle cx="12" cy="11" r="10" fill="#ffd376"/><circle cx="12" cy="11" r="7.8" fill="#f7ad3c" stroke="#bb6717"/><path d="M10 6v9h5" fill="none" stroke="#fff1b3" stroke-width="2.8" stroke-linejoin="round"/></svg>${amount}</span>`;
const freshCity=()=>({ends:[[],[],[]],owned:[0],slots:[null,null,0,null,null,null],tasks:[],rain:false,scenes:[null,null,null],read:0,photo:0});
function cityData(){
 return s.city||(s.city=freshCity());
}
const endingCount=()=>cityData().ends.reduce((a,b)=>a+b.length,0);
function ledger(){return ledgerFor(s)}
function ledgerFor(state){
 const u=state.city;
 return [20,state.units.reduce((t,v)=>t+v.max*2,0),state.found.length*5,u.ends.flat().length*10,u.tasks.length*10,-u.owned.reduce((sum,id)=>sum+inventory[id][2],0),(state.planDays||[]).length*10,(state.stamps||[]).length*5,(state.walkDays||[]).length*10,(state.street?.done.length||0)*5];
}
const coins=()=>ledger().reduce((a,b)=>a+b,0);
function wallet(){
 openModal('Lingocoin',`<div class="coinHero">${money(coins())} <small>kullanılabilir</small></div><p>Bu jetonları odandaki eşyalar için kullanabilirsin. Gerçek para gerekmez.</p>
 ${ledger().map((n,i)=>`<div class="setting coinRow"><span>${['Hoş geldin hediyesi','Yeni ders adımı · 2','Çözülen kaset · 5','Yeni hikâye sonu · 10','Günlük görev · 10','Mağazada harcadıkların','Günün planı · 10','Keşif damgası · 5','Günün rotası · 10','Açık dünyada yeni görev · 5'][i]}</span><b>${n>0?'+':''}${n||0}</b></div>`).join('')}
 <p class="noteText">Her yeni adım ve hikâye sonu bir kez kazandırır. Her gün beş farklı vakit görevi var. Günün üç adımını tamamlarsan 10 Lingocoin daha kazanırsın.</p>
 <button class="primary wide" data-action="shop">${icon('bag')} Mağazayı aç</button>`);
}
function cityNav(){
 const section=({encounter:'city',mission:'city',tape:'home',radio:'home',lesson:'home',object:'room',world:'explore'})[view]||view;
 $('nav').innerHTML=[['city','city','Şehir'],['street','streets','Açık Dünya'],['home','tape','Dersler'],['explore','map','Keşfet'],['room','room','Odam'],['practicePage','bars','Pratik'],['words','book','Defterim']].map(([a,ic,name])=>`<button data-action="${a}" ${a===section?'aria-current="page"':''}>${icon(ic,19)}${name}</button>`).join('');
 $('profile').innerHTML=`<button class="cash" title="Lingocoin hesabı" data-action="wallet" aria-label="${coins()} Lingocoin">${money(coins())}</button><button class="streak" data-action="stats" title="İlerlemem" aria-label="İlerlemem, ${streak()} günlük seri">${icon('fire',21)} ${streak()}<span>gün</span></button><button class="circle" aria-label="Ayarlar" data-action="settings">${icon('settings',22)}</button><button class="avatar" aria-label="Profilim" data-action="profile">${s.nick?escapeHtml([...s.nick][0].toLocaleUpperCase('tr')):icon('user',22)}</button>`;
}
function jumpTo(a){
 if($('modal').open){skipClose=true;stopMix();clearTake();quiz=null;$('modal').close()}
 go(a);
}
const period=h=>h<7?4:h<11?0:h<17?1:h<21?2:3;
let previewTime=-1,displayedTime=-1,displayedDate=0;
const timeNow=()=>previewTime<0?period(new Date().getHours()):previewTime;
const timeLabel=()=>{const n=new Date();return previewTime<0?pad(n.getHours())+'.'+pad(n.getMinutes()):['08.00','13.00','18.00','22.00','02.00'][previewTime]};
const timeDone=(idx,d=day())=>cityData().tasks.includes(d*5+idx);
function timesMenu(){
 openModal('İstanbul’un saatleri',`<p>Manzara cihazının saatine göre değişir. Başka bir vakit seçip o saatlerdeki görevi de yapabilirsin.</p>
 <button class="choice ${previewTime<0?'chosen':''}" data-action="time" data-key="-1">${icon('clock')} Cihaz saatini kullan</button>
 <div class="choices">${times.map(([label,art,title],i)=>`<button class="choice timePick ${previewTime===i?'chosen':''}" data-action="time" data-key="${i}"><img src="city/city${art}.webp" alt=""><span>${label}<small>${title}</small></span>${timeDone(i)?icon('check'):money(10)}</button>`).join('')}</div>`);
}
function clockUpdate(){
 if(document.hidden||$('modal').open)return;
 if(view==='world'&&s.walk?.d!==day()){render();return}
 if(view!=='city')return;
 if(displayedTime!==timeNow()||displayedDate!==day()) render();
 else if($('clockText'))$('clockText').textContent=timeLabel();
}
function scenery(id){
 const windows=[[64,43],[70,36],[73,47],[52,46],[57,51],[44,54],[68,50],[78,51],[69,24],[60,55],[41,46],[80,45],[75,55],[48,53],[53,54],[47,48],[59,40],[65,47],[71,53]];
 return `<div class="vista light${id} ${cityData().rain?'raining':''}" aria-hidden="true">
 <img fetchpriority="high" class="viewArt" src="city/city${id}.webp" alt="">
 ${windows.map(([x,y],j)=>`<i class="lamp" style="left:${x}%;top:${y}%;animation-delay:-${(j*1.8)%6}s"></i>`).join('')}
 <div class="sailing"><img src="city/ferry.svg" alt=""></div>
 ${[0,1,2,3].map(j=>`<span class="gull g${j}"><svg viewBox="0 0 60 28"><path d="M31 18Q16 1 0 6Q17 8 30 21" /><path d="M29 18Q44 3 60 6Q43 8 30 21"/><path d="M23 20q5-5 13-2l4 2-6 1-7 2z"/></svg></span>`).join('')}
 </div><div aria-hidden="true" class="showers" ${cityData().rain?'':'hidden'}>${Array.from({length:82},(_,j)=>`<i style="left:${j*37%114}%;animation-delay:-${j*69%1021}ms;animation-duration:${580+j*43%510}ms"></i>`).join('')}</div>`;
}
function relation(count){return count>=6?'Sırdaş':count>=3?'Arkadaş':count?'Tanıdık':'İlk buluşma'}
function personTile(c,i){
 const count=cityData().ends[i].length;
 return `<button class="personTile person${i}" data-action="meet" data-key="${i}">
 <img src="city/friend${i}.webp" alt=""><span class="portraitCopy">
 <span class="district">${icon('pin',15)} ${c.where}</span>
 <b>${c.name}</b><span class="topic">${c.title}</span>
 <span class="bond">${icon('heart',15)} ${cityData().scenes[i]?.end===-1?'Devam et':relation(count)}</span></span>
 <span class="playRing">${icon('play',16)}</span></button>`;
}
function city(){
 const u=cityData(),i=timeNow(),[tag,id,title]=times[i],done=timeDone(i);
 displayedTime=i;displayedDate=day();
 return `<section class="cityHero">${scenery(id)}
 <div class="wrap cityInner"><div class="cityIntro">
 <button class="clockFace" data-action="times" title="Vakit seç">${icon(id===3?'moon':'sun',20)} <span>${tag.toLocaleUpperCase('tr')}</span><i></i><span id="clockText">${timeLabel()}</span> ${previewTime<0?'':'· ÖNİZLEME'} ${icon('down',16)}</button>
 <h1>Yaşayan <em>İstanbul</em></h1>
 <p>İstanbul sokaklarında İngilizce öğren. Kafede sipariş ver, yeni insanlarla tanış ve Galata’nın yolunu aç.</p>
 <div class="heroActions"><button class="primary" data-action="street">${icon('streets',20)} Açık dünyaya gir</button>${isNewPlayer()?`<button class="secondary atlasLaunch" data-action="startFirst">${icon('play',17)} İlk ders</button>`:`<button class="secondary atlasLaunch" data-action="task" data-key="${i}" title="${title}">${icon(done?'check':'play',17)} ${done?'Görevi tekrarla':(i===4?'Gece':tag)+' görevi'}</button>`}</div>
 <div class="heroMap9"><button class="link" data-action="world">${icon('map',17)} Haritayı keşfet</button><button class="link" data-action="intro">${icon('info9',17)} Nasıl oynanır?</button></div></div>
 <div class="cityWeather"><button class="ambience" data-action="rain" aria-pressed="${u.rain}">${icon('rain',19)} Yağmur</button><button class="ambience" data-action="ambient" aria-pressed="${amb}">${icon('mute',18)}${icon('sound',18)} Vapur sesi</button></div></div></section>
 <div class="wrap homeContent urban">${planCard()}${cityNote()}<div class="between sectionTitle"><h2>Sokak hikâyeleri</h2><button class="link" data-action="memories">${icon('album',19)} Anılarım <span>${endingCount()}/18</span></button></div>
 <div class="castGrid">${cast.map(personTile).join('')}</div>
 <div class="places"><button class="spot" data-action="room"><img src="city/loft.webp" alt=""><span><small>${icon('room',17)} Odam</small><b>Boğaz manzarası</b><span>${u.owned.length} / 6 eşya</span></span></button>
 <button class="spot" data-action="times"><img src="city/city${id}.webp" alt=""><span><small>${icon('clock',16)} Günlük görevler</small><b>${title}</b><span>${times.filter((v,j)=>timeDone(j)).length} / 5 görev</span></span></button></div>
 <div class="between sectionTitle"><h2>Kısa pratik</h2><button class="link" data-action="stats">${icon('graph',18)} İlerlemem</button></div>${practiceCards()}</div>`;
}

let friend=0,trans=false,badPick=-1,newEnd=false;
const currentScene=()=>cityData().scenes[friend];
function startMeet(i,restart=false){
 wFromMap=view==='world'||(restart&&wFromMap);
 friend=i;
 const u=cityData();
 if(!u.scenes[i]||restart||u.scenes[i].end>=0)u.scenes[i]={path:-1,checked:false,end:-1,miss:false};
 trans=false;badPick=-1;newEnd=false;jumpTo('encounter');
 if(s.auto)say(currentLine());
}
function currentLine(){
 const scene=currentScene();
 return cast[friend].id+(scene.end>=0?scene.end+4:scene.path+1);
}
const closePage=(kicker,title,back='city')=>`<div class="heading between">
 <div><div class="kicker">${kicker}</div><h1>${title}</h1></div><button class="circle" data-action="${back}" aria-label="${back==='city'?'Şehre dön':back==='world'?'Haritaya dön':'Odama dön'}">${icon('x',24)}</button></div>`;
function dialogue(key){
 const [en,tr]=phrases[key];
 return `<div class="between"><strong class="speakerName">${icon('bars',20)} ${cast[friend].name}</strong>
 <button class="link" data-action="translation" aria-pressed="${trans}">${icon('tr',17)} ${trans?'Çeviriyi gizle':'Türkçeyi göster'}</button></div>
 <h2 tabindex="-1" id="spoken" class="lineQuote" lang="en">“${en}”</h2>
 ${trans?`<p class="translation">${tr}</p>`:''}
 <div class="soundStrip">${wave(key)}<button class="speed" data-action="speed" aria-label="Dinleme hızını değiştir">${s.speed===1?'1':'0,75'}×</button>
 <button class="circle bookmark" data-action="fav" data-key="${key}" aria-pressed="${s.words.includes(key)}" aria-label="İfadeyi deftere kaydet">${icon('bookmark',19)}</button></div>`;
}
function answerLines(opts,action,opened){
 return `<div class="choices">${opts.map(([en,tr],i)=>`<button class="choice" data-action="${action}" data-key="${i}">
 <span class="letter">${'ABC'[i]}</span><span lang="en">${en}${trans?`<small lang="tr">${tr}</small>`:''}</span>
 ${opened[i]?`<span class="seen" title="Keşfedildi">${icon('check',16)} ${opened[i]}</span>`:''}</button>`).join('')}</div>`;
}
function memoryName(i,end){return cast[i].paths[Math.floor(end/2)].ends[end%2][2]}
function playTune(j){
 return `<button class="secondary tuneSong" data-track="song${j}" data-key="song${j}" data-action="audio"><span>${icon('notes',18)}${icon('stop',16)}</span> ${songs[j]}</button>`;
}
function encounter(){
 const c=cast[friend],u=cityData(),rec=u.ends[friend],x=currentScene(),p=c.paths[x.path],end=x.end;
 let content='',speaker=c.name+' · '+c.job;
 if(!p){
  content=`<h3>Ne söylemek istersin?</h3><p>Her yanıt farklı bir yol açar.</p>
  ${answerLines(c.paths.map(v=>v.reply),'decide',c.paths.map((_,i)=>{const n=rec.filter(a=>Math.floor(a/2)===i).length;return n?n+'/2':''}))}`;
 }else if(!x.checked){
  content=`<h3>${p.question}</h3>
  <div class="choices">${p.opts.map((v,i)=>`<button class="choice ${badPick===i?'wrong':''}" data-action="understand" data-key="${i}"><span class="letter">${badPick===i?icon('x',16):'ABC'[i]}</span>${v}</button>`).join('')}</div>
  ${badPick>=0?outcome(false,'Bir ipucu',p.tip):''}`;
 }else if(end<0){
  content=`<div class="cluePass">${icon('check',17)} ${p.opts[p.answer]}</div>
  <h3>Şimdi sıra sende</h3>
  ${answerLines(p.ends,'conclude',[0,1].map(i=>rec.includes(x.path*2+i)?'Görüldü':''))}`;
 }else{
  const [, ,title,summary]=p.ends[end%2];
  content=`<div class="keepsake"><span class="result-top">${icon('album',18)} ${newEnd?'Yeni anı':'Anı defterinde'} ${newEnd?money('+10'):''}</span>
  <h3>${title}</h3><p>${summary}</p>${friend===1?playTune(x.path):''}</div>
  <div class="actions"><button class="link" data-action="restartMeet">${icon('retry',18)} Farklı bir son</button>
  <button class="primary" data-action="${wFromMap?'world':'city'}">${wFromMap?'Haritaya dön':'Şehre dön'}</button></div>`;
 }
 const last=rec[rec.length-1];
 return `${closePage(c.where.toLocaleUpperCase('tr')+' · SOKAK HİKÂYELERİ',c.title,wFromMap?'world':'city')}
 <div class="duo"><section class="card bigPortrait"><img src="city/friend${friend}.webp" alt="${c.name}">
 <div class="identity"><span class="bond">${icon('heart',17)} ${relation(rec.length)} · ${rec.length}/6</span><h2>${speaker}</h2>
 <p>${!p&&last!==undefined?'Son anınız “'+memoryName(friend,last)+'”. Bu kez hangi yolu seçeceksin?':!p?c.intro:'Sen · “'+(end<0?p.reply[0]:p.ends[end%2][0])+'”'}</p></div></section>
 <section class="card talkPanel">${dialogue(currentLine())}${content}
 ${end<0?`<div class="talkFoot"><button class="link" data-action="studio" data-key="${currentLine()}">${icon('mic',16)} Ses provası</button>${p?`<button class="link" data-action="restartMeet">${icon('retry',15)} Baştan</button>`:''}</div>`:''}</section></div>`;
}
function decide(i){
 const x=currentScene();
 if(x.path!==-1)return;
 x.path=i;badPick=-1;stopAudio();render(false,'spoken');if(s.auto)say(currentLine());
}
function understand(i){
 const x=currentScene(),p=cast[friend].paths[x.path];
 if(!p||x.checked)return;
 const ok=p.answer===i;
 if(ok){x.checked=true;badPick=-1}else{x.miss=true;badPick=i}
 trackDay(ok);review(currentLine(),ok&&!x.miss);render();react(ok?'hit':'miss');
 $('announce').textContent=ok?'Doğru. Şimdi bir cevap seç.':p.tip;
 document.querySelector(ok?'.cluePass':'.feedback')?.scrollIntoView({block:'nearest'});
}
function conclude(i){
 const x=currentScene(),rec=cityData().ends[friend];
 if(!x.checked||x.end>=0)return;
 x.end=x.path*2+i;
 newEnd=!rec.includes(x.end);
 if(newEnd)rec.push(x.end);
 markPlan('story');
 badPick=-1;render(false,'spoken');
 if(newEnd)react('finish');else stopAudio();
 if(s.auto)say(currentLine());
}
function album(){
 openModal('Anılarım',`<p>${endingCount()} / 18 son keşfettin. Bir anıya dokunarak o sahneyi yeniden dinleyebilirsin.</p>
 ${cast.map((c,i)=>`<section class="albumSection"><div class="between"><h3>${c.name} · ${cityData().ends[i].length}/6</h3><button class="link" data-action="meet" data-key="${i}">Hikâyeyi aç</button></div>${cityData().ends[i].map(n=>`<button class="link albumLine" data-action="memory" data-key="${i*6+n}">${icon('listen',17)} ${memoryName(i,n)}</button>`).join('')}</section>`).join('')}`);
}
function memory(n){
 const i=Math.floor(n/6),e=n%6,k=cast[i].id+(e+4);
 const [, ,title,summary]=cast[i].paths[Math.floor(e/2)].ends[e%2];
 stopAudio();openModal(title,`<div class="kicker">${cast[i].name}</div><h3 lang="en">${phrases[k][0]}</h3><p>${phrases[k][1]}</p>${wave(k)}<p>${summary}</p>${i===1?playTune(Math.floor(e/2)):''}<button class="primary wide" data-action="memories">Tüm anılar</button>`);if(s.auto)say(k);
}


let task=null;
function openTask(i){
 const d=day(),keys=times[i][4],index=(d+i)%keys.length;
 const rounds=[0,1,2].map(n=>{
  const key=keys[(index+n)%keys.length];
  const others=shuffle(keys.filter(k=>k!==key&&!(['hi','hello'].includes(k)&&['hi','hello'].includes(key))));
  return {key,opts:shuffle([key,...others.slice(0,2)])};
 });
 task={i,d,rounds,n:0,won:false,show:false,wrong:'',first:0,bonus:false};
 jumpTo('mission');
 if(s.auto)say(rounds[0].key);
}
function mission(){
 const q=task,[label,img,title,desc]=times[q.i],step=q.rounds[q.n],finish=q.won&&q.n===2;
 const [en,tr]=phrases[step.key];
 return `${closePage(label.toLocaleUpperCase('tr')+' · GÜNLÜK GÖREV',title)}
 <div class="columns"><section class="card scene"><div class="art"><img src="city/city${img}.webp" alt=""><span>${icon('clock',16)} ${label}</span></div>
 <div class="deck"><div class="between"><b>${icon('listen',19)} Dinleme</b><button class="speed" data-action="speed">${s.speed===1?'1':'0,75'}×</button></div>
 <h2>${q.show||q.won?en:'Ne duydun?'}</h2>${wave(step.key)}
 <div class="between"><button class="link" data-action="taskText">${icon('words',17)} ${q.show?'Metni gizle':'Metni göster'}</button><button class="link" data-action="slow" data-key="${step.key}">${icon('listen',18)} Yavaş dinle</button></div>
 </div></section><section class="card stage"><div class="stageHead between"><span>${icon('flag',18)} ${q.n+1} / 3</span>${timeDone(q.i,q.d)&&!q.bonus?'Tekrar':money('+10')}</div>
 <div class="track"><div style="width:${(q.n+Number(q.won))*100/3}%"></div></div>
 <h2 id="taskFocus" tabindex="-1">${finish?'Görev tamamlandı':'Duyduğun ifadenin anlamı ne?'}</h2><p>${finish?'İlk denemede '+q.first+' / 3 doğru.':desc}</p>
 ${finish?'':`<div class="choices">${step.opts.map((k,j)=>`<button class="choice ${q.won&&k===step.key?'correct':q.wrong===k?'wrong':''}" data-action="taskPick" data-key="${k}" ${q.won?'disabled':''}><span class="letter">${'ABC'[j]}</span>${phrases[k][1]}</button>`).join('')}</div>`}
 ${q.won?outcome(true,finish?(q.bonus?'10 Lingocoin kazandın!':'Tekrarı bitirdin.'):'Doğru!',en+' · '+tr):q.wrong?outcome(false,'Bir daha dinle','“'+phrases[q.wrong][0]+'” seçtin. İstersen metni açarak karşılaştır.'):''}
 <div class="actions">${finish?'<button class="link" data-action="room">Odama git</button><button class="primary" data-action="city">Şehre dön</button>':q.won?'<button class="primary" data-action="taskNext">Devam et</button>':'<button class="link" data-action="audio" data-key="'+step.key+'">Tekrar dinle</button>'}</div></section></div>`;
}
function pickTask(k){
 const q=task,step=q.rounds[q.n];
 if(q.won||!step.opts.includes(k))return;
 q.won=k===step.key;
 if(q.won){
  if(!q.wrong)q.first++;
  if(q.n===2&&!timeDone(q.i,q.d)){q.bonus=true;cityData().tasks.push(q.d*5+q.i)}
 }else q.wrong=k;
 if(q.won&&q.n===2)markPlan('task');
 review(step.key,q.won&&!q.wrong);trackDay(q.won);render();
 react(q.won?(q.n===2?'finish':'hit'):'miss');
 document.querySelector('.feedback')?.scrollIntoView({block:'nearest'});
 $('announce').textContent=q.won?'Doğru. '+phrases[step.key][1]:'Bir daha dinle.';
}
function urbanAction(a,k,i){
 switch(a){
 case 'city':case 'room':roomTab='owned';moving=null;jumpTo(a);break;
 case 'wallet':wallet();break;
 case 'times':timesMenu();break;
 case 'time':previewTime=i;jumpTo('city');break;
 case 'rain':{
  const u=cityData();u.rain=!u.rain;save();
  document.querySelector('.showers').hidden=!u.rain;
  document.querySelector('.vista').classList.toggle('raining',u.rain);
  document.querySelector('[data-action="rain"]').setAttribute('aria-pressed',u.rain);break;
 }
 case 'task':openTask(i);break;
 case 'taskPick':pickTask(k);break;
 case 'taskText':task.show=!task.show;render();break;
 case 'taskNext':
  if(!task.won||task.n===2)break;
  Object.assign(task,{n:task.n+1,won:false,show:false,wrong:''});
  stopAudio();render(false,'taskFocus');if(s.auto)say(task.rounds[task.n].key);break;
 case 'meet':startMeet(i);break;
 case 'translation':trans=!trans;render();break;
 case 'decide':decide(i);break;
 case 'understand':understand(i);break;
 case 'conclude':conclude(i);break;
 case 'restartMeet':startMeet(friend,true);break;
 case 'memories':stopAudio();album();break;
 case 'memory':memory(i);break;
 default:roomAction(a,k,i);
 }
}
