// Tombol Google resmi. Login terjadi di jacu.app, jadi Google menampilkan nama/alamat Jacu, bukan alamat Supabase.
// Bila skrip Google tidak termuat, tombol cadangan (signInWithOAuth) tetap dipakai.
window.JacuLogin = (() => {
  let ready, raw, cb;
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  const load = () => ready ??= new Promise((ok, no) => {
    if (!JACU.google || !JACU.hosts.includes(location.hostname)) return no();
    const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onload = ok; s.onerror = no; document.head.append(s);
  }).then(async () => {
    raw = hex(crypto.getRandomValues(new Uint8Array(32)));
    const nonce = hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw)));
    google.accounts.id.initialize({ client_id: JACU.google, nonce, callback: r => cb(r.credential, raw) });
  });
  // done(error) dipanggil setelah Supabase menerima token dari Google.
  const mount = async (sb, lang, done) => {
    cb = async (token, nonce) => { const { error } = await sb.auth.signInWithIdToken({ provider: 'google', token, nonce }).catch(error => ({ error })); done(error) };
    if (!document.querySelector('[data-act=login]')) return;
    try { await load() } catch { return }
    document.querySelectorAll('[data-act=login]').forEach(b => {
      const d = document.createElement('div'); d.className = 'gbtn'; b.replaceWith(d);
      google.accounts.id.renderButton(d, { type: 'standard', theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', locale: lang, width: 260 });
    });
  };
  return { mount };
})();
