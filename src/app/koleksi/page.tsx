import { chapters } from "@/data/nusantara";
import { facsimiles } from "@/data/facsimiles";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata = { title: "Koleksi faksimile · Nusantara Chronicle" };
export default function Collection() {
  const total = chapters.reduce(
    (n, c) => n + facsimiles[c.slug].pages.length,
    0,
  );
  return (
    <main className="wrap py-8">
      <Link
        className="inline-flex items-center gap-2 font-semibold mb-8"
        href="/#katalog"
      >
        <ArrowLeft /> Katalog Bab
      </Link>
      <div className="max-w-2xl mb-8">
        <small>
          {chapters.length} BAB · {total} LEMBAR
        </small>
        <h1 className="mt-2 mb-3">Koleksi faksimile</h1>
        <p>
          Pilih satu arsip untuk memperbesar lembar, membaca petikan, dan
          memeriksa sumbernya. Terjemahan editorial mencakup bagian yang
          ditampilkan. Untuk foto tanpa tulisan, terjemahan mengikuti keterangan
          koleksi.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {chapters.map(({ slug }, i) => {
          const entry = facsimiles[slug];
          return (
            <Link
              className="paper overflow-hidden flex flex-col group"
              href={"/bab/" + slug + "#faksimile"}
              key={slug}
              prefetch={false}
            >
              <div className="relative h-56 bg-[#ECE9E1]">
                <Image
                  src={entry.pages[0].src}
                  alt={entry.pages[0].alt}
                  fill
                  className="object-contain p-5"
                  sizes="(min-width:1024px) 420px, (min-width:640px) 46vw, 92vw"
                  unoptimized={slug === "lukisan-gua"}
                />
              </div>
              <div className="flex flex-col grow gap-2 p-5">
                <small>
                  {String(i + 1).padStart(2, "0")} · {entry.kind}
                </small>
                <h2 className="text-[24px]">{entry.name}</h2>
                <div className="flex items-center justify-between mt-auto pt-2 gap-2">
                  <p>{entry.period}</p>
                  <ArrowUpRight className="accent" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
