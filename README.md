# SIGAP FEB — Ekonomi Berdaya

Frontend statis untuk website SIGAP FEB Untirta. SIGAP FEB menjadi ruang kolaborasi, aspirasi, advokasi, pengembangan potensi, feed prestasi, dan pemberdayaan masyarakat dengan tagline “Ekonomi Berdaya”.

## Menjalankan lokal

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
python -m http.server 4173
```

Lalu buka `http://127.0.0.1:4173`.

## Isi UI

- Landing page SIGAP FEB dengan gaya visual dotted background, navbar kapsul, kartu rounded, aksen turquoise-gold, dan section bergelombang.
- Section visi, misi, nilai gerakan, dan fokus program kerja dari guidebook BEM FEB.
- Form modal untuk aspirasi akademik, fasilitas, kebijakan, dan ruang aman.
- Opsi pengiriman anonim dengan catatan perlindungan data.
- Section program kerja: Pusat Pengaduan, Kajian Terfokus/Kastrat, dan Pemberdayaan Masyarakat/Sosma.
- Feed prestasi mahasiswa FEB dengan contoh kartu Mapres.
- Form tambah prestasi dengan nama, program studi, angkatan, prestasi, dan upload foto preview.
- Form pelacakan kode aspirasi (masih simulasi frontend).
- Login, register, session akun, dan logout (simulasi `localStorage`).
- Responsive layout untuk desktop dan mobile.

Autentikasi, form aspirasi, feed prestasi, dan upload saat ini masih untuk demo UI. Data disimpan di browser menggunakan `localStorage`, bukan untuk produksi. Tahap backend berikutnya dapat mengganti handler di `script.js` dengan API autentikasi yang aman, penyimpanan aspirasi, moderasi prestasi, status tindak lanjut, dan jalur pendampingan rahasia.
