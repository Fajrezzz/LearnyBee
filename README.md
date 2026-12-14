# LearnyBee

Prototipe akademik EdTech dan alat praktik usaha. **From learning to doing.**

## Menjalankan

```sh
python3 -m http.server 8000 --bind 0.0.0.0
```

Buka `http://localhost:8000`. Aplikasi statis ini tidak membutuhkan build.

## Arsitektur

- **Frontend statis** (vanilla JS) di root repo: `index.html`, `app.js`, `cloud.js`, `data.js`, `i18n.js`, `style.css`.
- **`vendor/supabase.js`** — bundel UMD `@supabase/supabase-js` supaya aplikasi tetap tanpa build dan tanpa CDN.
- **Backend**: Supabase (Auth + Postgres) dengan tabel `lb_profiles` (progres pengguna) dan `lb_contact_messages` (pesan kontak), diproteksi Row Level Security — tiap akun hanya mengakses datanya sendiri.
- **Deploy**: Vercel, deploy otomatis dari branch `main`.

## Akun & sinkronisasi

- Daftar/Masuk memakai Supabase Auth (email + kata sandi, minimal 8 karakter). Progres belajar, nilai, streak, pembukuan, dan pengaturan disimpan di `lb_profiles` dan disinkronkan otomatis ke cloud.
- Tanpa koneksi cloud (offline), aplikasi tetap berjalan dengan akun & data lokal di `localStorage` (mode lokal).
- **Hapus akun** di Pengaturan menghapus akun beserta datanya di server dan di browser.

## Batasan demo

- Soal, silabus, dan angka usaha adalah ilustrasi. PDF contoh dapat diganti di `assets/tryout.pdf`.
- Tidak ada layanan AI: Ringkasan Materi memakai ekstraksi sederhana (teks/TXT lokal; PDF dan video memerlukan teks atau transkrip salinan), dan Tutor memberi panduan umum, bukan jawaban AI.
- Enam bahasa tersedia untuk navigasi dan alur utama melalui `i18n.js`, termasuk arah kanan-ke-kiri untuk Arab. String yang belum diterjemahkan dan materi panjang tetap dalam bahasa Indonesia. Data masukan pengguna tidak diterjemahkan.
- Demo ini untuk tugas akademik: jangan gunakan data sensitif dan jangan jadikan sistem produksi untuk data anak.
