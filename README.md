# JEJAKBUMI — Explore Sukabumi

Website statis untuk direktori dan rekomendasi destinasi wisata **Kabupaten Sukabumi**. Prototipe ini dibuat sesuai rancangan skripsi dengan metode *Weighted Content-Based Filtering*.

## Publikasi ke GitHub Pages

1. Buat repositori GitHub baru.
2. Unggah **seluruh isi folder `website`** ke root repositori (termasuk folder `assets` dan file `.nojekyll`).
3. Buka **Settings → Pages**. Pada **Build and deployment**, pilih **Deploy from a branch**, branch `main`, folder `/(root)`, lalu simpan.
4. Buka tautan GitHub Pages yang diberikan. Lokasi browser memerlukan HTTPS; GitHub Pages menyediakannya.

GitHub Pages untuk publikasi dari branch mendukung folder root atau `/docs`. Jika ingin mempertahankan file di subfolder, pindahkan isi folder `website` ke folder bernama `docs`, lalu pilih `/docs` pada pengaturan Pages. Cara paling sederhana adalah menaruh isi `website` langsung di root.

## Menjalankan secara lokal

Jalankan server statis dari folder proyek:

```powershell
python -m http.server 8000
```

Buka <http://localhost:8000>.

## Isi website

- Logo JEJAKBUMI digunakan pada header, footer, dan favicon (`assets/jejakbumi-icon.svg`).
- Katalog memuat tujuh contoh destinasi yang beralamat di Kabupaten Sukabumi; data destinasi di Kota Sukabumi tidak dimasukkan.
- Detail wisata menampilkan gambar, alamat, ringkasan keterangan, rating, jumlah ulasan, jam kunjungan dan informasi tiket jika tersedia pada sumber.
- Formulir rekomendasi menggunakan bobot penelitian: kategori 0,35; aktivitas 0,30; pengalaman 0,20; fasilitas 0,15.
- Titik lokasi diminta oleh browser saat halaman dibuka. Pengunjung tidak perlu login. Jika izin ditolak atau browser tidak mendukung lokasi, tersedia pencarian asal manual serta pemilihan titik dari peta.
- Pilihan rute tercepat dan rute terdekat (jarak jalan paling pendek dari alternatif yang diberikan layanan) dihitung dengan layanan routing berbasis OpenStreetMap. Tombol Google Maps membuka navigasi eksternal.
- Rute berprioritas risiko rendah dan rute terindah belum dihitung. Keduanya memerlukan data risiko jalan dan titik panorama yang terverifikasi; website tidak membuat klaim keselamatan atau pemandangan tanpa data itu.

## Sumber data dan batasan

Data katalog dipilih dari [Visit Sukabumi](https://www.visitsukabumi.com/public/place). Gambar tetap dimuat dari halaman Visit Sukabumi; ringkasan ulasan ditulis ulang secara singkat dan rating/jumlah ulasan mengikuti data yang terlihat saat katalog disusun. Titik Pantai Ujung Genteng mengacu pada koordinat zonasi pesisir Jawa Barat ([Perda Provinsi Jawa Barat No. 5 Tahun 2019](https://jdihdprd.jabarprov.go.id/data/jdih/pdf/2019/Perda-No-5-Tahun-2019.pdf#page=143)); titik lain diambil dari tautan peta pada halaman destinasi. Data dan foto dapat berubah atau tidak tersedia, jadi periksa tautan sumber sebelum berangkat.

Lokasi perangkat berada di memori sesi halaman dan tidak disimpan oleh JEJAKBUMI. Saat pengguna meminta rekomendasi berbatas jarak/waktu atau menghitung rute, koordinat titik awal dan tujuan dikirim ke layanan routing publik. Pencarian lokasi manual mengirim teks pencarian ke Nominatim. Google Maps hanya dibuka setelah tombolnya dipilih. Jangan mengaktifkan lokasi ketika menggunakan situs yang tidak dipercaya.

Peta memakai Leaflet dan tile OpenStreetMap; rute memakai endpoint publik OSRM dan layanan routing OpenStreetMap. Layanan publik ini bersifat best-effort untuk prototipe, memiliki kebijakan penggunaan dan batas beban. Untuk penggunaan produksi, gunakan penyedia peta/geocoding/rute yang sesuai kebutuhan. Lihat [kebijakan tile OpenStreetMap](https://operations.osmfoundation.org/policies/tiles/) dan [kebijakan Nominatim](https://operations.osmfoundation.org/policies/nominatim/).
