"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "@/components/layout/SmoothScroll";
import { SectionHeading } from "@/components/ui/Reveal";
import { ServiceVisual } from "@/components/ui/ServiceVisual";
import type { Service } from "@/content/site";
import { STAGE_QUERY } from "@/lib/animations";
import { cn } from "@/lib/utils";

/**
 * One set of markup, two layouts. By default it's a stack of cards.
 * In the `stage` variant GSAP pins the section, the list stays on the left,
 * and scrolling crossfades the collages stacked on the right.
 */
export function Services({ services }: { services: Service[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const lenis = useLenis();

  useEffect(() => {
    const el = stage.current;
    // Lenis runs whenever motion is allowed, which pinning needs anyway.
    if (!el || !lenis) return;
    const smoothScroll = lenis;
    let cancelled = false;
    let started = false;
    let cleanup = () => {};

    // Phones and reduced-motion visitors never pin, so they never download GSAP.
    const query = window.matchMedia(STAGE_QUERY);
    function start(event?: MediaQueryListEvent) {
      if (!query.matches || started || !el) return;
      started = true;
      void setUp(el, event === undefined);
    }

    async function setUp(root: HTMLElement, onLoad: boolean) {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const media = gsap.matchMedia();
      media.add(STAGE_QUERY, () => {
        const visuals = gsap.utils.toArray<HTMLElement>("[data-visual]", root);
        const timeline = gsap.timeline({
          defaults: { ease: "power2.inOut", duration: 0.5 },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: () => `+=${window.innerHeight * (visuals.length - 1)}`,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: ({ progress }) =>
              setActive(Math.min(visuals.length - 1, Math.floor(progress * visuals.length))),
          },
        });

        // Each service holds for one unit of the timeline, and they swap around the boundary.
        visuals.forEach((visual, index) => {
          if (index === 0) return;
          const at = index - 0.25;
          timeline
            .to(visuals[index - 1]!, { autoAlpha: 0, scale: 0.92, yPercent: -6 }, at)
            .fromTo(visual, { autoAlpha: 0, scale: 1.06, yPercent: 8 }, { autoAlpha: 1, scale: 1, yPercent: 0 }, at)
            .fromTo(
              visual.querySelectorAll("[data-piece]"),
              { y: (piece: number) => 48 + piece * 40, rotate: (piece: number) => (piece % 2 ? 4 : -4) },
              { y: 0, rotate: 0 },
              at,
            );
        });
        timeline.to({}, { duration: 0.75 }, visuals.length - 0.75);

        return () => setActive(0);
      });

      // Pinning makes the page taller, so a link like /#pricing needs another nudge once it's done.
      ScrollTrigger.refresh();
      // Only on load: after a resize it would be an unwanted jump.
      const hash = onLoad ? window.location.hash.slice(1) : "";
      const target = hash && document.getElementById(hash);
      if (target && target.id !== "top") target.scrollIntoView();

      document.fonts.ready.then(() => !cancelled && ScrollTrigger.refresh());
      // Keep ScrollTrigger in step with Lenis, so the pin never lags a frame behind.
      const unsubscribe = smoothScroll.on("scroll", ScrollTrigger.update);
      cleanup = () => {
        unsubscribe();
        media.revert();
      };
    }

    start();
    query.addEventListener("change", start);
    return () => {
      cancelled = true;
      query.removeEventListener("change", start);
      cleanup();
    };
  }, [lenis]);

  return (
    <section id="services" aria-labelledby="services-title" className="bg-ink stage:scroll-mt-0">
      <div ref={stage} className="section relative overflow-hidden stage:h-screen stage:py-0">
        <div aria-hidden="true" className="glow -right-[200px] top-[10%] h-[900px] w-[900px]" />
        <div className="shell relative stage:flex stage:h-full stage:flex-col stage:justify-center stage:pt-[72px]">
          <SectionHeading
            id="services-title"
            eyebrow="What we do"
            className="stage:w-1/2 stage:[&_h2]:text-[clamp(44px,min(5vw,9vh),80px)]"
            lines={[
              "Four crafts.",
              <span key="one">
                One <span className="serif-accent text-gold-gradient">studio.</span>
              </span>,
            ]}
          />

          <ol className="mt-12 grid gap-6 md:grid-cols-2 stage:mt-8 stage:block stage:w-5/12">
            {services.map((service, index) => {
              const current = index === active;
              return (
                <li
                  key={service.id}
                  className="rounded-card border border-gold/15 bg-ink-2/40 p-6 stage:rounded-none stage:border-x-0 stage:border-b-0 stage:bg-transparent stage:px-0 stage:py-[clamp(12px,2vh,16px)]"
                >
                  <div
                    className={cn(
                      "transition-[opacity,transform] duration-reveal ease-out",
                      current ? "stage:translate-x-3" : "stage:opacity-60",
                    )}
                  >
                    <h3
                      className={cn(
                        "font-display text-[clamp(24px,2.3vw,34px)] font-semibold leading-[1.1] tracking-[-0.02em] transition-colors duration-reveal",
                        current && "stage:text-gold",
                      )}
                    >
                      {service.title}
                    </h3>
                    <p className="mt-2 text-ivory/80 stage:text-[16px] stage:text-ivory">{service.description}</p>
                  </div>

                  <div
                    data-visual
                    className={cn(
                      "mt-8 aspect-square w-full stage:absolute stage:bottom-6 stage:right-6 stage:top-24",
                      // Centred with auto margins: GSAP owns this element's transform.
                      "stage:my-auto stage:aspect-auto stage:h-[min(640px,calc(100vh-168px))] stage:w-[46%]",
                      index > 0 && "stage:invisible stage:opacity-0",
                    )}
                  >
                    <ServiceVisual id={service.id} />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
