# Maintenance Log - IDN Sports Center

Dokumen ini digunakan setelah website rilis untuk mencatat rencana fitur baru, laporan bug, dan riwayat pembaruan.

## Backlog Fitur
- [ ] (Opsional) Tambah fitur Pemesanan / Booking Lapangan dengan QRIS (jika usaha siap menerima reservasi online)
- [ ] Ganti gambar placeholder di `public/images/` dengan foto asli fasilitas IDN Sports Center
- [ ] Perbarui link Google Maps resmi di `src/config/site.ts`

## Bug Diketahui
- *(Belum ada bug tercatat)*

## Riwayat Perubahan
- **2026-12-03:** Mengubah tombol **Kirim Pesan** di [ContactSection.tsx](file:///c:/Users/Asus/Documents/School%20Projects/Final%20Project/src/components/ContactSection.tsx) agar otomatis membuka/redirect ke WhatsApp (`wa.me`) dengan isi pesan terformat dari input pengguna.
- **2026-12-03:** Melengkapi [Footer.tsx](file:///c:/Users/Asus/Documents/School%20Projects/Final%20Project/src/components/Footer.tsx) menjadi tata letak 4 kolom berisi identitas & deskripsi usaha, navigasi lengkap, daftar fasilitas & layanan, kontak, jam operasional, serta tautan Google Maps dan Kelola Website.
- **2026-12-03:** Memperbaiki indikator warna ungu aktif di Navbar (`src/components/Navbar.tsx`) agar otomatis mengikuti section aktif saat diklik maupun saat scroll (termasuk halaman `/berita`), serta menambahkan `scroll-mt-20` pada tiap section.
- **2026-12-03:** Menyeragamkan tinggi semua `input` dan `select` (`h-11`), menghapus banner merah di tab Ganti Password, serta menambahkan tab **Konten Website** (`SiteContent` di Apps Script/Spreadsheet + `/api/admin/site-content`) agar Hero, Tentang Kami, Judul Section, Identitas, Kontak, Google Maps, dan Footer dapat diedit langsung dari Dashboard.
- **2026-12-03:** Menambahkan input tanggal berita manual (`created_at`) di form tambah/edit berita, serta menambahkan manajemen CRUD **Layanan & Fasilitas** (tabel `Services` di Apps Script/Spreadsheet, API `/api/admin/services`, dan tab di Dashboard yang langsung tampil ke Landing Page).
- **2026-12-03:** Menutup pendaftaran mandiri di `/login` dan `/register` (`403` pada `/api/auth/register`), serta memindahkan fitur pembuatan akun baru ke tab **Manajemen User** di Dashboard Admin (`+ Buat Akun` melalui `POST /api/admin/users`).
- **2026-12-02:** Mengubah tombol Navbar `"Masuk"` menjadi `"Kelola Website"`, judul halaman login menjadi `"Masuk Dasbor Pengelola"`, dan mengganti input thumbnail berita dari pilih file menjadi input link URL gambar.
- **2026-12-02:** Penyimpanan media pada `src/lib/storage.ts` dimigrasikan ke **Vercel Blob** (`@vercel/blob`) dengan fallback lokal otomatis saat development tanpa token.
- **2026-12-02:** Penyelesaian Step 1 (Landing Page) dan Step 2 (User Management, Dashboard Admin, Google Apps Script + Spreadsheet).
