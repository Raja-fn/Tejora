/**
 * Single source of truth for brand colour.
 * Used by tailwind.config.ts and by the generated OG image and icons,
 * which cannot read Tailwind classes.
 */
export const colors = {
  ink: "#0A0908",
  "ink-2": "#141210",
  ivory: "#F4EEE3",
  gold: "#E2B552",
  "gold-light": "#F6DC8F",
  "gold-deep": "#A8761B",
  muted: "#A39A88",
  /** Form errors only. */
  error: "#F0A08C",
} as const;

export const goldGradient = "linear-gradient(180deg,#FFF1BF 0%,#F2CD6B 45%,#C9952C 80%)";
