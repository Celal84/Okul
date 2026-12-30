/* Homework v1.4 — Bulmacalar: derslerden bağımsız yedi bulmaca türü */
const BTUR = {
  av: ['🔎', 'Kelime Avı', 'Harflerin arasına saklanan kelimeleri bul'],
  sudoku: ['🔢', 'Sudoku', 'Her satır, sütun ve kutuda sayılar bir kez'],
  hafiza: ['🃏', 'Hafıza Kartları', 'Aynı resimleri eşleştir'],
  karisik: ['🔤', 'Karışık Kelime', 'Harfleri sıraya diz, kelimeyi bul'],
  yapboz: ['🧩', 'Kayan Yapboz', 'Kareleri kaydırıp sıraya diz'],
  tahmin: ['🌸', 'Kelime Tahmin', 'Harf harf gizli kelimeyi bul'],
  farkli: ['👀', 'Farklı Olanı Bul', 'Diğerlerine benzemeyeni yakala'],
};
const KELIME = {
  Hayvanlar: ['kedi', 'köpek', 'aslan', 'tavşan', 'kaplan', 'zürafa', 'penguen', 'kartal', 'balina', 'sincap', 'kelebek', 'karınca', 'deve', 'ayı', 'tilki'],
  Meyveler: ['elma', 'armut', 'kiraz', 'çilek', 'karpuz', 'kavun', 'üzüm', 'muz', 'portakal', 'şeftali', 'incir', 'nar', 'erik', 'limon'],
  Okul: ['kalem', 'defter', 'silgi', 'kitap', 'tahta', 'çanta', 'cetvel', 'sınıf', 'öğretmen', 'teneffüs', 'karne', 'makas', 'boya', 'sıra'],
  Doğa: ['güneş', 'bulut', 'yağmur', 'orman', 'deniz', 'nehir', 'çiçek', 'ağaç', 'toprak', 'rüzgar', 'yıldız', 'gökkuşağı', 'dağ', 'göl'],
  Meslekler: ['doktor', 'pilot', 'aşçı', 'çiftçi', 'ressam', 'itfaiyeci', 'polis', 'terzi', 'fırıncı', 'hemşire', 'mühendis', 'postacı'],
  Taşıtlar: ['araba', 'otobüs', 'tren', 'uçak', 'gemi', 'bisiklet', 'kamyon', 'traktör', 'metro', 'vapur', 'roket', 'kayık'],
  Ev: ['masa', 'sandalye', 'yatak', 'dolap', 'halı', 'perde', 'ayna', 'tabak', 'kaşık', 'bardak', 'yastık', 'lamba', 'kapı', 'pencere'],
};
const HARF = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
const buyuk = w => w.toLocaleUpperCase('tr');
const kelimeSec = (n, maxUz) => { const uyan = Object.keys(KELIME).filter(k => KELIME[k].filter(w => w.length <= maxUz).length >= n), kat = pick(uyan.length ? uyan : Object.keys(KELIME)); return { kat, ws: shuffle(KELIME[kat].filter(w => w.length <= maxUz)).slice(0, n).map(buyuk) }; };
const EMO = ['🐶', '🐱', '🦊', '🐼', '🐸', '🦁', '🐵', '🐧', '🦄', '🐙', '🍎', '🍌', '🍓', '🍉', '⚽', '🚀', '🌈', '⭐', '🎈', '🚗'];
const FARK = [['😀', '😃'], ['🐶', '🐕'], ['🌕', '🌝'], ['🍎', '🍅'], ['⭐', '🌟'], ['🐱', '😺'], ['🔵', '🟣'], ['🌲', '🌳'], ['🚗', '🚙'], ['🍊', '🍑'], ['🌸', '🌺'], ['🐟', '🐠']];
let B = {};
const bZor = () => !!S.bulZor;

/* ---------- liste ---------- */
function bulmacaSayfa(tur) {
  S.bul = S.bul || {};
  if (!BTUR[tur]) {
    const top = Object.values(S.bul).reduce((a, b) => a + b, 0);
    return `${baslik('🧩 Bulmacalar', '#/oyun')}<p class="lead">Hangi bulmacayı çözelim?</p>
    <div class="card" style="margin-bottom:14px"><div class="row"><b class="sp">Zorluk</b><span class="mut sm">${top} bulmaca çözdün</span></div><div class="pick" style="margin-top:10px"><button data-act="bZorluk" data-v="0" class="${bZor() ? '' : 'on'}">😊 Kolay</button><button data-act="bZorluk" data-v="1" class="${bZor() ? 'on' : ''}">🔥 Zor</button></div></div>
    <div class="grid">${Object.keys(BTUR).map((t, i) => `<button class="tile gir" style="--c:${['#e11d48', '#2563eb', '#9333ea', '#ea580c', '#0d9488', '#db2777', '#16a34a'][i]};animation-delay:${i * 45}ms" data-go="#/b/${t}"><span class="em">${BTUR[t][0]}</span><b>${BTUR[t][1]}</b><span class="sm">${BTUR[t][2]}</span><span class="sm">${S.bul[t] ? '✓ ' + S.bul[t] + ' kez çözüldü' : 'Yeni'}</span></button>`).join('')}</div>`;
  }
  if (B.tur !== tur || B.bitti) bYeni(tur);
  return bGoster();
}
ACT.bZorluk = v => { S.bulZor = v === '1'; save(); B = {}; ciz(); };
function bYeni(tur) { B = { tur, t0: Date.now(), hata: 0 }; BKUR[tur](); }
ACT.bYeni = () => { bYeni(B.tur); bCiz(); };
const bCiz = () => { if (rota[0] === 'b' && rota[1]) $('#app').innerHTML = bGoster(); };
function bGoster() {
  const T = BTUR[B.tur];
  if (B.bitti) return `${baslik(T[0] + ' ' + T[1], '#/b')}<div class="card res pop"><div class="big">🎉</div><h2>Bulmacayı çözdün!</h2><div class="kv"><div><b>${B.sn} sn</b><span class="mut sm">süre</span></div><div><b>${B.hata}</b><span class="mut sm">${B.tur === 'yapboz' ? 'hamle' : 'hata'}</span></div><div><b>+${bZor() ? 10 : 5} 💰</b><span class="mut sm">ödül</span></div></div><div class="two"><button class="btn ghost" data-go="#/b">Bulmacalar</button><button class="btn" data-act="bYeni">Yeni bulmaca →</button></div></div>`;
  return `${baslik(T[0] + ' ' + T[1], '#/b', '<button class="ib" data-act="bYeni" aria-label="Yeni bulmaca">🔄</button>')}${BCIZ[B.tur]()}`;
}
function bBitti() {
  B.bitti = 1; B.sn = Math.round((Date.now() - B.t0) / 1000);
  S.bul = S.bul || {}; S.bul[B.tur] = (S.bul[B.tur] || 0) + 1; S.jeton += bZor() ? 10 : 5; S.xp += 10;
  const l = bugun(); l.b = (l.b || 0) + 1; seriGuncelle(); konfeti(); fanfar(); gorevKontrol(); save();
  setTimeout(bCiz, 500);
}
const yanlis = () => { B.hata++; bip(false); titre(50); };
const BKUR = {}, BCIZ = {};

/* ---------- 1. kelime avı ---------- */
BKUR.av = () => {
  const n = bZor() ? 10 : 7, yon = bZor() ? [[0, 1], [1, 0], [1, 1], [-1, 1]] : [[0, 1], [1, 0]], { kat, ws } = kelimeSec(bZor() ? 8 : 5, n - 1);
  const g = Array.from({ length: n }, () => Array(n).fill('')), yer = [];
  ws.forEach(w => {
    for (let d = 0; d < 200; d++) {
      const [dr, dc] = pick(yon), r = R(0, n - 1), c = R(0, n - 1), hs = [...w], cells = hs.map((_, i) => [r + dr * i, c + dc * i]);
      if (cells.some(([a, b], i) => a < 0 || b < 0 || a >= n || b >= n || (g[a][b] && g[a][b] !== hs[i]))) continue;
      cells.forEach(([a, b], i) => g[a][b] = hs[i]); yer.push({ w, cells }); return;
    }
  });
  g.forEach(s => s.forEach((h, i) => { if (!h) s[i] = HARF[R(0, 28)]; }));
  Object.assign(B, { n, g, yer, kat, bulunan: [], sec: null });
};
BCIZ.av = () => {
  const dolu = {}; B.bulunan.forEach(i => B.yer[i].cells.forEach(([r, c]) => dolu[r + '_' + c] = 1));
  return `<p class="mut sm" style="margin-bottom:8px">Konu: <b>${B.kat}</b> · Kelimenin ilk harfine, sonra son harfine dokun.</p>
  <div class="bgrid av" style="--n:${B.n}">${B.g.map((s, r) => s.map((h, c) => `<button class="${dolu[r + '_' + c] ? 'ok' : ''} ${B.sec && B.sec[0] === r && B.sec[1] === c ? 'sel' : ''}" data-act="avSec" data-v="${r}_${c}">${h}</button>`).join('')).join('')}</div>
  <div class="bkel">${B.yer.map((y, i) => `<span class="${B.bulunan.includes(i) ? 'ok' : ''}">${y.w}</span>`).join('')}</div>`;
};
ACT.avSec = v => {
  const [r, c] = v.split('_').map(Number);
  if (!B.sec) { B.sec = [r, c]; return bCiz(); }
  const [r0, c0] = B.sec; B.sec = null;
  const i = B.yer.findIndex((y, k) => { if (B.bulunan.includes(k)) return false; const a = y.cells[0], z = y.cells[y.cells.length - 1]; return (a[0] === r0 && a[1] === c0 && z[0] === r && z[1] === c) || (a[0] === r && a[1] === c && z[0] === r0 && z[1] === c0); });
  if (i < 0) { if (r !== r0 || c !== c0) yanlis(); return bCiz(); }
  B.bulunan.push(i); bip(true); bCiz(); if (B.bulunan.length === B.yer.length) bBitti();
};

/* ---------- 2. sudoku ---------- */
BKUR.sudoku = () => {
  const [r, c] = bZor() ? [2, 3] : [2, 2], N = r * c, kar = (blok, adet) => shuffle(Array.from({ length: adet }, (_, b) => b)).flatMap(b => shuffle(Array.from({ length: blok }, (_, i) => b * blok + i)));
  const rs = kar(r, N / r), cs = kar(c, N / c), ds = shuffle(Array.from({ length: N }, (_, i) => i + 1));
  const coz = rs.map(i => cs.map(j => ds[(c * (i % r) + Math.floor(i / r) + j) % N]));
  const g = coz.map(s => s.slice()), bos = shuffle(Array.from({ length: N * N }, (_, i) => i)).slice(0, bZor() ? 18 : 7);
  bos.forEach(i => g[Math.floor(i / N)][i % N] = 0);
  Object.assign(B, { N, r, c, coz, g, sabit: g.map(s => s.map(Boolean)), sec: null });
};
BCIZ.sudoku = () => `<p class="mut sm" style="margin-bottom:8px">Boş bir kareye dokun, sonra sayıyı seç. Her satırda, sütunda ve kalın çizgili kutuda 1-${B.N} birer kez olmalı.</p>
  <div class="bgrid sdk" style="--n:${B.N}">${B.g.map((s, i) => s.map((d, j) => `<button class="${B.sabit[i][j] ? 'sabit' : ''} ${B.sec && B.sec[0] === i && B.sec[1] === j ? 'sel' : ''} ${j % B.c === B.c - 1 && j < B.N - 1 ? 'sagc' : ''} ${i % B.r === B.r - 1 && i < B.N - 1 ? 'altc' : ''}" data-act="sdkSec" data-v="${i}_${j}">${d || ''}</button>`).join('')).join('')}</div>
  <div class="bpad">${Array.from({ length: B.N }, (_, i) => `<button data-act="sdkYaz" data-v="${i + 1}">${i + 1}</button>`).join('')}</div>`;
ACT.sdkSec = v => { const [i, j] = v.split('_').map(Number); if (!B.sabit[i][j]) { B.sec = [i, j]; bCiz(); } };
ACT.sdkYaz = v => {
  if (!B.sec) return toast('Önce boş bir kareye dokun');
  const [i, j] = B.sec;
  if (B.coz[i][j] !== +v) { yanlis(); return toast('Bu sayı buraya uymuyor, tekrar dene'); }
  B.g[i][j] = +v; B.sabit[i][j] = true; B.sec = null; bip(true); bCiz();
  if (B.g.every(s => s.every(Boolean))) bBitti();
};

/* ---------- 3. hafıza kartları ---------- */
BKUR.hafiza = () => { const es = shuffle(EMO).slice(0, bZor() ? 10 : 6); Object.assign(B, { kart: shuffle(es.concat(es)), acik: [], bulunan: [], kilit: false }); };
BCIZ.hafiza = () => `<p class="mut sm" style="margin-bottom:8px">İki kart aç; aynıysa açık kalır. Hepsini eşleştir!</p>
  <div class="bgrid hfz" style="--n:${bZor() ? 5 : 4}">${B.kart.map((e, i) => { const a = B.acik.includes(i) || B.bulunan.includes(i); return `<button class="${a ? 'acik' : ''} ${B.bulunan.includes(i) ? 'ok' : ''}" data-act="hfzAc" data-v="${i}">${a ? e : '❓'}</button>`; }).join('')}</div>`;
ACT.hfzAc = v => {
  const i = +v; if (B.kilit || B.acik.includes(i) || B.bulunan.includes(i)) return;
  B.acik.push(i); bCiz(); if (B.acik.length < 2) return;
  const [a, b] = B.acik;
  if (B.kart[a] === B.kart[b]) { B.bulunan.push(a, b); B.acik = []; bip(true); bCiz(); if (B.bulunan.length === B.kart.length) bBitti(); }
  else { B.kilit = true; B.hata++; const tur = B.tur; setTimeout(() => { if (B.tur === tur && !B.bitti) { B.acik = []; B.kilit = false; bCiz(); } }, 800); }
};

/* ---------- 4. karışık kelime ---------- */
function karisikYeni() { const w = B.ws[B.i]; let k; do { k = shuffle([...w]); } while (k.join('') === w && w.length > 1); B.havuz = k.map((h, i) => ({ h, i })); B.cevap = []; }
BKUR.karisik = () => { const { kat, ws } = kelimeSec(5, bZor() ? 9 : 5); Object.assign(B, { kat, ws, i: 0 }); karisikYeni(); };
BCIZ.karisik = () => `<p class="mut sm" style="margin-bottom:8px">Konu: <b>${B.kat}</b> · ${B.i + 1}/${B.ws.length}. kelime. Harflere sırayla dokun.</p>
  <div class="bcevap">${[...B.ws[B.i]].map((_, k) => `<button data-act="krsGeri" data-v="${k}">${B.cevap[k] ? B.cevap[k].h : ''}</button>`).join('')}</div>
  <div class="bharf">${B.havuz.map(x => `<button data-act="krsEkle" data-v="${x.i}" ${B.cevap.includes(x) ? 'disabled' : ''}>${x.h}</button>`).join('')}</div>
  <button class="btn ghost" style="margin-top:18px" data-act="krsIpucu">💡 İpucu: ilk harfi göster</button>`;
ACT.krsEkle = v => {
  const x = B.havuz.find(y => y.i === +v); if (!x || B.cevap.includes(x)) return;
  B.cevap.push(x); bCiz(); const w = B.ws[B.i]; if (B.cevap.length < [...w].length) return;
  if (B.cevap.map(y => y.h).join('') !== w) { yanlis(); toast('Olmadı, tekrar dene'); B.cevap = []; return setTimeout(bCiz, 500); }
  bip(true); B.i++; if (B.i >= B.ws.length) return bBitti(); karisikYeni(); setTimeout(bCiz, 450);
};
ACT.krsGeri = v => { B.cevap.splice(+v); bCiz(); };
ACT.krsIpucu = () => { const ilk = [...B.ws[B.i]][0]; B.cevap = [B.havuz.find(x => x.h === ilk)]; B.hata++; bCiz(); };

/* ---------- 5. kayan yapboz ---------- */
const komsu = (a, b, n) => Math.abs(Math.floor(a / n) - Math.floor(b / n)) + Math.abs(a % n - b % n) === 1;
BKUR.yapboz = () => {
  const n = bZor() ? 4 : 3, t = Array.from({ length: n * n }, (_, i) => (i + 1) % (n * n)); let bos = n * n - 1, son = -1;
  for (let k = 0; k < (bZor() ? 160 : 60); k++) { const ad = [bos - 1, bos + 1, bos - n, bos + n].filter(x => x >= 0 && x < n * n && komsu(x, bos, n) && x !== son); const x = pick(ad); t[bos] = t[x]; t[x] = 0; son = bos; bos = x; }
  if (t.every((d, i) => d === (i + 1) % (n * n))) { t[n * n - 1] = t[n * n - 2]; t[n * n - 2] = 0; }
  Object.assign(B, { n, t });
};
BCIZ.yapboz = () => `<p class="mut sm" style="margin-bottom:8px">Boşluğun yanındaki kareye dokunarak kaydır. Sayıları 1'den başlayarak sıraya diz. Hamle: <b>${B.hata}</b></p>
  <div class="bgrid ypb" style="--n:${B.n}">${B.t.map((d, i) => `<button class="${d ? (d === i + 1 ? 'ok' : '') : 'bos'}" data-act="ypbKay" data-v="${i}">${d || ''}</button>`).join('')}</div>`;
ACT.ypbKay = v => {
  const i = +v, bos = B.t.indexOf(0); if (!komsu(i, bos, B.n)) return;
  B.t[bos] = B.t[i]; B.t[i] = 0; B.hata++; bCiz();
  if (B.t.every((d, k) => d === (k + 1) % (B.n * B.n))) bBitti();
};

/* ---------- 6. kelime tahmin ---------- */
BKUR.tahmin = () => { const { kat, ws } = kelimeSec(1, bZor() ? 9 : 6); Object.assign(B, { kat, w: ws[0], denenen: [], can: 6 }); };
BCIZ.tahmin = () => `<p class="mut sm" style="margin-bottom:8px">Konu: <b>${B.kat}</b> · Harf seç. Yanlış harfte bir yaprak düşer.</p>
  <div class="bcan">${'🌸'.repeat(B.can)}${'🍂'.repeat(6 - B.can)}</div>
  <div class="bcevap">${[...B.w].map(h => `<button disabled>${B.denenen.includes(h) || !B.can ? h : ''}</button>`).join('')}</div>
  ${B.can ? `<div class="bharf klavye">${[...HARF].map(h => `<button data-act="thmHarf" data-v="${h}" ${B.denenen.includes(h) ? 'disabled' : ''} class="${B.denenen.includes(h) ? (B.w.includes(h) ? 'ok' : 'no') : ''}">${h}</button>`).join('')}</div>` : `<div class="card" style="text-align:center;margin-top:16px"><b>Yapraklar bitti. Kelime: ${B.w}</b><button class="btn" style="margin-top:12px" data-act="bYeni">Yeni kelime →</button></div>`}`;
ACT.thmHarf = v => {
  if (B.denenen.includes(v) || !B.can) return; B.denenen.push(v);
  if (B.w.includes(v)) { bip(true); bCiz(); if ([...B.w].every(h => B.denenen.includes(h))) bBitti(); }
  else { B.can--; yanlis(); bCiz(); }
};

/* ---------- 7. farklı olanı bul ---------- */
function farkliYeni() { const n = Math.min(bZor() ? 8 : 6, (bZor() ? 4 : 3) + Math.floor(B.i / 2)); B.n = n; B.cift = pick(FARK); if (Math.random() < 0.5) B.cift = [B.cift[1], B.cift[0]]; B.yer = R(0, n * n - 1); }
BKUR.farkli = () => { Object.assign(B, { i: 0, tur_say: 8 }); farkliYeni(); };
BCIZ.farkli = () => `<p class="mut sm" style="margin-bottom:8px">${B.i + 1}/${B.tur_say}. tur · Diğerlerinden farklı olan resme dokun.</p>
  <div class="bgrid frk" style="--n:${B.n}">${Array.from({ length: B.n * B.n }, (_, i) => `<button data-act="frkSec" data-v="${i}">${i === B.yer ? B.cift[1] : B.cift[0]}</button>`).join('')}</div>`;
ACT.frkSec = v => {
  if (+v !== B.yer) return yanlis();
  bip(true); B.i++; if (B.i >= B.tur_say) return bBitti(); farkliYeni(); bCiz();
};

const topBul = () => Object.values(S.bul || {}).reduce((a, b) => a + b, 0);
ROZET.push({ id: 'bul10', e: '🧩', ad: 'Bulmaca Sever', ac: '10 bulmaca çöz', ok: () => topBul() >= 10 }, { id: 'bul50', e: '🕵️', ad: 'Bulmaca Dedektifi', ac: '50 bulmaca çöz', ok: () => topBul() >= 50 }, { id: 'bul7', e: '🎪', ad: 'Her Telden', ac: 'Yedi bulmaca türünü de çöz', ok: () => Object.keys(BTUR).every(t => (S.bul || {})[t]) });
