"use client";
import { useEffect, useRef, useState } from "react";
import { RotateCcw, RotateCw } from "lucide-react";
import type { makeDiorama } from "./scene";
type Stage = ReturnType<typeof makeDiorama>;
export default function Diorama({
  slug,
  running,
  back,
}: {
  slug: string;
  running: boolean;
  back: () => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const model = useRef<Stage | null>(null);
  const [state, show] = useState("loading");
  const [retry, reload] = useState(0);
  useEffect(() => {
    let live = true;
    const el = canvas.current!;
    const fail = () => {
      if (live) show("error");
    };
    el.addEventListener("webglcontextlost", fail);
    import("./scene")
      .then(({ makeDiorama }) => {
        if (!live) return;
        model.current = makeDiorama(el, slug);
        show("ready");
      })
      .catch(fail);
    return () => {
      live = false;
      el.removeEventListener("webglcontextlost", fail);
      model.current?.dispose();
      model.current = null;
    };
  }, [slug, retry]);
  useEffect(() => {
    model.current?.play(running && state === "ready");
  }, [running, state]);
  return (
    <div className="cinema">
      <canvas
        key={retry}
        ref={canvas}
        aria-label="Diorama dua kelompok bertempur, tokoh anonim"
      />
      {state === "ready" ? (
        <>
          <span>Rekonstruksi artistik</span>
          <div>
            <button
              aria-label="Putar kamera ke kiri"
              onClick={() => model.current?.turn(-0.25)}
            >
              <RotateCcw />
            </button>
            <button
              aria-label="Putar kamera ke kanan"
              onClick={() => model.current?.turn(0.25)}
            >
              <RotateCw />
            </button>
          </div>
        </>
      ) : (
        <aside role="status">
          {state === "loading" ? (
            "Menyiapkan diorama…"
          ) : (
            <>
              <p>
                Adegan 3D tidak dapat dimuat. Periksa dukungan WebGL di browser.
              </p>
              <button
                onClick={() => {
                  show("loading");
                  reload((n) => n + 1);
                }}
              >
                Coba lagi
              </button>{" "}
              · <button onClick={back}>Buka diagram</button>
            </>
          )}
        </aside>
      )}
    </div>
  );
}
