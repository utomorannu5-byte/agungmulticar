# Kredit Foto Rute

Semua foto kota pada kartu di section "Daftar 15 Rute & Estimasi Tarif" (`index.html` →
`assets/js/app.js`, object `routeData`) diambil dari **Wikimedia Commons** dan disimpan lokal
di `assets/rute/`. Semua gambar sudah diolah ulang: EXIF transpose, crop rasio 4:3, resize
800×600 piksel, JPEG progresif kualitas 82.

Atribusi WAJIB disertakan di halaman web; lisensi CC BY / CC BY-SA mensyaratkan
penyebutan penulis dan tautan ke lisensi. Jangan menghapus berkas ini tanpa menyalin
atribusi ke halaman web.

## Daftar Foto

| File lokal | Kota | Penulis | Lisensi | Sumber |
|---|---|---|---|---|
| `jabodetabek.jpg` | Jabodetabek (Jakarta) | Gunawan Kartapranata | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Jakarta Panorama.jpg](https://commons.wikimedia.org/wiki/File:Jakarta_Panorama.jpg) |
| `subang.jpg` | Subang | stanley patty | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) | [Waterfall at Ciater, Subang - panoramio.jpg](https://commons.wikimedia.org/wiki/File:Waterfall_at_Ciater,_Subang_-_panoramio.jpg) |
| `garut.jpg` | Garut | Apri DAV | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Mount Papandayan view from Rancabango.jpg](https://commons.wikimedia.org/wiki/File:Mount_Papandayan_view_from_Rancabango.jpg) |
| `tasik.jpg` | Tasikmalaya | Crisco 1492 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Boats on Situ Lengkong, Ciamis 2017-03-11 02.jpg](https://commons.wikimedia.org/wiki/File:Boats_on_Situ_Lengkong,_Ciamis_2017-03-11_02.jpg) |
| `indramayu.jpg` | Indramayu | FarisJamal | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Karangsong beach in Indramayu, West Java.jpg](https://commons.wikimedia.org/wiki/File:Karangsong_beach_in_Indramayu,_West_Java.jpg) |
| `banjar.jpg` | Banjar | michiel1972 | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Banjar - panoramio.jpg](https://commons.wikimedia.org/wiki/File:Banjar_-_panoramio.jpg) |
| `cirebon.jpg` | Cirebon | Lany pirna | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Masjid Agung Sang Cipta Rasa 01.jpg](https://commons.wikimedia.org/wiki/File:Masjid_Agung_Sang_Cipta_Rasa_01.jpg) |
| `pangandaran.jpg` | Pangandaran | Dadi Hernada12 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Panorama Pantai Pasir Putih Pangandaran.jpg](https://commons.wikimedia.org/wiki/File:Panorama_Pantai_Pasir_Putih_Pangandaran.jpg) |
| `tegal.jpg` | Tegal | wowo_s | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) | [Masjid Agung Kab Tegal di Slawi - panoramio.jpg](https://commons.wikimedia.org/wiki/File:Masjid_Agung_Kab_Tegal_di_Slawi_-_panoramio.jpg) |
| `cilacap.jpg` | Cilacap | Crisco 1492 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Karang Bolong Beach, Cilacap, 2015-03-21.jpg](https://commons.wikimedia.org/wiki/File:Karang_Bolong_Beach,_Cilacap,_2015-03-21.jpg) |
| `banjarnegara.jpg` | Banjarnegara | Crisco 1492 | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Gebang Temple, 29 December 2013 02.jpg](https://commons.wikimedia.org/wiki/File:Gebang_Temple,_29_December_2013_02.jpg) |
| `semarang.jpg` | Semarang | Philip Nalangan | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) | [Lawang Sewu Semarang Indonesia 1.jpg](https://commons.wikimedia.org/wiki/File:Lawang_Sewu_Semarang_Indonesia_1.jpg) |
| `jogja.jpg` | Yogyakarta | CEphoto, Uwe Aranas | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) | [Yogyakarta Indonesia Prambanan-temple-complex-02.jpg](https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Prambanan-temple-complex-02.jpg) |
| `surabaya.jpg` | Surabaya | Ya, saya inBaliTimur | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) | [Surabaya Pusat.jpg](https://commons.wikimedia.org/wiki/File:Surabaya_Pusat.jpg) |
| `bali.jpg` | Bali | Alharomain354 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) | [Ulun Danu Beratan, Bali (1).jpg](https://commons.wikimedia.org/wiki/File:Ulun_Danu_Beratan,_Bali_(1).jpg) |

## Cara Mengganti Foto

1. Ambil foto dari Wikimedia Commons dengan lisensi bebas (CC0 / Public Domain / CC BY / CC BY-SA).
2. Simpan sebagai `assets/rute/<key>.jpg` — **nama file harus sama dengan key rute** di
   `routeData` (`assets/js/app.js`), karena path gambar diambil dari nilai `image` pada objek itu.
3. Proses ulang agar seragam (konsisten dengan 800×600, rasio 4:3, JPEG progresif):

   ```bash
   python3 -c "
   from PIL import Image, ImageOps
   im = ImageOps.exif_transpose(Image.open('unduhan.jpg')).convert('RGB')
   w, h = im.size; tr = 800/600
   if w/h > tr:
       nw = int(h*tr); im = im.crop(((w-nw)//2, 0, (w-nw)//2+nw, h))
   else:
       nh = int(w/tr); im = im.crop((0, (h-nh)//2, w, (h-nh)//2+nh))
   im.resize((800, 600), Image.LANCZOS).save('assets/rute/<key>.jpg', 'JPEG', quality=82, optimize=True, progressive=True)"
   ```

4. Tambahkan/ubah baris tabel di atas dengan penulis, lisensi, dan tautan sumber.
