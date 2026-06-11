# Porto Merdeka

**Porto Merdeka** adalah dividend portfolio tracker dan financial freedom dashboard untuk investor Indonesia.

**Tagline:** _Bangun financial freedom, satu dividen demi satu dividen._

## Project Overview

Porto Merdeka membantu pengguna mencatat portofolio dividen, memantau progres dividen bulanan, melihat komposisi portofolio, dan memahami perjalanan menuju financial freedom secara lebih terstruktur.

Fokus utama MVP adalah pengalaman personal dashboard yang sederhana, aman, dan mudah digunakan oleh investor Indonesia yang ingin membangun arus kas dividen jangka panjang.

## Product Positioning

Porto Merdeka **bukan** aplikasi sinyal trading dan **bukan** produk penasihat investasi.

Bahasa produk yang digunakan:

- **Watchlist** untuk daftar pantauan saham atau emiten.
- **Score** untuk penilaian analitis berbasis kriteria.
- **Analysis** untuk ringkasan data dan konteks.
- **Risk flag** untuk penanda risiko yang perlu diperhatikan.
- **Candidate** untuk emiten yang layak dipantau lebih lanjut.

Porto Merdeka tidak menggunakan bahasa “buy”, “sell”, atau “recommendation” dalam konteks keputusan investasi.

## MVP Scope

Ruang lingkup MVP yang disetujui:

- Public landing page.
- Register/login.
- Protected personal dashboard.
- Holdings CRUD.
- Monthly dividend target.
- Progress ring toward target.
- Countdown to target age.
- Additional investment estimate.
- Portfolio composition pie chart.
- Dividend contribution bar chart.
- Supabase cloud database.
- PWA-ready agar aplikasi dapat dibuka di mobile seperti aplikasi.

## Out of Scope for MVP

Hal berikut tidak termasuk dalam MVP:

- Direct Stockbit integration.
- Real-time stock prices.
- Buy/sell recommendation.
- Payment/subscription.
- Full automated Top 50 watchlist.
- Email/Telegram notification.

## Tech Stack

- React.
- Vite.
- TypeScript.
- Tailwind CSS.
- Recharts.
- Supabase Auth.
- Supabase Postgres.
- Supabase Row Level Security.
- vite-plugin-pwa.
- Vercel deployment.

## Local Setup

> Placeholder untuk Phase 2 MVP build.

Rencana setup lokal:

1. Install dependencies.
2. Salin `.env.example` menjadi `.env.local`.
3. Isi konfigurasi Supabase lokal/cloud.
4. Jalankan development server Vite.

Contoh perintah akan ditambahkan setelah struktur React + Vite dibuat pada Phase 2.

## Deployment

> Placeholder untuk Phase 2 MVP build.

Target deployment adalah Vercel dengan environment variables berikut:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Detail build command, output directory, dan PWA configuration akan ditambahkan setelah implementasi aplikasi dimulai.

## Disclaimer

Bukan rekomendasi beli/jual. Gunakan untuk pencatatan, edukasi, dan analisis mandiri.

Porto Merdeka membantu pengguna melacak portofolio, dividen, dan progres menuju financial freedom. Seluruh informasi di aplikasi ini bersifat edukatif dan analitis, bukan rekomendasi beli, jual, atau menahan efek. Keputusan investasi sepenuhnya menjadi tanggung jawab pengguna.
