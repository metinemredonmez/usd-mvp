# Pazar araştırması ve proje değerlendirmesi

Tarih: 23 Aralık 2026. Fiyatlar bu tarihte görülen değerlerdir. "Üretici" kaynağın kendi sayfası, "ikincil" başka birinin yazısı demektir. Doğrulanamayan bilgi ayrıca işaretlidir. Bu belge hukuki görüş değildir.

## 1. Bizde ne var

| Özellik | Durum | Kanıt |
|---|---|---|
| Tutarı altı basamakla tam hesaplama | Var, testli | `core/payment.mjs`, `units` |
| Talep, rezervasyon, işlem bildirimi, süre sonu, iptal | Var, testli (bellek içi) | `core/payment.mjs`, `PaymentBook` |
| Kanıt eşleştirme, tekrar ve değişen kanıt kontrolü | Var, testli (sahte kanıtla) | `core/payment.mjs`, `observe` |
| Tarayıcı simülatörü | Var (çevrimdışı) | `USDC-Simulator.html` |
| API sözleşmesi | Kısmen, yalnız taslak | `plan/02-API.yaml` |
| Sunucu, veritabanı, giriş, web, mobil, yönetim paneli | Yok | Plan görevleri 04–24 |
| Cüzdan ve gerçek zincir doğrulaması | Yok | Pilot sonrası işler |

14 otomatik testin tamamı geçti (Node 20.20.2 ile; belge Node 24 istiyor). Simülatörün içindeki ödeme kodu `core/payment.mjs` ile aynı.

## 2. Projede bulunan eksikler

| Önem | Bulgu | Öneri | Plandaki yer |
|---|---|---|---|
| Kritik | Türkiye'deki kural yalnız ödeme kuruluşlarıyla sınırlı olmayabilir (bölüm 6). | Kod yazımına geçmeden uzman hukuki görüşü al. | 01–03 |
| Yüksek | Bağlantıyı açan herhangi bir ödeyen talebi rezerve edebilir. Rezervasyondan sonra satıcı iptal edemiyor; talep süre sonuna kadar kilitlenir. | Kısa rezervasyon süresi ve terk edilen oturumu serbest bırakma kuralı ekle. | 10 |
| Yüksek | Ödeyen parayı gönderip işlem özetini bildiremezse talep EXPIRED olur, para ise satıcıya gitmiştir. | Alıcı adresine gelen transferleri bağımsız tara, eşleşmeyenleri incelemeye al. | 12, 13 |
| Yüksek | API taslağında satıcının talep listesi ucu yok; oysa web paneli ve mobil geçmiş liste istiyor. | Sayfalamalı `GET /v1/requests` ekle. | 07, 08, 20 |
| Yüksek | Giriş, cüzdan doğrulama, inceleme, bildirim ve hesap silme uçları taslakta yok. | İlgili görevden önce sözleşmeye ekle. | 05, 16, 21, 23 |
| Yüksek | Yönetim paneli yalnız inceleme ekranından ibaret. Satıcılar, işçi durumu, kuyruk, denetim kaydı ve durdurma anahtarı için ekran planlanmamış. | Paneli ilk sprintten kapsama al. | 04, 16, 24 |
| Orta | REVIEW durumundan çıkış yok ve rezervasyon tutulmaya devam ediyor. | Kanıt gerektiren, kayıtlı çözüm adımları tanımla. | 16 |
| Orta | SUBMITTED durumunda hiç bulunamayan işlem sonsuza kadar bekler. | Zaman aşımı ve tekrar sorgu kuralı koy. | 14, 24 |
| Orta | Blok zamanı rezervasyon anından önceyse ödeme incelemeye gider. Sunucu ve zincir saati farkı yanlış inceleme üretebilir. | Küçük ve ölçülmüş bir tolerans belirle. | 13 |

## 3. Rakipler

### Dünya

| Ürün | Ne yapıyor | Fiyat | Kaynak |
|---|---|---|---|
| Coinbase Business | USDC ödeme bağlantısı, fatura, ödeme çıkışı | Tamamlanan bağlantıda %1 | İkincil; resmî sayfa açılamadı |
| Stripe | Ödeme bağlantısı ve faturada stablecoin | %1,5 | Üretici |
| Acctual | Fatura; kart, banka, USDC/USDT; QuickBooks ve Xero | Aylık 0 USD; kart %2,7; banka %1; stablecoin %1 | Üretici; stablecoin oranı arama özetinden |
| PayRequest | Ödeme bağlantısı, fatura, abonelik, Base üzerinde USDC | Ücretsiz planda %2 (en çok 25 €); 5 € ve 20 € aylık planlarda %0 | Üretici |
| NOWPayments | Çok sayıda kripto ile ödeme | %1; ikincil kaynak %0,5 diyor | Üretici, ikincil |
| BitPay | Ödeme, itibari para ile günlük ödeme, QuickBooks dosyası | %1–2 + 25 sent | Üretici |
| Request Network / Finance | Zincir üstü fatura ve otomatik eşleştirme, webhook | Bulunamadı | Üretici belgeleri |
| Rise | Yüklenici ödemesi ve bordro | Yüklenici başına aylık 49 USD | Üretici |
| Paynex (paynexpays.com) | USD/EUR sanal hesap, USDC bakiye, ödeme çıkışı | Çekimde %1 | Üretici |

### Türkiye'deki kullanıcıya hitap edenler

| Ürün | Ne yapıyor | Not |
|---|---|---|
| Cenoa | Yurt dışı ödemeyi alma ve TL'ye çekme, USDC altyapısı | %1'in altında komisyon iddiası tanıtım yazısından |
| Wise | Yurt dışından banka transferi | Türkçe rehberlerde sık önerilen seçenek |
| Payoneer | Pazar yeri ve müşteri ödemesi alma | Çekim ücreti eleştiriliyor (kullanıcı yorumu) |
| xPayr | Türkçe sayfalı, emanetsiz kripto ödeme bağlantısı | %0,5 (kendi beyanı); şirket ülkesi doğrulanmadı |
| Mistket | Türkçe sayfalı USDT ödeme altyapısı | %1,99'dan başlıyor (kendi beyanı); şirket ülkesi doğrulanmadı |

Rakiplerin son 12 aydaki yapay zekâ özellikleri tek tek doğrulanamadı. Genel yön, yazılım ajanlarının USDC ile ödeme yapması (x402). Stripe'ın bu alanda ön izleme sürümü duyurduğu ikincil kaynakta geçiyor.

## 4. Kıyas ve iki liste

### Bizde olup rakip sayfalarında öne çıkmayanlar

Rakiplerin iç işleyişi incelenmedi; "onlarda kesin yok" anlamına gelmez.

- İşlem özetini ödeme kanıtı saymama ve bunu kullanıcıya açıkça gösterme.
- Bir alt birim farkı bile inceleme nedeni yapan katı eşleştirme.
- Aynı müşteriden gelen iki eşit tutarlı işi ayırmaya odaklanma.
- Hiç hesap açmadan denenebilen çevrimdışı simülatör.

### Onlarda olup bizde olmayanlar

Hafta numaraları mevcut plana göredir. 9. hafta ve sonrası öneridir, onay bekler.

| Özellik | Kimde görüldü | Bizde | Hafta |
|---|---|---|---|
| Hesap, satıcı profili | Hepsi | Yok | 2 |
| Paylaşılabilir ödeme bağlantısı ve QR | Coinbase, Stripe, PayRequest | Yok | 2 |
| Talep listesi, arama, filtre | Yaygın; tek tek doğrulanmadı | Yok | 2 |
| Hesapsız ödeme sayfası | Acctual | Yok | 3 |
| Gerçek zincir doğrulaması | Kripto ödeme ürünleri | Yok | İzin sonrası |
| Bildirim | Yaygın; tek tek doğrulanmadı | Yok | 6 |
| Yönetim paneli ve işçi takibi | Dışarıdan görülemez | Yok | 1'den itibaren |
| Kalemli PDF fatura | Acctual, PayRequest, Stripe | Yok | 9 |
| CSV dışa aktarma | PayRequest | Yok | 9 |
| Müşteri kayıtları ve teklif | PayRequest | Yok | 9 |
| API ve webhook | Request, PayRequest, Stripe | Yok | 10 |
| QuickBooks ve Xero | Acctual, BitPay (dosya) | Yok | 10 |
| Kısmi ödeme, iade | Coinbase Payment Acceptance (kısmi iade) | Yok | 11 |
| Tekrarlayan talep ve abonelik | PayRequest, Stripe | Yok | 11 |
| Ek ağlar ve USDT | Stripe (ağlar), Acctual (USDT) | Yok | 12 |
| Kart ve banka ile ödeme | Stripe, Acctual, PayRequest | Yok | 12, sağlayıcı ile |
| Yerel paraya çekme | Cenoa, BitPay | Yok | 12, lisanslı ortakla |
| Ajan ödemeleri (x402) | Coinbase, Stripe | Yok | 13 |

## 5. İsim: PayNexGo önerilmez

Önceki sohbette "birebir aynı isim yok" denmişti. Bu araştırmada da birebir aynı isim çıkmadı, ancak benzer isimler aynı işte:

- **Paynex (Paynex App Inc., ABD)** USDC bakiye ve sınır ötesi ödeme sunuyor.
- **PayNex** App Store'da kripto cüzdanı.
- **paynex.net** kart ve kripto ödeme kabulü tanıtıyor.
- **PAYNEXT** için ABD'de marka başvurusu var (seri no 99630265, sınıf 36 ve 42; ikincil kaynak).

Benzer isim ve benzer hizmet karışıklık riskini artırır. "Go" eki bunu gidermeye yetmeyebilir. Aynı risk paynexa, paynexo, paynexly gibi türevlerde de var.

**Öneri:** Paynex ailesinden domain alma. Setlio veya farklı kökten bir isim seç; TÜRKPATENT, EUIPO, USPTO ve WIPO'da 9, 36 ve 42. sınıfları kontrol ettikten sonra domain al. Setlio'nun marka ve domain durumu bu çalışmada kontrol edilmedi.

## 6. Yasal konular

- **TCMB yönetmeliği (2021), madde 3:** Kripto varlıkların ödemelerde doğrudan veya dolaylı kullanılamayacağını ve bunun için hizmet sunulamayacağını söylüyor. Madde 3'te özne belirtilmiyor. Madde 4 ise ödeme ve elektronik para kuruluşlarına ayrıca kural koyuyor.
- **Bizim için anlamı (yorum):** Parayı tutmamak tek başına yeterli olmayabilir. Türkiye'den yürütülen bir hizmetin yurt dışındaki taraflar için kapsama girip girmediği metinden anlaşılmıyor. Uzman görüşü şart.
- Okunan metin 2021 tarihli ilk hâlidir. İkincil kaynaklar yasağın 2026'da sürdüğünü yazıyor. Güncel metin doğrulanacak.
- SPK kapsamı, MASAK, KVKK, GDPR, MiCA, vergi ve e-Arşiv/e-Fatura: doğrulanacak.
- Uygulama mağazası koşulları `plan/04-Kaynaklar.md` içinde; bu çalışmada yeniden kontrol edilmedi.

## 7. Teknik bulgular

1. **Ödemeyi siparişe bağlama sorunu çözülebilir.** Düz USDC transferi sipariş numarası taşımaz. EIP-3009 imzalı transferde ise 32 baytlık tek kullanımlık bir `nonce` vardır. Base'in Commerce Payments protokolü her ödemeye ayrı bir kimlik (`paymentInfoHash`) üretir. Siparişin bu kimlikle kaydedilmesi, yalnız tutara ve adrese bakmaktan güçlüdür.
2. **Bedeli:** İşlemi zincire gönderen bir taraf gerekir. Protokoldeki emanet (escrow) akışı "parayı tutmuyoruz" anlatımını ve hukuki değerlendirmeyi etkileyebilir. Cüzdan uyumu test ağında denenmeli.
3. **Coinbase Payment Acceptance** kendi kendine açılmıyor. Belgede ekiple kabul süreci ve yaklaşık bir ay yazıyor. İade ve ücret bölüşümü var. Sipariş referansı alanı doğrulanamadı.
4. Coinbase'in yasaklı kullanım sayfası açılamadı; plandaki "önceden yazılı onay" bilgisi yeniden doğrulanamadı.

## 8. Konum ve bekleyen kararlar

**Konum önerisi:** Yurt dışına çalışan uzmanlar için "hangi iş ödendi" sorusunu kanıtla cevaplayan tahsilat takibi. Ücretle yarışmak zor: rakipler %0,5–2 aralığında ve bazı planlarda %0.

| Karar | Öneri | Diğer seçenek |
|---|---|---|
| Hukuki görüş | Kod yazımından önce | Yalnız simülasyonla devam, görüşü paralel al |
| Marka | Paynex dışı bir isim | PayNexGo; uzman marka araştırmasıyla |
| Eşleştirme | EIP-3009 tabanlı deneme | Düz transfer ve daha çok elle inceleme |
| Gelir | Abonelik | Komisyon; sağlayıcı ve hukuk onayı sonrası |
| Yönetim paneli | İlk sprintten | 4. haftada yalnız inceleme ekranı |

Güvenlik için öncelikli kontrol aileleri: AUT, SES, AZ, TOK, WEB, NET. Sunucu kodu olmadığı için henüz denetlenmedi.

## Kaynaklar

Üretici veya resmî (23.12.2026'da okundu):

- [TCMB yönetmeliği, Resmî Gazete 31456](https://www.resmigazete.gov.tr/eskiler/2021/04/20210416-4.htm)
- [Coinbase Payment Acceptance](https://docs.cdp.coinbase.com/payments/payment-acceptance/overview)
- [Base Commerce Payments](https://github.com/base/commerce-payments) ve [ödeme yetkilendirme rehberi](https://docs.base.org/build-on-base/accept-payments/authorize-a-payment)
- [EIP-3009](https://eips.ethereum.org/EIPS/eip-3009)
- [Request Network belgeleri](https://docs.request.network)
- [Stripe fiyatları](https://stripe.com/pricing) · [Acctual fiyatları](https://acctual.com/pricing) · [PayRequest fiyatları](https://payrequest.io/pricing) · [NOWPayments fiyatları](https://nowpayments.io/pricing) · [BitPay fiyatları](https://bitpay.com/pricing) · [Rise fiyatları](https://www.riseworks.io/pricing)
- [Paynex](https://paynexpays.com/) · [paynex.net](https://paynex.net/) · [PayNex, App Store](https://apps.apple.com/us/app/paynex/id1673669675)

Arama özetinden, sayfası ayrıca okunmadı:

- [Coinbase Business incelemesi](https://paymentreview.com/reviews/coinbase-business/)
- [Acctual, serbest çalışan faturası](https://acctual.com/freelancer-invoicing)
- [PAYNEXT marka kaydı](https://gleanmark.com/trademark/uspto-99630265)
- [xPayr](https://xpayr.com/tr) · [Mistket](https://mistket.com/tr)
- [Cenoa tanıtım yazısı](https://techolay.net/?p=44303) · [Yurt dışından para alma rehberi](https://www.karekod.org/blog/yurt-disindan-para-nasil-alinir/) · [Wise ve Payoneer karşılaştırması](https://vergimerkezi.com.tr/wise-payoneer-paypal-vergi-rehberi/)
- [Kripto ile ödeme yönetmeliği, 2026](https://pegahukuk.com/odemelerde-kripto-varliklarin-kullanilmamasi-yonetmeligi-2026/)
- [Stripe ve x402](https://forklog.com/en/stripe-unveils-payments-for-ai-agents-using-usdc-and-x402-protocol/)
