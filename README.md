# Suara FEB — UI Portal Aspirasi

Frontend statis untuk portal aspirasi BEM FEB Untirta. Saat ini seluruh data masih berupa contoh/demo dan belum terhubung ke backend.

## Menjalankan lokal

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
python -m http.server 4173
```

Lalu buka `http://127.0.0.1:4173`.

## Isi UI

- Landing page portal aspirasi dengan statistik dan pantauan aspirasi.
- Form modal untuk aspirasi akademik, fasilitas, kebijakan, dan ruang aman.
- Opsi pengiriman anonim dengan catatan perlindungan data.
- Daftar program studi D3 dan S1 FEB Untirta.
- Form pelacakan kode aspirasi (masih simulasi frontend).
- Login, register, session akun, dan logout (simulasi `localStorage`).
- Responsive layout untuk desktop dan mobile.

Autentikasi saat ini hanya untuk demo UI: data akun disimpan di browser menggunakan `localStorage`, bukan untuk produksi. Tahap backend berikutnya dapat mengganti handler di `script.js` dengan API autentikasi yang aman, penyimpanan aspirasi, status tindak lanjut, dan jalur pendampingan rahasia.
