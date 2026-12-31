'use strict';
// Import only explicit data fields. Never accept markup, URLs or computed balances.
let importCandidate=null;
function backupState(data){
 const bad=()=>{throw new Error('invalid data')};
 const int=(n,limit=1e7,min=0)=>Number.isInteger(n)&&n>=min&&n<=limit?n:bad();
 const bool=b=>typeof b==='boolean'?b:bad();
 const list=(a,size,fn)=>Array.isArray(a)&&a.length<=size?a.map(fn):bad();
 const unique=a=>new Set(a).size===a.length?a:bad();
 const word=k=>typeof k==='string'&&Object.hasOwn(phrases,k)?k:bad();
 const flag=(v,set)=>set.includes(v)?v:bad();
 const dst=initial();
 dst.active=int(data.active,6);
 dst.goal=flag(data.goal,[3,5,10,15]);dst.speed=flag(data.speed,[1,.75]);
 for(const k of ['effects','motion','auto','onAir'])dst[k]=bool(data[k]);
 dst.autoChosen=data.autoChosen===true;
 if(manualByDefault&&!dst.autoChosen)dst.auto=false;
 if(typeof data.nick!=='string'||data.nick.length>24)bad();
 dst.nick=data.nick;
 dst.units=list(data.units,7,(v,j)=>{
  const unit={};
  for(const k of ['pos','max','lastScore','firstTry'])unit[k]=int(v[k],5);
  for(const k of ['errors','completions'])unit[k]=int(v[k]);
  for(const k of ['usedText','lastUsedText','solved'])unit[k]=bool(v[k]);
  unit.order=flag(v.order,routes[j].steps[3].options);
  if(unit.pos+Number(unit.solved)>unit.max||Boolean(unit.completions)!==(unit.max===5))bad();
  return unit;
 });
 if(dst.units.length!==7)bad();
 dst.found=unique(list(data.found,7,n=>int(n,6)));
 if(dst.found.some(j=>!dst.units[j].completions)||(dst.onAir&&dst.found.length<7))bad();
 dst.words=unique(list(data.words,200,word));
 dst.difficult=unique(list(data.difficult,200,word));
 dst.days=unique(list(data.days,50000,n=>int(n,100000)));
 dst.planDays=unique(list(data.planDays??[],4000,n=>int(n,100000)));
 dst.stamps=unique(list(data.stamps??[],xIds.length,v=>flag(v,xIds)));
 if(data.street!==undefined){
  const t=data.street,z=dst.street;
  z.area=int(t.area,districts.length-1);
  z.x=int(t.x,962,38);z.y=int(t.y,960,800);
  z.weather=int(t.weather,3);
  z.look=list(t.look,5,(v,i)=>int(v,lookNames9[i].length-1));
  z.done=unique(list(t.done,streetJobs.length,n=>int(n,streetJobs.length-1)));
  if(z.look.length!==5||(z.look[4]===3&&!z.done.includes(3)))bad();
  const progress=freshStreet();
  for(const id of z.done){
   if(id<15&&!unlocked9(jobArea(id),progress))bad();
   if(id>12&&id<15&&!progress.done.includes(id-1))bad();
   progress.done.push(id);
  }
  if(!unlocked9(z.area,z))bad();
  z.pending=list(t.pending??[],12,entry=>{
   const n=int(entry.n,11);
   if(z.done.includes(n)||!unlocked9(jobArea(n),z))bad();
   return {n,step:int(entry.step,streetJobs[n].steps.length-1)};
  });
  unique(z.pending.map(entry=>entry.n));
 }
 dst.introSeen=bool(data.introSeen??false);
 if(data.plan){
  const p=data.plan;
  dst.plan={d:int(p.d,100000),task:bool(p.task),story:bool(p.story),lesson:bool(p.lesson)};
 }
 dst.walkDays=unique(list(data.walkDays??[],50000,n=>int(n,100000)));
dst.rewards=unique(list(data.rewards??[],3,v=>flag(v,['mektup','hediye','hikaye'])));
dst.wardrobe=unique(list(data.wardrobe??[],5,v=>flag(v,Object.keys(shopPrices))));
 if(data.walk){
  const w=data.walk,r=int(w.r,walkRoutes.length-1);
  const done=unique(list(w.done,3,n=>flag(n,walkRoutes[r])));
  if(done.some(n=>!dst.stamps.includes(xIds[n])))bad();
  dst.walk={d:int(w.d,100000),r,done};
  if(dst.walkDays.includes(w.d)!==(done.length===3))bad();
 }
 for(const [d,n] of Object.entries(data.daily)){
  if(!/^\d{1,6}$/.test(d))bad();
  dst.daily[d]=int(n);
 }
 for(const [k,r] of Object.entries(data.review))dst.review[word(k)]={level:int(r.level,3),due:int(r.due,100010)};
 if(data.mix){
  dst.mix=list(data.mix,5,(k,i)=>flag(k,mixPool[i]));
  if(dst.mix.length!==5)bad();
 }
 const u=data.city,a=dst.city;
 a.owned=unique(list(u.owned,6,v=>int(v,5)));
 if(!a.owned.includes(0))bad();
 a.slots=list(u.slots,6,id=>id===null?null:flag(id,a.owned));
 unique(a.slots.filter(v=>v!==null));
 a.tasks=unique(list(u.tasks,250000,n=>int(n,500004)));
 a.ends=list(u.ends,3,row=>unique(list(row,6,v=>int(v,5))));
 a.rain=bool(u.rain);a.read=int(u.read,2);a.photo=int(u.photo,2);
 a.scenes=list(u.scenes,3,(v,i)=>{
  if(v===null)return null;
  const x={path:int(v.path,2,-1),end:int(v.end,5,-1),checked:bool(v.checked),miss:bool(v.miss)};
  if((x.checked&&x.path<0)||(x.end!==-1&&(!x.checked||!a.ends[i].includes(x.end)||Math.floor(x.end/2)!==x.path)))bad();
  return x;
 });
 if(a.slots.length!==6||a.ends.length!==3||a.scenes.length!==3)bad();
 if(ledgerFor(dst).reduce((sum,n)=>sum+n,0)<0)bad();
 return dst;
}
function downloadBackup(){
 const pack={app:'Lingoverse',version:6,state:s};
 const url=URL.createObjectURL(new Blob([JSON.stringify(pack)],{type:'application/json'}));
 const link=document.createElement('a');
 link.href=url;link.download='Lingoverse-ilerlemem.json';document.body.append(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),4000);
}
document.addEventListener('change',async e=>{
 if(e.target.id!=='loadProgress'||!e.target.files?.length)return;
 const field=e.target,file=field.files[0];importCandidate=null;
 try{
  if(file.size>2000000)throw Error();
  const data=JSON.parse(await file.text());
  if(!$('modal').open||$('loadProgress')!==field)return;
  if(data.app!=='Lingoverse'||![4,5,6].includes(data.version))throw Error();
  importCandidate=backupState(data.state);
  const n=importCandidate;
  openModal('İlerleme yüklensin mi?',`<p>${escapeHtml(n.nick||'Gezgin')} · ${n.units.reduce((t,v)=>t+v.max*10,0)} XP · ${n.city.ends.flat().length} anı</p><p>Bu tarayıcıdaki mevcut ilerlemenin ve oda düzeninin yerini dosyadaki kayıt alacak.</p><button class="primary wide" data-action="importNow">Yedeği kullan</button><button class="secondary wide" data-action="close">Vazgeç</button>`);
 }catch{
  field.value='';
  if($('importError'))$('importError').textContent='Bu dosya okunamadı. Ayarlardan indirdiğin Lingoverse ilerleme dosyasını seç.';
 }
});
function finishBackup(){
 if(!importCandidate)return;
 s=importCandidate;importCandidate=null;streetLight=-1;resetWalk();
 pinned=s.active;freq=883;previewTime=-1;wordSearch='';filter='all';favOnly=false;expanded=false;moving=null;roomTab='owned';
 setStep();jumpTo('city');toast('İlerlemen yüklendi.');
}
