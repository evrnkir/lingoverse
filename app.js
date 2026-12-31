
'use strict';
const icons={
 book:'<path d="M12 6C9 4 5 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-3-1-7-1-10 1v14"/>',
 words:'<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M3 7h4M3 12h4M3 17h4M11 3v8l2.5-2 2.5 2V3"/>',
 graph:'<path d="M4 20v-7m8 7V4m8 16V9" stroke-width="3.3"/>',
 settings:'<path d="m9.5 4 .6-2h3.8l.6 2 2.6 1.5 2-.5 2 3.5-1.6 1.6v3.8l1.6 1.6-2 3.5-2-.5-2.6 1.5-.6 2h-3.8l-.6-2-2.6-1.5-2 .5-2-3.5 1.6-1.6v-3.8L2.9 8.5l2-3.5 2 .5z"/><circle cx="12" cy="12" r="3.3"/>',
 star:'<path fill="#ffbd2d" stroke="#ef9513" stroke-width="1.3" d="M11 2.5q1-1.6 2 0l2.7 5.3 5.7.8q2 .4.5 2l-4.1 4.2 1 5.5q.2 2-1.6 1l-5.2-2.6-5.2 2.6q-1.8 1-1.6-1l1-5.5-4.1-4.2q-1.5-1.6.5-2l5.7-.8z"/><path stroke="#fff4af" stroke-width="1.6" d="m11.7 5.6-2 3.8-3.5.6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 1.7"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 sound:'<path fill="currentColor" stroke-width="1.2" d="M3 9h4l5-4v14l-5-4H3Z"/><path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
 wave:'<path d="m7 14-4-7a1.45 1.45 0 0 1 2.5-1.4l4 6.2-4.4-8a1.4 1.4 0 0 1 2.5-1.3l4.7 8-3-6a1.5 1.5 0 0 1 2.7-1.3l3.7 6.6-1.3-3a1.4 1.4 0 0 1 2.4-1.4l3 6a7 7 0 0 1-10.5 8.9L3 15a1.65 1.65 0 0 1 2-2.6l2 1.6M2 19l3 3M18 2q3 1 4 4"/>',
 cup:'<path d="M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zM17 10h2a3 3 0 0 1 0 6h-2M6 3v2m4-2v2m4-2v2"/>',
 heart:'<path d="M12 21 3.4 12a5.5 5.5 0 1 1 8.6-6 5.5 5.5 0 1 1 8.6 6z"/>',
 listen:'<path d="M3 16v-4a9 9 0 0 1 18 0v4"/><rect x="3" y="12" width="5" height="9" rx="2"/><rect x="16" y="12" width="5" height="9" rx="2"/>',
 edit:'<path d="m4 15 12-12q1.5-1.5 3 0l2 2q1.5 1.5 0 3L9 20l-6 1zM14 5l5 5M14 21h7"/>',
 check:'<path d="m5 12 4 4 10-10" stroke-width="2.6"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 tr:'<path d="M2 6h12m-6 0V3m3 3q-2 8-8 11m1-8q2 4 6 6m2 6 5-12 5 12m-8-4h6"/>',
 bulb:'<path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4"/>',
 bookmark:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/>',
 retry:'<path d="M3 4v6h6M4 10a8.5 8.5 0 1 1 1 7"/>',
 type:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.2M10 9h.2M14 9h.2M18 9h.2M6 12h.2M10 12h.2M14 12h.2M18 12h.2M9 15h6"/>',
 flag:'<path d="M5 22V4q4-2 7 0t8 0v10q-5 2-8 0t-7 0"/>',
 bars:'<path d="M5 11v2m4-7v12m4-15v18m4-14v10m4-7v4" stroke-width="2.4"/>',
 level:'<path d="M4 19v-4m5 4V9" stroke-width="3"/><path d="M14 19V6m5 13V3" stroke-width="3" opacity=".35"/>',
};
const $=id=>document.getElementById(id);
const icon=(name,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const escapeHtml=str=>str.replace(/[&<>"']/g,q=>({'&':"&amp;",'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[q]));

Object.assign(icons,{
 map:'<path d="m2 5 7-2 6 2 7-2v16l-7 2-6-2-7 2zM9 3v16M15 5v16"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.2M3 12h.2M3 18h.2"/>',
 play:'<path d="M6 4q0-1 1-.5l13 8q1 .5 0 1l-13 8q-1 .5-1-.5Z" stroke-width="1.2" fill="currentColor"/>',
 goal:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
 flash:'<path d="M14 2 4 14h7l-1 8 10-12h-7z"/>',
});
const storeKey='iskele-pre-a1-v1';
function fresh(i){
 return {pos:0,max:0,solved:false,errors:0,firstTry:0,completions:0,lastScore:0,usedText:false,lastUsedText:false,order:shuffle(routes[i].steps[3].options)[0]};
}
// Önceki sürüm otomatik sesi herkese açık kaydediyordu. Dokunmatik
// cihazlarda yeni tercih belirtilene kadar yalnızca Dinle ile başlat.
const manualByDefault=matchMedia('(pointer: coarse)').matches ||
 (navigator.maxTouchPoints>0 && matchMedia('(max-width: 900px)').matches);
function initial(){
 return {street:freshStreet(),city:freshCity(),found:[],onAir:false,units:routes.map((_,i)=>fresh(i)),active:0,nick:'',goal:5,days:[],daily:{},words:[],review:{},difficult:[],effects:true,motion:true,auto:!manualByDefault,autoChosen:false,speed:1,planDays:[],introSeen:false,rewards:[],wardrobe:[],plan:null,stamps:[],walk:null,walkDays:[]};
}
function restore(){
 const blank=initial();
 try{
 const prev=JSON.parse(localStorage.getItem(storeKey));
 if(!prev)return blank;
 if(manualByDefault&&prev.autoChosen!==true)prev.auto=false;
 if(!Array.isArray(prev.units)){
   for(const key of Object.keys(blank.units[0]))if(key in prev)blank.units[0][key]=prev[key];
   for(const k of ['words','days','difficult','review','speed','auto','motion','effects'])if(k in prev)blank[k]=prev[k];
   if(blank.units[0].pos===5||(blank.units[0].completions&&blank.units[0].pos===0&&!blank.units[0].solved))blank.active=1;
   return blank;
 }
 return {...blank,...prev,street:{...blank.street,...prev.street}};
 }catch{return blank}
}
let s=restore();
s.units.forEach((u,i)=>{const choices=routes[i].steps[3].options;if(!choices.includes(u.order))u.order=shuffle(choices)[0]});
Object.assign(icons,{
 tape:'<rect x="2" y="4" width="20" height="16" rx="3"/><rect x="5.5" y="7.5" width="13" height="5" rx="2.5"/><path d="M8 10h.1M16 10h.1M6 20l1.5-4h9l1.5 4"/>',
 mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v4m-4 0h8"/>',
 stop:'<rect fill="currentColor" x="5" y="5" width="14" height="14" rx="2"/>',
 signal:'<circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M8 7a6.3 6.3 0 0 0 0 10M16 7a6.3 6.3 0 0 1 0 10M5 4a10.5 10.5 0 0 0 0 16M19 4a10.5 10.5 0 0 1 0 16"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 fire:'<path d="M12 22a7.5 7.5 0 0 0 7.5-7.5c0-6-4-8-4-8s.4 3-1.8 4C14 6 10 2 10 2c1 5-5.5 7.2-5.5 12.5A7.5 7.5 0 0 0 12 22Z"/><path d="M12 22c-4 0-3.5-5 0-8 0 1 3 3 3 5a3 3 0 0 1-3 3Z"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>',
 mute:'<path d="M11 4 5 9H2v6h3l6 5zM16 9l6 6m0-6-6 6"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>'
});
const day=()=>{let d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000};
const xp=()=>s.units.reduce((v,u)=>v+u.max*10,0);
const completed=()=>s.units.filter(u=>u.completions>0).length;
const due=()=>Object.keys(s.review).filter(k=>s.review[k].due<=day());
const unit=()=>s.units[s.active],route=()=>routes[s.active],step=()=>route().steps[unit().pos];
const target=()=>unit().pos===3?unit().order:step().answer;
const cue=()=>unit().pos===3?(s.active===0?'ord'+unit().order:unit().order):step().speech;
const absKey=k=>k.startsWith('ord')&&k!=='order'?k.slice(3)+'p':k;
const profileName=()=>escapeHtml(s.nick||'Gezgin');
let view='city',pinned=s.active,listMode=false,showTr=false,chosen='',typed='',tokens=[],tiles=[],mode='tiles',feedback='',hint=false,earned=false,heard=false,favOnly=false,quiz=null,timer;
function save(){try{localStorage.setItem(storeKey,JSON.stringify(s))}catch{$('storage').textContent='Kalıcı kayıt kapalı. İlerleme bu sekmede korunacak.'}}
function toast(t){$('toast').textContent=t;$('toast').className='visible';clearTimeout(timer);timer=setTimeout(()=>$('toast').className='',2600)}
function trackDay(success){
 const d=day();if(!s.days.includes(d))s.days.push(d);
 if(success)s.daily[d]=(s.daily[d]||0)+1;
}
function review(k,pass){
 const prev=s.review[k];
 const level=pass?Math.min(3,(prev?.level||0)+(prev?.due>day()?0:1)):0;
 s.review[k]={level,due:day()+[0,1,3,7][level]};
 s.difficult=s.difficult.filter(x=>x!==k);
 if(!pass)s.difficult.push(k);
}
const placeState=i=>s.units[i].completions?'Tamamlandı':s.units[i].max?'Devam ediyor':'Başlanmadı';
function mapCanvas(){
 const path='M150 480 C240 607 338 474 480 407 S752 575 850 467 S933 321 820 213 S655 207 560 120 S417 200 370 260 S256 296 140 153';
 return `<div class="mapArt">
 <img src="assets/istanbul.webp" alt="İskele kafesinden Galata’ya uzanan yedi duraklı İstanbul rotası" fetchpriority="high">
 <svg class="trail" preserveAspectRatio="none" viewBox="0 0 1000 666.67" aria-hidden="true"><path d="${path}" stroke="#382374" stroke-opacity=".38" stroke-width="7"/><path d="${path}" stroke="white" stroke-width="5.3"/></svg>
 ${routes.map((r,i)=>`<button class="node ${s.units[i].completions?'done':''} ${i===pinned?'active':''}" data-action="pin" data-key="${i}" style="left:${r.x}%;top:${r.y}%" aria-pressed="${i===pinned}" aria-label="${i+1}. ${r.name}, ${placeState(i)}"><span>${s.units[i].completions?icon('check',24):i+1}</span>${i===pinned?`<b class="pin-label ${r.y<30?'lower':''}">${r.name}</b>`:''}</button>`).join('')}
 </div>`;
}
function goalCard(){
 const today=s.daily[day()]||0,ratio=Math.min(100,today/s.goal*100);
 return `<section class="card goal-card"><div class="between"><div class="goalTitle">${icon('goal',22)}<h3>Günlük hedef</h3></div><button data-action="profile" aria-label="Hedefi düzenle">${icon('edit',17)}</button></div>
 <div class="track"><div style="width:${ratio}%"></div></div><div class="between"><span>${ratio>=100?'Hedefe ulaştın!':'Doğru cevap'}</span><strong>${today} / ${s.goal}</strong></div></section>`;
}
function openModal(title,body){
 const modal=$('modal');
 modal.className='';
 modal.innerHTML=`<div class="between"><h2 id="modal-title">${title}</h2><button data-action="close" class="circle" aria-label="Kapat">${icon('x',22)}</button></div>${body}`;
 if(!modal.open)modal.showModal();
}
function showProfile(){
 const goalChoices=[3,5,10,15];
 openModal('Profilim',`<form id="personal"><div class="userIntro"><span class="avatar">${icon('user',25)}</span><div><h3>${profileName()}</h3><small>${xp()} XP · ${completed()} durak tamamlandı</small></div></div>
 <label for="nickname">Görünen ad</label><input maxlength="24" type="text" id="nickname" value="${escapeHtml(s.nick)}" placeholder="Gezgin" autocomplete="off">
 <fieldset><legend>Günlük doğru cevap hedefi</legend><div class="goalOpts">${goalChoices.map(i=>`<label><input type="radio" name="goal" value="${i}" ${i===s.goal?'checked':''}><span>${i}</span></label>`).join('')}</div></fieldset>
 <p class="noteText">Profilin ve ilerlemen bu tarayıcıda saklanır.</p><button type="submit" class="wide primary">Kaydet</button></form>`);
}
function settings(){
 openModal('Ayarlar',`<div class="setting"><label for="rate">Dinleme hızı</label><select id="rate"><option value="1" ${s.speed===1?'selected':''}>Normal</option><option value="0.75" ${s.speed===.75?'selected':''}>Yavaş</option></select></div>
 ${[['effects','Ses efektleri'],['motion','Animasyonlar'],['auto','Yeni replikleri otomatik oynat']].map(([k,t])=>`<div class="setting"><label for="${k}">${t}</label><input type="checkbox" id="${k}" ${s[k]?'checked':''}></div>`).join('')}
 <div class="setting"><label for="ambience">Vapur sesi</label><input type="checkbox" id="ambience" ${amb?'checked':''}></div><p class="noteText">Otomatik oynatma kapalıyken repliği dinlemek için hoparlöre dokun. İngilizce seslendirmeler, vapur sesi ve çizimler yapay zekâyla üretildi. Bazı ifadeler yalnızca yazılıdır.</p>
 <div class="dataMenu"><h3>İlerlemeyi taşı</h3><p>Farklı bir adreste devam etmek için ilerlemeni indir ve orada bu dosyayı yükle.</p><div><button data-action="backup" class="secondary">İndir</button><button data-action="loadBackup" class="secondary">Dosyadan yükle</button><input type="file" hidden id="loadProgress" accept=".json,application/json"></div><p id="importError" role="alert"></p></div><button data-action="confirm" class="danger">İlerlemeyi sıfırla</button>`);
}


function choices(){
 const a=step(),u=unit(),tr=s.active>0&&u.pos===3;
 return `<div class="choices">${a.options.map((k,i)=>`<button data-action="pick" data-key="${k}" class="choice ${chosen===k?(u.solved?'correct':feedback?'wrong':'chosen'):''}" aria-pressed="${chosen===k}" ${u.solved?'disabled':''}><span class="letter">${chosen===k&&(u.solved||feedback)?icon(u.solved?'check':'x',17):'ABC'[i]}</span><span lang="${tr?'tr':'en'}">${phrases[k][tr?1:0]}${showTr&&!tr?`<small lang="tr">${phrases[k][1]}</small>`:''}</span></button>`).join('')}</div>`;
}
function wordSet(a){
 const v=phrases[a.answer][0].replace(/[.,?!]/g,'').split(' ');
 const all=shuffle(v.concat(a.extra.split(' ')));
 if(clean(all.slice(0,v.length).join(' '))===clean(v.join(' ')))all.reverse();
 return all;
}
function compose(bank,values,locked,short=false){
 return `<div class="compose"><div class="line">${values.length?values.map((n,i)=>`<button data-action="omit" data-key="${i}" class="word" lang="en" ${locked?'disabled':''}>${bank[n]} ${locked?'':icon('x',14)}</button>`).join(''):'<span>Cümlen burada görünecek.</span>'}</div><div class="bank">${bank.map((w,i)=>`<button data-action="add" data-key="${i}" class="word" lang="en" ${values.includes(i)||locked?'disabled':''}>${w}</button>`).join('')}</div></div>`;
}
function tokenValues(a,bank){
 return phrases[a.answer][0].replace(/[.,?!]/g,'').split(' ').map(w=>bank.indexOf(w));
}
function outcome(ok,title,detail,extra='',award=false){
 const goal=ok&&s.daily[day()]===s.goal;
 if(goal)extra=`<div class="goal-hit">${icon('goal',17)} Günlük hedefine ulaştın!</div>`+extra;
 return `<div class="feedback ${ok?'yes':'no'}"><span class="badge-symbol">${icon(ok?'check':'x',22)}</span><div class="feedback-copy"><div class="feedback-title"><b>${title}</b>${award?`<span class="reward">${icon('star',17)} +10 XP · +2 LC</span>`:''}</div><span class="detail">${detail}</span>${extra}</div></div>`;
}
function response(){
 const a=step(),u=unit(),k=u.pos===3?cue():target();
 if(u.solved){
 const good=u.pos===3?`<span lang="en">${phrases[absKey(k)][0]}</span> · ${phrases[absKey(k)][1]}`:a.good;
 return outcome(true,u.errors?'Şimdi oldu!':'Doğru!',good,speaker(k,'Örnek cevabı dinle'),earned);
 }
 if(!feedback)return '';
 let extra=u.pos===3?`<button class="nudge" data-action="slow" data-key="${k}">${icon('listen',17)} Yavaş dinle</button>`:'';
 if(u.errors>=2)extra+=hint?`<div class="example"><b><span lang="en">${phrases[target()][0]}</span> · ${phrases[target()][1]}</b>${speaker(k,'Örneği dinle')}</div>`:`<button class="nudge" data-action="example">${icon('bulb',17)} Örneği göster</button>`;
 return outcome(false,'Bir daha dene',feedback,extra);
}
function mainAction(){
 const done=unit().solved;
 return `<button id="primary" class="primary" data-action="${done?'next':feedback?'retry':'check'}">${done?(unit().pos===4?'Kaseti aç':'Devam et'):feedback?icon('retry',18)+'Tekrar dene':'Kontrol et'}</button>`;
}
function setStep(){
 tokens=[];tiles=[];chosen='';feedback='';typed='';mode='tiles';showTr=false;hint=false;heard=false;earned=false;
 const u=unit();
 if(u.pos===4){
  tiles=wordSet(step());if(u.solved)tokens=tokenValues(step(),tiles);
 }else if(u.solved&&u.pos<4)chosen=target();
}
function start(i){
 stopAudio();
 if(s.active!==i||view!=='lesson'||unit().pos===5){
  s.active=pinned=i;
  const u=unit();
  if(u.pos===5){
   const order=shuffle(route().steps[3].options.filter(v=>v!==u.order))[0];
   Object.assign(u,{pos:0,solved:false,firstTry:0,errors:0,usedText:false,order});
  }
  setStep();
 }
 view='lesson';render(true,'ask');if(s.auto&&!unit().solved)say(cue());
}
function advance(){
 const u=unit();if(!u.solved)return;
 stopAudio();u.pos++;u.solved=false;u.errors=0;setStep();if(u.pos<5)render(true,'ask');
 if(u.pos===5){openTape(s.active);$('announce').textContent='Ders tamamlandı.'}
 else if(s.auto)say(cue());
}
function check(){
 const u=unit(),a=step(),last=u.pos===4;
 if(!a||u.solved||feedback)return;
 if(u.pos===3&&!heard&&!showTr){toast('Önce dinle veya metni göster.');return}
 if(!last&&!chosen){toast('Önce bir cevap seç.');return}
 const raw=mode==='keyboard'?typed:tokens.map(i=>tiles[i]).join(' ');
 if(last&&!raw.trim()){toast('Önce cümleni oluştur.');return}
 let valid=last?checkSentence(a,raw,s.active):chosen===target();
 earned=valid===true&&u.pos>=u.max;hint=false;
 if(valid===true){
  u.solved=true;u.max=Math.max(u.max,u.pos+1);markPlan('lesson');
  if(!u.errors){u.firstTry++;review(target(),true);if(u.pos===3&&s.active===0)review(u.order+'p',true)}
  if(last){u.completions++;u.lastScore=u.firstTry;u.lastUsedText=u.usedText}
 }else{
  u.errors++;
  feedback=last?valid:a.wrong?.[chosen]||(u.pos===3?`“${phrases[chosen][0]}” seçtin. İfadeyi tekrar dinle veya metni aç.`:`“${phrases[chosen][0]}” seçtin. ${a.tip}`);
  review(target(),false);
 }
 trackDay(u.solved);render(false,'primary');react(u.solved?'hit':'miss');
 $('announce').textContent=$('feedback').innerText;
 if($('primary').getBoundingClientRect().bottom>innerHeight-12)document.querySelector('.actions').scrollIntoView({block:'nearest'});
}
function retry(){
 if(!feedback)return;
 feedback='';hint=false;chosen='';tokens=[];render();
 if(mode==='keyboard'){$('typed').focus();$('typed').select()}
 else document.querySelector('.stage .choice,.bank .word:enabled')?.focus({preventScroll:true});
}
const stepOf=i=>routes[i].steps[4];
function startQuiz(kind){
 const known=Object.keys(phrases),revisit=[...shuffle(s.difficult),...shuffle(due())];
 const saved=view==='words'&&favOnly?shuffle(s.words):[];
 const familiar=[...Object.keys(s.review),...known.filter(k=>recordings.has(k))];
 const pool=kind==='build'?shuffle(routes.map((_,i)=>i)).slice(0,3):
 kind==='listen'?shuffle([...recordings].filter(k=>phrases[k])).slice(0,3):
 [...new Set([...saved,...revisit,...shuffle(familiar),...shuffle(known)])].slice(0,3);
 stopAudio();quiz={kind,pool,index:0,score:0};nextQuestion();
}
function nextQuestion(){
 const q=quiz;stopAudio();
 Object.assign(q,{guess:'',reveal:false,tokens:[],played:false});
 if(q.index===q.pool.length){
  openModal('Pratik tamamlandı',`<h2 class="score">${q.score} / 3 doğru</h2><p>${q.score===3?'Üçünü de doğru bildin!':'Zorlandığın ifadeler tekrar takvimine eklendi.'}</p><button class="primary wide" data-action="practice" data-key="${q.kind}">Bir tur daha</button><button class="secondary wide" data-action="close">Bitir</button>`);
  if(q.score===3)react('finish',$('modal'));return;
 }
 const entry=q.pool[q.index];
 q.key=q.kind==='build'?stepOf(entry).answer:entry;
 if(q.kind==='build')q.tiles=wordSet(stepOf(entry));
 else{
  const pool=Object.keys(phrases).filter(k=>k!==entry&&!( ['hello','hi'].includes(entry)&&['hello','hi'].includes(k)));
  const unique=new Set([phrases[entry][1]]);
  const related=pool.filter(k=>{
   if(recordings.has(k)!==recordings.has(entry)||unique.has(phrases[k][1]))return false;
   unique.add(phrases[k][1]);return true;
  });
  q.opts=shuffle([entry,...shuffle(related).slice(0,2)]);
 }
 askQuiz();
}
function askQuiz(){
 const q=quiz,k=q.key,build=q.kind==='build',listening=q.kind==='listen',done=Boolean(q.guess),ok=q.guess===k;
 const name=build?'Cümle kur':listening?'Dinle ve seç':'Kısa tekrar';
 const phrase=phrases[k],hidden=listening&&!q.reveal&&!done;
 openModal(`${name} · ${q.index+1}/3`,`
 <p>${build?'Sözcüklere dokunarak cümleyi kur.':listening?'Dinle ve Türkçesini seç.':'Bu ifadenin Türkçesi hangisi?'}</p>
 <div class="sample">${build&&!done?'':speaker(k)}<b lang="${hidden||build&&!done?'tr':'en'}">${hidden?'Dinle':phrase[build&&!done?1:0]}</b>${hidden?'<button class="link" data-action="reveal">Metni aç</button>':''}</div>
 ${build?compose(q.tiles,q.tokens,done,true):`<div class="quizOptions">${q.opts.map(id=>`<button class="choice ${done?(id===k?'correct':id===q.guess?'wrong':''):''}" data-action="guess" data-key="${id}" ${done?'disabled':''}>${phrases[id][1]} ${done&&id===k?icon('check'):id===q.guess?icon('x'):''}</button>`).join('')}</div>`}
 ${done?`<div role="status">${outcome(ok,ok?'Doğru!':'Bu kez olmadı',`<span lang="en">${phrase[0]}</span> · ${phrase[1]}`)}</div><button id="qnext" class="primary wide" data-action="qnext">${q.index===2?'Sonucu gör':'Devam et'}</button>`:build?`<button class="primary wide" data-action="qcheck" ${q.tokens.length?'':'disabled'}>Kontrol et</button>`:''}`);
 if(done){$('qnext').focus();react(ok?'hit':'miss',$('modal'))}
}
function guess(k){
 const q=quiz;if(!q||q.guess)return;
 if(q.kind==='listen'&&!q.played&&!q.reveal){$('modal').querySelector('.sample b').textContent='Önce dinle';if(s.auto)say(q.key);return}
 if(q.kind==='build'){
  const a=checkSentence(stepOf(q.pool[q.index]),q.tokens.map(i=>q.tiles[i]).join(' '),q.pool[q.index]);
  k=a===true?q.key:'wrong';
 }
 q.guess=k;const ok=k===q.key;
 if(ok)q.score++;
 trackDay(ok);review(q.key,ok);save();askQuiz();
}
function handle(action,k){
 if(action==='street'||action.startsWith('st-')){streetAction9(action,k);return}
 const i=Number(k);
 switch(action){
 case 'meydan':jumpTo('meydan');break;
 case 'home':case 'words':case 'stats':go(action);break;
 case 'launch':start(i);break;
 case 'profile':showProfile();break;
 case 'settings':settings();break;
 case 'audio':if(playing===k)stopAudio();else say(k);break;
 case 'slow':say(k,.75);break;
 case 'speed':s.speed=s.speed===1 ? .75 : 1;player.playbackRate=s.speed;render();toast(s.speed===1?'Normal dinleme hızı':'Yavaş dinleme hızı');break;
 case 'pick':
  if(unit().solved)return;
  chosen=k;feedback='';hint=false;render();react('pick',document.querySelector('.chosen'));break;
 case 'check':check();break;
 case 'next':advance();break;
 case 'example':hint=true;render();document.querySelector('.example button')?.focus();break;
 case 'retry':retry();break;
 case 'tip':openModal('İpucu',`<p>${step().tip}</p>`);break;
 case 'tr':showTr=!showTr;if(unit().pos===3&&showTr)unit().usedText=true;render();break;
 case 'mode':mode=mode==='tiles'?'keyboard':'tiles';feedback='';hint=false;render(false,'typed');break;
 case 'add':case 'omit':{
  if(quiz?quiz.guess:unit().solved)return;
  const bucket=quiz?quiz.tokens:tokens;
  if(action==='add'&&!bucket.includes(i))bucket.push(i);else if(action==='omit')bucket.splice(i,1);
  if(quiz)askQuiz();else{feedback='';hint=false;render()}
  react('pick',(quiz?$('modal'):$('app')).querySelector('.line .word:last-child'));break;
 }
 case 'close':$('modal').close();break;
 case 'backup':downloadBackup();break;
 case 'loadBackup':$('loadProgress').click();break;
 case 'importNow':finishBackup();break;
 case 'confirm':openModal('İlerleme sıfırlansın mı?',`<p>Bu tarayıcıdaki profil, açık dünya karakteri, görevler, puanlar, anılar, oda, jetonlar, kayıtlı kelimeler ve tekrar geçmişi silinecek.</p><div class="rowbuttons"><button class="secondary" data-action="close">Vazgeç</button><button class="danger" data-action="reset">Sıfırla</button></div>`);break;
 case 'reset':$('modal').close();s=initial();streetLight=-1;resetWalk();favOnly=false;filter='all';wordSearch='';freq=883;expanded=false;setStep();previewTime=-1;roomTab='owned';moving=null;go('city');break;
 case 'fav':s.words=s.words.includes(k)?s.words.filter(a=>a!==k):[...s.words,k];render();toast(s.words.includes(k)?'İfade kaydedildi.':'İfade kayıtlardan çıkarıldı.');break;
 case 'voiced':case 'favs':case 'all':filter=action;wordSearch='';favOnly=action==='favs';render();break;
 case 'practice':startQuiz(k);break;
 case 'reveal':quiz.reveal=true;askQuiz();break;
 case 'guess':case 'qcheck':guess(k);break;
 case 'qnext':quiz.index++;nextQuestion();break;
 case 'directory':openDirectory();break;
 case 'directory-go':closeDialogQuietly();handle(k);break;
 case 'stories':openStories();break;
 case 'guided':beginRecommended();break;
 case 'intro':openIntro();break;
 case 'explore':case 'passport':case 'xtab':case 'xopen':case 'xpick':case 'xnext':
 case 'xhint':case 'xshow':case 'xword':case 'xundo':case 'xfact':exploreAction(action,k);break;
 case 'world':case 'wgo':case 'wplace':case 'wvisit':case 'wzoom':
 case 'wlocate':case 'bridge':worldAction(action,k);break;
 default:moreActions(action,k,i);
 }
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action]');if(!el||el.disabled)return;
 const {action,key}=el.dataset;const keyboard=e.detail===0;
 handle(action,key);
 if(keyboard&&document.activeElement===document.body&&['pick','tr','fav','speed','all','favs','map','list'].includes(action))document.querySelector(`[data-action="${action}"]${key?'[data-key="'+key+'"]':''}`)?.focus({preventScroll:true});
});
$('modal').addEventListener('close',()=>{if(game9)refresh9();if(skipClose){skipClose=false;return}stopMix();clearTake();stopAudio();if(quiz)render();quiz=null});
$('modal').addEventListener('submit',e=>{
 if(e.target.id!=='personal')return;
 e.preventDefault();s.nick=$('nickname').value.trim();s.goal=Number(new FormData(e.target).get('goal'));
 $('modal').close();render();toast('Profilin kaydedildi.');
});
document.addEventListener('input',e=>{
 if(e.target.id==='typed'){
  typed=e.target.value;
  if(feedback){feedback='';hint=false;$('feedback').innerHTML='';document.querySelector('.stage').classList.remove('missed');$('app').classList.remove('fx-miss');$('primary').outerHTML=mainAction()}
 }
});
document.addEventListener('change',e=>{
 const id=e.target.id;
 if(id==='rate'){s.speed=Number(e.target.value);player.playbackRate=s.speed;render()}
 if(['motion','effects','auto'].includes(id)){
  if(id==='auto'){
   s.autoChosen=true;
   if(!e.target.checked)stopAudio();
  }
  s[id]=e.target.checked;save();document.documentElement.classList.toggle('calm',!s.motion);
  if(id==='effects'){if(s.effects)soundEffect('pick');else quiet()}
 }
});
document.addEventListener('keydown',e=>{
 if($('modal').open||view!=='lesson'||unit().pos>=5||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
 if(e.target.id!=='typed'&&unit().pos<4&&/^[abcABC123]$/.test(e.key)&&!unit().solved){
  const n='abc'.indexOf(e.key.toLowerCase());document.querySelectorAll('.choice')[n>=0?n:Number(e.key)-1].click();e.preventDefault();
 }
 if(e.key==='Enter'&&(!e.target.closest('button')||e.target.closest('.choice'))){e.preventDefault();$('primary').click()}
});

Object.assign(icons,urbanIcons,extras9);
const streetHash=()=>window.location?.hash==='#acik-dunya';
if(streetHash()){view='street';s.introSeen=true}
else if(Meydan.atPage())view='meydan';
setStep();render();
window.addEventListener('hashchange',()=>{
 if(streetHash()&&view!=='street')handle('street');
 else if(Meydan.atPage())jumpTo('meydan');
 else if(!streetHash()&&['street','meydan'].includes(view))jumpTo('city');
});
setInterval(clockUpdate,15000);
document.addEventListener("visibilitychange",clockUpdate);
