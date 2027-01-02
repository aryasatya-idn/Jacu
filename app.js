{
const $ = i => document.getElementById(i);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const sb = supabase.createClient(JACU.url, JACU.key, { auth: { flowType: 'pkce' } });

// ---------- Bahasa ----------
const store = { get: k => { try { return localStorage.getItem(k) } catch { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch {} } };
// Ikut bahasa HP, kecuali pengunjung sudah memilih sendiri.
let lang = ['id', 'en'].includes(store.get('jacu-lang')) ? store.get('jacu-lang') : /^(id|in)\b/i.test(navigator.language || '') ? 'id' : 'en';
const L = (id, en) => lang === 'en' ? en : id;
const pl = (n, en, id) => n + ' ' + L(id, en + (n === 1 ? '' : 's'));
const f1 = n => L(n.toFixed(1).replace('.', ','), n.toFixed(1));
const TZ = 'Asia/Jakarta', loc = () => L('id-ID', 'en-GB');
const fmt = (d, o) => new Date(d).toLocaleString(loc(), { timeZone: TZ, ...o });
const ago = d => { const m = Math.max(0, (Date.now() - new Date(d)) / 6e4), r = new Intl.RelativeTimeFormat(L('id', 'en'), { numeric: 'auto' }); return m < 1 ? L('baru saja', 'just now') : m < 60 ? r.format(-Math.floor(m), 'minute') : m < 1440 ? r.format(-Math.floor(m / 60), 'hour') : m < 43200 ? r.format(-Math.floor(m / 1440), 'day') : fmt(d, { day: 'numeric', month: 'short', year: 'numeric' }) };

// ---------- Gambar ----------
const { IC, SC, MARK, AV, LENCANA } = JACU_ART;
const VERSI = 'v 1.2.1';
const I = (k, s = 23) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]}"/></svg>`;
// [Indonesia, Inggris, ikon, nama khusus di filter (Indonesia, Inggris)]
const TAG = { buka: ['Masih buka', 'Open now', 'Buka'], pagi: ['Kopi pagi', 'Morning brew', 'Kopi pagi', 'KoPag', 'Morning brew'], jam24: ['24 jam', '24 hours', '24 jam', 'Begadang', 'Night owl'], hemat: ['Ramah dompet', 'Wallet-friendly', 'Hemat'], musholla: ['Ada musholla', 'Prayer room', 'Musholla'], hewan: ['Bawa anabul', 'Pet-friendly', 'Bawa hewan'], tenang: ['Tenang', 'Quiet', 'Tenang'], taman: ['Rimbun', 'Leafy', 'Taman'], kerja: ['Nugas & WFC', 'Work & study', 'Kerja'], slowbar: ['Seduh manual', 'Manual brew', 'Slow bar'], sembunyi: ['Sarang rahasia', 'Secret nest', 'Tersembunyi'], ramai: ['Ramai', 'Popular', 'Ramai'] };
const tl = t => L(TAG[t][0], TAG[t][1]), fl = t => TAG[t][3] ? L(TAG[t][3], TAG[t][4]) : tl(t);
const ava = (k, c = '') => `<span class="av ${c}" aria-hidden="true"><svg viewBox="0 0 64 64">${(AV[k] || AV.jacu)[2]}</svg></span>`;
const ik = (d, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const LONCENG = ik('M6 10a6 6 0 0 1 12 0c0 6 2.500 7 2.500 7h-17S6 16 6 10M10 20.500a2.200 2.200 0 0 0 4 0'), KEMBALI = ik('M15 5l-7 7l7 7'), LANJUT = ik('M9 5l7 7l-7 7', 18);
const GERIGI = ik('M12 8.800a3.200 3.200 0 1 0 0 6.400a3.200 3.200 0 0 0 0-6.400M19.400 15a1.700 1.700 0 0 0 .300 1.900l.1.1a2 2 0 1 1-2.900 2.900l-.1-.1a1.700 1.700 0 0 0-2.800 1.200v.2a2 2 0 0 1-4 0v-.1a1.700 1.700 0 0 0-2.900-1.200l-.1.1a2 2 0 1 1-2.800-2.900l.1-.1a1.700 1.700 0 0 0-1.200-2.900H3a2 2 0 0 1 0-4h.1a1.700 1.700 0 0 0 1.200-2.800l-.1-.1a2 2 0 1 1 2.900-2.900l.1.1a1.700 1.700 0 0 0 2.800-1.200V3a2 2 0 0 1 4 0v.1a1.700 1.700 0 0 0 2.900 1.200l.1-.1a2 2 0 1 1 2.800 2.900l-.1.1a1.700 1.700 0 0 0 1.200 2.800h.2a2 2 0 0 1 0 4h-.1a1.700 1.700 0 0 0-1.600 1z');
const BAGI = '<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 7.500L12 3.500L16 7.500M5 12V20H19V12"/></svg>';
const G = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" style="stroke:none"><path fill="#4285F4" d="M23 12.3c0-.8-.1-1.600-.2-2.300H12v4.500h6.200a5.300 5.300 0 0 1-2.300 3.500v2.900h3.700c2.200-2 3.400-5 3.400-8.600z"/><path fill="#34A853" d="M12 23.500c3.100 0 5.700-1 7.600-2.800l-3.700-2.900c-1 .7-2.300 1.100-3.900 1.100-3 0-5.500-2-6.400-4.700H1.800v3A11.500 11.500 0 0 0 12 23.500z"/><path fill="#FBBC05" d="M5.600 14.200a6.900 6.900 0 0 1 0-4.400v-3H1.800a11.500 11.500 0 0 0 0 10.400z"/><path fill="#EA4335" d="M12 5.100c1.700 0 3.200.6 4.400 1.700l3.300-3.300A11.500 11.500 0 0 0 1.800 6.800l3.800 3C6.500 7.100 9 5.100 12 5.100z"/></svg>';

// ---------- Data ----------
const PREFS = { kiriman: true, simpanan: true, kabar: false };
let user = null, me = null, admin = false, shops = [], stats = {}, reviews = [], news = [], meets = [], photos = [], mine = { visits: [], saves: new Set(), joins: new Set(), reports: new Set(), sugs: [], fotos: [], notifs: [], prefs: PREFS };
let tags = new Set(), peta = false, tt, state = 'loading';
const TT = $('toast'), taruh = () => ($('dlg')?.open ? $('dlg') : document.body).append(TT); // panel menutupi halaman, jadi pesan ikut masuk ke panel
const toast = m => { TT.textContent = m; TT.hidden = false; taruh(); clearTimeout(tt); tt = setTimeout(() => TT.hidden = true, 2800) };
const q = async p => { const { data, error } = await p; if (error) throw error; return data };

async function loadPublic() {
  const [s, st, r, n, m, f] = await Promise.all([
    all(() => sb.from('shops').select('id,name,area,address,lat,lng,geo_approx,art,hours,price_from,menu_id,menu_en,desc_id,desc_en,tags,is_sample,verified').eq('status', 'published').order('id')),
    all(() => sb.from('shop_stats').select('shop_id,n,avg').order('shop_id')),
    q(sb.from('reviews').select('id,shop_id,user_id,rating,body,must_order,hidden,created_at,profiles!reviews_user_id_fkey(name,icon)').order('created_at', { ascending: false }).limit(300)),
    q(sb.from('news').select('id,shop_id,body_id,body_en,created_at').order('created_at', { ascending: false }).limit(50)),
    loadMeets(),
    all(() => sb.from('shop_photos').select('id,shop_id,user_id,path,is_cover,created_at,profiles!shop_photos_user_id_fkey(name)').eq('status', 'approved').eq('hidden', false).order('is_cover', { ascending: false }).order('created_at', { ascending: false }).order('id'))
  ]);
  shops = s; stats = Object.fromEntries(st.map(x => [x.shop_id, x])); reviews = r; news = n; meets = m; photos = f;
}
// Supabase mengirim paling banyak 1000 baris sekali ambil.
const all = async mk => { const r = []; for (let i = 0; ; i += 1000) { const p = await q(mk().range(i, i + 999)); r.push(...p); if (p.length < 1000) return r } };
const loadMeets = async () => !MEETUP ? [] : q(sb.from('meetups').select('id,host_id,shop_id,title,starts_at,capacity,member_count,profiles!meetups_host_id_fkey(name)').gte('starts_at', new Date().toISOString()).order('starts_at').limit(100));
const loadNotifs = () => q(sb.from('notifications').select('id,kind,shop_id,created_at,read_at,news(body_id,body_en)').order('created_at', { ascending: false }).limit(50));
async function loadMine() {
  mine = { visits: [], saves: new Set(), joins: new Set(), reports: new Set(), sugs: [], fotos: [], notifs: [], prefs: PREFS }; me = null; admin = false;
  if (!user) return;
  const [p, v, s, j, rp, ad, sg, ft, nt, pf] = await Promise.all([
    q(sb.from('profiles').select('id,name,icon,created_at').eq('id', user.id).maybeSingle()), q(sb.from('visits').select('shop_id,visited_on')),
    q(sb.from('saves').select('shop_id')), q(sb.from('meetup_members').select('meetup_id')), q(sb.from('review_reports').select('review_id').eq('user_id', user.id)), q(sb.rpc('am_i_admin')), q(sb.from('shop_suggestions').select('id,shop_id').eq('user_id', user.id).eq('status', 'pending').limit(1000)),
    q(sb.from('shop_photos').select('id,shop_id,path,status').eq('user_id', user.id).limit(1000)), loadNotifs(), q(sb.from('notification_prefs').select('kiriman,simpanan,kabar').maybeSingle())
  ]);
  me = p; admin = ad; mine = { visits: v, saves: new Set(s.map(x => x.shop_id)), joins: new Set(j.map(x => x.meetup_id)), reports: new Set(rp.map(x => x.review_id)), sugs: sg, fotos: ft, notifs: nt, prefs: pf || PREFS };
}
const by = id => shops.find(s => s.id === id);

// ---------- Hitungan ----------
const score = s => { const x = stats[s.id]; return x ? { n: x.n, avg: x.avg, rk: (x.avg * x.n + 4 * 5) / (x.n + 5) } : { n: 0, avg: null, rk: 4 } };
// Urutan rekomendasi: nilai, jumlah ulasan, lalu yang datanya paling lengkap. Yang setara diacak per hari supaya bergiliran tampil di atas.
const acak = t => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0 };
const ranks = () => {
  const d = today(), f = new Set(photos.map(p => p.shop_id));
  return shops.map(s => { const c = score(s); return [s, [c.rk, c.n, +s.verified, +f.has(s.id), +s.tags.includes('ramai'), +!noHrs(s), acak(d + s.id)]] }).sort((a, b) => { for (let i = 0; i < 7; i++) if (a[1][i] !== b[1][i]) return b[1][i] - a[1][i]; return 0 }).map(x => x[0]);
};
// Jarak garis lurus dari posisi pengunjung. Posisi hanya disimpan di memori halaman ini.
let pos = null;
const km = s => { if (!pos || s.lat == null || s.lng == null) return Infinity; const r = Math.PI / 180, a = Math.sin((s.lat - pos[0]) * r / 2) ** 2 + Math.cos(s.lat * r) * Math.cos(pos[0] * r) * Math.sin((s.lng - pos[1]) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(a)) };
const jarak = s => { const d = km(s); return d === Infinity ? '' : (s.geo_approx ? '± ' : '') + (d < .95 ? Math.max(50, Math.round(d * 20) * 50) + ' m' : (d < 10 ? f1(d) : Math.round(d)) + ' km') };
// Pencarian: nama, area, alamat, deskripsi, dan kata sehari-hari untuk tiap tag.
const SYN = { kerja: 'kerja work study nugas tugas wfc laptop wifi colokan belajar skripsi meeting', musholla: 'musholla mushola sholat salat ibadah prayer room', hemat: 'hemat murah ramah dompet kantong budget cheap wallet friendly', jam24: '24 jam 24 hours begadang night owl', pagi: 'pagi kopag morning brew sarapan breakfast', hewan: 'bawa hewan pet friendly kucing anjing anabul', tenang: 'tenang sepi quiet', taman: 'taman rimbun garden leafy outdoor', slowbar: 'slow bar seduh manual brew v60', sembunyi: 'tersembunyi sarang rahasia hidden gem secret nest', ramai: 'ramai populer popular hits viral' };
const rapi = t => String(t ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const cari = k => {
  const w = rapi(k).split(' ').filter(Boolean); if (!w.length) return () => true;
  const H = new Map(shops.map(s => [s, [rapi(s.name), ' ' + rapi([s.name, s.area, kota(s), s.address, s.menu_id, s.menu_en, s.desc_id, s.desc_en, ...s.tags.map(t => SYN[t])].join(' '))]])), ada = (s, x) => H.get(s)[0].includes(x) || H.get(s)[1].includes(' ' + x);
  const pakai = w.filter(x => shops.some(s => ada(s, x))); // kata yang tidak ada di mana pun diabaikan
  return s => pakai.length > 0 && pakai.every(x => ada(s, x));
};
const nowWib = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: TZ, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value])); return { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), m: +p.hour * 60 + +p.minute } };
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date());
const isOpen = s => { const { d, m } = nowWib(), t = s.hours[d], y = s.hours[(d + 6) % 7]; return !!(t && m >= t[0] && m < t[1]) || !!(y && m + 1440 < y[1]) };
const noHrs = s => !s.hours.some(Boolean);
// Status: buka, tutup, atau jam belum diketahui.
const stat = s => noHrs(s) ? ['tanya', L('Jam belum diketahui', 'Hours unknown')] : isOpen(s) ? ['buka', L('Buka', 'Open')] : ['tutup', L('Tutup', 'Closed')];
const hm = m => { m = m === 1440 ? m : m % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + L('.', ':') + String(m % 60).padStart(2, '0') };
const span = h => !h ? L('Tutup', 'Closed') : h[1] - h[0] >= 1440 ? L('24 jam', '24 hours') : hm(h[0]) + '–' + hm(h[1]);
const rp = s => s.price_from == null ? '' : L('mulai Rp' + Math.round(s.price_from / 1000) + ' rb', 'from Rp' + Math.round(s.price_from / 1000) + 'k');
const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
const nilai = s => { const c = score(s); return c.avg == null ? L('Baru', 'New') : f1(c.avg) };

// ---------- Tampilan ----------
const TOP = ['buka', 'kerja', 'ramai', 'pagi'];
// Kota dibaca dari area. Area di luar Kota Batu dianggap Kota Malang.
const KOTA = ['Kota Malang', 'Kota Batu'], kota = s => ['Batu', 'Bumiaji', 'Junrejo'].includes(s.area) ? KOTA[1] : KOTA[0];
let jmp = false, lmax = 40, lkey = '';
const seen = () => { $('jump').hidden = !jmp || $('hasil').getBoundingClientRect().top < innerHeight - 190 };
addEventListener('scroll', seen, { passive: true });
function list() {
  const k = $('q').value.trim(), cr = cari(k), ar = $('area').value, so = $('sort').value, rk = ranks(), cocok = s => cr(s) && [...tags].every(t => t === 'buka' ? isOpen(s) : s.tags.includes(t));
  let l = rk.filter(s => kota(s) === ar && cocok(s)); const lain = l.length ? 0 : rk.filter(s => kota(s) !== ar && cocok(s)).length;
  if (k && so === 'rank') { const n = rapi(k); l = [...l.filter(s => rapi(s.name).includes(n)), ...l.filter(s => !rapi(s.name).includes(n))] }
  const dkt = so === 'dekat' && pos; if (dkt) l.sort((a, b) => km(a) - km(b) || 0); $('dekat').setAttribute('aria-pressed', !!dkt); $('dekat').className = dkt ? 'on' : '';
  if (so === 'murah') l.sort((a, b) => (a.price_from ?? 1e9) - (b.price_from ?? 1e9)); if (so === 'ramai') l.sort((a, b) => score(b).n - score(a).n); if (so === 'nama') l.sort((a, b) => a.name.localeCompare(b.name));
  const f = !!(tags.size || k);
  $('count').textContent = pl(l.length, 'matching place', 'tempat cocok'); $('hasil').hidden = !f; const hapus = (tags.size && k ? L('Hapus semua', 'Clear all') : k ? L('Hapus pencarian', 'Clear search') : L('Hapus filter', 'Clear filters')); $('clr').textContent = hapus;
  jmp = !!tags.size; seen(); $('jump').textContent = l.length ? L('Lihat ', 'See ') + pl(l.length, 'place', 'tempat') : L('Belum ada yang cocok', 'No match yet');
  const tile = t => `<button class="t" data-tag="${t}" aria-pressed="${tags.has(t)}">${I(TAG[t][2])}${esc(fl(t))}</button>`;
  // Semua filter dalam satu baris yang bisa digeser. Posisi geserannya dipertahankan.
  const gs = $('g1').scrollLeft, punyaTag = new Set(shops.filter(s => kota(s) === ar).flatMap(s => s.tags)); // filter tanpa satu pun kafe di kota ini tidak ditampilkan
  $('g1').innerHTML = [...TOP, ...Object.keys(TAG).filter(t => !TOP.includes(t))].filter(t => t === 'buka' || tags.has(t) || punyaTag.has(t)).map(tile).join(''); $('g1').scrollLeft = gs;
  $('contoh').hidden = !shops.some(s => s.is_sample);
  const key = [k, ar, so, ...tags].join('|'); if (key !== lkey) { lkey = key; lmax = 40 }
  // Nomor hanya untuk kafe yang sudah dinilai, urut 1, 2, 3 sesuai hasil yang tampil.
  const no = new Map(so === 'rank' || so === 'ramai' ? l.filter(s => score(s).n).map((s, i) => [s, i + 1]) : []);
  $('list').innerHTML = l.slice(0, lmax).map(s => { const n = no.get(s), o = stat(s); return `<a class="row ${n === 1 ? 'one' : ''}" href="#kopi-${esc(s.id)}">${foto1(s.id, n)}<h3>${esc(s.name)}</h3><span class="r">${dkt ? jarak(s) : score(s).n ? nilai(s) : ''}</span><div class="mut sm"><i class="dot ${o[0]}"></i>${[`<b class="${o[0]}">${o[1]}</b>`, dkt && score(s).n && '★ ' + nilai(s), esc(s.area), rp(s)].filter(Boolean).join(', ')}<div class="ks">${s.tags.filter(t => TAG[t]).slice(0, 3).map(t => `<span class="k">${tl(t)}</span>`).join('')}</div></div></a>` }).join('') || (lain ? `<p style="padding:20px 0 12px">${L(`Ada ${lain} yang cocok di ${KOTA.find(x => x !== ar)}.`, `${lain} ${lain === 1 ? 'match' : 'matches'} in ${KOTA.find(x => x !== ar)}.`)}</p><button class="b" data-act="kota">${L('Lihat ', 'See ')}${KOTA.find(x => x !== ar)}</button>` : `<p style="padding:20px 0 12px">${tags.size ? L('Jacu belum nemu yang pas. Coba kurangi satu pilihan.', 'Jacu hasn’t found a match yet. Try removing one.') : L('Jacu belum nemu yang pas. Coba nama kafe, jalan, atau kata seperti “nugas” dan “murah”.', 'Jacu hasn’t found a match yet. Try a cafe name, a street, or a word like “laptop” or “cheap”.')}</p>${tags.size ? '' : `<button class="b" data-act="kerja">${L('Lihat kafe Nugas & WFC', 'See cafes for work & study')}</button>`}`);
  if (l.length > lmax) $('list').insertAdjacentHTML('beforeend', `<button class="b" style="width:100%;margin-top:14px" data-act="more">${L('Tampilkan lagi', 'Show more')} (${l.length - lmax})</button>`);
  $('map').hidden = !peta; $('v-jelajah').classList.toggle('mpeta', peta);
  $('cocok').hidden = !f; $('cocok').firstChild.textContent = $('count').textContent; $('cocok').setAttribute('aria-label', `${$('count').textContent}. ${hapus}`);
  if (peta) drawMap(l);
}
function drawMap(l) {
  const on = l.filter(s => s.lat != null && s.lng != null), off = l.length - on.length;
  $('mapnote').textContent = [on.some(s => s.geo_approx) && L('Sebagian titik masih perkiraan.', 'Some pins are approximate.'), off && L(`${off} tempat belum punya titik di peta.`, `${off} ${off === 1 ? 'place has' : 'places have'} no pin yet.`)].filter(Boolean).join(' ');
  $('petak').dataset.muat = L('Memuat peta…', 'Loading map…');
  JacuPeta.show($('petak'), on.map(s => { const o = stat(s); return { id: s.id, lat: s.lat, lng: s.lng, name: s.name, cls: o[0], html: `<b>${esc(s.name)}</b><br><span class="${o[0]}">${o[1]}</span>${s.verified ? '' : `<br>${L('Belum diverifikasi', 'Unverified')}`}${s.geo_approx ? `<br>${L('Titik perkiraan', 'Approximate pin')}` : ''}<br><a href="#kopi-${esc(s.id)}">${L('Lihat kafe', 'View place')}</a>` } }), $('sort').value === 'dekat' ? pos : null).catch(() => { $('mapnote').textContent = L('Peta belum bisa dimuat. Periksa koneksimu.', 'The map could not load. Check your connection.') });
}
const post = (r, link) => { const own = user && r.user_id === user.id; return `<div class="ul">${ava(r.profiles?.icon, 'kc')}<article class="post"><b>${own ? L('Kamu', 'You') : esc(r.profiles?.name)}</b> <span class="mut sm">${r.rating}/5, ${ago(r.created_at)}</span>${link && by(r.shop_id) ? `<br><a href="#kopi-${esc(r.shop_id)}">${esc(by(r.shop_id).name)}</a>` : ''}<p>${esc(r.body)}</p>${r.must_order ? `<p class="sm mut">${L('Wajib pesan', 'Must order')}: ${esc(r.must_order)}</p>` : ''}${r.hidden ? `<p class="sm mut">${L('Disembunyikan karena dilaporkan.', 'Hidden after reports.')}</p>` : ''}${own ? `<button class="lk sm" data-act="delrev" data-id="${r.id}">${L('Hapus ulasan saya', 'Delete my review')}</button>` : mine.reports.has(r.id) ? `<span class="sm mut">${L('Sudah dilaporkan', 'Reported')}</span>` : `<button class="lk sm" data-act="report" data-id="${r.id}">${L('Laporkan', 'Report')}</button>`}</article></div>` };
const gate = t => `<div class="gate"><p>${t}</p><button class="b go" data-act="login">${G}${L('Masuk dengan Google', 'Continue with Google')}</button></div>`;
// ---------- Lengkapi data ----------
let fixId = '';
const FAS = ['musholla', 'kerja', 'taman', 'tenang', 'hewan', 'slowbar'];
const m2t = m => String(Math.floor(m % 1440 / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
function lengkapi(s) {
  if (fixId !== s.id) return `<button class="b" data-act="fix">${L('Perbaiki info lokasi ini', 'Fix this place’s info')}</button>`;
  if (!user) return `<div style="margin-bottom:20px">${gate(L('Masuk dengan Google dulu untuk melengkapi data kafe ini.', 'Sign in with Google to add details for this place.'))}</div>`;
  const p = mine.sugs.find(x => x.shop_id === s.id);
  if (p) return `<div class="gate" style="margin-bottom:20px"><p>${L('Terima kasih. Kirimanmu sedang ditinjau pengelola.', 'Thank you. Your details are waiting for review.')}</p><button class="b" data-act="unfix" data-id="${p.id}">${L('Tarik kiriman', 'Withdraw')}</button></div>`;
  const h = s.hours.find(Boolean), all = !!h && h[1] - h[0] >= 1440, ck = (n, v, t, on) => `<label><input type="checkbox" name="${n}" value="${v}" ${on ? 'checked' : ''}>${t}</label>`;
  const fas = FAS.filter(t => !s.tags.includes(t)), hari = d => fmt(Date.UTC(2023, 0, 1 + d, 5), { weekday: 'short' });
  return `<form id="fx" style="margin-bottom:20px"><h2>${L('Lengkapi data', 'Add details')}</h2><p class="mut sm">${L('Isi yang kamu tahu saja. Pengelola meninjau dulu sebelum tayang.', 'Fill in only what you know. We review it before it goes live.')}</p>
  <div class="half"><label>${L('Jam buka', 'Opens')}<input id="x1" type="time" value="${h && !all ? m2t(h[0]) : ''}"></label><label>${L('Jam tutup', 'Closes')}<input id="x2" type="time" value="${h && !all ? m2t(h[1]) : ''}"></label></div>
  <div class="pills">${ck('x24', 1, L('Buka 24 jam', 'Open 24 hours'), all)}</div>
  <fieldset><legend>${L('Hari libur', 'Closed on')}</legend><div class="pills">${[1, 2, 3, 4, 5, 6, 0].map(d => ck('xl', d, hari(d), !noHrs(s) && !s.hours[d])).join('')}</div></fieldset>
  <label>${L('Harga kopi termurah (Rp)', 'Cheapest coffee (Rp)')}<input id="x3" type="number" inputmode="numeric" min="1000" max="1000000" step="500" value="${s.price_from ?? ''}" placeholder="18000"></label>
  ${fas.length ? `<fieldset><legend>${L('Yang ada di sini', 'What it has')}</legend><div class="pills">${fas.map(t => ck('xt', t, tl(t))).join('')}</div></fieldset>` : ''}
  <label>${L('Catatan (opsional)', 'Note (optional)')}<textarea id="x4" rows="2" maxlength="300" placeholder="${L('Misalnya alamat baru, atau jam berbeda di akhir pekan', 'For example a new address, or different weekend hours')}"></textarea></label>
  <div class="pills">${ck('xc', 1, L('Sudah tutup permanen', 'Permanently closed'))}</div>
  <button class="b go">${L('Kirim', 'Send')}</button><button type="button" class="b" data-act="nofix">${L('Batal', 'Cancel')}</button></form>`;
}
// Hanya bagian yang benar-benar diubah yang dikirim.
function readFix(s) {
  const on = n => [...document.querySelectorAll(`#fx [name=${n}]:checked`)].map(x => x.value), v = i => $(i).value.trim(), o = {};
  const was = s.hours.find(Boolean), all = !!was && was[1] - was[0] >= 1440, lib = on('xl').map(Number), old = noHrs(s) ? [] : [1, 2, 3, 4, 5, 6, 0].filter(d => !s.hours[d]), a24 = on('x24').length > 0;
  const same = a24 === all && v('x1') === (was && !all ? m2t(was[0]) : '') && v('x2') === (was && !all ? m2t(was[1]) : '') && lib.join() === old.join();
  if (!same) {
    if (!a24 && (!v('x1') || !v('x2'))) throw { say: L('Isi jam buka dan jam tutupnya', 'Fill in both opening and closing time') };
    if (lib.length === 7) throw { say: L('Kalau sudah tidak buka, pilih Sudah tutup permanen', 'If it no longer opens, choose Permanently closed') };
    const t = x => +x.slice(0, 2) * 60 + +x.slice(3); let a = a24 ? 0 : t(v('x1')), b = a24 ? 1440 : t(v('x2')); if (b <= a) b += 1440;
    o.hours = Array.from({ length: 7 }, (_, d) => lib.includes(d) ? null : [a, b]);
  }
  if (v('x3') && +v('x3') !== s.price_from) o.price_from = +v('x3');
  if (on('xt').length) o.tags = on('xt'); if (v('x4')) o.note = v('x4'); if (on('xc').length) o.is_closed = true;
  if (!Object.keys(o).length) throw { say: L('Belum ada yang diisi atau diubah', 'Nothing added or changed yet') };
  return { shop_id: s.id, ...o };
}
// ---------- Foto pengunjung ----------
const MAXF = 3, KAM = (n = 17) => `<svg width="${n}" height="${n}" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7.500H7.500L9 5H15L16.500 7.500H20A1 1 0 0 1 21 8.500V18A1 1 0 0 1 20 19H4A1 1 0 0 1 3 18V8.500A1 1 0 0 1 4 7.500ZM12 16.500A3.500 3.500 0 1 0 12 9.500A3.500 3.500 0 0 0 12 16.500Z"/></svg>`, dlg = $('dlg');
let pick = [], mode = '', pid = '', yakin = false;
const mini = path => path.replace(/\.jpg$/, '-k.jpg');
const furl = p => sb.storage.from('foto').getPublicUrl(p.path).data.publicUrl, punya = id => mine.fotos.filter(f => f.shop_id === id);
const oleh = p => `${L('Foto', 'Photo')}: ${user && p.user_id === user.id ? L('kamu', 'you') : esc(p.profiles?.name)}`;
// Kotak kiri di daftar: foto utama versi mini, atau nomor/cangkir kalau belum ada foto. Foto utama selalu di urutan pertama.
function foto1(id, n) {
  const p = photos.find(p => p.shop_id === id);
  return p ? `<span class="sq ada"><img src="${esc(furl({ path: mini(p.path) }))}" alt="" loading="lazy" width="56" height="56">${n ? `<b>${n}</b>` : ''}</span>` : `<span class="sq ${n ? '' : 'no'}">${n || I('cangkir', 24)}</span>`;
}
document.addEventListener('error', e => { const b = e.target.closest?.('.sq.ada'); if (b && e.target.tagName === 'IMG') { const n = b.querySelector('b')?.textContent; b.className = 'sq' + (n ? '' : ' no'); b.innerHTML = n ? esc(n) : I('cangkir', 24) } }, true);
function hero(s, sv) {
  const ps = photos.filter(p => p.shop_id === s.id), w = punya(s.id).filter(f => f.status === 'pending').length;
  const nav = `<a class="rb l" href="#${peta ? 'peta' : 'jelajah'}" aria-label="${L('Kembali', 'Back')}">${I('back', 24)}</a><button class="rb r ${sv ? 'on' : ''}" data-act="save" aria-pressed="${sv}" aria-label="${L('Simpan', 'Save')}">${I('simpan', 24)}</button>`;
  const add = t => s.is_sample ? '' : `<button class="kam" data-act="foto">${KAM()}${t}</button>`;
  return (ps.length ? `<div class="hero ${ps.length > 1 ? 'byk' : ''}"><div class="strip" tabindex="0" aria-label="${L('Foto kafe', 'Cafe photos')}">${ps.map((p, i) => `<button class="fo" data-act="lihat" data-id="${p.id}" aria-label="${oleh(p)}"><img src="${esc(furl(p))}" alt="" ${i ? 'loading="lazy"' : ''}></button>`).join('')}</div>${nav}<div class="ket2"><span class="pil" id="pil">${ps.length > 1 ? `1/${ps.length} · ` : ''}${oleh(ps[0])}</span>${add(L('Tambah foto', 'Add photo'))}</div></div>`
    : `<div class="hero kos"><svg class="gbr" viewBox="0 0 360 224" aria-hidden="true"><path d="${SC[s.art] || SC.cup}"/></svg>${nav}${add(L('Tambah foto pertama', 'Add the first photo'))}</div>`)
    + (w ? `<div class="tunggu sm"><span>${L(`${w} fotomu menunggu ditinjau.`, `${pl(w, 'photo', 'foto')} waiting for review.`)}</span><button class="lk" data-act="tarikfoto">${L('Tarik', 'Withdraw')}</button></div>` : '');
}
document.addEventListener('scroll', e => {
  const t = e.target; if (!t.classList?.contains('strip')) return;
  const ps = photos.filter(p => p.shop_id === cur()), i = Math.min(ps.length - 1, Math.round(t.scrollLeft / (t.firstElementChild.offsetWidth + 8)));
  if ($('pil') && ps[i]) $('pil').textContent = `${i + 1}/${ps.length} · ${L('Foto', 'Photo')}: ${user && ps[i].user_id === user.id ? L('kamu', 'you') : ps[i].profiles?.name}`;
}, true);
// Dikecilkan di perangkat sampai sekitar 250 KB. Menggambar ulang ke kanvas juga membuang data lokasi di dalam foto.
async function kecilkan(file) {
  const url = URL.createObjectURL(file), img = new Image();
  try { img.src = url; await img.decode() } catch { throw { say: L('Foto ini tidak bisa dibaca. Coba foto lain atau format JPG.', 'This photo could not be read. Try another one, or a JPG.') } } finally { URL.revokeObjectURL(url) }
  const c = document.createElement('canvas'), x = c.getContext('2d'); let sisi = 1400, mutu = .82, b;
  for (let n = 0; n < 14; n++) {
    const k = Math.min(1, sisi / Math.max(img.naturalWidth, img.naturalHeight)); c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
    x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, c.width, c.height);
    b = await new Promise(ok => c.toBlob(ok, 'image/jpeg', mutu)); if (b && b.size <= 250 * 1024) return b;
    mutu -= .1; if (mutu < .55) { mutu = .78; sisi *= .8 }
  }
  throw { say: L('Foto ini terlalu besar. Coba foto lain.', 'This photo is too large. Try another one.') };
}
function buka(m) { mode = m; gambar(); if (!dlg.open) dlg.showModal() }
function gambar() {
  const s = by(cur()), x = `<button class="rb x" data-act="tutup" aria-label="${L('Tutup', 'Close')}"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18"/></svg></button>`;
  dlg.className = mode;
  if (mode === 'kirim') {
    const sisa = MAXF - punya(s.id).length - pick.length;
    dlg.innerHTML = `${x}<h2>${L('Bagikan fotomu', 'Share your photos')}</h2><p class="mut sm">${esc(s.name)}. ${L(`Maksimal ${MAXF} foto per orang.`, `Up to ${MAXF} photos per person.`)}</p>` + (!user ? `<div style="margin-top:14px">${gate(L('Masuk dengan Google dulu untuk mengirim foto.', 'Sign in with Google to send photos.'))}</div>`
      : sisa <= 0 && !pick.length ? `<p style="margin:16px 0">${L('Kamu sudah mengirim 3 foto untuk kafe ini. Hapus salah satu kalau ingin menggantinya.', 'You have sent 3 photos of this cafe. Remove one to send another.')}</p>`
      : `<div class="gr">${pick.map((p, i) => `<div><img src="${p.url}" alt="${L('Foto pilihan', 'Chosen photo')} ${i + 1}"><button class="xs" data-act="buang" data-id="${i}" aria-label="${L('Buang foto', 'Remove photo')} ${i + 1}">×</button></div>`).join('')}${sisa > 0 ? `<label class="tb">${KAM(26)}<span>${L('Pilih foto', 'Choose')}</span><input id="pf" type="file" accept="image/*" multiple></label>` : ''}</div><ul><li>${L('Pakai foto yang kamu ambil sendiri.', 'Use photos you took yourself.')}</li><li>${L('Minta izin dulu kalau wajah orang terlihat jelas.', 'Ask first if someone’s face is clearly visible.')}</li><li>${L('Foto kami tinjau dulu. Setelah tayang, foto dan namamu bisa dilihat semua orang.', 'We review photos first. Once live, everyone can see the photo and your name.')}</li></ul><button class="b go" data-act="kirimfoto" ${pick.length ? '' : 'disabled'}>${pick.length ? L(`Kirim ${pick.length} foto`, `Send ${pl(pick.length, 'photo', 'foto')}`) : L('Pilih foto dulu', 'Choose a photo first')}</button>`);
    if (!user) JacuLogin.mount(sb, lang, signedIn);
  } else {
    const p = photos.find(p => p.id === pid); if (!p) return dlg.close(); const own = user && p.user_id === user.id;
    dlg.innerHTML = `${x}<img class="besar" src="${esc(furl(p))}" alt="${esc(s?.name)}"><div class="kaki"><span>${oleh(p)}<br><span class="mut sm">${ago(p.created_at)}</span></span>${own ? `<button class="b" data-act="hapusfoto">${yakin ? L('Ya, hapus', 'Yes, delete') : L('Hapus', 'Delete')}</button>` : `<button class="b" data-act="laporfoto">${L('Laporkan', 'Report')}</button>`}</div>${!admin ? '' : photos.find(x => x.shop_id === p.shop_id) === p ? `<p class="utama mut sm">${L('Ini foto utama kafe ini.', 'This is the main photo of this cafe.')}</p>` : `<div class="utama"><button class="b go" data-act="utama">${L('Jadikan foto utama', 'Set as main photo')}</button></div>`}`;
  }
  taruh();
}
dlg.addEventListener('close', () => { pick.forEach(p => URL.revokeObjectURL(p.url)); pick = []; mode = ''; yakin = false; taruh(); dlg.innerHTML = '' });
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close() });
dlg.addEventListener('change', e => {
  if (e.target.id !== 'pf') return; const fs = [...e.target.files], lb = e.target.closest('label').querySelector('span');
  run(async () => { const sisa = MAXF - punya(cur()).length - pick.length; lb.textContent = L('Menyiapkan…', 'Preparing…'); try { for (const f of fs.slice(0, sisa)) { const b = await kecilkan(f); pick.push({ b, url: URL.createObjectURL(b) }) } if (fs.length > sisa) toast(L(`Hanya ${sisa} foto yang dipakai`, `Only ${pl(sisa, 'photo', 'foto')} used`)) } finally { if (dlg.open) gambar() } return true });
});
const buangFile = async f => { await q(sb.storage.from(f.status === 'pending' ? 'foto-masuk' : 'foto').remove([f.path, mini(f.path)])); await q(sb.from('shop_photos').delete().eq('id', f.id)) };
function detail(s) {
  const c = score(s), v = mine.visits.some(x => x.shop_id === s.id), sv = mine.saves.has(s.id), rs = reviews.filter(r => r.shop_id === s.id), my = user && rs.find(r => r.user_id === user.id), old = {}, D = $('v-detail');
  ['rt', 'rm', 'rr'].forEach(i => { if ($(i) && D.dataset.id === s.id) old[i] = $(i).value }); D.dataset.id = s.id;
  const facts = [noHrs(s) ? ['jam', stat(s)[1]] : ['jam', span(s.hours[nowWib().d])], !noHrs(s) && ['Buka', isOpen(s) ? L('Buka sekarang', 'Open now') : L('Sedang tutup', 'Closed now'), isOpen(s) ? 'buka' : 'tutup'], s.price_from != null && ['cangkir', cap(rp(s))], (s.menu_id || s.menu_en) && ['Slow bar', esc(L(s.menu_id, s.menu_en) || s.menu_id || s.menu_en)], c.n && ['Obrolan', pl(c.n, 'rating', 'penilai')], ...s.tags.filter(t => TAG[t] && t !== 'jam24').map(t => [TAG[t][2], tl(t)])].filter(Boolean).slice(0, 9);
  const days = Array.from({ length: 7 }, (_, i) => (i + 1) % 7), dn = d => fmt(Date.UTC(2023, 0, 1 + d, 5), { weekday: 'long' });
  D.innerHTML = `${hero(s, sv)}
  <div class="ttl"><div><p class="mut">${esc(s.area)}${c.n ? `, ${L('nomor', 'no.')} ${ranks().filter(x => score(x).n && kota(x) === kota(s)).indexOf(s) + 1} ${L('di', 'in')} ${kota(s)}` : ''}</p><h1>${esc(s.name)}</h1></div>${c.avg == null ? '' : `<div class="nil">${nilai(s)}</div>`}</div>
  ${s.desc_id || s.desc_en ? `<p style="margin-top:12px;max-width:60ch">${esc(L(s.desc_id, s.desc_en) || s.desc_id || s.desc_en)}</p>` : ''}${s.address ? `<p class="mut" style="margin-top:${s.desc_id || s.desc_en ? 6 : 4}px">${esc(s.address)}</p>` : ''}${s.is_sample ? `<p class="mut sm" style="margin-top:6px">${L('Kedai contoh, bukan tempat sungguhan.', 'Sample shop, not a real place.')}</p>` : ''}
  ${s.lat != null && s.lng != null && !s.is_sample ? `<div id="lok" role="group" aria-label="${L('Peta lokasi', 'Location map')}: ${esc(s.name)}" data-muat="${L('Memuat peta…', 'Loading map…')}"></div>${s.geo_approx ? `<p class="mut sm" style="margin-top:6px">${L('Titik ini perkiraan. Cocokkan dengan alamatnya.', 'This pin is approximate. Check it against the address.')}</p>` : ''}` : ''}
  <div class="acts">${s.is_sample ? '' : `<a class="b go" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.lat != null && s.lng != null && !s.geo_approx ? s.lat + ',' + s.lng : s.name + ' ' + (s.address || s.area) + ' ' + kota(s))}">${I('arah', 19)}${L('Petunjuk', 'Directions')}</a>`}<button class="b" data-act="share">${BAGI}${L('Bagikan', 'Share')}</button></div>
  <div class="g fak">${facts.map(x => `<div class="${x[2] || ''}">${I(x[0], 24)}${x[1]}</div>`).join('')}</div>
  ${s.verified ? '' : `<p class="note sm">${L('Data kafe ini berasal dari data terbuka dan belum kami cek.', 'This listing comes from open data and has not been checked yet.')} <a href="sumber.html">${L('Sumber data', 'Data sources')}</a></p>`}${fixId === s.id && !s.is_sample ? `<button class="b ${v ? 'on' : ''}" style="width:100%;margin-bottom:12px" data-act="visit">${I('cek', 19)}${v ? L('Tercatat pernah ke sini', 'You’ve been here') : L('Saya pernah ke sini', 'I’ve been here')}</button>${lengkapi(s)}` : `<div class="acts" style="margin-top:0"><button class="b ${v ? 'on' : ''}" data-act="visit" aria-pressed="${v}">${I('cek', 19)}${v ? L('Tercatat pernah ke sini', 'You’ve been here') : L('Saya pernah ke sini', 'I’ve been here')}</button>${s.is_sample ? '' : lengkapi(s)}</div>`}
  ${noHrs(s) ? '' : `<details class="jamb"><summary>${L('Jam buka per hari', 'Opening hours')}</summary>${days.map(d => `<div><span>${dn(d)}</span><span>${span(s.hours[d])}</span></div>`).join('')}</details>`}
  <div class="two"><div><h2>${L('Kata pengunjung', 'What people say')}</h2>${rs.map(r => post(r)).join('') || `<p class="mut" style="margin-top:8px">${L('Belum ada ulasan. Jadilah yang pertama.', 'No reviews yet. Be the first.')}</p>`}</div>
  ${!user ? gate(L('Masuk untuk menulis ulasan, check-in, dan menyimpan kedai.', 'Sign in to review, check in and save places.')) : my ? '' : `<form id="fr"><h2>${L('Tulis ulasan', 'Write a review')}</h2><label>${L('Nilai', 'Rating')}<select id="rr"><option value="5">${L('5, wajib kembali', '5, must go back')}</option><option value="4">${L('4, suka', '4, love it')}</option><option value="3">${L('3, lumayan', '3, worth a visit')}</option><option value="2">${L('2, kurang', '2, not great')}</option><option value="1">${L('1, tidak lagi', '1, never again')}</option></select></label><label>${L('Pengalamanmu', 'Your visit')}<textarea id="rt" rows="4" required maxlength="400"></textarea></label><label>${L('Wajib pesan (opsional)', 'Must order (optional)')}<input id="rm" maxlength="60"></label><button class="b go">${L('Kirim ulasan', 'Post review')}</button></form>`}</div>`;
  for (const i in old) if ($(i)) $(i).value = old[i];
  if ($('lok')) JacuPeta.kecil($('lok'), s, stat(s)[0]).catch(() => $('lok')?.remove());
}
const head = (t, d) => `<h1>${t}</h1><p class="mut" style="margin:6px 0 4px">${d}</p>`;
function kabar() { $('v-kabar').innerHTML = head(L('Kabar kedai', 'Shop news'), L('Info terbaru dari kedai.', 'The latest from the shops.')) + (news.filter(k => by(k.shop_id)).map(k => `<article class="post"><a href="#kopi-${esc(k.shop_id)}"><b>${esc(by(k.shop_id).name)}</b></a> <span class="mut sm">${ago(k.created_at)}</span><p>${esc(L(k.body_id, k.body_en) || k.body_id)}</p></article>`).join('') || `<p style="margin-top:16px">${L('Belum ada kabar.', 'No news yet.')}</p>`) }
function obrolan() { $('v-obrolan').innerHTML = head(L('Obrolan', 'Chat'), L('Ulasan terbaru dari pengunjung.', 'The latest reviews from visitors.')) + (reviews.map(r => post(r, 1)).join('') || `<p style="margin-top:16px">${L('Belum ada ulasan. Buka halaman kedai untuk menulis yang pertama.', 'No reviews yet. Open a shop page to write the first one.')}</p>`) }
function temu() {
  const old = {}; ['mt', 'mp', 'md', 'mh', 'mq'].forEach(i => { if ($(i)) old[i] = $(i).value });
  $('v-temu').innerHTML = head(L('Ngopi bareng', 'Meet over coffee'), L('Kelompok kecil, di tempat umum.', 'Small groups, in public places.')) + `<div class="two"><div>${meets.filter(m => by(m.shop_id)).map(m => { const own = user && m.host_id === user.id, j = mine.joins.has(m.id), full = m.member_count >= m.capacity; return `<article class="temu"><div class="day">${fmt(m.starts_at, { day: 'numeric' })}<span>${fmt(m.starts_at, { month: 'short' })}</span></div><div><h3>${esc(m.title)}</h3><p class="mut sm">${fmt(m.starts_at, { weekday: 'long' })} ${fmt(m.starts_at, { hour: '2-digit', minute: '2-digit' })}, <a href="#kopi-${esc(m.shop_id)}">${esc(by(m.shop_id).name)}</a><br>${L('Diajak oleh', 'Hosted by')} ${own ? L('kamu', 'you') : esc(m.profiles?.name)}, ${m.member_count} ${L('dari', 'of')} ${m.capacity} ${L('orang', 'people')}</p></div>${own ? `<button class="b" data-act="delmeet" data-id="${m.id}">${L('Batalkan', 'Cancel')}</button>` : `<button class="b ${j ? 'on' : ''}" data-act="join" data-id="${m.id}" ${full && !j ? 'disabled' : ''}>${j ? L('Batal ikut', 'Leave') : full ? L('Penuh', 'Full') : L('Ikut', 'Join')}</button>`}</article>` }).join('') || `<p style="margin:16px 0">${L('Belum ada ajakan. Buat yang pertama.', 'No meetups yet. Host the first one.')}</p>`}</div>${!user ? gate(L('Masuk untuk ikut atau membuat ajakan.', 'Sign in to join or host a meetup.')) : `<form id="fm"><h2>${L('Buat ajakan', 'Host a meetup')}</h2><label>${L('Judul', 'Title')}<input id="mt" required maxlength="60" placeholder="${L('Sketsa dan kopi pagi', 'Sketching and morning coffee')}"></label><label>${L('Tempat', 'Place')}<select id="mp">${[...shops].sort((a, b) => a.name.localeCompare(b.name)).map(s => `<option value="${esc(s.id)}">${esc(s.name)}</option>`).join('')}</select></label><div class="half"><label>${L('Tanggal', 'Date')}<input id="md" type="date" required min="${today()}"></label><label>${L('Jam (WIB)', 'Time (WIB)')}<input id="mh" type="time" value="16:00" required></label></div><label>${L('Maksimal orang', 'Maximum people')}<input id="mq" type="number" min="2" max="12" value="6" required></label><button class="b go">${L('Buat ajakan', 'Host a meetup')}</button></form>`}</div>`;
  for (const i in old) if ($(i)) $(i).value = old[i];
}
const baru = () => mine.notifs.filter(n => !n.read_at).length;
const SETEL = () => `<a class="rb" href="#setelan" aria-label="${L('Pengaturan', 'Settings')}">${GERIGI}</a>`;
const judul = t => `<div class="st"><a class="rb" href="#saya" aria-label="${L('Kembali', 'Back')}">${KEMBALI}</a><h1>${t}</h1></div>`;
function setelan() {
  const nm = $('nm')?.value ?? me?.name, pilih = document.querySelector('[name=ikon]:checked')?.value ?? me?.icon; // isian yang belum disimpan tidak hilang saat bahasa diganti
  const sak = (k, t, s) => `<button class="tg" role="switch" aria-checked="${mine.prefs[k]}" data-act="saklar" data-id="${k}"><span><b>${t}</b><span class="mut sm">${s}</span></span><span class="sw"></span></button>`;
  $('v-saya').innerHTML = judul(L('Pengaturan', 'Settings')) + (user ? `<form id="fn"><fieldset><legend>${L('Pilih ikonmu', 'Pick your icon')}</legend><div class="pi">${Object.entries(AV).map(([k, v]) => `<label><input class="sr" type="radio" name="ikon" value="${k}" aria-label="${L(v[0], v[1])}"${k === pilih ? ' checked' : ''}>${ava(k)}</label>`).join('')}</div></fieldset><label>${L('Nama yang dilihat orang lain', 'Name other people see')}<input id="nm" required maxlength="40" value="${esc(nm)}"></label><button class="b go">${L('Simpan', 'Save')}</button></form>` : gate(L('Masuk untuk mengatur ikon, nama, dan notifikasi.', 'Sign in to set your icon, name and notifications.')))
  + `<h2 class="sec">${L('Bahasa', 'Language')}</h2><div class="bh" role="group">${[['id', 'Indonesia'], ['en', 'English']].map(([k, t]) => `<button data-lang="${k}" lang="${k}" aria-pressed="${lang === k}">${t}</button>`).join('')}</div>`
  + (user ? `<h2 class="sec">${L('Notifikasi', 'Notifications')}</h2>${sak('kiriman', L('Foto dan usulan data', 'Photos and fixes'), L('Saat fotomu tayang atau usulanmu diterima', 'When your photo goes live or your fix is accepted'))}${sak('simpanan', L('Kafe yang kamu simpan', 'Cafes you saved'), L('Saat jam, harga, atau fotonya diperbarui', 'When hours, prices or photos are updated'))}${sak('kabar', L('Kabar dari Jacu', 'News from Jacu'), L('Kabar kafe yang kami tulis', 'Cafe news we write'))}` : '')
  + `<h2 class="sec">${user ? L('Akun', 'Account') : L('Lainnya', 'More')}</h2><a class="ln" href="privacy.html">${L('Kebijakan privasi', 'Privacy policy')}${LANJUT}</a>${user ? `<button class="ln" data-act="logout">${L('Keluar', 'Sign out')}${LANJUT}</button><button class="ln" data-act="askdel">${L('Hapus akun saya', 'Delete my account')}${LANJUT}</button><div id="delbox" class="gate" hidden><p>${L('Akun, ulasan, foto, check-in, simpanan, dan ajakanmu akan dihapus permanen.', 'Your account, reviews, photos, check-ins, saved places and meetups will be deleted for good.')}</p><button class="b go" data-act="delme">${L('Ya, hapus permanen', 'Yes, delete for good')}</button></div>` : ''}`;
}
function lonceng() {
  const T = { foto: [L('Fotomu sudah tayang', 'Your photo is live')], usulan: [L('Usulan datamu diterima. Terima kasih!', 'Your fix was accepted. Thank you!')], simpanan: [L('Ada info baru di kafe simpananmu', 'New info on a cafe you saved')] };
  const ada = mine.notifs.filter(n => by(n.shop_id) && (n.kind !== 'kabar' || n.news));
  $('v-saya').innerHTML = judul(L('Notifikasi', 'Notifications')) + (!user ? gate(L('Masuk untuk melihat notifikasimu.', 'Sign in to see your notifications.')) : ada.map(n => `<a class="nt${n.read_at ? '' : ' br'}" href="#kopi-${esc(n.shop_id)}"><span><b>${esc(by(n.shop_id).name)}</b><span>${n.kind === 'kabar' ? esc(L(n.news.body_id, n.news.body_en || n.news.body_id)) : T[n.kind][0]}</span><span class="mut sm">${ago(n.created_at)}</span></span>${n.read_at ? '' : `<i><span class="sr">${L('Baru', 'New')}</span></i>`}</a>`).join('') || `<div class="kos2">${ava('jacu')}<p><b>${L('Belum ada notifikasi', 'No notifications yet')}</b></p><p class="mut">${L('Simpan kafe atau kirim foto, nanti kabarnya muncul di sini.', 'Save a cafe or send a photo, and updates will show up here.')}</p></div>`);
  if (user && baru()) { const t = new Date().toISOString(); q(sb.from('notifications').update({ read_at: t }).is('read_at', null)).then(() => { mine.notifs.forEach(n => n.read_at ??= t); titik() }).catch(console.error) }
}
const titik = () => document.querySelector('#nav a[href="#saya"]')?.classList.toggle('ada', !!user && baru() > 0);
// Lencana yang belum didapat tampil redup dengan garis kemajuan.
const lencana = (u, nr) => ([id, en, apa, target, gbr]) => { const k = Math.min(apa === 'kafe' ? u : nr, target), ok = k >= target; return `<div class="${ok ? 'ok' : 'no'}"><svg viewBox="0 0 80 80" aria-hidden="true">${gbr}</svg><b>${L(id, en)}</b>${apa === 'kafe' ? L(`Pernah ke ${target} kafe`, `Been to ${pl(target, 'cafe', '')}`) : L(`Tulis ${target} ulasan`, `Write ${pl(target, 'review', '')}`)}${u === Infinity ? '' : ok ? `<span class="sr">. ${L('Sudah didapat', 'Earned')}</span>` : `<span class="br"><i style="width:${100 * k / target}%"></i></span>${k} ${L('dari', 'of')} ${target}`}</div>` };
function saya() {
  if (!user) { $('v-saya').innerHTML = `<div class="st sy"><h1>${L('Catatan ngopimu', 'Your coffee log')}</h1>${SETEL()}</div><div class="ajak"><p>${L('Simpan kafe incaran, catat yang pernah kamu datangi, tulis ulasan, dan kumpulkan lencananya.', 'Save places you want to try, log the ones you have been to, write reviews and collect the badges.')}</p><button class="b go" data-act="login">${G}${L('Masuk dengan Google', 'Continue with Google')}</button><p class="sm mut">${L('Dengan masuk, kamu menyetujui', 'By signing in you agree to the')} <a href="privacy.html">${L('kebijakan privasi', 'privacy policy')}</a>.</p></div><h2>${L('5 lencana menunggumu', '5 badges are waiting')}</h2><div class="lc">${LENCANA.map(lencana(Infinity, Infinity)).join('')}</div>`; return }
  const nr = reviews.filter(r => r.user_id === user.id).length, nh = meets.filter(m => m.host_id === user.id).length, nm = mine.joins.size + nh, u = new Set(mine.visits.map(v => v.shop_id)).size, xp = mine.visits.length * 20 + nr * 30 + nm * 15;
  $('v-saya').innerHTML = `<div class="ph">${ava(me?.icon)}<div><h1>${esc(me?.name)}</h1>${me ? `<p class="mut sm">${L('Anggota sejak', 'Member since')} ${new Date(me.created_at).getFullYear()}</p>` : ''}</div><div class="pr"><a class="rb" href="#lonceng" aria-label="${L('Notifikasi', 'Notifications')}${baru() ? ', ' + L(`${baru()} baru`, `${baru()} new`) : ''}">${LONCENG}${baru() ? `<i>${baru() > 9 ? '9+' : baru()}</i>` : ''}</a>${SETEL()}</div></div><div class="big"><div><strong>${1 + Math.floor(xp / 100)}</strong>Level</div><div><strong>${xp}</strong>${L('Poin', 'Points')}</div><div><strong>${u}</strong>${L('Tempat', 'Places')}</div><div><strong>${nr}</strong>${L('Ulasan', 'Reviews')}</div></div>${admin ? `<a class="b go" style="width:100%;margin-bottom:22px" href="admin.html">${L('Kelola Jacu', 'Manage Jacu')}</a>` : ''}<h2>${L('Lencana', 'Badges')}</h2><div class="lc">${LENCANA.map(lencana(u, nr)).join('')}</div><h2>${L('Ingin dikunjungi', 'Want to go')}</h2>${[...mine.saves].map(by).filter(Boolean).map(s => `<p class="post"><a href="#kopi-${esc(s.id)}"><b>${esc(s.name)}</b></a>, ${esc(s.area)}</p>`).join('') || `<p class="mut" style="margin-top:6px">${L('Ketuk ikon simpan di halaman kedai.', 'Tap the bookmark on a shop page.')}</p>`}`;
}

// ---------- Tentang ----------
const ADEGAN = `<svg class="adegan" viewBox="0 0 358 196" aria-hidden="true" stroke-width="2.2"><path d="M0 176C70 168 190 174 250 170C300 166 318 140 322 108C326 76 318 50 300 30"/><path transform="translate(40 172) rotate(-35) scale(1)" d="M0 0C4-15 20-22 40-18C38-2 24 8 0 0ZM0 0C12-5 22-10 32-14"/><path transform="translate(318 76) rotate(10) scale(0.85)" d="M0 0C4-15 20-22 40-18C38-2 24 8 0 0ZM0 0C12-5 22-10 32-14"/><path transform="translate(309 44) rotate(-160) scale(0.9)" d="M0 0C4-15 20-22 40-18C38-2 24 8 0 0ZM0 0C12-5 22-10 32-14"/><path transform="translate(300 30) rotate(-95) scale(0.8)" d="M0 0C4-15 20-22 40-18C38-2 24 8 0 0ZM0 0C12-5 22-10 32-14"/><path transform="translate(300 158) rotate(15) scale(0.95)" d="M0 0C4-15 20-22 40-18C38-2 24 8 0 0ZM0 0C12-5 22-10 32-14"/><path d="M321 92L300 86M322 104L302 104M320 118L306 124M24 173L22 178M62 171L64 177"/><circle cx="295" cy="84" r="7.500" fill="#e5252c" stroke="none"/><circle cx="296" cy="102" r="7.500" fill="#e5252c" stroke="none"/><circle cx="301" cy="122" r="7.500" fill="#e5252c" stroke="none"/><circle cx="21" cy="184" r="7.500" fill="#000"/><circle cx="66" cy="184" r="7.500" fill="#000"/><g transform="translate(96 20) scale(.43)"><g stroke-width="6"><path d="M200 318L205 353M240 304L246 351"/><path fill="#000" d="M346 110L304 93C294 66 264 56 242 67C228 62 212 67 203 78C216 80 223 87 224 99C224 140 200 160 160 178C110 202 84 240 62 290L20 366C62 366 102 348 134 316C200 330 262 296 276 232C282 204 278 176 288 150C306 145 326 132 346 110Z"/><path d="M236 192C182 202 142 234 124 284C184 286 230 256 236 192Z"/></g><circle cx="272" cy="99" r="9" fill="#fff" stroke="none"/><path d="M290 154C280 170 283 192 297 194C313 192 315 168 313 144C306 149 298 153 290 154Z" fill="#e5252c" stroke="none"/></g></svg>`;
function tentang() {
  $('v-tentang').innerHTML = `<div class="ab">${ADEGAN}<h1>${L('Namanya diambil dari burung yang pintar memilih ceri kopi', 'Named after a bird with a good eye for coffee cherries')}</h1><p class="ld">${L('Jacu membantumu menemukan kopi favoritmu di kotamu.', 'Jacu helps you find your fav coffee in your city.')}</p>
  <section><h2>${L('Kenapa Jacu', 'Why Jacu')}</h2><p>${L('Burung jacu', 'The jacu')} (jacuguaçu) ${L('adalah burung liar yang suka masuk ke kebun kopi dan hanya mengincar buah ceri kopi yang matang.', 'is a wild bird that slips into coffee farms and goes only for the ripe coffee cherries.')}</p><p>${L('Seorang petani sempat menganggapnya hama, sampai ia memiliki ide membuat kopi dari biji pilihan burung jacu di kebunnya.', 'One farmer saw a pest, until he had the idea of making coffee from the beans the jacu birds picked on his farm.')}</p><p class="kata">${L('Jacu memilih buah yang matang. Kamu pilih kopi favoritmu.', 'Jacu picks the ripe ones. You pick your fav coffee.')}</p></section>
  <section><h2>${L('Dari mana daftarnya', 'Where the list comes from')}</h2><p>${L('Kami mulai dari data terbuka. Pengunjung melengkapi jam, harga, dan fasilitas, lalu kami tinjau sebelum tayang.', 'We start with open data. People who visit add hours, prices and facilities, and we review each change before it goes live.')}</p><div class="ket"><span>${L('Belum diverifikasi', 'Unverified')}</span><p>${L('Kafe ini belum kami cek. Kalau jaraknya jauh, pastikan dulu ke kafenya.', 'We have not checked this cafe yet. Check with them first if the trip is long.')}</p></div><a class="lk" href="sumber.html">${L('Sumber data', 'Data sources')}</a></section>
  <section><h2>${L('Dipetik Jacu', 'Jacu Picks')}</h2><p>${L('Tanda untuk kafe yang kami rekomendasikan sendiri. Syaratnya tiga:', 'Our mark for cafes we recommend ourselves. A cafe needs all three:')}</p><ol class="syr"><li>${L('Tim Jacu sudah datang langsung.', 'The Jacu team has been there in person.')}</li><li>${L('Kopinya enak.', 'The coffee is good.')}</li><li>${L('Datanya lengkap dan sudah kami cek.', 'Its details are complete and checked.')}</li></ol><p class="mut sm">${L('Tandanya mulai tampil setelah pilihan pertama kami siap.', 'The mark will appear once our first picks are ready.')}</p></section>
  <section><h2>${L('Ada yang keliru?', 'Spotted something wrong?')}</h2><p>${L('Buka halaman kafenya, lalu tekan “Perbaiki info lokasi ini”. Kamu pemilik kafe? Tulis ke kami.', 'Open the cafe and tap “Fix this place’s info”. Own a cafe? Write to us.')}</p><a class="b" href="mailto:admin@jacu.app">admin@jacu.app</a></section>
  <div class="ft"><span>${L('Dibuat oleh tim Jacu di Jawa Timur', 'Made by the Jacu team in East Java')}</span><a class="lk" href="privacy.html">${L('Privasi', 'Privacy')}</a></div><p class="mut sm" id="versi">Jacu ${VERSI}</p></div>`;
}
// ---------- Navigasi ----------
// Meetup dimatikan sementara. Untuk menyalakan lagi: ubah ke true dan kembalikan izin insert di database (migrasi pause_meetups).
// KOMUNITAS: Kabar dan Obrolan disembunyikan sampai ada isinya.
const MEETUP = false, KOMUNITAS = false, MENU = [['jelajah', 'Jelajah', 'Home'], ['peta', 'Peta', 'Map'], ...(KOMUNITAS ? [['kabar', 'Kabar', 'News'], ['obrolan', 'Obrolan', 'Chat']] : []), ...(MEETUP ? [['temu', 'Temu', 'Meetup']] : []), ['tentang', 'Tentang', 'About'], ['saya', 'Saya', 'Profile']];
const BURUNG = `<svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" fill-rule="evenodd" d="M12 4.600C16.700 4.600 20 7.900 20 12.300S16.700 19.400 12 19.400S4 16.700 4 12.300S7.300 4.600 12 4.600ZM7.0 11a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0ZM13.8 11a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0ZM12 12.300L14.300 14L12 17.200L9.700 14Z"/><path fill="currentColor" stroke="none" fill-rule="evenodd" d="M10.800 5.500C9.800 3.200 7.800 2.200 5.500 2.300C7 3.200 7.600 4.800 8.200 6.500ZM10.600 5.300C10.700 3 12 1 14.500 .3C13.800 1.900 13.700 3.500 14 5.300Z"/><path fill="#e5252c" stroke="none" d="M12 18.800C14 20 14.700 21.300 14.200 22.500C13.600 23.900 10.400 23.900 9.800 22.500C9.300 21.300 10 20 12 18.800Z"/></svg>`;
let last;
function go() {
  const h = location.hash.slice(1), s = h.startsWith('kopi-') && by(h.slice(5)), sub = ['setelan', 'lonceng'].includes(h) ? h : '', m = s ? '' : sub ? 'saya' : MENU.some(x => x[0] === h) ? h : 'jelajah', v = s ? 'detail' : m === 'peta' ? 'jelajah' : m; if (v === 'jelajah') peta = m === 'peta';
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-en]').forEach(e => { const t = L(e.dataset.id, e.dataset.en); e.placeholder !== undefined && e.tagName === 'INPUT' ? e.placeholder = t : e.textContent = t });
  $('nav').innerHTML = MENU.map(([k, a, b]) => `<a href="#${k}" ${k === (s ? peta ? 'peta' : 'jelajah' : m) ? 'aria-current="page"' : ''}>${k === 'tentang' ? BURUNG : I(a, 21)}${L(a, b)}</a>`).join('');
  $('status').hidden = state === 'ready';
  $('status').innerHTML = state === 'error' ? `<p>${L('Data belum bisa dimuat. Periksa koneksi internetmu.', 'Could not load. Check your internet connection.')}</p><button class="b go" data-act="retry">${L('Coba lagi', 'Try again')}</button>` : v === 'jelajah' || h.startsWith('kopi-') ? `<p class="sr">${L('Memuat kedai…', 'Loading places…')}</p><div class="kr" aria-hidden="true"><i></i><i></i><i></i>${h === 'peta' ? '<i class="pt"></i>' : '<div><i></i><span><i></i><i></i></span></div>'.repeat(6)}</div>` : `<p class="mut">${L('Memuat…', 'Loading…')}</p>`;
  ['jelajah', 'detail', 'kabar', 'obrolan', 'temu', 'tentang', 'saya'].forEach(x => $('v-' + x).hidden = x !== v || state !== 'ready');
  if (state === 'ready') (s ? () => detail(s) : { jelajah: list, kabar, obrolan, temu, tentang, saya: { setelan, lonceng }[sub] || saya }[v])();
  $('kakihome').hidden = m !== 'jelajah';
  titik();
  if (!user) JacuLogin.mount(sb, lang, signedIn);
  if (last !== undefined && last !== h) { scrollTo(0, 0); if (dlg.open) dlg.close() } last = h;
  if (dlg.open && state === 'ready') gambar();
}
$('area').innerHTML = KOTA.map(k => `<option>${k}</option>`).join(''); if (KOTA.includes(store.get('jacu-kota'))) $('area').value = store.get('jacu-kota');

// ---------- Aksi ----------
async function login() {
  store.set('jacu-back', location.hash);
  const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } });
  if (error) toast(L('Login belum bisa dibuka. Coba lagi nanti.', 'Sign-in could not open. Try again later.'));
}
async function signedIn(error) {
  if (error) { console.error(error); return toast(L('Login gagal, coba lagi', 'Sign-in failed, try again')) }
  await boot(); toast(L('Berhasil masuk', 'Signed in'));
}
const cur = () => $('v-detail').dataset.id;
const A = {
  more() { lmax += 40; list() }, kerja() { $('q').value = ''; tags.add('kerja') },
  async dekat(tombol) {
    if (tombol && $('sort').value === 'dekat' && pos) { $('sort').value = 'rank'; return }
    $('sort').value = 'dekat'; $('dekat').textContent = L('Mencari…', 'Locating…');
    try { const p = await new Promise((ok, no) => navigator.geolocation ? navigator.geolocation.getCurrentPosition(ok, no, { timeout: 12000, maximumAge: 60000 }) : no({ code: 2 })); pos = [p.coords.latitude, p.coords.longitude] }
    catch (e) { pos = null; $('sort').value = 'rank'; list(); throw { say: e.code === 1 ? L('Izin lokasi belum diberikan. Nyalakan di pengaturan browser.', 'Location is off. Allow it in your browser settings.') : L('Lokasimu belum terbaca. Coba lagi.', 'Could not find your location. Try again.') } }
    finally { $('dekat').textContent = L('Dekat saya', 'Near me') }
    const s = shops.reduce((a, b) => km(b) < km(a) ? b : a), d = km(s); if (d < Infinity) { $('area').value = kota(s); if (d > 30) toast(L(`Kafe terdekat sekitar ${Math.round(d)} km darimu`, `The closest cafe is about ${Math.round(d)} km away`)) }
  },
  fix() { fixId = cur() }, nofix() { fixId = '' },
  async unfix(id) { await q(sb.from('shop_suggestions').delete().eq('id', id)); await loadMine(); toast(L('Kiriman ditarik', 'Withdrawn')) },
  reset() { tags.clear(); $('q').value = '' }, kota() { $('area').value = KOTA.find(x => x !== $('area').value); store.set('jacu-kota', $('area').value) }, login, retry: boot,
  async visit() { const s = cur(), v = mine.visits.some(x => x.shop_id === s); if (v) await q(sb.from('visits').delete().eq('shop_id', s)); else await q(sb.from('visits').insert({ shop_id: s })); await loadMine(); toast(v ? L('Catatan dihapus', 'Removed') : L('Tercatat, +20 poin', 'Saved, +20 points')) },
  async save() { const s = cur(); if (mine.saves.has(s)) { await q(sb.from('saves').delete().eq('shop_id', s)); mine.saves.delete(s) } else { await q(sb.from('saves').insert({ shop_id: s })); mine.saves.add(s) } },
  async share() {
    const s = by(cur()), url = location.origin + location.pathname + '#kopi-' + s.id, text = L(`${s.name}, ${s.area}. Ngopi ke sini, yuk?`, `${s.name}, ${s.area}. Coffee here?`);
    if (navigator.share) { try { await navigator.share({ title: s.name, text, url }) } catch (e) { if (e.name !== 'AbortError') throw e } return true }
    window.open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), '_blank', 'noopener'); return true;
  },
  foto() { buka('kirim'); return true }, lihat(id) { pid = id; yakin = false; buka('lihat'); return true }, tutup() { dlg.close(); return true },
  buang(i) { URL.revokeObjectURL(pick.splice(+i, 1)[0].url); gambar(); return true },
  async kirimfoto() {
    const s = cur(), n = pick.length, b = dlg.querySelector('[data-act=kirimfoto]'); b.disabled = true; b.textContent = L('Mengirim…', 'Sending…');
    try {
      while (pick.length) {
        const path = `${user.id}/${crypto.randomUUID()}.jpg`, k = sb.storage.from('foto-masuk');
        await q(k.upload(path, pick[0].b, { contentType: 'image/jpeg' }));
        try { await q(sb.from('shop_photos').insert({ shop_id: s, path })) } catch (e) { await k.remove([path]); throw e }
        URL.revokeObjectURL(pick.shift().url);
      }
    } catch (e) { await loadMine().catch(() => { }); if (dlg.open) gambar(); throw e }
    await loadMine(); dlg.close(); toast(L(`${n} foto terkirim. Kami tinjau dulu, ya.`, `${pl(n, 'photo', 'foto')} sent. We will review first.`));
  },
  async tarikfoto() { for (const f of punya(cur()).filter(f => f.status === 'pending')) await buangFile(f); await loadMine(); toast(L('Foto ditarik', 'Withdrawn')) },
  async hapusfoto() { if (!yakin) { yakin = true; gambar(); return true } await buangFile({ ...photos.find(p => p.id === pid), status: 'approved' }); dlg.close(); await loadPublic(); await loadMine(); toast(L('Foto dihapus', 'Photo deleted')) },
  async utama() { await q(sb.rpc('photo_admin', { pid, act: 'cover' })); await loadPublic(); dlg.close(); toast(L('Foto utama diganti', 'Main photo changed')) },
  async laporfoto() { if (!user) { dlg.close(); toast(L('Masuk dulu, ya', 'Please sign in first')); location.hash = 'saya'; return true } const id = pid; dlg.close(); await q(sb.from('photo_reports').insert({ photo_id: id })); toast(L('Terima kasih, akan kami periksa', 'Thanks, we will check it')) },
  async saklar(k) {
    const b = document.querySelector(`[data-act=saklar][data-id=${k}]`), p = { ...mine.prefs, [k]: !mine.prefs[k] };
    await q(sb.from('notification_prefs').upsert(p, { onConflict: 'user_id' })); mine.prefs = p; b.setAttribute('aria-checked', p[k]); return true;
  },
  async delrev(id) { await q(sb.from('reviews').delete().eq('id', id)); await loadPublic() },
  async report(id) { await q(sb.from('review_reports').insert({ review_id: id })); mine.reports.add(id); toast(L('Terima kasih, akan kami periksa', 'Thanks, we will check it')) },
  async join(id) { if (mine.joins.has(id)) await q(sb.from('meetup_members').delete().eq('meetup_id', id)); else await q(sb.from('meetup_members').insert({ meetup_id: id })); await loadMine(); meets = await loadMeets() },
  async delmeet(id) { await q(sb.from('meetups').delete().eq('id', id)); meets = await loadMeets() },
  async logout() { await sb.auth.signOut(); user = null; await loadMine() },
  askdel() { $('delbox').hidden = false; $('delbox').scrollIntoView({ block: 'center' }); return true },
  async delme() {
    for (const b of ['foto', 'foto-masuk']) { const k = sb.storage.from(b), l = await q(k.list(user.id, { limit: 1000 })); if (l.length) await q(k.remove(l.map(f => user.id + '/' + f.name))) }
    await q(sb.rpc('delete_my_account')); await sb.auth.signOut({ scope: 'local' }); user = null; await loadPublic(); await loadMine(); toast(L('Akun dihapus', 'Account deleted')) }
};
const NEED = ['visit', 'save', 'report', 'join'];
const fail = e => { console.error(e); const m = String(e?.message); toast(e?.say ? e.say : /meetup_full/.test(m) ? L('Ajakan sudah penuh', 'This meetup is full') : /meetup_past/.test(m) ? L('Ajakan sudah lewat', 'This meetup has passed') : /too_many_photos/.test(m) ? L('Maksimal 3 foto per kafe', 'Up to 3 photos per cafe') : /too_many_today/.test(m) ? L('Batas foto hari ini tercapai. Coba lagi besok.', 'Daily photo limit reached. Try again tomorrow.') : e?.code === '23505' ? L('Sudah pernah dikirim', 'Already submitted') : L('Gagal, coba lagi', 'That failed, try again')) };
let busy = false;
const run = async f => { if (busy) return; busy = true; try { if (await f() !== true) go() } catch (e) { fail(e) } finally { busy = false } };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act],[data-tag],[data-lang]'); if (!b) return; const d = b.dataset;
  if (d.act) { if (NEED.includes(d.act) && !user) { toast(L('Masuk dulu, ya', 'Please sign in first')); location.hash = 'saya'; return } run(() => A[d.act](d.id || b)) }
  else if (d.tag) { if (d.tag === 'pagi' && lang === 'id' && !tags.has('pagi') && !store.get('jacu-kopag')) { store.set('jacu-kopag', '1'); toast('KoPag = Kopi Pagi. Kafe yang sudah buka jam 7 pagi.') } tags.has(d.tag) ? tags.delete(d.tag) : tags.add(d.tag); list(); document.querySelector(`[data-tag=${d.tag}]`).focus({ preventScroll: true }) }
  else if (d.lang) { lang = d.lang; store.set('jacu-lang', lang); go() }
});
$('jump').onclick = () => $('hasil').scrollIntoView({ block: 'start' }); $('q').oninput = list; $('sort').onchange = () => $('sort').value === 'dekat' ? run(A.dekat) : list(); $('area').onchange = () => { store.set('jacu-kota', $('area').value); list() };
document.addEventListener('submit', e => {
  e.preventDefault(); const id = e.target.id, val = i => $(i).value.trim();
  run(async () => {
    if (id === 'fx') { const o = readFix(by(cur())); try { await q(sb.from('shop_suggestions').insert(o)) } catch (e) { if (/too_many/.test(e.message)) throw { say: L('Batas kiriman hari ini tercapai. Coba lagi besok.', 'Daily limit reached. Try again tomorrow.') }; throw e } await loadMine(); toast(L('Terkirim. Terima kasih!', 'Sent. Thank you!')) }
    if (id === 'fr') { if (!val('rt')) return toast(L('Tulis pengalamanmu dulu', 'Write about your visit first')); await q(sb.from('reviews').insert({ shop_id: cur(), rating: +val('rr'), body: val('rt'), must_order: val('rm') || null })); await loadPublic(); toast(L('Ulasan terkirim, +30 poin', 'Review posted, +30 points')) }
    if (id === 'fm') { const t = new Date(val('md') + 'T' + val('mh') + ':00+07:00'); if (!val('mt')) return toast(L('Isi judulnya dulu', 'Add a title first')); if (!(t > new Date()) || t - Date.now() > 90 * 864e5) return toast(L('Pilih waktu dalam 90 hari ke depan', 'Pick a time in the next 90 days')); await q(sb.from('meetups').insert({ title: val('mt'), shop_id: val('mp'), starts_at: t.toISOString(), capacity: +val('mq') })); $('mt').value = ''; meets = await loadMeets(); toast(L('Ajakan dibuat', 'Meetup created')) }
    if (id === 'fn') { if (!val('nm')) return; await q(sb.from('profiles').update({ name: val('nm'), icon: e.target.ikon.value }).eq('id', user.id)); await loadPublic(); await loadMine(); toast(L('Tersimpan', 'Saved')) }
  });
});
addEventListener('hashchange', go);
// Saat Jacu dibuka lagi dari latar belakang, lonceng ikut diperbarui.
document.addEventListener('visibilitychange', () => { if (document.hidden || !user || state !== 'ready') return; loadNotifs().then(n => { mine.notifs = n; titik(); if (location.hash === '#saya') saya() }).catch(() => { }) });

// ---------- Mulai ----------
async function boot() {
  state = 'loading'; go();
  try {
    const err = new URLSearchParams(location.search).get('error_description');
    const { data } = await sb.auth.getSession(); user = data.session?.user ?? null;
    if (location.search) { const back = store.get('jacu-back') || ''; store.set('jacu-back', ''); history.replaceState(null, '', location.pathname + (back || location.hash)); if (err) toast(L('Login dibatalkan atau gagal', 'Sign-in was cancelled or failed')) }
    await loadPublic(); await loadMine(); state = 'ready';
  } catch (e) { console.error(e); state = 'error' }
  go(); return true;
}
sb.auth.onAuthStateChange((ev, s) => { if (ev === 'SIGNED_OUT' && user && state === 'ready') setTimeout(() => { user = null; loadMine().then(go) }) });
boot();
}
