"use client";

import { m, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Gold dust drifting upward. Fixed values so server and client markup match. */
const MOTES = [
  [4, 82, 3, 0.5, 15, -2, 30],
  [11, 64, 2, 0.35, 19, -9, -24],
  [19, 92, 4, 0.25, 22, -15, 46],
  [27, 74, 2, 0.55, 14, -5, 18],
  [34, 96, 3, 0.4, 18, -12, -38],
  [43, 70, 2, 0.5, 16, -1, 26],
  [51, 88, 5, 0.18, 24, -18, -20],
  [58, 78, 2, 0.6, 13, -7, 34],
  [66, 94, 3, 0.4, 20, -3, -30],
  [73, 68, 2, 0.45, 17, -11, 22],
  [80, 86, 4, 0.28, 23, -20, -44],
  [87, 76, 2, 0.55, 15, -6, 16],
  [93, 91, 3, 0.4, 19, -14, -26],
  [97, 66, 2, 0.35, 16, -8, 20],
] as const;

export function Dust({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("dust pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {MOTES.map(([x, y, size, opacity, time, delay, drift]) => (
        <span
          key={x}
          className="absolute animate-dust rounded-pill bg-gold-light opacity-0"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            width: size,
            height: size,
            animationDelay: `${delay}s`,
            "--dust-o": opacity,
            "--dust-t": `${time}s`,
            "--dust-x": `${drift}px`,
          }}
        />
      ))}
    </div>
  );
}

/** Moves its children by up to `distance` px as the section crosses the screen. */
export function Parallax({
  children,
  distance = 80,
  className,
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <div ref={ref} aria-hidden="true" className={cn("pointer-events-none absolute", className)}>
      {/* Reduced motion is handled in CSS: the server can't know the setting, so branching here breaks hydration. */}
      <m.div className="h-full w-full motion-reduce:![transform:none]" style={{ y }}>
        {children}
      </m.div>
    </div>
  );
}

/**
 * Outline of a multifoil (jharokha-style) arch, centred on x=0 with the spring line at y=0.
 * Cusps sit on a pointed arch and are joined by round foils; the top foil sweeps up to a point.
 */
function archPath(halfWidth: number, legs: number): string {
  const FOILS = 4;
  const c = halfWidth * 0.3;
  const r = halfWidth + c;
  const top = Math.acos(c / r);
  const n = (value: number) => value.toFixed(1);

  const cusp = (i: number) => {
    const angle = (top * i) / (FOILS + 0.55);
    return { x: r * Math.cos(angle) - c, y: -r * Math.sin(angle) };
  };
  const foil = (from: number, to: number, side: 1 | -1) => {
    const a = cusp(from);
    const b = cusp(to);
    const radius = n(Math.hypot(b.x - a.x, b.y - a.y) * 0.56);
    return `A${radius} ${radius} 0 0 1 ${n(side * b.x)} ${n(b.y)}`;
  };

  const last = cusp(FOILS);
  const apex = -r * Math.sin(top) - halfWidth * 0.12;
  const shoulder = n(last.y - halfWidth * 0.1);
  const neck = n(apex + halfWidth * 0.08);

  let path = `M${n(-halfWidth)} ${n(legs)}V0`;
  for (let i = 0; i < FOILS; i++) path += foil(i, i + 1, -1);
  path += `C${n(-last.x)} ${shoulder} ${n(-last.x * 0.3)} ${neck} 0 ${n(apex)}`;
  path += `C${n(last.x * 0.3)} ${neck} ${n(last.x)} ${shoulder} ${n(last.x)} ${n(last.y)}`;
  for (let i = FOILS; i > 0; i--) path += foil(i, i - 1, 1);
  return `${path}V${n(legs)}`;
}

const ARCHES = [300, 336, 376].map((halfWidth) => archPath(halfWidth, 560));

/** The site's recurring motif: a doorway of light that fades into the floor. */
export function JharokhaArch({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-380 -500 760 1060"
      fill="none"
      aria-hidden="true"
      className={cn("[mask-image:linear-gradient(black_45%,transparent_96%)]", className)}
    >
      <defs>
        <radialGradient id="arch-light" gradientUnits="userSpaceOnUse" cx="0" cy="60" r="520">
          <stop offset="0" stopColor="var(--gold-light)" stopOpacity=".5" />
          <stop offset=".45" stopColor="var(--gold)" stopOpacity=".24" />
          <stop offset="1" stopColor="var(--gold-deep)" stopOpacity=".08" />
        </radialGradient>
      </defs>
      <path d={ARCHES[0]} fill="url(#arch-light)" />
      {ARCHES.map((d, index) => (
        <path
          key={d}
          d={d}
          stroke="var(--gold)"
          strokeOpacity={0.7 - index * 0.24}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
