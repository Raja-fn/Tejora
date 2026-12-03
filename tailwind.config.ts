import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";
import { colors, goldGradient } from "./src/lib/tokens";

const easeOut = "cubic-bezier(0.22, 1, 0.36, 1)";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    // Replaced, not extended: only brand colours exist.
    colors: { transparent: "transparent", current: "currentColor", ...colors },

    // Strict spacing scale. Anything off-scale does not compile to a class.
    spacing: {
      0: "0px",
      px: "1px",
      1: "4px",
      2: "8px",
      3: "12px",
      4: "16px",
      6: "24px",
      8: "32px",
      12: "48px",
      16: "64px",
      24: "96px",
      32: "128px",
      "section-sm": "72px",
    },

    borderRadius: { none: "0px", sm: "10px", card: "22px", pill: "999px" },

    extend: {
      fontFamily: {
        display: ["var(--font-display)", "var(--font-display-fallback)", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        hand: ["var(--font-hand)", "cursive"],
      },
      fontSize: {
        eyebrow: ["12px", { lineHeight: "16px", letterSpacing: "0.3em" }],
        body: ["17px", { lineHeight: "1.6" }],
        // Follows viewport height too, so the reels stay above the fold.
        // 114px is the largest size at which the first line fits the 1280px grid.
        hero: ["clamp(40px, min(7.4vw, 11.2vh), 114px)", { lineHeight: "1", letterSpacing: "-0.02em" }],
        h2: ["clamp(44px, 6.4vw, 96px)", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
        h3: ["clamp(28px, 3vw, 44px)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        giant: ["clamp(48px, 8.6vw, 120px)", { lineHeight: "0.96", letterSpacing: "-0.02em" }],
      },
      // 1280px of content plus 24px gutters, so content never touches the screen edge.
      maxWidth: { shell: "1328px", prose: "60ch", sub: "560px" },
      backgroundImage: { "gold-text": goldGradient },
      transitionTimingFunction: { DEFAULT: easeOut, out: easeOut },
      transitionDuration: { DEFAULT: "250ms", hover: "250ms", reveal: "700ms" },
      keyframes: {
        marquee: { to: { transform: "translate3d(-50%,0,0)" } },
        "line-up": { from: { transform: "translate3d(0,110%,0)" }, to: { transform: "none" } },
        rise: {
          from: { opacity: "0", transform: "translate3d(0,24px,0)" },
          to: { opacity: "1", transform: "none" },
        },
        draw: { to: { strokeDashoffset: "0" } },
        dust: {
          "0%": { opacity: "0", transform: "translate3d(0,0,0)" },
          "20%, 70%": { opacity: "var(--dust-o)" },
          "100%": { opacity: "0", transform: "translate3d(var(--dust-x),-220px,0)" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration,40s) linear infinite",
        "line-up": `line-up 900ms ${easeOut} both`,
        rise: `rise 800ms ${easeOut} both`,
        draw: `draw 900ms ${easeOut} forwards`,
        dust: "dust var(--dust-t,14s) linear infinite",
      },
    },
  },
  plugins: [
    plugin(({ addVariant }) => {
      // "stage": the only context in which Services is pinned.
      addVariant("stage", "@media (min-width:1024px) and (min-height:680px) and (prefers-reduced-motion:no-preference)");
      // "arc": the only context in which the hero reels curve in 3D.
      addVariant("arc", "@media (min-width:768px) and (prefers-reduced-motion:no-preference)");
      addVariant("fine", "@media (hover:hover) and (pointer:fine)");
    }),
  ],
};

export default config;
