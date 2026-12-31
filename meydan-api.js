'use strict';
// Okumak için hesap açma. İlk yazı, beğeni veya bildirimde anonim bir oturum başlat.
const MeydanAPI=(()=>{
 const {url='',key=''}=window.MEYDAN||{};
 const host=url.trim().replace(/\/+$/,'');
 const enabled=/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(host)&&key.startsWith('sb_publishable_');
 const cacheKey='lingoverse-meydan:'+host;
 let current,login;
 function read(){
  try{return JSON.parse(localStorage.getItem(cacheKey))||current}catch{return current}
 }
 function remember(value){
  current=value;
  try{if(value)localStorage.setItem(cacheKey,JSON.stringify(value));else localStorage.removeItem(cacheKey)}catch{}
 }
 async function request(path,data,token){
  if(!enabled)throw new Error('offline');
  const timeout=new AbortController(),timer=setTimeout(()=>timeout.abort(),14000);
  try{
   const headers={apikey:key,'Content-Type':'application/json'};
   if(token)headers.Authorization='Bearer '+token;
   const r=await fetch(host+path,{method:'POST',headers,body:JSON.stringify(data),signal:timeout.signal,credentials:'omit',referrerPolicy:'no-referrer'});
   const payload=await r.json().catch(()=>null);
   if(!r.ok)throw Object.assign(new Error(payload?.message||payload?.msg||'request'),{status:r.status,code:payload?.error_code||payload?.code});
   return payload;
  }finally{clearTimeout(timer)}
 }
 async function getToken(write,expired){
  const previous=read();
  if(previous?.token&&previous.until>Date.now()+60000&&previous.token!==expired)return previous.token;
  let session;
  if(previous?.refresh){
   try{session=await request('/auth/v1/token?grant_type=refresh_token',{refresh_token:previous.refresh})}
   catch(e){
    if(![400,401,403].includes(e.status))throw e;
    remember(null);
   }
  }
  if(!session&&!write)return null;
  if(!session)session=await request('/auth/v1/signup',{});
  if(!session?.access_token||!session?.refresh_token)throw new Error('session');
  remember({token:session.access_token,refresh:session.refresh_token,until:Date.now()+session.expires_in*1000});
  return session.access_token;
 }
 async function token(write,expired){
  if(!write&&!read())return null;
  if(login)await login;
  const renew=()=>getToken(write,expired);
  login=navigator.locks?.request?navigator.locks.request(cacheKey,renew):renew();
  try{return await login}finally{login=null}
 }
 async function rpc(name,data,write){
  const path='/rest/v1/rpc/meydan_'+name;
  const jwt=await token(write);
  try{return await request(path,data,jwt)}
  catch(e){
   if(e.status!==401||!jwt)throw e;
   return request(path,data,await token(write,jwt));
  }
 }
 function message(e){
  if(e.status===429||e.message==='meydan_hiz')return 'Biraz hızlı oldu. Bir sonraki yazı için 30 saniye bekle.';
  if(e.message==='meydan_yok')return 'Bu yazı artık görünmüyor. Akışı yenileyebilirsin.';
  if(e.message==='meydan_metin')return 'Takma adını ve yazını kontrol et. Bağlantı veya iletişim bilgisi ekleme.';
  if(e.message==='meydan_yetki')return 'Bu işlem için yazıyı gönderdiğin tarayıcıyı kullan.';
  if(e.code==='anonymous_provider_disabled')return 'Takma adla yazma henüz açılmadı. Taslağını saklayabilirsin.';
  return 'Şu anda Meydan’a bağlanamadık. Biraz sonra tekrar dene.';
 }
 return Object.freeze({
  enabled,message,
  list:(thread=0,topic='',before=null)=>rpc('liste',{p_thread:thread,p_topic:topic,p_before:before},false),
  post:({thread,nick,topic,body})=>rpc('yaz',{p_thread:thread,p_nick:nick,p_topic:topic,p_body:body},true),
  action:(id,action)=>rpc('islem',{p_id:id,p_action:action},true)
 });
})();
