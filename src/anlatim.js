/* Homework v1.9 — Sesli-görsel anlatım: "dinle ve izle" oynatıcısı, kelime vurgusu, görsel çözümlü örnekler */
const HIZKAT = () => (window.HW_TEST ? 0.02 : 1);
let KONUS = null, AN = { tk: 0, z: [] };

/* ---------- geri çağrılı seslendirme (ücretsiz cihaz sesleri) ---------- */
function konusBitir(id) { const k = KONUS; if (!k || (id && k.id !== id) || k.bitti) return; k.bitti = true; clearTimeout(k.zaman); KONUS = null; if (k.onEnd) k.onEnd(); }
window.NativeCB = {
  tts(id, tip, a) { const k = KONUS; if (!k || k.id !== id) return; if (tip === 'range') { k.gercek = true; if (k.onRange) k.onRange(a); } else if (tip === 'done') konusBitir(id); },
  stt() { }, perm() { }, ttsReady() { },
};
function konus(metin, en, onRange, onEnd) {
  const t = temiz(metin), id = 'hw' + (++ttsN), kelime = t ? t.split(' ').length : 0;
  const k = KONUS = { id, onRange, onEnd, bitti: false, t };
  if (!t) return setTimeout(() => konusBitir(id), 300 * HIZKAT());
  const sure = (900 + kelime * 430 / HIZ[S.okuHiz || 2]) * HIZKAT();
  k.zaman = setTimeout(() => konusBitir(id), sure + 3500 * HIZKAT()); k.sure = sure;
  try {
    if (window.AndroidBridge) AndroidBridge.speak(t, id, en ? 'en-US' : 'tr-TR', (en ? 0.85 : 0.95) * HIZ[S.okuHiz], 1.0);
    else if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(t), vs = speechSynthesis.getVoices(); u.lang = en ? 'en-US' : 'tr-TR'; u.rate = (en ? 0.85 : 0.95) * HIZ[S.okuHiz];
      const v = (!en && S.sesAd && vs.find(x => x.name === S.sesAd)) || vs.find(x => x.lang.replace('_', '-').startsWith(en ? 'en' : 'tr')); if (v) u.voice = v;
      u.onboundary = e => { if (KONUS === k && (e.name === 'word' || !e.name)) { k.gercek = true; if (onRange) onRange(e.charIndex); } };
      u.onend = () => konusBitir(id);
      speechSynthesis.speak(u);
    }
  } catch (e) { /* ses yok: zamanlayıcıyla devam */ }
  return k;
}
function anlatDur() { AN.tk++; AN.z.forEach(clearTimeout); AN.z = []; if (KONUS) { clearTimeout(KONUS.zaman); KONUS = null; sus(); } }
const sonra = (ms, f) => { const tk = AN.tk; AN.z.push(setTimeout(() => { if (AN.tk === tk) f(); }, ms * HIZKAT())); };

/* ---------- sahne yardımcıları ---------- */
function kel(metin) { let w = 0; return String(metin).replace(/<[^>]+>/g, '').split(/\s+/).filter(Boolean).map(tok => { const n = temiz(tok) ? temiz(tok).split(' ').length : 0, s = `<span class="w"${n ? ` data-w="${w}"` : ''}>${esc(tok)}</span>`; w += n; return s; }).join(' '); }
const SG = (j, ic, cls) => `<div class="sg ${cls || ''}" id="sg${j}">${ic}</div>`;
const cizgi = (lo, hi, yer) => `<div class="scizgi"><div class="sray"></div>${Array.from({ length: hi - lo + 1 }, (_, i) => `<span style="left:${i / (hi - lo) * 100}%" class="${(lo + i) % 5 === 0 || hi - lo <= 10 ? 'bk' : ''}"><i></i>${(lo + i) % 5 === 0 || hi - lo <= 10 ? lo + i : ''}</span>`).join('')}<div class="smk" id="smk" style="left:${(yer - lo) / (hi - lo) * 100}%">🔵</div></div>`;
const mkGit = (lo, hi, v) => () => { const m = $('#smk'); if (m) m.style.left = (v - lo) / (hi - lo) * 100 + '%'; };
const sutun = (a, b, isl, c) => `<div class="sutun"><div><u></u>${String(a).split('').map(x => `<b>${x}</b>`).join('')}</div><div><u>${isl}</u>${String(b).padStart(String(a).length, ' ').split('').map(x => `<b>${x.trim()}</b>`).join('')}</div><hr><div class="sonuc"><u></u>${String(c).padStart(String(a).length, ' ').split('').map((x, i, d) => `<b class="hane h${d.length - 1 - i}">${x.trim()}</b>`).join('')}</div></div>`;
const haneAc = n => () => document.querySelectorAll('.sutun .hane').forEach(e => { if (+e.className.match(/h(\d)/)[1] <= n) e.classList.add('ac'); });
const saatSvg = T => `<svg class="saat kucuk" viewBox="0 0 200 200"><circle cx="100" cy="100" r="94" fill="#fff" stroke="var(--c)" stroke-width="8"/>${Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * 30 * Math.PI / 180; return `<text x="${100 + 68 * Math.sin(a)}" y="${100 - 68 * Math.cos(a) + 7}" text-anchor="middle" font-size="19" font-weight="800" fill="#1e2337">${i + 1}</text>`; }).join('')}<line class="kol" x1="100" y1="100" x2="100" y2="56" stroke="#1e2337" stroke-width="7" stroke-linecap="round" style="transform:rotate(${T * 0.5}deg)"/><line class="kol" x1="100" y1="100" x2="100" y2="30" stroke="var(--c)" stroke-width="4.5" stroke-linecap="round" style="transform:rotate(${T * 6}deg)"/><circle cx="100" cy="100" r="6" fill="#1e2337"/></svg>`;
const emo = () => pick(['🍎', '⭐', '🐟', '🎈', '🌸', '🍪']);

/* ---------- görsel çözümlü örnekler (matematik) ---------- */
const COZ = {
  topla(m) {
    if (m <= 20) { const a = R(3, 9), b = R(2, Math.min(8, 20 - a)); return { s: [SG(0, `<h2>${a} + ${b} = ?</h2>` + kel(`Örnek: ${a} artı ${b} kaç eder?`)), SG(1, cizgi(0, 20, a) + kel(`Sayı doğrusunda ${a} sayısından başlıyoruz.`)), SG(2, kel(`${b} adım ileri sayıyoruz: ${Array.from({ length: b }, (_, i) => a + i + 1).join(', ')}.`)), SG(3, `<h2 class="cvp">${a} + ${b} = ${a + b}</h2>` + kel(`Sonuç ${a + b}.`))], act: { 2: mkGit(0, 20, a + b) } }; }
    const a = R(14, 58), b = R(13, 38), e = a % 10 + b % 10 > 9;
    return { s: [SG(0, sutun(a, b, '+', a + b) + kel(`Örnek: ${a} artı ${b}. Sayıları alt alta yazıyoruz.`)), SG(1, kel(`Önce birlikleri topluyoruz: ${a % 10} artı ${b % 10} eşittir ${a % 10 + b % 10}.${e ? ` ${(a + b) % 10} yazıyoruz, elde 1 var.` : ''}`)), SG(2, kel(`Sonra onlukları topluyoruz: ${Math.floor(a / 10)} artı ${Math.floor(b / 10)}${e ? ', eldeki 1 ile birlikte' : ''} ${Math.floor((a + b) / 10)} eder.`)), SG(3, `<h2 class="cvp">${a} + ${b} = ${a + b}</h2>` + kel(`Sonuç ${a + b}.`))], act: { 1: haneAc(0), 2: haneAc(2) } };
  },
  cikar(m) {
    if (m <= 20) { const a = R(9, 18), b = R(2, 7); return { s: [SG(0, `<h2>${a} − ${b} = ?</h2>` + kel(`Örnek: ${a} eksi ${b} kaç eder?`)), SG(1, cizgi(0, 20, a) + kel(`Sayı doğrusunda ${a} sayısından başlıyoruz.`)), SG(2, kel(`${b} adım geri sayıyoruz: ${Array.from({ length: b }, (_, i) => a - i - 1).join(', ')}.`)), SG(3, `<h2 class="cvp">${a} − ${b} = ${a - b}</h2>` + kel(`Sonuç ${a - b}.`))], act: { 2: mkGit(0, 20, a - b) } }; }
    const a = R(41, 95), b = R(13, a - 21), boz = a % 10 < b % 10;
    return { s: [SG(0, sutun(a, b, '−', a - b) + kel(`Örnek: ${a} eksi ${b}. Sayıları alt alta yazıyoruz.`)), SG(1, kel(boz ? `Birlikler: ${a % 10} sayısından ${b % 10} çıkmaz. Bir onluk bozuyoruz: ${10 + a % 10} eksi ${b % 10} eşittir ${10 + a % 10 - b % 10}.` : `Önce birlikleri çıkarıyoruz: ${a % 10} eksi ${b % 10} eşittir ${a % 10 - b % 10}.`)), SG(2, kel(`Onluklar: ${boz ? `bir onluk bozduğumuz için ${Math.floor(a / 10) - 1}` : Math.floor(a / 10)} eksi ${Math.floor(b / 10)} eşittir ${Math.floor((a - b) / 10)}.`)), SG(3, `<h2 class="cvp">${a} − ${b} = ${a - b}</h2>` + kel(`Sonuç ${a - b}.`))], act: { 1: haneAc(0), 2: haneAc(2) } };
  },
  eksik() { const a = R(3, 9), c = a + R(2, 8); return { s: [SG(0, `<h2>${a} + ▢ = ${c}</h2>` + kel(`Örnek: ${a} sayısına kaç eklersek ${c} olur?`)), SG(1, cizgi(0, 20, a) + kel(`${a} sayısından başlayıp ${c} sayısına kadar adımları sayıyoruz.`)), SG(2, kel(`${c - a} adım attık. Çıkarma ile de bulabiliriz: ${c} eksi ${a} eşittir ${c - a}.`)), SG(3, `<h2 class="cvp">▢ = ${c - a}</h2>` + kel(`Kutuya ${c - a} gelir.`))], act: { 2: mkGit(0, 20, c) } }; },
  carp(m) { const a = R(2, Math.max(2, Math.min(5, m))), b = R(2, 6), e = emo(); return { s: [SG(0, `<h2>${a} × ${b} = ?</h2>` + kel(`Örnek: ${a} çarpı ${b}. Bu, ${a} tane ${b}'li grup demektir.`)), SG(1, `<div class="egrup">${Array.from({ length: a }, (_, i) => `<div style="animation-delay:${i * 0.5}s">${e.repeat(b)} <small>${(i + 1) * b}</small></div>`).join('')}</div>` + kel(`Grupları sayalım: ${Array.from({ length: a }, (_, i) => (i + 1) * b).join(', ')}.`)), SG(2, `<h2 class="cvp">${a} × ${b} = ${a * b}</h2>` + kel(`Sonuç ${a * b}. Çarpma, tekrarlı toplamadır.`))] }; },
  bol(m) { const b = R(2, Math.max(2, Math.min(5, m))), q = R(2, 5), e = emo(); return { s: [SG(0, `<h2>${b * q} ÷ ${b} = ?</h2>` + kel(`Örnek: ${b * q} bölü ${b}. ${b * q} tane nesneyi ${b} tabağa eşit paylaştırıyoruz.`)), SG(1, `<div class="egrup tabak">${Array.from({ length: b }, (_, i) => `<div style="animation-delay:${i * 0.5}s">${e.repeat(q)}</div>`).join('')}</div>` + kel(`Her tabağa ${q} tane düşüyor.`)), SG(2, `<h2 class="cvp">${b * q} ÷ ${b} = ${q}</h2>` + kel(`Sonuç ${q}. Sağlaması: ${b} çarpı ${q} eşittir ${b * q}.`))] }; },
  kesir(m) { const n = pick(m <= 4 ? [2, 4] : [3, 4, 5, 6, 8]), q = R(2, 5); return { s: [SG(0, `<svg class="pizza kucuk" viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#d97706"/>${Array.from({ length: n }, (_, i) => `<path d="${dilim(i, n)}" class="${i ? '' : 'dolu'}"/>`).join('')}</svg>` + kel(`Örnek: Bir pizzayı ${n} eş parçaya böldük.`)), SG(1, `<h2>1/${n}</h2>` + kel(`Kırmızı parça, pizzanın ${n} parçasından 1 tanesidir. Bunu 1/${n} diye yazarız.`)), SG(2, kel(`Alttaki sayı payda: bütün kaç eş parçaya bölündü. Üstteki sayı pay: kaç parça aldık.`)), SG(3, `<h2 class="cvp">${n * q} ÷ ${n} = ${q}</h2>` + kel(`${n * q} cevizin 1/${n} kadarını bulmak için ${n} sayısına böleriz: ${q} ceviz.`))] }; },
  saat() { const h = R(1, 11); return { s: [SG(0, saatSvg(h * 60 + 30) + kel('Örnek: Bu saat kaçı gösteriyor?')), SG(1, kel('Uzun kol yelkovandır ve 6 sayısını gösteriyor. Yelkovan 6 sayısındayken saat buçuktur.')), SG(2, kel(`Kısa kol akreptir; ${h} ile ${h + 1} arasında duruyor. Akrep ${h} sayısını geçmiş.`)), SG(3, `<h2 class="cvp">${h} buçuk</h2>` + kel(`Öyleyse saat ${h} buçuk.`))] }; },
  basamak(m) { const n = m >= 999 ? R(123, 987) : R(23, 98), d = String(n).split('').map(Number), ad = ['yüzler', 'onlar', 'birler'].slice(3 - d.length), kat = [100, 10, 1].slice(3 - d.length), k = `<div class="hane3">${d.map((x, i) => `<div class="hk${i}"><b>${x}</b><small>${ad[i]}</small></div>`).join('')}</div>`; return { s: [SG(0, k + kel(`Örnek: ${n} sayısını basamaklarına ayıralım.`)), ...d.map((_, i) => { const j = d.length - 1 - i; return SG(i + 1, kel(`${ad[j][0].toLocaleUpperCase('tr') + ad[j].slice(1)} basamağında ${d[j]} var; değeri ${d[j] * kat[j]}.`)); }), SG(d.length + 1, `<h2 class="cvp">${n} = ${d.map((x, i) => x * kat[i]).join(' + ')}</h2>` + kel('Basamak değerlerini toplayınca sayının kendisini buluruz.'))] }; },
  yuvarla() { let n; do { n = R(12, 88); } while (n % 10 === 0); const lo = Math.floor(n / 10) * 10, h = Math.round(n / 10) * 10; return { s: [SG(0, `<h2>${n} → ?</h2>` + kel(`Örnek: ${n} sayısını en yakın onluğa yuvarlayalım.`)), SG(1, cizgi(lo, lo + 10, n) + kel(`${n} sayısı ${lo} ile ${lo + 10} arasındadır.`)), SG(2, kel(`Birler basamağına bakıyoruz: ${n % 10}. ${n % 10 >= 5 ? '5 ya da daha büyük olduğu için yukarı yuvarlarız.' : '5 sayısından küçük olduğu için aşağı yuvarlarız.'}`)), SG(3, `<h2 class="cvp">${n} → ${h}</h2>` + kel(`${n} sayısı ${h} sayısına yuvarlanır.`))], act: { 3: mkGit(lo, lo + 10, h) } }; },
  cevre(m) { const a = R(2, Math.min(6, Math.max(3, m))), b = a + R(1, 4); return { s: [SG(0, `<div class="dik" style="aspect-ratio:${b}/${a}"><i>${b} cm</i><u>${a} cm</u></div>` + kel(`Örnek: Kısa kenarı ${a} santimetre, uzun kenarı ${b} santimetre olan dikdörtgen.`)), SG(1, kel(`Çevre, şeklin etrafındaki tüm kenarların toplamıdır: ${a} artı ${b} artı ${a} artı ${b}.`)), SG(2, `<h2 class="cvp">2 × (${a} + ${b}) = ${2 * (a + b)} cm</h2>` + kel(`Kısaca: iki çarpı kısa ve uzun kenarın toplamı. Çevre ${2 * (a + b)} santimetre.`))] }; },
  alan(m) { const a = R(2, Math.min(4, Math.max(2, m))), b = a + R(1, 3); return { s: [SG(0, `<div class="kareler" style="grid-template-columns:repeat(${b},1fr)">${Array.from({ length: a * b }, (_, i) => `<i style="animation-delay:${i * 0.08}s"></i>`).join('')}</div>` + kel(`Örnek: Kısa kenarı ${a} santimetre, uzun kenarı ${b} santimetre olan dikdörtgen.`)), SG(1, kel(`Alan, şeklin içine sığan birim karelerin sayısıdır. ${a} sıra var ve her sırada ${b} kare var.`)), SG(2, `<h2 class="cvp">${a} × ${b} = ${a * b} cm²</h2>` + kel(`${a} çarpı ${b} eşittir ${a * b}. Alan ${a * b} santimetrekare.`))] }; },
};
function cozGenel(k) { const q = GEN[k.uret[0]](k.uret[1] || 20); return { s: [SG(0, `<h2 style="white-space:pre-line">${esc(q.s)}</h2>` + kel('Örnek soruyu birlikte çözelim.')), SG(1, kel('Çözüm: ' + q.a)), SG(2, `<h2 class="cvp">${esc(q.c[0])}</h2>` + kel('Cevap ' + q.c[0] + '.'))] }; }

/* ---------- sahneler ---------- */
function sahneKur(k, sc) {
  if (sc.tip === 'kart') { const a = sc.a; return { s: [SG(0, `<h2>${kel(a.b)}</h2>`), SG(1, `<p>${kel(a.m)}</p>`), ...(a.o ? [SG(2, `<b>Örnek:</b> ${kel(a.o)}`, 'ex')] : [])] }; }
  if (sc.tip === 'coz') { const c = COZ[k.uret[0]] ? COZ[k.uret[0]](k.uret[1] || 20) : cozGenel(k); c.s.unshift(SG('b', '<div class="rozetk">✏️ Çözümlü örnek</div>')); c.bas = 1; return c; }
  if (sc.tip === 'ozet') { const ks = k.kartlar.slice(0, 5); return { s: [SG('b', '<div class="rozetk">🗺️ Görsel özet</div>'), ...ks.map((c, i) => SG(i, `<span>${kel(c[0])}</span><em>→</em><b>${kel(c[1])}</b>`, 'ozt'))], bas: 1, en: k.ders === 'ingilizce' ? ks.map(c => ingMi(c[0], k.ders)) : null, cift: true }; }
  return { s: [SG(0, `<h2>💡 Hafıza İpucu</h2>`), SG(1, kel(k.ipucu), 'tip'), SG(2, `<p class="mut" style="font-size:15px">${kel('Harika! Konuyu bitirdin. Şimdi kartlarla pekiştir, sonra testi çöz.')}</p>`)] };
}
function anlatBasla(id) {
  const k = KONU[id], sahne = k.anlat.map(a => ({ tip: 'kart', a }));
  if (k.uret && GEN[k.uret[0]]) sahne.push({ tip: 'coz' });
  sahne.push({ tip: 'ozet' }, { tip: 'ipucu' });
  anlatDur(); O = { tur: 'anlat', id, i: 0, oyna: !!S.oku, sahne };
  return anlatCiz();
}
function anlatCiz() {
  const k = KONU[O.id], n = O.sahne.length, son = O.i === n - 1, D = DERS[k.ders];
  O.sc = sahneKur(k, O.sahne[O.i]);
  return `<div style="--c:${D.r}">${baslik(esc(k.ad), '#/k/' + O.id, `<button class="ib" data-act="anlatOyna" id="oyb" aria-label="Oynat ya da duraklat">${O.oyna ? '⏸' : '▶️'}</button>`)}
  <div class="vbar">${O.sahne.map((_, i) => `<i class="${i < O.i ? 'ok' : i === O.i ? 'on' : ''}"></i>`).join('')}</div>
  <div class="card lesson sahne ${O.oyna ? '' : 'hepsi'}">${O.sc.s.join('')}</div>
  <div class="two">${O.i ? '<button class="btn ghost" data-act="anlatGeri">← Geri</button>' : ''}${son ? gorevden ? planDugme() : `<button class="btn" style="background:${D.r}" data-go="#/k/${O.id}/kart">Kartlara geç →</button>` : `<button class="btn" style="background:${D.r}" data-act="anlatIleri">Devam →</button>`}</div>
  <p class="mut sm" style="text-align:center;margin-top:10px">${O.oyna ? 'Dinle ve izle: sayfalar kendiliğinden ilerler. Durdurmak için ⏸.' : 'Sesli anlatım için ▶️ düğmesine dokun.'}</p></div>`;
}
function sahneBasla() {
  if (!O || O.tur !== 'anlat') return;
  anlatDur(); const sc = O.sc, els = [...document.querySelectorAll('.sahne .sg')];
  if (!O.oyna) { els.forEach(e => e.classList.add('gor')); Object.values(sc.act || {}).forEach(f => f()); return; }
  const bas = sc.bas || 0; if (bas) els[0].classList.add('gor');
  const oku = j => {
    const el = els[j + bas]; if (!el) { if (O.i < O.sahne.length - 1) sonra(900, () => ACT.anlatIleri(1)); else { O.oyna = false; const b = $('#oyb'); if (b) b.textContent = '▶️'; } return; }
    el.classList.add('gor'); if (el.scrollIntoView && j) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    if (sc.act && sc.act[j]) sonra(350, sc.act[j]);
    const ws = [...el.querySelectorAll('.w[data-w]')], yak = w => ws.forEach((x, i) => x.classList.toggle('on', i === w));
    const metin = ws.map(x => x.textContent).join(' '), tk = AN.tk;
    const k = konus(metin, false, ci => { if (AN.tk === tk && k) yak(k.t.slice(0, ci).split(' ').length - 1); }, () => { if (AN.tk !== tk) return; ws.forEach(x => x.classList.remove('on')); sonra(350, () => oku(j + 1)); });
    const adim = k.sure ? k.sure / Math.max(1, ws.length) : 0; let w = 0;
    const tahmin = () => { if (AN.tk !== tk || KONUS !== k || k.gercek || w >= ws.length) return; yak(w); w++; AN.z.push(setTimeout(tahmin, adim)); };
    if (adim) AN.z.push(setTimeout(tahmin, 250 * HIZKAT()));
  };
  oku(0);
}
ACT.anlatOyna = () => { O.oyna = !O.oyna; if (!O.oyna) anlatDur(); $('#app').innerHTML = anlatCiz(); sahneBasla(); };
ACT.anlatGeri = () => { anlatDur(); O.i--; $('#app').innerHTML = anlatCiz(); sahneBasla(); window.scrollTo(0, 0); };
ACT.anlatIleri = () => {
  anlatDur(); if (O.i >= O.sahne.length - 1) return; O.i++;
  if (O.i === O.sahne.length - 1) { const r = kayit(O.id); if (!r.a) { r.a = 1; S.xp += 20; } r.son = r.son || gun(); olay('a', KONU[O.id].ders); }
  $('#app').innerHTML = anlatCiz(); sahneBasla(); window.scrollTo(0, 0);
};
