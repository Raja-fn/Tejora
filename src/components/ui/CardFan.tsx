"use client";

import { m } from "framer-motion";
import { EASE, STAGGER } from "@/lib/animations";
import { cn } from "@/lib/utils";

const tones = ["bg-ivory text-ink", "bg-gold text-ink", "bg-ink text-ivory", "bg-ivory text-ink"];

/** A stacked deck that fans out on scroll, so touch screens see it too. Hovering opens it further. */
export function CardFan({ items }: { items: string[] }) {
  const middle = (items.length - 1) / 2;
  return (
    <m.ul
      className="relative mx-auto mt-6 h-[200px] w-full max-w-[340px]"
      initial="stacked"
      whileInView="fanned"
      viewport={{ once: true, amount: 0.6 }}
    >
      {items.map((item, index) => {
        const offset = index - middle;
        return (
          <m.li
            key={item}
            className="absolute left-1/3 top-3 h-[164px] w-1/3 origin-bottom"
            variants={{
              stacked: { x: "0%", rotate: offset * 2 },
              fanned: {
                x: `${offset * 58}%`,
                rotate: offset * 6,
                transition: { duration: 0.9, ease: EASE, delay: index * STAGGER },
              },
            }}
          >
            <div
              style={{ "--spread": `${offset * 5}px`, "--turn": `${offset * 2}deg` }}
              className={cn(
                "h-full origin-bottom rounded-sm border border-ink/15 p-3 text-[14px] font-semibold leading-[18px]",
                "shadow-[0_12px_24px_-12px_theme(colors.ink/40%)] transition-transform duration-reveal ease-out",
                "motion-safe:fine:group-hover:[transform:translateX(var(--spread))_rotate(var(--turn))]",
                tones[index % tones.length],
              )}
            >
              <span className="block w-min">{item}</span>
            </div>
          </m.li>
        );
      })}
    </m.ul>
  );
}
