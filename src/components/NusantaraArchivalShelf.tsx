"use client";
import {
  useState,
  useRef,
  useEffect,
  useMemo,
  type CSSProperties,
} from "react";
import {
  Library,
  LayoutGrid,
  List,
  Mountain,
  Ship,
  Landmark,
  Castle,
  Flag,
  ScrollText,
  BookOpen,
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { chapters, type HistoricalChapter } from "@/data/nusantara";
import { useBookPassage } from "./BookPassage";

const categories = [
  "All",
  "Prasejarah",
  "Maritim",
  "Kerajaan",
  "Kesultanan",
  "Kolonial",
  "Pergerakan",
];
const areas = [
  "Semua",
  "Jawa",
  "Sumatera",
  "Kalimantan",
  "Sulawesi",
  "Maluku & Bali",
  "Nusa Tenggara",
  "Papua",
];
const colors = [
  "",
  "#5C3D2E",
  "#1F5E63",
  "#7A5B32",
  "#1E523E",
  "#2E3A59",
  "#7F1D1D",
];
const icons = [Library, Mountain, Ship, Landmark, Castle, ScrollText, Flag];
const titles: Record<string, string> = {
  "lukisan-gua": "Lukisan Gua",
  "yupa-kutai": "Yupa Kutai",
  sriwijaya: "Sriwijaya",
  "prasasti-blanjong": "Prasasti Blanjong",
  kediri: "Kediri",
  majapahit: "Majapahit",
  "ternate-tidore": "Ternate–Tidore",
  "gowa-tallo": "Gowa–Tallo",
  tambora: "Letusan Tambora",
  "sumpah-pemuda": "Sumpah Pemuda",
  "koreri-biak": "Koreri di Biak",
  "proklamasi-1945": "Proklamasi 1945",
  "surabaya-1945": "Surabaya 1945",
  margarana: "Puputan Margarana",
  "palembang-1947": "Palembang 1947",
  pdri: "PDRI",
  "hulu-sungai-1949": "Hulu Sungai",
  "kedaulatan-1949": "Kedaulatan 1949",
};
function category(c: HistoricalChapter) {
  if (c.slug === "sriwijaya") return 2;
  if (c.slug === "gowa-tallo") return 4;
  return [1, 3, 4, 5, 6][c.era];
}
function code(c: HistoricalChapter) {
  return "BAB " + String(chapters.indexOf(c) + 1).padStart(2, "0");
}
function Filter({
  name,
  labels,
  value,
  select,
}: {
  name: string;
  labels: string[];
  value: number;
  select: (i: number) => void;
}) {
  return (
    <div role="group" aria-label={name} className="segments">
      {labels.map((label, i) => (
        <button
          key={label}
          aria-pressed={value === i}
          onClick={() => select(i)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
const spring = { type: "spring", stiffness: 320, damping: 28 } as const;
function Volumes({
  items,
  active,
  select,
}: {
  items: HistoricalChapter[];
  active: HistoricalChapter;
  select: (slug: string) => void;
}) {
  const rail = useRef<HTMLDivElement>(null);
  const drag = useRef({ x: 0, y: 0, id: -1, moved: false });
  const reduce = useReducedMotion();
  const n = items.length,
    index = items.indexOf(active);
  function move(amount: number) {
    select(items[(index + (amount % n) + n) % n].slug);
  }
  useEffect(() => {
    const el = rail.current!;
    let total = 0,
      last = 0,
      lock = 0;
    function wheel(e: WheelEvent) {
      if (e.ctrlKey || n === 1) return;
      const delta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (!delta) return;
      if (e.timeStamp - last > 180) {
        total = 0;
        lock = 0;
      }
      last = e.timeStamp;
      if (lock >= 2 && Math.abs(e.deltaY) > Math.abs(e.deltaX)) return;
      e.preventDefault();
      total += delta * (e.deltaMode ? 30 : 1);
      if (Math.abs(total) >= 75) {
        const step = Math.sign(total);
        total = 0;
        lock++;
        const current = el.querySelector<HTMLElement>(".jacket")?.dataset.slug;
        const at = items.findIndex((c) => c.slug === current);
        select(items[(at + step + n) % n].slug);
      }
    }
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, [items, select, n]);
  const left = Math.floor((n - 1) / 2);
  const order = Array.from(
    { length: n },
    (_, i) => items[(i + index - left + n) % n],
  );
  const href = "/bab/" + active.slug;
  const openBook = useBookPassage();
  function open() {
    const jacket = rail.current?.querySelector<HTMLElement>(".jacket");
    if (jacket) openBook(jacket, active, code(active));
  }
  return (
    <div
      className="archiveShelf"
      aria-keyshortcuts="ArrowLeft ArrowRight Enter"
      role="region"
      aria-label="Rak arsip"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          e.currentTarget.focus({ preventScroll: true });
          move(e.key === "ArrowRight" ? 1 : -1);
        } else if (e.key === "Enter" && e.currentTarget === e.target)
          rail.current?.querySelector("a")?.click();
      }}
    >
      <div
        className="bindings"
        ref={rail}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          drag.current = {
            x: e.clientX,
            y: e.clientY,
            id: e.pointerId,
            moved: false,
          };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (d.id !== e.pointerId) return;
          const dx = d.x - e.clientX;
          if (
            !d.moved &&
            Math.abs(dx) > 8 &&
            Math.abs(dx) > Math.abs(d.y - e.clientY)
          ) {
            d.moved = true;
            e.currentTarget.setPointerCapture(e.pointerId);
          }
          if (d.moved && Math.abs(dx) > 48) {
            move(Math.sign(dx));
            d.x = e.clientX;
          }
        }}
        onPointerUp={(e) => {
          const d = drag.current;
          if (d.id === e.pointerId && d.moved && Math.abs(d.x - e.clientX) > 24)
            move(Math.sign(d.x - e.clientX));
          d.id = -1;
        }}
        onPointerCancel={() => (drag.current.id = -1)}
        onClickCapture={(e) => {
          if (e.detail && drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        <div className="bookRow">
          {n % 2 === 0 && <div className="spineSpace" />}
          {order.map((c) => {
            const cat = category(c),
              Icon = icons[cat],
              title = titles[c.slug] ?? c.title;
            const style = {
              "--cloth": c.slug === "majapahit" ? "#8C2D19" : colors[cat],
            } as CSSProperties;
            return c === active ? (
              <motion.div
                data-slug={c.slug}
                key={c.slug + "-cover"}
                className="jacket"
                style={style}
                initial={
                  reduce
                    ? false
                    : { opacity: 0.55, rotate: 0, y: 12, scale: 0.93 }
                }
                animate={{ opacity: 1, rotate: -2, y: 0, scale: 1 }}
                transition={reduce ? { duration: 0 } : spring}
              >
                <div className="front">
                  <div className="imprint">
                    <Icon size={16} /> Nusantara Chronicle
                  </div>
                  <strong>{title}</strong>
                  <Image
                    src={c.cover}
                    alt={"Ilustrasi " + title}
                    unoptimized
                    width={617}
                    height={408}
                    draggable={false}
                  />
                  <div className="colophon">
                    <Link
                      draggable={false}
                      href={href}
                      onNavigate={open}
                      aria-label={"Buka bab " + title}
                    >
                      <ArrowUpRight />
                    </Link>
                    <span>{code(c)}</span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.button
                layout={reduce ? false : "position"}
                transition={spring}
                key={c.slug}
                className="spine"
                style={style}
                aria-label={code(c) + " · " + title}
                onClick={() => {
                  select(c.slug);
                  rail.current?.parentElement?.focus({ preventScroll: true });
                }}
                tabIndex={-1}
              >
                <Icon strokeWidth={1.45} />
                <strong>{title}</strong>
                <span>{code(c)}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
      <div className="shelfInfo">
        <button
          disabled={n < 2}
          aria-label="Jilid sebelumnya"
          onClick={() => move(-1)}
        >
          <ArrowLeft />
        </button>
        <div aria-live="polite" aria-atomic="true">
          <h3>
            <Link href={href} onNavigate={open}>
              {active.title}
            </Link>
          </h3>
          <small>
            {code(active)} · {active.area}
          </small>
          <dl>
            <dt>Era</dt>
            <dd>{categories[category(active)]}</dd>
            <dt>Periode</dt>
            <dd>{active.period}</dd>
            <dt>Sumber</dt>
            <dd>
              <a
                href={active.url}
                title={active.source}
                target="_blank"
                rel="noreferrer"
              >
                {active.source} ↗
              </a>
            </dd>
          </dl>
        </div>
        <button
          disabled={n < 2}
          aria-label="Jilid berikutnya"
          onClick={() => move(1)}
        >
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
export default function NusantaraArchivalShelf({
  matches,
  reset,
}: {
  matches: HistoricalChapter[];
  reset: () => void;
}) {
  const [mode, setMode] = useState(0),
    [era, setEra] = useState(0),
    [area, setArea] = useState(0);
  const [slug, select] = useState("majapahit");
  const items = useMemo(
    () =>
      matches.filter(
        (c) =>
          (!era || category(c) === era) &&
          (!area ||
            c.nodes.some((n) => {
              if (n.region === "Bali–Nusa Tenggara")
                return c.slug === "tambora" ? area === 6 : area === 5;
              return area === 5
                ? n.region === "Maluku"
                : n.region === areas[area];
            })),
      ),
    [matches, era, area],
  );
  const active = items.find((c) => c.slug === slug) ?? items[0];
  return (
    <>
      <div className="catalogTitle flex items-center gap-3 mb-4">
        <BookOpen className="accent" size={25} />
        <h2>Katalog Bab</h2>
        <span className="count">{items.length} Bab</span>
        <div className="grow border-t border-[var(--line)]" />
        <div className="view">
          {[Library, LayoutGrid, List].map((Icon, i) => (
            <button
              key={i}
              title={["Rak", "Grid", "List"][i]}
              aria-label={["Rak", "Kisi", "Daftar"][i]}
              aria-pressed={mode === i}
              onClick={() => setMode(i)}
            >
              <Icon />
            </button>
          ))}
        </div>
      </div>
      <div className="catalogFilters">
        <Filter
          name="Era katalog"
          labels={categories}
          value={era}
          select={setEra}
        />
        <Filter
          name="Wilayah katalog"
          labels={areas}
          value={area}
          select={setArea}
        />
      </div>
      {!active ? (
        <div className="paper p-6">
          <p>Tidak ada bab untuk kombinasi filter Atlas dan katalog ini.</p>
          <button
            className="accent font-bold"
            onClick={() => {
              setEra(0);
              setArea(0);
              reset();
            }}
          >
            Tampilkan seluruh bab
          </button>
        </div>
      ) : mode === 0 ? (
        <Volumes items={items} active={active} select={select} />
      ) : (
        <div
          className={
            mode === 2
              ? "grid gap-4 rows"
              : "grid gap-5 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr"
          }
        >
          {items.map((c) => (
            <article className="paper card overflow-hidden" key={c.slug}>
              <Link prefetch={false} href={"/bab/" + c.slug}>
                <div className="cover">
                  <Image
                    src={c.cover}
                    alt=""
                    unoptimized
                    width={617}
                    height={408}
                  />
                  <small>{code(c)}</small>
                </div>
                <div className="copy">
                  <small>{c.period}</small>
                  <h3>{c.title}</h3>
                  <span className="flex items-center gap-1">
                    <MapPin size={15} />
                    {c.area}
                  </span>
                  <p>{c.summary}</p>
                  <b>
                    Buka bab <ArrowRight />
                  </b>
                </div>
              </Link>
              <a
                className="source"
                href={c.url}
                target="_blank"
                rel="noreferrer"
              >
                <ScrollText /> Source · {c.source}
                <ArrowUpRight />
              </a>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
