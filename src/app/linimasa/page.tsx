import { kingdoms } from "@/data/kingdoms";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import "./era.css";
export const metadata = { title: "Linimasa Kerajaan · Nusantara Chronicle" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ kerajaan?: string }>;
}) {
  const { kerajaan } = await searchParams;
  const focus = kingdoms.find((k) => k.slug === kerajaan);
  const events = (focus ? [focus] : kingdoms)
    .flatMap((k) => k.events.map((e) => ({ ...e, k })))
    .sort((a, b) => a.year - b.year);
  return (
    <main className="wrap detail era">
      <Link className="flex items-center gap-2 mb-6 font-semibold" href="/">
        <ArrowLeft />
        Atlas Nusantara
      </Link>
      <small>ARSIP KERAJAAN · ABAD VII–XVI</small>
      <h1>Linimasa Kerajaan Nusantara</h1>
      <p>
        Pilih kerajaan untuk membaca riwayatnya atau bandingkan peristiwa di
        Sumatera dan Jawa pada satu garis waktu.
      </p>
      <section
        className="paper spans"
        aria-label="Perbandingan rentang kerajaan"
      >
        <div className="axis">
          {[600, 800, 1000, 1200, 1400, 1600].map((y) => (
            <span key={y}>{y}</span>
          ))}
        </div>
        {kingdoms.map((k) => (
          <Link
            key={k.slug}
            href={"?kerajaan=" + k.slug}
            aria-current={focus === k ? "page" : undefined}
          >
            <strong>{k.name}</strong>
            <span>
              <i
                style={{
                  left: (k.events[0].year - 600) / 10 + "%",
                  width:
                    (k.events.at(-1)!.year +
                      (k.slug === "sriwijaya" ? 99 : 0) -
                      k.events[0].year) /
                      10 +
                    "%",
                }}
              />
            </span>
          </Link>
        ))}
        <p>
          Garis menunjukkan rentang pembahasan. Ujung garis dapat berupa
          perkiraan.
        </p>
      </section>
      <div className="filters">
        {[undefined, ...kingdoms].map((k) => (
          <Link
            key={k?.slug || "all"}
            className="control"
            aria-current={k === focus ? "page" : undefined}
            href={k ? "?kerajaan=" + k.slug : "/linimasa"}
          >
            {k?.name || "Semua"}
          </Link>
        ))}
      </div>
      <div className="paper thesis">
        <small>{focus?.span ?? "RINGKASAN LINTAS KERAJAAN"}</small>
        <h2>{focus?.name || "Sungai, pelabuhan, dan istana"}</h2>
        <p>
          {focus?.intro ??
            "Saat Panjalu tumbuh di lembah Brantas, pelabuhan di Sumatera masih memperdagangkan barang lintas laut. Pergantian penguasa di Jawa kemudian membawa Tumapel dan Majapahit ke pusat panggung. Tiga riwayat ini saling bertumpang tindih. Prasasti, puisi istana, dan benda dagang membantu kita melihat bagian yang berbeda dari masa itu."}
        </p>
        {focus && (
          <Link href={"/bab/" + focus.slug}>
            Buka bab interaktif <ArrowRight />
          </Link>
        )}
      </div>
      <div className="events">
        {events.map(({ k, date, title, body, source }) => (
          <article key={title}>
            <div>
              <small>{date}</small>
              <Link href={"/bab/" + k.slug}>{k.name}</Link>
            </div>
            <div>
              <h3>{title}</h3>
              <p>{body}</p>
              <a href={source[1]} target="_blank" rel="noreferrer">
                Source · {source[0]} <ArrowUpRight />
              </a>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
