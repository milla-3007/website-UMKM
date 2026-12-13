# Website Profil UMKM - Cafe Light Rose

Website Cafe Light Rose merupakan website profil UMKM yang dibuat untuk memperkenalkan informasi usaha, menampilkan produk dan menu, menyediakan galeri serta memudahkan pengunjung menghubungi pihak kafe.

## Fitur

- Beranda sebagai halaman utama website.
- Halaman tentang untuk menampilkan profil Cafe Light Rose.
- Halaman produk dengan katalog produk dari file JSON.
- Filter kategori dan subkategori produk.
- Accordion untuk informasi pertanyaan umum (FAQ).
- Halaman galeri untuk menampilkan foto dan media.
- Halaman kontak dengan form dan validasi.
- Penyimpanan preferensi kontak menggunakan localStorage.
- Tampilan responsif dengan Bootstrap 5.

## Struktur Folder

- index.html
- tentang.html
- produk.html
- galeri.html
- kontak.html
- CSS/ - File stylesheet website.
   - style.css
- JS/ - File JavaScript untuk interaksi dan validasi.
   - app.js
   - catalog-api.js
   - form.js
   - navbar.js
   - script.js
- Data/ - File JSON katalog produk.
   - products.json
- assets/ - Gambar dan aset pendukung website.
   - audio/ - File audio.
   - images/ - Gambar produk, menu, dan dokumentasi kafe. 

## Cara Menjalankan
1. Buka folder proyek website-UMKM menggunakan Visual Studio Code.
2. Jalankan file index.html menggunakan ekstensi Live Server.
3. Website akan terbuka melalui browser.

## Live URL

https://milla-3007.github.io/website-UMKM/

## Catatan Quality Assurance

Pengujian kualitas website dilakukan menggunakan Nu HTML Checker, W3C CSS Validator, pengujian manual, dan Lighthouse pada Google Chrome dengan konfigurasi Mobile.

### Hasil Pengujian:

- HTML: Seluruh lima halaman telah diperiksa menggunakan Nu HTML Checker tanpa error maupun warning.
-  CSS: Pemeriksaan W3C CSS Validator berhasil tanpa error.
-  Keyboard Accessibility: Navigasi dan elemen interaktif telah diuji menggunakan keyboard.
- Responsive Design: Tampilan website telah diperiksa pada perangkat mobile, tablet, dan desktop.
- Console: Tidak ditemukan error maupun warning dari kode proyek setelah perbaikan.
- Network: File HTML, CSS, JavaScript, gambar, dan JSON berhasil dimuat.
- Application: Preferensi kontak berhasil disimpan menggunakan localStorage.
- Lighthouse: Pengujian dilakukan pada lima halaman dengan konfigurasi Mobile.

| Halaman | Performance | Accessibility | Best Practices | SEO |
|---|---:|---:|---:|---:|
| Beranda | 88 | 100 | 96 | 91 |
| Tentang | 100 | 100 | 96 | 91 |
| Produk | 93 | 100 | 96 | 91 |
| Galeri | 100 | 100 | 96 | 91 |
| Kontak | 100 | 100 | 96 | 90 |

### Optimasi yang Dilakukan

Beberapa gambar berukuran besar dikonversi ke format WebP menggunakan Squoosh untuk mengurangi ukuran file dan mempercepat pemuatan halaman.

Perbandingan skor Performance sebelum dan sesudah optimasi:

| Halaman | Sebelum | Sesudah |
|---|---:|---:|
| Beranda | 75 | 88 |
| Tentang | 75 | 100 |
| Produk | 74 | 93 |

Seluruh halaman memperoleh Accessibility 100 dan Best Practices 96.
