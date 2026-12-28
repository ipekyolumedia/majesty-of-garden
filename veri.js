/* Majesty Of Garden: değişebilecek tüm bilgiler bu dosyada.
   Fiyatları gizlemek için: fiyatGoster: false  (kartlar, tablo ve yaklaşık tutar birlikte gizlenir) */
window.MAJESTY = {
  telefon: "905354975286",
  fiyatGoster: true,
  fiyatTarihi: "28 Aralık 2026",
  kdv: 0.20,

  alanlar: {
    bahce: { ad: "Majesty Bahçe", min: 50, yemekli: 1200, kokteyl: 1500 },
    salon: { ad: "Majesty Salon", min: 20, yemekli: 350, kokteyl: 350 }
  },

  /* Kişi başı, hafta sonu, KDV hariç başlangıç fiyatı */
  menuler: {
    yemekli: { ad: "Yemekli", fiyat: 900 },
    kokteyl: { ad: "Kokteyl", fiyat: 700 }
  },

  /* 100 kişiye kadar sabit, üzeri kişi başı, KDV hariç */
  nisanDahilKisi: 100,
  nisan: {
    ekonomi: { ad: "Ekonomi", fiyat: 75000, ek: 750 },
    gold: { ad: "Gold", fiyat: 100000, ek: 1000 },
    premium: { ad: "Premium", fiyat: 130000, ek: 1300 }
  }
};
