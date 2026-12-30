# Lingoverse v0.8 · Yaşayan İstanbul

Lingoverse, İstanbul’da geçen hikâyeler ve kısa konuşmalarla başlangıç düzeyinde İngilizce çalışabileceğin bir web uygulaması.

## İlk tur

1. Arşivi çıkart ve `index.html` dosyasını tarayıcında aç. Ek kurulum gerekmez.
2. İngilizceye yeni başlıyorsan **İlk dersi başlat** seçeneğini kullan. Haritaya gitmek için **Önce şehri gezeyim** ve ardından **Keşfet** düğmesine bas.
3. **Günün rotası** listesinden bir durak seç. Kaydı dinle, Türkçe karşılığını bul ve İngilizce cevabı kur. Gerektiğinde **Metni göster**, **İpucu** veya yavaş dinlemeyi kullan.
4. Kendi sesini örnekle karşılaştırmak için **Ses provası yap** düğmesine bas. Tarayıcın mikrofon izni isteyebilir. Kayıt en fazla sekiz saniye sürer, cihazında kalır ve pencereyi kapattığında silinir. Mikrofon olmadan da bütün görevleri bitirebilirsin.

## v0.8 ile gelenler

- **Harita** üzerinde 12 konuşma durağı ile Emma, Jack ve Arthur var. Bir işaret seç, ardından haritanın altındaki düğmeye dokun. Serbestçe yürümek için karaya tıkla veya yön tuşlarını kullan. Telefonda haritayı parmağınla kaydırabilirsin.
- **Pasaport** bölümünde semt, mutfak, tarih ve müzik konulu 12 konuşma var. Her konuşmayı ilk kez bitirdiğinde bir damga ve 5 Lingocoin kazanırsın. İki farklı damga köprüyü açar. Pasaporttan istediğin konuşmayı doğrudan seçebilirsin.
- **Günün rotası** üzerinde üç konuşmayı da tamamladığında 10 Lingocoin daha kazanırsın. Daha önce damgaladığın duraklar günlük rotada tekrar karşına çıkabilir.
- **Defterim** bölümüne yeni replikler ekleyebilir, zorlandığın ifadeleri **Pratik** bölümünde çalışabilirsin. Konuşma kartlarındaki İstanbul sorularını istersen ayrıca çözebilirsin.
- Seslendirmeler ve çizimler yapay zekâyla üretildi. Harita temsili bir oyun alanıdır.

## Şehirdeki diğer etkinlikler

- **Dersler** bölümünde Kayıp Frekans’ın yedi bölümünü, 35 adımını ve yedi kaset bulmacasını tamamlayarak radyo finaline ulaş.
- **Günün planı** için bir vakit görevini, bir sokak sahnesini ve bir ders adımını ya da Keşfet konuşmasını bitir. Bu üç adım için günde bir kez 10 Lingocoin alırsın.
- **Şehir** cihaz saatine göre değişir. Saat düğmesinden beş farklı vakitteki görevleri deneyebilirsin.
- **Sokak hikâyeleri** üç karakterle 18 ayrı sona ulaşır. Keşfettiğin sonları **Anılarım** bölümünde görebilirsin.
- **Odam** bölümünde altı eşyayı masaya yerleştirebilir, taşıyabilir ve her birinden farklı bir etkinlik açabilirsin. Lingocoin yalnızca uygulama içinde kullanılır.

## İlerlemeni koru

Kayıtların kullandığın tarayıcı ve site adresine bağlıdır. Bir sunucuya gönderilmez. Aynı adreste v0.7 kayıtları otomatik olarak açılır. v0.8, v0.4 ile v0.7 arasındaki sürümlerin ilerleme yedeklerini de okuyabilir. Eski sürümler v0.8 yedeklerini okuyamaz.

1. Kayıtlı ilerlemenin olduğu adreste **Ayarlar → İlerlemeyi taşı → İndir** yoluyla JSON dosyanı al.
2. Yeni adreste **Ayarlar → Dosyadan yükle** ile dosyayı seç. Ekrandaki adı, XP’yi ve anı sayısını kontrol et.
3. **Yedeği kullan** seçeneği yeni adresteki kaydın yerini alır. Kişisel JSON dosyanı GitHub’a yükleme.

## GitHub Pages

Arşivi açınca `index.html`, diğer JS ve CSS dosyaları, `assets/` ve `city/` aynı düzeyde olmalı. Klasör adlarını ve büyük küçük harfleri koru. Dosyaları yüklerken gerekirse önce iki klasörü ayrı ayrı, ardından kök dosyalarını yükle. ZIP dosyasını yüklemek siteyi kurmaz. Yayın kaynağı olarak bu dosyaların olduğu dalın kök dizinini seç.

[Dosya yükleme rehberi](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) · [GitHub Pages belgeleri](https://docs.github.com/en/pages)

## Geliştirme

`world.js` haritayı ve dolaşımı, `explore.js` konuşma adımlarını, `atlas.css` bu ekranların görünümünü yönetir. `walk-waves.js` yeni kayıtların dalga biçimlerini içerir. Ses dosyaları ve kartpostal çizimleri `city/` içindedir. `assets/` klasörü ders görsellerini, sesleri, yerel yazı tiplerini ve lisanslarını içerir. Uygulama API anahtarı veya derleme gerektirmez.
