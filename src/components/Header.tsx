"use client";
import {
  Map as Atlas,
  BookOpen,
  History,
  Info,
  Search,
  X,
  ArrowUpRight,
} from "lucide-react";
import { useRef, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { HistoricalChapter } from "@/data/nusantara";
export default function Header({
  items,
}: {
  items: Pick<HistoricalChapter, "slug" | "area" | "title" | "period">[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [about, setAbout] = useState(false),
    [q, query] = useState(""),
    [catalog, setCatalog] = useState(false);
  const path = usePathname();
  function open(info = false) {
    setAbout(info);
    query("");
    dialog.current?.showModal();
  }
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    }
    function check() {
      setCatalog(
        path.startsWith("/bab/") ||
          (document.getElementById("katalog")?.getBoundingClientRect().top ??
            Infinity) < 160,
      );
    }
    check();
    window.addEventListener("keydown", shortcut);
    window.addEventListener("scroll", check);
    return () => {
      window.removeEventListener("keydown", shortcut);
      window.removeEventListener("scroll", check);
    };
  }, [path]);
  useEffect(() => {
    if (!about) dialog.current?.querySelector("input")?.focus();
  }, [about]);
  const hits = items.filter((c) =>
    Object.values(c).join(" ").toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <header>
      <div className="wrap mast">
        <Link href="/" className="brand">
          <Image src="/compass.svg" width={45} height={45} alt="" />
          Nusantara<span>Chronicle</span>
        </Link>
        <nav>
          <Link className={path === "/" && !catalog ? "on" : ""} href="/">
            <Atlas />
            Atlas
          </Link>
          <Link className={catalog ? "on" : ""} href="/#katalog">
            <BookOpen />
            <span>
              Katalog<span className="hidden sm:inline"> Bab</span>
            </span>
          </Link>
          <Link href="/linimasa" className={path === "/linimasa" ? "on" : ""}>
            <History />
            Kerajaan
          </Link>
          <button onClick={() => open(true)}>
            <Info />
            Tentang
          </button>
        </nav>
        <button
          className="search"
          onClick={() => open()}
          aria-label="Cari arsip"
        >
          <Search />
          <span>Cari arsip...</span>
          <kbd>Ctrl K</kbd>
        </button>
      </div>
      <dialog
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        aria-label={about ? "Tentang" : "Cari arsip"}
      >
        <div className="p-5 sm:p-7">
          <div className="flex justify-between items-center mb-4">
            <h2>{about ? "Tentang atlas" : "Cari arsip"}</h2>
            <button
              className="square"
              aria-label="Tutup"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          {about ? (
            <div className="space-y-4">
              <p>
                Nusantara Chronicle adalah atlas dan arsip interaktif sejarah
                Kepulauan Nusantara. Bab-bab pilihan mempertemukan bukti
                arkeologi, prasasti, naskah dan arsip.
              </p>
              <p>
                Angka di samping nama wilayah menunjukkan jumlah bab di sekitar
                titik tersebut. Pilih penanda untuk berpindah antarperistiwa.
                Pilih era atau geser tahun. Skala waktu dibagi per periode agar
                abad terakhir mudah dipilih. Rentang era bisa bertumpang tindih.
              </p>
              <p>
                Garis putus-putus menggambarkan koridor niaga secara skematis.
                Lingkaran menunjukkan lingkungan pusat kegiatan tanpa menyatakan
                batas kekuasaan. Garis pantai mengikuti keadaan modern.
              </p>
              <p>
                Ilustrasi bab dibuat dengan AI. Label Source menyebut bukti
                utama dan menautkan koleksi atau kajian yang membahasnya.
              </p>
            </div>
          ) : (
            <>
              <input
                autoFocus
                type="search"
                aria-label="Kata kunci"
                placeholder="Nama bab, wilayah, atau tahun"
                value={q}
                onChange={(e) => query(e.target.value)}
              />
              {hits.map((c) => (
                <Link
                  className="hit"
                  key={c.slug}
                  href={"/bab/" + c.slug}
                  onClick={() => dialog.current?.close()}
                >
                  {c.title}
                  <ArrowUpRight />
                </Link>
              ))}
              {!hits.length && (
                <p className="mt-4">
                  Arsip tidak ditemukan. Coba nama wilayah lain.
                </p>
              )}
            </>
          )}
        </div>
      </dialog>
    </header>
  );
}
