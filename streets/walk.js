'use strict';
let game9=null,convo9=null,streetLight=-1,draft9=null;
const keys9=new Set();
const clamp9=(v,a,b)=>Math.min(b,Math.max(a,v));
const calm9=()=>!s.motion||reduce.matches;
const solved9=n=>s.street.done.includes(n);
function next9(){
 const a=s.street.area;
 return s.street.pending[0]?.n??[a,(a+1)%3,(a+2)%3].flatMap(album9).find(n=>!solved9(n));
}
const weather9=['Otomatik','Açık','Bulutlu','Yağmurlu'];
function climate9(){
 const now=new Date(),light=streetLight===-1?timeNow():streetLight;
 const slot=now.getHours()*4+Math.floor(now.getMinutes()/15)+day();
 const w=s.street.weather||((slot+s.street.area)%10<2?3:slot%3===1?2:1);
 const clock=streetLight<0?timeLabel():['08.00','13.00','18.00','22.00','02.00'][light];
 return {light,w,clock};
}
function syncClimate9(){
 const g=game9;if(!g||view!=='street')return;
 const {light,w,clock}=climate9(),el=$('sky9');
 if(!el)return;
 const change=g.w!==w||g.light!==light;
 g.w=w;g.light=light;
 $('stage9').className='stage9 light9-'+light+' sky9-'+w+(g.pause?' paused9':'');
 el.innerHTML=icon(w===3?'rain':w===2?'cloudy9':light>2?'moon':'sun',18)+' '+clock;
 el.title=times[light][0]+' · '+weather9[w]+' · Hava ve saat';
 if(change)$('rain9').innerHTML=w===3?Array.from({length:57},(_,j)=>`<i style="left:${j*73%112}%;animation-delay:-${j*89%1010}ms;animation-duration:${540+j*47%480}ms"></i>`).join(''):'';
}
function weatherMenu9(){
 const {light,w}=climate9();
 openModal('Hava ve saat',`<p>${times[light][0]} · ${weather9[w]}. Otomatik modda saat cihazını izler. Oyundaki hava 15 dakikalık aralıklarla değişebilir.</p>
 <h3>Vakit</h3><div class="options9">${['Otomatik','Sabah','Öğle','Akşam','Gece','Gece yarısı'].map((v,i)=>`<button data-action="st-light" data-key="${i-1}" aria-pressed="${streetLight===i-1}">${v}</button>`).join('')}</div>
 <h3>Hava</h3><div class="options9">${weather9.map((v,i)=>`<button data-action="st-sky" data-key="${i}" aria-pressed="${s.street.weather===i}">${v}</button>`).join('')}</div>
 <button class="primary wide" data-action="close">Sokağa dön</button>`);
}
const streetState9=n=>solved9(n)?icon('check',15):n===next9()?icon('star',17):'';
function streetPage(){
 const t=s.street,a=t.area,d=districts[a];
 const people=[0,1].map(i=>({n:6+2*a+i,x:i?690:336,y:i?842:859,min:i?612:88,max:i?940:413,dir:i?-1:1,rest:i?2:.65}));
 const doors=d.doors.map((x,i)=>({n:a*2+i,x:x*10,y:804}));
 const cat=(!a||solved9(11+a))&&!solved9(12+a)?{n:12+a,x:d.cat[0]*10,y:d.cat[1]*10}:null;
 game9={a,people,doors,cat,x:t.x,y:t.y,dir:1,move:null,near:-1,last:0,frame:0,
  pause:false,encounter:null,steps:0,until:205+Math.random()*190,petX:t.x-57,weatherTick:0,origin:t};
 const peopleHtml=people.map(({n,x,y})=>`<button type="button" class="walker9 npc9" id="actor9-${n}" data-action="st-target" data-key="${n}" aria-label="${streetJobs[n].name} ile konuş" style="left:${x/10}%;top:${y/10}%">
 <span class="name9">${icon(solved9(n)?'check':'chat',14)} ${streetJobs[n].name}</span>${traveler9(locals9[n-6])}</button>`).join('');
 return `<div class="game9" id="game9">
 <h1 class="sr-only">Açık Dünya · ${d.name}</h1>
 <div class="eye9" id="eye9" tabindex="0" role="region" aria-label="Açık dünya. Yön tuşlarıyla yürü. E ile etkileşime geç.">
 <div class="stage9" id="stage9">
 <img class="land9" alt="${d.name}, ${d.street} sokağı" fetchpriority="high" draggable="false" src="streets/${d.file}.webp">
 <div class="tint9"></div>
 ${scenery9(a)}
 ${doors.map(({x,n})=>`<button id="door9-${n}" class="door9 ${solved9(n)?'seen9':''}" style="left:${x/10}%" data-action="st-target" data-key="${n}" aria-label="${streetJobs[n].name} içine gir"><span>${icon(streetJobs[n].icon,18)}${streetJobs[n].name}${streetState9(n)}</span></button>`).join('')}
 <div id="dest9" hidden></div>${peopleHtml}
 ${cat?`<button class="cat9" style="left:${cat.x/10}%;top:${cat.y/10}%" data-action="st-target" data-key="${cat.n}" aria-label="Kedinin yanına git">${cat9()}<i></i></button>`:''}
 ${solved9(14)?`<div class="cat9 pet9" id="pet9">${cat9()}</div>`:''}
 <div class="walker9 me9" id="me9" style="left:${t.x/10}%;top:${t.y/10}%" aria-label="Sen"><span class="flag9">Sen</span>${traveler9(t.look,true)}</div>
 ${garden9(a)}
 <div class="showers" id="rain9" aria-hidden="true"></div>
 </div>
 <div class="hud9"><div class="hudLeft9">
 <button class="district9" data-action="st-travel" aria-label="Bölgeler, ${d.name}">${icon('compass',24)} <span><small>AÇIK DÜNYA</small><b>${d.name}</b></span>${icon('down',16)}</button>
 <button class="glass9" id="sky9" data-action="st-weather" aria-label="Hava ve saat"></button>
 </div><div class="hudTools9">
 <button class="glass9" data-action="st-look" aria-label="Karakterim" title="Karakterim">${icon('coat')}<span>Karakterim</span></button>
 <button class="glass9" data-action="st-bag" aria-label="Çantam" title="Çantam">${icon('pack')}<span>Çantam</span></button>
 <button class="glass9" data-action="st-help" aria-label="Nasıl oynanır?" title="Nasıl oynanır?">${icon('info9')}</button>
 <button class="glass9 compactTools9" data-action="st-tools" aria-haspopup="dialog">${icon('grid',17)} Araçlar</button>
 <button class="glass9" data-action="st-full" aria-label="Oyun görünümünü değiştir" title="Oyun görünümü">${icon('full9')}</button>
 </div></div>
 <button class="event9" id="event9" data-action="st-event" hidden></button>
 <button class="edge9 prev9" data-action="st-zone" data-key="${(a+2)%3}" aria-label="${districts[(a+2)%3].name} bölgesine git">${icon('forward')}</button>
 <button class="edge9 next9" data-action="st-zone" data-key="${(a+1)%3}" aria-label="${districts[(a+1)%3].name} bölgesine git">${icon('forward')}</button>
 </div>
 <section class="control9">
 <button data-action="st-jobs" class="jobBadge9"><span>${icon('quest',21)}</span><span>Görevler<b id="tally9">${total9()} / 12</b></span></button>
 <div id="context9" aria-live="polite"></div>
 <div class="pad9" id="pad9" role="group" aria-label="Yürü">${['Left','Up','Right','Down'].map((v,i)=>`<button data-dir="${v}" aria-label="${['Sola','Yukarı','Sağa','Aşağı'][i]} yürü">${icon('forward',22)}</button>`).join('')}</div>
 </section>
 <div class="help9"><span><kbd>WASD</kbd> Yürü <kbd>E</kbd> Etkileşim <kbd>G</kbd> Görevler</span><span>Konuşmak için bir kişiye veya kapıya dokun.</span><button data-action="world">${icon('map',17)} İstanbul haritası</button></div>
 <div class="quick9" aria-label="Bu sokaktaki yerler">${album9(a).map(n=>`<button data-action="st-target" data-key="${n}">${icon(solved9(n)?'check':streetJobs[n].icon,16)} ${streetJobs[n].name}</button>`).join('')}</div>
 </div>`;
}
function near9(g){
 const available=[...g.doors,...g.people,...(g.cat?[g.cat]:[])];
 return available.map(o=>[o.n,Math.hypot(o.x-g.x,(o.y-g.y)*.38)]).sort((a,b)=>a[1]-b[1]).find(([,dist])=>dist<68)?.[0]??-1;
}
function cue9(g,force=false){
 const near=g.move?-1:near9(g),next=next9(),target=g.move?.target?.n;
 const k=[near,next,target,!!g.move,s.street.pending[0]?.step].join('/');
 if(k===g.cue&&!force)return;
 g.cue=k;g.near=near;
 // Keep the next mission visible while standing by a completed stop.
 const nearby=near>=0&&!solved9(near);
 const n=target??(nearby?near:next),job=streetJobs[n];
 const saved=s.street.pending.find(p=>p.n===n);
 const action=g.move?'Dur':saved?'Devam et':nearby?n<6?'İçeri gir':n<12?'Konuş':'Yaklaş':n===0?'Kafeye git':job?'Göreve git':'Bölgeler';
 const detail=g.move?'YÜRÜYORSUN':saved?job.name+' · '+(saved.step+1)+' / '+job.steps.length:nearby?job.name:job?(!total9()?'İLK GÖREV':'SIRADAKİ GÖREV'):'GEZİ TAMAMLANDI';
 $('context9').innerHTML=`<div><small>${detail}</small><strong>${g.move&&target===undefined?'Serbest yürüyüş':job?.goal||'12 görevi de bitirdin!'}</strong></div>
 <button class="primary" data-action="st-use" data-key="${g.move?'stop':n??'zones'}">${action} ${icon(g.move?'stop':nearby&&n>=6?'chat':'arrow9',18)}</button>`;
}
function setActor9(el,x,y,dir,moving){
 el.style.left=x/10+'%';el.style.top=y/10+'%';
 el.style.setProperty('--face',dir);
 el.style.setProperty('--depth',(.93+(y-785)/850).toFixed(3));
 el.style.zIndex=String(Math.round(y));
 el.classList.toggle('stride9',!!moving&&!calm9());
}
function alignSign15(g,o){
 const person=o.n>=6,el=$((person?'actor9-':'door9-')+o.n);
 if(!el)return;
 const x=o.x*g.width/1000-g.pan,edge=o.margin||0;
 const hidden=x<-4||x>g.frameWidth+4;
 el.classList.toggle('off15',hidden);
 if(person)el.classList.toggle('crowd15',Math.abs(o.x-g.x)*g.width/1000<65);
 const shift=hidden?0:Math.round(clamp9(x,edge,g.frameWidth-edge)-x);
 if(shift!==o.shift){o.shift=shift;el.style.setProperty('--nudge15',shift+'px')}
}
function position9(g,moving=false){
 const player=$('me9');if(!player)return;
 setActor9(player,g.x,g.y,g.dir,moving);
 const off=clamp9(g.x/1000*g.width-g.frameWidth/2,0,Math.max(0,g.width-g.frameWidth));
 $('stage9').style.transform='translate3d('+(-off).toFixed(1)+'px,0,0)';
 if(off!==g.pan){
  g.pan=off;
  if(!calm9())$('stage9').style.setProperty('--near15',clamp9((500-g.x)*.065,-24,24).toFixed(1)+'px');
  g.doors.forEach(o=>alignSign15(g,o));
 }
 g.people.forEach(o=>alignSign15(g,o));
 const pet=$('pet9');
 if(pet){
  const gap=g.x-g.petX;
  if(Math.abs(gap)>54)g.petX=g.x-Math.sign(gap)*54;
  if(Math.abs(gap)<16)g.petX=g.x+(g.x<80?1:g.x>920?-1:-g.dir)*54;
  g.petX=clamp9(g.petX,22,978);
  pet.style.left=g.petX/10+'%';pet.style.top=Math.min(967,g.y+14)/10+'%';pet.style.setProperty('--face',g.petX<g.x?1:-1);
 }
 cue9(g);
}
function resize9(){
 const g=game9;if(!g||!$('stage9'))return;
 g.width=$('stage9').clientWidth;g.frameWidth=$('eye9').clientWidth;g.pan=null;
 for(const o of [...g.doors,...g.people]){
  const el=$((o.n>=6?'actor9-':'door9-')+o.n);
  o.margin=(el?.firstElementChild?.offsetWidth||120)/2+9;
 }
 position9(g);
}
function saveStreet9(g=game9){
 if(!g||g.a!==s.street.area||g.origin!==s.street)return;
 const x=Math.round(g.x),y=Math.round(g.y);
 if(x===s.street.x&&y===s.street.y)return;
 s.street.x=x;s.street.y=y;save();
}
function stopMove9(){
 keys9.clear();
 const g=game9;if(!g)return;
 g.move=null;g.moving=false;
 if($('dest9'))$('dest9').hidden=true;
 $('me9')?.classList.remove('stride9');saveStreet9();
}
function quitStreet9(){
 if(!game9)return;
 stopMove9();cancelAnimationFrame(game9.frame);game9.abort?.abort();
 game9=null;convo9=null;draft9=null;
}
function letter9(g){
 const ids=surprise9.map((_,i)=>15+i),unseen=ids.filter(n=>!solved9(n));
 let pool=(unseen.length?unseen:ids).filter(n=>n!==g.lastEvent);
 if(!pool.length)pool=unseen;
 g.encounter=g.w===3&&pool.includes(19)?19:shuffle(pool)[0];
 g.lastEvent=g.encounter;
 const el=$('event9');el.hidden=false;
 el.innerHTML=icon('flash',18)+' '+streetJobs[g.encounter].name+' · Yardım et '+icon('forward',15);
}
function update9(g,dt){
 let dx=keys9.has('Right')-keys9.has('Left'),dy=keys9.has('Down')-keys9.has('Up'),distance;
 const speed=dt*215;
 if(dx||dy){g.move=null;$('dest9').hidden=true}
 else if(g.move){dx=g.move.x-g.x;dy=(g.move.y-g.y)*.5625;distance=Math.hypot(dx,dy)}
 let done=null;
 const len=Math.hypot(dx,dy),x0=g.x,y0=g.y;
 if(distance!==undefined&&(distance<=speed||calm9())){
  g.x=g.move.x;g.y=g.move.y;done=g.move;g.move=null;$('dest9').hidden=true;
 }else if(len){
  g.x=clamp9(g.x+dx/len*speed,38,962);
  g.y=clamp9(g.y+dy/len*speed/.5625,800,960);
 }
 if(Math.abs(dx)>.01)g.dir=dx>0?1:-1;
 if(len||done||g.moving){
  position9(g,len&&!done);
  if(g.encounter===null&&total9()>0){
   g.steps+=Math.hypot(g.x-x0,(g.y-y0)*.5625);
   if(g.steps>=g.until){letter9(g);g.steps=0;g.until=590+Math.random()*360}
  }
  if(!len||done)saveStreet9(g);
 }
 g.moving=!!len&&!done;
 if(done?.target){startConversation9(done.target.n);return}
 if(calm9())return;
 for(const p of g.people){
  p.rest=Math.max(0,p.rest-dt);
  const walk=!p.rest&&g.move?.target!==p&&Math.abs(p.x-g.x)>74;
  if(!walk&&p.walk===walk)continue;
  p.walk=walk;
  if(walk){
   p.x+=p.dir*dt*31;
   if(p.x>=p.max||p.x<=p.min){p.dir*=-1;p.rest=1.7+Math.random()*2.3}
  }
  setActor9($('actor9-'+p.n),p.x,p.y,p.dir,walk);alignSign15(g,p);
 }
}
function run9(t){
 const g=game9;if(!g||view!=='street')return;
 const dt=Math.max(0,Math.min(.05,(t-(g.last||t))/1000));
 if(dt>=.015||!g.last){
  g.last=t;
  if(t>g.weatherTick){syncClimate9();g.weatherTick=t+8000}
  const pause=$('modal').open||document.hidden;
  if(pause!==g.pause){
   g.pause=pause;$('stage9').classList.toggle('paused9',pause);
   if(pause)stopMove9();else position9(g);
  }
  if(!pause)update9(g,dt);
 }
 g.frame=requestAnimationFrame(run9);
}
function walkTo9(x,y,target){
 const g=game9;
 keys9.clear();g.move={x:clamp9(x,38,962),y:clamp9(y,800,960),target};
 const d=$('dest9');d.hidden=false;d.style.left=g.move.x/10+'%';d.style.top=g.move.y/10+'%';
 cue9(g);
}
function goto9(n){
 if(!game9||!Number.isInteger(n)||n<0||n>=15)return;
 const a=jobArea(n);
 if(!unlocked9(a)){travel9();return}
 if(n>=12&&(solved9(n)||(n>12&&!solved9(n-1)))){bag9();return}
 closeDialogQuietly();refresh9();
 if(s.street.area!==a)zone9(a);
 const g=game9,o=[...g.doors,...g.people,g.cat].find(p=>p?.n===n);
 if(!o)return;
 if(g.near===n&&!g.move)startConversation9(n);
 else walkTo9(o.x+(n>=6?(g.x>o.x?53:-53):0),n<6?819:Math.max(842,o.y+34),o);
}
function interact9(){
 const g=game9;if(!g)return;
 if(g.move){stopMove9();position9(g);return}
 const n=near9(g);
 if(n>=0&&!solved9(n))startConversation9(n);
 else if(next9()!==undefined)goto9(next9());
 else travel9();
}
function zone9(a){
 if(!districts[a]||!game9)return;
 if(!unlocked9(a)){travel9();return}
 closeDialogQuietly();refresh9();
 if(a===s.street.area)return;
 quitStreet9();Object.assign(s.street,{area:a,x:500,y:883});render(true);soundEffect('pick');
}
function full9(){document.documentElement.classList.toggle('wide9');window.scrollTo(0,0);resize9()}
function startStreet9(){
 const g=game9;g.abort=new AbortController();
 const listen=(obj,type,fn)=>obj.addEventListener(type,fn,{signal:g.abort.signal});
 g.people.forEach(p=>setActor9($('actor9-'+p.n),p.x,p.y,p.dir,false));
 resize9();syncClimate9();
 listen($('stage9'),'click',e=>{
  if(e.target.closest('button'))return;
  const b=$('stage9').getBoundingClientRect();
  walkTo9((e.clientX-b.left)/b.width*1000,(e.clientY-b.top)/b.height*1000);
 });
 const directions={w:'Up',s:'Down',a:'Left',d:'Right',arrowup:'Up',arrowdown:'Down',arrowleft:'Left',arrowright:'Right'};
 listen(window,'keydown',e=>{
  if($('modal').open||e.altKey||e.ctrlKey||e.metaKey)return;
  const k=e.key.toLowerCase();
  if(directions[k]){e.preventDefault();keys9.add(directions[k])}
  else if(!e.repeat){
   if(k==='e'||(k==='enter'&&!e.target.closest('button'))){e.preventDefault();interact9()}
   else if(k==='g')jobs9();
   else if(k==='escape'){
    stopMove9();position9(g);if(document.documentElement.classList.contains('wide9'))full9();
   }
  }
 });
 listen(window,'keyup',e=>keys9.delete(directions[e.key.toLowerCase()]));
 listen(window,'blur',()=>{stopMove9();position9(g)});
 listen(window,'resize',resize9);
 listen(window,'pagehide',()=>saveStreet9(g));
 listen(document,'visibilitychange',()=>{if(document.hidden)stopMove9()});
 for(const b of $('pad9').querySelectorAll('button')){
  const key=b.dataset.dir;
  listen(b,'pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys9.add(key);update9(g,.034);b.classList.add('held9')});
  const lift=()=>{keys9.delete(key);b.classList.remove('held9')};
  for(const evt of ['pointercancel','pointerup','lostpointercapture'])listen(b,evt,lift);
  listen(b,'click',e=>{if(!e.detail)walkTo9(g.x+60*((key==='Right')-(key==='Left')),g.y+55*((key==='Down')-(key==='Up')))});
 }
 g.frame=requestAnimationFrame(run9);
}
