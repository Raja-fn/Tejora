import type { Variants } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1] as const;
export const STAGGER = 0.06;

/** Parent that staggers its children in. */
export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: STAGGER } },
};

/** Fade + 24px rise. */
export const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** Masked headline line. */
export const lineUp: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
};

export const viewportOnce = { once: true, amount: 0.2 } as const;

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
/** Keep in sync with the `arc` and `stage` variants in tailwind.config.ts. */
export const ARC_QUERY = `(min-width: 768px) and ${MOTION_OK}`;
export const STAGE_QUERY = `(min-width: 1024px) and (min-height: 680px) and ${MOTION_OK}`;
