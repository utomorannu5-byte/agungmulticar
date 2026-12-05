# Agung Multicar — situs statis Tour & Travel (Cianjur)

Situs satu halaman berbahasa Indonesia (`lang="id"`) untuk promo Tour & Travel / Carter MPV.
Tanpa tooling sama sekali: tidak ada `package.json`, Node/npm, lint, typecheck, test, atau CI.
Isi repo hanya: `index.html`, `assets/js/app.js`, `assets/banner0*.jpeg`, `assets/rute/`, `README.md`, `firebase.json`, `.nojekyll`.

## Menjalankan

- Buka `index.html` langsung di browser; bisa lewat `file://` (tidak ada fetch/XHR, jadi tidak ada masalah CORS).
- Tidak ada dev server, build step, atau perintah install. **Jangan** menjalankan `npm install` — `package.json` tidak ada.
- Tanpa internet halaman tampil tanpa style sama sekali (Tailwind, Font Awesome, Google Fonts semuanya CDN).
- Verifikasi hanya manual lewat browser (lihat bagian Verifikasi).

## Deploy

- **GitHub Pages**: branch `master`, folder `/ (root)`; `.nojekyll` sudah ada agar Jekyll tidak memproses situs. Tanpa CSP di sini.
- **Firebase Hosting** (produksi): `firebase deploy`; `firebase.json` memakai `public: "."` (root, karena `index.html` di root), rewrite semua URL ke `/index.html`, plus security headers & CSP.

## Struktur

- `index.html` — semua markup, `tailwind.config` inline di `<head>`, keyframe marquee di `<style>`. `assets/js/app.js` dimuat sebagai `<script>` biasa di akhir `<body>`.
- `assets/js/app.js` — satu-satunya logika interaktif, seluruhnya dibungkus satu listener `DOMContentLoaded`: menu mobile, default tanggal, kalkulator tarif, render marquee & kartu rute.
- `assets/rute/` — 15 foto kota (satu per rute) untuk background kartu; 800×600 JPEG, ~1,6 MB total. `assets/rute/CREDITS.md` menyimpan atribusi wajib (penulis + lisensi + tautan sumber).
- Section yang di-anchor: `beranda`, `rute-marquee`, `layanan`, `daftar-tarif`, `keunggulan`, `tentang`, plus `kalkulator-tarif` (target scroll dari JS). ID dipakai bersama oleh nav, marquee, dan `scrollIntoView` di `app.js` — ubah ID harus ikut memperbarui semua referensinya. Smooth scroll bergantung pada `class="scroll-smooth"` di `<html>`.

## Gotcha yang mudah terlewat

- **Menambah rute = 3 perubahan**, bukan 1: (1) entri baru di `routeData` (`assets/js/app.js`) beserta field `image`, (2) file foto `assets/rute/<key>.jpg`, (3) baris atribusi baru di `assets/rute/CREDITS.md`. Field `image` WAJIB — template kartu merender `<img src="${item.image}">`; tanpa itu foto kosong dan kartu jadi polos. **Dropdown tidak perlu diedit**: `<select id="destinationSelect">` di HTML sengaja kosong dan diisi otomatis dari `routeData` lewat `populateDestinationSelect()`; marquee & kartu juga mengikuti urutan `routeData`. Aturan crop 800×600 (4:3) ada di `CREDITS.md`.
- **Atribusi foto wajib dijaga.** Semua foto di `assets/rute/` ber-lisensi CC BY / CC BY-SA dari Wikimedia Commons; lisensi ini mewajibkan penyebutan penulis + tautan lisensi. Jika mengganti foto, perbarui tabel di `CREDITS.md` — jangan hanya menimpa file JPEG. Credit on-page di `index.html` ("Foto kota dari Wikimedia Commons ... daftar lengkap di `assets/rute/CREDITS.md`") harus tetap ada.
- **Kartu rute memakai foto, bukan kartu putih.** Render di `app.js` (bagian "Render 15 Kartu"): `<img>` absolut + gradasi `bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/10` + teks putih/amber di atasnya. Kalau mengubah gradasi, pastikan teks tetap terbaca; tombol "Pilih Rute" sengaja dibuat amber (bukan navy) karena latar bawahnya sudah gelap. `onerror="this.remove()"` + `bg-navy-900` pada container membuat kartu tetap rapi saat foto gagal dimuat.
- **Teks jumlah rute hardcoded** di beberapa tempat: `index.html` ("Kota Tujuan (15 Rute)", "15 Rute Utama & Estimasi Tarif MPV"), `app.js` ("Data Master 15 Rute", "Render 15 Kartu"), dan `CREDITS.md`. Perbarui bila jumlah rute berubah.
- **Tiga mode layanan** di form: `Travel (Per Orang)` → `reguler`, `Carter (1 Mobil MPV)` → `carter`, dan `Door-to-Door` → `door` (variabel `bookingMode`). Mode `door` **tidak** memanggil `calculateQuote()`: `toggleFormForMode()` menyembunyikan `#originField`, `#destinationField`, `#tripTypeField` dan menampilkan `#doorToDoorFields` (kota asal, alamat jemput, kota tujuan, alamat antar — input bebas), lalu `submitDoorToDoor()` mengisi panel hasil dengan "Konfirmasi Admin" dan membangun pesan WA. Tanggal (`#dateInput`) & penumpang (`#paxSelect`) dipakai bersama ketiga mode. `refreshQuote()` adalah dispatcher untuk event `change`; `selectDestinationAndScroll()` otomatis kembali ke mode reguler bila sedang di mode door (agar klik kartu/marquee tetap bekerja). Validasi door memakai `alert` + `focus()`, bukan atribut `required`, karena field mode lain tersembunyi.
- **Dua skema tarif** di `calculateQuote()`:
  - Reguler: `regulerPrice` (per orang) × penumpang × multiplier (2 bila PP).
  - Carter: `carterPrice` (per unit MPV) × jumlah unit (1, atau 2 bila penumpang ≥ 7; `paxSelect` opsi `value="7"` berlabel "7+ Orang (2 MPV)") × multiplier.
  - Rute carter-saja (Surabaya, Bali): `regulerAvailable: false` + `regulerPrice: null` membuat kalkulator otomatis pindah ke carter. Kalau dibalik ke `true` tanpa mengisi `regulerPrice`, kalkulator menampilkan `Rp 0` dan kartu rute `Rp null/org`.
- **Nomor WhatsApp `6281389638499` hardcoded 6× di `index.html`** (promo bar, navbar CTA, kartu Custom Trip, footer, tombol mengambang, nav mobile bawah) + `adminPhone` di `app.js`; nomor tampilan `0813-8963-8499` juga ditulis manual di 2 tempat. Ganti semua bila berubah.
- **CSP di `firebase.json` hanya berlaku saat deploy Firebase.** `script-src` mengizinkan hanya `cdn.tailwindcss.com` + `cdnjs.cloudflare.com` + `'unsafe-eval'`; `img-src` hanya `'self' data:`. Menambah CDN script/style/font/gambar baru harus ikut edit CSP, kalau tidak diblokir. Tidak ada `frame-src`, sehingga iframe Google Maps di footer jatuh ke `default-src 'self'` dan diblokir di Firebase (di GitHub Pages tetap tampil karena tanpa CSP).
- **Tailwind dimuat lewat CDN Play** (`cdn.tailwindcss.com`): class yang di-inject JS lewat `innerHTML` (kartu rute, marquee) tetap ter-style. Token warna kustom hanya yang didefinisikan di `tailwind.config` inline: `navy.800/900/950`, `brand.blue/amber/gold` — `navy-950` = latar utama, `amber-400` = aksen. Class di luar itu harus ada di HTML/JS, bukan dianggap bawaan.
- **Font Awesome 6.5.1 via CDN** dengan prefix `fa-solid` / `fa-regular` / `fa-brands`.
- **Marquee butuh isi kembar**: `buildMarqueeSet() + buildMarqueeSet()` dengan `translateX(-50%)` supaya loop mulus.

## Verifikasi manual

Tidak ada test/lint/typecheck. Cek di browser:

1. Kalkulator: pilih tujuan, mode Travel/Carter, tipe perjalanan (termasuk PP), tanggal, jumlah penumpang → panel hasil muncul dan total terisi benar (bukan `Rp 0`).
2. Klik "Pilih Rute" di kartu rute dan kota di marquee → dropdown terisi dan halaman scroll ke kalkulator.
3. Klik "Konfirmasi via WhatsApp" → tautan `wa.me` terbuka dengan pesan otomatis terisi.
4. Pilih Surabaya/Bali di mode Travel → otomatis berubah jadi Carter.
5. Section "Daftar Rute": 15 kartu tampil dengan foto kota, teks putih/amber terbaca di atas gradasi navy, dan tombol "Pilih Rute" berwarna amber.
6. Mode **Door-to-Door**: tiga field standar hilang, muncul 4 input bebas (kota asal, alamat jemput, kota tujuan, alamat antar), tombol berubah jadi "Minta Penawaran"; submit dengan field kosong → alert + fokus ke field kosong; submit lengkap → panel hasil menampilkan "Konfirmasi Admin" dan pesan WA memuat semua detail + permintaan ketersediaan/estimasi/sharing trip.
7. Klik kartu rute / kota marquee saat mode Door-to-Door → otomatis kembali ke mode Travel dan tarif dihitung normal.
8. Tampilan mobile: tombol hamburger, nav bawah, dan loop marquee; toggle 3 mode tidak berdesakan (flex-wrap).
