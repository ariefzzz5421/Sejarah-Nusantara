import plates from "./plates.json";
import type { TimelineStep } from "./nusantara";

type Plate = keyof typeof plates;
type Five<T> = [T, T, T, T, T];
// Anchors are in the 480 × 320 plate coordinate system. Callouts use
// independent centers so a nearby site never needs to move to fit its name.
export type Mark = [
  name: string,
  x: number,
  y: number,
  labelX: number,
  labelY: number,
  referenceYear?: string,
];
type Region = {
  plate: Plate;
  name: string;
  marks: Mark[];
  water?: string;
  legend?: [string, number, number];
};
type Sequence = {
  region: Region;
  focus: Five<number>;
  dates: Five<string>;
  sources: Five<string>;
  routes?: Five<string>;
  alternate?: Partial<Record<number, Region>>;
};
const brantas =
  "M278 175 Q308 222 244 264 T164 258 Q139 250 162 209 Q169 192 165 176 T199 151 Q229 153 260 139 Q274 143 285 125 Q283 106 310 102 L319 78 M285 125 Q310 131 338 149";
const east: Region = {
  plate: "brantas",
  name: "Lembah Brantas",
  water: brantas,
  legend: ["Selat Madura", 399, 119],
  marks: [
    ["Daha", 166, 210, 102, 238],
    ["Trowulan", 246, 152, 222, 84],
    ["Canggu", 263, 139, 319, 200, "1358 M"],
  ],
};
const coast: Region = {
  plate: "jawa",
  name: "Pesisir utara Jawa",
  legend: ["Laut Jawa", 243, 77],
  marks: [
    ["Trowulan", 314, 174, 336, 235, "1350 M"],
    ["Demak", 209, 135, 149, 100],
  ],
};
const maritime: Region = {
  plate: "bahari",
  name: "Jejaring maritim",
  legend: ["Laut Jawa", 201, 173],
  marks: [
    ["Jawa", 165, 208, 132, 247],
    ["Sumatera", 77, 153, 83, 94],
    ["Kalimantan", 207, 134, 219, 85],
    ["Maluku", 339, 117, 387, 91],
  ],
};
const river: Region = {
  plate: "musi",
  name: "Sumatera bagian selatan",
  water: "M44 139 Q103 214 167 199 T232 177 Q242 144 260 145",
  legend: ["Selat Bangka", 340, 226],
  marks: [
    ["Musi", 232, 177, 233, 230],
    ["Talang Tuo", 226, 173, 152, 147],
    ["Kota Kapur", 307, 126, 346, 84],
  ],
};
const sea: Region = {
  plate: "bahari",
  name: "Selat Malaka",
  marks: [
    ["Palembang", 77, 160, 106, 221],
    ["Selat Malaka", 47, 98, 100, 62],
  ],
  legend: ["Samudra Hindia", 170, 285],
};
const single = (
  title: string,
  plate: Plate,
  mark: Mark,
  water?: string,
): Region => ({ name: title, plate, marks: [mark], water });
const repeat = (s: string): Five<string> => [s, s, s, s, s];
const local: Five<number> = [0, 0, 0, 0, 0];
const holland: Region = {
  plate: "holland",
  name: "Belanda",
  marks: [
    ["Den Haag", 157, 200, 112, 135],
    ["Amsterdam", 346, 110, 353, 182, "1949"],
  ],
};
const regions: Record<string, Sequence> = {
  majapahit: {
    region: east,
    alternate: { 3: maritime, 4: coast },
    focus: [0, 1, 1, 0, 1],
    dates: ["1293 M", "±1336 M", "1350 M", "1365 M", "1500-an"],
    sources: [
      "Pararaton · Ekspedisi Yuan",
      "Pararaton · Sumpah Palapa",
      "Nāgarakṛtāgama · Prasasti Canggu",
      "Nāgarakṛtāgama · 1365",
      "Prasasti 1486 · Sejarah Demak",
    ],
    routes: [
      "M319 78 Q317 102 294 110 T276 136 Q250 155 199 151 Q149 149 166 210",
      "M166 210 Q148 153 196 150 T246 152",
      "M246 152 Q251 131 263 139 Q291 135 291 115 T319 78",
      "M165 208 Q155 164 106 179 T77 160 M165 208 Q182 169 207 134 M165 208 C251 172 304 249 339 117",
      "M314 174 Q291 120 264 136 T209 135",
    ],
  },
  kediri: {
    region: {
      ...east,
      marks: [
        ["Daha", 166, 210, 103, 175],
        ["Panjalu", 180, 195, 241, 235],
        ["Hantang", 220, 187, 281, 141],
      ],
    },
    focus: [0, 1, 2, 0, 1],
    dates: ["±1042", "1117 M", "1135 M", "1157 M", "1222 M"],
    sources: [
      "Tradisi pembagian Airlangga",
      "Prasasti Pandlegan",
      "Prasasti Hantang",
      "Kakawin Bharatayuddha",
      "Pararaton · Ganter",
    ],
  },
  sriwijaya: {
    region: river,
    alternate: { 3: sea, 4: sea },
    focus: [0, 1, 2, 1, 0],
    dates: ["683 M", "684 M", "686 M", "Abad VII", "1025 M"],
    sources: [
      "Prasasti Kedukan Bukit",
      "Prasasti Talang Tuo",
      "Prasasti Kota Kapur",
      "Catatan Yijing",
      "Prasasti Rajendra Cola I",
    ],
    routes: [
      "M138 201 Q188 208 232 177",
      "M232 177 Q212 140 226 173",
      "M232 177 Q244 115 307 126",
      "M77 160 Q98 121 47 98",
      "M12 57 Q55 73 47 98 Q96 142 77 160",
    ],
  },
  "lukisan-gua": {
    region: {
      plate: "karst",
      name: "Karst dua pulau",
      marks: [
        ["Maros", 261, 254, 337, 228],
        ["Sangkulirang", 224, 58, 142, 91],
      ],
      legend: ["Selat Makassar", 199, 164],
    },
    focus: [0, 0, 0, 1, 1],
    dates: ["Karst", "Tangan", "Kalsit", "Satwa", "Motif"],
    sources: [
      "Aubert dkk. · 2014",
      "Aubert dkk. · 2014",
      "Aubert dkk. · 2014",
      "Aubert dkk. · 2018",
      "Nature · 2014 & 2018",
    ],
  },
  "yupa-kutai": {
    region: single(
      "Sungai Mahakam",
      "mahakam",
      ["Muara Kaman", 218, 178, 165, 115],
      "M34 162 Q114 230 178 184 T218 178 Q212 210 258 217 T286 242",
    ),
    focus: local,
    dates: ["Mahakam", "Aksara", "Silsilah", "Upacara", "Yupa"],
    sources: repeat("Yupa Mulawarman"),
  },
  "prasasti-blanjong": {
    region: single("Pesisir Bali", "bali", ["Blanjong", 257, 218, 329, 163]),
    focus: local,
    dates: ["835 Saka", "Sisi I", "Sisi II", "913 M", "Tafsir"],
    sources: repeat("Prasasti Blanjong"),
  },
  "ternate-tidore": {
    region: {
      plate: "maluku",
      name: "Kepulauan Maluku",
      marks: [
        ["Ternate", 219, 72, 146, 70],
        ["Tidore", 222, 78, 295, 108],
        ["Ambon", 256, 289, 316, 251],
      ],
      legend: ["Laut Maluku", 125, 180],
    },
    focus: [0, 0, 1, 0, 2],
    dates: ["Abad XV", "1512 M", "1521 M", "1575 M", "1605 M"],
    sources: [
      "Sejarah Kebudayaan Maluku",
      "Sejarah Kebudayaan Maluku",
      "Jurnal Antonio Pigafetta",
      "Sejarah Kebudayaan Maluku",
      "Sejarah Kebudayaan Maluku",
    ],
  },
  "gowa-tallo": {
    region: {
      plate: "gowa",
      name: "Sulawesi Selatan",
      marks: [
        ["Makassar", 169, 177, 100, 134],
        ["Bone", 279, 104, 316, 67],
        ["Somba Opu", 170, 184, 235, 238],
      ],
      legend: ["Laut Flores", 334, 271],
    },
    focus: [0, 0, 1, 2, 2],
    dates: ["1653 M", "1660 M", "1666 M", "1667 M", "1669 M"],
    sources: repeat("Kajian Benteng Somba Opu"),
  },
  tambora: {
    region: {
      plate: "tambora",
      name: "Pulau Sumbawa",
      marks: [
        ["Tambora", 248, 134, 189, 81],
        ["Sanggar", 281, 135, 346, 103],
        ["Bima", 357, 165, 396, 225],
        ["Dompu", 303, 180, 253, 237],
      ],
    },
    focus: [0, 0, 1, 2, 3],
    dates: ["5–6 Apr", "Petang", "Malam", "Dampak", "Dompu"],
    sources: repeat("Owen Phillips · Raffles"),
  },
  "sumpah-pemuda": {
    region: {
      plate: "batavia",
      name: "Batavia",
      marks: [
        ["Batavia", 225, 148, 119, 194],
        ["Gedung KJB", 233, 93, 159, 69],
        ["Oost-Java", 246, 164, 323, 220],
        ["Kramat 106", 248, 145, 327, 102],
      ],
    },
    focus: [0, 1, 2, 3, 3],
    dates: ["1928", "27 Okt", "Pagi", "Malam", "Putusan"],
    sources: repeat("Putusan Kongres Pemuda II"),
  },
  "koreri-biak": {
    region: {
      plate: "biak",
      name: "Teluk Cenderawasih",
      marks: [
        ["Sowek", 293, 148, 271, 80],
        ["Bosnik", 358, 176, 396, 232],
        ["Manokwari", 152, 151, 105, 95],
      ],
    },
    focus: [0, 0, 0, 1, 2],
    dates: ["1938", "1938–41", "1941", "8 Mei", "29 Jun"],
    sources: repeat("F.C. Kamma · Koreri"),
  },
  "proklamasi-1945": {
    region: {
      plate: "proklamasi",
      name: "Jakarta dan Karawang",
      marks: [
        ["Jakarta", 141, 143, 112, 82],
        ["Rengasdengklok", 323, 125, 340, 70],
        ["Pegangsaan", 143, 145, 207, 209],
      ],
    },
    focus: [0, 1, 0, 0, 2],
    dates: ["15 Agu", "16 Agu", "Dini hari", "Naskah", "10.00"],
    sources: [
      "Sekretariat Negara",
      "Sekretariat Negara",
      "Konsep Proklamasi",
      "Naskah ketikan Proklamasi",
      "Sekretariat Negara",
    ],
  },
  "surabaya-1945": {
    region: {
      plate: "surabaya",
      name: "Surabaya",
      marks: [
        ["Tanjung Perak", 210, 82, 135, 70],
        ["Jembatan Merah", 246, 139, 335, 122],
        ["Surabaya", 246, 192, 180, 231],
      ],
      water: "M223 320 Q267 250 246 192 T246 139 Q217 94 241 65",
    },
    focus: [0, 2, 1, 2, 2],
    dates: ["25 Okt", "28–29", "30 Okt", "10 Nov", "Nov 45"],
    sources: repeat("Kemendikdasmen · Hari Pahlawan"),
  },
  margarana: {
    region: {
      plate: "bali",
      name: "Pulau Bali",
      marks: [
        ["Banyupoh", 162, 91, 103, 63],
        ["Marga", 236, 164, 310, 203],
      ],
    },
    focus: [1, 0, 0, 1, 1],
    dates: ["Mar 46", "Mei 46", "18 Mei", "20 Nov", "Memori"],
    sources: [
      "Pemkab Buleleng",
      "Surat Ngurah Rai",
      "Surat Ngurah Rai",
      "Museum Margarana",
      "Museum Margarana",
    ],
  },
  "palembang-1947": {
    region: {
      plate: "palembang",
      name: "Dua tepian Musi",
      water: "M0 217 C98 231 150 142 217 159 S322 239 391 154 L480 78",
      marks: [
        ["Ilir", 201, 143, 154, 86],
        ["Ulu", 232, 181, 311, 231],
      ],
    },
    focus: [0, 0, 1, 0, 0],
    dates: ["Des 46", "1 Jan", "Ulu", "3 Jan", "5 Jan"],
    sources: repeat("Bank Indonesia · Palembang"),
  },
  pdri: {
    region: {
      plate: "sumatera",
      name: "Jawa dan Sumatera",
      marks: [
        ["Yogyakarta", 366, 257, 361, 200],
        ["Halaban", 143, 80, 206, 66],
        ["Bidar Alam", 145, 111, 112, 177],
      ],
    },
    focus: [0, 1, 1, 2, 0],
    dates: ["19 Des", "19–22", "22 Des", "1949", "13 Jul"],
    sources: [
      "Telegram mandat · ANRI",
      "ANRI · PDRI",
      "Pengumuman PDRI",
      "Riwayat RRI Bukittinggi",
      "Sekretariat Kabinet",
    ],
  },
  "hulu-sungai-1949": {
    region: single("Hulu Sungai Selatan", "hulu", [
      "Hulu Sungai",
      236,
      173,
      308,
      110,
    ]),
    focus: local,
    dates: ["7 Mei", "9 Mei", "15–16", "17 Mei", "Memori"],
    sources: repeat("Penguatan dan Pelemahan Persatuan Bangsa"),
  },
  "kedaulatan-1949": {
    alternate: { 2: holland, 3: holland },
    region: {
      plate: "kmb",
      name: "Diplomasi Republik",
      marks: [
        ["Jakarta", 120, 112, 88, 64],
        ["Yogyakarta", 360, 220, 347, 154],
      ],
      legend: ["Laut Jawa", 277, 87],
    },
    focus: [0, 1, 0, 0, 0],
    dates: ["7 Mei", "Jul–Agu", "23 Agu", "2 Nov", "27 Des"],
    sources: repeat("Laporan KMB · PBB"),
  },
};
export function chronology(slug: string, steps: TimelineStep[], year: number) {
  const data = regions[slug];
  return steps.map((step, i) => {
    const region = data.alternate?.[i] ?? data.region;
    const focus = data.focus[i];
    const [, lat, width] = plates[region.plate];
    const date = data.dates[i];
    const stamp =
      slug === "palembang-1947" && i === 0
        ? "1946"
        : slug === "koreri-biak" && i === 1
          ? "1938–41"
          : slug === "koreri-biak" && i === 2
            ? "1941"
            : slug === "lukisan-gua"
              ? "~40.000 SM"
              : slug === "yupa-kutai"
                ? "Abad IV"
                : slug === "prasasti-blanjong"
                  ? "913 M"
                  : slug === "pdri"
                    ? i < 3
                      ? "1948"
                      : "1949"
                    : slug === "koreri-biak" && i >= 3
                      ? "1942"
                      : year >= 1800
                        ? String(year)
                        : date;
    const scale = (width * 111 * Math.cos((lat * Math.PI) / 180)) / 480;
    const km =
      [1, 2, 5, 10, 20, 25, 50, 100, 200, 500, 1000]
        .filter((v) => v / scale <= 93)
        .at(-1) ?? 1;
    return {
      ...step,
      region,
      focus,
      dateLabel: date,
      stamp,
      source: data.sources[i],
      route: data.routes?.[i],
      km,
      bar: km / scale,
    };
  });
}
export type Frame = ReturnType<typeof chronology>[number];
