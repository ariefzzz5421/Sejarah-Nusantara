import { kingdoms } from "@/data/kingdoms";
import { facsimiles } from "@/data/facsimiles";
import ArchiveReader from "@/components/ArchiveReader";
import { chapters } from "@/data/nusantara";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ScrollText,
  ArrowUpRight,
  MapPin,
} from "lucide-react";
import Walkthrough from "@/components/Walkthrough";
import { chronology } from "@/data/chronicle";
import "./stage.css";
export function generateStaticParams() {
  return chapters.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return {
    title:
      chapters.find((c) => c.slug === slug)?.title + " · Nusantara Chronicle",
  };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const index = chapters.findIndex((c) => c.slug === slug);
  if (index < 0) notFound();
  const realm = kingdoms.find((k) => k.slug === slug);
  const c = chapters[index],
    prev = chapters[index - 1],
    next = chapters[index + 1];
  return (
    <main className="wrap detail">
      <Link
        href="/#katalog"
        className="flex items-center gap-2 font-semibold mb-6"
      >
        <ArrowLeft /> Katalog Bab
      </Link>
      <small>
        BAB {String(index + 1).padStart(2, "0")} &nbsp; / &nbsp; {c.period}
      </small>
      <h1>{c.title}</h1>
      <p className="flex gap-2 items-center mb-6">
        <MapPin size={16} />
        {c.area}
      </p>
      <Walkthrough
        key={slug}
        steps={chronology(slug, c.steps, c.start)}
        era={c.slug === "gowa-tallo" ? 2 : c.era}
        slug={slug}
      />
      <ArchiveReader
        key={slug + "-archive"}
        number={index + 1}
        entry={facsimiles[slug]}
      />
      {realm && (
        <section className="paper reading">
          <small>LINIMASA KERAJAAN · {realm.span}</small>
          <h2>Riwayat {realm.name}</h2>
          <p>{realm.intro}</p>
          <Link href={"/linimasa?kerajaan=" + slug}>
            Baca {realm.events.length} peristiwa dan sumbernya <ArrowRight />
          </Link>
        </section>
      )}
      <section className="paper mt-6">
        <div className="p-5">
          <h3 className="mb-2">Catatan sumber</h3>
          <p>{c.note}</p>
        </div>
        <a className="source" target="_blank" rel="noreferrer" href={c.url}>
          <ScrollText />
          Source · {c.source}
          <ArrowUpRight />
        </a>
        {c.related?.map(({ source, url }) => (
          <a
            className="source"
            target="_blank"
            rel="noreferrer"
            key={url}
            href={url}
          >
            <ScrollText />
            Source · {source}
            <ArrowUpRight />
          </a>
        ))}
      </section>
      <div className="neighbors">
        {prev && (
          <Link href={"/bab/" + prev.slug}>
            <ArrowLeft />
            Bab Sebelumnya
          </Link>
        )}
        {next && (
          <Link className="ml-auto" href={"/bab/" + next.slug}>
            Bab Berikutnya
            <ArrowRight />
          </Link>
        )}
      </div>
    </main>
  );
}
