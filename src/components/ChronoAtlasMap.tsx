"use client";
import { useEffect, useRef, useState } from "react";
import {
  MapPin,
  Globe2,
  ArrowUpRight,
  ChevronDown,
  Layers,
  Landmark,
  Ship,
  Flag,
  Mountain,
  RotateCcw,
  Castle,
  Play,
  Pause,
  X,
  Check,
} from "lucide-react";
import {
  chapters,
  regions,
  yearText,
  context,
  references,
  type Region,
} from "@/data/nusantara";
import Link from "next/link";
import NusantaraArchivalShelf from "./NusantaraArchivalShelf";
import { motion, useReducedMotion } from "motion/react";
import { atlasEras as eras, profiles, paint, eraOf } from "@/lib/era-motion";
import type { Era } from "@/data/nusantara";
import Plate from "./Plate";
const ticks = [-70000, 1, 500, 1000, 1500, 1700, 1900, 1949];
const icons = [Mountain, Ship, Landmark, Castle, Flag];
type Span = [number, number];
const full: Span = [-70000, 1949];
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
    [place, choose] = useState<Region | "">("");
  const [layers, setLayers] = useState([true, true, true]),
    [menu, expand] = useState(false);
  const [playing, play] = useState(false);
  const reduced = useReducedMotion();
  const [stop, seek] = useState(-1);
  const tour = chapters.filter(
    (c) => !place || c.nodes.some((n) => n.region === place),
  );
  const focus = tour[stop];
  function leaveTour() {
    play(false);
    seek(-1);
  }
  function travel(next: number) {
    const chapter = tour[next];
    if (!chapter) {
      leaveTour();
      return;
    }
    select(chapter.slug === "gowa-tallo" ? 2 : chapter.era);
    seek(next);
  }

  const [a, b] = range;
  const active = eras.findIndex((e) => a === e.start && b === e.end);
  const all = a === full[0] && b === full[1];
  const era: Era | undefined = all
    ? undefined
    : active >= 0
      ? (active as Era)
      : eraOf(b);
  const transition = reduced ? { duration: 0 } : profiles[era ?? 1].transition;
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
      if (stop + 1 >= tour.length) play(false);
      else travel(stop + 1);
    }, 4200);
    return () => clearTimeout(t);
  }, [stop, playing, place]);
  function reset() {
    choose("");
    leaveTour();
    select(-1);
  }
  return (
    <main className="wrap atlas" style={paint(era)}>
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
              onChange={(e) => {
                leaveTour();
                choose(e.target.value as Region | "");
              }}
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
                leaveTour();
                select(i - 1);
              }}
            >
              {(i === 0 ? all : active === i - 1) && (
                <motion.span
                  aria-hidden
                  className="eraPill"
                  layoutId="era-pill"
                  transition={transition}
                />
              )}
              <Icon />
              {e.name}
            </button>
          );
        })}
      </div>
      <section className="paper overflow-hidden" aria-label="Peta kronologi">
        <Plate
          era={era}
          focus={focus}
          pause={() => play(false)}
          matches={matches}
          place={place}
          layers={layers}
          a={a}
          b={b}
        />
        <div className="timeline">
          <button
            className="play"
            aria-label={playing ? "Jeda era" : "Putar era"}
            onClick={() => {
              if (!playing && (stop < 0 || stop === tour.length - 1)) {
                const from =
                  stop === -1 && active >= 0
                    ? tour.findIndex((c) => c.era === active)
                    : 0;
                travel(Math.max(0, from));
              }
              play(!playing);
            }}
          >
            {playing ? <Pause /> : <Play />}
          </button>
          <div className="timevalue">
            <strong>Linimasa</strong>
            <small>
              {focus
                ? (focus.tourLabel ?? yearText(focus.start))
                : yearText(a) + " – " + yearText(b)}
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
                leaveTour();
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
            <motion.div
              className="tourNeedle"
              aria-hidden
              initial={false}
              animate={{
                x: position(focus?.start ?? a) + "%",
                opacity: focus ? 1 : 0,
              }}
              transition={
                reduced || !focus
                  ? { duration: 0 }
                  : { duration: 1.35, ease: [0.4, 0, 0.2, 1] }
              }
            >
              <i />
            </motion.div>
            {ticks.map((t, i) => (
              <button
                key={t}
                className="tick"
                style={{ left: position(t) + "%" }}
                onClick={() => {
                  leaveTour();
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
                      -70000,
                      Math.min(1949, y + change || change),
                    );
                    leaveTour();
                    setRange(i ? [a, Math.max(v, a)] : [Math.min(v, b), b]);
                  }
                }}
                onChange={(e) => {
                  leaveTour();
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
        <NusantaraArchivalShelf matches={matches} reset={reset} />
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
            Rentang tahun adalah jendela pencarian. Topik dapat melintasi
            beberapa era. Garis pelayaran dan sinyal menggambarkan hubungan
            antardaerah secara skematis.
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
