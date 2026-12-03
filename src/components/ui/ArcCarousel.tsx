"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { useLenis } from "@/components/layout/SmoothScroll";
import { ARC_QUERY } from "@/lib/animations";
import type { HeroCard } from "@/lib/content";
import { clamp, ringOffset } from "@/lib/utils";
import { Pause, PlaySmall } from "./Icons";
import { ReelCard } from "./ReelCard";

/** Tiny angle step for spacing. Perspective enlarges the outer cards, so this keeps the gaps looking equal. */
const STEP = 0.085;
/** Neighbours in the middle sit this many card widths apart. */
const PITCH = 1.085;
const RADIUS = PITCH / Math.sin(STEP);
const IDLE_SPEED = 0.16; // cards per second
const SCROLL_BOOST = 0.018;

/** Where a card sits when it is `d` steps from the middle. Percentages are of the card itself. */
function place(d: number) {
  const x = RADIUS * Math.sin(d * STEP) * 100;
  const distance = Math.abs(d);
  const scale = 1 - 0.035 * distance;
  // Left cards turn right and right cards turn left, like the inside of a cylinder.
  return {
    transform: `translate3d(${x.toFixed(3)}%, ${(-0.5 * d * d).toFixed(3)}%, 0) rotateY(${(-d * 12).toFixed(3)}deg) scale(${scale.toFixed(4)})`,
    // Cards fade out before the ring wraps, so nobody sees them jump sides.
    opacity: clamp((3.9 - distance) / 0.5, 0, 1).toFixed(3),
  };
}

interface ArcCarouselProps {
  cards: HeroCard[];
  /** How many times to repeat the set around the ring. */
  repeat: number;
  /** CTA row, shown under the reels next to the pause button. */
  children: ReactNode;
}

export function ArcCarousel({ cards, repeat, children }: ArcCarouselProps) {
  const [paused, setPaused] = useState(false);
  const region = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const motion = useRef({ position: 0, velocity: IDLE_SPEED, dragging: false, lastX: 0, lastTime: 0, nudge: 0 });
  const lenis = useLenis();

  const ring = Array.from({ length: repeat }, () => cards).flat();
  const total = ring.length;

  useEffect(() => {
    const el = region.current;
    const list = track.current;
    if (!el || !list || total === 0) return;

    const query = window.matchMedia(ARC_QUERY);
    let frame = 0;
    let last = 0;
    let onScreen = false;

    function tick(now: number) {
      const state = motion.current;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!state.dragging) {
        const boost = Math.abs(lenis?.velocity ?? 0) * SCROLL_BOOST;
        const cruise = paused ? 0 : IDLE_SPEED + boost;
        // Ease back to cruising speed after a drag or a fast scroll.
        state.velocity += (cruise - state.velocity) * Math.min(1, dt * 3);
        if (cruise === 0 && Math.abs(state.velocity) < 0.005) state.velocity = 0; // come to a full stop
        const nudge = state.nudge * Math.min(1, dt * 8);
        state.nudge -= nudge;
        state.position += state.velocity * dt + nudge;
      }

      for (let index = 0; index < list!.children.length; index++) {
        const card = list!.children[index] as HTMLElement;
        const { transform, opacity } = place(ringOffset(index, state.position, total));
        card.style.setProperty("--arc-t", transform);
        card.style.setProperty("--arc-o", opacity);
      }
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      frame = 0;
      if (onScreen && query.matches) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry?.isIntersecting ?? false;
      sync();
    });
    observer.observe(el);
    query.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      query.removeEventListener("change", sync);
    };
  }, [lenis, paused, total]);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || !window.matchMedia(ARC_QUERY).matches) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    Object.assign(motion.current, { dragging: true, lastX: event.clientX, lastTime: event.timeStamp, velocity: 0 });
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const state = motion.current;
    const card = track.current?.firstElementChild;
    if (!state.dragging || !(card instanceof HTMLElement)) return;
    const delta = (state.lastX - event.clientX) / (card.offsetWidth * PITCH);
    const seconds = Math.max((event.timeStamp - state.lastTime) / 1000, 0.001);
    state.position += delta;
    state.velocity = clamp(state.velocity * 0.6 + (delta / seconds) * 0.4, -8, 8);
    state.lastX = event.clientX;
    state.lastTime = event.timeStamp;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const state = motion.current;
    if (!state.dragging) return;
    state.dragging = false;
    // Held still before letting go: no throw.
    if (event.timeStamp - state.lastTime > 80) state.velocity = 0;
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (!window.matchMedia(ARC_QUERY).matches) return; // the flat strip scrolls natively
    event.preventDefault();
    motion.current.nudge += event.key === "ArrowRight" ? 1 : -1;
  }

  return (
    <>
      {total > 0 && (
        <div
          ref={region}
          role="group"
          aria-roledescription="carousel"
          aria-label="Studio reels"
          tabIndex={0}
          data-cursor="Drag"
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="hide-scrollbar relative snap-x scroll-px-6 snap-mandatory overflow-x-auto outline-offset-0 [--reel-h:clamp(220px,calc(100vh-540px),480px)] [--reel-w:calc(var(--reel-h)*0.5625)] arc:cursor-grab arc:touch-pan-y arc:select-none arc:overflow-visible arc:active:cursor-grabbing"
        >
          <ul
            ref={track}
            className="flex w-max gap-4 px-6 py-2 arc:relative arc:mx-auto arc:block arc:h-[var(--reel-h)] arc:w-full arc:p-0 arc:[perspective:1400px]"
          >
            {ring.map((card, index) => {
              // Start with the first card centred; the rest fan out to both sides.
              const start = place(ringOffset(index, 0, total));
              const copy = index >= cards.length;
              return (
                <li
                  key={index}
                  aria-hidden={copy || undefined}
                  // Repeats only exist to fill the ring, so the flat strip skips them.
                  className={copy ? "arc-card hidden arc:block" : "arc-card"}
                  style={{ "--arc-t": start.transform, "--arc-o": start.opacity }}
                >
                  <ReelCard card={card} paused={paused} eager={index < 2} />
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className="shell relative mt-6 flex flex-col items-center gap-4 md:mt-8 md:min-h-[56px] md:justify-center">
        {children}
        {total > 0 && (
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? "Play reels" : "Pause reels"}
            className="grid size-[44px] place-items-center rounded-pill border border-gold/25 text-[18px] text-ivory/80 transition-colors duration-hover hover:border-gold hover:text-gold-light motion-reduce:hidden md:absolute md:right-6 md:top-1/2 md:-translate-y-1/2"
          >
            {paused ? <PlaySmall /> : <Pause />}
          </button>
        )}
      </div>
    </>
  );
}
