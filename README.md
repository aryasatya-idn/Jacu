# Jacu

Apps for looking a cafe. Panduan kedai kopi di Malang, dua bahasa (English / Indonesia).

- Situs statis tanpa proses build: buka `index.html` lewat server web.
- Database dan login: Supabase. Alamat proyek dan kunci *publishable* ada di `config.js`. Kunci ini memang boleh terbuka karena akses data dibatasi aturan Row Level Security.
- Jangan pernah menaruh kunci *secret* / *service_role* atau Google client secret di repo ini.

| File | Isi |
|---|---|
| `index.html`, `privacy.html` | Halaman aplikasi dan kebijakan privasi |
| `admin.html`, `admin.js` | Halaman admin: kedai, kabar, laporan |
| `app.js` | Logika aplikasi |
| `art.js` | Logo, ikon, ilustrasi |
| `style.css` | Tampilan |
| `supabase.js` | Pustaka supabase-js 2.121.0 |
