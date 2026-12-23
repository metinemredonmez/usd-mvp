# Geliştirme listesi · Web, iOS ve Android

Her iş için yaklaşık bir odak günü ayır. Her haftada dört iş ve bir gün entegrasyon veya düzeltme payı var. Bu süreler tek geliştirici için tahmindir. İlk hedef yerel simülasyon. Üçüncü taraf onayı ve mağaza incelemesi tahminin dışında. İşleri bitirince kutuları işaretle. Bağımlılık numaraları öncül işin kimliğidir.

## 1. hafta · Ürün ve izinler

İlk müşteri ile iş modelini doğrula.

- [ ] **01 / Satıcı görüşmeleri** · Ürün · Başlangıç
  - Beş bağımsız uzmandan son tahsilatlarını anlatmalarını iste. Gecikme, ücret ve yanlış eşleşme örneklerini kaydet.
  - **Kabul ölçütü** — En az üç kişi aynı sorunu tarif ediyor veya hedef kitle yeniden seçiliyor.

- [ ] **02 / Para akışını çiz** · Ürün · Önce 01
  - Tek bir hizmet bedeli, tek gönderen ve tek alıcı tanımla. Kimseye ait bakiyeyi tutma. İngilizce müşteri ekranını çiz.
  - **Kabul ölçütü** — Satıcıya giden tutar ile ağ ücreti ayrı. Uygulama adına para toplayan adres yok.

- [ ] **03 / Sağlayıcıya başvuru** · Uyum · Önce 02
  - Coinbase’e yazılı kapsam, izin ve kabul şartlarını sor. Kurucu konumunu, kuruluş durumunu ve para akışını doğru açıkla.
  - **Kabul ölçütü** — Başvuru taslağı hazır. Yazılı izin olmadan sağlayıcı devreye girmiyor.

- [ ] **04 / Proje temeli** · Altyapı · Önce 02
  - Web, mobil, API ve ortak tipleri tek depoda aç. Ortamları ayır. Otomatik test ve kod kontrolünü etkinleştir.
  - **Kabul ölçütü** — Temiz kurulumda üç istemci açılıyor. Varsayılan sağlayıcı simülasyon. Canlı ağ seçilemiyor.

## 2. hafta · Hesap ve talep

Talep oluştur, paylaş ve iptal et.

- [ ] **05 / Satıcı hesabı** · API · Önce 04
  - E-posta girişini ve satıcı rolünü kur. Test kimliği ile doğrulanmış deneme adresini bağla. Yönetim rolünü ayır.
  - **Kabul ölçütü** — Başka bir satıcıya ait kayıtlar okunamıyor. Kişisel anahtar saklanmıyor.

- [ ] **06 / Veri modeli** · Veri · Önce 04
  - Satıcı, talep, oturum, kanıt ve bildirim tablolarını kur. Tutarı en küçük birimde ve zamanı UTC olarak sakla.
  - **Kabul ölçütü** — 0,10 USDC tam olarak 100000 birim. Sıfır ve yedi ondalıklı tutar reddediliyor.

- [ ] **07 / Talep API’si** · API · Önce 05, 06
  - Yeni talep ve iptal uçlarını geliştir. İstek anahtarını satıcı ve içerik özetiyle ilişkilendir. Tutarı sonradan değiştirme.
  - **Kabul ölçütü** — Aynı anahtar ve içerik aynı talebi döndürüyor. Farklı içerik 409 üretiyor.

- [ ] **08 / Web paneli** · Web · Önce 07
  - Talep formu, liste, detay ve bağlantı kopyalama ekranlarını yap. QR içine yalnız HTTPS ödeme adresini koy.
  - **Kabul ölçütü** — QR ile bağlantı aynı kayda gidiyor. İptal edilmiş veya süresi dolmuş talep ödenemiyor.

## 3. hafta · Müşteri deneyimi

Kurulum gerektirmeyen web akışını tamamla.

- [ ] **09 / Ödeme sayfası** · Web · Önce 08
  - Mobil tarayıcıda satıcı adını, tutarı, USDC varlığını, test ağını, ücret bilgisini ve son tarihi göster.
  - **Kabul ölçütü** — Uygulama kurulu olmadan açılıyor. Gizli satıcı notu, e-posta ve oturum kimliği görünmüyor.

- [ ] **10 / Ödeyen oturumu** · API · Önce 07
  - Ödeyen kimliğini ve deneme adresini bağla. Aynı ağ, varlık, taraflar ve tutar için tek aktif oturum ayır.
  - **Kabul ölçütü** — İki paralel denemeden yalnız biri rezervasyon alıyor. Diğeri mevcut işlemi kontrol etmeye yönleniyor.

- [ ] **11 / İşlem onayı** · Web · Önce 09, 10
  - Simüle onay, vazgeçme ve yetersiz bakiye akışlarını kur. Ağ ücretini göster. Çift dokunmayı önle.
  - **Kabul ölçütü** — İşlem özeti alınınca durum SUBMITTED oluyor. Yenileme yeni ödeme başlatmıyor.

- [ ] **12 / Bağlantı kaybı** · Web + API · Önce 11
  - Gönderimden sonra çevrimdışı kalma, sayfa yenileme ve uygulamadan geri dönüş durumlarını dene.
  - **Kabul ölçütü** — Kayıp işlem özeti önce uzlaştırılıyor. Sonuç bilinmiyorsa ikinci transfer önerilmiyor.

## 4. hafta · Doğrulama

Tek bir ödemeyi tek bir talebe bağla.

- [ ] **13 / Bağımsız doğrulayıcı** · İşçi · Önce 10, 11
  - Bağımsız test kaynağından olay al. Ağ, sözleşme, gönderen, alıcı, tam tutar ve blok zamanını eşleştir.
  - **Kabul ölçütü** — Eksik kanıt başarı sayılmıyor. Yanlış tutar inceleme kuyruğunda.

- [ ] **14 / Kesinleşme** · İşçi · Önce 13
  - İlk eşleşmede CONFIRMING göster. Kesinleşen kanonik blokla tekrar karşılaştır. Değişen kanıtı ayır.
  - **Kabul ölçütü** — Geciken işlem bekliyor. Kesinleşme öncesi teslim bildirimi çıkmıyor.

- [ ] **15 / Tekil kayıt** · Veri · Önce 14
  - Olay tekilliğini, talep güncellemesini ve bildirim kaydını aynı veritabanı işleminde tamamla.
  - **Kabul ölçütü** — Aynı olay 10 kez işlense de tek tahsilat ve tek mantıksal bildirim oluşuyor.

- [ ] **16 / İnceleme ekranı** · Operasyon · Önce 15
  - Geç, eksik veya fazla ödeme ile tutarsız kanıtları ayır. Operatöre maskeleme ve kayıtlı not ekleme imkânı ver.
  - **Kabul ölçütü** — Operatör para gönderemiyor ve kanıtsız biçimde ödendi işareti veremiyor.

## 5. hafta · iOS ve Android

Tek Expo projesiyle iki işletim sistemini kapsa.

- [ ] **17 / Mobil oturum** · Mobil · Önce 05, 07
  - Expo Router ve ortak API istemcisini kur. Oturum sırrını işletim sisteminin güvenli deposunda tut.
  - **Kabul ölçütü** — İki sistemde giriş, çıkış ve süresi dolmuş oturumdan dönüş çalışıyor.

- [ ] **18 / Mobil talep** · Mobil · Önce 08, 17
  - Tutar, referans, son tarih ve önizlemeyi mobil forma taşı. Virgüllü ondalıkları ortak tipe dönüştür.
  - **Kabul ölçütü** — 0,10 ile 0.10 aynı tutarı oluşturuyor. Çift dokunma tek kayıt üretiyor.

- [ ] **19 / QR ve paylaşım** · Mobil · Önce 18
  - Yerel paylaşım menüsü, bağlantı kopyalama ve QR gösterimini ekle. Ödeme bağlantısını web’de tut.
  - **Kabul ölçütü** — Bir iPhone’dan paylaşılan örneği Android tarayıcı, Android’den paylaşılanı Safari açıyor.

- [ ] **20 / Durum eşitleme** · Mobil · Önce 15, 17
  - Geçmişi, detayları ve ön plana döndüğünde yenilemeyi kur. Son bağlantı zamanını çevrimdışıyken göster.
  - **Kabul ölçütü** — Aynı talep web ve iki mobil istemcide API ile tutarlı görünüyor.

## 6. hafta · Güvenilirlik

Bildirim, izinler ve kayıtları tamamla.

- [ ] **21 / Bildirimler** · API + Mobil · Önce 15, 20
  - İşlem sonrası bildirim için kuyruk kullan. İzin verilmezse uygulama içi geçmişi göster. Kilit ekranında tutarı gizle.
  - **Kabul ölçütü** — Aynı olay tekrarında bildirim çoğalmıyor. Bildirim hatası ödeme kaydını değiştirmiyor.

- [ ] **22 / Güvenli bağlantılar** · Web + Mobil · Önce 19, 21
  - Satıcıya ait detaylar için iOS Universal Links ve Android App Links kur. Oturum yoksa girişten sonra hedefe dön.
  - **Kabul ölçütü** — Yetkisiz satıcı detayı açamıyor. Müşteri ödeme bağlantısı mobil web’de kalıyor.

- [ ] **23 / Erişim ve gizlilik** · Güvenlik · Önce 16, 22
  - Her uçta sahiplik denetimi, hız limiti, destek rolü ve hesap silme akışını ekle. Loglarda özel verileri maskele.
  - **Kabul ölçütü** — Başka kullanıcıya erişim reddediliyor. Anahtar, bağlantı sırrı ve tam adres günlüklerde yok.

- [ ] **24 / Hata kurtarma** · Altyapı · Önce 14, 15
  - Sınırlı tekrar, bekleme, başarısız iş kuyruğu, yedek ve geri yükleme denemesi ekle.
  - **Kabul ölçütü** — İşçi yeniden başladıktan sonra yarım işlemi buluyor. Geri yükleme sonrası olay iki kez sayılmıyor.

## 7. hafta · Kalite ve dağıtım

Pilot paketini doğrula.

- [ ] **25 / Ödeme senaryoları** · Test · Önce 13, 14, 15, 16
  - Başarı, gecikme, tekrar, hatalı ağ, sahte varlık, yanlış alıcı, farklı tutar ve sürenin dolmasını otomatik test et.
  - **Kabul ölçütü** — Yanlış pozitif sıfır. Bekleme ve inceleme durumlarının tamamı kullanıcıya açıklanıyor.

- [ ] **26 / Cihaz testleri** · Test · Önce 19, 20, 22
  - iOS Safari, Android Chrome, masaüstü ve her iki yerel uygulamada paylaşımı, büyük yazıyı ve bağlantı kaybını dene.
  - **Kabul ölçütü** — Her platform için sürüm, ekran kaydı ve sonuç var. Hiçbir kritik hata açık kalmıyor.

- [ ] **27 / Yayın koşulları** · Uyum · Önce 03, 23
  - İşletme ve hedef ülke izinlerini, sağlayıcı yanıtını, geliştirici hesap türünü ve finansal özellik beyanlarını kaydet.
  - **Kabul ölçütü** — Eksik izinler canlı sürümü kapatıyor. Yerel demo bağımsız çalışıyor.

- [ ] **28 / Pilot ölçümü** · Ürün · Önce 23, 25, 26
  - Talep, ilk açılış, onay, doğrulama ve inceleme olaylarını kişisel veri içermeyen kimliklerle ölç.
  - **Kabul ölçütü** — Tekrarlanan açılışlar dönüşümü artırmıyor. Geçersiz denemeler ayrı ölçülüyor.

## 8. hafta · Kapalı pilot

Pilot verisiyle devam kararını ver.

- [ ] **29 / Deneme grubunu kur** · Ürün · Önce 27, 28
  - Beş hizmet sağlayıcıyla toplam 20 geçerli simüle ödeme denemesi planla. Hata senaryolarını ayrı yürüt.
  - **Kabul ölçütü** — Katılımcılar gerçek varlık kullanılmadığını anlıyor. Her oturumun tekil kayıt numarası var.

- [ ] **30 / Pilot ve görüşme** · Ürün · Önce 29
  - Testleri yardımsız yaptır. Görev süresi, hata ve vazgeçme nedenini kaydet. Tekrar kullanımını gözle.
  - **Kabul ölçütü** — 18 başarılı akış ve en az 3 satıcının tekrar kullanım hedefi ayrı ölçülüyor.

- [ ] **31 / Düzeltme ve tekrar** · Tüm ekip · Önce 24, 30
  - En sık takılma noktasını düzelt. Yanlış tahsilat, çift kayıt ve yetkisiz erişim kontrollerini yeniden çalıştır.
  - **Kabul ölçütü** — Tüm kritik kontroller yeşil. Önceki hata, tekrarlanabilir testle korunuyor.

- [ ] **32 / Devam kararı** · Ürün · Önce 27, 31
  - Tekrar kullanımı ve ödeme isteğini incele. İzinler uygunsa test ağına, değilse simülasyon iyileştirmesine geç.
  - **Kabul ölçütü** — Sonraki adım ve sorumlusu kayıtlı. Gerçek para kullanımı kapalı kalıyor.

## Pilot sonrasındaki ayrı işler

- [ ] Yazılı uygunluk varsa kullanıcı kontrollü cüzdanla Base Sepolia deneyi yap ve işlem ücretini ölç.
- [ ] Doğrudan cüzdan transferi ve kurumsal Payment Acceptance modellerini ayrı ayrı değerlendir.
- [ ] İşlem komisyonu için hizmet sağlayıcının desteklediği ücret paylaşımını ve sözleşmeyi doğrula.
- [ ] Ülke bazında şirket, lisans, müşteri doğrulama, yaptırım, gizlilik ve mağaza yükümlülüklerini kapat.
- [ ] Gerçek fonlardan önce bağımsız teknik inceleme, sınırlı pilot, olay müdahalesi ve durdurma provası yap.
