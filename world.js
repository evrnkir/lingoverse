'use strict';
// v0.7 · Açık dünya: yürü, insanlarla konuş, yerleri keşfet.
const wLand=[[40,40,500,350],[40,430,500,330],[720,40,440,720]];
const wBridges=[[300,380,56,60,0],[530,300,200,56,2]]; // x, y, en, boy, gereken damga
const wSpots=[ // x, y, ad, tür, anahtar
 [890,540,'Kadıköy','card','kadikoy'],[1060,640,'Çarşı','card','menemen'],[810,690,'Moda','card','darbuka'],[900,420,'Emma','meet',0],
 [430,290,'Galata','card','galata'],[290,230,'Jack','meet',1],[140,130,'Arthur','meet',2],[200,560,'Sultanahmet','card','sultanahmet'],[400,650,'Ayasofya','card','ayasofya']];
const wFaces=[0,1,2].map(i=>{const m=new Image();m.src='city/friend'+i+'.webp';return m});
let wPos={x:900,y:600},wGoal=null,wFrame=0,wNear=-1,wBack=false;
const wKeys=new Set(),wKey=e=>e.key.length>1?e.key:e.key.toLowerCase();
const wIn=(x,y,[a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h;
const wFree=(x,y)=>wLand.some(r=>wIn(x,y,r))||wBridges.some(r=>s.stamps.length>=r[4]&&wIn(x,y,r));

function worldPage(){
 setTimeout(wStart);
 return `<div class="heading between"><h1>Açık dünya</h1><button class="circle" data-action="explore" aria-label="Keşfet’e dön">${icon('x',23)}</button></div>
 <p>Gitmek istediğin yere dokun veya yön tuşlarını kullan. ${s.stamps.length<2?'Boğaz’daki köprü 2 damgayla açılır.':'Boğaz köprüsü açık.'}</p>
 <canvas id="wMap" aria-label="Yürünebilir İstanbul haritası"></canvas>
 <button class="primary wide" id="wAct" data-action="wgo" hidden></button>
 <details><summary>Yerler listesi</summary><div class="xTabs">${wSpots.map((p,i)=>`<button data-action="wjump" data-key="${i}">${p[2]}</button>`).join('')}</div></details>`;
}

function wStart(){
 const c=$('wMap');if(!c)return;
 cancelAnimationFrame(wFrame);wNear=-1;
 const W=c.clientWidth,H=Math.max(260,Math.min(460,Math.round(innerHeight*.52))),r=devicePixelRatio||1,g=c.getContext('2d'),cam={x:0,y:0};
 c.style.height=H+'px';c.width=W*r;c.height=H*r;g.scale(r,r);
 const aim=e=>{const b=c.getBoundingClientRect();wGoal={x:e.clientX-b.left+cam.x,y:e.clientY-b.top+cam.y}};
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);aim(e)};
 c.onpointermove=e=>{if(e.buttons)aim(e)};
 let last=performance.now();
 const tick=t=>{
  if(!c.isConnected)return;
  const dt=Math.max(0,Math.min(.05,(t-last)/1000)),down=(a,b)=>Number(wKeys.has(a)||wKeys.has(b));last=t;
  let dx=down('ArrowRight','d')-down('ArrowLeft','a'),dy=down('ArrowDown','s')-down('ArrowUp','w');
  if(dx||dy)wGoal=null;
  else if(wGoal){dx=wGoal.x-wPos.x;dy=wGoal.y-wPos.y;if(Math.hypot(dx,dy)<6){wGoal=null;dx=dy=0}}
  const len=Math.hypot(dx,dy);
  if(len){
   const step=220*dt/len;
   if(wFree(wPos.x+dx*step,wPos.y))wPos.x+=dx*step;
   if(wFree(wPos.x,wPos.y+dy*step))wPos.y+=dy*step;
  }
  cam.x=Math.max(0,Math.min(1200-W,wPos.x-W/2));cam.y=Math.max(0,Math.min(800-H,wPos.y-H/2));
  wDraw(g,cam,W,H);
  const n=wSpots.findIndex(p=>Math.hypot(p[0]-wPos.x,p[1]-wPos.y)<48);
  if(n!==wNear){
   wNear=n;const b=$('wAct');b.hidden=n<0;
   if(n>=0)b.textContent=wSpots[n][2]+(wSpots[n][3]==='meet'?' ile konuş':': kartı aç');
  }
  wFrame=requestAnimationFrame(tick);
 };
 wFrame=requestAnimationFrame(tick);
}

function wDraw(g,cam,W,H){
 g.fillStyle='#12455c';g.fillRect(0,0,W,H);
 g.save();g.translate(-cam.x,-cam.y);
 wLand.forEach(([x,y,w,h])=>{
  g.fillStyle='#3d5a45';g.fillRect(x,y,w,h);
  for(let i=x+30;i<x+w-30;i+=85)for(let j=y+30;j<y+h-30;j+=90){g.fillStyle=(i+j)%2?'#b9603f':'#a98b62';g.fillRect(i,j,24,17)}
 });
 wBridges.forEach(([x,y,w,h,n])=>{g.fillStyle=s.stamps.length>=n?'#d8c9a8':'#6b6b6b';g.fillRect(x,y,w,h)});
 g.fillStyle='#cdb892';g.fillRect(470,220,26,58);
 g.beginPath();g.moveTo(465,220);g.lineTo(483,190);g.lineTo(501,220);g.fillStyle='#566b7d';g.fill();
 g.font='700 14px DM,Arial,sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#fffaf1';
 wSpots.forEach(([x,y,name,type,key])=>{
  const face=type==='meet'&&wFaces[key];
  g.beginPath();g.arc(x,y,22,0,7);
  if(face&&face.naturalWidth){
   const m=Math.min(face.naturalWidth,face.naturalHeight);
   g.save();g.clip();g.drawImage(face,face.naturalWidth-m,0,m,m,x-22,y-22,44,44);g.restore();
  }else{g.fillStyle=s.stamps.includes(key)?'#71d9bb':'#ffd376';g.fill()}
  g.stroke();g.fillStyle='#fffaf1';g.fillText(name,x,y+40);
 });
 g.beginPath();g.arc(wPos.x,wPos.y,13,0,7);g.fillStyle='#ff8756';g.fill();g.stroke();
 g.restore();
}

function worldAction(a,k){
 if(a==='world'){wBack=false;wGoal=null;wKeys.clear();jumpTo('world')}
 else if(a==='wjump'){
  const [x,y]=wSpots[k];
  if(x<600&&s.stamps.length<2){toast('Karşıya geçmek için 2 damga topla.');return}
  wPos={x,y};wGoal=null;$('wMap').scrollIntoView({block:'center'});
 }else if(a==='wgo'&&wNear>=0){
  const [,,,type,key]=wSpots[wNear];wGoal=null;wKeys.clear();
  if(type==='meet')startMeet(key);
  else{wBack=true;view='explore';exploreAction('xopen',key)}
 }
}

addEventListener('keydown',e=>{
 if(view!=='world'||$('modal').open||e.ctrlKey||e.metaKey||e.altKey)return;
 const k=wKey(e);
 if(/^(Arrow(Up|Down|Left|Right)|[wasd])$/.test(k)){wKeys.add(k);e.preventDefault()}
 else if(k==='Enter'&&!e.target.closest('button,summary'))worldAction('wgo');
});
addEventListener('keyup',e=>wKeys.delete(wKey(e)));
addEventListener('blur',()=>wKeys.clear());
