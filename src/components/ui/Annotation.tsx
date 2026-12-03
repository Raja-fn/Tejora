import { cn } from "@/lib/utils";

/**
 * Handwritten note with an arrow that draws itself.
 * pathLength=1 lets one dash animation fit every path, whatever its real length.
 */
const arrows = {
  /** Leaves the note, makes a loop, then lands down and to the left. */
  curl: {
    viewBox: "0 0 96 80",
    line: "M84 6c6 22-10 36-28 33-14-2-15-18-3-18 15 0 9 30-41 47",
    head: "M25 55 11 68l19 4",
    className: "w-[72px]",
  },
  /** Dips under, then points right. */
  swoop: {
    viewBox: "0 0 72 40",
    line: "M4 10c12 22 36 26 62 12",
    head: "M52 18l15 3-8 14",
    className: "w-[56px]",
  },
} as const;

interface AnnotationProps {
  text: string;
  arrow: keyof typeof arrows;
  /** Milliseconds before the note appears. */
  delay?: number;
  className?: string;
  arrowClassName?: string;
}

export function Annotation({ text, arrow, delay = 0, className, arrowClassName }: AnnotationProps) {
  const art = arrows[arrow];
  return (
    <span aria-hidden="true" className={cn("pointer-events-none select-none text-gold", className)}>
      <span
        className="block animate-rise whitespace-nowrap font-hand text-[26px] leading-[1]"
        style={{ animationDelay: `${delay}ms` }}
      >
        {text}
      </span>
      <svg
        viewBox={art.viewBox}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("block overflow-visible", art.className, arrowClassName)}
      >
        {[art.line, art.head].map((d, index) => (
          <path
            key={d}
            d={d}
            pathLength={1}
            // Dash slightly over 1 so round caps don't leave a dot before drawing.
            strokeDasharray="1 1.1"
            strokeDashoffset={1.05}
            className="animate-draw"
            style={{ animationDelay: `${delay + 350 + index * 650}ms` }}
          />
        ))}
      </svg>
    </span>
  );
}
