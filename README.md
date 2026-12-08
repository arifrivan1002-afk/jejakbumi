# JEJAKBUMI — Explore Sukabumi

Website statis multi halaman untuk direktori dan rekomendasi destinasi wisata **Kabupaten Sukabumi**. Prototipe ini dibuat sesuai rancangan skripsi dengan metode *Weighted Content-Based Filtering*.

## Halaman

- `index.html` — beranda dan pintasan fitur.
- `wisata.html` — pencarian, filter, dan direktori destinasi.
- `detail.html?id=curug-sawer` — detail destinasi berdasarkan parameter URL.
- `rekomendasi.html` — rekomendasi berdasarkan minat dan batas perjalanan.
- `rute.html?dest=curug-sawer` — peta, perbandingan rute, dan tautan navigasi Google Maps.
- `tentang.html` — informasi website dan nama pembuat.

Header dan footer dipasang bersama pada semua halaman lewat `app.js`. Tautan eksternal Visit Sukabumi hanya tersedia di footer.

## Publikasi ke GitHub Pages

1. Buat repositori GitHub, lalu unggah **isi folder proyek ini** ke root repositori. Pastikan `index.html`, `app.js`, `styles.css`, file `.nojekyll`, dan folder `assets` berada langsung di root.
2. Di GitHub, buka **Settings → Pages**.
3. Di **Build and deployment**, pilih **Deploy from a branch**, branch `main`, folder `/(root)`, lalu simpan.
4. Buka tautan Pages yang muncul. GitHub Pages menggunakan HTTPS, yang diperlukan untuk izin lokasi browser.

Jangan mengunggah folder proyek sebagai satu subfolder di dalam repositori, karena halaman awal harus ditemukan di lokasi publikasi. Jika memilih folder `/docs`, pindahkan isi proyek ke folder tersebut dan atur sumber Pages ke `/docs`.

## Menjalankan secara lokal

Jalankan server statis dari folder proyek:

```powershell
python -m http.server 8000
```

Buka <http://localhost:8000>.

## Fitur

- Logo monogram JB digunakan di header, footer, dan favicon (`assets/jejakbumi-icon.svg`).
- Katalog berisi tujuh contoh destinasi di Kabupaten Sukabumi; wisata di Kota Sukabumi tidak dimasukkan.
- Detail wisata menampilkan gambar, alamat, keterangan, rating, jumlah ulasan, ringkasan ulasan, jam kunjungan, dan informasi tiket jika tersedia.
- Rekomendasi memakai bobot prototipe: kategori 0,35; aktivitas 0,30; pengalaman 0,20; fasilitas 0,15.
- Browser meminta izin lokasi ketika halaman dibuka. Jika izin ditolak, pengguna dapat mencari titik awal secara manual.
- Rute tercepat dan terdekat dihitung dari alternatif jaringan jalan yang diberikan layanan OpenStreetMap. Rute aman dan indah belum dihitung karena membutuhkan data risiko dan titik panorama terverifikasi.

## Sumber data dan batasan

Data dan foto destinasi dipilih dari [Visit Sukabumi](https://www.visitsukabumi.com/public/place); tautan ke situs tersebut hanya ditampilkan di footer website. Ringkasan ulasan ditulis ulang secara singkat. Rating, jumlah ulasan, informasi tempat, dan alamat dapat berubah. Titik Pantai Ujung Genteng mengacu pada [Perda Provinsi Jawa Barat No. 5 Tahun 2019](https://jdihdprd.jabarprov.go.id/data/jdih/pdf/2019/Perda-No-5-Tahun-2019.pdf#page=143); titik destinasi lainnya mengacu pada tautan peta dalam halaman destinasi sumber.

Lokasi perangkat hanya berada di memori sesi. Saat menghitung batas perjalanan atau rute, koordinat asal dan tujuan dikirim ke layanan routing publik. Pencarian titik awal manual mengirim teks pencarian ke Nominatim. Google Maps dibuka hanya setelah tombol navigasi dipilih.

Peta menggunakan Leaflet dan tile OpenStreetMap; estimasi rute menggunakan endpoint publik OSRM/OpenStreetMap. Layanan tersebut bersifat best-effort dan dapat berubah atau memiliki batas penggunaan. Lihat [kebijakan tile OpenStreetMap](https://operations.osmfoundation.org/policies/tiles/) dan [kebijakan Nominatim](https://operations.osmfoundation.org/policies/nominatim/).
