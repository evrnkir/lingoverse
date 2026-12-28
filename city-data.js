'use strict';
Object.assign(phrases,{
 "emma0": [
  "Excuse me, I think I lost my wallet.",
  "Affedersin, sanırım cüzdanımı kaybettim."
 ],
 "emma1": [
  "It's red. Can you check under that bench?",
  "Kırmızı. Şu bankın altına bakabilir misin?"
 ],
 "emma2": [
  "I had it at the café, by the window.",
  "Kafede, pencerenin yanındayken bendeydi."
 ],
 "emma3": [
  "Wait! Is that the lost and found?",
  "Dur! Orası kayıp eşya bürosu mu?"
 ],
 "emma4": [
  "That's it! There's a photo of my sister inside.",
  "İşte bu! İçinde kız kardeşimin bir fotoğrafı var."
 ],
 "emma5": [
  "Oh, it's in my coat! Sorry about that.",
  "Aa, montumdaymış! Kusura bakma."
 ],
 "emma6": [
  "Look! The waiter has my wallet!",
  "Bak! Cüzdanım garsonda!"
 ],
 "emma7": [
  "They found it! Coffee is on me.",
  "Bulmuşlar! Kahveler benden."
 ],
 "emma8": [
  "It was on the ferry. Thank you for calling!",
  "Vapurdaymış. Aradığın için teşekkürler!"
 ],
 "emma9": [
  "My sister picked it up. What a relief!",
  "Kız kardeşim almış. Çok rahatladım!"
 ],
 "jack0": [
  "Hey! Got a minute? Help me pick a song.",
  "Hey! Bir dakikan var mı? Şarkı seçmeme yardım et."
 ],
 "jack1": [
  "A fast one? Great! Can you clap with me?",
  "Hızlı bir tane mi? Harika! Benimle el çırpar mısın?"
 ],
 "jack2": [
  "A slow song, then. Who is it for?",
  "O zaman yavaş bir şarkı. Kimin için?"
 ],
 "jack3": [
  "My own song? It needs a name.",
  "Kendi şarkım mı? Ona bir isim lazım."
 ],
 "jack4": [
  "Now the whole street is dancing!",
  "Şimdi bütün sokak dans ediyor!"
 ],
 "jack5": [
  "You kept the beat better than I did!",
  "Ritmi benden daha iyi tuttun!"
 ],
 "jack6": [
  "This one's for your best friend.",
  "Bu parça en yakın arkadaşın için."
 ],
 "jack7": [
  "Just for you, then. Close your eyes.",
  "O zaman sadece senin için. Gözlerini kapat."
 ],
 "jack8": [
  "Midnight Ferry. I love it!",
  "Gece Yarısı Vapuru. Bayıldım!"
 ],
 "jack9": [
  "The Last Seagull. That's our song now!",
  "Son Martı. Bu artık bizim şarkımız!"
 ],
 "arthur0": [
  "This old book has a secret. Want to see it?",
  "Bu eski kitabın bir sırrı var. Görmek ister misin?"
 ],
 "arthur1": [
  "There's a map inside. Can you see the star?",
  "İçinde bir harita var. Yıldızı görebiliyor musun?"
 ],
 "arthur2": [
  "Listen. There's a key under the cover.",
  "Dinle. Kapağın altında bir anahtar var."
 ],
 "arthur3": [
  "Page ten? That's where I found this letter.",
  "Onuncu sayfa mı? Bu mektubu orada buldum."
 ],
 "arthur4": [
  "That star is my first bookshop.",
  "O yıldız ilk kitapçımı gösteriyor."
 ],
 "arthur5": [
  "The blue line leads to a secret garden.",
  "Mavi çizgi gizli bir bahçeye gidiyor."
 ],
 "arthur6": [
  "It opens a little box of photographs.",
  "Küçük bir fotoğraf kutusunu açıyor."
 ],
 "arthur7": [
  "You found my grandfather's watch!",
  "Büyükbabamın saatini buldun!"
 ],
 "arthur8": [
  "That's my mother's handwriting.",
  "Bu, annemin el yazısı."
 ],
 "arthur9": [
  "The letter is for you. Welcome to the club!",
  "Mektup senin için. Kulübe hoş geldin!"
 ]
});

// A path has a personal choice, a comprehension check and two possible endings.
const cast=[
 {name:'Emma',id:'emma',title:'Kayıp cüzdan',where:'Kadıköy',job:'Gezgin',intro:'İskelede son vapura yetişmeye çalışan Emma, çantasının her gözünü iki kez kontrol etti.',
 paths:[
  {reply:['Can I help you?','Yardım edebilir miyim?'],question:'Emma nereye bakmanı istedi?',opts:['Çantasına','Bankın altına','Montunun cebine'],answer:1,tip:'“Under” bir şeyin altında demek. “Bench” oturmak için kullanılan bank.',
  ends:[['Is this your wallet?','Bu senin cüzdanın mı?','Aile fotoğrafı','Bankın altındaki kırmızı cüzdanı uzattın. Emma fotoğrafı görünce gülümsedi.'],['Nothing here. Check your pockets.','Burada yok. Ceplerine bak.','Son bir cep','Emma montunun iç cebine uzanıyor. Gülerek elindeki cüzdanı sana gösteriyor.']]},
  {reply:['Where did you last see it?','En son nerede gördün?'],question:'Emma cüzdanını en son nerede görmüş?',opts:['Kafede, pencerenin yanında','Vapurun güvertesinde','Bilet gişesinde'],answer:0,tip:'“By the window” pencerenin yanında demek. Cümlenin başında bir mekânın adı geçiyor.',
  ends:[["Let’s go back to the café.","Kafeye geri dönelim.",'Cam kenarı','Kapıdan girer girmez garson sizi tanıyor. Emma bir dahaki sefere aynı masada buluşmayı öneriyor.'],["Let’s call the café.","Kafeyi arayalım.",'İki kahve','Telefonun öbür ucunda tanıdık bir ses var. Cüzdan kasada sizi bekliyor.']]},
  {reply:["I’m in a hurry. Can we ask someone?","Acelem var. Birine sorabilir miyiz?"],question:'“Lost and found” hangi yerin adı?',opts:['Bilet gişesi','Bekleme salonu','Kayıp eşya bürosu'],answer:2,tip:'“Lost” kayıp, “found” bulunmuş anlamına gelir. Unutulan eşyaların toplandığı yeri düşün.',
  ends:[["I’ll call the office.","Büroyu arayacağım.",'Dönüş vapuru','Bir yolcu cüzdanı kaptana teslim etmiş. Emma sıradaki vapuru gülümseyerek bekliyor.'],["Ask your sister first.","Önce kız kardeşine sor.",'Gelen mesaj','Telefon titriyor. Kız kardeşi cüzdanı masada görünce çantasına koymuş.']]}
 ]},
 {name:'Jack',id:'jack',title:'Sokağın ritmi',where:'Galata',job:'Sokak müzisyeni',intro:'Gitarının son telini akort eden Jack, kalabalığın içinde seni fark etti. İlk parçayı sen seçeceksin.',
 paths:[
  {reply:['Play something fast!','Hızlı bir şey çal!'],question:'Jack senden ne yapmanı istiyor?',opts:['Şarkı söylemeni','Gitarı tutmanı','El çırpmanı'],answer:2,tip:'“Clap” kelimesi, iki elinle ritim tutarken yaptığın hareketi anlatır.',
  ends:[["Let’s get everyone dancing!","Herkesi dans ettirelim!",'Sokak konseri','Bir çift dans etmeye başlıyor. Birkaç saniye sonra kaldırım küçük bir dans pistine dönüşüyor.'],["Sure, I can keep the beat.","Tabii, ritim tutabilirim.",'İlk düet','İlk alkış senden geliyor. Jack senin ritmine uyarak şarkıyı bitiriyor.']]},
  {reply:['How about a slow song?','Yavaş bir şarkıya ne dersin?'],question:'“Who is it for?” sorusuyla Jack neyi öğrenmek istiyor?',opts:['Şarkının adını','Şarkıyı kime adayacağını','Saatin kaç olduğunu'],answer:1,tip:'“Who” kim demek. “For” burada bir parçayı birine adarken kullanılıyor.',
  ends:[["It’s for my best friend.","En yakın arkadaşım için.",'Uzaktaki dost','Jack çalarken telefonunu çıkarıyorsun. Arkadaşın şarkıyı hattın diğer ucundan dinliyor.'],["For me, please.","Benim için, lütfen.",'Gözler kapalı','Kalabalığın sesi azalıyor. Birkaç saniyeliğine Galata’da sadece sen ve gitar varsınız.']]},
  {reply:['Play one of your own songs.','Kendi şarkılarından birini çal.'],question:'Jack’in yeni şarkısında eksik olan ne?',opts:['Bir isim','Bir gitar','Bir dinleyici'],answer:0,tip:'“It needs” ona bir şeyin lazım olduğunu anlatır. “Name” isim demek.',
  ends:[["Call it Midnight Ferry.","Adı Gece Yarısı Vapuru olsun.",'Gece Yarısı Vapuru','Jack gitar kılıfındaki deftere şarkının adını yazıyor. Altına bugünün tarihini atıyor.'],["How about The Last Seagull?","Son Martı nasıl?",'Son Martı','Tam o anda kulenin arkasından bir martı süzülüyor. Jack gülerek son akoru basıyor.']]}
 ]},
 {name:'Arthur',id:'arthur',title:'Sahafın sırrı',where:'Beyoğlu',job:'Sahaf',intro:'Sahafın en üst rafından kırmızı kaplı bir kitap indi. Arthur tezgâhın üzerindeki lambayı sana doğru çevirdi.',
 paths:[
  {reply:["Yes! What’s inside?","Evet! İçinde ne var?"],question:'Arthur haritada hangi şekli arıyor?',opts:['Bir daire','Bir yıldız','Bir üçgen'],answer:1,tip:'“Star” geceleri gökyüzünde gördüğün parlak şeklin adı.',
  ends:[["What does the star mean?","Yıldız ne anlama geliyor?",'İlk dükkân','Haritadaki küçük yıldız işte bu sokağı gösteriyor. Arthur ilk müşterisinin hâlâ her cuma geldiğini anlatıyor.'],["Where does the blue line go?","Mavi çizgi nereye gidiyor?",'Gizli bahçe','Kitaplığın arkasında avluya açılan bir kapı var. Haritadaki mavi çizgi bir nar ağacının altında bitiyor.']]},
  {reply:["What’s that sound?","Bu ses ne?"],question:'Kapağın altında hangi nesne var?',opts:['Bir saat','Bir mektup','Bir anahtar'],answer:2,tip:'“Key” kilit açmak için kullandığın nesne. “Cover” burada kitap kapağı.',
  ends:[["What does it open?","Neyi açıyor?",'Fotoğraf kutusu','Küçük kutudan İstanbul’un kırk yıl önce çekilmiş fotoğrafları çıkıyor. Birinde sahafın tabelası yepyeni.'],["Let’s try it on that drawer.","Şu çekmecede deneyelim.",'Cep saati','Kilit dönüyor. Çekmeceden gelen tik tak sesi Arthur’un çocukluğundan kalma.']]},
  {reply:["Can I see page ten?","Onuncu sayfaya bakabilir miyim?"],question:'Arthur sayfaların arasında ne bulmuş?',opts:['Bir mektup','Bir bilet','Bir resim'],answer:0,tip:'“Letter” harf anlamına da gelir. Burada katlanmış, birine yazılmış bir kâğıdı düşün.',
  ends:[["Who wrote it?","Kim yazmış?",'Mavi mürekkep','Arthur kıvrımlı harfleri hemen tanıyor. Annesi bu notu dükkânın açıldığı gün bırakmış.'],["Who is it for?","Kimin için?",'Okurlar kulübü','Zarfın üstünde “Bu kitabı merak eden kişiye” yazıyor. İlk toplantın cuma akşamı.']]}
 ]}
];
const times=[
 ['Sabah',0,'İskelede kahvaltı','Baristayı selamla ve kahvaltı için bir içecek seç.',['morning','menu','teap','coffeep','sugar','enjoy']],
 ['Gündüz',1,'Çarşıda alışveriş','Fiyatı anla ve ödemeni yap.',['howmany','bag','pay','thirty','twenty','forty']],
 ['Akşam',2,'Teras buluşması','Arkadaşlarınla buluş ve akşam siparişini ver.',['evening','order','thirsty','sugar','other','here']],
 ['Gece',3,'Son vapur','Gece vapuruna yetişmek için yolunu bul.',['left','right','straight','whereTo','count','trip']],
 ['Gece yarısı',3,'Gece radyosu','Şehir uyurken yayındaki kısa konuşmaları dinle.',['night','thanks','hello','welcome','help','hi']]
];
const inventory=[
 ['İnce belli çay','Tea',0,10,'İskele Kafesi'],
 ['Deve tabanı','Plant',20,18,'Kelime tekrarı'],
 ['Eski kitaplar','Books',30,16,'Kısa öyküler'],
 ['Analog makine','Camera',35,14,'Fotoğraf soruları'],
 ['Cep radyosu','Radio',40,16,'Frekans bulmacası'],
 ['Çanta pikap','Record player',50,17,'Jack’in üç parçası']
];
const songs=['Sokağın ritmi','Gözler kapalı','Gece Yarısı Vapuru'];
