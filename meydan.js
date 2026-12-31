'use strict';
// v0.12 · Meydan: herkese açık kısa yazılar (Supabase REST).
(()=>{
const topics=['Genel','İstanbul','Yemek','Müzik','İngilizce'],store='lingoverse-meydan';
let filter='',ses=null;try{ses=JSON.parse(localStorage.getItem(store))}catch{}
const el=(tag,props={},...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n};
async function api(path,o={},token){
 const {url,key}=window.MEYDAN;
 const r=await fetch(url+path,{...o,headers:{apikey:key,'Content-Type':'application/json',...(token&&{Authorization:'Bearer '+token})}});
 const text=await r.text(),data=text?JSON.parse(text):null;
 if(!r.ok)throw Object.assign(Error(data?.message||data?.msg||'Bağlantı hatası'),{status:r.status});
 return data;
}
async function session(){
 if(ses&&ses.until>Date.now()+60000)return ses;
 let d;
 if(ses?.refresh)d=await api('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:ses.refresh})}).catch(e=>{if(e.status>=500)throw e});
 d||=await api('/auth/v1/signup',{method:'POST',body:'{}'});
 ses={token:d.access_token,refresh:d.refresh_token,until:Date.now()+d.expires_in*1000,uid:d.user.id};
 try{localStorage.setItem(store,JSON.stringify(ses))}catch{}
 return ses;
}
const dlg=el('dialog',{className:'mDlg'}),list=el('div',{className:'mList'}),note=el('p',{role:'status'});
dlg.setAttribute('aria-label','Meydan');
['keydown','keyup'].forEach(t=>dlg.addEventListener(t,e=>e.stopPropagation()));
const fail=e=>note.textContent=e.status===409?'Bunu zaten bildirdin.':e.message;
async function load(){
 try{
  const rows=await api('/rest/v1/posts?select=id,user_id,nick,topic,body,created_at&order=created_at.desc&limit=50'+(filter?'&topic=eq.'+encodeURIComponent(filter):''),{},ses&&ses.until>Date.now()?ses.token:null);
  list.replaceChildren(...rows.map(p=>{
   const mine=p.user_id===ses?.uid,b=el('button',{className:'mAct',textContent:mine?'Sil':'Bildir'});
   b.onclick=async()=>{try{const {token}=await session();
    if(mine)await api('/rest/v1/posts?id=eq.'+p.id,{method:'DELETE'},token);
    else await api('/rest/v1/reports',{method:'POST',body:JSON.stringify({post_id:p.id})},token);
    note.textContent=mine?'Yazın silindi.':'Bildirimin alındı.';load()}catch(e){fail(e)}};
   return el('article',{},el('b',{textContent:p.nick}),el('small',{textContent:' · '+p.topic+' · '+new Date(p.created_at).toLocaleString('tr-TR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}),el('p',{textContent:p.body}),b);
  }));
  if(!rows.length)list.textContent='Henüz yazı yok. İlk yazan sen ol.';
 }catch(e){fail(e)}
}
function open(){
 const close=el('button',{className:'mAct',textContent:'Kapat',onclick:()=>dlg.close()});
 dlg.replaceChildren(el('div',{className:'mHead'},el('h2',{textContent:'Meydan'}),close));
 if(!window.MEYDAN?.url||!window.MEYDAN?.key){dlg.append(el('p',{textContent:'Meydan yakında açılıyor. Burada yazı paylaşıp sohbet edebileceksin.'}));dlg.showModal();return}
 const nick=el('input',{placeholder:'Takma ad',maxLength:20,minLength:2,required:true});
 const topic=el('select',{},...topics.map(t=>el('option',{textContent:t})));
 const body=el('textarea',{placeholder:'Ne paylaşmak istersin?',maxLength:280,required:true,rows:3});
 const okay=el('input',{type:'checkbox',required:true});
 const send=el('button',{className:'mSend',textContent:'Paylaş'});
 const form=el('form',{},nick,topic,body,el('label',{},okay,' Yazım herkese açık. Telefon, adres, okul gibi bilgiler paylaşmayacağım ve saygılı olacağım.'),send);
 nick.setAttribute('aria-label','Takma ad');topic.setAttribute('aria-label','Konu');body.setAttribute('aria-label','Yazın');
 try{nick.value=localStorage.getItem(store+'-ad')||''}catch{}
 form.onsubmit=async e=>{e.preventDefault();send.disabled=true;note.textContent='';
  try{const {token}=await session();
   await api('/rest/v1/posts',{method:'POST',body:JSON.stringify({nick:nick.value.trim(),topic:topic.value,body:body.value.trim()})},token);
   try{localStorage.setItem(store+'-ad',nick.value.trim())}catch{}
   body.value='';note.textContent='Paylaşıldı.';load();
  }catch(e){fail(e)}send.disabled=false};
 const chips=el('div',{className:'mChips'},...['',...topics].map(t=>{const c=el('button',{textContent:t||'Hepsi',onclick:()=>{filter=t;[...chips.children].forEach(x=>x.ariaPressed=String(x===c));load()}});c.ariaPressed=String(filter===t);return c}));
 dlg.append(form,note,chips,list);dlg.showModal();load();
}
document.body.append(dlg);
const nav=$('nav'),tab=el('button',{type:'button',onclick:open});
tab.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 5h16v11H10l-5 4v-4H4z"/></svg><span>Meydan</span>';
const add=()=>{if(!tab.isConnected)nav.append(tab)};
new MutationObserver(add).observe(nav,{childList:true});add();
})();
