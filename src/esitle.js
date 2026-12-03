/* Homework v1.10 — iPhone ve Android arasında eşitleme (kullanıcının özel GitHub deposu üzerinden) */
const SKEY = 'homework.sync', ES_DOSYA = 'homework.json';
const OYUN_KAYIT = ['hor1', 'matematikAdalari_v1', 'zekaormani_v1', 'atlas-v1', 'bubu.v1'];
let ES = {}; try { ES = JSON.parse(localStorage.getItem(SKEY) || '{}') || {}; } catch (e) { ES = {}; }
const esKaydet = () => { try { localStorage.setItem(SKEY, JSON.stringify(ES)); } catch (e) { /* dolu */ } };
const esBagli = () => !!(ES.repo && ES.token);
let esDurum = { mesaj: '', hata: false, calisiyor: false }, esZaman = null, esZamanNe = 0;
const ozet = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h + ':' + s.length; };
const b64e = s => btoa(unescape(encodeURIComponent(s))), b64d = s => decodeURIComponent(escape(atob(String(s).replace(/\s/g, ''))));
const ghBaslik = govde => ({ Authorization: 'Bearer ' + ES.token, Accept: 'application/vnd.github+json', ...(govde ? { 'Content-Type': 'application/json' } : {}) });
const ghDosya = (method, govde) => fetch(`https://api.github.com/repos/${ES.repo}/contents/${ES_DOSYA}` + (method === 'GET' ? '?t=' + Date.now() : ''), { method, headers: ghBaslik(govde), body: govde ? JSON.stringify(govde) : undefined, cache: 'no-store' });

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
  anahtarlar(Y.srs, U.srs).forEach(q => { const a = (Y.srs || {})[q], b = (U.srs || {})[q]; B.srs[q] = !a ? b : !b ? a : (b.b > a.b || (b.b === a.b && b.t > a.t)) ? b : a; });
  B.rozet = { ...(U.rozet || {}), ...(Y.rozet || {}) };
  anahtarlar(Y.rozet, U.rozet).forEach(r => { const a = (Y.rozet || {})[r], b = (U.rozet || {})[r]; if (a && b) B.rozet[r] = a < b ? a : b; });
  B.temalar = [...new Set([...(Y.temalar || []), ...(U.temalar || [])])];
  B.avlar = [...new Set([...(Y.avlar || []), ...(U.avlar || [])])];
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
  if (pa && pb && pa.gun === pb.gun && pa.sinif === pb.sinif) B.plan = { ...(uzakYeni ? pb : pa), td: { ...pa.td, ...pb.td }, od: { ...pa.od, ...pb.od }, tkOk: pa.tkOk || pb.tkOk ? 1 : 0, bitti: pa.bitti || pb.bitti ? 1 : 0 };
  else B.plan = !pa ? pb : !pb ? pa : (pb.gun > pa.gun ? pb : pa);
  const ga = Y.gorev || {}, gb = U.gorev || {};
  B.gorev = ga.hd === gb.hd ? { ...ga, ...gb, h: { ...(ga.h || {}), ...(gb.h || {}) } } : ((gb.hd || '') > (ga.hd || '') ? gb : ga);
  B.gt = enb(Y.gt, U.gt);
  return B;
}

/* ---------- oyun kayıtları: oyun başına, en son değişen cihazınki ---------- */
function oyunBirlestir(uzak) {
  const cikti = {}; ES.oyun = ES.oyun || {};
  OYUN_KAYIT.forEach(k => {
    let v = null; try { v = localStorage.getItem(k); } catch (e) { /* yok */ }
    const m = ES.oyun[k], u = (uzak || {})[k], h = ozet(v || '');
    const yerelT = !m ? 0 : m.h !== h ? Date.now() : m.t || 0; // hiç eşitlenmemişse uzaktaki önceliklidir
    if (u && u.v != null && (u.t > yerelT || v == null)) { try { localStorage.setItem(k, u.v); } catch (e) { /* dolu */ } ES.oyun[k] = { h: ozet(u.v), t: u.t }; cikti[k] = u; }
    else if (v != null) { const t = yerelT || Date.now(); ES.oyun[k] = { h, t }; cikti[k] = { v, t }; }
  });
  return cikti;
}

/* ---------- eşitleme döngüsü ---------- */
const ES_HATA = { yetki: 'Erişim anahtarı geçersiz ya da bu depoya yazma izni yok.', depo: 'Depo bulunamadı. Depo adını ve anahtarın bu depoyu kapsadığını kontrol edin.', ag: 'İnternet bağlantısı yok; bağlantı gelince yeniden denenecek.', sunucu: 'GitHub şu an yanıt vermiyor; daha sonra yeniden denenecek.' };
function esDurumCiz() { const e = $('#esDurum'); if (e) e.innerHTML = esDurumMetin(); }
function esDurumMetin() {
  if (esDurum.calisiyor) return '⏳ Eşitleniyor…';
  if (esDurum.hata) return '⚠️ ' + esDurum.mesaj;
  if (!ES.son) return 'Henüz eşitlenmedi.';
  const dkOnce = Math.round((Date.now() - ES.son) / 60000);
  return '✅ Son eşitleme: ' + (dkOnce < 1 ? 'az önce' : dkOnce < 60 ? dkOnce + ' dk önce' : new Date(ES.son).toLocaleString('tr-TR'));
}
async function esitle(elle) {
  if (!esBagli() || esDurum.calisiyor) return false;
  esDurum.calisiyor = true; esDurumCiz(); let tamam = false;
  try {
    for (let deneme = 0; deneme < 2 && !tamam; deneme++) {
      const r = await ghDosya('GET'); let U = null, sha = null;
      if (r.status === 200) { const j = await r.json(); sha = j.sha; try { U = JSON.parse(b64d(j.content)); } catch (e) { U = null; } }
      else if (r.status === 401 || r.status === 403) throw 'yetki';
      else if (r.status === 404) { const d = await fetch('https://api.github.com/repos/' + ES.repo, { headers: ghBaslik(), cache: 'no-store' }); if (d.status !== 200) throw d.status === 401 || d.status === 403 ? 'yetki' : 'depo'; }
      else throw 'sunucu';
      const onceS = JSON.stringify(S), B = birlestir(S, U && U.S, ES.taban), oyun = oyunBirlestir(U && U.oyun);
      S = B; varsayilan(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* dolu */ }
      O_degisti = JSON.stringify(S) !== onceS;
      let govde = { v: 1, S, oyun }; if (JSON.stringify(govde).length > 900000) govde = { v: 1, S, oyun: {} };
      if (U && JSON.stringify({ v: 1, S: U.S, oyun: U.oyun }) === JSON.stringify(govde)) { tamam = true; break; }
      const w = await ghDosya('PUT', { message: 'Homework eşitleme', content: b64e(JSON.stringify({ ...govde, t: Date.now() })), ...(sha ? { sha } : {}) });
      if (w.status === 200 || w.status === 201) tamam = true;
      else if (w.status === 401 || w.status === 403) throw 'yetki';
      else if (w.status === 404) throw 'depo';
      else if (!((w.status === 409 || w.status === 422) && deneme === 0)) throw 'sunucu';
    }
    if (tamam) { ES.son = Date.now(); ES.taban = { jeton: S.jeton, xp: S.xp }; esKaydet(); esDurum = { mesaj: '', hata: false, calisiyor: false }; }
    else throw 'sunucu';
  } catch (e) {
    esDurum = { hata: true, mesaj: ES_HATA[typeof e === 'string' ? e : 'ag'] || ES_HATA.ag, calisiyor: false };
  }
  esDurum.calisiyor = false; esDurumCiz();
  if (O_degisti && (!rota[0] || rota[0] === 'dersler') && !$('#fad')) { O_degisti = false; ciz(); }
  if (elle) toast(esDurum.hata ? esDurum.mesaj : 'Eşitlendi');
  return tamam;
}
let O_degisti = false;
function esitlePlanla(ms) {
  if (!esBagli()) return; const ne = Date.now() + (ms || 600000);
  if (esZaman && esZamanNe <= ne) return;
  clearTimeout(esZaman); esZamanNe = ne; esZaman = setTimeout(() => { esZaman = null; esitle(); }, ne - Date.now());
}
document.addEventListener('visibilitychange', () => { if (esBagli()) { if (document.hidden) esitle(); else if (Date.now() - (ES.son || 0) > 120000) esitle(); } });
window.addEventListener('online', () => esitle());

/* ---------- veli ekranı bölümü ---------- */
function esitleBolum() {
  if (esBagli()) return `<div class="sec">Cihazlar arası eşitleme</div><div class="card"><b>🔄 Eşitleme açık</b><div class="mut sm">Depo: ${esc(ES.repo)}</div><p class="sm" id="esDurum" style="margin:8px 0">${esDurumMetin()}</p>
  <div class="two" style="margin-top:0"><button class="btn" data-act="esSimdi">Şimdi eşitle</button><button class="btn ghost" data-act="esKes">Bağlantıyı kes</button></div>
  <p class="mut sm" style="margin-top:10px">Diğer cihazda da Veli ekranına aynı depo adını ve erişim anahtarını girin. Uygulama açılınca ve çalıştıkça kendiliğinden eşitlenir; ilerleme, jeton, rozetler ve altı büyük oyunun kayıtları aktarılır.</p></div>`;
  return `<div class="sec">Cihazlar arası eşitleme</div><div class="card"><b>📱 iPhone ve Android'de aynı ilerleme</b>
  <p class="mut sm" style="margin:6px 0 10px">Veriler sizin özel GitHub deponuzda saklanır. Kurulum bir kez yapılır:</p>
  <ol class="adimlar"><li>github.com'da <b>özel (Private)</b> bir depo açın, örneğin <b>homework-veri</b>.</li><li>GitHub → Settings → Developer settings → Personal access tokens → <b>Fine-grained tokens</b> → Generate new token. "Only select repositories" ile yalnızca bu depoyu seçin; Repository permissions → <b>Contents: Read and write</b>.</li><li>Depo adını ve üretilen anahtarı aşağıya, <b>her iki cihazda</b> girin.</li></ol>
  <label class="f">Depo (kullanıcı/depo)</label><input type="text" id="esRepo" placeholder="kullaniciadi/homework-veri" autocapitalize="off" autocomplete="off" value="${esc(ES.repo || '')}">
  <label class="f">Erişim anahtarı (token)</label><input type="text" id="esToken" placeholder="github_pat_…" autocapitalize="off" autocomplete="off" spellcheck="false">
  <p class="sm" id="esDurum" style="margin:8px 0;${esDurum.hata ? 'color:var(--no)' : ''}">${esDurum.hata ? '⚠️ ' + esDurum.mesaj : ''}</p>
  <button class="btn" data-act="esBaglan">Bağlan ve eşitle</button>
  <p class="mut sm" style="margin-top:10px">Anahtar yalnızca bu cihazda saklanır, yedeğe ve uygulamanın koduna girmez. Anahtarı kimseyle paylaşmayın.</p></div>`;
}
ACT.esBaglan = async () => {
  const repo = $('#esRepo').value.trim().replace(/^https?:\/\/github\.com\//, '').replace(/\.git$/, '').replace(/\/$/, ''), token = $('#esToken').value.trim();
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) return toast('Depo adını kullanıcı/depo biçiminde yazın');
  if (token.length < 20) return toast('Erişim anahtarını yapıştırın');
  ES = { repo, token, oyun: {} }; esDurum = { mesaj: '', hata: false, calisiyor: false };
  const ok = await esitle(true);
  if (ok) esKaydet(); else { const d = esDurum; ES = { repo }; esDurum = d; }
  ciz();
};
ACT.esSimdi = () => esitle(true);
ACT.esKes = () => { if (confirm('Bu cihazda eşitleme kapatılsın mı? İlerleme cihazda ve depoda kalır.')) { ES = {}; try { localStorage.removeItem(SKEY); } catch (e) { /* yok */ } esDurum = { mesaj: '', hata: false, calisiyor: false }; ciz(); } };
