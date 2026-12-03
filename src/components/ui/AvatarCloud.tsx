"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Star } from "./Icons";

export interface CloudImage {
  src: string;
  alt: string;
  /** Logos need breathing room; photos fill the tile. */
  fit: "cover" | "contain";
}

interface Slot {
  /** Centre of the tile on desktop, in percent. */
  x: number;
  y: number;
  size: number;
  /** How far it follows the mouse, in px. Bigger feels closer. */
  depth: number;
  /** Centre on mobile. Slots without one only appear on desktop. */
  mobile?: [number, number];
}

/** 24 tiles around a clear middle. The first 12 are the mobile set. */
const SLOTS: Slot[] = [
  { x: 9, y: 22, size: 88, depth: 26, mobile: [12, 9] },
  { x: 24, y: 12, size: 72, depth: 14, mobile: [39, 6] },
  { x: 38, y: 20, size: 64, depth: 20, mobile: [65, 11] },
  { x: 51, y: 8, size: 80, depth: 30, mobile: [90, 7] },
  { x: 65, y: 19, size: 72, depth: 16, mobile: [26, 24] },
  { x: 79, y: 11, size: 88, depth: 24, mobile: [78, 25] },
  { x: 92, y: 25, size: 72, depth: 12, mobile: [10, 78] },
  { x: 8, y: 78, size: 80, depth: 18, mobile: [36, 74] },
  { x: 23, y: 88, size: 88, depth: 28, mobile: [63, 79] },
  { x: 37, y: 80, size: 64, depth: 12, mobile: [90, 75] },
  { x: 50, y: 92, size: 72, depth: 22, mobile: [24, 93] },
  { x: 64, y: 81, size: 80, depth: 30, mobile: [76, 94] },
  { x: 78, y: 90, size: 72, depth: 14 },
  { x: 92, y: 77, size: 88, depth: 26 },
  { x: 4, y: 50, size: 72, depth: 16 },
  { x: 15, y: 40, size: 64, depth: 32 },
  { x: 14, y: 62, size: 72, depth: 10 },
  { x: 96, y: 51, size: 80, depth: 18 },
  { x: 85, y: 41, size: 64, depth: 30 },
  { x: 86, y: 63, size: 72, depth: 12 },
  { x: 3, y: 7, size: 56, depth: 10 },
  { x: 97, y: 6, size: 56, depth: 10 },
  { x: 2, y: 95, size: 56, depth: 12 },
  { x: 97, y: 95, size: 56, depth: 10 },
];

/** Plain brand tiles that fill any space left over. They stand for nobody. */
const FILLERS: { className: string; content?: ReactNode }[] = [
  { className: "bg-ink", content: <Star className="text-[24px] text-gold" /> },
  { className: "border border-ink/15" },
  { className: "bg-gold" },
  { className: "bg-ink/10" },
  { className: "border border-ink/15", content: <span className="size-1/2 rounded-pill bg-gold" /> },
  { className: "bg-ink", content: <span className="size-1/2 rounded-pill border border-gold" /> },
  { className: "bg-gold-deep/25" },
];

export function AvatarCloud({ images, children }: { images: CloudImage[]; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const query = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!el || !query.matches) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;

    function render() {
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;
      el!.style.setProperty("--mx", current.x.toFixed(4));
      el!.style.setProperty("--my", current.y.toFixed(4));
      const moving = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.001;
      frame = moving ? requestAnimationFrame(render) : 0;
    }

    function onMove(event: PointerEvent) {
      const box = el!.getBoundingClientRect();
      target.x = ((event.clientX - box.left) / box.width - 0.5) * 2;
      target.y = ((event.clientY - box.top) / box.height - 0.5) * 2;
      if (!frame) frame = requestAnimationFrame(render);
    }

    el.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div
      ref={root}
      className="relative mx-auto grid h-[680px] max-w-[1440px] place-items-center overflow-hidden [--mx:0] [--my:0] lg:h-[800px]"
    >
      {SLOTS.map((slot, index) => {
        const image = images[index];
        const filler = FILLERS[index % FILLERS.length]!;
        const [mobileX, mobileY] = slot.mobile ?? [slot.x, slot.y];
        return (
          <div
            key={index}
            className={cn(
              "absolute left-[var(--mobile-x)] top-[var(--mobile-y)] lg:left-[var(--x)] lg:top-[var(--y)]",
              !slot.mobile && "hidden lg:block",
            )}
            style={{
              "--x": `${slot.x}%`,
              "--y": `${slot.y}%`,
              "--mobile-x": `${mobileX}%`,
              "--mobile-y": `${mobileY}%`,
            }}
          >
            <div
              style={{
                width: slot.size,
                height: slot.size,
                transform: `translate3d(calc(-50% + var(--mx) * ${slot.depth}px), calc(-50% + var(--my) * ${slot.depth}px), 0)`,
              }}
              className={cn(
                "relative grid place-items-center overflow-hidden rounded-card",
                image ? "border border-ink/10 bg-ivory" : filler.className,
              )}
            >
              {image ? (
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="88px"
                  unoptimized={image.src.endsWith(".svg")}
                  className={image.fit === "contain" ? "object-contain p-3" : "object-cover"}
                />
              ) : (
                filler.content
              )}
            </div>
          </div>
        );
      })}
      <div className="relative">{children}</div>
    </div>
  );
}
