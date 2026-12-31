'use strict';
// Konumlar 1536 × 1024 çizimin üzerindedir. İlk 12 indeks Keşfet kartlarıyla ortaktır.
const wSpots=[
 [1128,479,'Kadıköy'],[505,286,'Galata'],[170,675,'Sultanahmet'],[1406,303,'Çarşı'],
 [1184,205,'Lokanta'],[1384,512,'Ayran'],[296,856,'Surlar'],[576,691,'Ayasofya'],
 [548,519,'Fetih'],[246,284,'Bağlama'],[572,100,'Ney'],[1374,766,'Moda'],
 [1034,329,'Emma'],[333,92,'Jack'],[123,137,'Arthur']
];
const wBanks=[
 [[0,0],[707,0],[751,134],[615,178],[718,266],[717,321],[627,374],[494,401],[326,381],[145,350],[0,310]],
 [[0,434],[159,483],[392,468],[578,493],[706,569],[803,678],[746,771],[695,884],[579,1024],[0,1024]],
 [[1251,0],[1536,0],[1536,938],[1319,809],[1174,718],[1247,606],[1115,528],[939,452],[923,375],[1068,236],[1164,182],[1126,142]],
 [[455,355],[512,386],[444,489],[381,476]],
 [[630,62],[1230,62],[1230,112],[630,112]]
];
const wPoints=[[589,91],[1226,92],[1256,264],[1311,626],[1402,731],[495,362],[408,475],[345,611],[548,667],[478,223],[603,288],[1140,375]];
const wKeys=new Set();
let wPos=null,wPath=[],wSelected=0,wFrame=0,wZoom=1,wFromMap=false;
const wBlocked=n=>s.stamps.length<2&&wSpots[n][0]<900;
const wDist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function wInside([x,y],polygon){
 let yes=false;
 for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
  const [a,b]=polygon[i],[u,v]=polygon[j];
  if((b>y)!==(v>y)&&x<(u-a)*(y-b)/(v-b)+a)yes=!yes;
 }
 return yes;
}
function wFree(p){
 return p[0]>=20&&p[0]<=1516&&p[1]>=24&&p[1]<=998&&wBanks.some((b,i)=>(i===2||s.stamps.length>=2)&&wInside(p,b));
}
function wSegment(a,b){
 const count=Math.ceil(wDist(a,b)/9);
 for(let i=1;i<count;i++){
  if(!wFree([a[0]+(b[0]-a[0])*i/count,a[1]+(b[1]-a[1])*i/count]))return false;
 }
 return true;
}
// Kıyılar arasında yürürken denize girmeden geçilebilen en kısa köprü yolunu bul.
function wRoute(from,to){
 if(!wFree(to))return [];
 if(wSegment(from,to))return [to];
 const pts=[from,to,...wPoints.filter(wFree)],cost=pts.map(()=>Infinity),prev=[],done=new Set();
 cost[0]=0;
 while(true){
  let best=-1;
  for(let i=0;i<pts.length;i++)if(!done.has(i)&&cost[i]<(best<0?Infinity:cost[best]))best=i;
  if(best===-1)return [];
  if(best===1)break;
  done.add(best);
  pts.forEach((p,i)=>{
   const score=cost[best]+wDist(p,pts[best]);
   if(!done.has(i)&&cost[i]>score&&wSegment(pts[best],p)){cost[i]=score;prev[i]=best}
  });
 }
 const path=[];
 for(let i=1;i;i=prev[i])path.unshift(pts[i]);
 return path;
}
function wSelectStop(n){
 wPath=[];wKeys.clear();wSelected=n;wPos=wSpots[n].slice(0,2);
}
const mapX=x=>x/15.36+'%',mapY=y=>y/10.24+'%';
const wDone=n=>n<12?xStamped(n):cityData().ends[n-12].length>0;
const wIcon=n=>n>=12?'chat':xModules[xEntries[n][1]][0];
function wMarker([x,y,name],n){
 const person=n>=12,locked=wBlocked(n),seen=wDone(n);
 const inn=person?`<img alt="" src="city/friend${n-12}.webp">`:icon(seen?'check':wIcon(n),18);
 return `<button class="wPin ${person?'wPerson':''} ${seen?'wSeen':''} ${locked?'closed':''}" aria-pressed="${wSelected===n}" data-action="wplace" data-key="${n}" style="left:${mapX(x)};top:${mapY(y)}" aria-label="${name}${locked?', köprü kilitli':seen?', ziyaret edildi':''}">
 <span>${inn}</span><b>${name}</b></button>`;
}
function wRibbon(n){
 if(n<0)return `<span class="ribbonIcon">${icon('pin')}</span><div><b>Serbest yürüyüş</b><p>Bir durağa yaklaş veya işaretine dokun.</p></div>`;
 const name=wSpots[n][2],person=n>=12;
 return `<span class="ribbonIcon">${icon(wIcon(n))}</span><div><b>${name}</b><p>${person?cast[n-12].title:xEntries[n][2]===name?xModules[xEntries[n][1]][1]:xEntries[n][2]}</p></div>
 <button class="primary" data-action="wgo">${icon('play',15)} ${person?'Hikâyeyi aç':wDone(n)?'Tekrar et':'Konuşmaya başla'}</button>`;
}
function wTicket(){
 const w=walkToday(),next=walkNext(),done=w.done.length;
 return `<section class="card wTicket"><div class="ticketCover"><img src="${art(1)}" alt="">
 <div><span class="kicker">${icon('clock',15)} 3 DURAK · 5 DK</span><h2>Günün rotası</h2></div></div>
 <div class="ticketBody">
 <div class="between"><b>${done===3?'Rota tamamlandı':'Günlük ilerleme'}</b><span>${done} / 3</span></div>
 <div class="ticketMeter">${[0,1,2].map(i=>`<i class="${i<done?'full':''}"></i>`).join('')}</div>
 <div class="ticketSteps">${walkStops().map((n,i)=>{
  const over=w.done.includes(n);
  return `<button class="ticketRow ${over?'over':n===next?'up':''}" data-action="wvisit" data-key="${n}">
  <span>${over?icon('check',17):pad(i+1)}</span><b>${xEntries[n][2]}<small>${over?'Bugün tamamlandı':xModules[xEntries[n][1]][1]}</small></b>${icon(wBlocked(n)?'lock':'forward',17)}</button>`;
 }).join('')}</div>
 </div><div class="ticketFoot">${money('+10')} ${done===3?'Rota ödülünü aldın.':'Üç konuşmayı da tamamla.'}</div></section>`;
}
function worldPage(){
 if(!wPos||!wFree(wPos))wSelectStop(walkNext()??0);
 wPath=[];wKeys.clear();wFromMap=false;
 if(wSelected>=0)wPos=wSpots[wSelected].slice(0,2);
 const locked=s.stamps.length<2;
 setTimeout(wStart);
 return `${exploreHead(true)}<div class="atlasLayout">
 <div class="wLeft"><div class="wShell card"><div class="wFrame">
 <div id="wScroll" tabindex="0" role="region" aria-label="İstanbul haritası. Yön tuşlarıyla yürü, Enter ile durağı aç.">
 <div id="wMap" class="wMap" style="--zoom:${wZoom}">
 <img src="city/istanbul-map.webp" class="wArt" alt="Galata, Tarihî Yarımada ve Kadıköy’ü gösteren temsili İstanbul haritası" fetchpriority="high" draggable="false">
 <svg id="wTrail" viewBox="0 0 1536 1024" aria-hidden="true"><polyline id="wTrace" points=""/></svg>
 ${wSpots.map(wMarker).join('')}
 ${locked?`<button class="bridgeLock" data-action="bridge" style="left:58.5%;top:8.6%">${icon('lock',14)} ${s.stamps.length}/2</button>`:''}
 <span id="wYou" aria-hidden="true" style="left:${mapX(wPos[0])};top:${mapY(wPos[1])}"></span>
 </div></div>
 <div class="wTools"><span>${icon('move',16)} Kaydırarak gez</span><button aria-label="Haritayı yakınlaştır" data-action="wzoom" data-key="1">+</button><button aria-label="Haritayı uzaklaştır" data-action="wzoom" data-key="-1">−</button><button aria-label="Konumuma dön" data-action="wlocate">${icon('goal',19)}</button></div>
 </div><div id="wAct" aria-live="polite">${wRibbon(wSelected)}</div></div>
 <div class="wInstructions"><span>${icon(locked?'lock':'check',16)} ${locked?'Köprü için '+(2-s.stamps.length)+' damga daha topla.':'Boğaz köprüsü açık.'}</span><button data-action="bridge" class="link">${icon('map',16)} Nasıl gezilir?</button></div>
 </div>${wTicket()}</div>
 <details class="placeList"><summary>Duraklar ve karakterler</summary><div class="xTabs">${wSpots.map((p,n)=>`<button data-action="wvisit" data-key="${n}">${icon(wBlocked(n)?'lock':wIcon(n),16)} ${p[2]}</button>`).join('')}</div></details>`;
}
function wScrollToMe(){
 const box=$('wScroll'),m=$('wMap');if(!box||!m)return;
 box.scrollLeft=wPos[0]/1536*m.offsetWidth-box.clientWidth/2;
 box.scrollTop=wPos[1]/1024*m.offsetHeight-box.clientHeight/2;
}
function wFocus(n){
 if(wSelected===n)return;
 wSelected=n;
 $('wAct').innerHTML=wRibbon(n);
 document.querySelectorAll('.wPin').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.key)===n));
}
function wDraw(){
 const p=$('wYou');if(!p)return;
 p.style.left=mapX(wPos[0]);p.style.top=mapY(wPos[1]);
 p.classList.toggle('away',wSelected<0||wPath.length>0);
 $('wTrace').setAttribute('points',wPath.length?[wPos,...wPath].map(v=>v.join(',')).join(' '):'');
}
let wLast=0;
function wTick(t){
 wFrame=0;
 if(view!=='world'||!$('wMap')||$('modal').open)return;
 const dt=Math.min(.05,Math.max(.001,(t-wLast)/1000));wLast=t;
 const key=(a,b)=>Number(wKeys.has(a)||wKeys.has(b));
 const dx=key('ArrowRight','d')-key('ArrowLeft','a'),dy=key('ArrowDown','s')-key('ArrowUp','w');
 if(dx||dy){
  wPath=[];
  const speed=dt*400/Math.hypot(dx,dy);
  for(const [j,v] of [[0,dx],[1,dy]]){
   const p=wPos.slice();p[j]+=v*speed;
   if(wFree(p))wPos=p;
  }
  wFocus(wSpots.findIndex((p,i)=>!wBlocked(i)&&wDist(wPos,p)<56));
 }else if(wPath.length){
  const p=wPath[0],distance=wDist(wPos,p),step=dt*1650;
  if(distance<=step)wPos=wPath.shift();
  else wPos=wPos.map((a,i)=>a+(p[i]-a)*step/distance);
  if(!wPath.length)wFocus(wSpots.findIndex((p,i)=>!wBlocked(i)&&wDist(wPos,p)<56));
 }
 wDraw();wScrollToMe();
 if(wPath.length||wKeys.size)wFrame=requestAnimationFrame(wTick);
}
function wRun(){if(!wFrame){wLast=performance.now();wFrame=requestAnimationFrame(wTick)}}
function wWalk(p,n=-1){
 if(!wFree(p)){toast(s.stamps.length<2&&p[0]<900?'Karşıya geçmek için 2 damga topla.':'Kıyıda bir yer seç.');return}
 const path=wRoute(wPos,p);
 if(!path.length)return;
 wFocus(n);wPath=path;
 if(!s.motion||reduce.matches){wPath=[];wPos=p;wFocus(wSpots.findIndex((q,i)=>!wBlocked(i)&&wDist(q,p)<56));wDraw();wScrollToMe()}
 else wRun();
}
function wStart(){
 const m=$('wMap');if(!m||view!=='world')return;
 cancelAnimationFrame(wFrame);wFrame=0;wDraw();wScrollToMe();
 m.onclick=e=>{
  if(e.target.closest('button'))return;
  const b=m.getBoundingClientRect();
  wWalk([(e.clientX-b.left)*1536/b.width,(e.clientY-b.top)*1024/b.height]);
 };
}
function worldAction(a,k){
 const n=Number(k);
 if(a==='world'){xRound=null;jumpTo('world');return}
 if(a==='bridge'){
  openModal('İstanbul’da gezinti',`<p>Bir işarete dokun, ardından haritanın altındaki düğmeyle konuşmayı aç. Günün rotasındaki duraklara doğrudan gidebilirsin.</p><p>Haritada yürümek için karaya dokun veya yön tuşlarını kullan. Telefonda haritayı parmağınla kaydır. Turuncu halka konumunu gösterir.</p><p>İlk iki farklı damganla köprü açılır. Pasaporttan bütün konuşmalara istediğin sırayla ulaşabilirsin.</p><button class="primary wide" data-action="close">Anladım</button>`);return;
 }
 if(view!=='world')return;
 if(a==='wzoom'){
  const before=wZoom;
  wZoom=Math.min(2,Math.max(1,wZoom+n*.5));
  if(before===wZoom){toast(n>0?'En yakın görünüm.':'En geniş görünüm.');return}
  $('wMap').style.setProperty('--zoom',wZoom);wScrollToMe();return;
 }
 if(a==='wlocate'){wScrollToMe();return}
 const target=a==='wgo'?wSelected:n;
 if(!wSpots[target])return;
 if(wBlocked(target)){toast('Köprüyü açmak için '+(2-s.stamps.length)+' yeni damga daha topla.');return}
 if(a==='wplace'&&target!==wSelected){wWalk(wSpots[target].slice(0,2),target);return}
 wSelectStop(target);
 if(target<12)openStop(target,'world');
 else{wFromMap=true;startMeet(target-12)}
}
const wKey=e=>e.key.length>1?e.key:e.key.toLowerCase();
addEventListener('keydown',e=>{
 if(typeof view==='undefined'||view!=='world'||$('modal').open||e.ctrlKey||e.metaKey||e.altKey)return;
 const k=wKey(e);
 if(/^(Arrow(Up|Down|Left|Right)|[wasd])$/.test(k)){
  wKeys.add(k);e.preventDefault();wRun();
 }else if(k==='Enter'&&!e.target.closest('button,summary'))worldAction('wgo');
});
addEventListener('keyup',e=>wKeys.delete(wKey(e)));
addEventListener('blur',()=>wKeys.clear());
addEventListener('resize',()=>{if(typeof view!=='undefined'&&view==='world')wScrollToMe()});


function resetWalk(){
 xRound=null;xTab='all';wPos=null;wPath=[];wZoom=1;wFromMap=false;wKeys.clear();
}
