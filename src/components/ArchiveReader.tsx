"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Library, Maximize2, Minus, Plus, X } from "lucide-react";
import type { ArchiveEntry } from "@/data/facsimiles";
import "./archive.css";

export default function ArchiveReader({
  entry,
  number,
}: {
  entry: ArchiveEntry;
  number: number;
}) {
  const [index, select] = useState(0);
  const [zoom, scale] = useState(1);
  const modal = useRef<HTMLDialogElement>(null);
  const page = entry.pages[index];
  const translated = page.lang !== "id";
  const english = page.target === "en";
  const pick = entry.pages.length > 1 && (
    <div className="folioSwitch" role="group" aria-label="Pilih lembar">
      {entry.pages.map((item, i) => (
        <button
          type="button"
          key={item.src}
          aria-pressed={i === index}
          onClick={() => {
            select(i);
            scale(1);
          }}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
  return (
    <section
      id="faksimile"
      className="paper folio"
      aria-labelledby="folioTitle"
    >
      <header>
        <small>
          ARSIP {String(number).padStart(2, "0")} · {entry.kind.toUpperCase()}
        </small>
        <Link href="/koleksi">
          <Library /> Semua koleksi
        </Link>
      </header>
      <div className="folioGrid">
        <figure>
          <button
            className="folioImage"
            type="button"
            aria-label={"Perbesar arsip " + entry.name}
            onClick={() => modal.current?.showModal()}
          >
            <Image
              key={page.src}
              src={page.src}
              alt={page.alt}
              fill
              unoptimized
            />
            <span aria-hidden="true">
              <Maximize2 />
            </span>
          </button>
          <figcaption>
            {page.credit ?? entry.credit}{" "}
            {entry.license && (
              <a href={entry.license} target="_blank" rel="noreferrer">
                Lisensi
              </a>
            )}
          </figcaption>
        </figure>
        <div className="folioCopy">
          <small>{entry.period}</small>
          <h2 id="folioTitle">{entry.name}</h2>
          {pick}
          <div aria-live="polite">
            <small>{page.reading}</small>
            <blockquote lang={page.lang}>{page.excerpt}</blockquote>
            <small>
              {translated
                ? "Terjemahan Indonesia"
                : english
                  ? "Terjemahan Inggris"
                  : "Bahasa Indonesia kini"}
            </small>
            <p lang={english ? "en" : "id"}>{page.translation}</p>
          </div>
          <p className="folioNote">{entry.note}</p>
          <div className="folioRefs">
            <a href={page.source} target="_blank" rel="noreferrer">
              Sumber lembar <ArrowUpRight />
            </a>
            <a href={entry.reference} target="_blank" rel="noreferrer">
              {entry.more} <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
      <dialog
        className="folioModal"
        ref={modal}
        onClose={() => scale(1)}
        aria-label={entry.name}
      >
        <div className="folioTools">
          {pick}
          <div>
            <button
              type="button"
              aria-label="Perkecil lembar"
              disabled={zoom === 1}
              onClick={() => scale(zoom - 1)}
            >
              <Minus />
            </button>
            <button
              type="button"
              aria-label="Ukuran pas"
              onClick={() => scale(1)}
            >
              {zoom * 100}%
            </button>
            <button
              type="button"
              aria-label="Perbesar lembar"
              disabled={zoom === 5}
              onClick={() => scale(zoom + 1)}
            >
              <Plus />
            </button>
            <button
              type="button"
              aria-label="Tutup arsip"
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
          </div>
        </div>
        <div
          className="folioScroll"
          tabIndex={0}
          role="region"
          aria-label="Lembar arsip, gulir untuk membaca"
          key={page.src}
        >
          <div style={{ width: zoom * 100 + "%", height: zoom * 100 + "%" }}>
            <Image
              src={page.src}
              alt={page.alt}
              fill
              unoptimized
              style={{ objectPosition: zoom === 1 ? "center" : "top left" }}
            />
          </div>
        </div>
        <p>{page.alt}</p>
      </dialog>
    </section>
  );
}
