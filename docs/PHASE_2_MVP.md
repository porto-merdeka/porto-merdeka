# Phase 2 MVP — Porto Merdeka

## What Was Built

Phase 2 membangun aplikasi React + Vite + TypeScript untuk Porto Merdeka dengan fitur MVP berikut:

- Landing page publik dengan brand, tagline, value proposition, dan disclaimer pendek.
- Login/register menggunakan Supabase Auth email/password.
- Protected dashboard yang hanya bisa diakses setelah login.
- Supabase client yang membaca `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` dari environment variables.
- Auto-create `app_settings` jika row belum ada untuk pengguna login.
- Holdings CRUD untuk tabel `holdings` dengan `user_id` dari authenticated user.
- Pengaturan target dan asumsi melalui tabel `app_settings`.
- Dashboard finansial dark-mode dengan ringkasan dividen, modal, nilai pasar, unrealized gain/loss, progress target, countdown usia, kebutuhan tambahan modal, dan estimasi investasi bulanan.
- Portfolio composition pie chart dengan Recharts.
- Dividend contribution bar chart dengan Recharts.
- PWA-ready configuration dengan `vite-plugin-pwa`.
- SQL migration documentation untuk schema MVP Supabase.

## How to Test

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create local environment file:

   ```bash
   cp .env.example .env.local
   ```

3. Fill the frontend Supabase variables:

   ```bash
   VITE_SUPABASE_URL=your-supabase-project-url
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

4. Start dev server:

   ```bash
   npm run dev
   ```

5. Manual acceptance flow:
   - Open landing page.
   - Register with email/password.
   - Login if email confirmation is required.
   - Confirm redirect to dashboard.
   - Update target settings.
   - Add a holding.
   - Confirm metrics, progress ring, charts, and holdings table update.
   - Edit the holding.
   - Delete the holding.
   - Logout and confirm `/dashboard` redirects to `/login`.

6. Production build check:

   ```bash
   npm run build
   ```

## Known Limitations

- Prices are manual inputs, not real-time market prices.
- No Stockbit scraping or external market-data integration.
- No payment/subscription system.
- No Top 50 watchlist.
- No email or Telegram notifications.
- Financial calculations are estimates based on user input and assumptions.
- App copy intentionally avoids investment direction language and positions the product as pencatatan, edukasi, dan analisis mandiri.

## Next Phase

Recommended Phase 3 focus:

- Dividend center for realized dividend records.
- Monthly and annual dividend history.
- Estimated vs realized dividend comparison.
- More educational insight cards based on user-owned data.
- Improved onboarding and empty-state examples.
