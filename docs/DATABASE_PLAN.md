# Database Plan — Porto Merdeka

## Database Principles

Database Porto Merdeka menggunakan Supabase Postgres dengan Supabase Auth dan Row Level Security (RLS). Prinsip utama:

- Data portofolio pengguna bersifat private per-user.
- Data publik atau shared dapat dibaca banyak pengguna jika diperlukan pada fase berikutnya.
- Semua tabel private harus memiliki `user_id` yang terhubung ke `auth.users.id`.
- RLS wajib aktif untuk tabel yang berisi data pengguna.
- MVP tidak menyimpan secret key di frontend atau repository.

## Initial Tables

### `profiles`

Menyimpan profil dasar pengguna yang melengkapi data Supabase Auth.

Kolom awal yang direncanakan:

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` | Primary key, references `auth.users.id`. |
| `email` | `text` | Email pengguna, dapat disinkronkan dari auth. |
| `display_name` | `text` | Nama tampilan opsional. |
| `target_age` | `integer` | Usia target financial freedom. |
| `birth_year` | `integer` | Tahun lahir untuk countdown sederhana. |
| `created_at` | `timestamptz` | Default `now()`. |
| `updated_at` | `timestamptz` | Diubah saat profil diperbarui. |

RLS:

- Pengguna hanya dapat membaca dan mengubah profil miliknya sendiri.
- Insert profil hanya untuk `auth.uid() = id`.

### `holdings`

Menyimpan data holdings pribadi pengguna.

Kolom awal yang direncanakan:

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` | Primary key. |
| `user_id` | `uuid` | References `auth.users.id`. |
| `ticker` | `text` | Kode saham/emiten. |
| `company_name` | `text` | Nama emiten opsional. |
| `shares` | `numeric` | Jumlah lembar/unit. |
| `average_price` | `numeric` | Harga rata-rata input pengguna. |
| `estimated_annual_dividend_per_share` | `numeric` | Estimasi dividen tahunan per saham berdasarkan input pengguna. |
| `sector` | `text` | Sektor opsional untuk komposisi. |
| `notes` | `text` | Catatan pribadi pengguna. |
| `created_at` | `timestamptz` | Default `now()`. |
| `updated_at` | `timestamptz` | Diubah saat holding diperbarui. |

RLS:

- Pengguna hanya dapat CRUD holdings miliknya sendiri.
- Semua query aplikasi harus memfilter berdasarkan user yang sedang login.

### `app_settings`

Menyimpan pengaturan personal untuk dashboard MVP.

Kolom awal yang direncanakan:

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` | Primary key. |
| `user_id` | `uuid` | References `auth.users.id`, unique per user. |
| `monthly_dividend_target` | `numeric` | Target dividen bulanan pengguna. |
| `assumed_dividend_yield` | `numeric` | Asumsi yield untuk estimasi tambahan investasi. |
| `currency` | `text` | Default `IDR`. |
| `created_at` | `timestamptz` | Default `now()`. |
| `updated_at` | `timestamptz` | Diubah saat setting diperbarui. |

RLS:

- Pengguna hanya dapat membaca dan mengubah settings miliknya sendiri.
- `user_id` sebaiknya unique agar satu user hanya memiliki satu row settings utama.

## Future Tables

### `dividend_records`

Untuk Dividend Center pada fase berikutnya.

Tujuan:

- Mencatat realisasi dividen per emiten dan tanggal pembayaran.
- Membandingkan estimasi vs realisasi.
- Melihat riwayat arus kas dividen.

Tipe data: private per-user.

### `companies`

Master data emiten.

Tujuan:

- Menyimpan ticker, nama perusahaan, sektor, dan metadata publik.
- Menjadi referensi shared untuk holdings dan watchlist.

Tipe data: public/shared, dengan write access terbatas admin/service role.

### `company_fundamentals`

Data fundamental emiten untuk analisis dan Company Health Score.

Tujuan:

- Menyimpan metrik seperti payout ratio, dividend yield historis, revenue/profit trend, debt indicator, dan metrik lain yang relevan.
- Menjadi basis analisis edukatif, bukan rekomendasi beli/jual.

Tipe data: public/shared, dengan write access terbatas admin/service role.

### `watchlist_scores`

Data score kandidat watchlist dividen.

Tujuan:

- Menyimpan score, risk flag, dan ringkasan analysis untuk kandidat watchlist.
- Mendukung Top 50 Dividend Watchlist pada fase berikutnya.

Tipe data: public/shared atau hybrid, tergantung apakah watchlist bersifat global atau personal.

### `alert_rules`

Aturan notifikasi pengguna pada fase alerts.

Tujuan:

- Menyimpan preferensi alert, milestone, risk flag, atau reminder.
- Mendukung email/Telegram notification di luar MVP.

Tipe data: private per-user.

## Row Level Security Notes

RLS wajib diaktifkan untuk:

- `profiles`
- `holdings`
- `app_settings`
- `dividend_records`
- `alert_rules`

Contoh prinsip policy:

- `SELECT`: user hanya dapat membaca row dengan `user_id = auth.uid()` atau `id = auth.uid()` untuk profiles.
- `INSERT`: user hanya dapat membuat row untuk dirinya sendiri.
- `UPDATE`: user hanya dapat memperbarui row miliknya sendiri.
- `DELETE`: user hanya dapat menghapus row miliknya sendiri.

Untuk tabel public/shared seperti `companies`, `company_fundamentals`, dan sebagian `watchlist_scores`:

- Public read dapat dipertimbangkan jika data tidak sensitif.
- Write access hanya untuk admin atau service role.
- Jika ada personal watchlist di masa depan, gunakan tabel terpisah yang private per-user.

## Private Per-User Tables vs Public/Shared Tables

### Private Per-User Tables

Tabel private menyimpan data yang dimiliki dan dikelola pengguna tertentu.

Contoh:

- `profiles`
- `holdings`
- `app_settings`
- `dividend_records`
- `alert_rules`

Karakteristik:

- Harus memiliki RLS ketat.
- Harus terhubung ke user yang sedang login.
- Tidak boleh dapat dibaca pengguna lain.

### Public/Shared Tables

Tabel shared menyimpan data referensi atau analisis yang sama untuk banyak pengguna.

Contoh:

- `companies`
- `company_fundamentals`
- `watchlist_scores`

Karakteristik:

- Dapat dibaca publik atau authenticated users sesuai kebutuhan produk.
- Write access dibatasi untuk admin/service role.
- Tidak menyimpan holdings, target, atau data keuangan personal pengguna.
