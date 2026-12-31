
'use strict';
function travel9(){
 const h=total9();
 openModal('İstanbul sokakları',`<p>Yeni bölgeleri açmak için farklı mekânlarda ve sokakta İngilizce görevleri tamamla.</p>
 <div class="zones9">${districts.map((d,i)=>{
  const active=s.street.area===i,ok=unlocked9(i);
  return `<button style="background-image:linear-gradient(90deg,#061722f5,#06172255 78%),url(streets/${d.file}.webp)" data-action="st-zone" data-key="${i}" ${ok?'':'disabled'}>
  <span>${d.name}<small>${active?'Buradasın':ok?d.street:d.need-h+' görev daha tamamla'}</small></span>
  ${active?icon('pin'):ok?icon('arrow9'):icon('lock')}</button>`;
 }).join('')}</div><button class="wide secondary" data-action="st-jobs">${icon('quest')} Görevler · ${h}/12</button>`);
}
function jobs9(){
 const t=s.street,h=total9(),next=next9();
 openModal('Görevler · '+h+'/12',`<p>${h<2?'Çarşı için '+(2-h)+' görev daha bitir.':h<5?'Galata için '+(5-h)+' görev daha bitir.':h<12?'Üç bölge de açık. Dilediğin sokağa git.':'Bütün ana görevler tamam. İstediğini tekrar oynayabilirsin.'} İlk tamamlamada 5 Lingocoin kazanırsın.</p>
 ${districts.map((d,i)=>`<details class="jobList9" ${i===t.area||album9(i).includes(next)?'open':''}><summary>${d.name} · ${album9(i).filter(solved9).length}/4 ${unlocked9(i)?'':icon('lock',16)}</summary>
 ${album9(i).map(n=>`<button data-action="st-target" data-key="${n}" ${unlocked9(i)?'':'disabled'}>${icon(solved9(n)?'check':streetJobs[n].icon,18)}<span>${streetJobs[n].goal}<small>${solved9(n)?'Tekrar oyna':streetJobs[n].name}</small></span>${icon('forward',16)}</button>`).join('')}</details>`).join('')}
 <button class="secondary wide" data-action="st-bag">${icon('pack')} Çantam ve gizli görev</button>`);
 $('modal').scrollTop=0;
}
function bag9(){
 const trail=[12,13,14].filter(solved9).length,items=s.street.done.filter(n=>n<12);
 const hints=['Rıhtımda küçük bir kedi var. Kafenin solundaki saksılara bak.','“Find me near the blue plates.” Çarşı’daki mavi tabaklara bak.','“Meet me outside the bookshop.” Galata’da sahafın önüne bak.','Misket seni artık her yerde takip ediyor.'];
 openModal('Çantam',`<section class="trail9"><div>${cat9()}</div><div><b>Misket’in peşinde · ${trail}/3</b><p>${hints[trail]}</p></div></section>
 <h3>Hatıralar · ${items.length}/12</h3>
 <div class="keeps9">${items.map(n=>`<span>${icon(streetJobs[n].icon,16)}${streetJobs[n].item}</span>`).join('')||'<p>İlk görevini bitirince hatıran burada görünecek.</p>'}</div>
 ${solved9(3)?`<button class="secondary wide" data-action="st-look">${icon('coat')} Atkını dene</button>`:''}
 ${solved9(5)?`<button class="secondary wide" data-track="song1" data-action="audio" data-key="song1">${icon('notes')} İstanbul plağını çal / durdur</button>`:''}
 <p>Yürürken karşılaştığın sürprizler · ${s.street.done.filter(n=>n>=15).length}/${surprise9.length}</p>
 <button class="primary wide" data-action="st-jobs">Görevlere bak</button>`);
}
function customize9(){
 openModal('Karakterim',`<div class="dressing9"><div class="mirror9" id="mirror9">${traveler9(draft9,true)}</div>
 <div class="looks9">${['Ten','Saç rengi','Ceket','Saç modeli','Aksesuar'].map((l,i)=>`<fieldset><legend>${l}</legend>
 <div class="options9">${lookNames9[i].map((name,j)=>`<button class="${i<3?'swatch9':''}" title="${name}" aria-label="${l} · ${name}" data-action="st-opt" data-key="${10*i+j}" aria-pressed="${j===draft9[i]}" ${i===4&&j===3&&!solved9(3)?'disabled':''}>${i<3?`<i style="background:${hues9[i][j]}"></i>`:i===4&&j===3&&!solved9(3)?icon('lock',13)+' Atkı':name}${shopTag(i,j)}</button>`).join('')}</div></fieldset>`).join('')}</div></div>
 ${solved9(3)?'':'<small>Mavi atkıyı Çarşı’daki hediyelikçiden alabilirsin.</small>'}
 <button class="primary wide" data-action="st-apply">Kaydet ve sokağa dön</button>`);
 $('modal').className='tailor9';
}
function help9(){
 openModal('Açık dünyada gez',`<div class="manual9">
 <p><b>Yürü.</b> Zemine dokun veya WASD ve yön tuşlarını kullan. Telefonda yön düğmelerine basılı tutabilirsin.</p>
 <p><b>Konuş.</b> Bir dükkâna ya da kişiye dokun. Karakterin oraya yürüyünce konuşma açılır. Alttaki turuncu düğme seni göreve götürür.</p>
 <p><b>Keşfet.</b> İki farklı ana görevle Çarşı’yı, beş görevle Galata’yı aç. Üstteki semt adına dokunarak yolculuk et. G ile görev listeni aç.</p>
 <p><b>İz sür.</b> Kaldırımdaki kediyi bul. Sonraki ipucunu çantanda ara. Yürürken çıkan sürprizlere de göz at.</p>
 </div><button class="primary wide" data-action="close">Anladım</button>`);
}
// Keep a checkpoint per unfinished main conversation, newest first.
// Save the next unanswered prompt as soon as an answer is accepted.
function rememberRound9(n,step){
 if(n>=12||solved9(n))return;
 const t=s.street;
 t.pending=t.pending.filter(entry=>entry.n!==n);
 if(step<streetJobs[n].steps.length)t.pending.unshift({n,step});
 game9.repaint=true;
}
function startConversation9(n){
 if(!game9||!streetJobs[n]||$('modal').open)return;
 if(n<15&&jobArea(n)!==s.street.area)return;
 if(n>=12&&n<15&&(solved9(n)||(n>12&&!solved9(n-1))))return;
 stopMove9();stopAudio();position9(game9);
 const i=s.street.pending.find(entry=>entry.n===n)?.step??0;
 convo9={n,job:streetJobs[n],i,errors:0,award:false,unlock:null};
 rememberRound9(n,i);
 save();prepareRound9();
}
const phraseParts9=key=>phrases[key][0].replace(/[?.,!]/g,'').split(' ');
function prepareRound9(){
 const q=convo9,step=q.job.steps[q.i];
 const parts=phraseParts9(step.choices[0]);
 let bank=shuffle(parts);
 if(bank.join(' ')===parts.join(' '))bank.push(bank.shift());
 Object.assign(q,{step,parts,bank,picks:[],order:shuffle(step.choices),wrong:'',hint:false,show:false,pass:false,missed:false,assisted:false,attempts:0});
 renderRound9();
 if(s.auto&&recordings.has(step.line))say(step.line);
}
function roundHero9(q){
 const n=q.n,a=s.street.area;
 const art=n<6?'':
 `background-image:url(streets/${districts[a].file}.webp);background-position:${n<12?(n%2?77:24):50}% center`;
 return `<div class="illustration9" style="${art}">${n<6?roomImage9(n):''}${n>=6&&n<12?traveler9(locals9[n-6]):n>=12&&n<15?cat9():''}
 ${n<6?`<button class="insideLook9" data-action="st-inspect">${icon('search',16)} Eşyaları keşfet</button>`:''}
 <div><small>${icon(q.job.icon,16)} ${districts[a].name} · ${q.job.role}</small><h2 id="modal-title">${q.job.name}</h2></div></div>`;
}
function answerBlock9(q){
 const {step,wrong,pass}=q,correct=step.choices[0];
 if(pass){
  const last=q.i===q.job.steps.length-1;
  const target=last?next9():undefined;
  return `<div class="answer9" role="status"><div class="between"><b><span class="reward">${icon('check',18)}</span> ${last?'Görev tamamlandı':'Doğru cevap'}</b>${q.award?money('+5'):''}</div>
  <strong lang="en">${phrases[correct][0]}</strong><p>${phrases[correct][1]}</p>
  <div class="listen9">${speaker(correct,'Cevabı dinle')}
  <button class="link" data-action="st-save">${icon('bookmark',16)} ${s.words.includes(correct)?'Defterimde':'Defterime ekle'}</button></div></div>
  ${last?`<p class="item9">${q.job.end}</p>
  ${q.unlock?`<b class="open9">${icon('map',18)} ${districts[q.unlock].name} açıldı!</b>`:''}
  ${target===undefined&&q.n<12&&q.award?'<b class="open9">İstanbul’un 12 görevini de tamamladın!</b>':''}
  <div class="duet9"><button data-action="close" class="secondary">Sokağa dön</button>
  ${q.unlock?`<button class="primary" data-action="st-zone" data-key="${q.unlock}">${districts[q.unlock].name}’ya git</button>`:
    q.n===5?`<button data-action="audio" data-track="song1" data-key="song1" class="primary">Plağı dinle</button>`:
    q.n===3?`<button data-action="st-look" class="primary">Atkıyı dene</button>`:
    q.n>=12||target===undefined?`<button data-action="st-bag" class="primary">Çantam</button>`:
    `<button class="primary" data-action="st-target" data-key="${target}">${target===1?'Pembe Köşk’e git':'Sıradaki görev'} ${icon('arrow9',16)}</button>`}</div>`:
  `<button class="primary wide" data-action="st-next">Devam et ${icon('arrow9',16)}</button>`}`;
 }
 const m=step.build?wordBoard9(q):
 `<div class="choices">${q.order.map((k,i)=>`<button class="choice ${wrong===k?'wrong':''}" data-action="st-answer" data-key="${k}">
  <span class="letter">${wrong===k?icon('x',16):'ABC'[i]}</span><span lang="en">${phrases[k][0]}${q.show||wrong===k?`<small lang="tr">${phrases[k][1]}</small>`:''}</span>
 </button>`).join('')}</div>`;
 const example=step.build?`Sıradaki sözcük <b lang="en">${q.parts[q.picks.length]}</b>.`:`Şimdi <b lang="en">“${phrases[correct][0]}”</b> cevabını dene.`;
 const msg=wrong?`<div role="status" class="tip9 error9">${q.attempts>=2?example:step.tip}</div>`:
  q.hint?`<div role="status" class="tip9">${step.tip}</div>`:'';
 return `<div class="prompt9">${step.goal}${q.show&&step.build?`<small>“${phrases[correct][1]}”</small>`:''}</div>${m}${msg}
 <div class="clues9">
  <button class="link" data-action="st-tr" aria-pressed="${q.show}">${icon('tr',18)} ${q.show?'Türkçeyi gizle':'Türkçe'}</button>
  <button class="link" data-action="st-tip" aria-pressed="${q.hint}">${icon('bulb',17)} ${q.hint?'İpucunu gizle':'İpucu'}</button>
 </div>`;
}
function wordBoard9(q){
 const pos=q.picks.length;
 return `<div class="compose ${q.wrong?'missed':''}">
 <div class="wordHelp9"><span>Sözcükleri sırayla seç.</span><span>${pos} / ${q.parts.length}</span></div>
 <div class="line" aria-label="Cevabın">${q.parts.map((_,j)=>j<pos?
  `<button class="word" data-action="st-back" data-key="${j}" lang="en" title="Buradan geri al">${q.bank[q.picks[j]]} ${icon('x',13)}</button>`:
  `<span aria-hidden="true" class="gap9 ${pos===j?'here9':''}">${j+1}</span>`).join('')}</div>
 <div class="bank">${q.bank.map((v,i)=>`<button class="word ${q.wrong===String(i)?'wrong':''}" lang="en" data-action="st-part" data-key="${i}" ${q.picks.includes(i)?'disabled':''}>${v}</button>`).join('')}</div></div>`;
}
function renderRound9(effect){
 const q=convo9,modal=$('modal'),k=q.step.line;
 const toggle=document.activeElement?.dataset?.action;
 const progress=q.job.steps.map((_,i)=>`<i class="${i<q.i||q.pass&&i===q.i?'done9':i===q.i?'on9':''}"></i>`).join('');
 modal.className='conversation9';
 modal.innerHTML=`<button class="circle exit9" data-action="close" aria-label="Sokağa dön" title="Sokağa dön">${icon('x',22)}</button>
 ${roundHero9(q)}<section class="script9"><div class="between"><span class="kicker">ADIM ${q.i+1} / ${q.job.steps.length}</span><div class="meter9">${progress}</div></div>
 <div class="line9">${speaker(k,'Repliği dinle')}<div><strong lang="en">${phrases[k][0]}</strong>${q.show||q.pass?`<p>${phrases[k][1]}</p>`:''}</div>
 </div>
 ${answerBlock9(q)}</section>`;
 if(!modal.open)modal.showModal();
 syncSound();modal.scrollTop=0;
 if(effect)react(effect,modal);
 if(effect==='miss')modal.querySelector('.error9')?.scrollIntoView({block:'nearest'});
 const keep=['st-tr','st-tip','st-save'].includes(toggle)&&modal.querySelector('[data-action="'+toggle+'"]');
 const focus=keep||modal.querySelector(q.pass?'[data-action="st-next"],.duet9 .primary':'.choice:not(.wrong),.bank .word:enabled');
 focus?.focus({preventScroll:true});
 if(keep&&!q.pass)keep.scrollIntoView({block:'nearest'});
}
function resolve9(right,key){
 const q=convo9,answer=q.step.choices[0];
 if(q.pass)return;
 trackDay(right);
 if(!right){
  q.wrong=String(key);q.missed=true;q.errors++;q.attempts++;
  review(answer,false);save();renderRound9('miss');return;
 }
 q.pass=true;q.wrong='';review(answer,!q.missed&&!q.assisted);
 const last=q.i===q.job.steps.length-1;
 rememberRound9(q.n,q.i+1);
 if(last){
  const before=total9();
  if(!solved9(q.n)){
   s.street.done.push(q.n);q.award=true;
   q.unlock=districts.findIndex(d=>before<d.need&&total9()>=d.need);
   if(q.unlock<0)q.unlock=null;
  }
  if(q.n>=15){game9.encounter=null;$('event9').hidden=true}
  markPlan('lesson');
  // Diyalog kapanınca sokaktaki işaretleri güncelle.
  game9.repaint=true;
  topBar();
 }
 save();renderRound9(last?'finish':'hit');
}
function streetAction9(action,k){
 const i=Number(k),g=game9,q=convo9;
 if(action==='street'){
  if(view==='street'){travel9();return}
  if(!s.introSeen){s.introSeen=true;save()}
  jumpTo('street');return;
 }
 if(!g||view!=='street')return;
 switch(action){
 case 'st-travel':travel9();break;
 case 'st-help':help9();break;
 case 'st-tools':
  openModal('Oyun araçları',`<div class="menuList">${[['st-look','coat','Karakterim'],['st-bag','pack','Çantam'],['st-help','info9','Nasıl oynanır?']].map(([a,ic,label])=>`<button data-action="${a}"><span>${icon(ic,21)}</span>${label}${icon('forward',17)}</button>`).join('')}</div>`);
  break;
 case 'st-weather':weatherMenu9();break;
 case 'st-light':streetLight=i;syncClimate9();weatherMenu9();break;
 case 'st-sky':s.street.weather=i;syncClimate9();save();weatherMenu9();break;
 case 'st-full':full9();break;
 case 'st-zone':zone9(i);break;
 case 'st-jobs':jobs9();break;
 case 'st-bag':bag9();break;
 case 'st-look':draft9=s.street.look.slice();customize9();break;
 case 'st-opt':{
  const field=Math.floor(i/10),v=i%10;
  if(!draft9||!lookNames9[field]?.[v]||field===4&&v===3&&!solved9(3))break;
  if(!shopBuy(field,v))break;
  draft9[field]=v;customize9();break;
 }
 case 'st-apply':
  if(draft9){s.street.look=draft9.slice();save();g.repaint=true;$('modal').close();soundEffect('hit')}
  break;
 case 'st-use':
  if(k==='zones')travel9();
  else if(k==='stop'||k===undefined)interact9();
  else goto9(i);
  break;
 case 'st-target':goto9(i);break;
 case 'st-event':if(g.encounter!==null)startConversation9(g.encounter);break;
 case 'st-next':
  if(q?.pass&&q.i<q.job.steps.length-1){stopAudio();q.i++;prepareRound9()}break;
 case 'st-tr':q.show=!q.show;renderRound9();break;
 case 'st-tip':q.assisted=true;q.hint=!q.hint;q.wrong='';renderRound9();break;
 case 'st-inspect':stopAudio();inspect9(-1);break;
 case 'st-object':inspect9(i);break;
 case 'st-resume':renderRound9();break;
 case 'st-collect':{
  const id='obj9'+i;
  s.words=s.words.includes(id)?s.words.filter(w=>w!==id):[...s.words,id];
  save();inspect9(i);break;
 }
 case 'st-save':{
  const id=q.step.choices[0];s.words=s.words.includes(id)?s.words.filter(w=>w!==id):[...s.words,id];
  save();renderRound9();break;
 }
 case 'st-answer':if(q&&!q.pass&&!q.step.build&&q.order.includes(k))resolve9(k===q.step.choices[0],k);break;
 case 'st-back':if(q&&!q.pass){q.picks.length=i;q.wrong='';renderRound9()}break;
 case 'st-part':
  if(!q||q.pass||!q.step.build||!q.bank[i]||q.picks.includes(i))break;
  if(q.bank[i]!==q.parts[q.picks.length]){resolve9(false,i);break}
  q.picks.push(i);q.wrong='';q.attempts=0;
  if(q.picks.length===q.parts.length)resolve9(true,i);
  else{renderRound9();soundEffect('pick')}
  break;
 }
}
function refresh9(){
 const g=game9;if(!g||!g.repaint)return;
 g.repaint=false;
 $('me9').innerHTML='<span class="flag9">Sen</span>'+traveler9(s.street.look,true);
 $('tally9').textContent=total9()+' / 12';

 g.doors.forEach(({n})=>{
  const btn=$('stage9').querySelector('[data-key="'+n+'"]');
  btn.classList.toggle('seen9',solved9(n));
  btn.querySelector('span').innerHTML=icon(streetJobs[n].icon,18)+streetJobs[n].name+streetState9(n);
 });
 g.people.forEach(({n})=>{
  if(solved9(n))$('actor9-'+n).querySelector('.name9').innerHTML=icon('check',14)+' '+streetJobs[n].name;
 });
 if(g.cat&&solved9(g.cat.n)){
  $('stage9').querySelector('button.cat9')?.remove();g.cat=null;
 }
 if(solved9(14)&&!$('pet9'))$('stage9').insertAdjacentHTML('beforeend',`<div class="cat9 pet9" id="pet9">${cat9()}</div>`);
 $('game9').querySelectorAll('.quick9 button').forEach(b=>{
  const n=+b.dataset.key;
  if(solved9(n))b.innerHTML=icon('check',16)+' '+streetJobs[n].name;
 });
 cue9(g,true);position9(g);
}

// Yakın plandaki nesneler isteğe bağlı sözcük çalışması sunar.
const objects9=[
 ['a coffee cup','bir kahve fincanı',31,78],['a ferry','bir vapur',84,32],
 ['an armchair','bir koltuk',26,54],['a telescope','bir teleskop',78,47],
 ['oranges','portakallar',18,76],['a scale','bir terazi',53,47],
 ['a scarf','bir atkı',23,68],['a plate','bir tabak',61,40],
 ['a lamp','bir lamba',19,52],['a book','bir kitap',56,79],
 ['a guitar','bir gitar',30,33],['a record player','bir pikap',70,63]
];
objects9.forEach((o,i)=>phrases['obj9'+i]=o.slice(0,2));
function roomImage9(n){
 return `<svg class="interior9" aria-hidden="true" viewBox="${n%2*543+4} ${Math.floor(n/2)*483+4} 535 473" preserveAspectRatio="xMidYMid slice"><image href="streets/interiors.webp" width="1086" height="1448"/></svg>`;
}
function inspect9(i){
 const n=convo9.n,obj=objects9[i];
 if(n>=6)return;
 const m=$('modal');
 m.className='peek9';
 m.innerHTML=`<div class="between"><h2 id="modal-title">${streetJobs[n].name}</h2><button class="circle" data-action="st-resume" aria-label="Konuşmaya dön">${icon('x')}</button></div>
 <div class="peekImage9">${roomImage9(n)}
 ${[2*n,2*n+1].map(k=>`<button aria-label="${objects9[k][0]}" data-action="st-object" data-key="${k}" style="left:${objects9[k][2]}%;top:${objects9[k][3]}%" aria-pressed="${k===i}">${icon(i===k?'check':'search',18)}</button>`).join('')}</div>
 <div role="status" class="between hintObject9">${obj?`<div><b lang="en">${obj[0]}</b><p>${obj[1]}</p></div><button class="link" data-action="st-collect" data-key="${i}">${icon('bookmark',17)} ${s.words.includes('obj9'+i)?'Defterimde':'Defterime ekle'}</button>`:'<p>İngilizcesini öğrenmek için büyüteçlere dokun.</p>'}</div>
 <button class="secondary wide" data-action="st-resume">Konuşmaya dön</button>`;
 m.scrollTop=0;
}
