// TamZamanliCalisan.js
// Aylık sabit maaş alan çalışan. Calisan sınıfından türetilir.

const Calisan = require("./Calisan");

class TamZamanliCalisan extends Calisan {
  constructor(ad, aylikMaas) {
    super(ad); // Üst sınıfın constructor'ı çalışır, ad kontrolü orada yapılır

    // Aylık maaş pozitif ve sonlu bir sayı olmalı
    if (typeof aylikMaas !== "number" || !Number.isFinite(aylikMaas) || aylikMaas <= 0) {
      throw new Error("Aylık maaş pozitif ve sonlu bir sayı olmalıdır.");
    }
    this.aylikMaas = aylikMaas;
  }

  // Üst sınıftaki maasHesapla() metodunu ezer (override)
  maasHesapla() {
    return this.aylikMaas;
  }
}

module.exports = TamZamanliCalisan;
