import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: ReactNode;
  /** Seconds for one full loop. */
  duration?: number;
  /** How many times to repeat the content per half, so short lists still fill wide screens. */
  repeat?: number;
  className?: string;
}

/** Infinite sideways loop. Pauses on hover and keyboard focus. Only the first copy is read out. */
export function Marquee({ children, duration = 40, repeat = 1, className }: MarqueeProps) {
  return (
    <div className={cn("group flex overflow-hidden", className)}>
      <div
        className="marquee-track flex w-max animate-marquee group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused]"
        style={{ "--marquee-duration": `${duration}s` }}
      >
        {Array.from({ length: repeat * 2 }, (_, copy) => (
          <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy > 0} inert={copy > 0}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
