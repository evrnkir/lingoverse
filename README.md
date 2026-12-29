# Lingoverse v0.7 · Yaşayan İstanbul

İstanbul sokaklarında geçen kısa hikâyelerle başlangıç düzeyinde İngilizce çalış. Kadıköy’de Emma’ya yardım et, Galata’da Jack’in şarkısını seç veya Beyoğlu’nda Arthur’un sahafına uğra. Kişisel seçimlerin hikâyenin sonunu değiştirir. Dinleme sorularında bir kelimeyi kaçırırsan ipucuna bakıp yeniden deneyebilirsin.

## Bilgisayarında dene

ZIP’i bir klasöre çıkart ve `index.html` dosyasını aç. İlk açılışta bir karşılama penceresi çıkar; **İlk dersi başlat** düğmesine basman yeterli. Ek paket veya derleme gerekmiyor. Mikrofonla ses provası için siteyi HTTPS üzerinden aç ve tarayıcıda mikrofon izni ver. Mikrofon isteğe bağlıdır.

## GitHub Pages ile yayımla

1. ZIP’i çıkart. `index.html` dosyasının göründüğü klasörü aç.
2. GitHub’da projen için bir depo oluştur veya mevcut site deponu aç. Herkesin görebileceği bir depo seçersen kaynak dosyaları da herkese açık olur.
3. Depoda **Add file → Upload files** yolunu izle. Boş depoda **uploading an existing file** bağlantısını kullanabilirsin.
4. `index.html` ile aynı düzeydeki tüm dosyaları, `assets` ve `city` klasörleriyle birlikte seçip yükleme alanına sürükle. Üst klasörü dışarıda bırak. ZIP dosyasının kendisini yükleme.
5. **Commit changes** ile değişiklikleri kaydet. Deponun ilk ekranında `index.html`, `assets` ve `city` yan yana görünmeli.
6. **Settings → Pages** sayfasında **Source** alanından **Deploy from a branch** seç. Dosyaları yüklediğin dalı (genellikle `main`) ve `/ (root)` klasörünü seçip **Save** düğmesine bas.
7. Yayın tamamlandığında **Settings → Pages** bölümündeki site adresini aç. Bir hikâye başlat ve bir repliği dinle.

Boş sayfa görürsen `index.html` dosyasının deponun ana dizininde olduğuna bak. Sesler veya resimler gelmezse iki klasörün adlarını ve içeriklerini kontrol et. Yollar göreli olduğu için site bir proje alt dizininden de çalışır.

[GitHub dosya yükleme rehberi](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) · [GitHub Pages yayın ayarları](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## İlerlemeni yeni adrese taşı

Kayıtların kullandığın tarayıcıda ve site adresinde saklanır. Sunucuda hesap veya cihazlar arası otomatik eşitleme yoktur.

1. Daha önce çalıştığın adreste, aynı tarayıcıda uygulamayı aç. **Ayarlar → İlerlemeyi taşı → İndir** ile JSON yedeğini al.
2. Yeni site adresinde **Ayarlar → Dosyadan yükle** bölümünden yedeği seç. Ekrandaki adı, XP’yi ve anı sayısını kontrol et.
3. **Yedeği kullan** dediğinde yeni adresteki kayıtların yerini bu yedek alır. JSON dosyan kişiseldir. GitHub’a yükleme.

## Bu sürümde

- **Açık dünya** (prototip): haritada yürü, karakterlerle konuş, keşif kartlarını aç. Boğaz köprüsü 2 damgayla açılır.
- **Keşfet** semt, mutfak, tarih ve müzik için 12 kısa kart sunar. Her doğru cevap bir damga ve 5 Lingocoin kazandırır.
- **İlk kez giren biri** üç adımlık bir karşılama penceresi görür ve tek bir düğmeyle ilk derse geçer. Pencere yalnızca bir kez açılır. Dönüp tekrar okumak için **Nasıl oynanır?** bağlantısını kullan.
- **Dersler** menüde, eskiden “Hikâye” olan sekmenin yeni adıdır. **Kayıp Frekans** yedi ders, 35 adım, yedi kaset bulmacası ve radyo finali içerir.
- **Günün planı** her gün üç adımdan oluşur: bir vakit görevi, bir sokak sahnesi ve bir ders adımı. Üçünü de tamamlayan her gün 10 Lingocoin kazanır ve serin uzar.
- **Bugün İstanbul’da** kartı her gün kısa bir İstanbul bilgisi ve ona bağlı bir İngilizce ifade gösterir.
- **Şehir** cihaz saatine göre değişir. Saatin üzerine dokunarak beş farklı vakitteki üçer soruluk görevleri deneyebilirsin. Her görev günde bir kez ödül verir.
- **Sokak hikâyeleri** üç karakterle 18 ayrı sona ulaşır. **Anılarım** bölümünde keşfettiğin sonları görebilirsin.
- **Odam** bölümünde altı eşyayı masaya yerleştirebilir, taşıyabilir ve her birinden farklı bir etkinlik açabilirsin. Lingocoin yalnızca uygulama içinde kazanılıp harcanır.
- **Pratik** ve **Defterim** ile dinleme, cümle kurma, ses provası ve kelime tekrarı yapabilirsin. Bazı ifadeler yalnızca yazılıdır.
- v0.4 ilerlemeleri ve v0.4 yedek dosyaları olduğu gibi açılır.

## Dosya düzeni

- `index.html`, JavaScript ve CSS dosyaları doğrudan çalışır. API anahtarı veya sunucu kurulumu gerekmez.
- `assets/` ilk derslerin görsellerini, yazı tiplerini, lisanslarını ve seslerini içerir. 40 kısa MP3, tek seferde yüklemeyi kolaylaştırmak için `assets/dialogues.js` dosyasında saklanır.
- `city/` şehir ve oda çizimlerini, karakter seslerini ve gitar parçalarını içerir.
- `start.js` ve `start.css` karşılama penceresini, günlük planı ve günün notunu içerir.
- Seslendirmeler ve çizimler yapay zekâ ile üretildi. Ses provası kaydı cihazında kalır ve prova penceresi kapanınca silinir.
