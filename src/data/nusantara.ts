export const eras = [
  { name: "Prasejarah", start: -40000, end: 300 },
  { name: "Kerajaan Maritim", start: 300, end: 1500 },
  { name: "Kesultanan", start: 1200, end: 1750 },
  { name: "Kolonial", start: 1600, end: 1908 },
  { name: "Pergerakan Nasional", start: 1908, end: 1949 },
] as const;
export const regions = [
  "Sumatera",
  "Jawa",
  "Kalimantan",
  "Sulawesi",
  "Bali–Nusa Tenggara",
  "Maluku",
  "Papua",
] as const;
export type Region = (typeof regions)[number];
export type Era = 0 | 1 | 2 | 3 | 4;
export type MapNode = {
  cluster?: string;
  name: string;
  lon: number;
  lat: number;
  region: Region;
  side: "left" | "right" | "top" | "bottom";
};
export type TimelineStep = {
  scene?: "clash";
  date: string;
  title: string;
  node: string;
  body: string;
};
export type HistoricalChapter = {
  slug: string;
  cover: string;
  related?: { source: string; url: string }[];
  title: string;
  period: string;
  start: number;
  end: number;
  era: Era;
  area: string;
  nodes: MapNode[];
  summary: string;
  source: string;
  url: string;
  note: string;
  steps: [TimelineStep, TimelineStep, TimelineStep, TimelineStep, TimelineStep];
};
function step(
  date: string,
  node: string,
  title: string,
  body: string,
  scene?: TimelineStep["scene"],
): TimelineStep {
  return { date, node, title, body, scene };
}
const archive: HistoricalChapter[] = [
  {
    slug: "palembang-1947",
    cover: "/palembang.webp",
    title: "Lima Hari Lima Malam di Palembang",
    period: "1–5 Januari 1947",
    start: 1947,
    end: 1947,
    era: 4,
    area: "Palembang · Sumatera Selatan",
    nodes: [
      {
        name: "Palembang",
        lon: 104.76,
        lat: -2.99,
        region: "Sumatera",
        side: "right",
        cluster: "Sriwijaya",
      },
    ],
    summary:
      "Pertempuran merambat dari pusat kota ke dua tepian Musi. Riwayat Palembang memperlihatkan apa yang terjadi ketika pasar, permukiman, dan pelabuhan menjadi medan perang.",
    source: "Dokumentasi Palembang · Bank Indonesia",
    url: "https://www.bi.go.id/id/bi-institute/publikasi/Documents/Buku_Sejarah_KPwBI_Palembang.pdf#page=184",
    note: "Buku sejarah kantor Bank Indonesia di Palembang memuat kesaksian pelaku dan dokumentasi kerusakan kota. Sebutan lima hari lima malam merujuk pada pertempuran utama. Bentrokan sudah berlangsung pada akhir Desember 1946.",
    steps: [
      step(
        "Desember 1946",
        "Talang Jawa",
        "Gencatan senjata rapuh",
        "Bentrokan di Talang Jawa memperuncing ketegangan antara Tentara Republik Indonesia, laskar, dan tentara Belanda.",
      ),
      step(
        "1 Januari 1947",
        "Ilir",
        "Pertempuran meluas",
        "Di Seberang Ilir, pertempuran menjangkau Talang Semut, Tengkuruk, dan kawasan Benteng Kuto Besak.",
        "clash",
      ),
      step(
        "Januari 1947",
        "Ulu",
        "Di seberang Musi",
        "Di Seberang Ulu, warga Bagus Kuning dan Plaju juga menghadapi pertempuran. Sungai memisahkan dua kawasan yang sama-sama terdampak.",
      ),
      step(
        "3 Januari",
        "Kota",
        "Kerusakan di permukiman",
        "Serangan bom dan mortir merusak bangunan. Foto yang dihimpun Bank Indonesia merekam kebakaran di tengah kota.",
      ),
      step(
        "5 Januari",
        "Perundingan",
        "Pertempuran terbuka mereda",
        "Perundingan menghasilkan gencatan senjata. Pasukan Republik meninggalkan pusat kota dan melanjutkan perjuangan dari luar Palembang.",
      ),
    ],
  },
  {
    slug: "hulu-sungai-1949",
    cover: "/hulu-sungai.webp",
    title: "Proklamasi 17 Mei di Kalimantan Selatan",
    period: "Mei 1949",
    start: 1949,
    end: 1949,
    era: 4,
    area: "Hulu Sungai Selatan · Kalimantan",
    nodes: [
      {
        name: "17 Mei",
        lon: 115.31,
        lat: -2.8,
        region: "Kalimantan",
        side: "left",
      },
    ],
    summary:
      "Di pedalaman Hulu Sungai, para pejuang merumuskan pemerintahan tentara dan menyatakan Kalimantan Selatan sebagai bagian dari Republik Indonesia.",
    source: "Proklamasi 17 Mei · Penguatan dan Pelemahan Persatuan Bangsa",
    url: "https://repositori.kemendikdasmen.go.id/30971/1/Penguatan%20dan%20Pelemahan%20Persatuan%20Bangsa.pdf#page=78",
    related: [
      {
        source: "Sejarah Pemerintahan Kabupaten Hulu Sungai Selatan · Ni’ih",
        url: "https://repositori.kemendikdasmen.go.id/30155/1/SEJARAH%20PEMERINTAHAN%20KAB%20HULU%20SUNGAI%20SELATAN%20PROF%20KALSEL.pdf#page=38",
      },
    ],
    note: "Kajian tentang persatuan bangsa menyebut Mandapai sebagai tempat pembacaan. Sejarah pemerintahan kabupaten merekam ingatan warga tentang Ni’ih. Penanda menunjukkan kawasan Hulu Sungai Selatan secara umum. Pernyataan ini menegaskan hubungan dengan Republik yang diproklamasikan pada 1945.",
    steps: [
      step(
        "7 Mei 1949",
        "Padang Batung",
        "Pertemuan rahasia",
        "Di Durian Rabung, Gusti Aman memimpin rapat untuk membahas pembentukan pemerintahan tentara di Kalimantan Selatan.",
      ),
      step(
        "9 Mei",
        "Durian Rabung",
        "Memilih pemimpin",
        "Dalam pertemuan berikutnya, para peserta memilih Hassan Basry sebagai gubernur tentara. Rapat dibubarkan karena situasi tidak aman.",
      ),
      step(
        "15–16 Mei",
        "Telaga Langsat",
        "Merumuskan teks",
        "H. Aberani Sulaiman bersama sejumlah pejuang menyusun naskah di Limau Gampang. Mereka memakai nama samaran untuk lokasi itu.",
      ),
      step(
        "17 Mei",
        "Hulu Sungai",
        "Menyatakan ikatan dengan Republik",
        "Hassan Basry membacakan proklamasi yang menegaskan Kalimantan Selatan sebagai bagian dari wilayah Republik Indonesia.",
      ),
      step(
        "Sesudah 1949",
        "Monumen",
        "Jejak ingatan setempat",
        "Monumen di Mandapai dan tugu di Ni’ih mengajak pembaca membandingkan catatan tertulis dengan ingatan warga.",
      ),
    ],
  },
  {
    slug: "kediri",
    cover: "/kediri.webp",
    title: "Kediri & Jejak Panjalu di Lembah Brantas",
    period: "Abad XI – 1222 M",
    start: 1042,
    end: 1222,
    era: 1,
    area: "Kediri · Jawa Timur",
    nodes: [
      {
        name: "Kediri",
        lon: 112.01,
        lat: -7.82,
        region: "Jawa",
        side: "bottom",
        cluster: "Majapahit",
      },
    ],
    summary:
      "Anugerah kepada desa dan puisi istana merekam cara raja-raja Panjalu membina kesetiaan. Kekalahan di Ganter mengubah pusat kuasa di Jawa Timur.",
    source: "Prasasti Hantang · 1135 M",
    url: "https://www.kedirikota.go.id/p/dalamberita/6351/silsilah-raja-raja-kerajaan-kediri-dan-asal-usulnya",
    note: "Kediri dikenal pula sebagai Kadiri atau Panjalu. Sekitar 1042 adalah penanda masa pembagian kekuasaan Airlangga. Bukti tertulis lebih melimpah sejak abad XII. Tahun 1222 menandai berakhirnya dominasi Kertajaya, sementara Daha tetap penting.",
    steps: [
      step(
        "Sekitar 1042",
        "Brantas",
        "Warisan Airlangga",
        "Tradisi Jawa menghubungkan pembagian kerajaan Airlangga dengan munculnya Panjalu dan Janggala. Batas keduanya belum pasti.",
      ),
      step(
        "1117 M",
        "Pandlegan",
        "Desa masuk catatan raja",
        "Prasasti Pandlegan mencatat anugerah Bameswara kepada warga desa. Hubungan istana dengan desa meninggalkan bukti tertulis.",
      ),
      step(
        "1135 M",
        "Hantang",
        "Kesetiaan kepada Jayabhaya",
        "Prasasti Hantang memperingati kesetiaan penduduk kepada Panjalu saat persaingan dengan Janggala.",
      ),
      step(
        "1157 M",
        "Daha",
        "Perang dalam sastra",
        "Mpu Sedah dan Mpu Panuluh menggubah Bharatayuddha di masa Jayabhaya. Cerita Mahabharata mendapat bentuk Jawa Kuno.",
      ),
      step(
        "1222 M",
        "Ganter",
        "Kuasa beralih ke Tumapel",
        "Kertajaya kalah melawan Ken Angrok di Ganter. Tumapel muncul sebagai pusat kekuasaan baru di Jawa Timur.",
        "clash",
      ),
    ],
  },
  {
    slug: "proklamasi-1945",
    cover: "/proklamasi.webp",
    title: "Proklamasi 1945 & Suara dari Pegangsaan",
    period: "15–17 Agustus 1945",
    start: 1945,
    end: 1945,
    era: 4,
    area: "Jakarta & Rengasdengklok · Jawa",
    nodes: [
      {
        name: "Proklamasi",
        lon: 106.846,
        lat: -6.204,
        region: "Jawa",
        side: "left",
        cluster: "Sumpah Pemuda",
      },
    ],
    summary:
      "Hanya beberapa baris memisahkan konsep tulisan tangan dan naskah yang dibacakan di Pegangsaan. Perdebatan terpenting menyangkut kapan dan atas nama siapa.",
    source: "Sekretariat Negara · Detik-detik Proklamasi",
    url: "https://www.setneg.go.id/baca/index/membuka_catatan_sejarah_detik_detik_proklamasi_17_agustus_1945",
    related: [
      {
        source: "Konsep Proklamasi · Tulisan tangan Soekarno",
        url: "https://commons.wikimedia.org/wiki/File%3AProklamasi_Klad.jpg",
      },
      {
        source: "Sekretariat Negara · Penyimpanan naskah asli",
        url: "https://www.setneg.go.id/baca/index/sekretariat_presiden_kembalikan_naskah_asli_teks_proklamasi_ke_anri",
      },
    ],
    note: "Konsep tulisan tangan dan naskah ketikan yang ditandatangani merupakan dua tahap penyusunan. Angka 05 pada tanggal merujuk tahun 2605 dalam penanggalan Jepang. Foto naskah membantu kita membedakan coretan saat merumuskan teks dari perubahan ketika mengetik.",
    steps: [
      step(
        "15 Agustus",
        "Jakarta",
        "Berita dari Tokyo",
        "Kabar Jepang menyerah memicu desakan pemuda agar kemerdekaan segera diumumkan tanpa menunggu keputusan badan bentukan Jepang.",
      ),
      step(
        "16 Agustus",
        "Karawang",
        "Perdebatan di luar kota",
        "Sejumlah pemuda membawa Soekarno dan Hatta ke Rengasdengklok. Ahmad Soebardjo membantu mencapai kesepakatan untuk kembali.",
      ),
      step(
        "Dini hari 17 Agustus",
        "Rumah Maeda",
        "Menulis dua kalimat",
        "Di rumah Laksamana Maeda, Soekarno menulis konsep dengan masukan Hatta dan Soebardjo. Mereka membahas pemindahan kekuasaan.",
      ),
      step(
        "17 Agustus",
        "Naskah",
        "Siapa yang menandatangani?",
        "Sayuti Melik mengetik naskah. Rumusan wakil-wakil bangsa Indonesia berganti menjadi atas nama bangsa Indonesia. Soekarno dan Hatta menandatangani.",
      ),
      step(
        "17 Agustus · 10.00",
        "Pegangsaan",
        "Kemerdekaan diumumkan",
        "Soekarno membacakan Proklamasi didampingi Hatta di Pegangsaan Timur 56. Setelah itu, Merah Putih dikibarkan.",
      ),
    ],
  },
  {
    slug: "surabaya-1945",
    cover: "/surabaya.webp",
    title: "Surabaya 1945 & Pertempuran 10 November",
    period: "Oktober–November 1945",
    start: 1945,
    end: 1945,
    era: 4,
    area: "Surabaya · Jawa Timur",
    nodes: [
      {
        name: "Surabaya",
        lon: 112.74,
        lat: -7.25,
        region: "Jawa",
        side: "bottom",
        cluster: "Majapahit",
      },
    ],
    summary:
      "Pertemuan dengan pasukan Sekutu berubah menjadi pertempuran berminggu-minggu. Di antara ultimatum dan siaran radio, warga harus menentukan kapan meninggalkan kota.",
    source: "Ultimatum Mansergh · November 1945",
    url: "https://www.kemendikdasmen.go.id/download/file/1462#page=24",
    related: [
      {
        source: "Imperial War Museums · Foto SE 5865",
        url: "https://commons.wikimedia.org/wiki/File%3AThe_British_Occupation_of_Java_SE5865.jpg",
      },
    ],
    note: "Riwayat resmi Hari Pahlawan merangkum ultimatum Inggris. Foto dari pihak Inggris memperlihatkan sebagian ruang kota. Kedua sumber memiliki sudut pandang berbeda. Identitas orang yang menyebabkan kematian Mallaby masih diperdebatkan.",
    steps: [
      step(
        "25 Oktober 1945",
        "Pelabuhan",
        "Kedatangan Sekutu",
        "Pasukan Inggris yang mencakup banyak serdadu India tiba di Surabaya. Salah satu tugas mereka ialah mengurus tawanan perang.",
      ),
      step(
        "28–29 Oktober",
        "Kota",
        "Upaya meredakan bentrokan",
        "Bentrokan meluas. Para pemimpin Republik datang dari Jakarta untuk membantu merundingkan penghentian pertempuran.",
        "clash",
      ),
      step(
        "30 Oktober",
        "Jembatan",
        "Kematian Mallaby",
        "Brigadir Mallaby tewas di sekitar Jembatan Merah. Kesepakatan yang baru dirintis semakin rapuh.",
      ),
      step(
        "9–10 November",
        "Ultimatum",
        "Batas waktu terlewati",
        "Mayor Jenderal Mansergh mengeluarkan ultimatum. Pihak Republik menolaknya. Pada pagi 10 November, serangan besar dimulai.",
        "clash",
      ),
      step(
        "November 1945",
        "Pengungsi",
        "Kota dan ingatan",
        "Pertempuran berlangsung beberapa pekan. Warga mengungsi ke luar Surabaya. Indonesia kemudian memperingati 10 November sebagai Hari Pahlawan.",
      ),
    ],
  },
  {
    slug: "margarana",
    cover: "/margarana.webp",
    title: "Surat Ngurah Rai & Puputan Margarana",
    period: "Maret–November 1946",
    start: 1946,
    end: 1946,
    era: 4,
    area: "Marga, Tabanan · Bali",
    nodes: [
      {
        name: "Margarana",
        lon: 115.15,
        lat: -8.46,
        region: "Bali–Nusa Tenggara",
        side: "bottom",
        cluster: "Blanjong",
      },
    ],
    summary:
      "Sebuah surat dari Bali menghubungkan perjuangan setempat dengan diplomasi Republik. Enam bulan setelah surat itu, pertempuran di Marga merenggut nyawa Ngurah Rai.",
    source: "Surat Ngurah Rai · 18 Mei 1946",
    url: "https://bulelengkab.go.id/informasi/detail/berita/surat-sakti-ngurah-rai-diserahkan-di-banyupoh-58",
    note: "Pemerintah Kabupaten Buleleng menelusuri penyerahan surat di Banyupoh. Surat mengungkap pandangan Ngurah Rai tentang wewenang Republik. Pembacaan surat perlu dibedakan dari tradisi peringatan puputan, yaitu perlawanan sampai akhir.",
    steps: [
      step(
        "Maret 1946",
        "Bali",
        "Perebutan wewenang",
        "Kembalinya Belanda ke Bali menantang kedudukan Republik. Kelompok perjuangan di desa membantu menjaga hubungan antardaerah.",
      ),
      step(
        "Mei 1946",
        "Banyupoh",
        "Ajakan berunding",
        "Letnan Kolonel Termeulen menghubungi I Gusti Ngurah Rai. Siapa yang berwenang menentukan keamanan Bali menjadi pokok sengketa.",
      ),
      step(
        "18 Mei 1946",
        "Surat",
        "Jawaban dari Bali",
        "Ngurah Rai menegaskan bahwa keamanan Bali menjadi urusan rakyat setempat. Ia menyerahkan diplomasi pada pemimpin Republik di Jawa.",
      ),
      step(
        "20 November",
        "Marga",
        "Pertempuran di Tabanan",
        "Di kawasan Marga, pasukan Ciung Wanara berhadapan dengan pasukan Belanda. Ngurah Rai dan banyak pengikutnya gugur.",
        "clash",
      ),
      step(
        "Sesudah 1946",
        "Margarana",
        "Tempat untuk mengingat",
        "Di kompleks Margarana, deretan nisan mempertemukan nama-nama pejuang. Setiap nama menghubungkan sejarah perang dengan keluarga di Bali.",
      ),
    ],
  },
  {
    slug: "pdri",
    cover: "/pdri.webp",
    title: "PDRI & Radio Republik dari Sumatera",
    period: "Desember 1948 – Juli 1949",
    start: 1948,
    end: 1949,
    era: 4,
    area: "Halaban · Sumatera Barat",
    nodes: [
      {
        name: "PDRI",
        lon: 100.74,
        lat: -0.33,
        region: "Sumatera",
        side: "left",
      },
    ],
    summary:
      "Saat Yogyakarta diduduki, kegiatan pemerintahan berpindah dari satu tempat ke tempat lain di Sumatera. Radio membuat Republik tetap terdengar.",
    source: "Peringatan pengumuman PDRI · Halaban",
    url: "https://peraturan.bpk.go.id/Download/79816/PERBUP%20NO%2041%20HBN%20-%20PERUBAHAN.pdf#page=3",
    related: [
      {
        source: "ANRI · Telegram mandat 19 Desember 1948",
        url: "https://jdih.anri.go.id/storage/artikel-hukums/February2024/JaDuUNmhOZ8suTzsIh0r.pdf#page=3",
      },
      {
        source: "Sekretariat Kabinet · Kabinet Darurat",
        url: "https://setkab.go.id/profil-kabinet/",
      },
    ],
    note: "Daftar kabinet memakai 19 Desember sebagai awal masa darurat. Pengumuman susunan pemerintahan di Halaban berlangsung pada 22 Desember. Kedua tanggal mencatat peristiwa yang berbeda. Penanda hanya menunjukkan salah satu tempat kerja PDRI.",
    steps: [
      step(
        "19 Desember 1948",
        "Yogyakarta",
        "Ibu kota diduduki",
        "Belanda menduduki Yogyakarta dan menawan pemimpin Republik. Para pejabat di Sumatera membahas cara melanjutkan pemerintahan.",
      ),
      step(
        "19–22 Desember",
        "Bukittinggi",
        "Mencari tempat berkumpul",
        "Sjafruddin Prawiranegara dan rombongan meninggalkan Bukittinggi menuju Halaban di wilayah Lima Puluh Kota.",
      ),
      step(
        "22 Desember",
        "Halaban",
        "Kabinet darurat diumumkan",
        "Sjafruddin memimpin Pemerintah Darurat Republik Indonesia. Para pejabat berbagi tanggung jawab agar administrasi tetap berjalan.",
      ),
      step(
        "1948–1949",
        "Bidar Alam",
        "Radio menghubungkan daerah",
        "Pemerintahan berpindah, termasuk ke Bidar Alam. Operator radio mengirim kabar antardaerah dan menjaga hubungan dengan wakil Republik di luar negeri.",
      ),
      step(
        "13 Juli 1949",
        "Mandat",
        "Kembali ke Yogyakarta",
        "Setelah pimpinan Republik kembali ke Yogyakarta, Sjafruddin menyerahkan mandat. Pemerintahan darurat mengakhiri tugasnya.",
      ),
    ],
  },
  {
    slug: "kedaulatan-1949",
    cover: "/kmb.webp",
    title: "Konferensi Meja Bundar & Kedaulatan 1949",
    period: "Mei–Desember 1949",
    start: 1949,
    end: 1949,
    era: 4,
    area: "Jakarta · Jawa / Den Haag",
    nodes: [
      {
        name: "KMB",
        lon: 106.82,
        lat: -6.17,
        region: "Jawa",
        side: "left",
        cluster: "Sumpah Pemuda",
      },
    ],
    summary:
      "Perundingan di Den Haag menghasilkan penyerahan kedaulatan kepada Republik Indonesia Serikat. Soal Papua bagian barat tetap terbuka.",
    source: "Piagam Penyerahan Kedaulatan · PBB",
    url: "https://treaties.un.org/doc/Publication/UNTS/Volume%2069/v69.pdf#page=7",
    related: [
      {
        source: "Komisi PBB untuk Indonesia · Laporan KMB",
        url: "https://digitallibrary.un.org/record/486059/files/S_1417_Add.1-EN.pdf#page=67",
      },
    ],
    note: "Indonesia memproklamasikan kemerdekaan pada 17 Agustus 1945. Dokumen KMB merekam tindakan hukum Belanda terhadap Republik Indonesia Serikat pada 1949. Status Papua bagian barat saat itu masih menjadi sengketa. Penanda Jakarta merujuk pada upacara setempat.",
    steps: [
      step(
        "7 Mei 1949",
        "Roem–Royen",
        "Jalan kembali ke perundingan",
        "Pernyataan Roem–Royen membuka jalan bagi kembalinya pemerintah Republik ke Yogyakarta dan keikutsertaannya dalam konferensi.",
      ),
      step(
        "Juli–Agustus",
        "Antar-Indonesia",
        "Menyusun posisi bersama",
        "Republik dan perwakilan negara-negara federal dalam BFO bertemu di Yogyakarta dan Jakarta untuk membahas bentuk negara.",
      ),
      step(
        "23 Agustus",
        "Den Haag",
        "Meja perundingan dibuka",
        "Belanda, Republik dan BFO berunding dengan bantuan komisi PBB. Susunan negara dan beban utang menjadi bahan perdebatan.",
      ),
      step(
        "2 November",
        "Piagam",
        "Kesepakatan dengan satu persoalan terbuka",
        "Para pihak menyepakati penyerahan kedaulatan. Status Papua bagian barat ditunda untuk perundingan berikutnya.",
      ),
      step(
        "27 Desember",
        "Jakarta",
        "Dua upacara, satu peralihan",
        "Upacara di Amsterdam dan Jakarta menandai penyerahan kedaulatan kepada Republik Indonesia Serikat. Hatta hadir di Amsterdam.",
      ),
    ],
  },
  {
    slug: "lukisan-gua",
    cover: "/0.webp",
    related: [
      {
        source: "Maros, Nature (2014)",
        url: "https://www.nature.com/articles/nature13422",
      },
    ],
    title: "Lukisan Gua Maros-Pangkep & Sangkulirang",
    period: "~40.000 SM",
    start: -40000,
    end: -40000,
    era: 0,
    area: "Sulawesi & Kalimantan",
    nodes: [
      {
        name: "Maros",
        lon: 119.65,
        lat: -4.95,
        region: "Sulawesi",
        side: "right",
      },
      {
        name: "Sangkulirang",
        lon: 117.5,
        lat: 1.2,
        region: "Kalimantan",
        side: "top",
      },
    ],
    summary:
      "Cap tangan dan gambar satwa di dua kawasan karst menyimpan petunjuk tentang kehidupan pemburu dan peramu.",
    source: "Aubert dkk. · Nature, 2014 & 2018",
    url: "https://www.nature.com/articles/s41586-018-0679-9",
    note: "Tahun di atlas adalah perkiraan skala waktu. Umur minimum dalam tahun lalu berbeda dari tanggal kalender SM. Diagram membandingkan bukti di dua pulau tanpa mengandaikan migrasi langsung.",
    steps: [
      step(
        "Bukti 01",
        "Karst",
        "Dinding sebagai bidang gambar",
        "Di karst Maros-Pangkep, ceruk batu kapur melindungi gambar dari sebagian paparan hujan.",
      ),
      step(
        "Bukti 02",
        "Maros",
        "Jejak sebuah tangan",
        "Pigmen di sekitar tangan menghasilkan siluet. Satu cap di Maros berusia sedikitnya 39.900 tahun.",
      ),
      step(
        "Bukti 03",
        "Kalsit",
        "Membaca lapisan mineral",
        "Kalsit yang tumbuh di atas pigmen bisa diuji dengan metode uranium–torium. Gambar di bawahnya lebih tua.",
      ),
      step(
        "Bukti 04",
        "Borneo",
        "Satwa di dinding gua",
        "Di Lubang Jeriji Saléh, Kalimantan Timur, gambar satwa berwarna merah berusia setidaknya 40.000 tahun.",
      ),
      step(
        "Bukti 05",
        "Motif",
        "Membandingkan dua kawasan",
        "Cap tangan dan satwa muncul di kedua pulau. Kesamaan motif saja belum membuktikan kontak antarkelompok.",
      ),
    ],
  },
  {
    slug: "sriwijaya",
    cover: "/1.webp",
    title: "Kedatuan Sriwijaya & Poros Maritim Selat Malaka",
    period: "683 M – abad XIII",
    start: 683,
    end: 1300,
    era: 1,
    area: "Sumatera",
    nodes: [
      {
        name: "Sriwijaya",
        lon: 104.76,
        lat: -2.99,
        region: "Sumatera",
        side: "right",
      },
    ],
    summary:
      "Dari tepian Musi, Sriwijaya menghubungkan komunitas sungai dengan pelabuhan dan pusat belajar Buddha di Asia.",
    source: "Prasasti Kedukan Bukit · 683 M",
    url: "https://ejournal.brin.go.id/kalpataru/article/view/2604",
    related: [
      {
        source: "Kedatuan Sriwijaya · kajian prasasti",
        url: "https://repositori.kemendikdasmen.go.id/14729/1/Kedatuan%20sriwijaya%20penelitian%20tentang%20sriwijaya.pdf#page=70",
      },
    ],
    note: "Letak Minanga Tamwan masih diperdebatkan. Titik Palembang menandai lingkungan temuan prasasti. Serangan Cola menjadi batas pembahasan bab ini, sementara riwayat Sriwijaya berlanjut.",
    steps: [
      step(
        "683 M",
        "Musi",
        "Perjalanan Dapunta Hyang",
        "Prasasti Kedukan Bukit mencatat perjalanan siddhayatra dengan perahu dan rombongan yang bergerak melalui darat.",
      ),
      step(
        "684 M",
        "Talang Tuo",
        "Taman untuk kesejahteraan",
        "Prasasti Talang Tuo mencatat pendirian taman Śrīksetra. Tanaman pangan dan air menjadi bagian dari cita-cita kebajikan.",
      ),
      step(
        "686 M",
        "Bangka",
        "Ikrar di Kota Kapur",
        "Di Pulau Bangka, prasasti berisi ancaman terhadap pembangkang memperlihatkan cara kedatuan menuntut kesetiaan.",
      ),
      step(
        "Abad ke-7",
        "Selat",
        "Persinggahan pelajar",
        "Catatan biksu Yijing menggambarkan Sriwijaya sebagai tempat belajar sebelum melanjutkan pelayaran ke India.",
      ),
      step(
        "1025 M",
        "Coromandel",
        "Serangan dari seberang teluk",
        "Prasasti Cola mencatat serangan Rajendra I ke sejumlah pusat niaga. Jaringan pelabuhan itu juga mengundang persaingan.",
      ),
    ],
  },
  {
    slug: "majapahit",
    cover: "/2.webp",
    title: "Kemaharajaan Majapahit & Sumpah Palapa",
    period: "1293 M – awal abad XVI",
    start: 1293,
    end: 1527,
    era: 1,
    area: "Jawa & Nusantara",
    nodes: [
      {
        name: "Majapahit",
        lon: 112.38,
        lat: -7.55,
        region: "Jawa",
        side: "bottom",
      },
    ],
    summary:
      "Sumpah Gajah Mada dan kakawin Prapañca memperlihatkan cara istana Majapahit membayangkan hubungan antarpulau.",
    source: "Pararaton · Sumpah Palapa",
    url: "https://repository.uinsa.ac.id/id/eprint/396/",
    note: "Pararaton disusun kemudian. Kakawin Deśawarṇana atau Nāgarakṛtāgama karya Prapañca merupakan pujian istana. Daftar nama tempat dalam kakawin tidak dapat langsung dibaca sebagai batas negara modern.",
    steps: [
      step(
        "1293 M",
        "Brantas",
        "Berdirinya Majapahit",
        "Raden Wijaya menjadi raja setelah runtuhnya Singhasari dan pergolakan yang melibatkan pasukan Yuan.",
        "clash",
      ),
      step(
        "Sekitar 1336 M",
        "Istana",
        "Janji sang mahapatih",
        "Pararaton menuturkan janji Gajah Mada untuk menahan diri dari palapa hingga sejumlah wilayah tunduk.",
      ),
      step(
        "1350 M",
        "Trowulan",
        "Pemerintahan Hayam Wuruk",
        "Hayam Wuruk naik takhta pada 1350. Delapan tahun kemudian, Prasasti Canggu mencatat tempat penyeberangan sungai yang menghubungkan masyarakat di wilayah kerajaan.",
      ),
      step(
        "1365 M",
        "Jejaring",
        "Kepulauan dalam kakawin",
        "Prapañca menyebut tempat di Sumatera, Kalimantan hingga Maluku. Bentuk hubungan masing-masing dengan istana beragam.",
      ),
      step(
        "1500-an",
        "Suksesi",
        "Peralihan kuasa ke pesisir",
        "Setelah Hayam Wuruk wafat pada 1389, persaingan takhta menguat. Pada awal 1500-an, Demak makin berpengaruh. Tahun akhir Majapahit masih diperdebatkan.",
      ),
    ],
  },
  {
    slug: "ternate-tidore",
    cover: "/3.webp",
    title: "Kesultanan Ternate–Tidore & Poros Jalur Rempah Dunia",
    period: "1486 M – 1605 M",
    start: 1486,
    end: 1605,
    era: 2,
    area: "Maluku",
    nodes: [
      {
        name: "Ternate–Tidore",
        lon: 127.4,
        lat: 0.75,
        region: "Maluku",
        side: "right",
      },
    ],
    summary:
      "Cengkih mempertemukan dua kesultanan Maluku Utara dengan pedagang Asia serta utusan Portugis dan Spanyol.",
    source: "Antonio Pigafetta · Jurnal pelayaran",
    url: "https://repositori.kemendikdasmen.go.id/33109/1/Buku%203_Antologi%20Cerita%20Rakyat%20Tidore%20Hikayat%20Jojau.pdf#page=115",
    note: "1486 dipakai sebagai awal rentang kajian akhir abad ke-15. Jurnal Pigafetta merekam sudut pandang anggota ekspedisi Eropa. Jaringan dagang lokal telah berkembang sebelum kedatangannya.",
    steps: [
      step(
        "Akhir abad ke-15",
        "Maluku",
        "Kebun dan pelabuhan",
        "Cengkih dari pulau-pulau vulkanik Maluku Utara berpindah melalui pedagang perantara ke pelabuhan Jawa dan Malaka.",
      ),
      step(
        "1512 M",
        "Ternate",
        "Sekutu baru",
        "Francisco Serrão tiba di Maluku. Hubungan dengan Ternate membuka jalan bagi kehadiran Portugis yang lebih lama.",
      ),
      step(
        "1521 M",
        "Tidore",
        "Pertemuan di Tidore",
        "Armada ekspedisi Magellan mencapai Tidore setelah kematian pemimpinnya. Pigafetta mencatat pertukaran barang dengan sultan.",
      ),
      step(
        "1575 M",
        "Baabullah",
        "Portugis meninggalkan benteng",
        "Setelah pembunuhan Sultan Hairun, Sultan Baabullah memimpin tekanan yang memaksa Portugis meninggalkan benteng Ternate.",
      ),
      step(
        "1605 M",
        "Ambon",
        "Pergeseran persaingan",
        "VOC mengambil alih benteng Portugis di Ambon. Persaingan dagang di Maluku kini melibatkan kekuatan baru.",
      ),
    ],
  },
  {
    slug: "gowa-tallo",
    cover: "/4.webp",
    title: "Kesultanan Gowa-Tallo & Perlawanan Sultan Hasanuddin",
    period: "1653 M – 1669 M",
    start: 1653,
    end: 1669,
    era: 3,
    area: "Sulawesi",
    nodes: [
      {
        name: "Gowa-Tallo",
        lon: 119.4,
        lat: -5.19,
        region: "Sulawesi",
        side: "left",
      },
    ],
    summary:
      "Keterbukaan pelabuhan Makassar berbenturan dengan ambisi monopoli VOC dan persaingan politik di Sulawesi Selatan.",
    source: "Perjanjian Bungaya · 1667 M",
    url: "https://repositori.kemendikdasmen.go.id/27052/2/Benteng%20Somba%20Opu%20Sulawesi%20Selatan.pdf",
    note: "Kajian Benteng Somba Opu membantu menempatkan isi Perjanjian Bungaya dalam konteks kota pelabuhan. Kepentingan Bone dan sekutu lokal lain turut membentuk jalannya perang.",
    steps: [
      step(
        "1653 M",
        "Gowa",
        "Sultan Hasanuddin naik takhta",
        "Hasanuddin mewarisi pusat niaga yang menerima pedagang dari berbagai kawasan Asia dan Eropa.",
      ),
      step(
        "1660 M",
        "Makassar",
        "Tekanan atas pelabuhan",
        "VOC mendesak pembatasan pesaing dagang di Makassar. Perjanjian awal gagal mengakhiri ketegangan.",
      ),
      step(
        "1666 M",
        "Bone",
        "Koalisi melawan Gowa",
        "Arung Palakka dari Bone bersekutu dengan VOC. Perlawanan terhadap dominasi Gowa bertemu kepentingan dagang Belanda.",
      ),
      step(
        "1667 M",
        "Bungaya",
        "Perjanjian membatasi niaga",
        "Perjanjian Bungaya memperkuat hak dagang VOC dan membatasi pelayaran Makassar. Konflik segera berlanjut.",
      ),
      step(
        "1669 M",
        "Somba Opu",
        "Jatuhnya pusat kerajaan",
        "Somba Opu jatuh pada Juni 1669. Perubahan politik mendorong sebagian orang Makassar mencari tempat baru di seberang laut.",
        "clash",
      ),
    ],
  },

  {
    slug: "sumpah-pemuda",
    cover: "/5.webp",
    title: "Sumpah Pemuda & Kelahiran Bahasa Persatuan",
    period: "1928 M",
    start: 1928,
    end: 1928,
    era: 4,
    area: "Batavia / Nusantara",
    nodes: [
      {
        name: "Sumpah Pemuda",
        lon: 106.84,
        lat: -6.18,
        region: "Jawa",
        side: "left",
      },
    ],
    summary:
      "Tiga rapat di Batavia mempertemukan organisasi pemuda yang menyepakati satu tanah air, satu bangsa, dan bahasa persatuan.",
    source: "Putusan Kongres Pemuda II · 1928",
    url: "https://repositori.kemendikdasmen.go.id/5835/1/IPS%20SMP%20KELOMPOK%20KOMPETENSI%20F.pdf#page=93",
    note: "Keputusan kongres mengakui peran bahasa Indonesia sebagai bahasa persatuan. Bahasa Melayu telah lama digunakan lintas pelabuhan, dan bahasa daerah tetap hidup berdampingan dengannya.",
    steps: [
      step(
        "1928 M",
        "PPPI",
        "Menghubungkan perkumpulan",
        "Perhimpunan Pelajar-Pelajar Indonesia menggagas kongres bersama perkumpulan pemuda dari berbagai daerah.",
      ),
      step(
        "27 Oktober",
        "KJB",
        "Membicarakan persatuan",
        "Di gedung Katholieke Jongelingen Bond, Muhammad Yamin membahas kaitan sejarah, bahasa, dan persatuan.",
      ),
      step(
        "28 Oktober · Pagi",
        "Bioskop",
        "Pendidikan di rumah dan sekolah",
        "Di Oost-Java Bioscoop, peserta membahas peran keluarga dan sekolah dalam pendidikan anak.",
      ),
      step(
        "28 Oktober · Malam",
        "Kramat 106",
        "Indonesia Raya diperdengarkan",
        "Dalam rapat terakhir di Kramat, W.R. Supratman memainkan Indonesia Raya dengan biola.",
      ),
      step(
        "28 Oktober · Malam",
        "Putusan",
        "Bahasa untuk bangsa bersama",
        "Kongres menyepakati tanah air dan bangsa Indonesia serta menjunjung bahasa Indonesia sebagai bahasa persatuan.",
      ),
    ],
  },
  {
    slug: "yupa-kutai",
    cover: "/yupa.webp",
    title: "Yupa Muara Kaman & Hadiah Mulawarman",
    period: "Sekitar abad IV M",
    start: 301,
    end: 400,
    era: 1,
    area: "Muara Kaman · Kalimantan Timur",
    nodes: [
      {
        name: "Kutai",
        lon: 116.72,
        lat: -0.15,
        region: "Kalimantan",
        side: "left",
      },
    ],
    summary:
      "Siapa yang ingin mengenang pemberian raja? Tujuh tiang bertulis dari tepian Mahakam menghubungkan keluarga Mulawarman dengan para brahmana.",
    source: "Yupa Mulawarman · Muara Kaman",
    url: "https://ejournal.brin.go.id/berkalaarkeologi/article/view/4700",
    note: "Yupa tidak mencantumkan angka tahun. Rentang 301–400 M mewakili perkiraan abad IV berdasarkan bentuk aksara. Lama pemerintahan Mulawarman belum diketahui. Diagram mengikuti cara membaca prasasti. Huruf pada ilustrasi bersifat rekaan.",
    steps: [
      step(
        "Bukti 01",
        "Mahakam",
        "Batu di tepi jalur sungai",
        "Di Muara Kaman, Kalimantan Timur, peneliti mengenali tujuh yupa bertulis. Yupa adalah tiang peringatan upacara.",
      ),
      step(
        "Bukti 02",
        "Aksara",
        "Dua petunjuk untuk membaca",
        "Penulis memakai aksara Pallawa untuk menuliskan bahasa Sanskerta. Bentuk huruf membantu peneliti memperkirakan usia batu.",
      ),
      step(
        "Bukti 03",
        "Silsilah",
        "Tiga generasi dalam teks",
        "Satu yupa menyebut Kudungga, putranya Aswawarman, lalu Mulawarman. Silsilah ini menempatkan raja dalam garis keluarga.",
      ),
      step(
        "Bukti 04",
        "Upacara",
        "Pemberian di Waprakeswara",
        "Prasasti menyebut pemberian 20.000 ekor sapi kepada brahmana. Angka itu berasal dari teks yang memuji kemurahan raja.",
      ),
      step(
        "Bukti 05",
        "Brahmana",
        "Siapa yang mendirikan yupa?",
        "Para brahmana mendirikan yupa untuk mengenang pemberian itu. Penerima hadiah ikut membentuk ingatan tentang raja.",
      ),
    ],
  },
  {
    slug: "prasasti-blanjong",
    cover: "/blanjong.webp",
    title: "Prasasti Blanjong & Dua Aksara Sri Kesari",
    period: "913 M",
    start: 913,
    end: 913,
    era: 1,
    area: "Sanur · Bali",
    nodes: [
      {
        name: "Blanjong",
        lon: 115.25,
        lat: -8.705,
        region: "Bali–Nusa Tenggara",
        side: "bottom",
      },
    ],
    summary:
      "Dua sisi pilar di pesisir Sanur memuat pesan kemenangan Sri Kesari. Perbedaan bahasa dan aksara membuka pertanyaan tentang siapa pembacanya.",
    source: "Prasasti Blanjong · 835 Saka",
    url: "https://pariwisata.denpasarkota.go.id/artikel/prasasti-blanjong",
    note: "Tahun 913 M mengikuti penanggalan Dinas Pariwisata Kota Denpasar. Nama tempat dan gelar dibaca dari sudut pandang istana. Lokasi Gurun dan Swal tidak ditetapkan di peta ini. Ilustrasi pilar tidak mereproduksi pahatan aslinya.",
    steps: [
      step(
        "835 Saka",
        "Sanur",
        "Pilar di pesisir Bali",
        "Di kawasan Pura Blanjong, sebuah pilar batu menyimpan pesan pada dua sisi. Teksnya menyebut bulan Phalguna tahun 835 Saka.",
      ),
      step(
        "Sisi barat laut",
        "Pranagari",
        "Enam baris di satu sisi",
        "Pada sisi barat laut, pemahat memakai aksara Pranagari. Pembaca dapat mengenali bahasa Bali Kuno di sini.",
      ),
      step(
        "Sisi tenggara",
        "Sanskerta",
        "Bahasa dan aksara bertukar",
        "Di sisi lain, pemahat memakai aksara Bali Kuno untuk bahasa Sanskerta. Satu bahasa dapat ditulis dengan beragam aksara.",
      ),
      step(
        "913 M",
        "Sri Kesari",
        "Kemenangan menurut istana",
        "Sri Kesari menyatakan kemenangan atas musuh di Gurun dan Swal. Pilar itu mengabadikan cara penguasa ingin diingat.",
      ),
      step(
        "Tafsir",
        "Pembaca",
        "Untuk siapa pesan itu?",
        "Dua tradisi tulis bertemu di Sanur. Prasasti menunjukkan kepandaian para penulis, tetapi tidak menyebut semua pembacanya.",
      ),
    ],
  },
  {
    slug: "tambora",
    cover: "/tambora.webp",
    title: "Letusan Tambora dalam Kesaksian Raja Sanggar",
    period: "1815 M",
    start: 1815,
    end: 1815,
    era: 3,
    area: "Sumbawa · Nusa Tenggara Barat",
    nodes: [
      {
        name: "Tambora",
        lon: 118,
        lat: -8.25,
        region: "Bali–Nusa Tenggara",
        side: "right",
      },
    ],
    summary:
      "Dari suara yang terdengar sampai Jawa hingga kelaparan di Sumbawa, kesaksian Raja Sanggar membantu menelusuri dampak letusan bagi masyarakat pesisir.",
    source: "Raja Sanggar · Catatan Owen Phillips",
    url: "https://www.gutenberg.org/files/49843/49843-h/49843-h.htm#Footnote_26_26",
    note: "Dalam The History of Java, catatan kaki 26, Thomas Stamford Raffles menghimpun laporan dari beberapa tempat. Owen Phillips menuliskan kesaksian Raja Sanggar di Dompu. Teks Inggris ini telah melalui perantara kolonial.",
    steps: [
      step(
        "5–6 April 1815",
        "Jawa",
        "Suara dari seberang laut",
        "Penduduk di Jawa mendengar dentuman. Di pesisir, orang mengira kapal memerlukan bantuan. Esok paginya abu mulai turun.",
      ),
      step(
        "10 April · Petang",
        "Tambora",
        "Tiga kolom api",
        "Dari sisi Sanggar, sang raja melihat tiga kolom api di dekat puncak. Di atas gunung, ketiganya tampak menyatu.",
      ),
      step(
        "10 April · Malam",
        "Sanggar",
        "Atap rumah terangkat",
        "Batu dan abu berjatuhan. Menurut penuturan raja, angin kencang kemudian merobohkan hampir seluruh rumah di kampungnya.",
      ),
      step(
        "Sesudah letusan",
        "Bima",
        "Pangan menjadi langka",
        "Dalam perjalanan melintasi Bima dan Dompu, Phillips melihat permukiman rusak. Warga yang selamat menghadapi kelaparan.",
      ),
      step(
        "Pertemuan",
        "Dompu",
        "Kesaksian berpindah tangan",
        "Raja Sanggar menemui Phillips di Dompu. Phillips menyerahkan beras dan mencatat kisah sang raja dalam laporannya.",
      ),
    ],
  },
  {
    slug: "koreri-biak",
    cover: "/koreri.webp",
    title: "Angganitha & Gerakan Koreri di Kepulauan Biak",
    period: "1938 M – 1942 M",
    start: 1938,
    end: 1942,
    era: 4,
    area: "Sowek, Supiori · Papua",
    nodes: [
      {
        name: "Koreri",
        lon: 135.5,
        lat: -0.82,
        region: "Papua",
        side: "right",
      },
    ],
    summary:
      "Dari pulau kecil di lepas pantai Sowek, Angganitha menghimpun pengikut yang mengharapkan pembaruan hidup. Pergantian kekuasaan mengubah arah gerakan mereka.",
    source: "F.C. Kamma · Koreri, bab VIII",
    url: "https://papuaerfgoed.org/sites/default/files/collectie/files/2003-10/Kamma%201972_koreri.pdf#page=179",
    related: [
      {
        source: "J.R. Mansoben · Sistem Politik Tradisional di Irian Jaya",
        url: "https://www.papuaheritage.org/sites/default/files/collectie/files/2004-01/Mansoben_1995_Sistem.pdf#page=309",
      },
    ],
    note: "Bab ini mengikuti Angganitha hingga pemindahannya pada 1942. Gerakan berlanjut sesudahnya. F.C. Kamma, seorang misionaris, menghimpun kesaksian dan laporan tentang Koreri. J.R. Mansoben membahas peran konor dalam kepemimpinan setempat. Penanda menunjukkan pesisir Sowek.",
    steps: [
      step(
        "1938 M",
        "Insumbabi",
        "Harapan akan Koreri",
        "Di Insumbabi, dekat Sowek, pengikut Angganitha memaknai kesembuhannya sebagai pertanda datangnya Koreri, masa pembaruan hidup.",
      ),
      step(
        "1938–1941",
        "Konor",
        "Seorang perempuan memimpin",
        "Pengikut mengakui Angganitha sebagai konor, pembawa pesan tentang Koreri. Ia mengajak mereka menempuh jalan damai.",
      ),
      step(
        "Akhir 1941",
        "Sowek",
        "Kembali ke pesisir",
        "Setelah penahanan oleh pemerintah kolonial Belanda, Angganitha kembali ke Sowek. Penolakan terhadap pemerintah makin terbuka.",
      ),
      step(
        "8 Mei 1942",
        "Bosnik",
        "Penahanan di Biak",
        "Angganitha kembali ditangkap dan dibawa ke Bosnik. Beberapa hari kemudian, armada Jepang tampak di lepas pantai.",
      ),
      step(
        "29 Juni 1942",
        "Manokwari",
        "Perahu dari kampung",
        "Pengikut datang dengan perahu untuk menjemput Angganitha. Kapal Jepang justru membawanya ke Manokwari.",
      ),
    ],
  },
];
export const chapters = archive.sort((a, b) => a.start - b.start);
export const context: Record<Region, [string, string, string, string, string]> =
  {
    Sumatera: [
      "Gua Harimau",
      "Sriwijaya",
      "Samudera Pasai",
      "Perang Aceh",
      "Jong Sumatranen Bond dan PDRI",
    ],
    Jawa: [
      "Sangiran",
      "Majapahit",
      "Kesultanan Banten",
      "Perang Jawa",
      "Kongres Pemuda II hingga KMB",
    ],
    Kalimantan: [
      "Karst Sangkulirang",
      "Yupa Kutai",
      "Kesultanan Banjar",
      "Perang Banjar",
      "Proklamasi 17 Mei di Kandangan",
    ],
    Sulawesi: [
      "Karst Maros-Pangkep",
      "Tradisi megalitik Lembah Bada",
      "Gowa-Tallo",
      "Perang Makassar",
      "Jong Celebes",
    ],
    "Bali–Nusa Tenggara": [
      "Liang Bua",
      "Prasasti Blanjong",
      "Perdagangan cendana Timor",
      "Letusan Tambora dan Puputan Badung",
      "Puputan Margarana",
    ],
    Maluku: [
      "Gua Golo, Gebe",
      "Perdagangan cengkih",
      "Ternate dan Tidore",
      "Perlawanan Pattimura",
      "Jong Ambon",
    ],
    Papua: [
      "Hunian Gua Kria",
      "Pertukaran burung cenderawasih",
      "Jejaring Tidore dan Raja Ampat",
      "Ekspedisi Belanda ke Teluk Triton",
      "Gerakan Koreri dan interniran Boven Digoel",
    ],
  };
export const references = [
  [
    "Maros · Aubert dkk., Nature (2014)",
    "https://www.nature.com/articles/nature13422",
  ],
  [
    "Maluku · Sejarah Kebudayaan Maluku",
    "https://repositori.kemendikdasmen.go.id/7513/1/SEJARAH%20KEBUDAYAAAN%20MALUKU.pdf#page=49",
  ],
  [
    "Sejarah Nasional Indonesia · Jilid 1 untuk SMA",
    "https://repositori.kemendikdasmen.go.id/24847/1/SEJARAH%20NASIONAL%20INDONESIA%20JILID%201%20_UNTUK%20SMA.pdf",
  ],
  [
    "Indonesia Raya · Portal Indonesia",
    "https://indonesia.go.id/profile/konstitusi",
  ],
];
export function yearText(y: number) {
  return y < 0 ? (-y).toLocaleString("id-ID") + " SM" : y + " M";
}
export const routes = [
  {
    start: 683,
    end: 1500,
    d: "M104 0 Q165 18 203 82 T283 131 Q310 137 312 181 Q316 222 385 225 T448 276",
  },
  {
    start: 1200,
    end: 1750,
    d: "M199 77 Q260 148 289 133 Q330 113 339 204 Q358 227 410 218 T588 244 Q598 299 715 289 Q811 254 806 219 T748 125",
  },
  {
    start: 1486,
    end: 1750,
    d: "M748 125 Q749 181 804 218 Q871 207 839 153 M748 125 Q686 51 599 87 Q580 92 561 156 Q526 232 588 244",
  },
  {
    start: 1600,
    end: 1908,
    d: "M173 379 Q235 311 301 257 Q347 209 399 211 T588 244 Q701 348 804 218",
  },
];
