# LearnyBee

Prototipe akademik EdTech dan alat praktik usaha. **From learning to doing.**

## Menjalankan

```sh
python3 -m http.server 8000 --bind 0.0.0.0
```

Buka `http://localhost:8000`. Akun demo membutuhkan konteks aman (localhost atau HTTPS). Aplikasi statis ini tidak membutuhkan build.

## Batasan demo

- Akun, preferensi, dan progres berada di `localStorage` pada browser. Pengaturan memisahkan tampilan per akun dan mode, tetapi bukan pengamanan server. Jangan gunakan data sensitif atau gunakan ini sebagai sistem produksi untuk data anak.
- Tidak ada koneksi backend, layanan AI, pengirim pesan kontak, atau pengambil transkrip YouTube. Ringkasan mendukung teks dan TXT secara lokal; PDF dan video memerlukan teks atau transkrip salinan. Tutor memberi panduan umum, bukan jawaban AI.
- Enam bahasa tersedia untuk navigasi dan alur utama melalui `i18n.js`, termasuk arah kanan-ke-kiri untuk Arab. String yang belum diterjemahkan dan materi panjang tetap dalam bahasa Indonesia. Data masukan pengguna tidak diterjemahkan.
- Soal, silabus, dan angka usaha adalah ilustrasi. PDF contoh dapat diganti di `assets/tryout.pdf`.
