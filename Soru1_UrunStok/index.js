// index.js
// Urun sınıfını test eden ana dosya. Çalıştırmak için: node index.js

const Urun = require("./Urun");

console.log("=== SORU 1: ÜRÜN VE STOK YÖNETİMİ ===\n");

// ---------------- ZORUNLU DENEMELER ----------------

// Kalem ürününü 10 TL fiyat ve 20 stok ile oluştur
const kalem = new Urun("Kalem", 10, 20);
console.log(kalem.bilgi());

// 3 adet satış yap ve satış tutarını yazdır
const tutar = kalem.satisYap(3);
console.log(`Satış tutarı: ${tutar} TL`);

// Satış sonrası stoku göster
console.log(`3 satış sonrası stok: ${kalem.stok}`);

// 5 adet stok ekle ve yeni stoku göster
kalem.stokEkle(5);
console.log(`5 ekleme sonrası stok: ${kalem.stok}`);

// 30 adet satış yapmayı dene (stok 22 olduğu için hata vermeli)
try {
  kalem.satisYap(30);
  console.log("Satış yapıldı.");
} catch (hata) {
  console.log(`Hata: ${hata.message}`);
}

// Hatalı satıştan sonra stokun değişmediğini göster
console.log(`Hatalı satış sonrası stok: ${kalem.stok}`);

// ---------------- EK TESTLER ----------------
console.log("\n--- Ek testler ---");

// Negatif fiyat denemesi
try {
  const urun1 = new Urun("Silgi", -5, 10);
  console.log(urun1.bilgi());
} catch (hata) {
  console.log(`Negatif fiyat denemesi -> Hata: ${hata.message}`);
}

// Negatif stok denemesi
try {
  const urun2 = new Urun("Silgi", 5, -10);
  console.log(urun2.bilgi());
} catch (hata) {
  console.log(`Negatif stok denemesi -> Hata: ${hata.message}`);
}

// 0 adet satış denemesi
try {
  kalem.satisYap(0);
  console.log("0 adet satış yapıldı.");
} catch (hata) {
  console.log(`0 adet satış denemesi -> Hata: ${hata.message}`);
}

// Birden fazla nesnenin stoklarının bağımsız olduğunu göster
console.log("\n--- Nesnelerin bağımsızlığı ---");
const defter = new Urun("Defter", 25, 10);
const silgi = new Urun("Silgi", 5, 10);

defter.satisYap(4);
console.log("Defterden 4 adet satıldı.");
console.log(defter.bilgi());
console.log(silgi.bilgi());
console.log("Defterin stoku azaldı ama silginin stoku değişmedi.");
