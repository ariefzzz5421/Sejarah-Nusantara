// Years refer to the publication or catalogue entry, never the event.
// An empty year means that the edition date has not been established.
type Edition = readonly [
  author: string,
  title: string,
  year: string,
  kind: string,
];
const editions = {
  mar: [
    "Aubert dkk.",
    "Pleistocene cave art from Sulawesi, Indonesia",
    "2014",
    "Artikel penelitian",
  ],
  kar: [
    "Oktaviana dkk.",
    "Narrative cave art in Indonesia by 51,200 years ago",
    "2024",
    "Artikel penelitian",
  ],
  bor: [
    "Aubert dkk.",
    "Palaeolithic cave art in Borneo",
    "2018",
    "Artikel penelitian",
  ],
  mun: [
    "Oktaviana dkk.",
    "Rock art from at least 67,800 years ago in Sulawesi",
    "2026",
    "Artikel penelitian",
  ],
  yu: [
    "AMERTA",
    "Waprakeswara, Tempat Bersaji Pemeluk Agama Weda?",
    "1989",
    "Kajian prasasti",
  ],
  kut: [
    "Depdikbud",
    "Album Peninggalan Sejarah dan Purbakala",
    "1991",
    "Katalog",
  ],
  buk: [
    "Balai Arkeologi Medan",
    "Sangkhakala XIII, No. 25",
    "2010",
    "Kajian dan alih aksara",
  ],
  tal: [
    "Kemendikbud",
    "Sriwijaya, bagian Prasasti Talang Tuo",
    "",
    "Buku pengantar",
  ],
  kap: [
    "Tim Ekspedisi Sriwijaya",
    "Ekspedisi Sriwijaya, Mencari Jalur yang Hilang",
    "",
    "Kajian arkeologi",
  ],
  kal: ["Direktorat SMA", "Modul Sejarah XI KD 3.1", "2020", "Buku ajar"],
  col: [
    "Direktorat SMA",
    "Modul Sejarah Indonesia X KD 3.6",
    "2020",
    "Buku ajar",
  ],
  dam: [
    "Pemkot Denpasar",
    "Pengingat Peninggalan Cagar Budaya, 1110 Tahun Prasasti Blanjong",
    "2024",
    "Berita pemerintah",
  ],
  den: [
    "Pemkot Denpasar",
    "Pokok Pikiran Kebudayaan Daerah Kota Denpasar",
    "2018",
    "Inventaris",
  ],
  san: ["Dispar Denpasar", "Prasasti Blanjong", "2020", "Petikan terjemahan"],
  pan: [
    "Dwi Ari Listiyani",
    "Sejarah 2 untuk SMA/MA Kelas XI Bahasa",
    "2009",
    "Buku ajar",
  ],
  pand: [
    "Pemkot Kediri",
    "Pameran Keris Nasional dan riwayat Bameswara",
    "2019",
    "Berita",
  ],
  han: [
    "Aang Pambudi Nugroho",
    "Penelusuran Beberapa Prasasti Pandan, Berkala Arkeologi 35(1)",
    "2015",
    "Kajian prasasti",
  ],
  bhar: [
    "Kustri Sumiyardana",
    "Swaratama edisi 12, Serat Bratayuda",
    "2019",
    "Kajian sastra",
  ],
  ked: [
    "Pemkot Kediri",
    "Silsilah Raja-Raja Kerajaan Kediri dan Asal Usulnya",
    "2020",
    "Artikel sejarah",
  ],
  wij: [
    "Direktorat Peninggalan Purbakala",
    "Konsep Pelestarian Kawasan Trowulan",
    "2009",
    "Kajian situs",
  ],
  palapa: ["Dikti", "Pendidikan Kewarganegaraan", "2024", "Buku ajar"],
  cang: [
    "Inajati Andrisijanti (ed.)",
    "Majapahit, Batas Kota dan Jejak Kejayaan di Luar Kota",
    "2014",
    "Kajian arkeologi",
  ],
  nag: [
    "ANRI",
    "Nagarakretagama, Memory of the World",
    "2013",
    "Katalog naskah",
  ],
  dem: [
    "Pemerintah Kabupaten Demak",
    "Sejarah dan Hari Jadi Demak",
    "1991",
    "Kajian sejarah",
  ],
  rem: [
    "Depdikbud",
    "Sejarah Perekonomian Indonesia",
    "1996",
    "Kajian sejarah",
  ],
  tid: [
    "M. Amin Faroek dan Ryan M Khamary",
    "Antologi Cerita Rakyat Tidore, Hikayat Jojau",
    "2021",
    "Antologi dan kutipan perjalanan",
  ],
  baa: ["Pemkot Ternate", "Makam Sultan Baabullah", "", "Riwayat situs"],
  amb: ["Depdikbud", "Sejarah Kebudayaan Maluku", "1999", "Kajian sejarah"],
  gow: [
    "H. Sitti Aminah Pabittei dkk.",
    "Benteng Somba Opu Sulawesi Selatan",
    "1995",
    "Kajian situs",
  ],
  raf: [
    "Thomas Stamford Raffles",
    "The History of Java, edisi kedua, catatan 26",
    "1830",
    "Laporan dan kesaksian tidak langsung",
  ],
  kon: [
    "Museum Sumpah Pemuda",
    "Sejarah Sumpah Pemuda",
    "",
    "Riwayat museum dan salinan putusan",
  ],
  kor: [
    "F.C. Kamma",
    "Koreri, Messianic Movements in the Biak-Numfor Culture Area",
    "1972",
    "Monografi etnografi",
  ],
  pro: ["Kemendikbud", "Sejarah Indonesia XI KD 3.6", "", "Buku ajar"],
  set: [
    "Sekretariat Negara",
    "Membuka Catatan Sejarah, Detik-Detik Proklamasi 17 Agustus 1945",
    "2019",
    "Riwayat pemerintah",
  ],
  sur: [
    "Direktorat SMA",
    "Modul Sejarah Indonesia XI KD 3.10",
    "2020",
    "Buku ajar",
  ],
  mal: ["Pemkot Surabaya", "Gedung Internatio", "", "Inventaris cagar budaya"],
  har: [
    "Pemprov Banten",
    "Sejarah Hari Pahlawan",
    "2021",
    "Riwayat peringatan",
  ],
  bal: ["Pusat Perbukuan", "Ilmu Pengetahuan Sosial Kelas IX", "", "Buku ajar"],
  surat: [
    "IDN Times Bali",
    "Kisah Surat Sakti Pahlawan Ngurah Rai",
    "2021",
    "Salinan surat dalam pers",
  ],
  nis: [
    "Kecamatan Marga",
    "Profil Kecamatan Marga",
    "2023",
    "Inventaris pemerintah",
  ],
  bi: [
    "Arlyana Abubakar dkk.",
    "Oedjan Mas di Bumi Sriwijaya, Bank Indonesia dan Heritage di Sumatra Selatan",
    "2020",
    "Kajian sejarah",
  ],
  pd: [
    "ANRI",
    "Majalah Arsip edisi 67",
    "2015",
    "Artikel dengan kutipan telegram",
  ],
  rad: [
    "Kemendikbud",
    "Sumpur Kudus dalam Perjalanan Sejarah Minangkabau",
    "",
    "Kajian sejarah lisan dan memoar",
  ],
  hul: [
    "Juniar Purba, Dana Listiana dan Yusri Darmadi",
    "Penguatan dan Pelemahan Persatuan Bangsa, Media dan Tokoh di Kalimantan Selatan",
    "",
    "Kajian sejarah",
  ],
  ni: [
    "Depbudpar",
    "Sejarah Pemerintahan Kabupaten Hulu Sungai Selatan",
    "2006",
    "Sejarah daerah",
  ],
  roe: ["Kemhan", "Buku Materi Ujian Dinas bagi PNS", "", "Buku ajar"],
  kmb: ["Tashadi dkk.", "Gedung Agung Yogyakarta", "1985", "Kajian sejarah"],
  un: [
    "PBB",
    "United Nations Treaty Series 69, Piagam Penyerahan Kedaulatan",
    "1950",
    "Dokumen perjanjian",
  ],
} as const satisfies Record<string, Edition>;
export const referencesById = {
  mar: ["Nature · Maros 2014", "https://www.nature.com/articles/nature13422"],
  kar: [
    "Nature · Karampuang 2024",
    "https://www.nature.com/articles/s41586-024-07541-7",
  ],
  bor: [
    "Nature · Borneo 2018",
    "https://www.nature.com/articles/s41586-018-0679-9",
  ],
  mun: [
    "Nature · Muna 2026",
    "https://www.nature.com/articles/s41586-025-09968-y",
  ],
  yu: [
    "AMERTA · Yūpa",
    "https://ejournal.brin.go.id/amerta/article/download/15149/11648",
  ],
  kut: [
    "Album Peninggalan · Kutai",
    "https://repositori.kemendikdasmen.go.id/7690/1/ALBUM%20PENINGGALAN%20SEJARAH%20DAN%20PURBAKALA.pdf#page=35",
  ],
  buk: [
    "Sangkhakala · Kedukan Bukit",
    "https://repositori.kemendikdasmen.go.id/7134/1/Sangkhakala%20Vol.%20XIII%20No.%2025-2010.pdf#page=61",
  ],
  tal: [
    "Sriwijaya · Talang Tuo",
    "https://repositori.kemendikdasmen.go.id/11873/1/RP_SRIWIJAYA.pdf#page=18",
  ],
  kap: [
    "Ekspedisi Sriwijaya",
    "https://repositori.kemendikdasmen.go.id/8112/1/Ekspedisi%20Sriwijaya%20Mencari%20Jalur%20yang%20Hilang.pdf#page=16",
  ],
  kal: [
    "Direktorat SMA · Sriwijaya",
    "https://repositori.kemendikdasmen.go.id/21710/1/XI_Sejarah_KD-3.1_Final.pdf#page=11",
  ],
  col: [
    "Direktorat SMA · Prasasti India",
    "https://repositori.kemendikdasmen.go.id/21612/1/X_Sejarah-Indonesia_KD-3.6_Final.pdf#page=34",
  ],
  dam: [
    "Pemkot Denpasar · Jaya Stambha",
    "https://denpasarkota.go.id/berita/pengingat-peninggalan-cagar-budaya-1110-tahun-prasasti-blanjong-pemkot-denpasar-apresiasi-kegiatan-jaya-stambha",
  ],
  den: [
    "PPKD Denpasar · 2018",
    "https://kebudayaan.denpasarkota.go.id/public/uploads/download/download_241410041049_pokok-pikiran-kebudayaan-daerah-ppkd-kota-denpasar-tahun-2018.pdf#page=64",
  ],
  san: [
    "Dispar Denpasar · Blanjong",
    "https://pariwisata.denpasarkota.go.id/artikel/prasasti-blanjong",
  ],
  pan: [
    "Sejarah XI · Airlangga",
    "https://api.pintar.pdk.jatengprov.go.id/storage/uploads/users/kontributor_bptikp/materi/SMA_BSE/kelas11bhs_sej_dwi.pdf#page=21",
  ],
  pand: [
    "Pemkot Kediri · Pandlegan",
    "https://www.kedirikota.go.id/p/dalamberita/3748/paguyuban-tosan-aji-dan-keris-panji-joyoboyo-kediri-kembali-gelar-pameran-keris-nasioal-ini-jadwal-d",
  ],
  han: [
    "Nugroho · Fragmen Prasasti Pandan",
    "https://repositori.kemendikdasmen.go.id/9843/1/05%20VOL.35%20NO.1%20MEI%202015%20AANG%20PAMBUDI%20NUGROHO%20PENELUSURAN%20BEBERAPA%20FRAGMEN%20PRASASTI%20PANDAN%20DI%20RUMAH%20PENDUDUK%20%28DESA%20PANDANKRAJAN%2C%20KECAMATAN%20KEMLAGI%2C%20KABUPATEN%20MOJOKERTO%29.pdf#page=12",
  ],
  bhar: [
    "Sumiyardana · Serat Bratayuda",
    "https://repositori.kemendikdasmen.go.id/34896/1/eca3ac820309f23da1d7086792cdfd4b.pdf#page=5",
  ],
  ked: [
    "Pemkot Kediri · Silsilah",
    "https://www.kedirikota.go.id/p/dalamberita/6351/silsilah-raja-raja-kerajaan-kediri-dan-asal-usulnya",
  ],
  wij: [
    "Kajian kawasan Trowulan",
    "https://repositori.kemendikdasmen.go.id/24540/1/KONSEP%20PELESTARIAN%20KAWASAN%20TROWULAN.pdf#page=12",
  ],
  palapa: [
    "Buku ajar · Kewarganegaraan",
    "https://lldikti15.kemdiktisaintek.go.id/wp-content/uploads/2024/10/Buku-Ajar-MKWK-Pendidikan-Kewarganegaraan-2024.pdf#page=167",
  ],
  cang: [
    "Kajian Majapahit · Canggu",
    "https://repositori.kemendikdasmen.go.id/2054/1/Buku%20Majapahit2.pdf#page=33",
  ],
  nag: [
    "ANRI · Nagarakretagama",
    "https://mow.anri.go.id/warisan-dokumenter/dunia/detail/nagarakretagama-a-complete-description-of-majapahit-life-and-government-in-the-14th-century",
  ],
  dem: [
    "Kajian Hari Jadi Demak",
    "https://jdih.demakkab.go.id/storage/unduhan/sejarah-dan-hari-jadi-1991.pdf#page=35",
  ],
  rem: [
    "Sejarah Perekonomian Indonesia",
    "https://repositori.kemendikdasmen.go.id/12964/1/Sejarah%20perekonomian%20indonesia.pdf#page=43",
  ],
  tid: [
    "Antologi Tidore · Hikayat Jojau",
    "https://repositori.kemendikdasmen.go.id/33109/1/Buku%203_Antologi%20Cerita%20Rakyat%20Tidore%20Hikayat%20Jojau.pdf",
  ],
  baa: [
    "Pemkot Ternate · Baabullah",
    "https://wonderful.ternatekota.go.id/destinasi/makam-sultan-baabullah-sang-penguasa-72-pulau",
  ],
  amb: [
    "Sejarah Kebudayaan Maluku",
    "https://repositori.kemendikdasmen.go.id/7513/1/SEJARAH%20KEBUDAYAAAN%20MALUKU.pdf#page=82",
  ],
  gow: [
    "Kajian Benteng Somba Opu",
    "https://repositori.kemendikdasmen.go.id/27052/2/Benteng%20Somba%20Opu%20Sulawesi%20Selatan.pdf",
  ],
  raf: [
    "Raffles · Catatan 26",
    "https://www.gutenberg.org/files/49843/49843-h/49843-h.htm#Footnote_26_26",
  ],
  kon: [
    "Museum Sumpah Pemuda",
    "https://muspada.kemenbud.go.id/sejarah-sumpah-pemuda/",
  ],
  kor: [
    "Kamma · Koreri",
    "https://papuaerfgoed.org/sites/default/files/collectie/files/2003-10/Kamma%201972_koreri.pdf",
  ],
  pro: [
    "Modul sejarah · Proklamasi",
    "https://repositori.kemendikdasmen.go.id/20225/1/Kelas%20XI_Sejarah%20Indonesia_KD%203.6.pdf#page=57",
  ],
  set: [
    "Setneg · Proklamasi",
    "https://www.setneg.go.id/baca/index/membuka_catatan_sejarah_detik_detik_proklamasi_17_agustus_1945",
  ],
  sur: [
    "Direktorat SMA · Revolusi",
    "https://repositori.kemendikdasmen.go.id/21976/1/XI_Sejarah-Indonesia_KD-3.10_Final.pdf#page=9",
  ],
  mal: [
    "Pemkot Surabaya · Internatio",
    "https://disbudporapar.surabaya.go.id/adinda/portaldata/cagarbudaya/detail/gedung-internatio",
  ],
  har: [
    "Pemprov Banten · Hari Pahlawan",
    "https://biropemotda.bantenprov.go.id/berita/sejarah-hari-pahlawan-2099",
  ],
  bal: [
    "IPS IX · Margarana",
    "https://api.pintar.pdk.jatengprov.go.id/storage/uploads/users/kontributor_bptikp/materi/SMP_BSE/kelas09_ips_sanusi.pdf#page=59",
  ],
  surat: [
    "IDN Times Bali · Surat Sakti",
    "https://bali.idntimes.com/news/bali/kisah-surat-sakti-pahlawan-ngurah-rai-00-gnww6-m9bf77",
  ],
  nis: [
    "Profil Kecamatan Marga",
    "https://marga.tabanankab.go.id/wp-content/uploads/2025/06/Profil-Marga.pdf#page=11",
  ],
  bi: [
    "Sejarah KPwBI Palembang",
    "https://repository.unsri.ac.id/110125/1/4%20Buku%20Dedi%20Irwanto%20Oedjan%20Mas%20di%20Bumi%20Sriwijaya%20Sejarah_KPwBI_Palembang.pdf#page=185",
  ],
  pd: [
    "ANRI · PDRI",
    "https://jdih.anri.go.id/storage/artikel-hukums/February2024/JaDuUNmhOZ8suTzsIh0r.pdf#page=3",
  ],
  rad: [
    "Sumpur Kudus · Sejarah Minangkabau",
    "https://repositori.kemendikdasmen.go.id/10763/1/sumpur%20kudus.pdf#page=139",
  ],
  hul: [
    "Purba dkk. · Kalimantan Selatan",
    "https://repositori.kemendikdasmen.go.id/30971/1/Penguatan%20dan%20Pelemahan%20Persatuan%20Bangsa.pdf#page=78",
  ],
  ni: [
    "Sejarah Hulu Sungai Selatan",
    "https://repositori.kemendikdasmen.go.id/30155/1/SEJARAH%20PEMERINTAHAN%20KAB%20HULU%20SUNGAI%20SELATAN%20PROF%20KALSEL.pdf#page=38",
  ],
  roe: [
    "Modul Kemhan · Diplomasi",
    "https://www.kemhan.go.id/ropeg/wp-content/uploads/2018/09/Modul_Udin_KPPI_2018.pdf#page=475",
  ],
  kmb: [
    "Gedung Agung Yogyakarta",
    "https://repositori.kemendikdasmen.go.id/10558/1/GEDUNG%20AGUNG%20YOGYAKARTA_1985.pdf#page=73",
  ],
  un: [
    "PBB · UNTS 69",
    "https://treaties.un.org/doc/Publication/UNTS/Volume%2069/v69.pdf",
  ],
} as const satisfies Record<keyof typeof editions, readonly [string, string]>;

// PDF fragments count viewer pages, including covers.
function cite(key: keyof typeof editions, locator: string, page?: number) {
  const [label, link] = referencesById[key];
  const [author, title, year, kind] = editions[key];
  const url = page ? link.split("#")[0] + "#page=" + page : link;
  const pdf = url.split("#page=")[1];
  const detail = [author, title, year, kind, pdf && "PDF hlm. " + pdf, locator]
    .filter(Boolean)
    .join(" · ");
  return { label, url, detail };
}
type Citation = ReturnType<typeof cite>;
export const evidence: Record<
  string,
  [Citation, Citation, Citation, Citation, Citation]
> = {
  "lukisan-gua": [
    cite("mar", "Aubert dkk. (2014) · survei gua karst Sulawesi Selatan"),
    cite("mar", "Aubert dkk. (2014) · umur minimum cap tangan Leang Timpuseng"),
    cite(
      "kar",
      "Oktaviana dkk. (2024) · penanggalan lapisan karbonat Leang Karampuang",
    ),
    cite("bor", "Aubert dkk. (2018) · satwa di Lubang Jeriji Saléh"),
    cite("mun", "Oktaviana dkk. (2026) · cap tangan Liang Metanduno"),
  ],
  "yupa-kutai": [
    cite("yu", "Kajian epigrafi · tujuh yupa dari Muara Kaman", 1),
    cite(
      "kut",
      "Katalog arkeologi · entri Prasasti Mulawarman, bahasa dan aksara",
    ),
    cite("kut", "Katalog arkeologi · silsilah tiga generasi"),
    cite("yu", "Pembacaan prasasti · hadiah ternak kepada brahmana", 2),
    cite("kut", "Katalog arkeologi · peran brahmana dalam pendirian yupa"),
  ],
  sriwijaya: [
    cite("buk", "Kajian epigrafi · pembacaan Kedukan Bukit, 605 Śaka"),
    cite("tal", "Ulasan prasasti · Talang Tuo dan taman Śrīksetra"),
    cite("kap", "Riwayat Bangka · inskripsi Kota Kapur, 686 M"),
    cite("kal", "Modul XI KD 3.1 · I Tsing dan persinggahan enam bulan"),
    cite("col", "Modul X KD 3.6 · serangan Cola tahun 1025"),
  ],
  "prasasti-blanjong": [
    cite("dam", "Pemkot Denpasar · konversi Phalguna 835 Śaka menurut Damais"),
    cite("den", "Inventaris 2018 · aksara dan dua bahasa pada sisi barat laut"),
    cite("den", "Inventaris 2018 · bahasa Sanskerta pada sisi tenggara"),
    cite(
      "san",
      "Dispar Denpasar · petikan teks kemenangan Sri Kesari, memakai konversi 913 M",
    ),
    cite("den", "Inventaris 2018 · perbandingan kedua bidang tulisan"),
  ],
  kediri: [
    cite(
      "pan",
      "Buku ajar Sejarah XI · pengunduran diri Airlangga dan tradisi pembagian kerajaan",
    ),
    cite(
      "pand",
      "Berita Pemkot Kediri · ejaan Padlegan, 1117 M dan status perdikan",
    ),
    cite(
      "han",
      "Hlm. 84 · kutipan Prasasti Hantang 1057 Śaka, kesetiaan penduduk",
    ),
    cite(
      "bhar",
      "Kajian sastra · penanggalan kakawin dan nama kedua penggubah",
    ),
    cite(
      "ked",
      "Artikel Pemkot Kediri · bagian Kertajaya dan pertempuran dekat Ganter",
    ),
  ],
  majapahit: [
    cite(
      "wij",
      "Konsep Pelestarian Kawasan Trowulan · Raden Wijaya dan awal Majapahit",
    ),
    cite(
      "palapa",
      "Buku ajar · konteks pengangkatan Gajah Mada menurut Pararaton",
    ),
    cite(
      "cang",
      "Kajian arkeologi · desa penyeberangan dalam Prasasti Canggu 1358",
    ),
    cite(
      "nag",
      "Inventaris Memory of the World · karya Prapañca dan gambaran pemerintahan",
    ),
    cite(
      "dem",
      "Kajian sejarah daerah · ragam tafsir peralihan Majapahit dan Demak",
    ),
  ],
  "ternate-tidore": [
    cite("rem", "Kajian sejarah ekonomi · perdagangan rempah di kepulauan"),
    cite(
      "tid",
      "Hlm. 108 · Sultan Almansur naik takhta dan Bayanullah menerima Serrão",
      114,
    ),
    cite(
      "tid",
      "Hlm. 109–110 · catatan Pigafetta tentang pemberian hadiah dan uraian pasar Tidore",
      115,
    ),
    cite(
      "baa",
      "Riwayat Sultan Baabullah · pengepungan dan keberangkatan Portugis",
    ),
    cite("amb", "Benteng Portugis di Ambon dan penamaan Casteel Victoria"),
  ],
  "gowa-tallo": [
    cite(
      "gow",
      "Kajian Benteng Somba Opu · persiapan armada ke Maluku, Oktober 1653",
      92,
    ),
    cite("gow", "Kajian Benteng Somba Opu · ekspedisi VOC tahun 1660", 94),
    cite(
      "gow",
      "Kajian Benteng Somba Opu · kampanye Speelman dan peran Arung Palakka",
      99,
    ),
    cite(
      "gow",
      "Kajian Benteng Somba Opu · kesepakatan Bungaya, 18 November 1667",
      102,
    ),
    cite(
      "gow",
      "Kajian Benteng Somba Opu · serangan dan jatuhnya benteng, Juni 1669",
      102,
    ),
  ],
  tambora: [
    cite("raf", "The History of Java (1830) · laporan dari Jawa, 5–6 April"),
    cite(
      "raf",
      "Raffles (1830) · tuturan Raja Sanggar kepada Phillips tentang tiga kolom api",
    ),
    cite(
      "raf",
      "Raffles (1830) · kesaksian Raja Sanggar mengenai angin dan kerusakan",
    ),
    cite(
      "raf",
      "Raffles (1830) · laporan perjalanan Phillips di Bima dan Dompu",
    ),
    cite(
      "raf",
      "Raffles (1830) · pertemuan Phillips dengan Raja Sanggar di Dompu",
    ),
  ],
  "sumpah-pemuda": [
    cite("kon", "Riwayat museum · prakarsa PPPI"),
    cite("kon", "Riwayat museum · rapat pertama, KJB dan uraian Yamin"),
    cite("kon", "Riwayat museum · rapat kedua di Oost-Java Bioscoop"),
    cite("kon", "Riwayat museum · rapat ketiga dan permainan biola Soepratman"),
    cite(
      "kon",
      "Salinan putusan kongres · rumusan ketiga tentang bahasa persatuan",
    ),
  ],
  "koreri-biak": [
    cite(
      "kor",
      "F.C. Kamma (1972), bab VIII · awal fase Supiori sekitar 1938",
      179,
    ),
    cite(
      "kor",
      "F.C. Kamma (1972), bab VIII · peran Angganitha sebagai konor",
      180,
    ),
    cite(
      "kor",
      "F.C. Kamma (1972), bab VIII · penahanan dan kepulangan ke Sowek",
      182,
    ),
    cite(
      "kor",
      "F.C. Kamma (1972), bab VIII · penangkapan 8 Mei diikuti penahanan di Bosnik",
      190,
    ),
    cite(
      "kor",
      "F.C. Kamma (1972), bab VIII · pemindahan 29 Juni ke Manokwari",
      190,
    ),
  ],
  "proklamasi-1945": [
    cite(
      "pro",
      "Modul XI KD 3.6 · berita Jepang menyerah dan desakan Syahrir",
      60,
    ),
    cite("pro", "Modul XI KD 3.6 · jaminan Soebardjo di Rengasdengklok"),
    cite("pro", "Modul XI KD 3.6 · perumusan konsep di rumah Maeda"),
    cite(
      "set",
      "Riwayat Sekretariat Negara · perdebatan penandatangan dan pengetikan",
    ),
    cite(
      "set",
      "Riwayat Sekretariat Negara · pembacaan dan pengibaran bendera",
    ),
  ],
  "surabaya-1945": [
    cite("sur", "Modul XI KD 3.10 · kedatangan pasukan Sekutu"),
    cite("sur", "Modul XI KD 3.10 · bentrokan dan usaha gencatan senjata"),
    cite(
      "mal",
      "Inventaris cagar budaya · Gedung Internatio dan kematian Mallaby",
    ),
    cite(
      "sur",
      "Modul XI KD 3.10 · ultimatum 9 November dan tenggat keesokan paginya",
    ),
    cite("har", "Riwayat peringatan · pertempuran dan Hari Pahlawan"),
  ],
  margarana: [
    cite("bal", "Buku IPS IX · latar konflik antara Belanda dan pejuang Bali"),
    cite(
      "surat",
      "Reproduksi pers · surat Kapten Konig yang menyebut Termeulen",
    ),
    cite(
      "surat",
      "Reproduksi pers · jawaban Ngurah Rai kepada Termeulen, 18 Mei 1946",
    ),
    cite(
      "nis",
      "Profil Kecamatan Marga · Ciung Wanara dan pertempuran 20 November",
    ),
    cite("nis", "Profil Kecamatan Marga · kompleks peringatan Margarana"),
  ],
  "palembang-1947": [
    cite(
      "bi",
      "Oedjan Mas di Bumi Sriwijaya, hlm. 154 · bentrokan dan upaya gencatan akhir Desember",
      184,
    ),
    cite(
      "bi",
      "Oedjan Mas di Bumi Sriwijaya, hlm. 155 · front Ilir dan pusat pertempuran",
    ),
    cite(
      "bi",
      "Oedjan Mas di Bumi Sriwijaya, hlm. 155 · front Ulu, Plaju dan pertempuran sungai",
    ),
    cite(
      "bi",
      "Oedjan Mas di Bumi Sriwijaya, hlm. 156 · uraian hari ketiga, foto tanpa tanggal spesifik",
      186,
    ),
    cite(
      "bi",
      "Oedjan Mas di Bumi Sriwijaya, hlm. 156 · perundingan di Bioskop Elite",
      186,
    ),
  ],
  pdri: [
    cite(
      "pd",
      "Artikel ANRI · serangan dan kutipan telegram mandat 19 Desember",
    ),
    cite("pd", "Artikel ANRI · prakarsa Sjafruddin dan persetujuan T.M. Hasan"),
    cite("pd", "Artikel ANRI · pembentukan PDRI di Halaban, 22 Desember"),
    cite(
      "rad",
      "Hlm. 139–140 · perjalanan pembawa pemancar dari Bidar Alam dalam memoar Umar Said Noor",
    ),
    cite("pd", "Artikel ANRI · penyerahan kembali mandat pada 13 Juli 1949"),
  ],
  "hulu-sungai-1949": [
    cite("hul", "Kajian sejarah, hlm. 69 · rapat pertama Durian Rabung"),
    cite(
      "hul",
      "Kajian sejarah, hlm. 69 · rapat kedua dan pemilihan gubernur tentara",
    ),
    cite("hul", "Kajian sejarah, hlm. 69 · penyusunan naskah di Limau Gampang"),
    cite(
      "hul",
      "Kajian sejarah, hlm. 69 · pembacaan di Mandapai menurut riwayat yang dikutip",
    ),
    cite(
      "ni",
      "Sejarah pemerintahan kabupaten · ingatan setempat tentang Ni’ih",
    ),
  ],
  "kedaulatan-1949": [
    cite("roe", "Modul Kemhan · persetujuan Roem–Royen pada 7 Mei"),
    cite(
      "sur",
      "Modul XI KD 3.10 · Konferensi Antar-Indonesia, lihat juga halaman berikutnya",
      22,
    ),
    cite("sur", "Modul XI KD 3.10 · awal dan penutupan KMB di Den Haag", 23),
    cite(
      "un",
      "Piagam Penyerahan Kedaulatan (1949) · akhir Pasal 2, naskah Indonesia hlm. 13",
      17,
    ),
    cite(
      "kmb",
      "Hlm. 64 · dua upacara tanggal 27 Desember. Untuk tanggal penutupan KMB lihat modul langkah ketiga.",
    ),
  ],
};
