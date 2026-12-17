"use client";
import { useState, useEffect, useId } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  Map,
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
import type { Frame } from "@/data/chronicle";

export default function Walkthrough({
  steps,
  cover,
  slug,
}: {
  steps: Frame[];
  cover: string;
  slug: string;
}) {
  const [i, go] = useState(0),
    [running, run] = useState(false),
    [cinema, watch] = useState(false);
  const group = useId();
  const reduced = !!useReducedMotion();
  const battle = steps.findIndex((s) => s.scene === "clash");
  const step = steps[i];
  const sceneActive = cinema && step.scene === "clash";
  const end = i === steps.length - 1;
  useEffect(() => {
    if (!running || sceneActive) return;
    const id = setTimeout(() => {
      if (end) run(false);
      else go(i + 1);
    }, 6000);
    return () => clearTimeout(id);
  }, [running, i, end, sceneActive]);
  function jump(n: number) {
    watch(false);
    run(false);
    go(n);
  }
  function view3D() {
    if (!step.scene) go(battle);
    watch(true);
    run(!reduced);
  }
  const transition = { duration: reduced ? 0 : 0.25 };
  const hidden = { opacity: 0, y: reduced ? 0 : 6 };
  const visible = { opacity: 1, y: 0 };
  const year = step.date;
  const art = slug === "majapahit" ? "/majapahit-" + i + ".webp" : cover;
  function narrative(s: Frame) {
    return (
      <>
        <h2>{s.title}</h2>
        <p>{s.body}</p>
        <div className="citation">
          <ScrollText size={15} />
          <span>Sumber · {s.source}</span>
        </div>
      </>
    );
  }
  return (
    <section
      className="paper walkthrough chronicle"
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
                <motion.b layoutId="active-year" transition={transition} />
              )}
            </button>
          ))}
        </div>
      </LayoutGroup>
      <div className="stage">
        <div className="modes">
          <div>
            <button aria-pressed={!sceneActive} onClick={() => jump(i)}>
              <Map />
              Diagram
            </button>
            {battle >= 0 && (
              <button aria-pressed={sceneActive} onClick={view3D}>
                <Box />
                Adegan 3D
              </button>
            )}
          </div>
          <div className="playback">
            <button aria-label="Reset" onClick={() => jump(0)}>
              <RotateCcw />
            </button>
            <button
              className="play"
              aria-label={running ? "Jeda" : "Putar"}
              onClick={() => {
                if (!sceneActive && !running && end) go(0);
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
          ) : (
            <ChronicleMap
              frames={steps}
              index={i}
              jump={jump}
              reduced={reduced}
            />
          )}
        </div>
        <div className="plateFoot">
          {sceneActive ? (
            "Rekonstruksi artistik · Tokoh anonim"
          ) : (
            <>
              <strong>{step.region.name}</strong>
              <span>Skema peristiwa</span>
            </>
          )}
        </div>
      </div>
      <div className="story">
        <div className="print">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={i}
              initial={hidden}
              animate={visible}
              exit={{ opacity: 0 }}
              transition={transition}
            >
              <Image
                src={art}
                alt=""
                unoptimized
                loading="eager"
                width={886}
                height={342}
                style={{
                  objectPosition: "50% " + [40, 25, 50, 65, 80][i] + "%",
                }}
              />
            </motion.div>
          </AnimatePresence>
        </div>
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
