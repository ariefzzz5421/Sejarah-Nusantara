"use client";
import { useEffect, useRef, useState } from "react";
import {
  MapPin,
  Globe2,
  ChevronDown,
  Layers,
  Landmark,
  Ship,
  Flag,
  Mountain,
  LayoutGrid,
  List,
  ArrowUpRight,
  RotateCcw,
  Castle,
  Play,
  Pause,
  X,
  ArrowRight,
  BookOpen,
  Check,
  ScrollText,
} from "lucide-react";
import {
  chapters,
  eras,
  regions,
  yearText,
  context,
  references,
  type Region,
} from "@/data/nusantara";
import Link from "next/link";
import Image from "next/image";
import Plate from "./Plate";
const ticks = [-40000, 1, 500, 1000, 1500, 1700, 1900, 1949];
const icons = [Mountain, Ship, Landmark, Castle, Flag];
type Span = [number, number];
const full: Span = [-40000, 1949];
function position(y: number) {
  const n = ticks.findIndex((t) => y <= t);
  return n <= 0
    ? 0
    : ((n - 1 + (y - ticks[n - 1]) / (ticks[n] - ticks[n - 1])) / 7) * 100;
}
function year(x: number) {
  const n = Math.min(6, Math.floor((x * 7) / 100));
  return (
    Math.round(ticks[n] + (ticks[n + 1] - ticks[n]) * ((x * 7) / 100 - n)) || 1
  );
}
export default function ChronoAtlasMap() {
  const [range, setRange] = useState<Span>(full),
    [place, choose] = useState<Region | "">(""),
    [list, toggle] = useState(false);
  const [layers, setLayers] = useState([true, true, true]),
    [menu, expand] = useState(false);
  const [playing, play] = useState(false);
  const [a, b] = range;
  const active = eras.findIndex((e) => a === e.start && b === e.end);
  const all = a === full[0] && b === full[1];
  const intersects = ({ start, end }: { start: number; end: number }) =>
    end >= a && start <= b;
  const matches = chapters.filter(
    (c) => intersects(c) && (!place || c.nodes.some((n) => n.region === place)),
  );
  const pop = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function close(e: Event) {
      if (!pop.current?.contains(e.target as Node)) expand(false);
    }
    window.addEventListener("pointerdown", close);
    return () => window.removeEventListener("pointerdown", close);
  }, []);
  function select(i: number) {
    const e = eras[i];
    setRange(e ? [e.start, e.end] : full);
  }
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      if (active === 4) play(false);
      else select(active + 1);
    }, 3200);
    return () => clearTimeout(t);
  }, [active, playing]);
  function reset() {
    choose("");
    play(false);
    select(-1);
  }
  return (
    <main className="wrap">
      <div className="heading">
        <h1>Atlas Sejarah Nusantara</h1>
        <div className="flex gap-2 tools">
          <label className="control">
            <MapPin />
            {place || "Semua Wilayah"}
            <ChevronDown size={15} />
            <select
              value={place}
              aria-label="Wilayah"
              onChange={(e) => choose(e.target.value as Region | "")}
            >
              <option value="">Semua Wilayah</option>
              {regions.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
          <div
            className="relative"
            ref={pop}
            onKeyDown={(e) => {
              if (e.key === "Escape") expand(false);
            }}
          >
            <button
              className="control"
              aria-expanded={menu}
              onClick={() => expand(!menu)}
            >
              <Layers />
              Lapisan
              <ChevronDown size={15} />
            </button>
            {menu && (
              <div className="popover">
                {["Titik sejarah", "Jalur rempah", "Nama wilayah"].map(
                  (l, i) => (
                    <button
                      key={l}
                      aria-pressed={layers[i]}
                      onClick={() =>
                        setLayers(layers.map((v, j) => (j === i ? !v : v)))
                      }
                    >
                      {l}
                      {layers[i] && <Check />}
                    </button>
                  ),
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="tabs">
        {[{ name: "Semua Era" }, ...eras].map((e, i) => {
          const Icon = i ? icons[i - 1] : Globe2;
          return (
            <button
              key={e.name}
              aria-pressed={i === 0 ? all : active === i - 1}
              onClick={() => {
                play(false);
                select(i - 1);
              }}
            >
              <Icon />
              {e.name}
            </button>
          );
        })}
      </div>
      <section className="paper overflow-hidden" aria-label="Peta kronologi">
        <Plate matches={matches} place={place} layers={layers} a={a} b={b} />
        <div className="timeline">
          <button
            className="play"
            aria-label={playing ? "Jeda era" : "Putar era"}
            onClick={() => {
              if (!playing) select(active === 4 ? 0 : active + 1);
              play(!playing);
            }}
          >
            {playing ? <Pause /> : <Play />}
          </button>
          <div className="timevalue">
            <strong>Linimasa</strong>
            <small>
              {yearText(a)} – {yearText(b)}
            </small>
          </div>
          <div
            className={"track " + (position(b) - position(a) < 7 ? "near" : "")}
          >
            <div
              className="rule"
              onClick={(e) => {
                const box = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - box.left) / box.width) * 100;
                play(false);
                setRange(
                  x < (position(a) + position(b)) / 2
                    ? [year(x), b]
                    : [a, year(x)],
                );
              }}
            >
              <div
                style={{
                  left: position(a) + "%",
                  right: 100 - position(b) + "%",
                }}
              />
            </div>
            {ticks.map((t, i) => (
              <button
                key={t}
                className="tick"
                style={{ left: position(t) + "%" }}
                onClick={() => {
                  play(false);
                  setRange([t, t]);
                }}
              >
                {yearText(t)}
              </button>
            ))}
            {range.map((y, i) => (
              <input
                type="range"
                key={i}
                min={0}
                max={100}
                step="any"
                aria-label={i ? "Tahun akhir" : "Tahun awal"}
                aria-valuetext={yearText(y)}
                value={position(y)}
                style={{ zIndex: i === 0 && b === 1949 ? 3 : 2 }}
                onKeyDown={(e) => {
                  if (e.key.startsWith("Arrow")) {
                    e.preventDefault();
                    const change =
                      e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 1;
                    const v = Math.max(
                      -40000,
                      Math.min(1949, y + change || change),
                    );
                    play(false);
                    setRange(i ? [a, Math.max(v, a)] : [Math.min(v, b), b]);
                  }
                }}
                onChange={(e) => {
                  play(false);
                  const v = year(+e.target.value);
                  setRange(i ? [a, Math.max(v, a)] : [Math.min(v, b), b]);
                }}
              />
            ))}
          </div>
          <button className="square" aria-label="Reset filter" onClick={reset}>
            <RotateCcw />
          </button>
        </div>
      </section>
      <section id="katalog">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="accent" size={25} />
          <h2>Katalog Bab</h2>
          <span className="count">{matches.length} Bab</span>
          <div className="grow border-t border-[var(--line)]" />
          <div className="view">
            {[LayoutGrid, List].map((Icon, i) => (
              <button
                key={i}
                aria-pressed={list === !!i}
                aria-label={i ? "Daftar" : "Kisi"}
                onClick={() => toggle(!!i)}
              >
                <Icon />
              </button>
            ))}
          </div>
        </div>
        <div
          className={
            list
              ? "grid gap-4 rows"
              : "grid gap-5 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr"
          }
        >
          {matches.map((c) => {
            const index = chapters.indexOf(c);
            return (
              <article className="paper card overflow-hidden" key={c.slug}>
                <Link href={"/bab/" + c.slug}>
                  <div className="cover">
                    <Image
                      src={c.cover}
                      alt=""
                      unoptimized
                      width={617}
                      height={408}
                    />
                    <small>BAB {String(index + 1).padStart(2, "0")}</small>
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
                  <ScrollText />
                  Source · {c.source}
                  <ArrowUpRight />
                </a>
              </article>
            );
          })}
        </div>
        {!matches.length && (
          <div className="paper p-6">
            <p>Belum ada bab lengkap untuk wilayah dan rentang ini.</p>
            <button className="accent mt-2 font-bold" onClick={reset}>
              Tampilkan seluruh bab
            </button>
          </div>
        )}
        <details
          className="paper mt-5 p-5"
          key={place + matches.length}
          open={!!place || !matches.length}
        >
          <summary>Konteks lintas kepulauan</summary>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
            {eras.map((e, i) => {
              if (!intersects(e)) return null;
              return (
                <div key={e.name}>
                  <h3>{e.name}</h3>
                  <small>
                    {yearText(e.start)} – {yearText(e.end)}
                  </small>
                  {regions
                    .filter((r) => !place || place === r)
                    .map((r) => (
                      <p key={r}>
                        <b>{r}</b> · {context[r][i]}
                      </p>
                    ))}
                </div>
              );
            })}
          </div>
          <p className="mt-4">
            Topik pengantar mencakup seluruh era terkait. Batas era dapat
            bertumpang tindih.
          </p>
          {references.map(([label, url]) => (
            <a className="source" key={url} href={url}>
              {label}
              <ArrowUpRight />
            </a>
          ))}
        </details>
      </section>
    </main>
  );
}
