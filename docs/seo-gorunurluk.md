# SAD — organik arama görünürlüğü çalışma notu

3 Kasım 2026. Sıralama veya süre garantisi değildir. Genel web araması sonuçları Google Search Console dizin ve performans verilerinin yerine geçmez.

## Canlı kontrol

- https://www.sitkiarslan.com/ HTTP 200, index/follow ve kendi canonical adresini döndürüyor.
- robots.txt taramaya izin veriyor; sitemap.xml beş ana sayfayı listeliyor.
- Yeni iki kişi profili canlıda 404: henüz yayımlanmadılar. Yerel sürümde ikisi de ön işlenmiş HTML, özgün başlık/açıklama, canonical, ProfilePage/Person ve sitemap kaydı içeriyor.
- Genel arama sorgularında sitenin görünmemesi tek başına Google'ın dizine almadığını kanıtlamaz. Search Console URL Denetimi'nde dizin durumu ve Google'ın seçtiği canonical kontrol edilmeli.

## Yerel sürümde hazırlananlar

- Ana sayfa başlığında tam marka adı; FYY ve finansal yönetim odağı. Önceki Danışmalığı yazımı düzeltildi.
- FYY sayfasının başlığında kısaltmanın açık adı; özgün ekip profili başlıkları ve açıklamaları.
- Ana sayfadaki onaylı yaklaşım paragrafı korundu; kullanıcının onayıyla ekip bölümüne “Ekibimizi tanıyın” bağlantısı eklendi. Onaylı sayfa metinleri SEO amacıyla değiştirilmeyecek.
- Kurum şemasında mevcut iletişim e-postası, logo ve Türkiye hizmet alanı. Kullanıcının paylaştığı iki LinkedIn profili görünür bağlantı ve Person.sameAs olarak eklendi; takip parametresi kaldırıldı. Doğrulanmamış başarı iddiası eklenmedi.

## Sorgu ve içerik eşlemesi

| Arama niyeti | Öncelikli içerik |
| --- | --- |
| SAD, Sıtkı Arslan Danışmanlık | Ana sayfa / kurum kimliği |
| Sıtkı Arslan | Kişinin özgeçmiş sayfası |
| Zafer Göksel Karaaslan | Kişinin özgeçmiş sayfası |
| FYY nedir, finansal yeniden yapılandırma nedir | Mevcut FYY açıklaması ve SSS |
| FYY danışmanlığı, finansal yeniden yapılandırma danışmanlığı | Sonraki aşamada özgün hizmet sayfası: sunulan destek, kimlere yönelik olduğu, çalışma adımları, somut çıktılar, sınırlar ve iletişim |
| Finansal yönetim / finansal danışmanlık | Doğrulanmış hizmet kapsamına göre ayrı hizmet sayfası; yatırım danışmanlığı veya sunulmayan hizmetler ima edilmemeli |

Hizmet sayfaları FYY bilgilendirmesinin kopyası olmamalı. Şehir veya anahtar kelime varyasyonlarından çoğaltılmış benzer sayfalar oluşturulmayacak. Daha çok sayfa tek başına daha yüksek sıra demek değildir.

## Yayından sonra

1. Ana sayfa, Hakkımızda ve iki kişi profilinin URL Denetimi'nde tarama/dizin durumunu ve Google'ın seçtiği canonical adresini kontrol edin. Canlı URL testi ile dizine alınmış sürümü birbirine karıştırmayın.
2. Yeni sitemap yedi kurumsal/profil adresini içerecek. Search Console'da işlenmesini takip edin; değişikliklerin Google'a yansıması için zaman tanıyın.
3. Son 28 gün için sorgu ve sayfa bazında gösterim, tıklama, CTR ve ortalama konum başlangıcını kaydedin; yeni sitede veri yoksa bunu açıkça not edin. Yeterli veri oluştuğunda önceki eşit dönemle karşılaştırın.
4. Manuel işlemler ve Güvenlik Sorunları raporlarını kontrol edin. Bu raporlar bu çalışma sırasında görülmedi.
5. Google İşletme Profili varsa gerçek isim, kategori, adres/hizmet alanı, telefon ve site bilgisini doğrulayın; yoksa uygunluğu ve müşteri onayıyla kurulum ayrı yapılmalı. Çalışma saatlerini uydurmayın.
6. Kişilerin onaylı LinkedIn profillerinde güncel SAD görevi ve site bağlantısı yer alsın. Profil bağlantıları teyit edilince ilgili kişi şemasına sameAs eklenebilir.
7. Gerçek mesleki bağlantılar ve uzmanlık içerikleri geliştirin. Satın alınmış bağlantı, sahte yorum veya garanti sıralama yöntemi kullanılmayacak.

## İki domain

Aynı içerik www.sitkiarslan.com ve www.fyydanismanlik.com üzerinde sunuluyor. Mevcut canonical www.sitkiarslan.com adresini işaret ediyor. Bu, iki kopyanın ayrı ayrı sıralanması hedefi değildir; Google'ın temsilci sürüm seçmesine yardımcı olur. İki adres erişilebilir kalabilir. Canonical düzeni bu çalışmada değiştirilmedi.

## Bekleyen bilgi

Kullanıcı 3 Kasım 2026 tarihinde Google İşletme Profili olmadığını bildirdi ve iki kişinin LinkedIn adresini paylaştı. İşletme profili kurulumu ve Search Console dizin/performans bulguları bekliyor. LinkedIn hesaplarına giriş veya hesaplarda düzenleme yapılmadı.

## Resmî kaynaklar

- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://developers.google.com/search/docs/appearance/title-link
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- https://support.google.com/business/answer/7091
