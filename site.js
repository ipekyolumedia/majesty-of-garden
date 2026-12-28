(() => {
"use strict";
const V = window.MAJESTY, $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
const sakin = matchMedia("(prefers-reduced-motion: reduce)").matches, mobil = matchMedia("(max-width: 760px)");
const tl = n => "₺" + Math.round(n).toLocaleString("tr-TR");
const kacis = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* Üst menü ve mobil çubuk */
const ust = $("#ust"), cubuk = $("#cubuk");
let formda = false;
const kaydir = () => { ust.classList.toggle("dolu", scrollY > 60); cubuk.classList.toggle("acik", scrollY > innerHeight * .8 && !formda); };
addEventListener("scroll", kaydir, { passive: true });
new IntersectionObserver(e => { formda = e[0].isIntersecting; kaydir(); }, { rootMargin: "-20% 0px" }).observe($("#tarih"));
kaydir();
$$("[data-wa]").forEach(a => a.href = `https://wa.me/${V.telefon}?text=${encodeURIComponent("Merhaba, Majesty Of Garden için bilgi almak istiyorum.")}`);
$$("[data-tel]").forEach(a => a.href = "tel:+" + V.telefon);

/* Mekân gezintisi: konumlar fotoğrafın yüzdesi */
const GEZI = {
  bahce: { olcu: [["Alan", "2000 m² açık"], ["Yemekli", "1200 kişi"], ["Kokteyl", "1500 kişi"]], kareler: [
    { ad: "Gündüz", img: "gunduz", alt: "Gündüz bahçede yaldızlı koltuklar ve beyaz örtülü gelin damat masası", bak: 57, n: [[57, 40, "Gelin damat masası, çiçek ve şamdan düzeniyle hazır"], [17, 46, "Yağmur yağarsa hemen yandaki kapalı salona geçilir"]] },
    { ad: "Akşam", img: "aksam", alt: "Gün batımında gelin damat masası, mumlar ve çiçekler", bak: 50, n: [[66, 10, "Işık zinciri ve akşam ışıklandırması pakete dahil"], [83, 66, "Masa çiçeği ve şamdanlar pakete dahil"], [37, 42, "Bu koltuklar sizin"]] },
    { ad: "Gece", img: "gece", alt: "Gece yukarıdan bahçe, beyaz masalar ve ışıklı merdivenler", bak: 52, n: [[62, 23, "Işıklı merdivenler"], [29, 35, "Dans pisti, bahçenin ortasında"], [62, 54, "Yemekli 1200, kokteyl 1500 kişi"]] }] },
  salon: { olcu: [["Alan", "1000 m² kapalı"], ["Davetli", "20–350 kişi"], ["Düzen", "Kolonsuz"]], kareler: [
    { ad: "Giriş", img: "giris", alt: "Sarmaşıklı kapıdan görünen beyaz masalı salon", bak: 50, n: [[84, 48, "Salona sarmaşıklı kapıdan girilir"], [50, 49, "Sarkan ampuller, sahnenin arkasında"]] },
    { ad: "Salon", img: "salon", alt: "Ahşap zeminli beyaz salon ve yuvarlak masalar", bak: 62, n: [[60, 25, "Kolonsuz, 1000 m²"], [82, 58, "350 kişiye kadar"]] },
    { ad: "Masa", img: "masa", alt: "Beyaz güller ve işlemeli tabaklarla hazırlanmış masa", bak: 50, n: [[52, 80, "Masa düzeni ve süsleme pakete dahil"], [50, 27, "Düğünden önce 2 kişilik menü tadımı yapılabilir"]] },
    { ad: "İsteme", img: "isteme", alt: "Çiçekli şömine önünde iki beyaz koltuk", bak: 55, n: [[52, 18, "İsteme alanı, salonun kendi köşesi"], [38, 36, "Fotoğraflar için hazır ışık"]] }] }
};
const ic = $("#geziIc"), kay = $("#geziKay"), not = $("#geziNot"), anlar = $("#anlar");
let alanNo = "bahce";
function kare(i) {
  const k = GEZI[alanNo].kareler[i];
  $$("button", anlar).forEach((b, j) => b.setAttribute("aria-pressed", j === i));
  const im = new Image(); im.alt = k.alt; im.className = "gir"; im.decoding = "async";
  im.srcset = `img/${k.img}-s.webp 800w, img/${k.img}.webp 1600w`; im.sizes = "(max-width: 760px) 84svh, 66vw"; im.src = `img/${k.img}.webp`;
  $$(".nokta", ic).forEach(n => n.remove());
  const eski = $$("img", ic); ic.append(im);
  const temizle = () => setTimeout(() => eski.forEach(e => e.remove()), 950);
  im.complete ? temizle() : (im.onload = im.onerror = temizle);
  k.n.forEach(([x, y, yazi]) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "nokta"; b.style.left = x + "%"; b.style.top = y + "%";
    b.setAttribute("aria-label", yazi); b.setAttribute("aria-expanded", "false");
    b.onclick = () => { $$(".nokta", ic).forEach(o => o.setAttribute("aria-expanded", o === b)); not.textContent = yazi; };
    ic.append(b);
  });
  not.textContent = mobil.matches ? "Kaydırın, ışıklı noktalara dokunun" : "Işıklı noktalara dokunun";
  kay.scrollLeft = (kay.scrollWidth * k.bak / 100) - kay.clientWidth / 2;
}
function alan(a) {
  alanNo = a;
  $$("[data-alan]").forEach(b => b.setAttribute("aria-pressed", b.dataset.alan === a));
  $("#olcu").innerHTML = GEZI[a].olcu.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join("");
  anlar.innerHTML = GEZI[a].kareler.map(k => `<button type="button"><img src="img/${k.img}-s.webp" alt="" width="800" height="600" loading="lazy">${k.ad}</button>`).join("");
  $$("button", anlar).forEach((b, i) => b.onclick = () => kare(i));
  kare(0);
}
$$("[data-alan]").forEach(b => b.onclick = () => alan(b.dataset.alan));
alan("bahce");

/* Film: masaüstünde görününce sessiz oynar, mobilde yalnızca dokununca iner */
const v = $("#filmV"), oy = $("#oynat"), oyYazi = $("span", oy);
let elle = false;
const oynatDur = () => { elle = true; v.paused ? v.play().catch(() => {}) : v.pause(); };
oy.onclick = v.onclick = oynatDur;
v.onplay = () => oyYazi.textContent = "Durdur"; v.onpause = () => oyYazi.textContent = "Filmi izle";
const veriAz = navigator.connection && navigator.connection.saveData;
new IntersectionObserver(e => {
  if (!e[0].isIntersecting) { if (!v.paused) { v.pause(); elle = false; } }
  else if (!elle && !sakin && !mobil.matches && !veriAz) v.play().catch(() => {});
}, { threshold: .35 }).observe(v);

/* Paketler */
const F = V.fiyatGoster;
$$("[data-fiyat]").forEach(e => {
  const k = e.dataset.fiyat, m = V.menuler[k], n = V.nisan[k];
  if (!F) { e.remove(); return; }
  e.innerHTML = m ? `${tl(m.fiyat)}<small>kişi başı, hafta sonu, başlangıç</small>` : tl(n.fiyat);
});
const SATIR = [["Nişan masası, arka fon, çiçek", 1, 1, 1], ["Yüzük tepsisi, ikram, DJ", 1, 1, 1], ["Fotoğraf ve video", 0, 1, 1], ["Karşılama panosu", 0, 1, 1], ["Hostes ve nedime", 0, 1, 1], ["Plato çekimi ve albüm", 0, 0, 1], ["Drone çekimi", 0, 0, 1], ["Anı köşesi, gelin yolu", 0, 0, 1], ["Nişan hediyelikleri", 0, 0, 1], ["Organizasyon koordinatörü", 0, 0, 1]];
$("#nisanGovde").innerHTML = SATIR.map(([ad, ...d]) => `<tr><th scope="row">${ad}</th>${d.map(x => `<td><span class="${x ? "var" : "yok"}"></span><span class="sr">${x ? "Var" : "Yok"}</span></td>`).join("")}</tr>`).join("")
  + (F ? `<tr><th scope="row">${V.nisanDahilKisi} kişiden sonra, kişi başı</th>${Object.values(V.nisan).map(n => `<td>${tl(n.ek)}</td>`).join("")}</tr>` : "");
$("#fiyatNot").textContent = F ? `${V.fiyatTarihi} itibarıyla başlangıç fiyatlarıdır, KDV hariçtir ve mekân teyit eder. Nişan fiyatları ${V.nisanDahilKisi} kişiye kadardır.` : "Güncel fiyat için tarihinizi sorun.";

/* Rezervasyon talebi: bilgiler yalnızca bellekte */
const TUR = { dugun: "Düğün", nikah: "Nikâh", nisan: "Nişan", kina: "Kına", isteme: "İsteme", davet: "Özel davet" };
const D = { tur: "", tarih: "", tarih2: "", kisi: 150, alan: "", paket: "", ad: "", tel: "", not: "" };
const SON = 6; let a = 0;
const kutu = $("#adim"), hata = $("#hata"), geri = $("#geri"), ileri = $("#ileri");
const nisanMi = () => D.tur === "nisan" || D.tur === "isteme";
const gunAd = s => new Date(s + "T12:00").toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", weekday: "long" });
const bugun = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
const sigar = (al, menu) => { const x = V.alanlar[al]; return D.kisi >= x.min && D.kisi <= (menu === "yemekli" ? x.yemekli : x.kokteyl); };
function oneri() { const b = sigar("bahce"), s = sigar("salon"); if (b && s) { const ay = D.tarih ? +D.tarih.slice(5, 7) : 6; return ay >= 5 && ay <= 9 ? "bahce" : "salon"; } return b ? "bahce" : "salon"; }
const menuOlur = m => D.alan && D.alan !== "kararsiz" ? sigar(D.alan, m) : sigar("bahce", m) || sigar("salon", m);
function duzelt() {
  if (D.alan && D.alan !== "kararsiz" && !sigar(D.alan)) D.alan = "";
  const gecerli = nisanMi() ? V.nisan : V.menuler;
  if (D.paket && D.paket !== "kararsiz" && (!gecerli[D.paket] || (V.menuler[D.paket] && !menuOlur(D.paket)))) D.paket = "";
}
function tutar() {
  if (!F || !D.paket || D.paket === "kararsiz") return null;
  let ara, satir;
  if (D.tur === "dugun") { const m = V.menuler[D.paket]; ara = D.kisi * m.fiyat; satir = `${D.kisi} kişi × ${tl(m.fiyat)}`; }
  else if (nisanMi()) { const n = V.nisan[D.paket], e = Math.max(0, D.kisi - V.nisanDahilKisi); ara = n.fiyat + e * n.ek; satir = `${n.ad} paket` + (e ? ` + ${e} kişi × ${tl(n.ek)}` : ""); }
  else return null;
  const kdv = ara * V.kdv; return { ara, kdv, top: ara + kdv, satir };
}
const paketAd = () => D.paket === "kararsiz" ? "Mekân önersin" : nisanMi() ? V.nisan[D.paket].ad + " nişan paketi" : V.menuler[D.paket].ad;
const alanAd = () => D.alan === "kararsiz" ? "Mekân önersin" : V.alanlar[D.alan].ad;
const rad = (ad, deger, b, s = "", kapali = false, on = false) => `<label><input type="radio" name="${ad}" value="${deger}" ${D[ad] === deger ? "checked" : ""} ${kapali ? "disabled" : ""}><b>${b}</b>${s ? `<small${on ? ' class="oneri"' : ""}>${s}</small>` : ""}</label>`;
const grup = (soru, icerik, alt = "") => `<fieldset><legend tabindex="-1">${soru}</legend><div class="secenek">${icerik}</div>${alt ? `<p class="ipucu">${alt}</p>` : ""}</fieldset>`;

const ADIM = [
  () => grup("Neyi kutluyoruz?", Object.entries(TUR).map(([k, t]) => rad("tur", k, t)).join("")),
  () => `<h3 class="soru" tabindex="-1">Hangi gün?</h3><div class="ikili"><label class="alan"><span>Tarih</span><input type="date" name="tarih" min="${bugun()}" value="${D.tarih}"></label><label class="alan"><span>Alternatif (isteğe bağlı)</span><input type="date" name="tarih2" min="${bugun()}" value="${D.tarih2}"></label></div><p class="ipucu">Tarih, mekân onaylayınca kesinleşir.</p>`,
  () => `<h3 class="soru" tabindex="-1">Kaç kişi?</h3><div class="kisi"><button type="button" data-art="-10" aria-label="10 azalt">−</button><input type="number" name="kisi" inputmode="numeric" min="20" max="1500" value="${D.kisi}" aria-label="Kişi sayısı"><button type="button" data-art="10" aria-label="10 artır">+</button></div><div class="hizli">${[50, 100, 200, 350, 600, 1000].map(n => `<button type="button" data-kisi="${n}">${n}</button>`).join("")}</div><p class="ipucu">20 ile 1500 arası. Yaklaşık olması yeterli.</p>`,
  () => { const o = oneri(); const s = k => { const x = V.alanlar[k]; return !sigar(k) ? (D.kisi < x.min ? `En az ${x.min} kişi` : `En fazla ${x.kokteyl} kişi`) : k === o ? "Size önerimiz" : "Uygun"; };
    return grup("Nerede?", rad("alan", "bahce", "Bahçe", s("bahce"), !sigar("bahce"), o === "bahce") + rad("alan", "salon", "Salon", s("salon"), !sigar("salon"), o === "salon") + rad("alan", "kararsiz", "Kararsızım", "Mekân önersin"), `${D.kisi} kişiye${D.tarih && sigar("bahce") && sigar("salon") ? " ve mevsime" : ""} göre.` + (D.kisi > V.alanlar.salon.kokteyl ? " Bu sayı salonu aşıyor, yağmur planını mekânla konuşun." : "")); },
  () => nisanMi()
    ? grup("Hangi paket?", Object.entries(V.nisan).map(([k, n]) => rad("paket", k, n.ad, F ? tl(n.fiyat) + " + KDV" : "")).join("") + rad("paket", "kararsiz", "Kararsızım", "Mekân önersin"))
    : grup("Hangi menü?", Object.entries(V.menuler).map(([k, m]) => { const u = menuOlur(k); return rad("paket", k, m.ad, !u ? "Bu kişi sayısına uygun değil" : F && D.tur === "dugun" ? `Kişi başı ${tl(m.fiyat)} + KDV` : "", !u); }).join("") + rad("paket", "kararsiz", "Kararsızım", "Mekân önersin")),
  () => `<h3 class="soru" tabindex="-1">Size nasıl ulaşalım?</h3><label class="alan"><span>Ad soyad</span><input name="ad" autocomplete="name" maxlength="80" value="${kacis(D.ad)}"></label><label class="alan"><span>Telefon</span><input name="tel" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" placeholder="05xx xxx xx xx" value="${kacis(D.tel)}"></label><label class="alan"><span>Not (isteğe bağlı)</span><textarea name="not" rows="2" maxlength="300">${kacis(D.not)}</textarea></label>`,
  () => { const t = tutar(), gun = new Date(D.tarih + "T12:00").getDay(), ici = gun > 0 && gun < 6;
    const s = [["Etkinlik", TUR[D.tur]], ["Tarih", gunAd(D.tarih)], ...(D.tarih2 ? [["Alternatif", gunAd(D.tarih2)]] : []), ["Kişi", D.kisi], ["Alan", alanAd()], [nisanMi() ? "Paket" : "Menü", paketAd()], ["Ad", D.ad], ["Telefon", D.tel], ...(D.not ? [["Not", D.not]] : [])];
    return `<h3 class="soru" tabindex="-1">Talebiniz hazır</h3><dl class="ozet">${s.map(([k, d]) => `<div><dt>${k}</dt><dd>${kacis(d)}</dd></div>`).join("")}</dl>`
      + (t ? `<div class="tutar"><div><span>${t.satir}</span><span>${tl(t.ara)}</span></div><div><span>KDV %${Math.round(V.kdv * 100)}</span><span>${tl(t.kdv)}</span></div><div class="top"><span>Yaklaşık</span><span>${tl(t.top)}</span></div><p>Teklif değildir. ${V.fiyatTarihi} başlangıç fiyatıyla hesaplandı${ici && D.tur === "dugun" ? "; hafta sonu fiyatıdır, hafta içi değişebilir" : ""}.</p></div>` : `<p class="ipucu">Fiyatı mekân size bildirir.</p>`)
      + `<label class="onay"><input type="checkbox" id="onay"><span>KVKK bilgilendirmesini okudum, bilgilerimin talebim için WhatsApp ile iletilmesini kabul ediyorum.</span></label><button type="button" class="metin-link" id="kvkkForm">Bilgilendirmeyi oku</button><p class="ipucu">Tarih, mekân onaylayınca kesinleşir.</p>`; }
];

function ampuller() {
  const n = SON + 1, y = x => 14 + 44 * (1 - ((x - 300) / 300) ** 2), p = i => 30 + i * 540 / SON;
  let s = `<path d="M0 14 Q300 102 600 14" fill="none" stroke="#6b7c6c" stroke-width="1.5"/>`;
  for (let i = 0; i < n; i++) { const x = p(i), yy = y(x), yan = i <= a; s += `<line x1="${x}" y1="${yy}" x2="${x}" y2="${yy + 9}" stroke="#6b7c6c" stroke-width="3"/>${yan ? `<circle cx="${x}" cy="${yy + 17}" r="22" fill="#f6cf86" opacity=".18"/>` : ""}<circle cx="${x}" cy="${yy + 17}" r="8.500" fill="${yan ? "#f6cf86" : "#33423a"}"/>`; }
  $("#tarihFoto").style.filter = `brightness(${(.3 + .7 * a / SON).toFixed(2)})`;
  const t = $("#tel"); t.innerHTML = s; t.setAttribute("aria-label", `Adım ${a + 1} / ${n}`);
}
function ciz(odak) {
  duzelt(); kutu.innerHTML = ADIM[a](); hata.textContent = ""; geri.hidden = a === 0; ileri.textContent = a === SON ? "WhatsApp'ta aç" : "Devam"; ampuller();
  const kf = $("#kvkkForm"); if (kf) kf.onclick = () => $("#kvkk").showModal();
  if (odak) { const o = $("legend,.soru", kutu); o.focus({ preventScroll: true }); const r = $("#form").getBoundingClientRect(); if (r.top < 70 || r.top > innerHeight * .6) scrollTo({ top: scrollY + r.top - 110, behavior: sakin ? "auto" : "smooth" }); }
}
const oku = () => $$("[name]", kutu).forEach(e => { if (e.type === "radio") { if (e.checked) D[e.name] = e.value; } else D[e.name] = e.name === "kisi" ? Number(e.value) : e.value.trim(); });
function denetle() {
  const h = (m, ad) => { hata.textContent = m; const e = ad && $(`[name=${ad}]`, kutu); if (e) { e.setAttribute("aria-invalid", "true"); e.focus(); } return false; };
  if (a === 0 && !D.tur) return h("Bir etkinlik seçin.");
  if (a === 1) { if (!D.tarih) return h("Tarih seçin.", "tarih"); if (D.tarih < bugun()) return h("Geçmiş bir tarih seçtiniz.", "tarih"); if (D.tarih2 && D.tarih2 < bugun()) return h("Alternatif tarih geçmişte kalıyor.", "tarih2"); if (D.tarih2 === D.tarih) return h("Alternatif için başka bir gün seçin.", "tarih2"); }
  if (a === 2 && (!Number.isInteger(D.kisi) || D.kisi < 20 || D.kisi > 1500)) return h("20 ile 1500 arasında bir sayı yazın.", "kisi");
  if (a === 3 && !D.alan) return h("Alan seçin ya da kararsızım deyin.");
  if (a === 4 && !D.paket) return h("Birini seçin ya da kararsızım deyin.");
  if (a === 5) { if (D.ad.length < 3) return h("Adınızı yazın.", "ad"); if (!/^(?:\+?90|0)?5\d{9}$/.test(D.tel.replace(/[\s()-]/g, ""))) return h("Cep telefonunuzu 05xx xxx xx xx biçiminde yazın.", "tel"); }
  if (a === SON && !$("#onay").checked) { hata.textContent = "Devam etmek için onay kutusunu işaretleyin."; $("#onay").focus(); return false; }
  return true;
}
function mesaj() {
  const t = tutar();
  return ["Merhaba, Majesty Of Garden için tarih sormak istiyorum.", "", `Etkinlik: ${TUR[D.tur]}`, `Tarih: ${gunAd(D.tarih)}`, D.tarih2 && `Alternatif: ${gunAd(D.tarih2)}`, `Kişi: ${D.kisi}`, `Alan: ${alanAd()}`, `${nisanMi() ? "Paket" : "Menü"}: ${paketAd()}`, t && `Sitedeki yaklaşık tutar: ${tl(t.ara)} + KDV ${tl(t.kdv)} = ${tl(t.top)}`, "", `Ad: ${D.ad}`, `Telefon: ${D.tel}`, D.not && `Not: ${D.not}`].filter(x => x || x === "").join("\n");
}
$("#form").onsubmit = e => { e.preventDefault(); oku(); if (!denetle()) return; if (a < SON) { a++; ciz(true); } else window.open(`https://wa.me/${V.telefon}?text=${encodeURIComponent(mesaj())}`, "_blank", "noopener"); };
geri.onclick = () => { oku(); a--; ciz(true); };
kutu.addEventListener("click", e => { const b = e.target.closest("[data-art],[data-kisi]"); if (!b) return; const i = $("[name=kisi]", kutu); i.value = b.dataset.kisi || Math.min(1500, Math.max(20, (+i.value || 0) + +b.dataset.art)); });
$$("[data-sec]").forEach(l => l.addEventListener("click", () => { [D.tur, D.paket] = l.dataset.sec.split(":"); a = 1; ciz(false); }));
ciz(false);

/* Pencereler ve harita */
$("#kvkkAc").onclick = () => $("#kvkk").showModal();
const buyut = $("#buyut");
$$(".kareler button").forEach(b => b.onclick = () => { const k = $("img", b), h = $("img", buyut); h.src = k.src; h.alt = k.alt; buyut.showModal(); });
buyut.onclick = e => { if (e.target === buyut) buyut.close(); };
$("#haritaAc").onclick = () => { $("#harita").innerHTML = '<iframe title="Majesty Of Garden haritada" src="https://maps.google.com/maps?q=39.8392361,32.6625415&z=15&hl=tr&output=embed" referrerpolicy="no-referrer-when-downgrade"></iframe>'; };
})();
