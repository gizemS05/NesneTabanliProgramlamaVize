// SaatlikCalisan.js
// Çalıştığı saat kadar ücret alan çalışan. Calisan sınıfından türetilir.

const Calisan = require("./Calisan");

class SaatlikCalisan extends Calisan {
  constructor(ad, saat, saatUcreti) {
    super(ad); // Üst sınıfın constructor'ı çalışır

    // Saat negatif olmayan, sonlu bir sayı olmalı (0 geçerli)
    if (typeof saat !== "number" || !Number.isFinite(saat) || saat < 0) {
      throw new Error("Çalışma saati negatif olmayan, sonlu bir sayı olmalıdır.");
    }

    // Saat ücreti negatif olmayan, sonlu bir sayı olmalı
    if (typeof saatUcreti !== "number" || !Number.isFinite(saatUcreti) || saatUcreti < 0) {
      throw new Error("Saat ücreti negatif olmayan, sonlu bir sayı olmalıdır.");
    }

    this.saat = saat;
    this.saatUcreti = saatUcreti;
  }

  // Üst sınıftaki maasHesapla() metodunu ezer (override)
  maasHesapla() {
    return this.saat * this.saatUcreti;
  }
}

module.exports = SaatlikCalisan;
