{
// Halaman ini hanya antarmuka: hak admin yang sebenarnya dijaga aturan RLS di database.
const $ = i => document.getElementById(i), app = $('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const sb = supabase.createClient(JACU.url, JACU.key, { auth: { flowType: 'pkce' } });
const q = async p => { const { data, error } = await p; if (error) throw error; return data };
const DAY = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], ORD = [1, 2, 3, 4, 5, 6, 0];
const TAG = { pagi: 'KoPag (kopi pagi)', jam24: '24 jam', hemat: 'Ramah dompet', musholla: 'Ada musholla', hewan: 'Bawa anabul', tenang: 'Tenang', taman: 'Rimbun (taman)', kerja: 'Nugas & WFC', slowbar: 'Seduh manual', sembunyi: 'Sarang rahasia', ramai: 'Ramai' };
const ART = { window: 'Jendela', joglo: 'Rumah', brew: 'Seduh', lamp: 'Bar', garden: 'Taman', cup: 'Cangkir' };
const ST = { draft: 'Draf', published: 'Tayang', closed: 'Tutup permanen' };
let shops = [], news = [], reps = [], sugs = [], fotos = [], surl = {}, tab = 'kedai', edit = null, find = '', only = '', tt, busy = false;
$('brand').innerHTML = JACU_ART.MARK + 'Jacu';
const toast = m => { $('toast').textContent = m; $('toast').hidden = false; clearTimeout(tt); tt = setTimeout(() => $('toast').hidden = true, 3200) };
const t2m = t => +t.slice(0, 2) * 60 + +t.slice(3), m2t = m => String(Math.floor(m % 1440 / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50).replace(/-+$/, '');
const when = d => new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Jakarta' });
const by = id => shops.find(s => s.id === id);

async function load() {
  [shops, news, reps, sugs, fotos] = await Promise.all([
    (async () => { const r = []; for (let i = 0; ; i += 1000) { const p = await q(sb.from('shops').select('*').order('name').order('id').range(i, i + 999)); r.push(...p); if (p.length < 1000) return r } })(), q(sb.from('news').select('*').order('created_at', { ascending: false }).limit(100)),
    q(sb.from('review_reports').select('review_id,reviews(id,shop_id,rating,body,hidden,created_at,profiles!reviews_user_id_fkey(name))').limit(1000)),
    q(sb.from('shop_suggestions').select('*,profiles!shop_suggestions_user_id_fkey(name)').eq('status', 'pending').order('created_at').limit(200)),
    q(sb.from('shop_photos').select('*,profiles!shop_photos_user_id_fkey(name),photo_reports(user_id)').order('status', { ascending: false }).order('created_at', { ascending: false }).limit(1000))
  ]);
  const p = fotos.filter(f => f.status === 'pending').map(f => f.path); surl = {};
  if (p.length) (await q(sb.storage.from('foto-masuk').createSignedUrls(p, 3600))).forEach(x => surl[x.path] = x.signedUrl);
}
function home() {
  const R = reported();
  app.innerHTML = `<h1>Kelola Jacu</h1><div class="seg">${[['kedai', 'Kedai'], ['usul', 'Usulan' + (sugs.length ? ' (' + sugs.length + ')' : '')], ['foto', 'Foto' + (antre().length ? ' (' + antre().length + ')' : '')], ['kabar', 'Kabar'], ['lapor', 'Laporan' + (R.length ? ' (' + R.length + ')' : '')]].map(([k, v]) => `<button class="b ${tab === k ? 'on' : ''}" data-act="tab" data-v="${k}" aria-pressed="${tab === k}">${v}</button>`).join('')}</div>` + { kedai, usul, foto, kabar, lapor }[tab]();
  if (tab === 'kedai') rows();
}
const kedai = () => { const n = shops.filter(s => s.is_sample).length; return `<button class="b go" style="width:100%" data-act="new">Tambah kedai</button><div class="tools"><input id="cari" type="search" placeholder="Cari kedai" aria-label="Cari kedai" value="${esc(find)}"><select id="only" aria-label="Status"><option value="">Semua</option><option value="cek" ${only === 'cek' ? 'selected' : ''}>Belum diverifikasi</option>${Object.entries(ST).map(([k, v]) => `<option value="${k}" ${only === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div><div id="rows"></div>${n ? `<div class="gate" style="margin-top:24px"><p>Masih ada ${n} kedai contoh. Hapus setelah kedai asli cukup banyak. Ulasan dan ajakan di kedai contoh ikut terhapus.</p><button class="b" data-act="wipe">Hapus semua kedai contoh</button></div>` : ''}` };
function rows() {
  const k = find.trim().toLowerCase(), l = shops.filter(s => (!only || (only === 'cek' ? !s.verified : s.status === only)) && (!k || (s.name + ' ' + s.area).toLowerCase().includes(k)));
  $('rows').innerHTML = (l.length > 100 ? `<p class="mut sm">${l.length} kedai cocok, 100 pertama ditampilkan. Pakai pencarian untuk menemukan yang lain.</p>` : '') + l.slice(0, 100).map(s => `<div class="it"><h3>${esc(s.name)}</h3><button class="b" data-act="edit" data-v="${esc(s.id)}" aria-label="Ubah ${esc(s.name)}">Ubah</button><span class="mut sm"><span class="st ${s.status}">${ST[s.status]}</span> ${esc(s.area)}${s.is_sample ? ', contoh' : ''}${s.verified ? '' : ', belum diverifikasi'}</span></div>`).join('') || '<p style="padding:16px 0">Tidak ada kedai yang cocok.</p>';
}
const kabar = () => `<form id="fk"><h2>Tulis kabar</h2><label>Kedai<select id="k1">${shops.filter(s => s.status === 'published').map(s => `<option value="${esc(s.id)}">${esc(s.name)}</option>`).join('')}</select></label><label>Kabar (Indonesia)<textarea id="k2" rows="3" maxlength="400" required></textarea></label><label>Kabar (English, opsional)<textarea id="k3" rows="3" maxlength="400"></textarea></label><button class="b go">Tayangkan kabar</button></form>${news.map(n => `<article class="post"><b>${esc(by(n.shop_id)?.name)}</b> <span class="mut sm">${when(n.created_at)}</span><p>${esc(n.body_id)}</p><button class="lk sm" data-act="delnews" data-v="${n.id}">Hapus kabar</button></article>`).join('') || '<p class="mut" style="margin-top:16px">Belum ada kabar.</p>'}`;
const jam = h => { if (!h || !h.some(Boolean)) return 'belum ada'; const t = x => !x ? 'libur' : x[1] - x[0] >= 1440 ? '24 jam' : m2t(x[0]) + '–' + m2t(x[1]), g = []; ORD.forEach(d => { const v = t(h[d]), l = g[g.length - 1]; l && l[1] === v ? l[0].push(d) : g.push([[d], v]) }); return g.map(([d, v]) => (d.length === 7 ? 'Setiap hari' : d.length > 1 ? DAY[d[0]] + '–' + DAY[d[d.length - 1]] : DAY[d[0]]) + ' ' + v).join(', ') };
const rupiah = n => n == null ? 'belum ada' : 'Rp' + n.toLocaleString('id-ID');
const usul = () => sugs.map(g => { const s = by(g.shop_id) || {}; return `<article class="post"><a href="./#kopi-${esc(g.shop_id)}" target="_blank" rel="noopener"><b>${esc(s.name)}</b></a> <span class="mut sm">dari ${esc(g.profiles?.name)}, ${when(g.created_at)}</span>${g.is_closed ? '<p><b class="tutup">Dilaporkan tutup permanen</b></p>' : ''}${g.hours ? `<p>Jam: <b>${esc(jam(g.hours))}</b><br><span class="mut sm">Sekarang: ${esc(jam(s.hours))}</span></p>` : ''}${g.price_from != null ? `<p>Harga mulai: <b>${rupiah(g.price_from)}</b><br><span class="mut sm">Sekarang: ${rupiah(s.price_from)}</span></p>` : ''}${g.tags.length ? `<p>Tambah: <b>${g.tags.map(t => TAG[t] || esc(t)).join(', ')}</b></p>` : ''}${g.note ? `<p>Catatan: ${esc(g.note)}</p><p class="mut sm">Catatan tidak diterapkan otomatis. Kalau perlu, ubah lewat tab Kedai.</p>` : ''}${s.verified ? '' : `<div class="pills" style="margin-top:10px"><label><input type="checkbox" id="vr-${g.id}">Hapus label Belum diverifikasi</label></div>`}<div class="foot" style="margin-top:10px"><button class="b go" data-act="setuju" data-v="${g.id}">${g.is_closed ? 'Setujui, sembunyikan kafe' : 'Setujui'}</button><button class="b" data-act="tolak" data-v="${g.id}">Tolak</button></div></article>` }).join('') || '<p class="mut">Belum ada usulan dari pengunjung.</p>';
// Versi mini (sekitar 10 KB) untuk daftar di halaman utama.
const mini = path => path.replace(/\.jpg$/, '-k.jpg');
async function kecil(b) {
  const url = URL.createObjectURL(b), img = new Image(); try { img.src = url; await img.decode() } finally { URL.revokeObjectURL(url) }
  const n = 176, c = document.createElement('canvas'), x = c.getContext('2d'), w = img.naturalWidth, h = img.naturalHeight, s = Math.min(w, h); c.width = c.height = n;
  x.imageSmoothingQuality = 'high'; x.drawImage(img, (w - s) / 2, (h - s) / 2, s, s, 0, 0, n, n);
  return new Promise((ok, no) => c.toBlob(r => r ? ok(r) : no(new Error('mini')), 'image/jpeg', .72));
}
// Yang perlu dilihat admin: foto baru dan foto yang dilaporkan.
const antre = () => fotos.filter(f => f.status === 'pending' || f.photo_reports.length);
const fkartu = f => { const t = f.status !== 'pending', n = f.photo_reports.length; return `<article class="post"><img class="fadm" loading="lazy" alt="Foto ${esc(by(f.shop_id)?.name)}" src="${esc(t ? sb.storage.from('foto').getPublicUrl(f.path).data.publicUrl : surl[f.path])}"><p><a href="./#kopi-${esc(f.shop_id)}" target="_blank" rel="noopener"><b>${esc(by(f.shop_id)?.name)}</b></a> <span class="mut sm">dari ${esc(f.profiles?.name)}, ${when(f.created_at)}</span></p>${n ? `<p class="sm"><b class="tutup">${n} laporan${f.hidden ? ', sedang disembunyikan' : ''}</b></p>` : ''}${f.is_cover ? '<p class="sm mut">Foto utama</p>' : ''}<div class="foot" style="margin-top:10px">${!t ? `<button class="b go" data-act="fsetuju" data-v="${f.id}">Setujui</button>` : ''}${t && n ? `<button class="b" data-act="fwajar" data-v="${f.id}">Foto ini wajar</button>` : ''}${t && !f.is_cover && !f.hidden ? `<button class="b" data-act="futama" data-v="${f.id}">Jadikan foto utama</button>` : ''}<button class="b" data-act="fhapus" data-v="${f.id}">${t ? 'Hapus' : 'Tolak'}</button></div></article>` };
const foto = () => { const a = antre(), b = fotos.filter(f => !a.includes(f)); return `<h2>Perlu dilihat</h2>${a.map(fkartu).join('') || '<p class="mut" style="margin:8px 0 20px">Tidak ada foto yang menunggu.</p>'}${b.length ? `<h2 style="margin-top:26px">Sudah tayang</h2>${b.map(fkartu).join('')}` : ''}` };
const reported = () => { const m = {}; reps.forEach(r => { if (r.reviews) (m[r.review_id] ??= { ...r.reviews, n: 0 }).n++ }); return Object.values(m).sort((a, b) => b.n - a.n) };
const lapor = () => reported().map(r => `<article class="post"><b>${esc(r.profiles?.name)}</b> <span class="mut sm">${r.rating}/5 di ${esc(by(r.shop_id)?.name)}, ${when(r.created_at)}</span><p>${esc(r.body)}</p><p class="sm mut">${r.n} laporan${r.hidden ? ', sedang disembunyikan' : ''}</p><div class="foot" style="margin-top:10px"><button class="b" data-act="restore" data-v="${r.id}">Ulasan ini wajar</button><button class="b" data-act="delrev" data-v="${r.id}">Hapus ulasan</button></div></article>`).join('') || '<p class="mut">Tidak ada ulasan yang dilaporkan.</p>';

function form(s) {
  const h = s.hours, areas = [...new Set([...Object.keys(JACU_ART.AREA), ...shops.map(x => x.area)])].sort();
  app.innerHTML = `<h1>${s.id ? 'Ubah kedai' : 'Tambah kedai'}</h1><form id="fs" style="margin-top:14px">
  <label>Nama kedai<input id="f-name" required maxlength="80" value="${esc(s.name)}"></label>
  <label>Area<input id="f-area" required maxlength="40" list="areas" value="${esc(s.area)}" autocomplete="off"><datalist id="areas">${areas.map(a => `<option value="${esc(a)}">`).join('')}</datalist><span class="hint">Pilih dari saran kalau ada, supaya filternya rapi.</span></label>
  <label>Alamat<input id="f-address" maxlength="200" value="${esc(s.address)}"></label>
  <label>Koordinat (opsional)<input id="f-geo" placeholder="-7.9666, 112.6326" value="${s.lat != null && s.lng != null ? s.lat + ', ' + s.lng : ''}"><span class="hint">Di Google Maps, tekan lama titik kedainya, lalu salin angkanya ke sini. Dipakai untuk peta dan tombol Petunjuk.${s.geo_approx ? ' <b>Titik sekarang masih perkiraan, ganti dengan yang tepat.</b>' : ''}</span></label>
  <fieldset><legend>Jam buka</legend>${ORD.map(d => `<div class="hr ${h[d] ? '' : 'off'}" data-d="${d}"><label><input type="checkbox" class="op" ${h[d] ? 'checked' : ''}>${DAY[d]}</label><input type="time" class="a" aria-label="${DAY[d]} buka" value="${h[d] ? m2t(h[d][0]) : '08:00'}"><input type="time" class="z" aria-label="${DAY[d]} tutup" value="${h[d] ? m2t(h[d][1]) : '22:00'}"></div>`).join('')}<button type="button" class="b" data-act="same">Samakan semua dengan Senin</button><span class="hint">Tanpa centang berarti libur. Kalau buka 24 jam, isi 00.00 sampai 00.00. Tutup lewat tengah malam, misalnya 18.00 sampai 02.00, juga bisa.</span></fieldset>
  <label>Harga kopi termurah (rupiah)<input id="f-price" type="number" inputmode="numeric" min="0" max="1000000" step="500" value="${s.price_from ?? ''}"></label>
  <div class="half"><label>Menu andalan (Indonesia)<input id="f-mi" maxlength="80" value="${esc(s.menu_id)}"></label><label>Menu andalan (English)<input id="f-me" maxlength="80" value="${esc(s.menu_en)}"></label></div>
  <label>Deskripsi (Indonesia)<textarea id="f-di" rows="3" maxlength="400">${esc(s.desc_id)}</textarea></label>
  <label>Deskripsi (English)<textarea id="f-de" rows="3" maxlength="400">${esc(s.desc_en)}</textarea><span class="hint">Kalau salah satu bahasa kosong, aplikasi menampilkan bahasa yang terisi.</span></label>
  <fieldset><legend>Cocok untuk</legend><div class="pills">${Object.entries(TAG).map(([k, v]) => `<label><input type="checkbox" name="tag" value="${k}" ${s.tags.includes(k) ? 'checked' : ''}>${v}</label>`).join('')}</div></fieldset>
  <fieldset><legend>Ilustrasi</legend><div class="arts">${Object.entries(ART).map(([k, v]) => `<label><input type="radio" name="art" value="${k}" aria-label="${v}" ${s.art === k ? 'checked' : ''}><svg viewBox="0 0 360 224" aria-hidden="true"><path d="${JACU_ART.SC[k]}"/></svg></label>`).join('')}</div></fieldset>
  <label>Status<select id="f-status">${Object.entries(ST).map(([k, v]) => `<option value="${k}" ${s.status === k ? 'selected' : ''}>${v}</option>`).join('')}</select><span class="hint">Draf hanya terlihat oleh admin.</span></label>
  <div class="pills"><label><input type="checkbox" id="f-ver" ${s.verified ? 'checked' : ''}>Data sudah dicek</label></div>
  ${s.is_sample ? '<div class="pills"><label><input type="checkbox" id="f-sample" checked>Kedai contoh</label></div>' : ''}
  <div class="foot"><button class="b go">Simpan</button><button type="button" class="b" data-act="back">Batal</button></div>
  ${s.id ? `<button type="button" class="lk" data-act="askdel">Hapus kedai ini</button><div id="delbox" class="gate" hidden><p>Semua ulasan, check-in, ajakan, dan kabar kedai ini ikut terhapus permanen. Kalau kedainya tutup, lebih baik pilih status Tutup permanen.</p><button type="button" class="b go" data-act="delshop">Ya, hapus permanen</button></div>` : ''}</form>`;
  scrollTo(0, 0);
}
const blank = () => ({ id: null, name: '', area: '', hours: Array(7).fill([480, 1320]), tags: [], art: 'cup', status: 'draft', is_sample: false, verified: true });
function readHours() { const h = Array(7).fill(null); document.querySelectorAll('.hr').forEach(r => { if (!r.querySelector('.op').checked) return; const a = r.querySelector('.a').value, z = r.querySelector('.z').value; if (!a || !z) throw { say: 'Lengkapi jam buka hari ' + DAY[r.dataset.d] }; let x = t2m(a), y = t2m(z); if (y <= x) y += 1440; h[r.dataset.d] = [x, y] }); return h }
async function saveShop() {
  const v = i => $(i).value.trim(), o = { name: v('f-name'), area: v('f-area'), address: v('f-address') || null, lat: null, lng: null, hours: readHours(), price_from: v('f-price') === '' ? null : +v('f-price'), menu_id: v('f-mi') || null, menu_en: v('f-me') || null, desc_id: v('f-di') || null, desc_en: v('f-de') || null, tags: [...document.querySelectorAll('[name=tag]:checked')].map(x => x.value), art: document.querySelector('[name=art]:checked').value, status: v('f-status'), verified: $('f-ver').checked, is_sample: !!$('f-sample')?.checked, updated_at: new Date().toISOString() };
  const ar = [...Object.keys(JACU_ART.AREA), ...shops.map(x => x.area)].find(a => a.toLowerCase() === o.area.toLowerCase()); if (ar) o.area = ar;
  if (!o.name || !o.area) throw { say: 'Nama dan area wajib diisi' };
  if (v('f-geo')) { const g = v('f-geo').match(/^\(?\s*(-?\d+(?:\.\d+)?)\s*[,\s]\s*(-?\d+(?:\.\d+)?)\s*\)?$/); if (!g || Math.abs(g[1]) > 90 || Math.abs(g[2]) > 180) throw { say: 'Koordinat belum benar. Contoh: -7.9666, 112.6326' }; o.lat = +g[1]; o.lng = +g[2] }
  o.geo_approx = !!edit.geo_approx && o.lat === edit.lat && o.lng === edit.lng;
  if (o.status === 'published' && !o.is_sample && o.verified) { if (!o.hours.some(Boolean)) throw { say: 'Isi jam buka sebelum ditayangkan' }; if (!o.address) throw { say: 'Isi alamat sebelum ditayangkan' } }
  if (edit.id) { const r = await q(sb.from('shops').update(o).eq('id', edit.id).select('id')); if (!r.length) throw { say: 'Tidak tersimpan. Coba masuk ulang.' } }
  else { const base = slug(o.name).length > 1 ? slug(o.name) : 'kedai-' + Date.now(); let id = base, n = 2; while (by(id)) id = base + '-' + n++; await q(sb.from('shops').insert({ id, ...o })) }
  edit = null; await load(); home(); scrollTo(0, 0); toast(o.status === 'published' ? 'Tersimpan dan sudah tayang' : 'Tersimpan');
}
const A = {
  tab(v) { tab = v; home() }, new() { edit = blank(); form(edit) }, edit(v) { edit = by(v); form(edit) }, back() { edit = null; home(); scrollTo(0, 0) },
  same() { const s = document.querySelector('.hr[data-d="1"]'); document.querySelectorAll('.hr').forEach(r => { r.querySelector('.op').checked = s.querySelector('.op').checked; r.querySelector('.a').value = s.querySelector('.a').value; r.querySelector('.z').value = s.querySelector('.z').value; r.className = s.className }); toast('Semua hari disamakan dengan Senin') },
  askdel() { $('delbox').hidden = false; $('delbox').scrollIntoView({ block: 'center' }) },
  async delshop() { await q(sb.from('shops').delete().eq('id', edit.id)); edit = null; await load(); home(); scrollTo(0, 0); toast('Kedai dihapus') },
  async wipe(_, b) { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Yakin? Tekan sekali lagi untuk menghapus'; b.className = 'b go'; return } await q(sb.from('shops').delete().eq('is_sample', true)); await load(); home(); toast('Kedai contoh dihapus') },
  async delnews(v, b) { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Yakin? Tekan lagi untuk menghapus'; return } await q(sb.from('news').delete().eq('id', v)); await load(); home() },
  async fsetuju(v) { const f = fotos.find(x => x.id === v), m = sb.storage.from('foto-masuk'); const b = await q(m.download(f.path)); for (const [p, d] of [[f.path, b], [mini(f.path), await kecil(b)]]) { const { error } = await sb.storage.from('foto').upload(p, d, { contentType: 'image/jpeg', cacheControl: '86400' }); if (error && !/exist|duplicate/i.test(error.message)) throw error } await q(sb.rpc('photo_admin', { pid: v, act: 'approve' })); await m.remove([f.path]); await load(); home(); toast('Foto sudah tayang') },
  async fhapus(v, b) { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Yakin? Tekan lagi'; return } const f = fotos.find(x => x.id === v); await q(sb.storage.from(f.status === 'pending' ? 'foto-masuk' : 'foto').remove([f.path, mini(f.path)])); await q(sb.from('shop_photos').delete().eq('id', v)); await load(); home(); toast('Foto dihapus') },
  async futama(v) { await q(sb.rpc('photo_admin', { pid: v, act: 'cover' })); await load(); home(); toast('Foto utama diganti') },
  async fwajar(v) { await q(sb.rpc('photo_admin', { pid: v, act: 'keep' })); await load(); home(); toast('Laporan ditutup') },
  async setuju(v) { await q(sb.rpc('decide_suggestion', { sid: v, ok: true, verify: !!$('vr-' + v)?.checked })); await load(); home(); toast('Disetujui dan sudah tayang') },
  async tolak(v, b) { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Yakin? Tekan lagi'; return } await q(sb.rpc('decide_suggestion', { sid: v, ok: false })); await load(); home(); toast('Usulan ditolak') },
  async restore(v) { await q(sb.rpc('restore_review', { rid: v })); await load(); home(); toast('Laporan dibersihkan, ulasan tampil lagi') },
  async delrev(v, b) { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Yakin? Tekan lagi'; return } await q(sb.from('reviews').delete().eq('id', v)); await load(); home(); toast('Ulasan dihapus') },
  async login() { await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: new URL('./', location.href).href } }) }, retry: () => boot()
};
const run = async f => { if (busy) return; busy = true; try { await f() } catch (e) { console.error(e); toast(e?.say || (e?.code === '42501' ? 'Akun ini tidak punya hak admin' : 'Gagal menyimpan. Periksa koneksi lalu coba lagi.')) } finally { busy = false } };
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) run(() => A[b.dataset.act](b.dataset.v, b)) });
document.addEventListener('input', e => { if (e.target.id === 'cari') { find = e.target.value; rows() } });
document.addEventListener('change', e => { if (e.target.id === 'only') { only = e.target.value; rows() } if (e.target.classList.contains('op')) e.target.closest('.hr').classList.toggle('off', !e.target.checked) });
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'fs') run(saveShop); if (e.target.id === 'fk') run(async () => { const t = $('k2').value.trim(); if (!t) return; await q(sb.from('news').insert({ shop_id: $('k1').value, body_id: t, body_en: $('k3').value.trim() || null })); await load(); home(); toast('Kabar sudah tayang') }) });

async function boot() {
  app.innerHTML = '<p class="mut" style="padding:24px 0">Memuat…</p>';
  try {
    const { data } = await sb.auth.getSession();
    if (!data.session) { app.innerHTML = '<h1>Kelola Jacu</h1><div class="gate"><p>Masuk dulu dengan akun admin.</p><button class="b go" data-act="login">Masuk dengan Google</button></div>'; JacuLogin.mount(sb, 'id', e => e ? toast('Login gagal, coba lagi') : boot()); return }
    if (!await q(sb.rpc('am_i_admin'))) { app.innerHTML = '<h1>Kelola Jacu</h1><div class="gate"><p>Halaman ini hanya untuk admin. Akun yang sedang dipakai bukan admin.</p><a class="b go" href="./">Ke beranda</a></div>'; return }
    await load(); home();
  } catch (e) { console.error(e); app.innerHTML = '<div class="gate"><p>Data belum bisa dimuat. Periksa koneksi internetmu.</p><button class="b go" data-act="retry">Coba lagi</button></div>' }
}
boot();
}
