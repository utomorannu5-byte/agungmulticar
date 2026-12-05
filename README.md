# Agung Multicar — Situs Statis Tour & Travel (Cianjur)

Situs satu halaman berbahasa Indonesia untuk promo jasa **Tour & Travel** dan **Carter MPV** berbasis di Cianjur, Jawa Barat. Sedia layanan perjalanan antar kota dari Cianjur ke Jabodetabek, Jawa Barat, Jawa Tengah, Jawa Timur, hingga Bali.

Demo: https://utomorannu5-byte.github.io/agungmulticar/

---

## 📋 Fitur

- **Halaman utama (Beranda)** dengan banner armada dan kalkulator estimasi tarif
- **Kalkulator tarif instan** — pilih tujuan, mode Travel/Carter, jenis perjalanan (sekalajalan/PP), tanggal, dan jumlah penumpang; total estimasi muncul otomatis
- **Layanan Door-to-Door** — mode ketiga dengan rute bebas: kota asal, alamat penjemputan, kota tujuan, dan alamat pengantaran; tidak menghitung tarif otomatis, harga/ketersediaan/sharing trip dikonfirmasi admin via WhatsApp
- **Konfirmasi via WhatsApp** — tombol mengirim pesan otomatis ke admin dengan detail booking yang sudah terisi
- **Running text (marquee)** 15 kota tujuan dari Cianjur, klik kota untuk langsung isi dropdown tujuan dan scroll ke kalkulator
- **Daftar 15 rute & estimasi tarif** — kartu rute dengan foto kota, durasi, dan tarif estimasi
- **Section layanan** — Tour & Travel, Carter Wisata/Religi, Pickup & Drop, Carter Pernikahan, Perjalanan Dinas, Custom Trip
- **Keunggulan & Tentang Kami** — informasi armada, driver, dan kontak operasional
- **Navigasi mobile** — hamburger menu + navigasi bawah (sticky bottom nav)
- **Responsif** — tampilan beradaptasi di desktop dan mobile

---

## 🛠️ Teknologi

- HTML5 (satu halaman, tanpa backend)
- Tailwind CSS (via CDN)
- Font Awesome 6.5.1 (via CDN)
- Google Fonts: Inter (via CDN)
- Vanilla JavaScript (semua logika di `assets/js/app.js`, tanpa framework)
- Gambar rute disimpan lokal di `assets/rute/`

---

## 📂 Struktur File

```
agungmulticar/
├── index.html              # Halaman utama (semua markup + konfigurasi Tailwind inline)
├── firebase.json           # Konfigurasi Firebase Hosting + security headers
├── .nojekyll               # Untuk GitHub Pages (nonaktifkan pemrosesan Jekyll)
├── README.md               # Dokumentasi ini
├── AGENTS.md               # Catatan teknis untuk developer/AI agent
├── assets/
│   ├── js/
│   │   └── app.js          # Logika interaktif (kalkulator, menu mobile, marquee, kartu rute)
│   ├── banner01.jpeg       # Banner hero
│   ├── banner02.jpeg       # Cadangan banner
│   ├── banner03.jpeg       # Banner section keunggulan
│   └── rute/
│       ├── CREDITS.md      # Atribusi foto (penulis, lisensi, sumber Wikimedia Commons)
│       ├── jabodetabek.jpg
│       ├── subang.jpg
│       ├── garut.jpg
│       ├── tasik.jpg
│       ├── indramayu.jpg
│       ├── banjar.jpg
│       ├── cirebon.jpg
│       ├── pangandaran.jpg
│       ├── tegal.jpg
│       ├── cilacap.jpg
│       ├── banjarnegara.jpg
│       ├── semarang.jpg
│       ├── jogja.jpg
│       ├── surabaya.jpg
│       └── bali.jpg
```

---

## 🚀 Cara Menjalankan Secara Lokal

Tidak perlu install Node.js, npm, atau build tool. Cukup buka file `index.html` langsung di browser:

1. Clone repositori ini atau download ZIP
2. Buka folder `agungmulticar/`
3. Klik dua kali `index.html`, atau buka lewat VS Code dengan ekstensi "Live Server"
4. Selesai — kalkulator, marquee, dan kartu rute akan berfungsi secara offline (kecuali gambar ikon/font yang perlu internet karena dimuat dari CDN)

> ⚠️ Catatan: Tanpa koneksi internet, Tailwind CSS dan Font Awesome tidak akan dimuat, sehingga tampilan akan berantakan tanpa style. Pastikan terhubung internet saat membuka untuk penampilan yang sempurna.

---
## 🌐 Deploy ke GitHub Pages (untuk Review Klien)

1. Buka repositori di GitHub: https://github.com/utomorannu5-byte/agungmulticar
2. Klik **Settings** → **Pages** (sidebar kiri)
3. Di **Build and deployment** > **Source**:
   - Branch: `master`
   - Folder: `/ (root)`
4. Klik **Save**
5. Tunggu 1–2 menit. GitHub akan memberikan URL, biasanya:
   ```
   https://utomorannu5-byte.github.io/agungmulticar/
   ```
6. Bagikan URL tersebut ke klien untuk review.

File `.nojekyll` sudah disertakan agar GitHub tidak memproses situs dengan Jekyll.

---
## ☁️ Deploy ke Firebase Hosting (Produksi)

Firebase Hosting disarankan untuk produksi karena mendukung **security headers lengkap** (X-Frame-Options, CSP, dll.) dan custom domain.

### Persyaratan
- Node.js dan npm terinstall di komputer
- Akun Firebase (https://console.firebase.google.com)

### Langkah Deploy

```bash
# 1. Install Firebase CLI (sekali saja di komputer)
npm install -g firebase-tools

# 2. Login ke Firebase
firebase login

# 3. Inisialisasi di folder proyek
firebase init hosting
```

Saat inisialisasi, pilih:
- **Project:** Pilih project Firebase kamu atau buat baru
- **Public directory:** `.` (titik, karena `index.html` ada di root)
- **Configure as a single-page app:** `No`
- **Set up automatic builds and deploys with GitHub:** `No` (opsional)

```bash
# 4. Deploy
firebase deploy
```

Setelah selesai, Firebase akan memberikan URL seperti:

```
https://namaproject.web.app
```

File `firebase.json` sudah disertakan di repositori dengan konfigurasi:
- Cache kontrol untuk gambar dan file statis
- Security headers: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`
- Rewrite semua URL ke `/index.html`

## 🔧 Panduan Pemeliharaan

### Menambah Rute Baru

Menambah rute membutuhkan **3 perubahan** (tidak hanya 1):

1. **Tambah entri di `routeData`** dalam `assets/js/app.js` — sertakan field `image` yang menunjuk ke `assets/rute/<key>.jpg`
2. **Tambah file foto** di `assets/rute/<key>.jpg` (ukuran 800×600, rasio 4:3, JPEG progresif)
3. **Atribusi foto** — perbarui tabel di `assets/rute/CREDITS.md` dengan penulis, lisensi, dan tautan sumber (wajib untuk lisensi CC BY / CC BY-SA)

Dropdown tujuan di kalkulator akan terupdate otomatis karena diisi dari `routeData` via JavaScript (tidak perlu edit HTML manual).

### Mode Layanan (Travel / Carter / Door-to-Door)

- Toggle mode ada di `#modeRegulerBtn`, `#modeCarterBtn`, `#modeDoorBtn`; state disimpan di variabel `bookingMode` (`'reguler' | 'carter' | 'door'`) pada `assets/js/app.js`.
- **Door-to-Door** menyembunyikan `#originField`, `#destinationField`, `#tripTypeField` dan menampilkan `#doorToDoorFields` (`#doorOriginCity`, `#doorPickupAddress`, `#doorDestinationCity`, `#doorDropAddress`).
- Mode Door-to-Door **tidak** memanggil `calculateQuote()`. `submitDoorToDoor()` hanya memvalidasi field (alert + fokus), mengisi panel hasil dengan "Konfirmasi Admin", dan menyusun pesan WhatsApp berisi seluruh detail booking + permintaan ketersediaan, estimasi tarif, dan opsi sharing trip.
- Tanggal (`#dateInput`) dan penumpang (`#paxSelect`) dipakai bersama ketiga mode.
- Klik kartu rute atau kota di marquee saat mode Door-to-Door akan otomatis kembali ke mode Travel.

### Ganti Nomor WhatsApp

Nomor `6281389638499` terdapat di:
- `index.html` — 6 tempat (promo bar, navbar CTA, kartu Custom Trip, footer, floating button, nav mobile bawah)
- `assets/js/app.js` — konstanta `adminPhone`

Ganti semua konsisten agar booking via WhatsApp tidak terputus.

### Ganti Branding / Title

- Edit `<title>` di `index.html` (baris awal `<head>`)
- Edit teks "AGUNG MULTICAR" di logo, footer, dan promo bar jika diperlukan
- Perbarui meta `og:title`, `og:description`, dan `og:image` untuk preview sharing media sosial

---

## 🔒 Catatan Keamanan

Situs ini adalah **situs statis tanpa backend**, sehingga risiko serangan sisi server (SQL injection, RCE, command injection) sangat kecil. Berikut langkah keamanan yang sudah diterapkan:

| Keamanan | Implementasi |
|----------|--------------|
| HTTPS | Otomatis via GitHub Pages atau Firebase Hosting |
| Clickjacking | `X-Frame-Options: DENY` (via `firebase.json`) |
| MIME sniffing | `X-Content-Type-Options: nosniff` (via `firebase.json`) |
| Tabnabbing | Semua link `target="_blank"` menggunakan `rel="noopener noreferrer"` |
| CSP | Content Security Policy membatasi sumber script, style, font, dan gambar (via `firebase.json`) |
| Browser features | Kamera, mikrofon, dan lokasi dinonaktifkan via `Permissions-Policy` |
| Tidak ada data sensitif | Tidak ada API key, password, atau secret yang ditulis hardcode di kode |

### Peringatan
- Jika menambahkan fitur **upload file** dari pengguna di masa depan, pastikan file divisualisasikan sebagai gambar saja dan tidak dieksekusi sebagai script.
- Jika menambahkan **form kontak yang mengirim data ke server**, pastikan validasi input dan escape output untuk mencegah XSS.
- Jangan menambahkan password, API key rahasia, atau token ke dalam `index.html` atau `app.js`.

---

## 🖼️ Atribusi Foto

Semua foto kota di `assets/rute/` berasal dari **Wikimedia Commons** dengan lisensi **CC BY** atau **CC BY-SA**. Daftar lengkap penulis, lisensi, dan tautan sumber tersedia di:

📄 `assets/rute/CREDITS.md`

Jika mengganti foto, pastikan:
1. Foto baru berlisensi bebas (CC0 / Public Domain / CC BY / CC BY-SA)
2. Nama file sama dengan key rute di `routeData`
3. Perbarui tabel di `CREDITS.md` dengan atribusi yang benar

---

## 📞 Kontak

- **WhatsApp:** 0813-8963-8499
- **Basis operasional:** Cianjur, Jawa Barat
- **Layanan:** 24 Jam (reservasi)

---

## Lisensi

Kode sumber situs ini milik **Agung Multicar Cianjur**. Foto kota di `assets/rute/` mengikuti lisensi masing-masing penulis (lihat `assets/rute/CREDITS.md`).

---