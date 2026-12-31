'use strict';
// Mekânlar, karşılaşmalar ve eşya kimlikleri yedeklerde de aynı kalır.
const districts=[
 {name:'Kadıköy',street:'Rıhtım',file:'rihtim',need:0,doors:[25.1,86.8],cat:[8.2,82],lights:[[15,57],[28,58],[97.4,38],[24,22]]},
 {name:'Çarşı',street:'Bakırcılar',file:'carsi',need:2,doors:[20.6,82.5],cat:[70,79],lights:[[44,49],[56,49],[90,59],[15,61]]},
 {name:'Galata',street:'Kule Meydanı',file:'galata',need:5,doors:[17.9,84.5],cat:[29.5,80],lights:[[18,54],[85,54],[37,57],[64,56]]}
];
// Soru ve cevap anahtarları Defterim ile aynı. İlk seçenek doğru, sunulurken karıştırılır.
Object.assign(phrases,{
 stHome:['Welcome to my home!','Evime hoş geldin!'],
 stGlass:['A glass of tea, please.','Bir bardak çay, lütfen.'],stSit:['Have a seat.','Buyur, otur.'],
 stStreet:['The café is on the left.','Kafe solda.'],stBlue:['The blue scarf, please.','Mavi atkı, lütfen.'],
 stRed:['The red scarf, please.','Kırmızı atkı, lütfen.'],stBag:['The blue bag, please.','Mavi çanta, lütfen.'],
 stColour:['Which one would you like?','Hangisini istersin?'],stRead:['I’m looking for a book.','Bir kitap arıyorum.'],
 stMap:['I’m looking for a map.','Bir harita arıyorum.'],stStory:['A short story, please.','Kısa bir hikâye, lütfen.'],
 stSort:['What kind of book?','Ne tür bir kitap?'],stNew:['A new dictionary, please.','Yeni bir sözlük, lütfen.'],
 stPlay:['I play the guitar.','Gitar çalıyorum.'],
 stWhat:['What do you play?','Ne çalıyorsun?'],stTime:['What time is it?','Saat kaç?'],
 stEight:['It’s eight o’clock.','Saat sekiz.'],stNine:['It’s nine o’clock.','Saat dokuz.'],
 stLost:['Is this your key?','Bu senin anahtarın mı?'],stKey:['Yes, it’s mine!','Evet, benim!'],
 stWindow:['By the window.','Pencerenin yanında.'],
 stDoor:['By the door.','Kapının yanında.'],stUnder:['Under the table.','Masanın altında.'],
 stWhere:['Where is the cat?','Kedi nerede?'],stName:['What’s her name?','Adı ne?'],
 stMisket:['Her name is Misket.','Adı Misket.'],stMy:['My name is Misket.','Benim adım Misket.'],
 stHungry:['She’s hungry.','O aç.'],stFish:['She likes fish.','Balık seviyor.'],stMilk:['She likes milk.','Süt seviyor.'],
 stEat:['What does she like?','Neyi seviyor?'],stRain:['It’s raining!','Yağmur yağıyor!'],
 stUmbrella:['Take my umbrella.','Şemsiyemi al.'],stPhoto:['Can you take a photo?','Bir fotoğraf çekebilir misin?'],
 stSure:['Sure. Smile!','Tabii. Gülümse!'],stBye:['See you tomorrow!','Yarın görüşürüz!'],
 stLate:['Sorry, I’m late.','Üzgünüm, geç kaldım.'],stOkay:['That’s OK.','Sorun değil.'],
 stMarket:['It’s on the right.','Sağda.'],stRoute:['How do I get there?','Oraya nasıl giderim?'],
 stFriend:['Would you like a drink?','Bir şey içer misin?'],stGood:['It’s delicious!','Çok lezzetli!'],
 stSing:['Can you sing?','Şarkı söyleyebilir misin?'],stListen:['I just want to listen.','Sadece dinlemek istiyorum.'],
 stShelf:['It’s on the shelf.','Rafta.'],stGift:['Is it a gift?','Hediye mi?'],stWrap:['Yes, can you wrap it?','Evet, paketler misin?']
});
function round9(line,goal,choices,tip,build=false){
 return {line,goal,choices:choices.split(' '),tip,build};
}
const streetJobs=[
 {name:'İskele Kafe',role:'Barista',icon:'cup',item:'Kahve',goal:'Kafede kahve sipariş et',end:'İngilizce kahve sipariş ettin. Hatıra fincanın çantanda.',steps:[
  round9('menu','Kibarca bir kahve iste.','coffeep teap waterp','“Coffee” kahve, “tea” çay. Sonuna “please” ekle.'),
  round9('sugar','Şeker istemediğini söyle.','nosugar yes more','“No” istemediğini belirtir. Şeker İngilizcede “sugar”.',true),
  round9('here','Barista kahveni uzatıyor. Teşekkür et.','thanks welcome hi','“You’re welcome” sana teşekkür edildiğinde söylenir.')]},
 {name:'Pembe Köşk',role:'Ev sahibi',icon:'room',item:'Ev anahtarı',goal:'Pembe Köşk’te çaya katıl',end:'Komşun sana yedek anahtarını bıraktı. Artık bu sokakta bir evin var.',steps:[
  round9('stHome','Misafirliğe geldin. Ev sahibine teşekkür et.','thanks welcome night','Seni karşılayan kişi “Welcome” dedi. Sen “Thank you” diyebilirsin.'),
  round9('stFriend','Bir bardak çay rica et.','stGlass glass canCoffee','“A glass of” bir bardak demek. İçeceğin çay, yani “tea”.',true)]},
 {name:'Manav',role:'Manav',icon:'bag',item:'Elma sepeti',goal:'Manavdan iki elma al',end:'İki elma sepetinde. Manav köşedeki dükkânda güzel bir atkı gördüğünü söylüyor.',steps:[
  round9('thirsty','İki elma satın al.','apples pears orange','“Apple” elma demek. Birden fazla olduğunda “apples” olur.',true),
  round9('bag','Poşetin var. Nazikçe reddet.','no yes twobag','“Would you like” bir teklif. Teşekkür ederek geri çevir.'),
  round9('pay','Kartla ödemek istediğini söyle.','card cash price','“Cash” nakit, “by card” kartla demek.')]},
 {name:'Hediyelikçi',role:'Satıcı',icon:'gift',item:'Mavi atkı',goal:'Mavi atkıyı satın al',end:'Mavi atkı senin! Karakterinin aksesuarları arasında bulabilirsin.',steps:[
  round9('stColour','Vitrindeki mavi atkıyı iste.','stBlue stRed stBag','“Scarf” atkı, “bag” çanta. Rengi isimden önce söyle.',true),
  round9('stGift','Hediye paketine ihtiyacın yok. Kibarca reddet.','no stWrap yes','“No, thank you” nazikçe reddetmenin kısa bir yolu.'),
  round9('pay','Bu sefer nakit öde.','cash card stBlue','Nakit ödeme için “cash” kullanılır.')]},
 {name:'Sahaf',role:'Sahaf',icon:'book',item:'Hikâye kitabı',goal:'Sahaftan kısa bir hikâye seç',end:'Kitabın arasından bir konser bileti düştü. Karşıdaki müzik dükkânına uğra.',steps:[
  round9('help','Bir kitap aradığını söyle.','stRead stMap stPlay','“I’m looking for” arıyorum demek. Kitap için “book” kullan.',true),
  round9('stSort','Kısa bir hikâye iste.','stStory stNew stBlue','Kısa “short”, hikâye “story” demek.')]},
 {name:'Müzik Evi',role:'Müzisyen',icon:'notes',item:'İstanbul plağı',goal:'Müzik Evi’nde düete katıl',end:'Birlikte ilk parçanızı çaldınız. İstanbul plağını çantandan istediğin zaman dinleyebilirsin.',steps:[
  round9('walkQ9','Karşındaki kişiye o çalgıyı çalıp çalamadığını sor.','walkA9 stSing stPlay','“Can you” ile onun bir şey yapıp yapamadığını sorabilirsin.'),
  round9('stWhat','Gitar çaldığını söyle.','stPlay stListen stSing','Çalgı adlarından önce genellikle “the” kullanılır.',true),
  round9('walkQ11','Arkadaşından ritmi tutmasını iste.','walkA11 stListen walkA10','“Beat” ritim demektir. “Keep” ile başla.',true)]},
 {name:'Mia',role:'Gezgin',icon:'chat',item:'Sahil fotoğrafı',goal:'Mia ile sahil planı yap',end:'Mia sana iskelede çektiği fotoğrafı verdi. Kenarında turuncu bir kedi var.',steps:[
  round9('hello','Yeni tanıştığın gezgini selamla.','hi thanks night','“Hi” kısa ve samimi bir selam.'),
  round9('walkQ0','Onu sahilde yürüyüşe davet et.','walkA0 stPlay stRoute','“Let’s” birlikte bir şey önermek için kullanılır. “By the sea” deniz kenarında demek.',true)]},
 {name:'Leo',role:'Yolcu',icon:'chat',item:'Vapur bileti',goal:'Leo ile vapura bilet al',end:'İki bilet hazır. Leo vapur iskelesinde seni bekleyecek.',steps:[
  round9('count','Leo ve kendin için iki bilet iste.','pair single twobag','“Two tickets” iki bilet demek.',true),
  round9('trip','Sadece gidiş bileti al.','oneway return single','“One way” tek yön, “return” dönüşü de içerir.')]},
 {name:'Ada',role:'Aşçı',icon:'chat',item:'Tarif kartı',goal:'Ada ile kahvaltı hazırla',end:'Ada tarifini seninle paylaştı. Bu akşam çorbayı da deneyeceksin.',steps:[
  round9('walkQ3','Üç yumurtaya ihtiyacın olduğunu söyle.','walkA3 apples stRead','“I need” ile başla. Üç yumurta “three eggs”.',true),
  round9('walkQ4','Çorbanın sıcak olduğunu söyle.','walkA4 stGood walkA10','Sıcak demek için “hot” kullan.')]},
 {name:'Noah',role:'Gezgin',icon:'chat',item:'Çarşı krokisi',goal:'Noah’ya pazarı tarif et',end:'Noah pazarı buldu. Çizdiğiniz kroki çantanda.',steps:[
  round9('market','Pazarın sağda olduğunu söyle.','stMarket stStreet stShelf','“Right” sağ, “left” sol.'),
  round9('stRoute','Ona sağa dönmesini söyle.','right straight left','“Turn” dönmek, “right” sağ demektir.')]},
 {name:'Lina',role:'Fotoğrafçı',icon:'chat',item:'Kule kartpostalı',goal:'Lina ile kuleyi fotoğrafla',end:'Galata Kulesi’nin fotoğrafını bir kartpostala bastınız.',steps:[
  round9('walkQ1','Manzaranın güzel olduğunu söyle.','walkA1 walkA10 stGood','Manzara “view”, güzel “beautiful”.',true),
  round9('stPhoto','Fotoğrafı çekmeyi kabul et ve gülümsemesini iste.','stSure stLate stBye','“Sure” kabul ettiğini gösterir. “Smile” gülümse demek.')]},
 {name:'Can',role:'Rehber',icon:'chat',item:'Şehir rehberi',goal:'Can ile tarihe yolculuk yap',end:'Can sana şehrin tarihini anlatan bir rehber bıraktı.',steps:[
  round9('walkQ6','İstanbul’un çok eski bir şehir olduğunu söyle.','walkA6 walkA4 walkA1','“Very old” çok eski anlamına gelir.',true),
  round9('walkQ7','Binanın ne zaman inşa edildiğini sor.','walkA7 walkA2 stSort','“When” ile zamanı sor. “Was it built” inşa edildi mi demektir.',true)]},
 {name:'İlk pati izi',role:'Kayıp kedi',icon:'paw',item:'İlk iz',goal:'İskeledeki kediyi bul',end:'Misket bir not bıraktı. “Find me near the blue plates.” Çarşı’daki mavi tabaklara bak.',steps:[
  round9('stName','Tasmadaki ismi söyle. Kedinin adı Misket.','stMisket stMy stHungry','Dişi bir kediden söz ederken “her name” kullan. “My name” senin adın.')]},
 {name:'İkinci pati izi',role:'Kayıp kedi',icon:'paw',item:'İkinci iz',goal:'Mavi tabakların yanını ara',end:'Yeni notta “Meet me outside the bookshop.” yazıyor. Galata’daki sahafın önüne bak.',steps:[
  round9('stEat','Notta bir balık resmi var. Neyi sevdiğini söyle.','stFish stMilk stHungry','“Fish” balık demektir. “She” ile “likes” kullan.',true)]},
 {name:'Misket bulundu',role:'Kayıp kedi',icon:'paw',item:'Misket',goal:'Sahafın yakınında Misket’i bul',end:'Misket artık yol arkadaşın. Birkaç adım at, peşinden gelecek!',steps:[
  round9('stWhere','Sahafın kapısının yanında olduğunu söyle.','stDoor stUnder stWindow','“By” yanında demek. “Door” kapı anlamına gelir.',true)]}
];
const surprise9=[
 ['Vapur düdüğü','Vapur kalkmak üzere. Yolcu saatini soruyor.',round9('stTime','Saatindeki 08.00’i İngilizce söyle.','stEight stNine morning','“Eight” sekiz demek.')],
 ['Kayıp anahtar','Koşarken cebinden bir şey düştü.',round9('stLost','Anahtarın sana ait olduğunu söyle.','stKey stMisket stLate','“Mine” benimki demektir.')],
 ['Kısa bir mola','Arkadaşın buluşmaya geç kalmış.',round9('stLate','Sorun olmadığını söyle.','stOkay stTime stRoute','“That’s OK” karşındakini rahatlatır.')],
 ['Son kare','Bir gezgin kamerasını uzatıyor.',round9('stPhoto','Çekmeyi kabul edip gülümsemesini iste.','stSure stPlay stRead','“Smile” gülümse anlamına gelir.')],
 ['Ani sağanak','Bir yolcu yağmura yakalandı.',round9('stRain','Ona şemsiyeni teklif et.','stUmbrella stGift stSit','Şemsiye için “umbrella” kullan.')]
];
surprise9.forEach(([name,goal,step])=>streetJobs.push({name,goal,role:'Sürpriz karşılaşma',icon:'flash',item:name,end:'Şehrin bir anını daha yakaladın. Yürürken yeni karşılaşmalara göz at.',steps:[step]}));
const freshStreet=()=>({look:[0,0,0,0,0],area:0,done:[],pending:[],weather:0,x:500,y:883});
const total9=(state=s.street)=>state.done.filter(n=>n<12).length;
const unlocked9=(n,state=s.street)=>districts[n].need<=total9(state);
const jobArea=n=>n<6?Math.floor(n/2):n<12?Math.floor((n-6)/2):n-12;
const album9=area=>[area*2,area*2+1,6+area*2,7+area*2];
