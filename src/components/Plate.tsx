import { useRef, useState, useEffect } from "react";
import { Plus, Minus, Maximize, Minimize, X, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import EraRoute, { Hatch } from "./EraRoute";
import { entrance, profiles } from "@/lib/era-motion";
import {
  eras,
  type Era,
  routes,
  type HistoricalChapter,
  type Region,
} from "@/data/nusantara";
import Link from "next/link";

const labels = [
  ["SUMATERA", 198, 144, 47],
  ["KALIMANTAN", 452, 116],
  ["SULAWESI", 633, 173],
  ["JAWA", 390, 273, 8],
  ["MALUKU", 784, 240],
  ["PAPUA", 987, 246, 13],
  ["BALI & NUSA TENGGARA", 674, 368],
  ["Samudra Hindia", 132, 301],
  ["Samudra Pasifik", 882, 53],
  ["Laut Jawa", 418, 246],
  ["Laut Banda", 712, 255],
  ["Laut Cina Selatan", 337, 53],
] as const;
export default function Plate({
  era,
  focus,
  pause,
  matches,
  place,
  layers,
  a,
  b,
}: {
  era?: Era;
  focus?: HistoricalChapter;
  pause: () => void;
  matches: HistoricalChapter[];
  place: Region | "";
  layers: boolean[];
  a: number;
  b: number;
}) {
  const [zoom, setZoom] = useState(1),
    [big, fullscreen] = useState(false),
    [selected, pick] = useState("");
  const scroll = useRef<HTMLDivElement>(null);
  const drag = useRef<number[]>([]);
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const animate = mounted && !reduce;
  const lanes = routes.filter((r) => r.end >= a && r.start <= b);
  const subject = focus?.nodes.find((n) => !place || n.region === place);
  const camera = subject && !reduce && zoom === 1 && !big;
  const center = subject
    ? [(subject.lon - 90) / 56, (7 - subject.lat) / 19]
    : [0.5, 0.5];
  // Measure in the unzoomed coordinate system, including labels offset from a pin.
  const [bounds, setBounds] = useState([0, 1, 0, 1]);
  useEffect(() => {
    const box = scroll.current!;
    if (!camera || !layers[0]) return;
    function measure() {
      const map = box.getBoundingClientRect();
      const tags = Array.from(box.querySelectorAll(".tag,.pin .dot"), (el) =>
        el.getBoundingClientRect(),
      );
      if (!tags.length || !map.width || !map.height) return;
      setBounds([
        Math.min(...tags.map((t) => (t.left - map.left) / map.width)) -
          5 / map.width,
        Math.max(...tags.map((t) => (t.right - map.left) / map.width)) +
          5 / map.width,
        Math.min(...tags.map((t) => (t.top - map.top) / map.height)) -
          5 / map.height,
        Math.max(...tags.map((t) => (t.bottom - map.top) / map.height)) +
          5 / map.height,
      ]);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    // The pin's entrance may also be scaling during the first measurement.
    const id = setTimeout(measure, 480);
    return () => {
      observer.disconnect();
      clearTimeout(id);
    };
  }, [camera, era, layers, place]);
  const cameraScale = camera
    ? Math.max(
        1,
        Math.min(
          1.27,
          1 / (bounds[1] - bounds[0]),
          1 / (bounds[3] - bounds[2]),
        ),
      )
    : 1;
  function target(fraction: number, axis: number) {
    const margin = (cameraScale - 1) / 2;
    const min = Math.max(-margin, margin - bounds[axis] * cameraScale);
    const max = Math.min(margin, 1 + margin - bounds[axis + 1] * cameraScale);
    return 100 * Math.max(min, Math.min(max, (0.5 - fraction) * 0.6)) + "%";
  }
  const national = era === 4 && (focus?.start ?? b) >= 1945;
  const signals = national
    ? [
        ...new Set(
          matches
            .filter((c) => !focus || c.start <= focus.start)
            .flatMap((c) => c.nodes)
            .filter((n) => !place || place === n.region)
            .map(
              (n) =>
                "M" +
                (n.lon - 90) * 20 +
                " " +
                (7 - n.lat) * 20 +
                " Q400 180 337 264",
            ),
        ),
      ]
    : [];
  // Use an existing marker as the anchor only while neighboring events coexist.
  const groups = new Map<
    string,
    { c: HistoricalChapter; n: HistoricalChapter["nodes"][number] }[]
  >();
  for (const c of matches)
    for (const n of c.nodes) {
      if (place && n.region !== place) continue;
      const key = n.cluster ?? n.name;
      const group = groups.get(key) ?? [];
      if (n.cluster) group.push({ c, n });
      else group.unshift({ c, n });
      groups.set(key, group);
    }
  const activeGroup = [...groups.values()].find((g) =>
    g.some(({ c }) => c.slug === selected),
  );
  const chapter = matches.find((c) => c.slug === selected);
  useEffect(() => {
    pick("");
  }, [a, b, place, layers, focus]);
  useEffect(() => {
    const box = scroll.current!;
    const target =
      subject ??
      matches.flatMap((c) => c.nodes).find((n) => !place || place === n.region);
    const x =
      !target && place === "Papua"
        ? 0.88
        : !target && place === "Bali–Nusa Tenggara"
          ? 0.54
          : target && (subject || matches.length < 4)
            ? (target.lon - 90) / 56
            : 0.5;
    box.scrollLeft = box.scrollWidth * x - box.clientWidth / 2;
    box.scrollTop =
      box.scrollHeight *
        (target && (subject || matches.length < 4)
          ? (7 - target.lat) / 19
          : 0.5) -
      box.clientHeight / 2;
  }, [zoom, big, a, b, place, subject]);
  useEffect(() => {
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (selected) pick("");
        else fullscreen(false);
      }
    }
    window.addEventListener("keydown", escape);
    if (big) document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", escape);
      document.body.style.overflow = "";
    };
  }, [big, selected]);
  return (
    <div className={"plate " + (big ? "big" : zoom === 1 ? "rest" : "")}>
      <div className="cameraFrame">
        <motion.div
          animate={{
            scale: cameraScale,
            x: camera ? target(center[0], 0) : "0%",
            y: camera ? target(center[1], 2) : "0%",
          }}
          transition={{
            duration: reduce || big || zoom !== 1 ? 0 : 1.25,
            ease: [0.4, 0, 0.2, 1],
          }}
          className="pan"
          ref={scroll}
          onPointerDown={(e) => {
            if (
              e.pointerType === "mouse" &&
              !(e.target as Element).closest("button")
            ) {
              pause();
              const box = e.currentTarget;
              box.setPointerCapture(e.pointerId);
              drag.current = [
                e.clientX + box.scrollLeft,
                e.clientY + box.scrollTop,
              ];
              pick("");
            }
          }}
          onPointerMove={(e) => {
            if (drag.current.length && e.buttons) {
              e.currentTarget.scrollLeft = drag.current[0] - e.clientX;
              e.currentTarget.scrollTop = drag.current[1] - e.clientY;
            }
          }}
          onLostPointerCapture={() => (drag.current = [])}
        >
          <div
            className="world"
            style={{
              width: zoom * 100 + "%",
              minWidth: big
                ? "max(" + zoom * 294 + "dvh, " + zoom * 820 + "px)"
                : zoom === 1
                  ? "0"
                  : Math.max(zoom * 620, 930) + "px",
            }}
          >
            <svg
              viewBox="0 0 1120 380"
              role="img"
              aria-label="Kepulauan Nusantara dan koridor pelayaran antarpulau"
            >
              <defs>
                <Hatch />
                <pattern
                  id="grid"
                  width="100"
                  height="100"
                  patternUnits="userSpaceOnUse"
                  y="40"
                >
                  <path
                    d="M100 0H0V100"
                    fill="none"
                    stroke="#665736"
                    opacity=".3"
                    strokeWidth=".85"
                  />
                </pattern>
              </defs>

              <rect width="1120" height="380" fill="url(#grid)" />
              <path
                d="M0 140H1120"
                stroke="#675a39"
                strokeDasharray="5 5"
                opacity=".35"
              />
              {era === 0 && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.32 }}
                  transition={reduce ? { duration: 0 } : profiles[0].transition}
                  fill="none"
                  stroke="var(--era-accent)"
                  strokeWidth="2"
                  strokeDasharray="3 4"
                >
                  {matches
                    .flatMap((c) => c.nodes)
                    .map((n) => (
                      <ellipse
                        key={n.name}
                        cx={(n.lon - 90) * 20}
                        cy={(7 - n.lat) * 20}
                        rx="52"
                        ry="34"
                      />
                    ))}
                </motion.g>
              )}
              {layers[1] && era === 3 && (
                <path
                  d="M301 257L399 211L588 244L804 218L599 298L394 271Z"
                  fill="url(#survey-lines)"
                  opacity=".42"
                />
              )}
              {layers[1] &&
                lanes.map((r) => {
                  const d =
                    era === 3
                      ? r.start === 1600
                        ? "M173 379 L301 257 L399 211 L588 244 L804 218"
                        : r.start === 1200
                          ? "M199 77L339 204L588 244L804 218L748 125"
                          : "M748 125L804 218L839 153 M748 125L599 87L588 244"
                      : r.d;
                  return era === undefined ? (
                    <path
                      key={d}
                      d={d}
                      stroke="#a5411d"
                      fill="none"
                      strokeDasharray="6 5"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                    />
                  ) : (
                    <EraRoute key={era + d} d={d} era={era} live={animate} />
                  );
                })}
              {layers[0] &&
                signals.map((d) => (
                  <g key={d} opacity=".48">
                    <EraRoute d={d} era={4} live={animate} />
                  </g>
                ))}
              <g
                className="swells"
                fill="none"
                stroke="#2e6f73"
                strokeWidth="1.6"
                opacity=".14"
              >
                {[0, 1, 2].map((i) => (
                  <path
                    key={i}
                    transform={"translate(0 " + i * 6 + ")"}
                    d="M67 277q13 -6 26 0t26 0t26 0t26 0t26 0 M654 40q10 -5 20 0t20 0t20 0t20 0 M876 311q12 -6 24 0t24 0t24 0t24 0"
                  />
                ))}
              </g>
              {layers[2] &&
                labels.map(([s, x, y, r], i) => (
                  <text
                    key={s}
                    transform={
                      "translate(" + x + " " + y + ") rotate(" + (r || 0) + ")"
                    }
                    textAnchor="middle"
                    className={i > 6 ? "ocean" : "island"}
                  >
                    {s}
                  </text>
                ))}
              <image
                className="northRose"
                href="/compass.svg"
                x="1004"
                y="31"
                width="83"
                height="83"
                style={{ filter: "grayscale(.78)" }}
                opacity=".84"
              />
              <text
                x="1045"
                y="26"
                textAnchor="middle"
                fontFamily="serif"
                fontSize="13"
              >
                U
              </text>
              <image
                className="atlasShip"
                href="/ship.svg"
                x="85"
                y="198"
                width="97"
                height="83"
                opacity=".79"
              />
            </svg>
            {layers[0] &&
              [...groups.values()].map((group) => {
                const { c, n } = group[0];
                const key = n.cluster ?? n.name;
                const title =
                  group.length === 1
                    ? n.name
                    : key === "Majapahit"
                      ? "Jatim"
                      : key === "Blanjong"
                        ? "Bali"
                        : key === "Sriwijaya"
                          ? "Musi"
                          : "Jakarta";
                const chosen = group.some((item) => item.c === chapter);
                const lit = group.some((item) => item.c === focus);
                return (
                  <motion.button
                    key={n.name + era}
                    initial={animate ? entrance(era ?? 1) : false}
                    transition={
                      animate ? profiles[era ?? 1].transition : { duration: 0 }
                    }
                    data-lit={lit}
                    data-era={era}
                    animate={{ opacity: 1, scale: 1 }}
                    data-label={key}
                    aria-label={group.map((item) => item.n.name).join(", ")}
                    className={
                      "pin " +
                      n.side +
                      (n.name === "Maros"
                        ? " maros"
                        : n.name === "Gowa-Tallo"
                          ? " gowa"
                          : "") +
                      (chosen ? " chosen" : "")
                    }
                    style={{
                      left: ((n.lon - 90) / 56) * 100 + "%",
                      top: ((7 - n.lat) / 19) * 100 + "%",
                    }}
                    onClick={() => {
                      pause();
                      pick(chosen ? "" : lit && focus ? focus.slug : c.slug);
                    }}
                    aria-expanded={chosen}
                  >
                    <span
                      className="halo"
                      style={{
                        width: a === b ? 30 : b - a < 200 ? 40 : 48,
                        height: a === b ? 30 : b - a < 200 ? 40 : 48,
                      }}
                    />
                    <span className="dot" />
                    <span className="tag">
                      {title}
                      {group.length > 1 && <b>{group.length}</b>}
                    </span>
                  </motion.button>
                );
              })}
          </div>
        </motion.div>
      </div>
      {focus && !chapter && (
        <>
          <Link
            className="tourNote"
            prefetch={false}
            href={"/bab/" + focus.slug}
            onFocus={pause}
          >
            <span>
              {subject?.name} · {focus.steps[0].title}
            </span>
            <ArrowRight size={14} />
          </Link>
          {!reduce && era !== undefined && (
            <motion.b
              key={era}
              aria-hidden
              className="eraStamp"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: [0, 0.94, 0.94, 0], scale: 1 }}
              transition={{ duration: 1.1, times: [0, 0.16, 0.72, 1] }}
            >
              {eras[era].name}
            </motion.b>
          )}
        </>
      )}
      <div className="zoom" onClick={pause}>
        <button
          aria-label="Perbesar"
          disabled={zoom >= 2.5}
          onClick={() => setZoom(zoom + 0.5)}
        >
          <Plus />
        </button>
        <button
          aria-label="Perkecil"
          disabled={zoom <= 1}
          onClick={() => setZoom(zoom - 0.5)}
        >
          <Minus />
        </button>
        <button
          aria-label={big ? "Tutup layar penuh" : "Layar penuh"}
          onClick={() => {
            fullscreen(!big);
            setZoom(1);
          }}
        >
          {big ? <Minimize /> : <Maximize />}
        </button>
      </div>
      {(layers[0] || layers[1]) && (
        <div className="legend">
          {layers[0] && (
            <>
              <span className="dot" />
              {signals.length ? "Sinyal simbolis" : "Titik sejarah"}
            </>
          )}
          {layers[1] && (
            <>
              <i />
              Skema pelayaran
            </>
          )}
        </div>
      )}
      {zoom === 1 && !big && !camera && (
        <div className="scale">
          <div />
          500 km
        </div>
      )}
      {chapter && (
        <div className="preview paper">
          <button
            aria-label="Tutup"
            className="float-right"
            onClick={() => pick("")}
          >
            <X />
          </button>
          {activeGroup && activeGroup.length > 1 && (
            <div className="choices">
              {activeGroup.map(({ c, n }) => (
                <button
                  key={c.slug}
                  aria-pressed={c === chapter}
                  onClick={() => pick(c.slug)}
                >
                  {n.name}
                </button>
              ))}
            </div>
          )}
          <small>{chapter.period}</small>
          <h3>{chapter.title}</h3>
          <p>{chapter.summary}</p>
          <Link href={"/bab/" + chapter.slug}>
            Buka bab <ArrowRight />
          </Link>
        </div>
      )}
    </div>
  );
}
