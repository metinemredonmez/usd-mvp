# CLAUDE.md

USDC ödeme talebi MVP'si. Bugün depoda çevrimdışı simülatör, bellek içi ödeme kuralları, testleri ve plan belgeleri var. Sunucu, veritabanı, web, mobil ve yönetim paneli henüz yok. Kurulum için `README.md` dosyasına bak.

## GITHUB ÇALIŞMA KURALLARI

- Projenin aslı GitHub'dadır (https://github.com/metinemredonmez/usd-mvp), lokal klasör geçici kopyadır.
- Yeni çekildiyse README'ye göre kur, eksik .env ve sertifikaların adını söyle, değerini sohbete yazdırma.
- İşe `git fetch` ile başla, güncel main'den ayrı branch aç.
- Bitince test ve build, commit, push, PR. Hepsi geçerse main'e merge et. Kalırsa merge etme, kullanıcıya söyle.
- Yarım kalan işi de ayrı branch'e pushla. Oturum sonunda pushlanmamış iş bırakma.
- Yeni PDF ve dokümanları da pushla. Sırları asla commitleme.
- Force push yok. Lokal klasörü sadece kullanıcı siler.
- Kullanıcı "silme kontrolü" derse: GitHub'da olmayan bir şey var mı bak, SİLEBİLİRSİN veya SİLME: sebep yaz.

Depo herkese açıktır. Sözleşme, fatura, kimlik gibi özel bir belge eklenecekse pushlamadan önce kullanıcıya sor.
