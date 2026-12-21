import { referencesById } from "./evidence";
const links = {
  ...referencesById,
  musi: [
    "Western Australian Museum · Ceramics from the Musi River",
    "https://museum.wa.gov.au/maritime-archaeology-db/sites/default/files/no._22_ceramics_from_the_musi_river_palembangsmall.pdf#page=20",
  ],
  paregreg: [
    "Kajian situs kota Majapahit · Paregreg",
    "https://repositori.kemendikdasmen.go.id/28164/2/UPAYA%20PELESTARIAN%20SITUS%20KOTA%20KERAJAAN%20MAJAPAHIT.pdf#page=13",
  ],
  city: [
    "Kajian Majapahit · Ranawijaya",
    "https://repositori.kemendikdasmen.go.id/2054/1/Buku%20Majapahit2.pdf#page=209",
  ],
  jambi: [
    "Sejarah Kabupaten Bengkalis · Sriwijaya",
    "https://repositori.kemendikdasmen.go.id/27462/1/SEJARAH%20KABUPATEN%20BENGKALIS%20DAN%20PERKEMBANGANNYA.pdf#page=19",
  ],
} as const;
export type Milestone = {
  year: number;
  date: string;
  title: string;
  body: string;
  source: readonly [string, string];
};
function event(
  year: number,
  date: string,
  title: string,
  body: string,
  key: keyof typeof links,
): Milestone {
  return { year, date, title, body, source: links[key] };
}
export const kingdoms = [
  {
    slug: "sriwijaya",
    name: "Sriwijaya",
    span: "Abad VII–XIII",
    intro:
      "Kekuatan Sriwijaya terletak pada hubungan antara sungai, pelabuhan, dan pelayaran jarak jauh. Ketika hubungan itu berubah, pusat kegiatan ikut bergeser. Karena itu, sejarah kedatuan ini lebih mudah dilacak lewat rangkaian jejak daripada satu tanggal keruntuhan.",
    events: [
      event(
        683,
        "683",
        "Perjalanan yang dicatat di batu",
        "Prasasti Kedukan Bukit di sekitar Palembang mencatat perjalanan suci Dapunta Hyang beserta rombongannya. Ini salah satu bukti awal kekuasaan Sriwijaya. Tanggal perjalanan belum tentu sama dengan tanggal berdirinya kedatuan.",
        "buk",
      ),
      event(
        684,
        "684–686",
        "Taman dan ikrar kesetiaan",
        "Prasasti Talang Tuo mengenang pendirian taman untuk kesejahteraan makhluk hidup. Dua tahun kemudian, Prasasti Kota Kapur di Bangka memperingatkan mereka yang membangkang. Keduanya menunjukkan cara penguasa membangun hubungan dengan penduduk.",
        "kap",
      ),
      event(
        800,
        "Abad VIII–X",
        "Sungai Musi dan pelayaran Asia",
        "Kapal membawa barang ke pesisir dan perahu meneruskannya ke pedalaman. Keramik dari Sungai Musi membantu peneliti menelusuri hubungan Palembang dengan pasar di luar Sumatera. Benda dagang memperlihatkan kontak, tetapi tidak menentukan batas wilayah.",
        "musi",
      ),
      event(
        1025,
        "1025",
        "Serangan Cola menguji jaringan",
        "Prasasti di India selatan mencatat serangan Rajendra Cola I terhadap pelabuhan di Asia Tenggara. Catatan kemenangan itu memperlihatkan arti ekonomi pelabuhan. Jejak kegiatan setelah serangan membuat 1025 sulit dipakai sebagai tanggal runtuhnya Sriwijaya.",
        "col",
      ),
      event(
        1201,
        "Abad XII–XIII",
        "Pusat niaga berubah",
        "Salah satu rekonstruksi menempatkan pergeseran pusat Sriwijaya dari Palembang ke Jambi. Waktu dan bentuk peralihan itu masih memerlukan pembandingan sumber.",
        "jambi",
      ),
    ],
  },
  {
    slug: "kediri",
    name: "Kediri",
    span: "±1042–1222",
    intro:
      "Kediri atau Panjalu tumbuh di lembah Brantas. Prasasti memperlihatkan hubungan raja dengan desa, sedangkan puisi istana menunjukkan bagaimana kerajaan ingin dikenang. Kedua jenis bukti memberi gambaran berbeda tentang masa Jayabhaya.",
    events: [
      event(
        1042,
        "Sekitar 1042",
        "Dua pusat kuasa di Jawa Timur",
        "Kisah pembagian kerajaan Airlangga menjelaskan asal persaingan Panjalu dan Janggala. Penanggalan pembagian dan urutan raja awal masih menyisakan persoalan. Prasasti dari abad berikutnya memberi pijakan yang lebih jelas.",
        "pan",
      ),
      event(
        1117,
        "1117",
        "Anugerah Bameswara",
        "Prasasti Pandlegan mencatat hubungan Bameswara dengan sebuah desa. Keputusan istana yang dipahat di batu memberi petunjuk tentang hak penduduk dan jasa yang dihargai raja.",
        "pand",
      ),
      event(
        1135,
        "1135",
        "Panjalu menguat",
        "Prasasti Hantang memperingati dukungan warga kepada Jayabhaya. Ungkapan kemenangan Panjalu menghubungkan keberhasilan istana dengan kesetiaan masyarakat di luar ibu kota.",
        "han",
      ),
      event(
        1157,
        "1157",
        "Bharatayuddha di lingkungan istana",
        "Mpu Sedah dan Mpu Panuluh mengolah kisah perang keluarga dalam Mahabharata menjadi kakawin Jawa Kuno. Karya sastra ini menunjukkan dukungan istana terhadap para pujangga. Tokoh-tokohnya tidak dapat langsung disamakan dengan penguasa sejarah.",
        "bhar",
      ),
      event(
        1222,
        "1222",
        "Kertajaya kalah di Ganter",
        "Kemenangan Ken Angrok menggeser pusat kuasa ke Tumapel, yang kemudian dikenal sebagai Singhasari. Kekalahan Kertajaya mengakhiri dominasi Kediri, tetapi Daha masih berperan dalam politik Jawa Timur pada masa berikutnya.",
        "ked",
      ),
    ],
  },
  {
    slug: "majapahit",
    name: "Majapahit",
    span: "1293–awal abad XVI",
    intro:
      "Majapahit tumbuh dari krisis politik di Jawa Timur. Pada masa Hayam Wuruk, istana menggambarkan jejaring luas hingga pulau-pulau jauh. Perebutan takhta kemudian memecah pusat kekuasaan. Sumber yang berbeda memberi tanggal akhir yang berbeda pula.",
    events: [
      event(
        1293,
        "1292–1293",
        "Dari runtuhnya Singhasari ke Majapahit",
        "Jayakatwang menjatuhkan Kertanagara pada 1292. Raden Wijaya memanfaatkan kedatangan ekspedisi Yuan untuk mengalahkan Jayakatwang, lalu berbalik melawan pasukan Yuan. Pada 1293 ia tampil sebagai raja dengan gelar Kertarajasa Jayawardhana.",
        "wij",
      ),
      event(
        1336,
        "Sekitar 1336",
        "Gajah Mada dan janji Palapa",
        "Pararaton mengaitkan pengangkatan Gajah Mada sebagai mahapatih dengan janji menundukkan sejumlah wilayah. Naskah disusun setelah peristiwa itu. Penanggalan dan makna kata palapa masih ditafsirkan oleh sejarawan.",
        "palapa",
      ),
      event(
        1350,
        "1350–1389",
        "Hayam Wuruk dan puncak pengaruh",
        "Pada 1365, Mpu Prapañca menyelesaikan Deśawarṇana atau Nāgarakṛtāgama. Daftar tempat di dalamnya membentang jauh melampaui Jawa. Hubungan istana dengan masing-masing tempat dapat berupa hubungan diplomatik, upeti, atau ikatan dagang.",
        "nag",
      ),
      event(
        1406,
        "1389–1406",
        "Perebutan takhta dan Paregreg",
        "Setelah Hayam Wuruk wafat, persaingan keluarga istana menguat. Konflik antara Wikramawardhana dan Bhre Wirabhumi berakhir pada 1406 dengan kekalahan istana timur. Kemenangan satu pihak tidak menghapus persoalan suksesi.",
        "paregreg",
      ),
      event(
        1478,
        "1478",
        "Mengapa tahun ini sering disebut?",
        "Tradisi penulisan sejarah Jawa mengaitkan 1478 dengan berakhirnya Majapahit. Pergantian kekuasaan yang melibatkan Bhre Kertabhumi memang penting. Namun, bukti sesudah tahun itu menyulitkan pembacaan 1478 sebagai akhir seluruh kekuasaan Majapahit.",
        "dem",
      ),
      event(
        1486,
        "1486",
        "Bukti dari masa Ranawijaya",
        "Prasasti dari masa Girindrawardhana Dyah Ranawijaya masih mencatat kewenangan kerajaan. Prasasti itu membantu membedakan jatuhnya seorang penguasa dari hilangnya lembaga dan gelar kerajaan.",
        "city",
      ),
      event(
        1527,
        "Awal abad XVI",
        "Dari istana pedalaman ke kota pesisir",
        "Pengaruh Demak dan pusat-pusat pesisir bertambah. Sebagian rekonstruksi memakai 1527 sebagai batas akhir pemerintahan penerus Majapahit. Catatan perjalanan dan tradisi lokal berbeda, sehingga tahun itu lebih tepat dibaca sebagai salah satu tafsir.",
        "dem",
      ),
    ],
  },
];
