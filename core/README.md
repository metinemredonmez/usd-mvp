# Ödeme talebi için çevrimdışı örnek

Bu dizin ödeme durumlarını ve örnek transfer kayıtlarını eşleştirmeyi gösterir. Ağ isteği, özel anahtar, cüzdan, imza, RPC, Coinbase entegrasyonu ve gerçek para hareketi içermez. Testteki tüm adresler ve kayıtlar uydurmadır.

Node.js 24 ile, bu dizinden çalıştırın.

```sh
node --test payment.test.mjs
```

Bağımlılık kurulumu gerekmez. Örnek işlem dizisini görmek için test dosyasındaki `submitted()` ve ardından `book.observe()` çağrılarını izleyin.

## Model

1. `new PaymentBook(testToken)` tek bir test token adresini sabitler. Ağ kodu 84532 olarak modellenir. Gerçek sözleşme adresi pakette yoktur.
2. `create` tutarı ondalık metinden altı basamaklı en küçük birime dönüştürür. Örneğin `'1.25'` için sonuç `1250000n` olur. JSON sınırında bu tamsayıyı metinle taşıyın. Talebin alıcısı, tutarı ve bitiş zamanı değiştirilemez.
3. `reserve` bir oturumu tek bir ödeyen adresine bağlar. Aynı ağ, token, ödeyen, alıcı ve tutar birleşimiyle eşzamanlı ikinci rezervasyona izin vermez. Adres sahipliği ve kimlik kontrolünü çağıran katmanın yaptığı varsayılır. Bu örnekte oturum kimliği bir referanstır.
4. `submit` aynı oturumun işlem özetini alır. Talep `OPEN` durumundan `SUBMITTED` durumuna geçer.
5. `observe` yalnızca bağımsız doğrulama işçisinin ürettiği varsayılan kaydı işler. İşlem makbuzu başarılı olmalı, Transfer olayı doğru ağ, işlem özeti, sözleşme, gönderen, alıcı ve tam tutarla eşleşmelidir. Kesinleşmesi beklenen kayıt `CONFIRMING`, kesinleşmiş kayıt `PAID` olur. İlk gözlem zaten kesinleşmişse doğrudan `PAID` mümkündür.

## İstisnalar

- Ağ kodu, işlem özeti ve günlük sırası birlikte olay kimliğidir. Aynı kesinleşmiş kayıt tekrar geldiğinde aynı sonuç döner. Farklı talebin aynı olayı kullanması incelemeye gider.
- Saatler tam Unix saniyesi olarak ilerler. Her yazma işleminde veya `tick` çağrısında süresi dolmuş açık talepler `EXPIRED` olur. `get` son kaydedilen durumu döndürür. Oturum açılmadan önce `cancel` ile `CANCELLED` mümkündür.
- Süre dolmadan işlem özeti alınmışsa belirleyici olan blok zamanıdır. Rezervasyon anı dahil, bitiş anı hariç tutulur. Zamanında gerçekleşen bir transfer geç kesinleşebilir.
- Başarısız işlem, süre dışı transfer, değişen kanıt veya uyuşmayan ödeme ayrıntıları `REVIEW` oluşturur. Eksik veya ilgisiz kanıt hata verir. İncelemedeki talepler rezervasyonu korur. Otomatik iade, yeniden açma ve teslimat yapılmaz.

## Gerçek entegrasyondan önce

Bu örnek bellekte ve tek süreçte çalışır. Yeniden başlatmada tüm kayıtlar kaybolur. Üretim tasarımında kalıcı benzersizlik kısıtları, atomik durum güncellemesi, tek seferlik teslimat kaydı, yetki kontrolü ve denetim izi gerekir. Bekleyen, terk edilen veya geç fark edilen transferler için zaman aşımı, tekrar sorgu ve elle mutabakat süreci tasarlayın.

İstemciden gelen makbuz, gönderen adresi veya kesinleşme bayrağına güvenmeyin. İşçi ağ kimliğini, sözleşmeyi, makbuzun geçerliliğini, olay dizisini ve zincirde kesinleşmeyi kendisi kontrol etmelidir. Bu örnekte her transfer için tek ilgili olay varsayılır. Birden çok olası eşleşmeyi incelemeye ayırın. Standart token transferi talep numarası taşımaz. Eşzamanlı oturum sınırlaması tek başına her transferin hangi siparişe ait olduğunu kanıtlamaz. Canlı kullanım öncesinde siparişe özgü bağlama yöntemi ve sağlayıcı uygunluğu ayrıca doğrulanmalıdır.
