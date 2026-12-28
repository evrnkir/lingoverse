
'use strict';
const phrases={
 hello:['Hello!','Merhaba!'],hi:['Hi!','Selam!'],thanks:['Thank you!','Teşekkür ederim!'],welcome:["You're welcome!","Rica ederim!"],
 menu:["Tea or coffee?","Çay mı, kahve mi?"],tea:['Tea','Çay'],coffee:['Coffee','Kahve'],water:['Water','Su'],please:['Please','Lütfen'],here:['Here you go.','Buyur.'],
 teap:['Tea, please.','Çay, lütfen.'],coffeep:['Coffee, please.','Kahve, lütfen.'],waterp:['Water, please.','Su, lütfen.']
};
const drinks=['tea','coffee','water'];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const steps=[
 {name:'Selamlaşma',icon:'wave',speech:'hello',title:'Baristaya nasıl karşılık verirsin?',text:'Sen de onu İngilizce selamla.',options:['hi','thanks','coffeep'],answer:'hi',tip:'“Hello” ve “Hi” ile selam verebilirsin. “Hi” biraz daha samimi bir selamlaşma şekli.',good:'“Hi!” diyerek baristayı selamladın.',wrong:{thanks:'“Thank you” teşekkür etmek için kullanılır. Şimdilik sadece selam ver.',coffeep:'“Coffee, please” diyerek kahve istedin. Önce kısa bir selam verelim.'}},
 {name:'Sipariş ver',icon:'cup',speech:'menu',title:'Çay mı, kahve mi?',text:'Baristadan kibarca çay iste.',options:['coffeep','teap','waterp'],answer:'teap',tip:'“Tea” çay, “coffee” kahve, “water” ise su demek. İçeceğin adından sonra “please” ekleyerek kibarca sipariş verebilirsin.',good:'“Tea, please.” Çayını kibarca istedin.',wrong:{coffeep:'“Coffee” kahve demek. Çay için “tea” sözcüğünü kullan.',waterp:'“Water” su demek. Çay için “tea” sözcüğünü kullan.'}},
 {name:'Teşekkür et',icon:'heart',speech:'here',title:'Çayın hazır. Ne dersin?',text:'Barista çayını uzatıyor. Ona teşekkür et.',options:['welcome','hi','thanks'],answer:'thanks',tip:'“Here you go” bir şey uzatırken söylenen “Buyur” demek. “Thank you” ile teşekkür edebilir, sana teşekkür edildiğinde “You’re welcome” diyebilirsin.',good:'“Thank you!” dediğinde “You’re welcome!” yanıtını duyabilirsin.',wrong:{welcome:'“You’re welcome” rica ederim demek. Bu kez teşekkür eden kişi sensin.',hi:'“Hi” bir selamlaşma ifadesi. Çayını alırken teşekkür etmeyi dene.'}},
 {name:'Rolleri değiştir',icon:'listen',title:'Şimdi barista sensin!',text:'Müşteriyi dinle ve istediği içeceği seç.',options:drinks,tip:'Siparişte “please” kelimesinden önce hangi içeceği duydun? Ses düğmesiyle tekrar dinleyebilir veya kaydı yavaşlatabilirsin.'},
 {name:'Cümle kur',icon:'edit',speech:'menu',title:'Bu kez kahve siparişi ver.',text:'“Kahve, lütfen.” demek için sözcüklere sırayla dokun.',options:['please','tea','coffee','water'],tip:'İlk kelime içeceğin adı. İkinci kelime ise isteğini kibar yapan ifade. İstersen cevabı klavyeyle de yazabilirsin.',good:'“Coffee, please.” Artık aynı kalıbı farklı içeceklerle kullanabiliyorsun.'}
];
function evaluateOrder(raw){
 const a=raw.toLowerCase().replace(/[.,!?'’‘"“”]/g,' ').trim().replace(/\s+/g,' ');
 if(/^(?:hi |hello )?(?:(?:may|can|could) i (?:please )?(?:have|get) |i (?:would like|d like|want) |i ll (?:take|have) )?(?:a |one |some |a cup of )?coffee please$/.test(a)||/^(?:please )?(may|can|could) i (?:please )?(have|get) (a |some |a cup of )?coffee$/.test(a)||/^(i d like|i would like) (a |some |a cup of )?coffee$/.test(a))return true;
 if(/\btea\b/.test(a))return '“Tea” çay demek. Kahve için “coffee” sözcüğünü kullan.';
 if(/\bwater\b/.test(a))return '“Water” su demek. Bu siparişte kahve istiyoruz.';
 if(!a.includes('coffee'))return 'Kahve sözcüğünün yazılışını kontrol et. “Coffee” iki f ve iki e ile yazılır.';
 if(!a.includes('please'))return 'İçeceği doğru yazdın. Kısa sipariş kalıbının sonuna “please” ekle.';
 return 'Bu alıştırmada iki kelimelik kalıbı deneyelim. Önce içeceği, ardından “please” sözcüğünü yaz.';
}

