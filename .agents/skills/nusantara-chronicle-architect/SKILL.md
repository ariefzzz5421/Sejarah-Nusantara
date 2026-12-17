---
name: nusantara-chronicle-architect
description: >
  Arsitek dan kurator utama untuk membangun platform web interaktif Sejarah Nusantara
  (Atlas Peta Kronologi + Explorable Historical Walkthroughs + Estetika Arsip Fisik).
  Gunakan skill ini saat membangun atau mengembangkan aplikasi edukasi, arsip, maupun
  peta kronologi sejarah Kepulauan Nusantara. JANGAN gunakan untuk dashboard analitik
  dark-mode kripto, aplikasi bug bounty, atau toko e-commerce.
---

# Nusantara Chronicle Architect & Interactive Atlas System

Panduan ini mengikat seluruh pembangunan aplikasi Sejarah Nusantara agar akurat secara historiografi, seimbang lintas kepulauan, taktil seperti katalog arsip museum, dan interaktif di layar HP (`360px`) maupun desktop (`1280px+`).

---

## 1. Pilar Historiografi & Anti-Halusinasi (Wajib Pertama)
1. **Keseimbangan Lintas Kepulauan (Anti-Bias Wilayah):**
   - Setiap linimasa era wajib mencakup representasi seimbang dari **Sumatera, Jawa, Kalimantan, Sulawesi, Bali–Nusa Tenggara, Maluku, dan Papua**—menonjolkan jejaring maritim, jalur rempah, diplomasi, serta peradaban lokal.
2. **Pembagian 5 Era Kronologis Baku:**
   - **Era I (`~40.000 SM – 300 M`):** Peradaban Awal, Gua Prasejarah (Maros-Pangkep, Sangkulirang), & Budaya Megalitikum.
   - **Era II (`300 M – 1500 M`):** Kerajaan Maritim & Agraris (Kutai, Tarumanagara, Sriwijaya, Mataram Kuno, Singhasari, Majapahit, Kerajaan-Kerajaan Bali & Sunda).
   - **Era III (`1200 M – 1750 M`):** Jejaring Kesultanan & Niaga Jalur Rempah (Samudera Pasai, Malaka, Demak, Banten, Aceh, Ternate-Tidore, Gowa-Tallo, Banjar).
   - **Era IV (`1600 M – 1908 M`):** Kolonialisme, VOC, & Perlawanan Nusantara (Perang Makassar, Perang Diponegoro, Perang Padri, Perang Aceh, Puputan Bali).
   - **Era V (`1908 M – 1949 M`):** Kebangkitan Nasional, Sumpah Pemuda, Proklamasi 1945, & Revolusi Mempertahankan Kemerdekaan.
3. **Atribusi Sumber Primer & Prasasti (Zero Slop):**
   - Dilarang mengarang kutipan dramatis fiktif. Setiap bab peristiwa wajib mencantumkan referensi nyata (misal: *Prasasti Kedukan Bukit 683 M*, *Kakawin Nagarakretagama*, *Hikayat Raja-Raja Pasai*, *Babad Tanah Jawi*, atau arsip sejarah terverifikasi) dengan format ringkas **`Source`** + tautan rujukan/institusi.

---

## 2. Estetika "Warm Archival Museum" (Anti-Slop)
- **Palet Warna:** Kanvas kertas arsip hangat (`#F4F2EC`), kartu gading (`#FAF9F5`) berbingkai hairline tajam (`1px solid #D6D3CD`), tinta hitam arang (`#18181B`), aksen tunggal terakota/tembaga sejarah (`#9A3412` atau `#B45309`), serta warna semantik pastel untuk peta/diagram (`#CBE5B5` hijau sage, `#BAE6FD` biru bahari, `#FDE68A` emas rempah).
- **Tipografi:**
  - Judul Utama & Nama Kerajaan/Peristiwa: `Fraunces` atau `Instrument Serif` (bobot `font-bold`, `tracking-tight`).
  - Narasi & Konteks: `Plus Jakarta Sans` / `Inter` (maksimal 3–4 baris per langkah simulasi agar nyaman dibaca di HP).
  - Tahun, Koordinat Peta, & Nomor Prasasti: `JetBrains Mono` (`tabular-nums`).
- **Zero AI Slop:** Dilarang menggunakan gradien neon, mode gelap terminal, emoji di judul/tombol, atau kalimat klise (*"Jelajahi keajaiban masa lalu..."*).

---

## 3. Arsitektur Interaksi (3 Mesin Utama)
1. **Interactive Nusantara Chrono-Map (`ChronoAtlasMap.tsx`):**
   - Peta SVG / GeoJSON Kepulauan Nusantara dengan kontrol **Timeline Scrubber (Penggeser Tahun)** dan filter per Era.
   - Saat pengguna menggeser tahun atau memilih era, pin pusat peradaban, radius pengaruh maritim/wilayah, serta jalur pelayaran Jalur Rempah berpindah dan beranimasi halus (`motion/react`).
   - Klik pada titik kerajaan/peristiwa di peta untuk membuka pratinjau cepat dan tautan ke halaman bedah peristiwa (`/bab/[slug]`).
2. **Explorable Historical Walkthrough (`/bab/[slug]`):**
   - Setiap bab sejarah dilengkapi kanvas diagram taktil (`2.5D Isometric / Tactical Stage` berlatar kisi belah ketupat tipis `#D6D3CD` yang memudar di tepi) untuk memvisualisasikan alur peristiwa langkah demi langkah (misalnya jalur ekspedisi maritim, strategi diplomasi/pertempuran, atau penyebaran aksara & perdagangan).
   - Dilengkapi kontrol fisik **Reset `↺`**, **Play/Pause `▶`**, indikator langkah `1..N`, serta kartu narasi dengan tombol `← Sebelumnya` dan `Berikutnya →`.
3. **Skema Data Terstruktur (`src/data/nusantara.ts`):**
   - Pisahkan seluruh data sejarah dari komponen UI menggunakan kontrak tipe ketat (`HistoricalChapter`, `MapNode`, `TimelineStep`) sehingga penambahan bab baru cukup dengan menambah entri data tanpa mengubah kode mesin visual.

---

## 4. Guardrails Teknis & Validasi Rilis
- Gunakan Next.js App Router, TypeScript, Tailwind CSS, `motion/react`, dan `lucide-react` (jangan instal Prisma/SQLite).
- Kunci seluruh container grid/flex dengan `min-w-0` dan `overflow-hidden` agar **0 horizontal overflow** di layar HP (`360px`) maupun desktop (`1280px+`).
- Hindari `Math.random()` / `Date.now()` pada initial render JSX (bebas *Hydration Mismatch*), dan wajib menjalankan `npm run build` hingga **0 error TypeScript** sebelum selesai.