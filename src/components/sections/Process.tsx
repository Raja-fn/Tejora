"use client";

import { m, useScroll } from "framer-motion";
import { useRef } from "react";
import { RevealGroup, RevealItem, SectionHeading } from "@/components/ui/Reveal";
import type { ProcessStep } from "@/content/site";

export function Process({ steps }: { steps: ProcessStep[] }) {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 80%", "end 55%"] });

  return (
    <section id="process" aria-labelledby="process-title" className="section border-t border-gold/15">
      <div className="shell">
        <SectionHeading
          id="process-title"
          eyebrow="Process"
          lines={[
            "How we",
            <span key="grow">
              <span className="serif-accent text-gold-gradient">grow</span> brands
            </span>,
          ]}
        />

        <div ref={track} className="relative mt-12 pl-8 lg:mt-24 lg:pl-0 lg:pt-12">
          {/* The line: down the side on mobile, across the top on desktop. */}
          <span className="absolute inset-y-0 left-0 w-px bg-gold/15 lg:inset-x-0 lg:bottom-auto lg:h-px lg:w-full" />
          <m.span
            aria-hidden="true"
            style={{ scaleY: scrollYProgress }}
            className="absolute inset-y-0 left-0 w-px origin-top bg-gold motion-reduce:![transform:none] lg:hidden"
          />
          <m.span
            aria-hidden="true"
            style={{ scaleX: scrollYProgress }}
            className="absolute inset-x-0 top-0 hidden h-px origin-left bg-gold motion-reduce:![transform:none] lg:block"
          />

          <RevealGroup className="grid gap-12 lg:grid-cols-3 lg:gap-6">
            {steps.map((step, index) => (
              <RevealItem key={step.title} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[36.5px] top-4 size-[9px] rounded-pill bg-gold lg:-top-[52.5px] lg:left-0"
                />
                <p
                  aria-hidden="true"
                  className="text-outline font-display text-[clamp(96px,14vw,200px)] font-semibold leading-[0.9] tracking-[-0.02em]"
                >
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-6 font-display text-h3 font-semibold">
                  <span className="sr-only">{`Step ${index + 1}: `}</span>
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[32ch] text-muted">{step.description}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
