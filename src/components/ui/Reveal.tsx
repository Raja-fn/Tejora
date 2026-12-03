"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { lineUp, rise, staggerParent, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface Props {
  children: ReactNode;
  className?: string;
}

/** Staggers any <RevealItem> inside it, once, on scroll. */
export function RevealGroup({ children, className }: Props) {
  return (
    <m.div
      data-reveal
      className={className}
      variants={staggerParent}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {children}
    </m.div>
  );
}

export function RevealItem({ children, className }: Props) {
  return (
    <m.div data-reveal className={className} variants={rise}>
      {children}
    </m.div>
  );
}

/** Headline whose lines rise out of a mask one at a time. Each array item is one line. */
export function LineReveal({ lines, className, id }: { lines: ReactNode[]; className?: string; id?: string }) {
  return (
    <m.h2
      id={id}
      className={className}
      variants={staggerParent}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {lines.map((line, index) => (
        // The padding/margin pair leaves room for descenders and italic overhang inside the mask.
        <span key={index} className="-mx-[0.1em] -mb-[0.2em] block overflow-hidden px-[0.1em] pb-[0.2em]">
          <m.span data-reveal className="block" variants={lineUp}>
            {line}
          </m.span>
        </span>
      ))}
    </m.h2>
  );
}

interface HeadingProps {
  id: string;
  eyebrow?: string;
  lines: ReactNode[];
  children?: ReactNode;
  tone?: "dark" | "paper";
  className?: string;
}

/** Eyebrow, headline and short paragraph: the opening of every section. */
export function SectionHeading({ id, eyebrow, lines, children, tone = "dark", className }: HeadingProps) {
  const paper = tone === "paper";
  return (
    <div className={className}>
      {eyebrow && (
        <RevealGroup className="mb-6">
          <RevealItem>
            <p className={cn("text-eyebrow font-medium uppercase", paper ? "text-ink/70" : "text-gold")}>{eyebrow}</p>
          </RevealItem>
        </RevealGroup>
      )}
      <LineReveal id={id} lines={lines} className="font-display text-h2 font-semibold" />
      {children && (
        <RevealGroup className="mt-6">
          <RevealItem>
            <p className={cn("max-w-[44ch]", paper ? "text-ink/70" : "text-muted")}>{children}</p>
          </RevealItem>
        </RevealGroup>
      )}
    </div>
  );
}
