/* Homework v1.9 — Düzey belirleme ve kişiye göre uyarlanan zorluk */
const DUZ_AD = ['Kolay', 'Orta', 'Zor'];
const duzey = d => (S.duzey && S.duzey[d] != null ? S.duzey[d] : 1);
const bilinen = id => yildizSay(id) > 0 || !!(S.konu[id] || {}).sv;
const dzYapildi = () => Object.keys(S.dzt || {}).some(d => (S.dzt[d] || {}).sinif === S.sinif);

/* ---------- düzey belirleme testi ---------- */
function duzeySayfa() {
  S.dzt = S.dzt || {};
  const ds = dersler(S.sinif).filter(d => ANA.includes(d) || d === 'matematik');
  return `${baslik('🧭 Düzey Belirleme')}<div class="card"><p>Her ders için kısa bir test çöz. Bildiğin konuları atlayalım, günlük görevlerin tam senin düzeyinden başlasın.</p><p class="mut sm" style="margin-top:6px">Her test en çok 12 soru. Bilemediğin soru sorun değil; üst üste 3 yanlışta test kendiliğinden biter.</p></div>
  <div class="sec">Dersler</div>${ds.map(d => { const t = S.dzt[d] && S.dzt[d].sinif === S.sinif ? S.dzt[d] : null, m = mufredat(d); return `<div class="gk ${t ? 'ok' : ''}" style="--c:${DERS[d].r}"><i>${t ? '✓' : DERS[d].e}</i><div class="sp"><b>${DERS[d].ad}</b><span class="mut sm">${t ? `${t.gecen} konu biliniyor · zorluk: ${DUZ_AD[duzey(d)]}` : m.sira ? 'Henüz yapılmadı' : 'Tüm konular tamamlandı'}</span></div>${m.sira ? `<button class="btn sm" style="background:${DERS[d].r}" data-act="duzeyBasla" data-v="${d}">${t ? 'Yeniden' : 'Başla'}</button>` : ''}</div>`; }).join('')}
  <p class="mut sm" style="text-align:center;margin-top:14px">Testle geçtiğin konular silinmez; istediğin zaman Dersler bölümünden çalışabilirsin.</p>`;
}
ACT.duzeyBasla = d => {
  const ks = konular(S.sinif, d), m = mufredat(d);
  let aday = ks.slice(0, Math.max(4, Math.min(ks.length, m.bekl + 3))).filter(k => yildizSay(k.id) === 0);
  if (aday.length > 12) aday = Array.from({ length: 12 }, (_, i) => aday[Math.round(i * (aday.length - 1) / 11)]);
  if (!aday.length) return toast('Bu derste ölçülecek konu kalmadı');
  testAc({ ad: 'Düzey Belirleme', sorular: aday.map(k => ({ ...soruAl(k, Math.floor(k.sorular.length / 2)), konuId: k.id })), geri: '#/duzey', dz: d, dzSonuc: {} });
};
function duzeySonuc() {
  const d = O.dz, cevaplanan = Object.keys(O.dzSonuc), gecen = cevaplanan.filter(id => O.dzSonuc[id]);
  if (!O.bitti) {
    O.bitti = 1; S.dzt = S.dzt || {}; S.duzey = S.duzey || {};
    cevaplanan.forEach(id => { const r = kayit(id); if (O.dzSonuc[id]) r.sv = 1; else delete r.sv; });
    const oran = cevaplanan.length ? gecen.length / cevaplanan.length : 0;
    S.duzey[d] = oran >= 0.8 ? 2 : oran >= 0.45 ? 1 : 0;
    S.dzt[d] = { g: gun(), sinif: S.sinif, n: cevaplanan.length, gecen: gecen.length };
    S.plan = null; S.jeton += 10; seriGuncelle(); gorevKontrol(); save(); if (gecen.length) konfeti();
  }
  const m = mufredat(d);
  return `<div class="card res pop"><div class="big">🧭</div><h2>${DERS[d].ad} düzeyin belli oldu!</h2>
  <div class="kv"><div><b>${gecen.length}</b><span class="mut sm">bildiğin konu</span></div><div><b>${cevaplanan.length - gecen.length}</b><span class="mut sm">öğrenilecek</span></div><div><b>${DUZ_AD[duzey(d)]}</b><span class="mut sm">soru zorluğu</span></div></div>
  <p class="mut">${m.sira ? `Günlük görevlerin artık <b>${esc(m.sira.ad)}</b> konusundan devam edecek.` : 'Bu dersin tüm konularını biliyorsun!'}</p>
  <div class="two"><button class="btn ghost" data-go="#/duzey">Başka ders</button><button class="btn" data-go="#/">Ana sayfa →</button></div></div>`;
}

/* ---------- test içinde uyarlanan zorluk ---------- */
const testBoyu = k => Math.min(10, Math.max(5, k.sorular.length - 2));
const soruHazirla = q => { const c = shuffle(q.c.map(String)); return { ...q, c, d: c.indexOf(String(q.c[0])) }; };
function adaptifSec() {
  const k = KONU[O.konu], n = k.sorular.length, hedef = O.hedef * (n - 1);
  const sirali = O.havuz.slice().sort((a, b) => Math.abs(a - hedef) - Math.abs(b - hedef)), i = pick(sirali.slice(0, 2));
  O.havuz.splice(O.havuz.indexOf(i), 1); O.zorluk.push(i);
  return soruHazirla(soruAl(k, i));
}
function adaptifKur(id) {
  const k = KONU[id];
  O.adaptif = true; O.havuz = k.sorular.map((_, i) => i); O.zorluk = []; O.n = testBoyu(k);
  O.hedef = [0.25, 0.5, 0.75][duzey(k.ders)]; O.sorular = [adaptifSec()];
}
function adaptifCevap(ok) { O.hedef = Math.max(0, Math.min(1, O.hedef + (ok ? 0.12 : -0.18))); }
function adaptifBitis(y) {
  const d = KONU[O.konu].ders; S.duzey = S.duzey || {};
  const once = duzey(d); S.duzey[d] = y >= 85 ? Math.min(2, once + 1) : y < 55 ? Math.max(0, once - 1) : once;
  O.duzeyDegisti = S.duzey[d] - once;
}
