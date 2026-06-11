# Acceptance Criteria — Porto Merdeka

## Phase 1 Success Criteria

Phase 1 dinyatakan selesai jika repository memiliki dokumen foundation berikut:

- `README.md` berisi overview, positioning, MVP scope, tech stack, setup placeholder, deployment placeholder, dan disclaimer.
- `docs/PRODUCT_BLUEPRINT.md` berisi target user, core problem, value proposition, MVP feature list, future roadmap, app pages, user flow, dan non-goals.
- `docs/DATABASE_PLAN.md` berisi initial tables, future tables, RLS notes, serta pemisahan private per-user tables dan public/shared tables.
- `docs/ACCEPTANCE_CRITERIA.md` berisi kriteria Phase 1, Phase 2 MVP build, security checklist, dan deployment checklist.
- `docs/DISCLAIMER.md` berisi disclaimer pendek dan lengkap.
- `docs/ROADMAP.md` berisi fase pengembangan dari Phase 0 sampai Phase 8.
- `.env.example` hanya berisi placeholder environment variables tanpa secret key.

Kriteria tambahan:

- Tidak ada full React app yang dibangun pada Phase 1.
- Tidak ada secret key, token, password, atau credential yang di-commit.
- Bahasa produk menghindari “buy”, “sell”, atau “recommendation” sebagai arahan investasi.
- Positioning non-advisory tertulis jelas.
- Branch kerja menggunakan `phase-1-blueprint`.

## Phase 2 MVP Build Success Criteria

Phase 2 MVP build dinyatakan selesai jika aplikasi memiliki:

### Product Criteria

- Landing page publik dengan brand, tagline, value proposition, dan disclaimer singkat.
- Register/login menggunakan Supabase Auth.
- Protected dashboard yang hanya bisa diakses oleh user login.
- Holdings CRUD untuk data portofolio pribadi.
- Monthly dividend target yang dapat disimpan dan diperbarui.
- Progress ring menuju target dividen bulanan.
- Countdown menuju target usia financial freedom.
- Estimasi tambahan investasi berdasarkan gap target.
- Portfolio composition pie chart.
- Dividend contribution bar chart.
- Disclaimer lengkap dapat diakses pengguna.
- PWA-ready configuration.

### Technical Criteria

- React + Vite + TypeScript berjalan tanpa error build.
- Tailwind CSS digunakan untuk styling utama.
- Recharts digunakan untuk pie chart dan bar chart.
- Supabase client dikonfigurasi melalui environment variables.
- Tidak ada secret key di source code.
- Database menggunakan Supabase Postgres.
- RLS aktif untuk tabel private per-user.
- Aplikasi siap deploy ke Vercel.

### Content Criteria

- Bahasa produk konsisten dengan positioning Porto Merdeka.
- Tidak ada copy yang mengarahkan pengguna untuk beli/jual efek.
- Disclaimer pendek tersedia di area yang relevan.
- Disclaimer lengkap tersedia di halaman atau dokumen khusus.

## Security Checklist

Checklist keamanan minimal:

- [ ] `.env.local` dan file environment lokal tidak di-commit.
- [ ] `.env.example` hanya berisi nama variabel dan placeholder kosong.
- [ ] Supabase anon key hanya digunakan sesuai prinsip public client key.
- [ ] Service role key tidak pernah digunakan di frontend.
- [ ] RLS aktif pada `profiles`, `holdings`, dan `app_settings`.
- [ ] Policy RLS memastikan user hanya dapat mengakses datanya sendiri.
- [ ] Protected routes memverifikasi session pengguna.
- [ ] Form input divalidasi di sisi client.
- [ ] Operasi database memfilter berdasarkan user yang sedang login.
- [ ] Dependency audit dilakukan sebelum public beta.

## Deployment Checklist

Checklist deployment awal:

- [ ] Project terhubung ke Vercel.
- [ ] Environment variables Vercel diisi dengan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.
- [ ] Build command sesuai konfigurasi Vite.
- [ ] Output directory sesuai konfigurasi Vite.
- [ ] Supabase project cloud tersedia.
- [ ] Database migration atau SQL setup terdokumentasi.
- [ ] RLS policy sudah aktif sebelum production deploy.
- [ ] Landing page dapat diakses publik.
- [ ] Dashboard redirect ke login jika user belum authenticated.
- [ ] PWA manifest dan icons tersedia sebelum public beta.
