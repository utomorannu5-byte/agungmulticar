# Agung Multicar — situs statis Tour & Travel (Cianjur)

Situs satu halaman berbahasa Indonesia (`lang="id"`) untuk promo Tour & Travel / Carter MPV.
Tanpa tooling sama sekali: tidak ada `package.json`, Node/npm, lint, typecheck, test, atau CI.
Isi repo hanya: `index.html`, `assets/js/app.js`, `assets/banner0*.jpeg`, `assets/rute/`, `AGENTS.md`.

## Menjalankan

- Buka `index.html` langsung di browser; bisa lewat `file://` (tidak ada `fetch`/XHR, jadi tidak ada masalah CORS).
- Tidak ada dev server, build step, atau perintah install. **Jangan** menjalankan `npm install` — `package.json` tidak ada.
- Verifikasi hanya manual lewat browser (lihat bagian Verifikasi).

## Struktur

- `index.html` — semua markup, konfigurasi Tailwind inline (`tailwind.config` di `<head>`), dan keyframe marquee di `<style>`. `assets/js/app.js` dimuat sebagai `<script>` biasa di akhir `<body>`.
- `assets/js/app.js` — satu-satunya logika interaktif, seluruhnya dibungkus satu listener `DOMContentLoaded`: menu mobile, default tanggal, kalkulator tarif, marquee, kartu rute.
- `assets/rute/` — 15 foto kota (satu per rute) untuk background kartu rute; semua 800×600 JPEG rasio 4:3, ~1,5 MB total. `assets/rute/CREDITS.md` menyimpan atribusi wajib (penulis + lisensi + tautan sumber).
- Section yang di-anchor: `beranda`, `rute-marquee`, `layanan`, `daftar-tarif`, `keunggulan`, `tentang`, plus `kalkulator-tarif` (target scroll dari JS). ID dipakai bersama oleh nav, marquee, dan `scrollIntoView` di `app.js` — ubah ID harus ikut memperbarui semua referensinya. Smooth scroll bergantung pada `class="scroll-smooth"` di `<html>`.

## Gotcha yang mudah terlewat

- **Rute harus terdaftar di dua tempat.** Master data ada di object `routeData` (`assets/js/app.js`), tetapi opsi dropdown ditulis manual di `<select id="destinationSelect">` (`index.html`). `value` option harus identik dengan key `routeData`. Kalau hanya menambah di `routeData`, klik "Pilih Rute"/kota di marquee mengisi nilai tak dikenal → `routeData[destKey]` undefined → `TypeError` saat menghitung tarif.
- **Menambah rute = 3 perubahan**, bukan 1: (1) entri baru di `routeData` beserta field `image`, (2) `<option value="<key>">` di `destinationSelect`, (3) file foto `assets/rute/<key>.jpg`. Field `image` WAJIB ada — template kartu merender `<img src="${item.image}">`; tanpa itu foto kosong dan kartu jadi polos. Aturan crop 800×600 (4:3) ada di `assets/rute/CREDITS.md`.
- **Atribusi foto wajib dijaga.** Semua foto di `assets/rute/` ber-lisensi CC BY / CC BY-SA dari Wikimedia Commons; lisensi ini mewajibkan penyebutan penulis + tautan lisensi. Jika mengganti foto, perbarui tabel di `assets/rute/CREDITS.md` — jangan hanya menimpa file JPEG.
- **Kartu rute memakai foto, bukan kartu putih.** Render di `app.js` (bagian "Render 15 Kartu"): `<img>` absolut + gradasi `bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/10` + teks putih/amber di atasnya. Kalau mengubah gradasi, pastikan teks tetap terbaca; tombol "Pilih Rute" sengaja dibuat amber (bukan navy) karena latar bawahnya sudah gelap. `onerror="this.remove()"` + `bg-navy-900` pada container membuat kartu tetap rapi saat foto gagal dimuat.
- **Teks jumlah rute hardcoded**: di `index.html` ("Kota Tujuan (15 Rute)", "15 Rute Utama & Estimasi Tarif", "Daftar 15 Rute") dan di `app.js` ("Data Master 15 Rute"). Perbarui bila jumlah rute berubah. Urutan dropdown berbeda dari urutan `routeData`; marquee & kartu mengikuti urutan `routeData`.
- **Dua skema tarif** di `calculateQuote()`:
  - Reguler: `regulerPrice` (per orang) × penumpang × multiplier (2 bila PP).
  - Carter: `carterPrice` (per unit MPV) × jumlah unit (1, atau 2 bila penumpang ≥ 7; `paxSelect` berlabel "7+ Orang") × multiplier.
  - Rute carter-saja (Surabaya, Bali): `regulerAvailable: false` membuat kalkulator otomatis pindah ke carter, dengan `regulerPrice: null`. Kalau dibalik ke `true` tanpa mengisi `regulerPrice`, kalkulator menampilkan `Rp 0` dan kartu rute `Rp null/org`.
- **Nomor WhatsApp `6281389638499` hardcoded 7× di `index.html`** (promo bar, navbar, kartu Custom Trip, footer, tombol mengambang, nav mobile bawah) + `adminPhone` di `app.js`; nomor tampilan `0813-8963-8499` juga ditulis manual di 2 tempat. Ganti semua bila berubah.
- **Tailwind dimuat lewat CDN Play** (`cdn.tailwindcss.com`): class yang di-inject JS lewat `innerHTML` (kartu rute, marquee) tetap ter-style, tetapi **tanpa internet halaman tampil tanpa style sama sekali**. Token warna kustom hanya yang didefinisikan di `tailwind.config`: `navy.800/900/950`, `brand.blue/amber/gold` — `navy-950` = latar utama, `amber-400` = aksen.
- **Font Awesome 6.5.1 via CDN** dengan prefix `fa-solid` / `fa-regular` / `fa-brands`.
- **Marquee butuh isi kembar**: `buildMarqueeSet() + buildMarqueeSet()` dengan `translateX(-50%)` supaya loop mulus. Kalau menambah item manual di `index.html`, duplikasi juga.
- `<title>` masih "Fulan Travel — ..." (sisa penamaan lama); brand yang dipakai di seluruh halaman adalah "Agung Multicar Cianjur".

## Verifikasi manual

Tidak ada test/lint/typecheck. Cek di browser:

1. Kalkulator: pilih tujuan, mode Travel/Carter, tipe perjalanan (termasuk PP), tanggal, jumlah penumpang → panel hasil muncul dan total terisi benar (bukan `Rp 0`).
2. Klik "Pilih Rute" di kartu rute dan kota di marquee → dropdown terisi dan halaman scroll ke kalkulator.
3. Klik "Konfirmasi via WhatsApp" → tautan `wa.me` terbuka dengan pesan otomatis terisi.
4. Pilih Surabaya/Bali di mode Travel → otomatis berubah jadi Carter.
5. Section "Daftar Rute": 15 kartu tampil dengan foto kota, teks putih/amber terbaca di atas gradasi navy, dan tombol "Pilih Rute" berwarna amber.
6. Tampilan mobile: tombol hamburger, nav bawah, dan loop marquee.
