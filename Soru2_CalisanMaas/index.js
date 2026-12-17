// index.js
// Çalışan sınıflarını test eden ana dosya. Çalıştırmak için: node index.js

const TamZamanliCalisan = require("./TamZamanliCalisan");
const SaatlikCalisan = require("./SaatlikCalisan");

console.log("=== SORU 2: ÇALIŞAN MAAŞ HESAPLAMA ===\n");

// Çalışanları oluştur ve bir dizide tut
const calisanlar = [
  new TamZamanliCalisan("Ali", 30000),
  new SaatlikCalisan("Ayşe", 80, 200),
];

// Tek döngü: tür kontrolü (if/switch) YOK.
// Her nesne kendi maasHesapla() metodunu çalıştırır (çok biçimlilik).
let toplamMaas = 0;
for (const calisan of calisanlar) {
  console.log(calisan.bilgi());
  toplamMaas += calisan.maasHesapla();
}
console.log(`Toplam maaş: ${toplamMaas} TL`);

// ---------------- EK TESTLER ----------------
// Her test kendi try/catch bloğunda olduğu için
// bir test hata verse bile diğerleri çalışmaya devam eder.
console.log("\n--- Ek testler ---");

// 0 saat çalışan (geçerli olmalı, maaş 0)
try {
  const mehmet = new SaatlikCalisan("Mehmet", 0, 150);
  console.log(`0 saat testi -> ${mehmet.bilgi()}`);
} catch (hata) {
  console.log(`0 saat testi -> Hata: ${hata.message}`);
}

// Negatif saat
try {
  const can = new SaatlikCalisan("Can", -5, 150);
  console.log(can.bilgi());
} catch (hata) {
  console.log(`Negatif saat testi -> Hata: ${hata.message}`);
}

// Boş çalışan adı
try {
  const bos = new TamZamanliCalisan("", 25000);
  console.log(bos.bilgi());
} catch (hata) {
  console.log(`Boş ad testi -> Hata: ${hata.message}`);
}

// Geçersiz aylık maaş
try {
  const veli = new TamZamanliCalisan("Veli", -1000);
  console.log(veli.bilgi());
} catch (hata) {
  console.log(`Geçersiz maaş testi -> Hata: ${hata.message}`);
}

// Geçersiz saat ücreti
try {
  const elif = new SaatlikCalisan("Elif", 40, -50);
  console.log(elif.bilgi());
} catch (hata) {
  console.log(`Geçersiz saat ücreti testi -> Hata: ${hata.message}`);
}

console.log("\nTüm testler tamamlandı.");
