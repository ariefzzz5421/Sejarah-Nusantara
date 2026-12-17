<<<<<<< HEAD
# Nusantara Chronicle

Atlas dan arsip interaktif berbahasa Indonesia. Next.js App Router membuat halaman utama dan semua halaman bab secara statis. Interaksi berjalan di browser tanpa akun atau layanan basis data.

## Menjalankan proyek

Gunakan Node.js 24 dan npm. Untuk pengembangan jalankan `npm ci` lalu `npm run dev`. Untuk menguji hasil produksi jalankan `npm run build` lalu `npm start -- -H 127.0.0.1 -p 3124`.

Di terminal kedua, jalankan `npx playwright install chromium --only-shell` sekali, lalu `npm run verify`. Pengujian memakai Chromium dengan pengurangan gerak aktif. Atur variabel lingkungan `MOTION` ke `no-preference` untuk menguji animasi normal. Variabel `URL` dapat mengganti alamat server uji. Tangkapan layar masuk ke `.cache`.

## Kurasi

- `src/data/nusantara.ts` menyimpan data, koordinat bujur dan lintang, rentang, rujukan serta lima langkah per bab. Setiap bab menunjuk sampul WebP di `public` lewat `cover`. Nomor bab mengikuti urutan kronologis, sedangkan tautan tetap memakai `slug`.
- Filter waktu memakai irisan rentang inklusif. Satu bab dapat muncul di beberapa era. Tahun negatif mewakili SM. Skala antartanda linimasa berbeda agar abad terakhir tetap bisa dipilih dengan jari.
- Konteks tujuh wilayah berisi topik pengantar per era. Delapan belas bab memiliki diagram masing-masing lima langkah. Angka awal prasejarah adalah perkiraan editorial. Baca catatan sumber di halaman bab untuk batas penafsiran.
- Halaman `/linimasa` membandingkan Sriwijaya, Kediri, dan Majapahit berdasarkan `src/data/kingdoms.ts`. Setiap peristiwa memuat ringkasan dan pranala bacaan.
- Tombol Adegan 3D memuat Three.js sesuai permintaan pada langkah pertempuran. WebGL 2 diperlukan untuk diorama. Gerak dan tokoh merupakan interpretasi artistik. Diagram tetap dapat digunakan tanpa WebGL.
- Source menyebut artefak, teks atau publikasi. Sebagian tautan mengarah ke kajian atau reproduksi dalam buku. Sampul merupakan ilustrasi AI. Garis niaga adalah skema, dan posisi pin merupakan perkiraan lokasi. Diagram mengurutkan peristiwa atau bukti.

## Aset peta

Relief lokal menggunakan [Natural Earth 1:10m](https://www.naturalearthdata.com/) dan [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) dengan [atribusi data elevasi](https://github.com/tilezen/joerd/blob/master/docs/attribution.md). Data dasar memakai garis pantai modern. Lapisan interaktif SVG diproyeksikan secara ekuirektangular.

Aset siap pakai sudah tersedia. Untuk menghasilkan ulang relief, siapkan Python dengan NumPy, SciPy, dan Pillow lalu jalankan `python scripts/get.py`, `python scripts/terrain.py`, dan `python scripts/terrain.py mobile` dari akar proyek. Proses ini memerlukan internet. Build Next.js tidak menjalankan skrip tersebut.

=======
# Sejarah-Nusantara
>>>>>>> 7ca9de9d8c1d50bf69f1f964d3702622bc952eb8
