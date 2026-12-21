"use client";
import { useState, useEffect, useId } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  Map,
  Images,
  ZoomIn,
  ZoomOut,
  Box,
  ScrollText,
} from "lucide-react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";
import Diorama from "./Diorama";
import ChronicleMap from "./ChronicleMap";
import Image from "next/image";
import { illustrations } from "@/data/illustrations";
import { paint, profiles } from "@/lib/era-motion";
import type { Era } from "@/data/nusantara";
import type { Frame } from "@/data/chronicle";

export default function Walkthrough({
  steps,
  era,
  slug,
}: {
  steps: Frame[];
  era: Era;
  slug: string;
}) {
  const [i, go] = useState(0),
    [running, run] = useState(false),
    [cinema, watch] = useState(false);
  const [mapMode, setMapMode] = useState(false),
    [zoom, setZoom] = useState(false);
  const [leaf, setLeaf] = useState<{ from: number; to: number } | null>(null);
  const group = useId();
  const preference = useReducedMotion();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const reduced = ready && !!preference;
  const battle = steps.findIndex((s) => s.scene === "clash");
  const step = steps[i];
  const sceneActive = cinema && step.scene === "clash";
  const end = i === steps.length - 1;
  function turn(n: number) {
    setLeaf(n !== i && !sceneActive && !reduced ? { from: i, to: n } : null);
    go(n);
  }
  useEffect(() => {
    if (!running || sceneActive) return;
    const id = setTimeout(() => {
      setZoom(false);
      if (end) run(false);
      else turn(i + 1);
    }, 6000);
    return () => clearTimeout(id);
  }, [running, i, end, sceneActive, reduced]);
  function jump(n: number) {
    setZoom(false);
    watch(false);
    run(false);
    turn(n);
  }
  function view3D() {
    setLeaf(null);
    if (!step.scene) go(battle);
    watch(true);
    run(!reduced);
  }
  const transition = { duration: reduced ? 0 : 0.25 };
  const hidden = { opacity: 0, y: reduced ? 0 : 6 };
  const visible = { opacity: 1, y: 0 };
  const year = step.date;
  const [x, y, caption] = illustrations[slug][i];
  const point = x + "% " + y + "%";
  const camera = {
    duration: reduced ? 0 : 0.7,
    ease: [0.22, 1, 0.36, 1] as const,
  };
  const art = "/" + slug + "-" + i + ".webp";
  function narrative(s: Frame) {
    return (
      <>
        <h2>{s.title}</h2>
        <p>{s.body}</p>
        <div className="citation">
          <ScrollText size={15} />
          <a
            href={s.source.url}
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
            title={s.source.detail}
            aria-label={"Sumber · " + s.source.label + " — " + s.source.detail}
          >
            Sumber · {s.source.label}
          </a>
        </div>
      </>
    );
  }
  return (
    <section
      className="paper walkthrough chronicle"
      style={paint(era)}
      aria-label="Kronologi interaktif"
    >
      <LayoutGroup id={group}>
        <div className="chronology">
          {steps.map((s, n) => (
            <button
              key={n}
              onClick={() => jump(n)}
              aria-current={i === n ? "step" : undefined}
              aria-label={s.date + " · " + s.title}
            >
              <span>{s.dateLabel}</span>
              <i />
              {n === i && (
                <motion.b
                  layoutId="active-year"
                  transition={reduced ? transition : profiles[era].transition}
                />
              )}
            </button>
          ))}
        </div>
      </LayoutGroup>
      <div className="stage">
        <div className="modes">
          <div>
            <button
              aria-pressed={!sceneActive && !mapMode}
              onClick={() => {
                jump(i);
                setMapMode(false);
              }}
            >
              <Images />
              Ilustrasi
            </button>
            <button
              aria-pressed={!sceneActive && mapMode}
              onClick={() => {
                jump(i);
                setMapMode(true);
              }}
            >
              <Map />
              Peta &amp; Alur
            </button>
          </div>
          <div className="playback">
            <button aria-label="Reset" onClick={() => jump(0)}>
              <RotateCcw />
            </button>
            <button
              className="play"
              aria-label={running ? "Jeda" : "Putar"}
              onClick={() => {
                if (!sceneActive && !running && end) jump(0);
                run(!running);
              }}
            >
              {running ? <Pause /> : <Play />}
            </button>
          </div>
        </div>
        <div className="viewport">
          {sceneActive ? (
            <Diorama running={running} slug={slug} back={() => jump(i)} />
          ) : mapMode ? (
            <ChronicleMap
              ready={ready}
              era={era}
              frames={steps}
              index={i}
              jump={jump}
              reduced={reduced}
            />
          ) : (
            <div className="artWindow">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  className="illustration"
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.16 }}
                >
                  <motion.div
                    className="lens"
                    style={{ transformOrigin: point }}
                    initial={
                      reduced
                        ? false
                        : {
                            scale: 1.16,
                            x: (i % 2 ? 1 : -1) * 2 + "%",
                            y: "1%",
                          }
                    }
                    animate={{ scale: zoom ? 1.38 : 1, x: "0%", y: "0%" }}
                    transition={camera}
                  >
                    <Image
                      src={art}
                      alt={"Rekonstruksi artistik · " + step.title}
                      unoptimized
                      loading="eager"
                      width={1024}
                      height={300}
                      style={{ objectPosition: point }}
                    />
                  </motion.div>
                  <button
                    type="button"
                    className="hotspot"
                    aria-label={caption}
                    title={caption}
                    aria-pressed={zoom}
                    style={{ left: x + "%", top: y + "%" }}
                    onClick={() => {
                      run(false);
                      setZoom(!zoom);
                    }}
                  >
                    1
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
          {leaf && !reduced && !sceneActive && (
            <div
              key={leaf.to}
              className={
                "turnScene " + (leaf.to < leaf.from ? "reverseTurn" : "")
              }
              aria-hidden="true"
              onAnimationEnd={(event) => {
                if (event.animationName === "paperTurn") setLeaf(null);
              }}
            >
              <div className="leafShadow" />
              <div className="turnLeaf">
                {[leaf.from, leaf.to].map((page, side) => {
                  const [u, v] = illustrations[slug][page];
                  return (
                    <div key={page} className={side ? "verso" : "recto"}>
                      <div className="leafPrint">
                        {mapMode ? (
                          <>
                            <strong>{steps[page].region.name}</strong>
                            <span>{steps[page].stamp}</span>
                          </>
                        ) : (
                          <Image
                            src={"/" + slug + "-" + page + ".webp"}
                            unoptimized
                            alt=""
                            width={1024}
                            height={300}
                            style={{ objectPosition: u + "% " + v + "%" }}
                          />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
        <div className="plateFoot">
          {sceneActive ? (
            <button
              className="accent"
              onClick={() => {
                jump(i);
                setMapMode(false);
              }}
            >
              Kembali ke ilustrasi
            </button>
          ) : mapMode ? (
            <>
              <strong>{step.region.name}</strong>
              <span>{step.route ? "Rute skematis" : "Area sorotan"}</span>
            </>
          ) : (
            <button
              className="focusNote"
              aria-pressed={zoom}
              onClick={() => {
                run(false);
                setZoom(!zoom);
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.strong
                  key={i}
                  initial={hidden}
                  animate={visible}
                  exit={{ opacity: 0 }}
                  transition={transition}
                >
                  Rekonstruksi · {caption}
                </motion.strong>
              </AnimatePresence>
              {zoom ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
            </button>
          )}
        </div>
      </div>
      <div className="story">
        <div className="copy">
          <small>
            LANGKAH {i + 1}/5 <span>·</span>
            <AnimatePresence initial={false} mode="wait">
              <motion.span
                key={year}
                initial={{ opacity: 0, y: reduced ? 0 : 10 }}
                animate={visible}
                exit={{ opacity: 0, y: reduced ? 0 : -10 }}
                transition={{ duration: reduced ? 0 : 0.16 }}
              >
                {year}
              </motion.span>
            </AnimatePresence>
          </small>
          <div className="measure" aria-live="polite">
            {steps.map((s, n) => (
              <div className="textBlock reserve" aria-hidden="true" key={n}>
                {narrative(s)}
              </div>
            ))}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                className="textBlock"
                key={i}
                initial={hidden}
                animate={visible}
                exit={{ opacity: 0 }}
                transition={transition}
              >
                {narrative(step)}
              </motion.div>
            </AnimatePresence>
          </div>
          {battle >= 0 && (
            <button
              className="optionalScene"
              onClick={sceneActive ? () => jump(i) : view3D}
            >
              <Box size={15} />
              {sceneActive
                ? "Tutup diorama"
                : "Diorama 3D · " + steps[battle].date}
            </button>
          )}
          <div className="neighbors mt-auto">
            <button onClick={() => jump(i - 1)} disabled={!i}>
              <ArrowLeft />
              Sebelumnya
            </button>
            <button onClick={() => jump(i + 1)} disabled={end}>
              Berikutnya
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
