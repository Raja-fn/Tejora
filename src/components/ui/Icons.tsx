import type { SVGProps } from "react";

/** Hand-drawn for this site. The display font has no arrows or stars, so those are drawn too. */
type IconProps = SVGProps<SVGSVGElement>;

function Stroke({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export const ArrowUpRight = (props: IconProps) => (
  <Stroke {...props}>
    <path d="M5 15 15 5M7 5h8v8" />
  </Stroke>
);

export const ArrowDown = (props: IconProps) => (
  <Stroke {...props}>
    <path d="M10 3.5v13M4.5 11l5.5 5.5 5.5-5.5" />
  </Stroke>
);

export const ArrowRight = (props: IconProps) => (
  <Stroke {...props}>
    <path d="M3.5 10h13M11 4.5l5.5 5.5-5.5 5.5" />
  </Stroke>
);

export const ArrowLeft = (props: IconProps) => (
  <Stroke {...props}>
    <path d="M16.5 10h-13M9 4.5 3.5 10 9 15.5" />
  </Stroke>
);

export const Check = (props: IconProps) => (
  <Stroke {...props}>
    <path d="m4 10.5 4 4 8-9" />
  </Stroke>
);

export const Plus = (props: IconProps) => (
  <Stroke {...props}>
    <path d="M10 4v12M4 10h12" />
  </Stroke>
);

export const Pause = (props: IconProps) => (
  <Stroke {...props}>
    <path d="M7 5v10M13 5v10" />
  </Stroke>
);

export const PlaySmall = (props: IconProps) => (
  <Stroke {...props}>
    <path d="M6.5 4.5v11l9-5.5z" />
  </Stroke>
);

export function Star(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="1em" height="1em" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M10 0c.9 6.3 3.7 9.1 10 10-6.3.9-9.1 3.7-10 10-.9-6.3-3.7-9.1-10-10 6.3-.9 9.1-3.7 10-10Z" />
    </svg>
  );
}

const stickerArt = {
  camera: (
    <>
      <path className="fill-gold" d="M17 27h8l4-6h14l4 6h8v25H17z" />
      <circle className="fill-ink" cx="36" cy="39" r="9" />
      <circle className="fill-ivory" cx="36" cy="39" r="4" />
    </>
  ),
  play: (
    <>
      <rect className="fill-ivory" x="22" y="15" width="28" height="42" rx="6" />
      <path className="fill-ink" d="M32 28v16l13-8z" />
    </>
  ),
  sparkle: (
    <>
      <path className="fill-gold-light" d="M32 16c2 14 6 18 20 20-14 2-18 6-20 20-2-14-6-18-20-20 14-2 18-6 20-20Z" />
      <circle className="fill-ivory" cx="52" cy="20" r="4" />
    </>
  ),
};

export type StickerName = keyof typeof stickerArt;

/** Small black sticker with a die-cut edge, for the gold band. */
export function Sticker({ name, className }: { name: StickerName; className?: string }) {
  return (
    <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
      <circle className="fill-ivory" cx="36" cy="36" r="36" />
      <circle className="fill-ink" cx="36" cy="36" r="33" />
      {stickerArt[name]}
    </svg>
  );
}
