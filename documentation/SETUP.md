# Panduan Setup & Deploy - IDN Sports Center

Dokumen ini berisi panduan menjalankan proyek di komputer lokal, menghubungkan Google Spreadsheet (Apps Script), mengaktifkan penyimpanan cloud Vercel Blob, hingga deploy ke Vercel.

---

## 1. Menjalankan di Komputer Lokal

1. Pastikan **Node.js** sudah terpasang (disarankan versi 18 ke atas).
2. Buka terminal di folder proyek ini, lalu pasang dependensi:
   ```bash
   npm install
   ```
   *(Catatan Windows PowerShell: jika muncul error execution policy, gunakan `npm.cmd install`.)*
3. Salin `.env.example` menjadi `.env.local` dan isi variabelnya.
4. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
5. Buka browser dan kunjungi `http://localhost:3000`.

---

## 2. Setup Google Spreadsheet & Apps Script (Database)

Website ini memakai arsitektur aman:
`Browser -> Server Next.js (/api/...) -> Apps Script Web App -> Google Spreadsheet`
Lapisan server Next.js ini menjaga agar spreadsheet tidak bisa diakses sembarang orang langsung dari browser.

### Langkah Pemasangan:

1. **Buat Google Spreadsheet baru** di Google Drive Anda (misalnya `Database IDN Sports Center`).
2. Di dalam Spreadsheet, klik menu **Extensions (Ekstensi) → Apps Script**.
3. **Salin kode `code.gs`:**
   - Hapus isi default `Code.gs` di editor Apps Script, lalu tempel seluruh isi file `code.gs` dari root folder proyek ini.
4. **Buat file `setup.gs`:**
   - Di editor Apps Script, klik ikon **`+`** di samping *Files* → pilih **Script** → beri nama `setup`.
   - Tempel seluruh isi file `setup.gs` dari root folder proyek ini, lalu klik **Save**.
5. **Jalankan Inisiasi Tabel (`initTables`):**
   - Di toolbar atas editor Apps Script, pilih file `setup.gs`, pilih fungsi **`initTables`**, lalu klik **Run**.
   - Jika diminta izin, klik *Review Permissions → pilih akun Google → Advanced → Go to ... → Allow*.
   - Sheet `Roles`, `Users`, dan `News` beserta akun admin awal otomatis terbuat secara idempoten.
6. **Isi Script Properties (Brankas Token Rahasia):**
   - Klik ikon **Project Settings (roda gigi)** di menu kiri editor Apps Script.
   - Pada **Script Properties** → **Add script property**:
     - Property: `APPS_SCRIPT_SECRET`
     - Value: token acak panjang (minimal 32 karakter).
   - Klik **Save script properties**.
7. **Deploy sebagai Web App:**
   - Klik **Deploy → New deployment** → pilih type **Web app**.
   - **Execute as:** `Me` | **Who has access:** `Anyone`.
   - Klik **Deploy** dan salin **Web app URL** (`https://script.google.com/macros/s/.../exec`).

> **Memperbarui Deployment Apps Script Saat Kode Berubah:**
> Klik **Deploy → Manage deployments → ikon pensil (Edit) → Version: New version → Deploy**.

---

## 3. Penyimpanan Media Cloud (Vercel Blob)

Gambar yang diunggah dari Dashboard (thumbnail berita) sekarang menggunakan **Vercel Blob** (`src/lib/storage.ts`):
- **Saat deploy di Vercel:** buat Blob Store di dashboard Vercel (*Storage → Create Database → Blob*), lalu sambungkan ke proyek Anda. Vercel akan otomatis mengisi variabel `BLOB_READ_WRITE_TOKEN`.
- **Saat development lokal (opsional):** jika ingin menguji upload ke cloud langsung dari komputer lokal, salin `BLOB_READ_WRITE_TOKEN` dari dashboard Vercel ke `.env.local`. Jika belum diisi di lokal, sistem otomatis menyimpan sementara ke `public/uploads/`.

---

## 4. Panduan Deploy ke Vercel (Langkah demi Langkah)

1. **Pastikan proyek bersih & tidak ada rahasia bocor:**
   - Cek file `.gitignore` sudah mencantumkan `.env*` (kecuali `.env.example`), `code.gs`, `setup.gs`, dan `public/uploads/*`.
   - Pastikan `npm run build` lolos tanpa error.
2. **Simpan kode ke GitHub (Repository):**
   - Buat repository baru di GitHub (*tempat penyimpanan kode online*).
   - Upload / `git push` kode proyek ini ke repository tersebut.
3. **Impor ke Vercel:**
   - Buka `vercel.com` dan login (bisa memakai akun GitHub).
   - Klik **Add New → Project** → pilih repository GitHub proyek Anda → klik **Import**.
   - Framework **Next.js** akan terdeteksi otomatis.
4. **Pasang Penyimpanan Cloud (Vercel Blob):**
   - Setelah proyek dibuat (atau sebelum deploy ulang), buka tab **Storage** di proyek Vercel → klik **Create Database → Blob** → ikuti langkahnya hingga terhubung ke proyek (`BLOB_READ_WRITE_TOKEN` otomatis ditambahkan).
5. **Isi Environment Variables (Brankas Kunci Rahasia di Vercel):**
   - Buka tab **Settings → Environment Variables** di proyek Vercel, lalu masukkan variabel berikut (samakan formatnya dengan `.env.example`):
     - `APPS_SCRIPT_URL`: URL Web App Apps Script Anda.
     - `APPS_SCRIPT_SECRET`: Token rahasia yang sama dengan Script Properties di Apps Script.
     - `SESSION_SECRET`: String acak panjang minimal 32 karakter.
     - `BLOB_READ_WRITE_TOKEN`: *(otomatis terisi setelah menghubungkan Vercel Blob di langkah 4)*.
6. **Deploy & Uji Production:**
   - Klik **Deploy** (atau **Redeploy** setelah menambah Environment Variables).
   - Pastikan Apps Script sudah di-deploy dan `initTables()` sudah dijalankan sekali.
   - Uji URL live website Anda: Landing page (`/`), Login (`/login`), Register (`/register`), Dashboard (`/dashboard`), dan tambah berita dengan upload gambar (pastikan URL gambar berasal dari `*.public.blob.vercel-storage.com`).
7. **Ganti Password Admin Awal!**
   - Login dengan `admin@gmail.com` / `123456` → buka tab **Ganti Password** → segera ubah ke password yang kuat.
8. **Opsional:** Sambungkan domain kustom di **Settings → Domains** pada proyek Vercel.

---

## 5. Mengubah Data Usaha, Link Peta, dan Gambar Dummy

- Data usaha, kontak, layanan, dan link Google Maps tersimpan di `src/config/site.ts`.
- Daftar gambar dummy di `public/images/`:
  - `public/images/logo.jpg` (`512 × 512 px`) — logo usaha
  - `public/images/hero-arena.jpg` (`1200 × 880 px`) — Hero Section
  - `public/images/about-coaching.jpg` (`900 × 800 px`) — About Section
  - `public/images/news-futsal.jpg`, `news-swimming.jpg`, `news-badminton.jpg` (`1200 × 800 px`) — seed berita awal
