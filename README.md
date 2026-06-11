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
- **Pencatatan, edukasi, dan analisis mandiri** untuk menjelaskan manfaat produk.

Porto Merdeka tidak menggunakan bahasa “buy”, “sell”, atau “recommendation” dalam konteks keputusan investasi.

## MVP Scope

Ruang lingkup MVP Phase 2:

- Public landing page.
- Register/login dengan Supabase Auth email/password.
- Protected personal dashboard.
- Holdings CRUD dengan data per pengguna.
- App settings untuk target dividen dan asumsi rencana.
- Monthly dividend target.
- Progress ring toward target.
- Countdown to target age.
- Additional investment estimate.
- Portfolio composition pie chart.
- Dividend contribution bar chart.
- Supabase cloud database dengan RLS.
- PWA-ready agar aplikasi dapat dibuka di mobile seperti aplikasi.

## Out of Scope for MVP

Hal berikut tidak termasuk dalam MVP:

- Direct Stockbit integration.
- Real-time stock prices.
- Investment direction language.
- Payment/subscription.
- Full automated Top 50 watchlist.
- Email/Telegram notification.

## Tech Stack

- React.
- Vite.
- TypeScript.
- Tailwind CSS.
- Recharts.
- Supabase JS client.
- Supabase Auth.
- Supabase Postgres.
- Supabase Row Level Security.
- vite-plugin-pwa.
- Vercel deployment.

## Local Setup

### Prerequisites

- Node.js 20+ recommended.
- npm.
- Supabase project with the MVP tables and RLS policies.

### Install and run

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open the Vite URL shown in the terminal, usually `http://localhost:5173`.

### Environment variables

Create `.env.local` from `.env.example` and fill only the public Supabase values:

```bash
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

Do **not** use or commit Supabase service role keys in this frontend app.

## Supabase Setup Summary

The schema is documented in `supabase/migrations/001_mvp_schema.sql` and includes:

- `profiles`
- `app_settings`
- `holdings`
- `handle_new_user` trigger for default profile/settings rows
- Row Level Security policies so authenticated users can only access their own profile, settings, and holdings

If the `app_settings` row does not exist for a logged-in user, the app also attempts to create it automatically with these defaults:

- Monthly dividend target: `4000000`
- Target age: `45`
- Current age: `31`
- Monthly investment: `5000000`
- Assumed dividend yield: `6`
- Currency: `IDR`

## Calculations

The app uses the Indonesian lot rule:

```text
shares = lot * 100
```

Portfolio calculations include invested capital, market value, unrealized gain/loss, estimated annual and monthly dividend, progress to monthly target, required additional capital, and estimated monthly investment needed based on remaining months to target age.

## Deployment to Vercel

1. Push this repository branch to GitHub.
2. Import the project in Vercel.
3. Set framework preset to **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Add environment variables in Vercel Project Settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
7. Deploy.

## PWA

The MVP is configured with `vite-plugin-pwa`, a dark theme color, app manifest, and placeholder SVG app icon. Production builds generate service worker assets for installable behavior.

## Disclaimer

Bukan rekomendasi beli/jual. Gunakan untuk pencatatan, edukasi, dan analisis mandiri.

Porto Merdeka membantu pengguna melacak portofolio, dividen, dan progres menuju financial freedom. Seluruh informasi di aplikasi ini bersifat edukatif dan analitis, bukan rekomendasi beli, jual, atau menahan efek. Keputusan investasi sepenuhnya menjadi tanggung jawab pengguna.
