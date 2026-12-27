# USDC ödeme talepleri · Geliştirme paketi

Paket, üç platform için geliştirilecek ürünü denemek ve planlamak içindir. Örnek, sahte verilerle tarayıcıda çalışır. Kalıcı veritabanı, sunucu, gerçek cüzdan, Coinbase bağlantısı ve mağaza derlemeleri bu pakette yoktur. Özel anahtar ya da kişisel bilgi girme.

## Kurulum

Gerekenler: git, [GitHub CLI](https://cli.github.com) ve Node.js 24. Haricî paket, derleme adımı ve `.env` dosyası gerekmez.

```sh
gh repo clone metinemredonmez/usd-mvp
cd usd-mvp
node --test core/payment.test.mjs
```

14 testin 14'ü de geçmelidir. Sonra `USDC-Simulator.html` dosyasını tarayıcıda aç.

## İlk deneme

1. `USDC-Simulator.html` dosyasını tarayıcıda aç. İnternet veya bir hesap gerekmez.
2. 0,10 tutarını koru. **Talep oluştur**, **Müşteri oturumu aç** ve **İşlem özetini bildir** düğmelerine sırayla bas.
3. **Doğru tutar, zamanında** seçeneğiyle **Kanıtı kontrol et** düğmesine bas. Durum CONFIRMING olarak görünür. **Kesinleşmeyi doğrula** ile PAID sonucunu gör.
4. Yeni örnek oluştur. Bu kez **Farklı tutar** seç. 0,099999 USDC kaydı REVIEW sonucuna gider. Geç ödeme, başarısız işlem, iptal ve süre sonunu ayrıca deneyebilirsin.

Simülatörde saat yalnızca bir adım uyguladığında ilerler. Denemede süre 300 saniyedir. Sayfayı yenilemek bütün durumu temizler. Gerçek transfer ya da çalışan bir ödeme bağlantısı oluşturulmaz.

## Teknik başlangıç

Kök dizinde Node.js 24 ile çalıştır. Haricî paket gerekmez.

```sh
node --test core/payment.test.mjs
```

- `core/` klasörü bellek içi ödeme kurallarını, testleri ve teknik sınırları içerir. HTML, aynı kodun bağımsız bir kopyasını kullanır.
- `plan/01-Gorevler.md` dosyası 32 görevi, öncüllerini ve kabul ölçütlerini içerir.
- `plan/02-API.yaml` uygulamanın OpenAPI 3.1 taslağıdır. Temel talep, oturum ve durum uçlarını önerir. Sunucu adresi bilerek geçersiz bir örneğe ayarlanmıştır.
- `plan/03-Coinbase-Basvuru.md` gönderilmemiş İngilizce ön değerlendirme metnidir.
- `plan/04-Kaynaklar.md` resmî belgeleri listeler.
- `plan/05-Pilot.md` görüşme ve deneme notlarını tutmak için boş bir şablondur.
- `USDC-MVP-Yol-Haritasi.pdf` ürünün yol haritasıdır.
- `CLAUDE.md` bu projede GitHub üzerinden çalışma kurallarını içerir.
- `PAZAR_ARASTIRMASI.md` rakip kıyasını, proje eksiklerini, isim riskini ve bekleyen kararları içerir.

## Doğrulamadan önce

Standart token transferi tek başına sipariş kimliği taşımaz. Bir eşleşmenin hangi işe ait olduğunu kesinleştirmek için sağlayıcının ödeme oturumuna bağlı güvenilir bir referans gerekir. Aksi durumda otomatik teslim kararı verilmez. Simülatörün ürettiği olaylar gerçekte sunucunun bağımsız doğrulaması gereken alanları temsil eder. Bunları dış istemciden kabul etme.

Coinbase hizmetlerini ödeme aracısı olarak kullanmadan önce sağlayıcının yazılı onayını al. Genel cüzdan geliştirme erişimi ve kurumsal ödeme ürünü farklı kapsamlardır. Hedef ülkelerin yanı sıra kuruluş ve faaliyet yerindeki yükümlülükleri ayrıca değerlendir.
