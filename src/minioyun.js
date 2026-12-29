/* Homework v1.7 — Mini Oyunlar: her sınıfın zorlanılan konuları için animasyonlu oyunlar */
const MTUR = {
  balon: { e: '🎈', ad: 'Balon Patlat', d: 'matematik', r: '#e11d48', konu: ['20\'ye kadar toplama ve çıkarma', 'Eldeli toplama, onluk bozarak çıkarma, çarpma', 'Çarpım tablosu (6-9) ve bölme', 'Çarpma, bölme ve bir çokluğun kesri'] },
  kurbaga: { e: '🐸', ad: 'Zıpla Kurbağa', d: 'matematik', r: '#16a34a', konu: ['İleri ve geri sayma', 'Ritmik sayma ve çarpma', 'En yakın onluğa ve yüzlüğe yuvarlama', 'Büyük sayılarda yuvarlama'] },
  pizza: { e: '🍕', ad: 'Pizza Kesirleri', d: 'matematik', r: '#ea580c', konu: ['Bütün ve yarım', 'Yarım ve çeyrek', 'Kesirleri gösterme', 'Denk kesirler'] },
  saat: { e: '🕒', ad: 'Saati Kur', d: 'matematik', r: '#2563eb', konu: ['Tam ve buçuk saatler', 'Çeyrek geçe, çeyrek kala', 'Saat ve dakika okuma', 'Geçen süreyi hesaplama'] },
  sepet: { e: '🧺', ad: 'Sepete At', d: 'turkce', r: '#7c3aed', konu: ['Sesli-sessiz harf, özel ad', 'Eş-zıt anlam, tekil-çoğul', 'De/da, mi yazımı; somut-soyut', 'Gerçek-mecaz, öznel-nesnel, açılar, kesirler'] },
};
const SEPET = {
  1: [
    { ad: 'Sesli mi, sessiz mi?', s: ['Sesli harf', 'Sessiz harf'], o: [['A', 0], ['E', 0], ['I', 0], ['İ', 0], ['O', 0], ['Ö', 0], ['U', 0], ['Ü', 0], ['B', 1], ['K', 1], ['M', 1], ['T', 1], ['S', 1], ['R', 1], ['L', 1], ['N', 1], ['D', 1], ['Y', 1]] },
    { ad: 'Büyük harfle mi başlar?', s: ['Özel ad (büyük harf)', 'Tür adı (küçük harf)'], o: [['Ali', 0], ['Ayşe', 0], ['Ankara', 0], ['Türkiye', 0], ['Pamuk', 0], ['İzmir', 0], ['Atatürk', 0], ['Van Gölü', 0], ['masa', 1], ['kedi', 1], ['okul', 1], ['çiçek', 1], ['kalem', 1], ['şehir', 1], ['göl', 1], ['çocuk', 1]] },
  ],
  2: [
    { ad: 'Eş anlamlı mı, zıt anlamlı mı?', s: ['Eş anlamlı', 'Zıt anlamlı'], o: [['güzel – hoş', 0], ['okul – mektep', 0], ['siyah – kara', 0], ['doktor – hekim', 0], ['öğrenci – talebe', 0], ['kırmızı – al', 0], ['yaşlı – ihtiyar', 0], ['cevap – yanıt', 0], ['uzun – kısa', 1], ['sıcak – soğuk', 1], ['gece – gündüz', 1], ['açık – kapalı', 1], ['hızlı – yavaş', 1], ['ağır – hafif', 1], ['iyi – kötü', 1], ['dolu – boş', 1]] },
    { ad: 'Tekil mi, çoğul mu?', s: ['Tekil', 'Çoğul'], o: [['kitap', 0], ['çocuk', 0], ['ağaç', 0], ['kuş', 0], ['elma', 0], ['ev', 0], ['yıldız', 0], ['kalem', 0], ['kitaplar', 1], ['çocuklar', 1], ['ağaçlar', 1], ['kuşlar', 1], ['elmalar', 1], ['evler', 1], ['yıldızlar', 1], ['kalemler', 1]] },
  ],
  3: [
    { ad: 'Yazımı doğru mu?', s: ['Doğru yazılmış', 'Yanlış yazılmış'], o: [['Sen de gel.', 0], ['Evde kimse yok.', 0], ['Okulda buluşalım.', 0], ['Geldin mi?', 0], ['Kitap okudun mu?', 0], ['Ben de istiyorum.', 0], ['Bahçede oynadık.', 0], ['O da güldü.', 0], ['Sende gel.', 1], ['Ev de kimse yok.', 1], ['Okul da buluşalım.', 1], ['Geldinmi?', 1], ['Kitap okudunmu?', 1], ['Bende istiyorum.', 1], ['Bahçe de oynadık.', 1], ['Oda güldü.', 1]] },
    { ad: 'Somut mu, soyut mu?', s: ['Somut (duyularla algılanır)', 'Soyut (algılanmaz)'], o: [['masa', 0], ['taş', 0], ['kalem', 0], ['su', 0], ['ağaç', 0], ['rüzgar', 0], ['ses', 0], ['koku', 0], ['sevgi', 1], ['korku', 1], ['mutluluk', 1], ['özlem', 1], ['cesaret', 1], ['düşünce', 1], ['umut', 1], ['merak', 1]] },
    { ad: 'Tek mi, çift mi?', s: ['Tek sayı', 'Çift sayı'], o: [['17', 0], ['35', 0], ['101', 0], ['249', 0], ['73', 0], ['555', 0], ['91', 0], ['307', 0], ['24', 1], ['60', 1], ['118', 1], ['236', 1], ['82', 1], ['400', 1], ['96', 1], ['712', 1]] },
  ],
  4: [
    { ad: 'Gerçek anlam mı, mecaz anlam mı?', s: ['Gerçek anlam', 'Mecaz anlam'], o: [['Çay çok sıcaktı.', 0], ['Bardak kırıldı.', 0], ['Acı biber yedim.', 0], ['Ağır çantayı taşıdım.', 0], ['Tatlı bir elma yedim.', 0], ['Şişe boştu.', 0], ['Yol çok dardı.', 0], ['Bize sıcak davrandı.', 1], ['Kalbim kırıldı.', 1], ['Acı sözler söyledi.', 1], ['Ağır bir söz söyledi.', 1], ['Tatlı dilli biridir.', 1], ['Boş laflar etti.', 1], ['Bu sıralar eli dar.', 1]] },
    { ad: 'Öznel mi, nesnel mi?', s: ['Nesnel (kanıtlanabilir)', 'Öznel (kişisel görüş)'], o: [["Türkiye'nin başkenti Ankara'dır.", 0], ['Bir hafta yedi gündür.', 0], ['Su 100 derecede kaynar.', 0], ['Kedi bir memelidir.', 0], ['Bir yıl on iki aydır.', 0], ['Üçgenin üç kenarı vardır.', 0], ['En güzel mevsim yazdır.', 1], ['Matematik çok eğlencelidir.', 1], ['Mavi en hoş renktir.', 1], ['Bu kitap çok sıkıcı.', 1], ['Dondurma en lezzetli tatlıdır.', 1], ['Futbol en heyecanlı spordur.', 1]] },
    { ad: 'Dar açı mı, geniş açı mı?', s: ['Dar açı (90°\'den küçük)', 'Geniş açı (90°\'den büyük)'], o: [['35°', 0], ['60°', 0], ['89°', 0], ['12°', 0], ['45°', 0], ['78°', 0], ['120°', 1], ['95°', 1], ['150°', 1], ['179°', 1], ['135°', 1], ['101°', 1]] },
    { ad: 'Basit kesir mi, bileşik kesir mi?', s: ['Basit kesir (pay küçük)', 'Bileşik kesir (pay büyük ya da eşit)'], o: [['3/5', 0], ['1/4', 0], ['7/9', 0], ['2/3', 0], ['5/8', 0], ['11/12', 0], ['7/4', 1], ['9/2', 1], ['5/5', 1], ['13/6', 1], ['8/3', 1], ['10/7', 1]] },
  ],
};
let M = {};
const mSinif = () => Math.min(4, Math.max(1, S.sinif));

/* ---------- liste ---------- */
function miniSayfa(tur) {
  S.mini = S.mini || {};
  if (!MTUR[tur]) {
    M = {};
    const kart = (t, k) => { const T = MTUR[t], y = S.mini[t + S.sinif] || 0; return `<button class="mo gir" style="--c:${T.r};animation-delay:${k * 50}ms" data-go="#/o/${t}"><span class="em">${T.e}</span><span class="sp"><b>${T.ad}</b><span class="sm">${T.konu[mSinif() - 1]}</span></span>${y ? yildiz(y) : '<span class="yeni">Yeni</span>'}</button>`; };
    const ts = Object.keys(MTUR), grup = d => ts.filter(t => MTUR[t].d === d);
    return `${baslik('🕹️ Mini Oyunlar', '#/oyun')}<p class="lead">Oyna, eğlen, öğren!</p>
    <div class="sec">Matematik oyunları</div>${grup('matematik').map(kart).join('')}
    <div class="sec">Türkçe oyunları</div>${grup('turkce').map(kart).join('')}
    <div class="sec">Dikkat ve hafıza</div>${ts.filter(t => !MTUR[t].d).map(kart).join('')}
    <div class="sec">Büyük oyunlar · her dakika +1 💰</div><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr))">${oyunHepsi().map(appKart).join('')}</div>
    <p class="mut sm" style="text-align:center;margin-top:14px">Kısa oyunlar 8 tur sürer; yıldızına göre 5-9 💰 kazanırsın.</p>`;
  }
  if (M.tur !== tur || M.bitti) mYeni(tur);
  return mGoster();
}
function mYeni(tur) { clearTimeout(M.zaman); M = { tur, i: 0, n: 8, hata: 0, kilit: false, s: mSinif() }; MKUR[tur](); }
ACT.mYeni = () => { mYeni(M.tur); mCiz(); };
const mCiz = () => { $('#app').innerHTML = mGoster(); if (MSONRA[M.tur] && !M.bitti) MSONRA[M.tur](); };
function mGoster() {
  const T = MTUR[M.tur];
  if (M.bitti) return `${baslik(T.e + ' ' + T.ad, '#/o')}<div class="card res pop"><div class="big">${M.yildiz === 3 ? '🏆' : M.yildiz === 2 ? '🎉' : '💪'}</div><h2>${M.yildiz === 3 ? 'Harikasın!' : M.yildiz === 2 ? 'Çok iyi!' : 'Biraz daha oynayalım'}</h2><div>${yildiz(M.yildiz)}</div><div class="kv"><div><b>${M.n}</b><span class="mut sm">tur</span></div><div><b>${M.hata}</b><span class="mut sm">hata</span></div><div><b>+${3 + M.yildiz * 2} 💰</b><span class="mut sm">ödül</span></div></div><div class="two"><button class="btn ghost" data-go="#/o">Oyunlar</button><button class="btn" style="background:${T.r}" data-act="mYeni">Tekrar oyna →</button></div></div>`;
  return `<div style="--c:${T.r}"><div class="qhead"><button class="ib" data-go="#/o" aria-label="Kapat">✕</button><div class="bar"><i style="width:${M.i / M.n * 100}%"></i></div><span class="mut sm">${M.i + 1}/${M.n}</span></div>${MCIZ[M.tur]()}</div>`;
}
function mDogru(bekle) {
  M.kilit = true; bip(true); clearTimeout(M.zaman);
  const tur = M.tur; setTimeout(() => { if (M.tur !== tur) return; M.i++; M.kilit = false; if (M.i >= M.n) return mBitti(); MKUR[tur](); mCiz(); }, bekle || 900);
}
function mYanlis() { M.hata++; bip(false); titre(50); }
function mBitti() {
  M.bitti = 1; M.yildiz = M.hata <= 1 ? 3 : M.hata <= 4 ? 2 : 1;
  S.mini = S.mini || {}; const k = M.tur + S.sinif; S.mini[k] = Math.max(S.mini[k] || 0, M.yildiz); S.miniN = (S.miniN || 0) + 1;
  S.jeton += 3 + M.yildiz * 2; S.xp += 10; const l = bugun(); l.m = (l.m || 0) + 1; if (MTUR[M.tur].d) (l.ders || (l.ders = {}))[MTUR[M.tur].d] = 1;
  seriGuncelle(); konfeti(); fanfar(); gorevKontrol(); save(); mCiz();
}
const MKUR = {}, MCIZ = {}, MSONRA = {};

/* ---------- 1. balon patlat ---------- */
MKUR.balon = () => {
  const s = M.s; let soru, d;
  if (s === 1) { if (Math.random() < 0.5) { const a = R(2, 12), b = R(1, 20 - a > 9 ? 9 : 20 - a); soru = `${a} + ${b}`; d = a + b; } else { const a = R(5, 20), b = R(1, Math.min(9, a - 1)); soru = `${a} − ${b}`; d = a - b; } }
  else if (s === 2) { const t = R(0, 2); if (t === 0) { const a = R(15, 58), b = R(13, 38); soru = `${a} + ${b}`; d = a + b; } else if (t === 1) { const a = R(31, 95), b = R(12, a - 9); soru = `${a} − ${b}`; d = a - b; } else { const a = R(2, 5), b = R(2, 10); soru = `${a} × ${b}`; d = a * b; } }
  else if (s === 3) { if (Math.random() < 0.55) { const a = R(6, 9), b = R(3, 9); soru = `${a} × ${b}`; d = a * b; } else { const b = R(3, 9), q = R(3, 10); soru = `${b * q} ÷ ${b}`; d = q; } }
  else { const t = R(0, 2); if (t === 0) { const a = R(12, 48), b = R(3, 9); soru = `${a} × ${b}`; d = a * b; } else if (t === 1) { const b = R(4, 9), q = R(11, 25); soru = `${b * q} ÷ ${b}`; d = q; } else { const n = pick([3, 4, 5, 6, 8]), k = R(2, n - 1), q = R(2, 9); soru = `${n * q} sayısının ${k}/${n}'i`; d = k * q; } }
  M.soru = soru; M.c = shuffle(sayiSec(d, d > 60 ? 12 : d > 20 ? 6 : 3)); M.d = String(d);
};
MCIZ.balon = () => `<div class="msoru">${M.soru} = ?</div><div class="gok">${['☁️', '☁️', '☁️'].map((b, i) => `<span class="bulut" style="top:${[8, 30, 55][i]}%;animation-duration:${[38, 52, 44][i]}s;animation-delay:-${i * 13}s">${b}</span>`).join('')}${M.c.map((x, i) => `<button class="balon2" style="left:${4 + i * 24}%;--h:${[350, 205, 30, 265][i]};animation-duration:${6.5 + (i * 7 % 4) * 0.9}s;animation-delay:-${(i * 5 % 4) * 1.3}s" data-act="balon" data-v="${x}"><span>${x}</span></button>`).join('')}</div><p class="mut sm" style="text-align:center;margin-top:10px">Doğru cevabın yazdığı balonu patlat!</p>`;
ACT.balon = (v, b) => {
  if (M.kilit) return;
  if (v === M.d) { b.classList.add('pat'); mDogru(700); } else { b.classList.add('sonuk'); mYanlis(); }
};

/* ---------- 2. zıpla kurbağa ---------- */
MKUR.kurbaga = () => {
  const s = M.s; let ad, bas, hedef, soru, t0;
  if (s === 1) { ad = 1; t0 = R(0, 10); if (Math.random() < 0.5) { bas = t0 + R(0, 5); const k = R(2, t0 + 10 - bas); hedef = bas + k; soru = `Kurbağa ${bas} sayısında. ${k} ileri zıplarsa nereye gelir?`; } else { bas = t0 + R(5, 10); const k = R(2, bas - t0); hedef = bas - k; soru = `Kurbağa ${bas} sayısında. ${k} geri zıplarsa nereye gelir?`; } }
  else if (s === 2) { ad = pick([2, 3, 4, 5, 10]); t0 = 0; bas = 0; const k = R(2, 10); hedef = k * ad; soru = `Kurbağa ${RITMIK[ad]} zıplıyor. ${k}. zıplayışta hangi sayıda olur?  (${k} × ${ad})`; }
  else { const buyuk = s === 4 ? pick([100, 1000]) : pick([10, 100]); ad = buyuk / 10; t0 = R(1, 8) * buyuk; bas = t0 + R(1, buyuk - 1); if (bas - t0 === buyuk / 2) bas += 1; hedef = Math.round(bas / buyuk) * buyuk; soru = `Kurbağa ${bas} sayısında. En yakın ${buyuk === 10 ? 'onluğa' : buyuk === 100 ? 'yüzlüğe' : 'binliğe'} zıplat!`; }
  M.ticks = Array.from({ length: 11 }, (_, i) => t0 + i * ad); M.bas = bas; M.hedef = hedef; M.soru = soru; M.yer = bas;
};
const kYuzde = v => 4 + (v - M.ticks[0]) / (M.ticks[10] - M.ticks[0]) * 92;
MCIZ.kurbaga = () => `<div class="msoru kucuk">${M.soru}</div><div class="golet"><span class="nil" style="left:12%">🌿</span><span class="nil" style="left:70%;animation-delay:-2s">🌾</span><div id="kurbaga" class="kurbaga" style="left:${kYuzde(M.yer)}%">🐸</div><div class="cizgi"></div>${M.ticks.map(t => `<button class="yaprak" style="left:${kYuzde(t)}%" data-act="kurbaga" data-v="${t}"><i></i><span>${t}</span></button>`).join('')}</div><p class="mut sm" style="text-align:center;margin-top:10px">Kurbağanın gideceği sayıya dokun.</p>`;
ACT.kurbaga = (v, b) => {
  if (M.kilit) return;
  if (+v !== M.hedef) { b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 400); return mYanlis(); }
  const k = $('#kurbaga'); k.style.left = kYuzde(M.hedef) + '%'; k.classList.add('hop'); b.classList.add('ok'); mDogru(1100);
};

/* ---------- 3. pizza kesirleri ---------- */
MKUR.pizza = () => {
  const s = M.s; let n, k, soru;
  if (s === 1) { n = pick([2, 4]); const y = Math.random() < 0.6; k = y ? n / 2 : n; soru = y ? 'Pizzanın yarısını boya' : 'Pizzanın bütününü boya'; }
  else if (s === 2) { n = pick([4, 8]); const t = pick([[1, 2, 'yarısını'], [1, 4, 'bir çeyreğini'], [3, 4, 'üç çeyreğini'], [1, 1, 'bütününü']]); k = n * t[0] / t[1]; soru = `Pizzanın ${t[2]} boya`; }
  else if (s === 3) { n = pick([3, 4, 5, 6, 8]); k = R(1, n - 1); soru = `Pizzanın ${k}/${n} kadarını boya`; }
  else { const [p, q] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]]), m = pick(q === 2 ? [2, 3, 4] : q === 3 ? [2, 3] : [2]); n = q * m; k = p * m; soru = `Pizza ${n} dilim. ${p}/${q} kadarını boya`; }
  M.pn = n; M.pk = k; M.soru = soru; M.boya = [];
};
const dilim = (i, n) => { const a0 = i / n * 2 * Math.PI - Math.PI / 2, a1 = (i + 1) / n * 2 * Math.PI - Math.PI / 2, f = v => (100 + 88 * v).toFixed(2); return `M100,100 L${f(Math.cos(a0))},${f(Math.sin(a0))} A88,88 0 0 1 ${f(Math.cos(a1))},${f(Math.sin(a1))} Z`; };
MCIZ.pizza = () => `<div class="msoru kucuk">${M.soru}</div><svg id="pizza" class="pizza" viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#d97706"/>${Array.from({ length: M.pn }, (_, i) => `<path d="${dilim(i, M.pn)}" class="${M.boya.includes(i) ? 'dolu' : ''}" data-act="pizza" data-v="${i}"/>`).join('')}</svg><p class="mut sm" style="text-align:center">${M.boya.length} dilim boyadın. Dilimlere dokun, sonra kontrol et.</p><button class="btn big" style="background:var(--c);margin-top:10px" data-act="pizzaTamam">Kontrol et</button>`;
ACT.pizza = (v, el) => { if (M.kilit) return; const i = +v, j = M.boya.indexOf(i); if (j < 0) M.boya.push(i); else M.boya.splice(j, 1); el.classList.toggle('dolu', j < 0); el.classList.remove('pop2'); void el.getBoundingClientRect(); el.classList.add('pop2'); const p = $('#app p.mut'); if (p) p.textContent = M.boya.length + ' dilim boyadın. Dilimlere dokun, sonra kontrol et.'; };
ACT.pizzaTamam = () => {
  if (M.kilit) return;
  if (M.boya.length !== M.pk) { mYanlis(); return toast(M.boya.length < M.pk ? 'Daha fazla dilim boyamalısın' : 'Fazla boyadın, biraz azalt'); }
  $('#pizza').classList.add('don'); mDogru(1100);
};

/* ---------- 4. saati kur ---------- */
const EK_I = { 1: "'i", 2: "'yi", 3: "'ü", 4: "'ü", 5: "'i", 6: "'yı", 7: "'yi", 8: "'i", 9: "'u", 10: "'u", 11: "'i", 12: "'yi" }, EK_E = { 1: "'e", 2: "'ye", 3: "'e", 4: "'e", 5: "'e", 6: "'ya", 7: "'ye", 8: "'e", 9: "'a", 10: "'a", 11: "'e", 12: "'ye" };
const saatMetin = (T, s) => {
  const h = Math.floor(T / 60) % 12 || 12, m = T % 60, sn = (h % 12) + 1;
  if (s > 2) return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  return m === 0 ? 'Saat ' + h : m === 30 ? (h === 12 ? 'Saat yarım' : h + ' buçuk') : m === 15 ? h + EK_I[h] + ' çeyrek geçiyor' : sn + EK_E[sn] + ' çeyrek var';
};
MKUR.saat = () => {
  const s = M.s, ad = [30, 15, 5, 5][s - 1], h = R(1, 12) % 12; let hedef = h * 60 + R(0, 60 / ad - 1) * ad, bas, soru;
  if (s === 4) { bas = hedef; const g = pick([15, 20, 25, 35, 40, 45, 50, 70]); hedef = (bas + g) % 720; soru = `Saat şimdi <b>${saatMetin(bas, 4)}</b>. <b>${g} dakika sonrasını</b> göster.`; }
  else { do { bas = R(0, 11) * 60; } while (bas === hedef); soru = `Saati ayarla: <b>${saatMetin(hedef, s)}</b>`; }
  M.hedefT = hedef; M.T = bas; M.ad = ad; M.soru = soru;
};
MCIZ.saat = () => `<div class="msoru kucuk">${M.soru}</div><svg id="saat" class="saat" viewBox="0 0 200 200"><circle cx="100" cy="100" r="94" fill="#fff" stroke="var(--c)" stroke-width="8"/>${Array.from({ length: 60 }, (_, i) => { const a = i * 6 * Math.PI / 180, r0 = i % 5 ? 84 : 78; return `<line x1="${100 + r0 * Math.sin(a)}" y1="${100 - r0 * Math.cos(a)}" x2="${100 + 88 * Math.sin(a)}" y2="${100 - 88 * Math.cos(a)}" stroke="#94a3b8" stroke-width="${i % 5 ? 1 : 2.5}"/>`; }).join('')}${Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * 30 * Math.PI / 180; return `<text x="${100 + 66 * Math.sin(a)}" y="${100 - 66 * Math.cos(a) + 6}" text-anchor="middle" font-size="17" font-weight="800" fill="#1e2337">${i + 1}</text>`; }).join('')}<line id="sAkrep" class="kol" x1="100" y1="100" x2="100" y2="56" stroke="#1e2337" stroke-width="7" stroke-linecap="round" style="transform:rotate(${M.T * 0.5}deg)"/><line id="sYelkovan" class="kol" x1="100" y1="100" x2="100" y2="30" stroke="var(--c)" stroke-width="4.5" stroke-linecap="round" style="transform:rotate(${M.T * 6}deg)"/><circle cx="100" cy="100" r="6" fill="#1e2337"/></svg>
  <div class="saatd"><button data-act="saatAyar" data-v="-60">− 1 saat</button><button data-act="saatAyar" data-v="60">+ 1 saat</button><button data-act="saatAyar" data-v="-${M.ad}">− ${M.ad} dk</button><button data-act="saatAyar" data-v="${M.ad}">+ ${M.ad} dk</button></div><button class="btn big" style="background:var(--c);margin-top:12px" data-act="saatTamam">Tamam</button>`;
ACT.saatAyar = v => { if (M.kilit) return; M.T += +v; $('#sAkrep').style.transform = `rotate(${M.T * 0.5}deg)`; $('#sYelkovan').style.transform = `rotate(${M.T * 6}deg)`; };
ACT.saatTamam = () => {
  if (M.kilit) return;
  if (((M.T % 720) + 720) % 720 !== M.hedefT) { mYanlis(); return toast('Henüz doğru değil; akrep ve yelkovana tekrar bak'); }
  $('#saat').classList.add('zil'); mDogru(1000);
};

/* ---------- 5. sepete at ---------- */
MKUR.sepet = () => {
  if (!M.set) { M.set = pick(SEPET[M.s]); M.sira = shuffle(M.set.o).slice(0, M.n); }
  M.oge = M.sira[M.i];
};
MCIZ.sepet = () => `<div class="msoru kucuk">${M.set.ad}</div><div class="dusme"><div id="oge" class="oge">${esc(M.oge[0])}</div></div><div class="sepetler">${M.set.s.map((t, i) => `<button data-act="sepet" data-v="${i}"><span>🧺</span><b>${esc(t)}</b></button>`).join('')}</div>`;
MSONRA.sepet = () => { const tur = M.i; clearTimeout(M.zaman); M.zaman = setTimeout(() => { if (M.tur === 'sepet' && M.i === tur && !M.kilit && !M.bitti) sepetSonuc(-1); }, 9000); };
function sepetSonuc(sec) {
  const d = M.oge[1], o = $('#oge'), bs = document.querySelectorAll('.sepetler button'); if (!o) return;
  o.style.animation = 'none'; o.style.top = getComputedStyle(o).top;
  if (sec === d) { o.classList.add(d ? 'sag' : 'sol'); bs[d].classList.add('ok'); mDogru(1000); }
  else { mYanlis(); bs[d].classList.add('ok'); if (sec >= 0) bs[sec].classList.add('no'); o.classList.add('yanlis'); toast('Doğrusu: ' + M.set.s[d]); M.kilit = true; const tur = M.tur; clearTimeout(M.zaman); setTimeout(() => { if (M.tur !== tur) return; M.i++; M.kilit = false; if (M.i >= M.n) return mBitti(); MKUR.sepet(); mCiz(); }, 1500); }
}
ACT.sepet = v => { if (!M.kilit) sepetSonuc(+v); };

/* ---------- 6. hece treni ---------- */
MTUR.tren = { e: '🚂', ad: 'Hece Treni', d: 'turkce', r: '#0d9488', konu: ['İki heceli kelimeler', 'Üç heceli kelimeler', 'Dört heceli kelimeler', 'Beş heceli kelimeler'] };
const HECE = {
  1: [['ka', 'lem'], ['ma', 'sa'], ['ki', 'tap'], ['o', 'kul'], ['an', 'ne'], ['e', 'rik'], ['çi', 'çek'], ['ke', 'di'], ['ba', 'lık'], ['ar', 'mut'], ['ku', 'zu'], ['a', 'rı'], ['el', 'ma'], ['ta', 'vuk']],
  2: [['a', 'ra', 'ba'], ['ke', 'le', 'bek'], ['ço', 'cuk', 'lar'], ['öğ', 'ret', 'men'], ['pen', 'ce', 're'], ['bi', 'sik', 'let'], ['do', 'ma', 'tes'], ['ka', 'rın', 'ca'], ['öğ', 'ren', 'ci'], ['por', 'ta', 'kal'], ['ki', 'tap', 'lık'], ['o', 'yun', 'cak']],
  3: [['te', 'le', 'viz', 'yon'], ['kü', 'tüp', 'ha', 'ne'], ['he', 'li', 'kop', 'ter'], ['ar', 'ka', 'daş', 'lık'], ['bil', 'gi', 'sa', 'yar'], ['ka', 'lem', 'tı', 'raş'], ['öğ', 'ren', 'ci', 'ler'], ['ke', 'le', 'bek', 'ler'], ['o', 'yun', 'cak', 'lar'], ['ma', 'te', 'ma', 'tik'], ['don', 'dur', 'ma', 'cı']],
  4: [['ça', 'lış', 'kan', 'lı', 'ğı'], ['cum', 'hu', 'ri', 'ye', 'ti'], ['ki', 'tap', 'lık', 'la', 'rı'], ['ar', 'ka', 'daş', 'la', 'rım'], ['öğ', 'ret', 'men', 'le', 'ri'], ['bil', 'gi', 'sa', 'yar', 'lar'], ['he', 'ye', 'can', 'lan', 'dık'], ['kü', 'tüp', 'ha', 'ne', 'ler'], ['te', 'le', 'viz', 'yon', 'lar'], ['ka', 'lem', 'tı', 'raş', 'lar']],
};
MKUR.tren = () => {
  if (!M.sira) M.sira = shuffle(HECE[M.s]).slice(0, M.n);
  const h = M.sira[M.i]; let k; do { k = shuffle(h.map((x, i) => ({ x, i }))); } while (k.map(y => y.x).join('') === h.join(''));
  M.kelime = h.join(''); M.hece = h; M.havuz = k; M.dizi = []; M.yanlisN = 0;
};
MCIZ.tren = () => `<div class="msoru kucuk">Heceleri sıraya diz, kelimeyi bul!</div><div class="ray"><div id="tren" class="tren"><span class="loko">🚂</span>${M.hece.map((_, i) => `<button class="vagon ${M.dizi[i] ? 'dolu' : ''}" data-act="trenGeri" data-v="${i}">${M.dizi[i] ? buyuk(M.dizi[i].x) : ''}</button>`).join('')}</div></div>
  <div class="bharf hece">${M.havuz.map(y => `<button data-act="trenEkle" data-v="${y.i}" ${M.dizi.includes(y) ? 'disabled' : ''}>${buyuk(y.x)}</button>`).join('')}</div><p class="mut sm" style="text-align:center;margin-top:14px">${M.hece.length} heceli bir kelime. Vagona dokunarak heceyi geri alabilirsin.</p>`;
ACT.trenEkle = v => {
  if (M.kilit) return; const y = M.havuz.find(z => z.i === +v); if (!y || M.dizi.includes(y)) return;
  M.dizi.push(y); mCiz(); if (M.dizi.length < M.hece.length) return;
  if (M.dizi.map(z => z.x).join('') === M.kelime) { $('#tren').classList.add('git'); return mDogru(1500); }
  mYanlis(); M.yanlisN++; toast(M.yanlisN > 1 ? 'İpucu: "' + buyuk(M.hece[0]) + '" ile başlıyor' : 'Olmadı, tekrar dene'); M.kilit = true; const i = M.i; setTimeout(() => { if (M.tur === 'tren' && M.i === i) { M.dizi = []; M.kilit = false; mCiz(); } }, 700);
};
ACT.trenGeri = v => { if (!M.kilit) { M.dizi.splice(+v); mCiz(); } };

/* ---------- 7. kumbara ---------- */
MTUR.kumbara = { e: '🐷', ad: 'Kumbara', d: 'matematik', r: '#db2777', konu: ['Paralarımız: 20 TL\'ye kadar', 'Paralarımız: 100 TL\'ye kadar', 'Lira ve kuruş', 'Para üstü hesaplama'] };
const paraYaz = k => k < 100 ? k + ' kr' : Math.floor(k / 100) + ' TL' + (k % 100 ? ' ' + k % 100 + ' kr' : '');
MKUR.kumbara = () => {
  const s = M.s; let para, hedef, soru;
  if (s === 1) { para = [100, 500, 1000]; hedef = R(3, 20) * 100; }
  else if (s === 2) { para = [500, 1000, 2000, 5000]; hedef = R(3, 19) * 500; }
  else if (s === 3) { para = [25, 50, 100, 500]; hedef = R(5, 51) * 25; if (hedef % 100 === 0) hedef += 25; }
  else { para = [100, 500, 1000, 2000]; const v = pick([5000, 10000]), f = R(11, v / 100 - 3) * 100; hedef = v - f; soru = `${paraYaz(f)} tutan oyuncak için ${paraYaz(v)} verdin. <b>Para üstünü</b> kumbaraya at.`; }
  M.para = para; M.hedef = hedef; M.top = 0; M.soru = soru || `Kumbaraya tam <b>${paraYaz(hedef)}</b> at.`;
};
MCIZ.kumbara = () => `<div class="msoru kucuk">${M.soru}</div><div class="kumbara"><span id="domuz" class="domuz">🐷</span><b id="ktop">${paraYaz(M.top).replace(/^0 kr$/, 'Boş')}</b></div>
  <div class="paralar">${M.para.map(v => `<button class="${v >= 500 ? 'kagit' : ''}" data-act="paraAt" data-v="${v}">${paraYaz(v)}</button>`).join('')}</div><button class="btn ghost" style="margin-top:14px" data-act="paraBosalt">Kumbarayı boşalt</button>`;
function kumbaraGuncelle() { const d = $('#domuz'); $('#ktop').textContent = M.top ? paraYaz(M.top) : 'Boş'; d.classList.remove('hop2'); void d.offsetWidth; d.classList.add('hop2'); }
ACT.paraAt = (v, b) => {
  if (M.kilit) return; M.top += +v;
  const u = document.createElement('i'); u.className = 'ucan'; u.textContent = '💰'; b.appendChild(u); setTimeout(() => u.remove(), 600);
  kumbaraGuncelle();
  if (M.top === M.hedef) return mDogru(1100);
  if (M.top > M.hedef) { mYanlis(); toast('Fazla oldu! Kumbara boşaltıldı, tekrar dene'); M.top = 0; setTimeout(() => { if (M.tur === 'kumbara' && !M.kilit && $('#ktop')) kumbaraGuncelle(); }, 500); }
};
ACT.paraBosalt = () => { if (!M.kilit) { M.top = 0; kumbaraGuncelle(); } };

/* ---------- 8. hafıza dizisi ---------- */
MTUR.dizi = { e: '🎵', ad: 'Hafıza Dizisi', d: '', r: '#9333ea', konu: ['Sırayı aklında tut (2-5 adım)', 'Sırayı aklında tut (2-5 adım)', 'Sırayı aklında tut (3-6 adım)', 'Sırayı aklında tut (3-6 adım)'] };
const DPAD = [['🐶', '#ef4444', 392], ['🐱', '#3b82f6', 494], ['🐸', '#22c55e', 587], ['🦊', '#f59e0b', 698]];
MKUR.dizi = () => { const n = 2 + Math.floor(M.i / 2) + (M.s > 2 ? 1 : 0); M.seq = Array.from({ length: n }, () => R(0, 3)); M.giris = []; M.goster = true; };
MCIZ.dizi = () => `<div class="msoru kucuk" id="dmsg">Dikkatle izle…</div><div class="pedler">${DPAD.map((d, i) => `<button id="ped${i}" style="--pc:${d[1]}" data-act="dizi" data-v="${i}">${d[0]}</button>`).join('')}</div><p class="mut sm" style="text-align:center;margin-top:14px">${M.seq.length} adımlık sıra. Önce izle, sonra aynı sırayla dokun.</p>`;
function pedYak(i) { const e = $('#ped' + i); if (!e) return; e.classList.add('yan'); if (S.sv) ton([DPAD[i][2]], 'sine', 0.3, SVOL[S.sv]); setTimeout(() => e.classList.remove('yan'), 380); }
MSONRA.dizi = () => {
  const tk = M.tk = (M.tk || 0) + 1, tur = M.i; M.goster = true; M.giris = [];
  M.seq.forEach((p, k) => setTimeout(() => { if (M.tur === 'dizi' && M.tk === tk && M.i === tur) pedYak(p); }, 700 + k * 650));
  setTimeout(() => { if (M.tur === 'dizi' && M.tk === tk && M.i === tur) { M.goster = false; const m = $('#dmsg'); if (m) m.textContent = 'Şimdi sen! Aynı sırayla dokun.'; } }, 700 + M.seq.length * 650);
};
ACT.dizi = v => {
  if (M.kilit || M.goster) return; const i = +v; pedYak(i);
  if (M.seq[M.giris.length] !== i) { mYanlis(); toast('Sıra karıştı, tekrar izle'); const m = $('#dmsg'); if (m) m.textContent = 'Dikkatle izle…'; return MSONRA.dizi(); }
  M.giris.push(i); if (M.giris.length === M.seq.length) mDogru(900);
};

ROZET.push({ id: 'mini5', e: '🎮', ad: 'Oyuncu', ac: '5 mini oyun bitir', ok: () => (S.miniN || 0) >= 5 }, { id: 'mini3y', e: '🥇', ad: 'Altın Oyuncu', ac: 'Sınıfının tüm mini oyunlarında 3 yıldız al', ok: () => Object.keys(MTUR).every(t => (S.mini || {})[t + S.sinif] === 3) });
