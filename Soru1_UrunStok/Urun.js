// Urun.js
// Bir kırtasiyedeki ürünü temsil eden sınıf.

class Urun {
  // Özel (private) alanlar: sınıfın dışından doğrudan erişilemez.
  #fiyat;
  #stok;

  constructor(ad, fiyat, stok) {
    // 1) Ürün adı boş olmayan bir metin olmalı
    if (typeof ad !== "string" || ad.trim() === "") {
      throw new Error("Ürün adı boş olmayan bir metin olmalıdır.");
    }

    // 2) Fiyat pozitif ve sonlu bir sayı olmalı
    if (typeof fiyat !== "number" || !Number.isFinite(fiyat) || fiyat <= 0) {
      throw new Error("Fiyat pozitif ve sonlu bir sayı olmalıdır.");
    }

    // 3) Stok sıfır veya pozitif tam sayı olmalı
    if (!Number.isInteger(stok) || stok < 0) {
      throw new Error("Stok sıfır veya pozitif bir tam sayı olmalıdır.");
    }

    this.ad = ad.trim(); // normal (açık) alan
    this.#fiyat = fiyat; // özel alan
    this.#stok = stok;   // özel alan
  }

  // Getter: dışarıdan urun.fiyat şeklinde okunur ama değiştirilemez
  get fiyat() {
    return this.#fiyat;
  }

  get stok() {
    return this.#stok;
  }

  // Stoka pozitif tam sayı kadar ürün ekler
  stokEkle(adet) {
    if (!Number.isInteger(adet) || adet <= 0) {
      throw new Error("Eklenecek adet pozitif bir tam sayı olmalıdır.");
    }
    this.#stok += adet;
  }

  // Satış yapar ve satış tutarını döndürür
  satisYap(adet) {
    if (!Number.isInteger(adet) || adet <= 0) {
      throw new Error("Satış adedi pozitif bir tam sayı olmalıdır.");
    }
    if (adet > this.#stok) {
      // Kontrol stok değiştirilmeden ÖNCE yapılır,
      // böylece başarısız satışta stok aynı kalır.
      throw new Error(
        `Yetersiz stok! İstenen: ${adet}, mevcut stok: ${this.#stok}`
      );
    }
    this.#stok -= adet;
    return adet * this.#fiyat;
  }

  // Ürün bilgisini metin olarak döndürür
  bilgi() {
    return `Ürün: ${this.ad} | Fiyat: ${this.#fiyat} TL | Stok: ${this.#stok}`;
  }
}

module.exports = Urun;
