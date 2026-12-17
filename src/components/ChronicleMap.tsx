import { motion } from "motion/react";
import EraRoute, { Hatch } from "./EraRoute";
import { profiles, entrance } from "@/lib/era-motion";
import type { Era } from "@/data/nusantara";
import type { Frame } from "@/data/chronicle";

export default function ChronicleMap({
  ready,
  era,
  frames,
  index,
  jump,
  reduced,
}: {
  ready: boolean;
  era: Era;
  frames: Frame[];
  index: number;
  jump: (n: number) => void;
  reduced: boolean;
}) {
  const { region, focus, route, stamp, bar, km } = frames[index];
  const [, x, y] = region.marks[focus];
  const prior = frames[index - 1];
  const previous =
    prior?.region.plate === region.plate ? region.marks[prior.focus] : null;
  const r = 22 + index * 4;
  const trace =
    era === 3 && previous && previous !== region.marks[focus]
      ? "M" + previous[1] + " " + previous[2] + " L" + x + " " + y
      : (route ??
        (region.plate !== "karst" &&
        previous &&
        previous !== region.marks[focus]
          ? "M" +
            previous[1] +
            " " +
            previous[2] +
            " Q" +
            (x + previous[1]) / 2 +
            " " +
            (Math.min(y, previous[2]) - 32) +
            " " +
            x +
            " " +
            y
          : "M" +
            (x - r) +
            " " +
            y +
            "a" +
            r +
            " " +
            r * 0.65 +
            " 0 1 1 " +
            2 * r +
            " 0a" +
            r +
            " " +
            r * 0.65 +
            " 0 1 1 " +
            -2 * r +
            " 0"));
  const duration = reduced ? 0 : profiles[era].ink;
  const marks = region.marks.map(([name, px, py, lx, ly, referenceYear], m) => {
    const first = frames.findIndex(
      (f) => f.region.plate === region.plate && f.focus === m,
    );
    const selected = m === focus;
    const date =
      referenceYear ?? (selected || first < 0 ? stamp : frames[first].stamp);
    const width = Math.max(name.length * 8.6, date.length * 7.65, 57) + 16;
    const action =
      first < 0
        ? {}
        : {
            role: "button",
            tabIndex: 0,
            onClick: () => jump(first),
            onKeyDown: (e: React.KeyboardEvent) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                jump(first);
              }
            },
          };
    return (
      <motion.g
        className="landmark"
        {...action}
        key={name}
        initial={false}
        animate={{
          opacity:
            first > index || (referenceYear === "1358 M" && index < 2)
              ? 0.35
              : 1,
        }}
        transition={{ duration: duration * 0.5, delay: reduced ? 0 : m * 0.04 }}
      >
        <path
          d={"M" + px + " " + py + "L" + lx + " " + ly}
          stroke="#70351d"
          strokeWidth="1.2"
        />
        <rect
          x={lx - width / 2}
          y={ly - 22}
          width={width}
          height={44}
          rx="5"
          stroke={selected ? "#832f10" : "#977953"}
          fill={selected ? "var(--era-accent)" : "#fffbef"}
        />
        <text
          x={lx}
          y={ly - 3}
          fill={selected ? "white" : "#36281e"}
          fontSize="15"
          fontWeight="700"
        >
          {name}
        </text>
        <text
          x={lx}
          y={ly + 14}
          fill={selected ? "#fff2dc" : "#74411f"}
          fontFamily="var(--mono)"
          fontSize="13"
        >
          {date}
        </text>
        {selected && (
          <motion.circle
            key={index}
            initial={reduced ? false : entrance(era)}
            animate={{ opacity: 1, scale: 1 }}
            transition={profiles[era].transition}
            className={era === 4 ? "beacon" : undefined}
            cx={px}
            cy={py}
            r="14"
            fill="var(--era-tint)"
            fillOpacity=".23"
            stroke="var(--era-accent)"
          />
        )}
        <circle
          cx={px}
          cy={py}
          r={selected ? 8 : 5}
          fill="var(--era-accent)"
          stroke="#fffaf0"
          strokeWidth="2"
        />
      </motion.g>
    );
  });
  return (
    <svg
      className="chartPlate"
      viewBox="0 0 480 320"
      aria-label={region.name + " · " + stamp}
      role="group"
      textAnchor="middle"
    >
      <defs>
        <Hatch />
        <pattern
          id="ticks"
          width="60"
          height="60"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M60 0H0V60"
            fill="none"
            stroke="#765934"
            strokeOpacity=".24"
          />
        </pattern>
      </defs>
      <image
        href={"/maps/" + region.plate + ".webp"}
        width="480"
        height="320"
      />
      <path d="M0 0H480V320H0Z" fill="url(#ticks)" />
      {region.water && (
        <path
          d={region.water}
          fill="none"
          stroke="#48797e"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity=".76"
        />
      )}
      {region.legend && (
        <text
          x={region.legend[1]}
          y={region.legend[2]}
          fontSize="15"
          fill="#415f61"
          fontStyle="italic"
          fontFamily="Georgia,serif"
        >
          {region.legend[0]}
        </text>
      )}
      {region.plate === "brantas" && (
        <text
          transform="translate(205 291) rotate(8)"
          fontFamily="Georgia,serif"
          fontStyle="italic"
          fill="#385f69"
          fontSize="15"
        >
          Sungai Brantas
        </text>
      )}
      <motion.g
        key={index}
        initial={{ opacity: reduced ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: duration * 0.6 }}
      >
        <path
          transform={
            "translate(" + x + " " + y + ") scale(" + (1 + index * 0.09) + ")"
          }
          d={
            era === 3
              ? "M-51 -36L36 -41L58 15L-15 40L-55 21Z"
              : "M-55 -7Q-49 -44 -16 -38T31 -42 Q65 -30 61 2T24 34 Q-12 55 -45 27Z"
          }
          fill={era === 3 ? "url(#survey-lines)" : "var(--era-tint)"}
          fillOpacity={era === 3 ? 0.5 : 0.13}
          stroke="var(--era-accent)"
          strokeOpacity=".45"
          strokeDasharray="4 3"
        />
        <EraRoute
          d={trace}
          era={era}
          live={ready && !reduced}
          small
          travel={
            region.plate === "bahari" ||
            region.plate === "musi" ||
            !!(
              previous &&
              previous !== region.marks[focus] &&
              (era === 2 || era === 4)
            )
          }
        />
      </motion.g>
      {marks.filter((_, i) => i !== focus)}
      {marks[focus]}
      <g transform="translate(439 44)">
        <circle r="25" fill="#fbf6e6" fillOpacity=".65" />
        <image href="/compass.svg" x="-26" y="-26" width="52" height="52" />
        <text y="-27" fontSize="13" fontFamily="serif">
          U
        </text>
      </g>
      <g fill="#452f1e" fontFamily="var(--mono)" fontSize="14">
        <rect
          x="12"
          y="12"
          width={Math.max(86, stamp.length * 9 + 16)}
          height="28"
          rx="4"
          fill="#fffaf0"
          fillOpacity=".9"
        />
        <text x="22" y="31" textAnchor="start">
          {stamp}
        </text>
        <rect
          x="12"
          y="269"
          width="115"
          height="40"
          rx="4"
          fill="#fffaf0"
          fillOpacity=".88"
        />
        <path
          d={"M22 289v5h" + bar + "v-5"}
          stroke="#452f1e"
          strokeWidth="2"
          fill="none"
        />
        <text x="22" y="285" textAnchor="start">
          ±{km} km
        </text>
      </g>
    </svg>
  );
}
