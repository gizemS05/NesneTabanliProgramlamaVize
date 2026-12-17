# Nesne Tabanlı Programlama – Vize Ödevi (Node.js)

Bu proje, nesne tabanlı programlama kavramlarını Node.js konsol uygulamalarıyla gösteren iki bağımsız sorudan oluşur.

- **Soru 1 – Ürün ve Stok Yönetimi:** Bir kırtasiye ürününü temsil eden `Urun` sınıfı. Özel alanlar (`#fiyat`, `#stok`), getter'lar, veri doğrulama ve hata yönetimi ile kapsülleme gösterilir.
- **Soru 2 – Çalışan Maaş Hesaplama:** `Calisan` üst sınıfı ve ondan türeyen `TamZamanliCalisan` ile `SaatlikCalisan` sınıfları. Kalıtım, `super`, metot ezme ve çok biçimlilik gösterilir.

## Teknik bilgiler

- Dil: JavaScript
- Ortam: Node.js (konsol uygulaması)
- Modül sistemi: CommonJS (`require` / `module.exports`)
- Harici npm paketi, veritabanı veya web sunucusu kullanılmamıştır.

## Klasör yapısı

```
NesneTabanliProgramlamaVize/
├── Soru1_UrunStok/
│   ├── Urun.js
│   ├── index.js
│   ├── README.md
│   └── ornek-cikti.txt
├── Soru2_CalisanMaas/
│   ├── Calisan.js
│   ├── TamZamanliCalisan.js
│   ├── SaatlikCalisan.js
│   ├── index.js
│   ├── README.md
│   └── ornek-cikti.txt
└── README.md
```

## Nasıl çalıştırılır?

Bilgisayarda Node.js kurulu olmalıdır (`node -v` komutu ile kontrol edilebilir).

Soru 1:

```
cd Soru1_UrunStok
node index.js
```

Soru 2:

```
cd Soru2_CalisanMaas
node index.js
```

Her klasördeki `ornek-cikti.txt` dosyası, programın gerçek çalıştırma çıktısını içerir.

## Kaynak ve yapay zekâ desteği

Bu projenin kod geliştirme, test etme ve açıklama aşamalarında yapay zekâ desteği (Claude) kullanılmıştır. Kodlar ödev şartlarına göre birlikte hazırlanmış, tarafımca çalıştırılıp test edilmiş ve her satırın ne işe yaradığı incelenmiştir. Konu bilgisi için ders notları ve Node.js resmi dokümantasyonundan (https://nodejs.org/docs) yararlanılmıştır.
