"use client";

import type Lenis from "lenis";
import { LazyMotion, MotionConfig } from "framer-motion";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { EASE, MOTION_OK } from "@/lib/animations";

const loadFeatures = () => import("@/lib/motionFeatures").then((module) => module.default);

const LenisContext = createContext<Lenis | null>(null);

/** The running Lenis instance, or null before mount and when motion is reduced. */
export const useLenis = () => useContext(LenisContext);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const query = window.matchMedia(MOTION_OK);
    let instance: Lenis | null = null;
    let cancelled = false;

    async function sync() {
      const { default: LenisClass } = await import("lenis");
      if (cancelled) return;
      instance?.destroy();
      instance = query.matches
        ? // Lenis already respects the scroll-margin set in globals.css, so anchors need no offset.
          new LenisClass({ autoRaf: true, lerp: 0.11, anchors: true, stopInertiaOnNavigate: true })
        : null;
      setLenis(instance);
    }

    // Native scrolling works until then, so let the page finish waking up first.
    // Safari has no requestIdleCallback.
    const idle = typeof window.requestIdleCallback === "function";
    const handle = idle ? window.requestIdleCallback(sync, { timeout: 1500 }) : window.setTimeout(sync, 300);
    query.addEventListener("change", sync);
    return () => {
      cancelled = true;
      if (idle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      query.removeEventListener("change", sync);
      instance?.destroy();
    };
  }, []);

  return (
    <LenisContext.Provider value={lenis}>
      <LazyMotion features={loadFeatures} strict>
        <MotionConfig reducedMotion="user" transition={{ ease: EASE, duration: 0.7 }}>
          {children}
        </MotionConfig>
      </LazyMotion>
    </LenisContext.Provider>
  );
}
