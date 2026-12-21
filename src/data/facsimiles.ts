export type ArchivePage = {
  label: string;
  src: `/faksimile/${string}`;
  source: `https://${string}`;
  alt: string;
  reading: string;
  lang: string;
  target?: "en";
  credit?: string;
  excerpt: string;
  translation: string;
};
export type ArchiveEntry = {
  name: string;
  period: string;
  kind: string;
  credit: string;
  license?: `https://${string}`;
  note: string;
  more: string;
  reference: `https://${string}`;
  pages: [ArchivePage, ...ArchivePage[]];
};
export const facsimiles: Record<string, ArchiveEntry> = {
  "lukisan-gua": {
    name: "Cap tangan Liang Metanduno",
    period: "Muna · Plestosen",
    kind: "Foto lapangan",
    credit: "Oktaviana dkk. · Nature (2026), Gbr. 2 · CC BY-NC-ND 4.0",
    note: "Tidak ada tulisan yang dapat diterjemahkan pada dinding ini. Panel kanan adalah jiplakan peneliti. Batas usia minimum 67.800 tahun berlaku untuk cap di bawah LMET2.",
    more: "Artikel penelitian",
    reference: "https://www.nature.com/articles/s41586-025-09968-y",
    pages: [
      {
        label: "Panel gua",
        src: "/faksimile/lukisan-gua.png",
        source: "https://www.nature.com/articles/s41586-025-09968-y/figures/2",
        alt: "Panel gua dan jiplakan digital yang menunjukkan dua tempat pengambilan sampel.",
        reading: "Keterangan gambar · Inggris",
        lang: "en",
        excerpt:
          "Samples LMET1 and LMET2 collected from over distinct hand stencils",
        translation:
          "Sampel LMET1 dan LMET2 diambil dari lapisan di atas dua cap tangan yang berbeda.",
      },
    ],
    license: "https://creativecommons.org/licenses/by-nc-nd/4.0/",
  },
  "yupa-kutai": {
    name: "Yupa Muara Kaman",
    period: "Kutai · sekitar abad IV",
    kind: "Foto prasasti",
    credit: "Museum Nasional (2019) · Pendidikan Agama Hindu VII, Gbr. 5.3",
    note: "Buku ajar memberi label Muara Kaman V pada foto. Lembar kedua memuat alih aksara dari Yupa I tentang silsilah raja. Nomor yang berbeda dipertahankan agar pembaca tidak menyamakan kedua rujukan.",
    more: "Bacaan dan arti Yupa I",
    reference:
      "https://kesimankertalangu.desa.id/files/perpustakaan/seri-sejarah-peninggalan-peninggalan-kerajaan-kutai_65d81a7c61816.pdf#page=17",
    pages: [
      {
        label: "Batu",
        src: "/faksimile/yupa-kutai.webp",
        source:
          "https://repositori.kemendikdasmen.go.id/36018/1/Hindu-BS-KLS-VII.pdf#page=128",
        alt: "Foto tiang batu bertulis dengan salinan bentuk aksara di sisinya.",
        reading: "Keterangan gambar · Indonesia",
        lang: "id",
        excerpt: "Prasasti Muarakaman V",
        translation: "Muara Kaman V inscription",
        target: "en",
      },
      {
        label: "Yupa I",
        src: "/faksimile/yupa-bacaan.webp",
        source:
          "https://kesimankertalangu.desa.id/files/perpustakaan/seri-sejarah-peninggalan-peninggalan-kerajaan-kutai_65d81a7c61816.pdf#page=16",
        alt: "Enam baris awal alih aksara Yupa I dalam edisi cetak.",
        reading: "Alih aksara · Sanskerta",
        lang: "sa-Latn",
        excerpt:
          "Srimatah srinarendrasya, Kundunggasya mahatmanah, Putro svavarmmo vikhyatah",
        translation:
          "Kudungga, penguasa yang mulia, mempunyai seorang putra ternama, Aswawarman.",
        credit:
          "Peninggalan-Peninggalan Kerajaan Kutai · hlm. 15, enam baris pertama",
      },
    ],
  },
  sriwijaya: {
    name: "Kedukan Bukit dan Talang Tuo",
    period: "Palembang · abad VII",
    kind: "Foto prasasti",
    credit: "Puslit Arkenas dan Nurman Sahid · Sriwijaya, hlm. 13",
    note: "Petikan dari Kedukan Bukit mengikuti bacaan Sangkhakala dengan tanda diakritik diseragamkan. Batu rendah di kanan bawah adalah Kedukan Bukit. Latar sungai merupakan ilustrasi penerbit. Talang Tuo membahas pendirian taman.",
    more: "Bacaan Kedukan Bukit",
    reference:
      "https://repositori.kemendikdasmen.go.id/7134/1/Sangkhakala%20Vol.%20XIII%20No.%2025-2010.pdf#page=61",
    pages: [
      {
        label: "Dua prasasti",
        src: "/faksimile/sriwijaya.webp",
        source:
          "https://repositori.kemendikdasmen.go.id/11873/1/RP_SRIWIJAYA.pdf#page=7",
        alt: "Dua batu bertulis pada bentang ilustrasi sungai dalam terbitan arkeologi.",
        reading: "Alih aksara · Melayu Kuno",
        lang: "ms",
        excerpt: "ḍapunta hiyaṅ nāyik di sāmvau",
        translation: "Dapunta Hyang naik ke perahu.",
      },
    ],
  },
  "prasasti-blanjong": {
    name: "Sisi barat laut Blanjong",
    period: "Sanur · 835 Śaka",
    kind: "Foto prasasti",
    credit:
      "D.G. Yadhu Basudewa (2018) · Tim Ahli Cagar Budaya Denpasar, foto 3",
    note: "Titik-titik menandai bagian yang dilewati dalam bacaan. Berkas rekomendasi memakai 913 M. Bab ini mengikuti perhitungan Damais untuk bulan Phalguna, yaitu 914 M.",
    more: "Bacaan sisi barat laut",
    reference:
      "https://kebudayaan.denpasarkota.go.id/public/uploads/download/download_221910091038_berkas-rekomendasi-belanjong.pdf#page=6",
    pages: [
      {
        label: "Bidang tulisan",
        src: "/faksimile/prasasti-blanjong.webp",
        source:
          "https://kebudayaan.denpasarkota.go.id/public/uploads/download/download_221910091038_berkas-rekomendasi-belanjong.pdf#page=18",
        alt: "Detail guratan aksara pada permukaan batu Blanjong.",
        reading: "Alih aksara · Bali Kuno",
        lang: "ban-Latn",
        excerpt: "wulan phalguṇa …… śri Kesarī",
        translation: "Bulan Phalguna … Sri Kesari.",
      },
    ],
  },
  kediri: {
    name: "Prasasti Hantang",
    period: "Panjalu · 1135 M",
    kind: "Foto prasasti",
    credit:
      "Fachri, Museum Nasional (2019) · Pendidikan Agama Hindu VII, Gbr. 5.21",
    note: "Semboyan ini menyuarakan kemenangan dari sudut istana. Baris ke-13, yang dikutip Aang Pambudi Nugroho, mengaitkan kesetiaan penduduk dengan permohonan yang dikabulkan raja.",
    more: "Kajian baris ke-13",
    reference:
      "https://repositori.kemendikdasmen.go.id/9843/1/05%20VOL.35%20NO.1%20MEI%202015%20AANG%20PAMBUDI%20NUGROHO%20PENELUSURAN%20BEBERAPA%20FRAGMEN%20PRASASTI%20PANDAN%20DI%20RUMAH%20PENDUDUK%20%28DESA%20PANDANKRAJAN%2C%20KECAMATAN%20KEMLAGI%2C%20KABUPATEN%20MOJOKERTO%29.pdf#page=12",
    pages: [
      {
        label: "Batu Hantang",
        src: "/faksimile/kediri.webp",
        source:
          "https://repositori.kemendikdasmen.go.id/36018/1/Hindu-BS-KLS-VII.pdf#page=148",
        alt: "Batu prasasti dengan bahu melengkung dan bidang tulisan memanjang.",
        reading: "Semboyan · Sanskerta",
        lang: "sa-Latn",
        excerpt: "Pañjalu jayati",
        translation: "Panjalu menang.",
      },
    ],
  },
  majapahit: {
    name: "Lontar Nāgarakṛtāgama",
    period: "Jawa · karya tahun 1365",
    kind: "Foto naskah",
    credit: "Lontar Foundation (2013) · Pendidikan Agama Hindu VIII, Gbr. 5.29",
    note: "Tahun 1365 menandai penyusunan kakawin. Usia salinan yang difoto belum dipastikan. Petikan mengikuti edisi teks Universitas Hamburg. Letak bait itu pada bilah dalam foto belum teridentifikasi.",
    more: "Edisi pupuh XIII",
    reference:
      "https://www.spaetmittelalter.uni-hamburg.de/java-history/JavaNK/Java1365.Nagara-Kertagama.Canto.13-16.html",
    pages: [
      {
        label: "Lontar",
        src: "/faksimile/majapahit.webp",
        source:
          "https://repositori.kemendikdasmen.go.id/36286/1/Hindu-BS-KLS-VIII.pdf#page=180",
        alt: "Bilahan lontar bertulisan di atas alas kayu.",
        reading: "Pupuh XIII, bait 1 · Jawa Kuno",
        lang: "kaw-Latn",
        excerpt: "lwir niɳ nusa pranusa pramukha sakahawat ksoni ri malayu",
        translation:
          "Inilah pulau-pulau yang terkemuka, termasuk yang berada di kawasan Malayu …",
      },
    ],
  },
  "ternate-tidore": {
    name: "Kapal berlabuh di Tidore",
    period: "Maluku · 8 November 1521",
    kind: "Faksimile cetak",
    credit:
      "Antonio Pigafetta · terjemahan Lord Stanley, Hakluyt Society (1874), hlm. 124",
    note: "Tadore merujuk pada Tidore. Pigafetta ikut berlayar. Lembar ini berasal dari terjemahan Inggris yang terbit berabad-abad kemudian. Antologi Tidore menambahkan kisah penyambutan dari lingkungan istana.",
    more: "Antologi Tidore",
    reference:
      "https://repositori.kemendikdasmen.go.id/33109/1/Buku%203_Antologi%20Cerita%20Rakyat%20Tidore%20Hikayat%20Jojau.pdf#page=115",
    pages: [
      {
        label: "Halaman 124",
        src: "/faksimile/ternate-tidore.webp",
        source:
          "https://archive.org/download/firstvoyageround00piga/firstvoyageround00piga.pdf#page=204",
        alt: "Halaman cetak catatan pelayaran dengan nama Tadore di bagian bawah.",
        reading: "Jurnal perjalanan · edisi Inggris",
        lang: "en",
        excerpt: "we entered a port of the island called Tadore",
        translation:
          "Kami memasuki sebuah pelabuhan di pulau yang disebut Tadore.",
      },
    ],
  },
  "gowa-tallo": {
    name: "Perang Makassar dalam cukilan",
    period: "Sulawesi Selatan · 1666–1669",
    kind: "Cetakan sejarah",
    credit:
      "Romeyn de Hooghe (1670) · Rijksmuseum, RP-P-OB-67.708 · domain publik",
    note: "Judul itu mengikuti sudut pandang VOC. Potret Speelman dan Arung Palakka mengapit gambar. Cetakan menghimpun sejumlah pertempuran dalam satu bentang.",
    more: "Kajian Somba Opu",
    reference:
      "https://repositori.kemendikdasmen.go.id/27052/2/Benteng%20Somba%20Opu%20Sulawesi%20Selatan.pdf#page=102",
    pages: [
      {
        label: "Cukilan",
        src: "/faksimile/gowa-tallo.webp",
        source:
          "https://www.rijksmuseum.nl/en/collection/object/Overwinningen-van-Cornelis-Speelman-op-het-koninkrijk-Makassar-1666-1669--aa78003fe48c70c4796e7752389c061c",
        alt: "Cukilan panorama pertempuran dengan dua potret di atas dan empat kolom teks di bawah.",
        reading: "Judul katalog · Belanda",
        lang: "nl",
        excerpt:
          "Overwinningen van Cornelis Speelman op het koninkrijk Makassar, 1666-1669",
        translation:
          "Kemenangan Cornelis Speelman atas Kerajaan Makassar, 1666–1669.",
      },
    ],
  },
  tambora: {
    name: "Kesaksian Raja Sanggar",
    period: "Sumbawa · 10 April 1815",
    kind: "Faksimile cetak",
    credit:
      "T.S. Raffles · The History of Java, jilid I, edisi kedua (1830), hlm. 32",
    note: "Raja Sanggar menuturkan pengalamannya kepada Owen Phillips. Raffles menerbitkan laporan berbahasa Inggris itu. Kata Tomboro mengikuti ejaan pada terbitan tersebut.",
    more: "Catatan 26",
    reference:
      "https://www.gutenberg.org/files/49843/49843-h/49843-h.htm#Footnote_26_26",
    pages: [
      {
        label: "Halaman 32",
        src: "/faksimile/tambora.webp",
        source:
          "https://archive.org/download/historyofjava01raff/historyofjava01raff.pdf#page=86",
        alt: "Halaman dengan catatan kaki panjang yang memuat laporan letusan.",
        reading: "Laporan Phillips · Inggris",
        lang: "en",
        excerpt:
          "three distinct columns of flame burst forth near the top of the Tomboro mountain",
        translation:
          "Tiga kolom api yang terpisah menyembur di dekat puncak Gunung Tambora.",
      },
    ],
  },
  "sumpah-pemuda": {
    name: "Putusan Kongres Pemuda II",
    period: "Batavia · 28 Oktober 1928",
    kind: "Reproduksi teks",
    credit:
      "PPKn VIII, edisi revisi · hlm. 96, Gbr. 5.2 · sumber gambar KSR PMI Unhas",
    note: "Bingkai hias berasal dari reproduksi yang dimuat dalam buku pelajaran. Tanggal kongres tidak menetapkan umur lembar ini. Ejaan dan pemenggalan baris berbeda di sejumlah salinan.",
    more: "Salinan museum",
    reference: "https://muspada.kemenbud.go.id/sejarah-sumpah-pemuda/",
    pages: [
      {
        label: "Putusan",
        src: "/faksimile/sumpah-pemuda.webp",
        source:
          "https://repositori.kemendikdasmen.go.id/7035/1/buku%20siswa%20PPKN_resize.pdf#page=107",
        alt: "Lembar berbingkai bunga yang memuat tiga butir putusan kongres.",
        reading: "Petikan butir ketiga · ejaan lama",
        lang: "id",
        excerpt: "MENDJOENDJOENG BAHASA PERSATOEAN, BAHASA INDONESIA",
        translation: "Menjunjung bahasa persatuan, bahasa Indonesia.",
      },
    ],
  },
  "koreri-biak": {
    name: "Suara seorang saksi Koreri",
    period: "Biak · fase 1938–1943",
    kind: "Kesaksian tercetak",
    credit: "F.C. Kamma · Koreri (1972), bab VIII, hlm. 167, petikan",
    note: "Kamma mengutip seorang saksi tanpa nama di bagian ini. Terjemahan mengikuti edisi Inggris. Kata-kata tersebut tidak diatribusikan kepada Angganitha.",
    more: "Konteks bab VIII",
    reference:
      "https://papuaerfgoed.org/sites/default/files/collectie/files/2003-10/Kamma%201972_koreri.pdf#page=179",
    pages: [
      {
        label: "Kesaksian",
        src: "/faksimile/koreri-biak.webp",
        source:
          "https://papuaerfgoed.org/sites/default/files/collectie/files/2003-10/Kamma%201972_koreri.pdf#page=189",
        alt: "Bagian bawah halaman dengan pengantar kesaksian tentang tarian bersama.",
        reading: "Kesaksian anonim · edisi Inggris",
        lang: "en",
        excerpt: "We danced until we saw nothing but leaping figures",
        translation:
          "Kami menari hingga yang terlihat hanya sosok-sosok yang melompat.",
      },
    ],
  },
  "proklamasi-1945": {
    name: "Dua naskah Proklamasi",
    period: "Jakarta · 17 Agustus 1945",
    kind: "Faksimile naskah",
    credit: "Direktorat SMA · Sejarah XI KD 3.12 (2020), hlm. 16–17",
    note: "Soekarno menulis konsep ini sebelum Sayuti Melik mengetik naskah yang ditandatangani. Bandingkan baris di bawah tanggal pada kedua lembar.",
    more: "Riwayat penyusunan",
    reference:
      "https://www.setneg.go.id/baca/index/membuka_catatan_sejarah_detik_detik_proklamasi_17_agustus_1945",
    pages: [
      {
        label: "Konsep",
        src: "/faksimile/proklamasi-1945.webp",
        source:
          "https://repositori.kemendikdasmen.go.id/21656/2/XI_Sejarah_KD-3.12_Final.pdf#page=22",
        alt: "Konsep tulisan tangan dengan coretan pada bagian pemindahan kekuasaan.",
        reading: "Baris penutup · ejaan lama",
        lang: "id",
        excerpt: "Wakil² bangsa Indonesia",
        translation: "Wakil-wakil bangsa Indonesia.",
      },
      {
        label: "Ketikan",
        src: "/faksimile/proklamasi-ketik.webp",
        source:
          "https://repositori.kemendikdasmen.go.id/21656/2/XI_Sejarah_KD-3.12_Final.pdf#page=23",
        alt: "Ketikan dengan tanda tangan Soekarno dan Hatta.",
        reading: "Baris penutup · ejaan lama",
        lang: "id",
        excerpt: "Atas nama bangsa Indonesia.",
        translation:
          "Atas nama bangsa Indonesia. Rumusan ini menggantikan sebutan wakil-wakil pada konsep.",
      },
    ],
  },
  "surabaya-1945": {
    name: "Evakuasi di Surabaya",
    period: "Jawa Timur · November 1945",
    kind: "Foto arsip",
    credit:
      "Museum Perumusan Naskah Proklamasi · inventaris 09.1.610, registrasi 878",
    note: "Museum mencatat koleksi ini sebagai replika foto. Judul merujuk pada peristiwa yang diperingati. Waktu pemotretan dan penyebab asap tidak dapat dipastikan dari foto.",
    more: "Kronologi Surabaya",
    reference:
      "https://repositori.kemendikdasmen.go.id/21976/1/XI_Sejarah-Indonesia_KD-3.10_Final.pdf#page=9",
    pages: [
      {
        label: "Evakuasi",
        src: "/faksimile/surabaya-1945.webp",
        source:
          "https://museum.kemenbud.go.id/koleksi/profile/foto%2B%28suasana%2Bkota%2Bsurabaya%2Bperistiwa%2B10%2Bnovember%2B1945%29_62099",
        alt: "Sekelompok orang di jalan dengan asap membubung di belakang bangunan.",
        reading: "Judul katalog · Indonesia",
        lang: "id",
        excerpt: "Suasana Kota Surabaya Peristiwa 10 November 1945",
        translation: "Surabaya during the events of 10 November 1945.",
        target: "en",
      },
    ],
  },
  margarana: {
    name: "Jawaban Ngurah Rai",
    period: "Bali · 18 Mei 1946",
    kind: "Foto petikan surat",
    credit:
      "Museum Sejarah Perjuangan Puputan Margarana · dok. Arsip Nasional melalui detikBali, 22 November 2025",
    note: "Panel ini mengutip surat untuk Termeulen. Dalam salinan yang lebih panjang, Ngurah Rai menyerahkan urusan diplomasi kepada pemimpin Republik di Jawa. Tempat pameran tidak menentukan lokasi penulisan.",
    more: "Salinan surat",
    reference:
      "https://bali.idntimes.com/news/bali/kisah-surat-sakti-pahlawan-ngurah-rai-00-gnww6-m9bf77",
    pages: [
      {
        label: "Panel surat",
        src: "/faksimile/margarana.webp",
        source:
          "https://www.detik.com/bali/bali-bungah/d-8222789/surat-balasan-ngurah-rai-yang-mengubah-arah-perang-di-bali",
        alt: "Panel museum berhuruf emas dengan petikan jawaban Ngurah Rai.",
        reading: "Petikan pada panel · ejaan lama",
        lang: "id",
        excerpt: "Bali boekan tempatnja peroendingan diplomatik.",
        translation: "Bali bukan tempatnya perundingan diplomatik.",
      },
    ],
  },
  "palembang-1947": {
    name: "Kota di tengah pertempuran",
    period: "Palembang · 1–5 Januari 1947",
    kind: "Foto arsip",
    credit:
      "KITLV melalui Bank Indonesia · Oedjan Mas di Bumi Sriwijaya (2020), Gbr. 4.3, hlm. 156",
    note: "Keterangan foto mencakup seluruh pertempuran. Laporan hari ketiga pada halaman yang sama tidak menetapkan tanggal pengambilan foto atau pelaku kebakaran.",
    more: "Peta pertempuran",
    reference:
      "https://repository.unsri.ac.id/110125/1/4%20Buku%20Dedi%20Irwanto%20Oedjan%20Mas%20di%20Bumi%20Sriwijaya%20Sejarah_KPwBI_Palembang.pdf#page=185",
    pages: [
      {
        label: "Palembang",
        src: "/faksimile/palembang-1947.webp",
        source:
          "https://repository.unsri.ac.id/110125/1/4%20Buku%20Dedi%20Irwanto%20Oedjan%20Mas%20di%20Bumi%20Sriwijaya%20Sejarah_KPwBI_Palembang.pdf#page=186",
        alt: "Orang berjalan di antara puing bangunan dengan asap di latar belakang.",
        reading: "Keterangan foto · Indonesia",
        lang: "id",
        excerpt: "Pembumihangusan Palembang dalam Perang Lima Hari Lima Malam",
        translation:
          "The burning of Palembang during the Five Days and Five Nights battle.",
        target: "en",
      },
    ],
  },
  pdri: {
    name: "Soekarno dan Sjafruddin",
    period: "Yogyakarta · Juli 1949",
    kind: "Foto dalam katalog",
    credit:
      "Museum Perumusan Naskah Proklamasi · Katalog IV Soekarno (2016), hlm. 47, registrasi 417",
    note: "Katalog foto menyebut 7 Juli. ANRI mencatat pengembalian mandat pada 13 Juli 1949. Lembar telegram memuat kutipan yang dicetak ANRI tentang pemberian mandat pada Desember 1948.",
    more: "Telegram dan riwayat ANRI",
    reference:
      "https://jdih.anri.go.id/storage/artikel-hukums/February2024/JaDuUNmhOZ8suTzsIh0r.pdf#page=3",
    pages: [
      {
        label: "Foto",
        src: "/faksimile/pdri.webp",
        source:
          "https://repositori.kemendikdasmen.go.id/29803/1/KATALOG%20KOLEKSI%20TOKOH%20PROKLAMATOR%20IR.%20SOEKARNO%20EDISI%20KE%204%202016.pdf#page=52",
        alt: "Foto pertemuan di dalam ruangan beserta nomor registrasi dan keterangan museum.",
        reading: "Petikan katalog · Indonesia",
        lang: "id",
        excerpt:
          "Presiden Soekarno menerima mandat kembali dari Mr. Syafrudin Prawiranegara …",
        translation:
          "President Soekarno receives the mandate back from Mr Syafrudin Prawiranegara …",
        target: "en",
      },
      {
        label: "Telegram",
        src: "/faksimile/pdri-mandat.webp",
        source:
          "https://jdih.anri.go.id/storage/artikel-hukums/February2024/JaDuUNmhOZ8suTzsIh0r.pdf#page=3",
        alt: "Petikan telegram dalam cetakan Majalah Arsip, kolom pertama.",
        reading: "Telegram 19 Desember 1948 · ejaan lama",
        lang: "id",
        excerpt:
          "… kami menguasakan kepada Mr. Sjafruddin Prawiranegara, Menteri Kemakmuran RI untuk membentuk Pemerintahan Darurat di Sumatra",
        translation:
          "… kami memberi kuasa kepada Menteri Kemakmuran RI, Sjafruddin Prawiranegara, untuk membentuk pemerintahan darurat di Sumatra.",
        credit: "ANRI · Majalah Arsip edisi 67 (2015), hlm. 45, petikan",
      },
    ],
  },
  "hulu-sungai-1949": {
    name: "Proklamasi Gubernur Tentara",
    period: "Kalimantan Selatan · 17 Mei 1949",
    kind: "Faksimile naskah",
    credit:
      "Artum Artha (1975), hlm. 4, melalui Wajidi · Proklamasi Kesetiaan kepada Republik (2020), hlm. 131",
    note: "Wajidi menyandingkan reproduksi ini dengan salinan ejaan lama pada halaman berikutnya. Salinan membantu pembacaan huruf yang kabur. Lokasi pembacaan memiliki riwayat lisan yang berbeda.",
    more: "Transkripsi Wajidi",
    reference:
      "https://www.eduhistory.id/wp-content/uploads/2023/01/4.-PROKLAMASI-KESETIAAN-KEPADA-REPUBLIK-INDONESIA.pdf#page=167",
    pages: [
      {
        label: "Proklamasi",
        src: "/faksimile/hulu-sungai-1949.webp",
        source:
          "https://www.eduhistory.id/wp-content/uploads/2023/01/4.-PROKLAMASI-KESETIAAN-KEPADA-REPUBLIK-INDONESIA.pdf#page=166",
        alt: "Lembar proklamasi berhuruf kapital dengan tanda tangan Hassan Basry di bawah.",
        reading: "Petikan · ejaan lama",
        lang: "id",
        excerpt:
          "… MELINGKUNGI SELURUH DAERAH KALIMANTAN SELATAN MENDJADI BAGIAN DARI REPUBLIK INDONESIA …",
        translation:
          "… meliputi seluruh wilayah Kalimantan Selatan sebagai bagian dari Republik Indonesia …",
      },
    ],
  },
  "kedaulatan-1949": {
    name: "Piagam penyerahan kedaulatan",
    period: "KMB · 2 November 1949",
    kind: "Faksimile terbitan resmi",
    credit:
      "Perserikatan Bangsa-Bangsa · United Nations Treaty Series 69 (1950), hlm. 11 dan 13",
    note: "Pasal 2 menetapkan penyelesaian status politik melalui perundingan dalam setahun setelah penyerahan kedaulatan. Tenggat itu tidak berarti sengketa selesai pada 1949. Lembar berasal dari terbitan PBB, bukan manuskrip bertanda tangan.",
    more: "Versi Inggris Pasal 2",
    reference:
      "https://treaties.un.org/doc/Publication/UNTS/Volume%2069/v69.pdf#page=214",
    pages: [
      {
        label: "Pasal 1",
        src: "/faksimile/kedaulatan-pasal-1.webp",
        source:
          "https://treaties.un.org/doc/Publication/UNTS/Volume%2069/v69.pdf#page=15",
        alt: "Halaman Indonesia berisi judul rancangan piagam dan Pasal 1.",
        reading: "Pasal 1 · ejaan lama",
        lang: "id",
        excerpt:
          "Keradjaan Nederland menjerahkan kedaulatan atas Indonesia jang sepenuhnja kepada Republik Indonesia Serikat …",
        translation:
          "Kerajaan Belanda menyerahkan kedaulatan penuh atas Indonesia kepada Republik Indonesia Serikat …",
      },
      {
        label: "Pasal 2",
        src: "/faksimile/kedaulatan-1949.webp",
        source:
          "https://treaties.un.org/doc/Publication/UNTS/Volume%2069/v69.pdf#page=17",
        alt: "Halaman bahasa Indonesia berisi akhir Pasal 2 dan awal rancangan Statut Uni.",
        reading: "Pasal 2 · ejaan lama",
        lang: "id",
        excerpt: "status quo keresidenan Irian (Nieuw-Guinea) tetap berlaku",
        translation:
          "Kedudukan Keresidenan Irian (Nugini) dipertahankan seperti semula.",
      },
    ],
  },
};
