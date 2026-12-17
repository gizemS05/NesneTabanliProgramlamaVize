# Soru 2 – Çalışan Maaş Hesaplama

## Projenin amacı

Farklı çalışan türlerinin (tam zamanlı ve saatlik) maaşlarını kalıtım, `super`, metot ezme ve çok biçimlilik kavramlarını kullanarak hesaplamak.

## Kullanılan dosyalar

| Dosya | Görevi |
|---|---|
| `Calisan.js` | Üst sınıf. Ad kontrolü, varsayılan olarak 0 döndüren `maasHesapla()` ve `bilgi()` metotları. |
| `TamZamanliCalisan.js` | `Calisan`'dan türer; maaş = aylık maaş. |
| `SaatlikCalisan.js` | `Calisan`'dan türer; maaş = saat × saat ücreti. |
| `index.js` | Çalışanları oluşturur, tek döngüde maaşları ve toplamı yazdırır, ek testleri çalıştırır. |
| `ornek-cikti.txt` | `node index.js` komutunun gerçek konsol çıktısı. |
| `README.md` | Bu açıklama dosyası. |

## Nasıl çalıştırılır?

```
cd Soru2_CalisanMaas
node index.js
```

## super, overriding ve çok biçimlilik

`super`, alt sınıfın içinden üst sınıfın constructor'ını çağırmaya yarar. Örneğin `TamZamanliCalisan` constructor'ındaki `super(ad)` satırı, ad kontrolünü `Calisan` sınıfına yaptırır ve `this.ad` alanını oluşturur. Overriding (metot ezme), üst sınıftaki bir metodu alt sınıfta aynı isimle yeniden yazmaktır. `Calisan` sınıfındaki `maasHesapla()` 0 döndürürken, `SaatlikCalisan` içindeki `maasHesapla()` bu metodu ezerek `this.saat * this.saatUcreti` sonucunu döndürür. Çok biçimlilik, aynı metot çağrısının nesnenin türüne göre farklı sonuç vermesidir. `index.js` dosyasındaki döngüde hiçbir `if` veya `switch` kullanılmadan her nesne için `calisan.maasHesapla()` çağrılır. Ali için 30000 TL, Ayşe için 16000 TL sonucu gelir, çünkü her nesne kendi sınıfındaki metodu çalıştırır.
