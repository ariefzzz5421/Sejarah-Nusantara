import { motion } from "motion/react";
import type { Era } from "@/data/nusantara";
import { profiles } from "@/lib/era-motion";

export function Hatch() {
  return (
    <pattern
      id="survey-lines"
      patternUnits="userSpaceOnUse"
      width="7"
      height="7"
    >
      <path d="M0 7L7 0" stroke="var(--era-tint)" strokeWidth="1.2" />
    </pattern>
  );
}

// SVG follows the actual curve even when a plate is resized. Each journey
// reserves its last 16% for the arrival flashes at the destination.
function Journey({ d, era, small }: { d: string; era: Era; small: boolean }) {
  const spice = era === 2,
    signal = era === 4;
  const duration = spice ? 6 : signal ? 3 : 8;
  return Array.from({ length: spice ? 3 : 1 }, (_, i) => {
    const timing = {
      begin: -i * 2 + "s",
      dur: duration + "s",
      repeatCount: "indefinite",
    };
    return (
      <g key={i}>
        <animateMotion
          path={d}
          calcMode="linear"
          keyTimes="0;0.84;1"
          keyPoints="0;1;1"
          {...timing}
        />
        <animate
          attributeName="opacity"
          values={spice ? "0;1;1;0;1;0;1;0" : "0;1;1;0"}
          keyTimes={spice ? "0;.04;.84;.87;.90;.93;.96;1" : "0;.08;.84;1"}
          {...timing}
        />
        <g transform={small ? "scale(.68)" : undefined}>
          {era === 1 ? (
            <g stroke="#663c23" strokeLinejoin="round" strokeWidth="1.3">
              <path d="M-12 -4H12L7 1H-6Z" fill="#94421c" />
              <path d="M-2 -5V-20L9 -6Z M-5 -15L-10 -6H-5Z" fill="#fff5d3" />
              <path
                className="wake"
                d="M-13 4Q-6 1 0 4T13 4M-7 7Q-3 5 4 7"
                fill="none"
                stroke="#2E6F73"
              />
            </g>
          ) : (
            <circle
              r={signal ? 4 : 5}
              stroke="#fff7dd"
              strokeWidth="1.6"
              fill={profiles[era].tint}
            />
          )}
        </g>
      </g>
    );
  });
}
export default function EraRoute({
  d,
  era,
  live,
  small = false,
  travel = true,
}: {
  d: string;
  era: Era;
  live: boolean;
  small?: boolean;
  travel?: boolean;
}) {
  const p = profiles[era];
  return (
    <g pointerEvents="none">
      <motion.path
        d={d}
        fill="none"
        stroke={small ? p.accent : p.tint}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={small ? 3 : 2.2}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{
          duration: live ? p.ink : 0,
          ease: era === 0 || era === 3 ? p.transition.ease : "easeInOut",
        }}
      />
      {live &&
        travel &&
        [1, 2, 4].includes(era) &&
        d
          .split(/(?=M)/)
          .map((part) => (
            <Journey key={part} d={part} era={era} small={small} />
          ))}
    </g>
  );
}
