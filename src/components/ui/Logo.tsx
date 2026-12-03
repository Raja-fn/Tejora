import Image from "next/image";
import { cn } from "@/lib/utils";

/** Stand-in "T" monogram, used until /public/brand/logo.png is added. */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="monogram-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--gold-light)" />
          <stop offset=".5" stopColor="var(--gold)" />
          <stop offset="1" stopColor="var(--gold-deep)" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="23" className="fill-ink" stroke="url(#monogram-gold)" strokeWidth="1" />
      <path d="M12 14h24v4.5h-9.6V36h-4.8V18.5H12z" fill="url(#monogram-gold)" />
    </svg>
  );
}

export function Logo({ src, className }: { src: string | null; className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      {src ? (
        <Image src={src} alt="" width={80} height={80} className="size-[40px] object-contain" />
      ) : (
        <Monogram className="size-[40px]" />
      )}
      <span className="font-display text-[18px] font-semibold tracking-[0.12em] text-ivory">TEJORA</span>
    </span>
  );
}
