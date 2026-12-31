# Meydan’ın Supabase kurulumu

Bu depoda yayımlanan sürüm Lingoverse’in ortak veritabanına bağlıdır. Kendi kopyanı kuruyorsan önce `meydan-config.js` içindeki `url` ve `key` değerlerini boşalt. Sonra kendi projenle devam et.

**Bağlantı kurulmadan** dokuz resimli yazı, sesli sorular, Türkçe çeviriler, kaydedilenler, taslaklar ve arkadaşlar arasında gönderilebilen sohbet kartları çalışır. Bir kartın bağlantısı sadece o kartın takma adını, yazısını ve varsa okuma numarasını içerir. Arkadaşın yanıtı için yeni bir bağlantı gönderir. Bağlantıyı alan herkes okuyabilir ve başkasına iletebilir. Kopyalanmış bir bağlantıyı geri alamazsın.

**Bağlantı kurulduğunda** Meydan’da herkese açık yazılar, okuma ve yazı başına ayrı sohbetler, beğeniler, bildirme ve silme işlemleri açılır. **Arkadaşa kart** ile yeni yazılarını ve kısa okuma yanıtlarını bağlantı olarak da paylaşabilirsin. Taslaklar kendiliğinden yayımlanmaz. Okumak için hesap açılmaz. İlk paylaşım, beğeni veya bildirim için Supabase anonim oturum oluşturur.

## Tek seferlik kurulum

1. [Supabase panelinde](https://supabase.com/dashboard) Lingoverse için ayrılmış projeyi seç. Projede anonim girişe izin vermeden önce bu projeyi başka bir uygulamanın kullanmadığını doğrula.
2. **Authentication** ayarlarında **Allow anonymous sign-ins** seçeneğini aç. Data API etkin ve `public` şeması erişilebilir olmalı. `lingoverse_meydan` ve `lingoverse_rpc` şemalarını dışarı açma.
3. **SQL Editor** bölümünde [meydan.sql](meydan.sql) dosyasının tamamını bir kez çalıştır. Bu sürüm kendi tablolarını oluşturur. Daha önceki rehberdeki `public.posts` ve `public.reports` kayıtlarını değiştirmez ve taşımaz.
4. Projenin **Project URL** ve **Publishable key** değerlerini [meydan-config.js](meydan-config.js) içindeki boş alanlara yaz. Yalnızca `sb_publishable_` ile başlayan, tarayıcıya yönelik anahtar kullan. Gizli anahtarı, `service_role` değerini veya veritabanı parolasını siteye, GitHub’a ya da sohbete koyma.
5. Yapılandırmayı yayımla ve [Meydan’ı aç](https://evrnkir.github.io/lingoverse/#meydan). Eski ayar önbellekte kalmışsa `index.html` içindeki `meydan-config.js` sürümünü artır.

## Doğrulama

- SQL Editor’da `select public.meydan_liste(0, '', null);` çalıştır. Boş projede yazı listesi ve yanıt sayıları boş döner.
- İki ayrı tarayıcı profiliyle Meydan’ı aç. İkinci tarayıcıda **Yenile** ile yeni bir yazı görünebilmeli. Yalnızca yazara **Sil** görünmeli. Diğer ziyaretçi yanıt verebilmeli, beğenebilmeli ve bildirimi kullanabilmeli.
- Günün sorusuna yazılan yanıtlar o yazıya bağlı kalır. Yarın aynı sohbeti kısa yazılar arasından açabilirsin. Başka bir konu seçildiğinde üstteki günlük soru sabit kalır.
- Kendi test yazını sil. Altındaki yanıtlar ve ilgili beğeniler de kaldırılır. Kurulum sonrasında gerçek kişileri veya iletişim bilgilerini içeren deneme yazıları paylaşma.

## Yönetim

- Bir yazıyı bildiren kişi o yazıyı kendi akışında görmez. Üç ayrı anonim oturumdan bildirim geldiğinde yazı ve ona bağlı sohbet gizlenir. Bu üç oturumun üç farklı insan olduğuna dair güvence yoktur.
- Gizlenen yazıları yönetmek için SQL Editor’dan `select id, nick, body, created_at from lingoverse_meydan.posts where hidden order by id desc;` sorgusunu kullan. Bildirimleri ve yazıları düzenli kontrol et.
- Yazı ve yanıtlar en fazla 280 karakterdir. İki gönderi arasında aynı oturum için 30 saniye sınırı vardır. Buna ek olarak Supabase’de anonim oturum açma hız sınırlarını takip et. Gerekirse CAPTCHA desteğini istemci ve sunucu tarafında birlikte yapılandır.
- Takma adlar doğrulanmaz. Oturum ve taslaklar o tarayıcıda tutulur, oyun yedeğine girmez. Site verilerini silen kullanıcı önceki yazılarını yönetme yetkisini kaybedebilir. Herkese açık kullanımdan önce kullanıcıların veri ve içerik taleplerini iletebileceği bir kanal, saklama süresi ve gizlilik metni belirle.
