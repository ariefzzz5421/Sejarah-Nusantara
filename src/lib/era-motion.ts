import { eras as archiveEras, type Era } from "@/data/nusantara";
import type { Transition } from "motion/react";
import type { CSSProperties } from "react";

// Atlas playback windows are independent of the archive's overlapping historical periods.
const windows = [
  [-70000, 1],
  [1, 1500],
  [1500, 1700],
  [1600, 1900],
  [1900, 1949],
] as const;
export const atlasEras = archiveEras.map(({ name }, index) => ({
  name,
  start: windows[index][0],
  end: windows[index][1],
}));
type Profile = {
  accent: string;
  tint: string;
  transition: Transition;
  ink: number;
};
export const profiles: Record<Era, Profile> = {
  0: {
    accent: "#78533B",
    tint: "#977254",
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
    ink: 0.9,
  },
  1: {
    accent: "#9A3D22",
    tint: "#2E6F73",
    transition: { type: "spring", stiffness: 170, damping: 24 },
    ink: 1.15,
  },
  2: {
    accent: "#1E5F47",
    tint: "#B47B2A",
    transition: { duration: 0.42, ease: [0.18, 0.88, 0.28, 1] },
    ink: 0.8,
  },
  3: {
    accent: "#5C4B3B",
    tint: "#475569",
    transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
    ink: 0.55,
  },
  4: {
    accent: "#B91C1C",
    tint: "#B91C1C",
    transition: { type: "spring", stiffness: 420, damping: 32 },
    ink: 0.45,
  },
};
export function paint(era?: Era) {
  const p = era === undefined ? undefined : profiles[era];
  return {
    "--era-accent": p?.accent ?? "#9A3412",
    "--era-tint": p?.tint ?? "#9A3412",
  } as CSSProperties;
}
// Overlapping trade and colonial dates use the chosen filter or chapter first.
export function eraOf(year: number): Era {
  return year < 1 ? 0 : year < 1500 ? 1 : year < 1700 ? 2 : year < 1900 ? 3 : 4;
}
export function entrance(era: Era) {
  return { opacity: 0, scale: era === 2 ? 1.15 : era === 3 ? 1 : 0.76 };
}
