
'use strict';
const recordings=new Set(Object.keys(waveData));
Object.assign(phrases,{
 thirsty:['What would you like?','Ne istersin?'],still:['Still water, please.','Gazsız su, lütfen.'],fizz:['Sparkling water, please.','Gazlı su, lütfen.'],
 which:['Still or sparkling?','Gazsız mı, gazlı mı?'],other:['Anything else?','Başka bir şey ister misin?'],no:['No, thank you.','Hayır, teşekkür ederim.'],yes:['Yes, please.','Evet, lütfen.'],
 bottle:['A bottle of water, please.','Bir şişe su, lütfen.'],glass:['A glass of water, please.','Bir bardak su, lütfen.'],small:['Small, please.','Küçük boy, lütfen.'],large:['Large, please.','Büyük boy, lütfen.'],size:['Small or large?','Küçük mü, büyük mü?'],
 single:['One ticket, please.','Bir bilet, lütfen.'],pair:['Two tickets, please.','İki bilet, lütfen.'],count:['How many tickets?','Kaç bilet?'],whereTo:['Where to?','Nereye?'],ferry:['To the ferry, please.','Vapura, lütfen.'],city:['To the city centre, please.','Şehir merkezine, lütfen.'],station:['To the station, please.','İstasyona, lütfen.'],
 trip:['One way or return?','Tek yön mü, gidiş dönüş mü?'],oneway:['One way, please.','Tek yön, lütfen.'],return:['A return ticket, please.','Bir gidiş dönüş bileti, lütfen.'],pay:['Cash or card?','Nakit mi, kart mı?'],card:['By card, please.','Kartla, lütfen.'],cash:['Cash, please.','Nakit, lütfen.'],
 one:['One, please.','Bir tane, lütfen.'],two:['Two, please.','İki tane, lütfen.'],three:['Three, please.','Üç tane, lütfen.'],howmany:['How many?','Kaç tane?'],oneortwo:['One or two?','Bir mi, iki mi?'],bag:['Would you like a bag?','Poşet ister misin?'],twobag:['Two bags, please.','İki poşet, lütfen.'],more:['One more, please.','Bir tane daha, lütfen.'],
 price:['How much is it?','Bu ne kadar?'],prices:['How much are they?','Bunlar ne kadar?'],orange:['An orange, please.','Bir portakal, lütfen.'],apples:['Two apples, please.','İki elma, lütfen.'],pears:['Three pears, please.','Üç armut, lütfen.'],twenty:['Twenty lira.','Yirmi lira.'],thirty:['Thirty lira.','Otuz lira.'],forty:['Forty lira.','Kırk lira.'],
 help:['Can I help you?','Yardım edebilir miyim?'],excuse:['Excuse me.','Affedersiniz.'],find:['Where is the ferry?','Vapur nerede?'],stop:['Where is the tram stop?','Tramvay durağı nerede?'],market:['Where is the market?','Pazar nerede?'],left:['Turn left.','Sola dön.'],right:['Turn right.','Sağa dön.'],straight:['Go straight.','Düz git.'],repeat:['Can you say that again?','Tekrar söyler misin?'],
 evening:['Good evening!','İyi akşamlar!'],morning:['Good morning!','Günaydın!'],night:['Good night!','İyi geceler!'],order:['Are you ready to order?','Sipariş vermeye hazır mısınız?'],canTea:['Can I have a tea, please?','Bir çay alabilir miyim, lütfen?'],canCoffee:['Can I have a coffee, please?','Bir kahve alabilir miyim, lütfen?'],bill:['Can I have the bill, please?','Hesabı alabilir miyim, lütfen?'],sugar:['Would you like some sugar?','Biraz şeker ister misin?'],nosugar:['No sugar, please.','Şekersiz olsun, lütfen.'],milk:['Milk, please.','Süt, lütfen.'],enjoy:['Enjoy your tea!','Çayınızın tadını çıkarın!']
});
function pick(name,speech,title,options,answer,tip){
 return {name,speech,title,text:'Uygun İngilizce karşılığı seç.',icon:'book',options:options.split(' '),answer,tip,good:`${phrases[answer][0]} · ${phrases[answer][1]}`};
}
function listen(name,keys,tip){
 return {name,icon:'listen',listening:true,title:'Ne duyduğunu bul.',text:'Kaydı dinle ve duyduğun ifadenin Türkçesini seç.',options:keys.split(' '),tip};
}
function orderWords(speech,key,extra,tip,accept=[]){
 return {name:'Cümle kur',speech,title:`“${phrases[key][1]}”`,answer:key,extra,accept,icon:'edit',tip,good:phrases[key][0],text:'İngilizce cümleyi kurmak için sözcükleri sırayla seç.'};
}
const routes=[
 {name:'İskele Kafesi',place:'İskele',desc:'Baristayla selamlaş, içeceğini sipariş et ve sonra tezgâhın arkasına geç.',img:'kafe',x:15,y:72,steps},
 {name:'Vapur Büfesi',place:'Vapur',desc:'Su sipariş et, boyunu seç ve bir teklifi nazikçe geri çevir.',img:'story2',x:48,y:61,steps:[
  pick('Su iste','thirsty','Büfeden su iste.','coffeep waterp teap','waterp','Su için “water” sözcüğünü kullan. Siparişin sonuna “please” ekle.'),
  pick('Türünü seç','which','Gazsız su istediğini söyle.','still fizz no','still','“Still” gazsız, “sparkling” gazlı anlamına gelir.'),
  pick('Boyunu seç','size','Küçük boy istediğini söyle.','large yes small','small','“Small” küçük, “large” büyük demek.'),
  listen('Soruyu dinle','which size thirsty','“Still” suyun türü, “small” boyutu ile ilgilidir. “What would you like?” ise ne istediğini sorar.'),
  orderWords('other','no','Yes','“No” ile reddet, ardından “thank you” diyerek teşekkür et.',['no thanks'])]},
 {name:'Bilet Gişesi',place:'Gişe',desc:'Kaç bilet istediğini söyle, yolculuk türünü ve ödeme yöntemini seç.',img:'story3',x:85,y:70,steps:[
  pick('Bilet al','count','Kendine bir bilet al.','pair three single','single','Tek bilet için “one ticket”, iki bilet için “two tickets” dersin.'),
  pick('Yönü seç','trip','Sadece gidiş bileti al.','return oneway yes','oneway','“One way” tek yön, “return” gidiş dönüş anlamına gelir.'),
  pick('Ödeme yap','pay','Kartla ödemek istediğini söyle.','card cash one','card','“By card” kartla, “cash” nakit demek.'),
  listen('Gişeyi dinle','pay trip count','“How many” ile sayı, “cash or card” ile ödeme şekli sorulur.'),
  orderWords('count','pair','One','İki bilet için “ticket” kelimesinin sonuna çoğul eki olan “s” gelir.',['two tickets','2 tickets please'])]},
 {name:'Simit Tezgâhı',place:'Meydan',desc:'Adet belirt, poşet iste ve bir tane daha sipariş et.',img:'story4',x:82,y:32,steps:[
  pick('Sayıları seç','oneortwo','İki tane istediğini söyle.','one two three','two','“One” bir, “two” iki, “three” üç demek.'),
  pick('Poşet iste','bag','Poşet teklifini kibarca kabul et.','yes no thanks','yes','“Yes, please” bir teklifi kibarca kabul etmene yardımcı olur.'),
  pick('Adet belirt','howmany','İki poşet iste.','pair one twobag','twobag','“Bag” poşet anlamına gelir. İki poşet için “two bags” kullan.'),
  listen('Satıcıyı dinle','howmany oneortwo bag','“Bag” poşet, “how many” kaç tane, “one or two” bir mi iki mi demek.'),
  orderWords('other','more','Three','Bir tane daha istemek için “one more” kalıbını kullan.')]},
 {name:'Çarşı',place:'Pazar yeri',desc:'Meyve satın al, fiyat sor ve duyduğun tutarı anla.',img:'story5',x:56,y:18,steps:[
  pick('Meyve seç','thirsty','Bir portakal iste.','pears apples orange','orange','“Orange” portakal anlamına gelir. Sesli harfle başladığı için “an orange” deriz.'),
  pick('Fiyat sor','here','Bir portakalın fiyatını sor.','price howmany prices','price','Tek bir ürünün fiyatını sorarken “How much is it?” kalıbını kullan.'),
  pick('Elma al','other','İki elma daha iste.','orange apples pears','apples','“Apple” elma demek. İki elma “two apples” olur.'),
  listen('Fiyatı anla','twenty thirty forty','“Twenty” yirmi, “thirty” otuz, “forty” kırk demek.'),
  orderWords('here','prices','it','Birden fazla ürün için “it” yerine “they”, “is” yerine “are” kullan.')]},
 {name:'Yol Tarifi',place:'Tramvay',desc:'Birine seslen, vapurun yerini sor ve duyduğun yönü bul.',img:'story6',x:37,y:39,steps:[
  pick('Söze başla','hello','Bir yabancının dikkatini “Affedersiniz” diyerek çek.','thanks excuse welcome','excuse','Tanımadığın birine soru sorarken “Excuse me” ile başlayabilirsin.'),
  pick('Vapuru bul','help','Vapurun nerede olduğunu sor.','find market stop','find','“Where is” bir yerin konumunu sorar. “Ferry” vapur demek.'),
  pick('Tekrar iste','left','Anlamadın. Yönü tekrar söylemesini rica et.','right straight repeat','repeat','“Again” tekrar demek. “Can you say that again?” diyerek yardım isteyebilirsin.'),
  listen('Yönü bul','left right straight','“Left” sol, “right” sağ, “straight” düz anlamına gelir.'),
  orderWords('help','stop','ferry','Önce “Where is” ile başla. Tramvay durağı “the tram stop” demek.',["where's the tram stop"])]},
 {name:'Galata’da Akşam',place:'Galata',desc:'Günün sonunda bir kafeye uğra, uzun bir istek cümlesi kur ve hesabı iste.',img:'story7',x:14,y:23,steps:[
  pick('İyi akşamlar','evening','Akşam garsonu aynı şekilde selamla.','night morning evening','evening','“Good evening” akşam karşılaşırken, “Good night” ise ayrılırken kullanılır.'),
  pick('Çay siparişi','order','Bir çay rica et.','canTea canCoffee bill','canTea','“Can I have…” bir isteği kibarca dile getirir.'),
  pick('Şekersiz olsun','sugar','Şekersiz istediğini belirt.','milk nosugar yes','nosugar','“Sugar” şeker, “no sugar” şekersiz demektir.'),
  listen('Garsonu dinle','enjoy sugar pay','İçecek, şeker veya ödeme ile ilgili hangi ifadeyi duydun?'),
  orderWords('other','bill','coffee','“Can I have” ile başla, “the bill” ile hesabı belirt ve “please” ile bitir.',['the bill please','could i have the bill please','can i get the bill please'])]}
];
steps[3].listening=true;
steps[4].answer='coffeep';
steps[4].extra='Tea water';
const clean=t=>t.toLowerCase().replace(/[‘’]/g,"'").replace(/[.!?,]/g,' ').replace(/\s+/g,' ').trim();
function checkSentence(a,raw,index){
 if(index===0)return evaluateOrder(raw);
 const actual=clean(raw), expected=clean(phrases[a.answer][0]);
 if(expected===actual||a.accept.some(t=>clean(t)===actual))return true;
 const mismatch=expected.split(' ').findIndex((t,i)=>actual.split(' ')[i]!==t);
 if(mismatch<0)return 'Cümlen doğru başlıyor. Sondaki fazla kelimeyi çıkar.';
 if(mismatch>0)return `İlk ${mismatch===1?'kelime':mismatch+' kelime'} doğru. Sırada “${expected.split(' ')[mismatch]}” var.`;
 return a.tip;
}

