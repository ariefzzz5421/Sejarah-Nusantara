import { useRef, useState, useEffect } from "react";
import { Plus, Minus, Maximize, Minimize, X, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { routes, type HistoricalChapter, type Region } from "@/data/nusantara";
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
  matches,
  place,
  layers,
  a,
  b,
}: {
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
  const routeKey = lanes.map((r) => r.start).join("-");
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
  }, [a, b, place, layers]);
  useEffect(() => {
    const box = scroll.current!;
    const target = matches
      .flatMap((c) => c.nodes)
      .find((n) => !place || place === n.region);
    const x =
      !target && place === "Papua"
        ? 0.88
        : !target && place === "Bali–Nusa Tenggara"
          ? 0.54
          : target && matches.length < 4
            ? (target.lon - 90) / 56
            : 0.5;
    box.scrollLeft = box.scrollWidth * x - box.clientWidth / 2;
    box.scrollTop =
      box.scrollHeight *
        (target && matches.length < 4 ? (7 - target.lat) / 19 : 0.5) -
      box.clientHeight / 2;
  }, [zoom, big, a, b, place]);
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
      <div
        className="pan"
        ref={scroll}
        onPointerDown={(e) => {
          if (
            e.pointerType === "mouse" &&
            !(e.target as Element).closest("button")
          ) {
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
            {layers[1] &&
              lanes.map((r) => (
                <motion.path
                  key={r.d}
                  d={r.d}
                  initial={animate ? { opacity: 0 } : false}
                  animate={{ opacity: 1 }}
                  stroke="#a5411d"
                  fill="none"
                  strokeDasharray="6 5"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                />
              ))}
            {layers[1] && animate && (
              <motion.g
                key={routeKey}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                {lanes.map((r) => (
                  <circle key={r.d} r="3" fill="#9a3412">
                    <animateMotion
                      dur="5s"
                      path={r.d}
                      repeatCount="1"
                      fill="freeze"
                    />
                  </circle>
                ))}
              </motion.g>
            )}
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
              return (
                <motion.button
                  key={n.name}
                  initial={animate ? { opacity: 0, scale: 0.75 } : false}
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
                  onClick={() => pick(chosen ? "" : c.slug)}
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
      </div>
      <div className="zoom">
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
              Titik sejarah
            </>
          )}
          {layers[1] && (
            <>
              <i />
              Jalur rempah
            </>
          )}
        </div>
      )}
      {zoom === 1 && !big && (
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
