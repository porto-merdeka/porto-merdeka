# Product Blueprint — Porto Merdeka

## Target User

Target pengguna Porto Merdeka adalah investor Indonesia yang:

- Memiliki atau sedang membangun portofolio saham dividen.
- Ingin mencatat holdings dan estimasi pendapatan dividen secara mandiri.
- Memiliki target dividen bulanan sebagai bagian dari rencana financial freedom.
- Membutuhkan dashboard sederhana untuk melihat progres, komposisi, dan kontribusi dividen.
- Mengutamakan investasi jangka panjang dibanding aktivitas trading jangka pendek.

## Core Problem

Investor dividen sering mencatat portofolio secara manual di spreadsheet, aplikasi catatan, atau beberapa platform berbeda. Akibatnya:

- Progres dividen bulanan sulit dipantau secara cepat.
- Target financial freedom tidak terlihat dalam satu dashboard.
- Komposisi portofolio dan kontribusi dividen per holding sulit dibandingkan.
- Estimasi tambahan investasi untuk mencapai target tidak mudah dihitung.
- Data pribadi portofolio tidak selalu tersusun rapi dan konsisten.

## Value Proposition

Porto Merdeka memberikan dashboard pribadi yang membantu investor Indonesia membangun financial freedom melalui pencatatan portofolio dividen yang terstruktur.

Nilai utama produk:

- Melihat progres menuju target dividen bulanan.
- Memahami kontribusi setiap holding terhadap total dividen.
- Melihat komposisi portofolio secara visual.
- Menyelaraskan portofolio dengan target usia financial freedom.
- Menjaga posisi produk sebagai alat pencatatan, edukasi, dan analisis mandiri.

## MVP Feature List

Fitur MVP yang akan dibangun pada Phase 2:

1. **Public landing page**
   - Menjelaskan manfaat Porto Merdeka.
   - Menampilkan positioning non-advisory.
   - Mengarahkan pengguna untuk register/login.

2. **Register/login**
   - Autentikasi menggunakan Supabase Auth.
   - Session handling untuk akses dashboard.

3. **Protected personal dashboard**
   - Dashboard hanya dapat diakses pengguna yang login.
   - Menampilkan ringkasan target, progres, dan portfolio view.

4. **Holdings CRUD**
   - Tambah, lihat, ubah, dan hapus data holdings pribadi.
   - Data holding dikaitkan dengan `user_id`.

5. **Monthly dividend target**
   - Pengguna dapat menyimpan target dividen bulanan.
   - Target digunakan untuk menghitung progress ring.

6. **Progress ring toward target**
   - Visualisasi persentase pencapaian terhadap target dividen bulanan.

7. **Countdown to target age**
   - Menghitung estimasi waktu tersisa menuju usia target financial freedom.

8. **Additional investment estimate**
   - Estimasi tambahan investasi yang dibutuhkan berdasarkan gap target dividen.

9. **Portfolio composition pie chart**
   - Visualisasi komposisi portofolio berdasarkan nilai holding.

10. **Dividend contribution bar chart**
    - Visualisasi kontribusi estimasi dividen dari masing-masing holding.

11. **Supabase cloud database**
    - Database Postgres cloud dengan RLS.

12. **PWA-ready**
    - Konfigurasi awal agar aplikasi bisa dibuka di mobile seperti app.

## Future Roadmap

Arah pengembangan setelah MVP:

- Dividend Center untuk pencatatan realisasi dividen.
- Company Health Score berbasis metrik fundamental.
- Top 50 Dividend Watchlist dengan bahasa kandidat dan score.
- Alerts and notifications untuk risk flag atau milestone.
- Public beta dan iterasi berbasis feedback.
- Monetization planning tanpa mengubah positioning non-advisory.

## App Pages

Rencana halaman aplikasi:

1. **Landing Page (`/`)**
   - Brand, tagline, value proposition, disclaimer singkat, CTA register/login.

2. **Register Page (`/register`)**
   - Form pendaftaran pengguna.

3. **Login Page (`/login`)**
   - Form login pengguna.

4. **Dashboard Page (`/dashboard`)**
   - Ringkasan portfolio, target dividen, progress ring, countdown, charts.

5. **Holdings Page (`/holdings`)**
   - CRUD holdings pribadi.

6. **Settings Page (`/settings`)**
   - Monthly dividend target, target age, dan preferensi dasar pengguna.

7. **Disclaimer Page (`/disclaimer`)**
   - Disclaimer lengkap produk.

## User Flow

Alur pengguna MVP:

1. Pengguna membuka landing page.
2. Pengguna membaca positioning dan disclaimer singkat.
3. Pengguna register atau login.
4. Setelah login, pengguna diarahkan ke protected dashboard.
5. Pengguna mengisi target dividen bulanan dan target usia financial freedom.
6. Pengguna menambahkan holdings pribadi.
7. Dashboard menghitung dan menampilkan:
   - Total nilai portofolio.
   - Estimasi dividen bulanan.
   - Progres terhadap target.
   - Countdown menuju target usia.
   - Estimasi tambahan investasi.
   - Komposisi portofolio.
   - Kontribusi dividen per holding.
8. Pengguna melakukan pembaruan data secara berkala sesuai kebutuhan.

## Non-Goals

Porto Merdeka MVP tidak akan membangun:

- Direct Stockbit integration.
- Real-time stock prices.
- Sinyal trading.
- Rekomendasi beli/jual/hold.
- Payment/subscription.
- Full automated Top 50 watchlist.
- Email/Telegram notification.
- Fitur social/community.
- Optimasi pajak atau laporan pajak resmi.
