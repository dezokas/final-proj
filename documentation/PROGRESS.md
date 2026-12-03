# Progres Proyek - IDN Sports Center

Terakhir diperbarui: 2026-12-02
Posisi saat ini: **Step 4 - Deploy & Maintenance (Migrasi Cloud Selesai — Siap Deploy ke Vercel)**

## Checklist
- [x] Inisiasi (data usaha & desain terkumpul)
- [x] STEP 1 - Landing page
  - [x] Hero
  - [x] About
  - [x] Service
  - [x] Berita/Post
  - [x] Contact + Google Maps
  - [x] Responsif & aksesibilitas dicek
  - [x] Dikonfirmasi pengguna
- [x] STEP 2 - User management & dashboard
  - [x] Apps Script (`code.gs`, `setup.gs`) + inisiasi tabel (`initTables`)
  - [x] Login (`/login`) & register (`/register`) + cookie httpOnly (`jose`) + bcrypt
  - [x] Role `admin` & `user` + proteksi middleware & server
  - [x] Dashboard (`/dashboard`): manajemen user, manajemen role, CRUD berita + pratinjau, ganti password
  - [x] Upload media lokal (`public/uploads/` via `src/lib/storage.ts`)
  - [x] Dikonfirmasi pengguna
- [x] STEP 3 - Pemesanan (dilewati — pengguna memilih langsung ke Step 4 untuk migrasi penyimpanan cloud)
- [ ] STEP 4 - Deploy & maintenance
  - [x] Migrasi penyimpanan media ke cloud (**Vercel Blob** via `@vercel/blob` di `src/lib/storage.ts`)
  - [x] Dokumen maintenance (`/documentation/MAINTENANCE.md`) & panduan deploy (`/documentation/SETUP.md`)
  - [ ] Deploy ke Vercel (dilakukan pengguna mengikuti `/documentation/SETUP.md`)
  - [ ] Dikonfirmasi pengguna

## Catatan & Keputusan
- **Penyimpanan Media Cloud (Vercel Blob):** `src/lib/storage.ts` menggunakan `@vercel/blob` (`put` & `del`) ketika `BLOB_READ_WRITE_TOKEN` diatur. Jika belum diatur saat development lokal, sistem fallback ke `public/uploads/`. Di production (`NODE_ENV === "production"`), upload wajib memakai `BLOB_READ_WRITE_TOKEN`.
- **Keamanan Apps Script & Rahasia:** `.env*` (kecuali `.env.example`), `code.gs`, `setup.gs`, dan `public/uploads/*` tetap berada di `.gitignore`.
- **Akun Admin Awal:** Pastikan mengganti password `admin@gmail.com` (`123456`) setelah deploy pertama.
- **Payment Gateway & Notifikasi Otomatis:** Tidak dipasang karena Step 3 (pemesanan) dilewati.

## Cara Menjalankan & Deploy
- Lihat panduan lengkap di `/documentation/SETUP.md` (menjalankan lokal, setup Apps Script, setup Vercel Blob, dan langkah deploy ke Vercel).
- Catatan fitur lanjutan atau perbaikan bug pasca-rilis dicatat di `/documentation/MAINTENANCE.md`.
