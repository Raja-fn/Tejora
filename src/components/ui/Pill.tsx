import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const tones = {
  dark: "border-gold/25 bg-ink-2/70 text-ivory",
  paper: "border-ink/15 text-ink/80",
  placeholder: "border-dashed border-gold/60 bg-ink text-gold-light",
} as const;

interface PillProps {
  children: ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}

export function Pill({ children, tone = "dark", className }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-pill border px-3 py-1 text-[13px] font-medium leading-[20px]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Only ever rendered in development and preview. */
export function PlaceholderTag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Pill tone="placeholder" className={className}>
      TODO: {children}
    </Pill>
  );
}
