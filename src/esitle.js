/* Homework v1.11 — iPhone ve Android arasında eşitleme (kullanıcının kendi GitHub hesabındaki gizli Gist üzerinden) */
const SKEY = 'homework.sync', ES_DOSYA = 'homework-veri.json', GH = 'https://api.github.com';
const OYUN_KAYIT = ['hor1', 'matematikAdalari_v1', 'zekaormani_v1', 'atlas-v1', 'bubu.v1', 'pm', 'ps', 'pst'];
const OYUN_AD = { hor1: 'Hızlı Okuma', matematikAdalari_v1: 'Matematik Adaları', zekaormani_v1: 'Bilmece', 'atlas-v1': 'Atlas', 'bubu.v1': 'Bubu English', pm: 'Çarpım', ps: 'Çarpım', pst: 'Çarpım' };
let ES = {}; try { ES = JSON.parse(localStorage.getItem(SKEY) || '{}') || {}; } catch (e) { ES = {}; }
const GIZLI = !!(window.Android && Android.gizliOku);
const esKaydet = () => { try { const k = { ...ES }; if (GIZLI && k.token) { Android.gizliYaz(k.token); delete k.token; } localStorage.setItem(SKEY, JSON.stringify(k)); } catch (e) { /* dolu */ } };
if (GIZLI) { if (ES.token) { ES.tasindi = 1; esKaydet(); } else if (ES.gist) { const t = Android.gizliOku(); if (t) ES.token = t; } }
if (ES.repo) { ES = { eski: 1 }; esKaydet(); } // v1.10'un depo bağlantısı: yeniden bağlanmak gerekir
const esBagli = () => !!ES.token;
let esDurum = { mesaj: '', hata: false, calisiyor: false }, esZaman = null, esZamanNe = 0;
const ozet = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h + ':' + s.length; };
const b64e = s => btoa(unescape(encodeURIComponent(s))), b64d = s => decodeURIComponent(escape(atob(String(s).replace(/\s/g, ''))));
const ghBaslik = govde => ({ Authorization: 'Bearer ' + ES.token, Accept: 'application/vnd.github+json', ...(govde ? { 'Content-Type': 'application/json' } : {}) });
const ghIstek = (yol, method, govde, ek) => fetch(GH + yol, { method: method || 'GET', headers: { ...ghBaslik(govde), ...(ek || {}) }, body: govde ? JSON.stringify(govde) : undefined, cache: 'no-store' });
const ghHata = r => { throw r.status === 401 || r.status === 403 ? 'yetki' : r.status === 404 ? 'gist' : 'sunucu'; };
// Gist'i bul (aynı anahtarla bağlanan ikinci cihaz aynısını bulur); yoksa gizli olarak oluştur
async function gistBul() {
  const r = await ghIstek('/gists?per_page=100'); if (r.status !== 200) ghHata(r);
  const g = (await r.json()).find(x => x.files && x.files[ES_DOSYA]);
  if (g) { ES.gist = g.id; ES.etag = null; return; }
  const y = await ghIstek('/gists', 'POST', { description: 'Homework eşitleme verisi (uygulama tarafından yönetilir)', public: false, files: { [ES_DOSYA]: { content: '{}' } } });
  if (y.status !== 201) ghHata(y);
  ES.gist = (await y.json()).id; ES.etag = null;
}
// {ayni:true} = son eşitlemeden beri değişmemiş; yoksa {U: uzaktaki kayıt}
async function gistOku() {
  const r = await ghIstek('/gists/' + ES.gist, 'GET', null, ES.etag ? { 'If-None-Match': ES.etag } : null);
  if (r.status === 304) return { ayni: true };
  if (r.status !== 200) ghHata(r);
  const j = await r.json(), f = j.files && j.files[ES_DOSYA]; let metin = f ? f.content : '';
  if (f && f.truncated && f.raw_url) metin = await (await fetch(f.raw_url, { cache: 'no-store' })).text();
  let U = null; try { U = JSON.parse(metin); } catch (e) { U = null; }
  return { U, etag: r.headers.get('ETag') };
}
const gistYaz = govde => ghIstek('/gists/' + ES.gist, 'PATCH', { files: { [ES_DOSYA]: { content: JSON.stringify(govde) } } });
// süre sayacı ve zaman damgası dışındaki kayıt: yalnızca bunlar değiştiyse çalışırken eşitlenir
// anahtar sırasından bağımsız metin; atla: zaman damgası ve süre sayacı dışarıda bırakılır (yalnızca bunlar değiştiyse çalışırken yazılmaz)
const kanon = (v, atla) => v == null ? '' : JSON.stringify(v,(k, x) => (atla && (k === 'gt' || k === 'sn') ? undefined : x && typeof x === 'object' && !Array.isArray(x) ? Object.keys(x).sort().reduce((o, a) => { o[a] = x[a]; return o; }, {}) : x));

/* ---------- birleştirme: iki cihazın kaydını kayıpsız bir araya getirir ---------- */
const enb = (a, b) => Math.max(a || 0, b || 0);
function birlestir(Y, U, taban) {
  if (!U || !U.sinif) return Y;
  if (!Y.sinif || !Y.ad) return U;
  const uzakYeni = (U.gt || 0) > (Y.gt || 0), N = uzakYeni ? U : Y, E = uzakYeni ? Y : U, B = { ...E, ...N };
  const anahtarlar = (a, b) => [...new Set([...Object.keys(a || {}), ...Object.keys(b || {})])];
  B.konu = {};
  anahtarlar(Y.konu, U.konu).forEach(id => {
    const a = (Y.konu || {})[id] || {}, b = (U.konu || {})[id] || {}, o = {};
    ['a', 'k', 'e', 'sv'].forEach(f => { if (a[f] || b[f]) o[f] = 1; });
    ['t', 'n', 'tk'].forEach(f => { if (a[f] != null || b[f] != null) o[f] = Math.max(a[f] == null ? -1 : a[f], b[f] == null ? -1 : b[f]); });
    if (a.son || b.son) o.son = (a.son || '') > (b.son || '') ? a.son : b.son;
    B.konu[id] = o;
  });
  B.log = {};
  anahtarlar(Y.log, U.log).forEach(g => {
    const a = (Y.log || {})[g] || {}, b = (U.log || {})[g] || {}, o = {};
    anahtarlar(a, b).forEach(f => { if (f === 'ders') o.ders = { ...(a.ders || {}), ...(b.ders || {}) }; else o[f] = enb(a[f], b[f]); });
    B.log[g] = o;
  });
  B.srs = {};
  anahtarlar(Y.srs, U.srs).forEach(q => { const a = (Y.srs || {})[q], b = (U.srs || {})[q]; B.srs[q] = !a ? b : !b ? a : (a.z || b.z) ? ((b.z || 0) > (a.z || 0) ? b : a) : (b.b > a.b || (b.b === a.b && b.t > a.t)) ? b : a; });
  B.rozet = { ...(U.rozet || {}), ...(Y.rozet || {}) };
  anahtarlar(Y.rozet, U.rozet).forEach(r => { const a = (Y.rozet || {})[r], b = (U.rozet || {})[r]; if (a && b) B.rozet[r] = a < b ? a : b; });
  B.temalar = [...new Set([...(Y.temalar || []), ...(U.temalar || [])])].sort();
  B.avlar = [...new Set([...(Y.avlar || []), ...(U.avlar || [])])].sort();
  ['bul', 'mini'].forEach(f => { B[f] = {}; anahtarlar(Y[f], U[f]).forEach(k => B[f][k] = enb((Y[f] || {})[k], (U[f] || {})[k])); });
  B.dlog = {};
  anahtarlar(Y.dlog, U.dlog).forEach(d => { const a = (Y.dlog || {})[d], b = (U.dlog || {})[d]; B.dlog[d] = !a ? b : !b ? a : (b.n > a.n ? b : a); });
  B.dzt = {};
  anahtarlar(Y.dzt, U.dzt).forEach(d => { const a = (Y.dzt || {})[d], b = (U.dzt || {})[d]; B.dzt[d] = !a ? b : !b ? a : (b.g > a.g ? b : a); });
  ['kusursuz', 'ogr', 'haftaTam', 'miniN', 'svGor'].forEach(f => B[f] = enb(Y[f], U[f]));
  // jeton ve puan: son eşitlemeden beri bu cihazda kazanılan/harcanan fark, uzaktaki değere eklenir
  ['jeton', 'xp'].forEach(f => { B[f] = taban && taban[f] != null ? Math.max(0, (U[f] || 0) + ((Y[f] || 0) - taban[f])) : enb(Y[f], U[f]); });
  const sonGunYeni = (U.sonGun || '') > (Y.sonGun || '') ? U : Y;
  B.sonGun = sonGunYeni.sonGun; B.seri = (U.sonGun || '') === (Y.sonGun || '') ? enb(U.seri, Y.seri) : sonGunYeni.seri;
  const pa = Y.plan, pb = U.plan;
  if (pa && pb && pa.hafta && pa.hafta === pb.hafta && pa.sinif === pb.sinif) B.plan = { ...(uzakYeni ? pb : pa), td: { ...pa.td, ...pb.td }, od: { ...pa.od, ...pb.od }, tkOk: pa.tkOk || pb.tkOk ? 1 : 0, bitti: pa.bitti || pb.bitti ? 1 : 0 };
  else B.plan = !pa ? pb : !pb ? pa : ((pb.hafta || '') > (pa.hafta || '') ? pb : pa);
  const ga = Y.gorev || {}, gb = U.gorev || {};
  B.gorev = ga.hd === gb.hd ? { ...ga, ...gb, h: { ...(ga.h || {}), ...(gb.h || {}) } } : ((gb.hd || '') > (ga.hd || '') ? gb : ga);
  if ((Y.ayarT || 0) !== (U.ayarT || 0)) {
    const A = (Y.ayarT || 0) > (U.ayarT || 0) ? Y : U;
    ['ad', 'sinif', 'hedef', 'planY', 'limit'].forEach(f => { if (A[f] != null) B[f] = A[f]; });
    B.ayarT = A.ayarT;
  }
  B.molaGec = (Y.molaGec || '') > (U.molaGec || '') ? Y.molaGec : U.molaGec;
  B.gt = enb(Y.gt, U.gt);
  return B;
}

/* ---------- oyun kayıtları: oyun başına, en son değişen cihazınki ---------- */
const yedekle = (k, v) => { try { localStorage.setItem('homework.yedek.' + k, v); ES.yedek = 1; } catch (e) { /* dolu */ } };
function oyunBirlestir(uzak) {
  const cikti = {}; ES.oyun = ES.oyun || {};
  OYUN_KAYIT.forEach(k => {
    let v = null; try { v = localStorage.getItem(k); } catch (e) { /* yok */ }
    const m = ES.oyun[k], u = (uzak || {})[k], h = ozet(v || '');
    if (!m && v != null && u && u.v != null && u.v !== v) {
      ES.celisk = ES.celisk || {};
      if (!ES.secim) { ES.celisk[k] = 1; cikti[k] = u; return; } // veli seçene kadar iki taraf da olduğu gibi kalır
      delete ES.celisk[k];
      if (ES.secim === 'bu') { yedekle(k, u.v); const t = Date.now(); ES.oyun[k] = { h, t }; cikti[k] = { v, t }; }
      else { yedekle(k, v); try { localStorage.setItem(k, u.v); } catch (e) { /* dolu */ } ES.oyun[k] = { h: ozet(u.v), t: u.t }; cikti[k] = u; }
      return;
    }
    if (ES.celisk) delete ES.celisk[k];
    const yerelT = !m ? 0 : m.h !== h ? Date.now() : m.t || 0; // hiç eşitlenmemişse uzaktaki önceliklidir
    if (u && u.v != null && (u.t > yerelT || v == null)) { try { localStorage.setItem(k, u.v); } catch (e) { /* dolu */ } ES.oyun[k] = { h: ozet(u.v), t: u.t }; cikti[k] = u; }
    else if (v != null) { const t = yerelT || Date.now(); ES.oyun[k] = { h, t }; cikti[k] = { v, t }; }
  });
  delete ES.secim;
  if (ES.celisk && !Object.keys(ES.celisk).length) delete ES.celisk;
  return cikti;
}

/* ---------- eşitleme döngüsü ---------- */
const ES_HATA = { yetki: 'Erişim anahtarı geçersiz ya da Gist izni yok. Anahtarı "gist" izniyle yeniden üretin.', gist: 'Eşitleme kaydı bulunamadı; yeniden oluşturulacak.', ag: 'İnternet bağlantısı yok; bağlantı gelince yeniden denenecek.', sunucu: 'GitHub şu an yanıt vermiyor; daha sonra yeniden denenecek.' };
function esDurumCiz() { const e = $('#esDurum'); if (e) e.innerHTML = esDurumMetin(); }
function esDurumMetin() {
  if (esDurum.calisiyor) return '⏳ Eşitleniyor…';
  if (esDurum.hata) return '⚠️ ' + esDurum.mesaj;
  if (!ES.son) return 'Henüz eşitlenmedi.';
  const dkOnce = Math.round((Date.now() - ES.son) / 60000);
  return '✅ Son eşitleme: ' + (dkOnce < 1 ? 'az önce' : dkOnce < 60 ? dkOnce + ' dk önce' : new Date(ES.son).toLocaleString('tr-TR'));
}
let O_degisti = false, esTekrar = false;
// zamanli: çalışırken 20 sn'de bir gelen çağrı; yalnızca anlamlı değişiklik varsa yazar
async function esitle(elle, zamanli) {
  if (!esBagli()) return false;
  if (esDurum.calisiyor) { esTekrar = true; return false; }
  esDurum.calisiyor = true; esDurumCiz(); let tamam = false;
  try {
    if (!ES.gist) await gistBul();
    let o;
    try { o = await gistOku(); } catch (e) { if (e !== 'gist') throw e; ES.gist = null; await gistBul(); o = await gistOku(); }
    const onceS = JSON.stringify(S);
    if (!o.ayni) { S = birlestir(S, o.U && o.U.S, ES.taban); varsayilan(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* dolu */ } ES.etag = o.etag || null; }
    const oyun = oyunBirlestir(o.ayni ? null : o.U && o.U.oyun);
    if (JSON.stringify(S) !== onceS) O_degisti = true;
    let govde = { v: 1, S, oyun }; if (JSON.stringify(govde).length > 900000) govde = { v: 1, S, oyun: {} };
    if (ES.celisk) ES.etag = null; // seçim bekleniyor: her seferinde uzaktaki tam okunsun
    const tam = ozet(kanon(govde)), ic = ozet(kanon(S, true)) + ozet(kanon(oyun));
    const U = o.ayni ? null : o.U, uzakTam = o.ayni ? ES.sonOzet : U ? ozet(kanon({ v: 1, S: U.S, oyun: U.oyun || {} })) : '', uzakIc = o.ayni ? ES.icOzet : U ? ozet(kanon(U.S, true)) + ozet(kanon(U.oyun || {})) : '';
    const yaz = tam !== uzakTam && !(zamanli && ic === uzakIc);
    if (yaz) { const w = await gistYaz({ ...govde, t: Date.now() }); if (w.status !== 200) ghHata(w); ES.etag = null; }
    ES.sonOzet = yaz ? tam : uzakTam;
    ES.icOzet = yaz ? ic : uzakIc; ES.son = Date.now(); ES.taban = { jeton: S.jeton, xp: S.xp }; esKaydet(); tamam = true;
    esDurum = { mesaj: '', hata: false, calisiyor: false };
  } catch (e) {
    if (typeof e !== 'string' && window.console) console.warn('Eşitleme:', e);
    esDurum = { hata: true, mesaj: ES_HATA[typeof e === 'string' ? e : 'ag'] || ES_HATA.ag, calisiyor: false };
  }
  esDurum.calisiyor = false; esDurumCiz();
  // soru çözerken, anlatımda, oyunda ekran yenilenmez; gelen veri arka planda kayda eklenir
  if (O_degisti && (!rota[0] || rota[0] === 'dersler') && !$('#fad')) { O_degisti = false; ciz(); }
  if (elle) toast(esDurum.hata ? esDurum.mesaj : 'Eşitlendi');
  if (esTekrar) { esTekrar = false; esitlePlanla(3000); }
  return tamam;
}
function esitlePlanla(ms) {
  if (!esBagli()) return; const ne = Date.now() + (ms || 20000);
  if (esZaman && esZamanNe <= ne) return;
  clearTimeout(esZaman); esZamanNe = ne; esZaman = setTimeout(() => { esZaman = null; esitle(false, true); }, ne - Date.now());
}
document.addEventListener('visibilitychange', () => { if (esBagli()) esitle(); }); // arka plana alınınca ve geri dönünce
window.addEventListener('pagehide', () => { if (esBagli()) esitle(); });
window.addEventListener('online', () => esitle());

/* ---------- veli ekranı bölümü ---------- */
function esitleBolum() {
  if (esBagli()) return `<div class="sec">Cihazlar arası eşitleme</div><div class="card"><b>🔄 Eşitleme açık</b><div class="mut sm">Veriler GitHub hesabınızdaki gizli bir Gist'te tutuluyor; arada başka sunucu yok.</div><p class="sm" id="esDurum" style="margin:8px 0">${esDurumMetin()}</p>
  <div class="two" style="margin-top:0"><button class="btn" data-act="esSimdi">Şimdi eşitle</button><button class="btn ghost" data-act="esKes">Bağlantıyı kes</button></div>
  <p class="mut sm" style="margin-top:10px">Diğer cihazda da Veli ekranına <b>aynı anahtarı</b> girin; aynı kaydı kendiliğinden bulur. Uygulama açılınca, uygulamaya dönünce, çalışırken yaklaşık 20 saniyede bir ve arka plana alınınca eşitlenir. İlerleme, jeton, rozetler ve büyük oyunların kayıtları aktarılır.</p>
  ${ES.celisk ? `<div class="oneri uyari" style="margin-top:10px"><span>⚠️</span><p><b>Oyun kayıtları iki cihazda farklı</b> (${[...new Set(Object.keys(ES.celisk).map(k => OYUN_AD[k]))].join(', ')}). Hangisi kalsın?</p></div><div class="two" style="margin-top:8px"><button class="btn" data-act="esSec" data-v="bu">Bu cihazdaki</button><button class="btn" data-act="esSec" data-v="uzak">Diğer cihazdaki</button></div>` : ''}
  ${ES.yedek ? '<button class="btn ghost" style="margin-top:10px" data-act="esGeriAl">Seçimden önceki oyun kayıtlarına dön</button>' : ''}
  ${ES.tasindi ? '<p class="mut sm" style="margin-top:8px">Anahtarınız eski telefon yedeklerinde kalmış olabilir. GitHub\'da yeni bir anahtar üretip yeniden bağlanmanız önerilir.</p>' : ''}</div>`;
  return `<div class="sec">Cihazlar arası eşitleme</div><div class="card"><b>📱 iPhone ve Android'de aynı ilerleme</b>
  ${ES.eski ? '<p class="sm" style="color:var(--no);margin-top:6px">Eşitleme yöntemi değişti (artık depo gerekmiyor). Lütfen aşağıdaki gibi bir anahtarla yeniden bağlanın; ilerlemeniz cihazda duruyor.</p>' : ''}
  <p class="mut sm" style="margin:6px 0 10px">Veriler kendi GitHub hesabınızda gizli bir notta (Gist) tutulur; arada başka sunucu yoktur. Kurulum bir kez yapılır:</p>
  <ol class="adimlar"><li>github.com → Settings → Developer settings → Personal access tokens → <b>Tokens (classic)</b> → Generate new token. İzinlerden <b>yalnızca "gist"</b> kutusunu işaretleyin ve anahtarı üretin.</li><li>Üretilen anahtarı aşağıya, <b>her iki cihazda</b> girin. Gizli Gist kendiliğinden oluşturulur.</li></ol>
  <label class="f">Erişim anahtarı (token)</label><input type="text" id="esToken" placeholder="ghp_…" autocapitalize="off" autocomplete="off" spellcheck="false">
  <p class="sm" id="esDurum" style="margin:8px 0;${esDurum.hata ? 'color:var(--no)' : ''}">${esDurum.hata ? '⚠️ ' + esDurum.mesaj : ''}</p>
  <button class="btn" data-act="esBaglan">Bağlan ve eşitle</button>
  <p class="mut sm" style="margin-top:10px">Anahtar yalnızca bu cihazda saklanır; ${GIZLI ? 'telefon yedeğine ve ' : ''}uygulamanın koduna yazılmaz. Anahtarı kimseyle paylaşmayın.</p></div>`;
}
ACT.esBaglan = async () => {
  const token = $('#esToken').value.trim();
  if (token.length < 20) return toast('Erişim anahtarını yapıştırın');
  ES = { token, oyun: {} }; esDurum = { mesaj: '', hata: false, calisiyor: false };
  const ok = await esitle(true);
  if (ok) esKaydet(); else { const d = esDurum; ES = {}; esDurum = d; }
  ciz();
};
ACT.esSimdi = () => esitle(true);
ACT.esSec = async v => { ES.secim = v; ES.etag = null; await esitle(true); ciz(); };
ACT.esGeriAl = async () => {
  if (!confirm('Oyun kayıtları seçimden önceki haline dönsün mü?')) return;
  OYUN_KAYIT.forEach(k => { try { const y = localStorage.getItem('homework.yedek.' + k); if (y == null) return; const v = localStorage.getItem(k); localStorage.setItem(k, y); if (v != null) localStorage.setItem('homework.yedek.' + k, v); } catch (e) { /* yok */ } });
  await esitle(true); ciz();
};
ACT.esKes = () => { if (confirm('Bu cihazda eşitleme kapatılsın mı? İlerleme cihazda ve GitHub hesabınızdaki Gist\'te kalır.')) { ES = {}; try { localStorage.removeItem(SKEY); if (GIZLI) Android.gizliYaz(''); } catch (e) { /* yok */ } esDurum = { mesaj: '', hata: false, calisiyor: false }; ciz(); } };
