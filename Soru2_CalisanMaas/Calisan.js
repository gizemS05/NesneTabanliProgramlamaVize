// Calisan.js
// Bütün çalışan türlerinin ortak özelliklerini taşıyan ÜST sınıf.

class Calisan {
  constructor(ad) {
    // Çalışan adı boş olmayan bir metin olmalı
    if (typeof ad !== "string" || ad.trim() === "") {
      throw new Error("Çalışan adı boş olamaz.");
    }
    this.ad = ad;
  }

  // Başlangıçta 0 döndürür. Alt sınıflar bu metodu ezecek (override).
  maasHesapla() {
    return 0;
  }

  // this.maasHesapla() hangi nesnede çağrılırsa o nesnenin metodu çalışır.
  bilgi() {
    return `${this.ad}: ${this.maasHesapla()} TL`;
  }
}

module.exports = Calisan;
