# Soru 1 – Ürün ve Stok Yönetimi

## Projenin amacı

Bir kırtasiyedeki ürünleri temsil eden `Urun` sınıfını oluşturmak; ürünün fiyat ve stok bilgisini güvenli şekilde saklamak, stok eklemek ve satış yapmak.

## Kullanılan dosyalar

| Dosya | Görevi |
|---|---|
| `Urun.js` | `Urun` sınıfını tanımlar ve `module.exports` ile dışa aktarır. |
| `index.js` | `Urun` sınıfını `require` ile alır; zorunlu denemeleri ve ek testleri çalıştırır. |
| `ornek-cikti.txt` | `node index.js` komutunun gerçek konsol çıktısı. |
| `README.md` | Bu açıklama dosyası. |

## Nasıl çalıştırılır?

```
cd Soru1_UrunStok
node index.js
```

## Kapsülleme ve nesnelerin bağımsızlığı

Kapsülleme sayesinde fiyat ve stok bilgileri `#fiyat` ve `#stok` özel alanlarında saklanır ve sınıfın dışından doğrudan değiştirilemez. Bu bilgiler dışarıdan yalnızca getter ile okunabilir, değiştirmek için ise kontrol içeren `stokEkle()` ve `satisYap()` metotları kullanılmak zorundadır. Böylece stok hiçbir zaman negatif ya da geçersiz bir değere düşmez. Her `new Urun(...)` çağrısı bellekte kendi özel alanlarına sahip yeni bir nesne oluşturur. Bu yüzden `defter` nesnesinden satış yapıldığında yalnızca defterin stoku azalır, `silgi` nesnesinin stoku değişmez.
