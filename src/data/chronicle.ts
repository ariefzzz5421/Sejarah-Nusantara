import { evidence } from "./evidence";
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
  routes?: Partial<Record<number, string>>;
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
const local: Five<number> = [0, 0, 0, 0, 0];
const holland: Region = {
  plate: "holland",
  name: "Belanda",
  marks: [
    ["Den Haag", 157, 200, 112, 135],
    ["Amsterdam", 346, 110, 353, 182, "1949"],
  ],
};
const marga = single("Pulau Bali", "bali", ["Marga", 236, 164, 310, 203]);
const regions: Record<string, Sequence> = {
  majapahit: {
    region: east,
    alternate: { 3: maritime, 4: coast },
    focus: [0, 1, 1, 0, 1],
    dates: ["1293 M", "±1336 M", "1350 M", "1365 M", "1500-an"],
    routes: {
      0: "M319 78 Q317 102 294 110 T276 136 Q250 155 199 151 Q149 149 166 210",

      2: "M246 152 Q251 131 263 139 Q291 135 291 115 T319 78",
      3: "M165 208 Q155 164 106 179 T77 160 M165 208 Q182 169 207 134 M165 208 C251 172 304 249 339 117",
    },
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
  },
  sriwijaya: {
    region: river,
    alternate: { 3: sea, 4: sea },
    focus: [0, 1, 2, 0, 0],
    dates: ["683 M", "684 M", "686 M", "671 M", "1025 M"],
    routes: {
      0: "M138 201 Q188 208 232 177",
      3: "M47 98 Q98 121 77 160",
      4: "M12 57 Q55 73 47 98 Q96 142 77 160",
    },
  },
  "lukisan-gua": {
    region: {
      plate: "karst",
      name: "Karst tiga kawasan",
      marks: [
        ["Maros", 261, 254, 280, 212],
        ["Sangkulirang", 224, 58, 142, 91],
        ["Muna", 388, 254, 402, 185],
      ],
      legend: ["Selat Makassar", 199, 164],
    },
    focus: [0, 0, 0, 1, 2],
    dates: ["Karst", "Tangan", "Kalsit", "Satwa", "Muna"],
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
  },
  "prasasti-blanjong": {
    region: single("Pesisir Bali", "bali", ["Blanjong", 257, 218, 329, 163]),
    focus: local,
    dates: ["835 Saka", "Sisi I", "Sisi II", "914 M", "Tafsir"],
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
    routes: { 2: "M314 168 Q238 166 222 78", 4: "M144 290 Q214 257 256 289" },
    dates: ["Abad XV", "1512 M", "1521 M", "1575 M", "1605 M"],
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
    routes: { 1: "M40 212 Q109 238 169 177", 4: "M100 203 Q130 193 170 184" },
    dates: ["1653 M", "1660 M", "1666 M", "1667 M", "1669 M"],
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
    routes: { 3: "M293 148 Q328 122 358 176", 4: "M358 176 Q254 231 152 151" },
    dates: ["±1938", "1938–41", "1941", "8 Mei", "29 Jun"],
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
    routes: { 1: "M141 143 Q227 91 323 125", 2: "M323 125 Q227 91 141 143" },
    dates: ["15 Agu", "16 Agu", "Dini hari", "Naskah", "10.00"],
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
    dates: ["25 Okt", "27–29", "30 Okt", "9–10 Nov", "Nov 45"],
  },
  margarana: {
    region: single("Pulau Bali", "bali", ["Bali", 240, 160, 180, 90]),
    alternate: { 3: marga, 4: marga },
    focus: local,
    dates: ["1946", "Mei 46", "18 Mei", "20 Nov", "Memori"],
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
    dates: ["19 Des", "19–22", "22 Des", "1948–49", "13 Jul"],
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
  },
};
const stamps: Record<string, Five<string>> = {
  "lukisan-gua": [
    "Plestosen",
    "≥39.900 th",
    "≥51.200 th",
    "≥40.000 th",
    "≥67.800 th",
  ],
  "yupa-kutai": ["Abad IV", "Abad IV", "Abad IV", "Abad IV", "Abad IV"],
  "prasasti-blanjong": ["914 M", "914 M", "914 M", "914 M", "914 M"],
  "koreri-biak": ["±1938", "1938–41", "1941", "1942", "1942"],
  "palembang-1947": ["1946", "1947", "1947", "1947", "1947"],
  pdri: ["1948", "1948", "1948", "1948–49", "1949"],
  margarana: ["1946", "1946", "1946", "1946", "Pasca 1946"],
  "hulu-sungai-1949": ["1949", "1949", "1949", "1949", "Pasca 1949"],
};
export function chronology(slug: string, steps: TimelineStep[], year: number) {
  const data = regions[slug];
  return steps.map((step, i) => {
    const region = data.alternate?.[i] ?? data.region;
    const focus = data.focus[i];
    const [, lat, width] = plates[region.plate];
    const date = data.dates[i];
    const stamp = stamps[slug]?.[i] ?? (year >= 1800 ? String(year) : date);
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
      source: evidence[slug][i],
      route: data.routes?.[i],
      km,
      bar: km / scale,
    };
  });
}
export type Frame = ReturnType<typeof chronology>[number];
