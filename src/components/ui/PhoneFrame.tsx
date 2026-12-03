import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** CSS phone. Corners are concentric: 22px outside, 16px inside a 6px bezel. */
export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative aspect-[9/19] rounded-card bg-ink p-[6px] shadow-[inset_0_0_0_1px_theme(colors.gold/60%),0_32px_64px_-24px_theme(colors.ink/70%)]",
        className,
      )}
    >
      <div className="relative h-full overflow-hidden rounded-[16px] bg-ink-2">{children}</div>
      <span className="absolute left-1/2 top-3 h-[12px] w-[25%] -translate-x-1/2 rounded-pill bg-ink" />
    </div>
  );
}

interface AppScreenProps {
  name: string;
  screenshot: string | null;
  sizes: string;
}

/** The real screenshot. Without one, a plain title screen, never a made-up interface. */
export function AppScreen({ name, screenshot, sizes }: AppScreenProps) {
  if (screenshot) {
    return <Image src={screenshot} alt={`${name} app screenshot`} fill sizes={sizes} className="object-cover object-top" />;
  }
  return (
    <div className="flex h-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_42%,theme(colors.gold-deep/45%),theme(colors.ink-2)_62%)] text-ivory">
      <svg viewBox="0 0 120 100" className="w-[62%]" aria-hidden="true">
        {/* Steps climbing to a star: learning, levelled up. */}
        {[0, 1, 2, 3].map((n) => (
          <rect
            key={n}
            x={8 + n * 27}
            y={82 - n * 16}
            width="23"
            height={14 + n * 16}
            rx="3"
            className="fill-gold"
            opacity={0.3 + n * 0.23}
          />
        ))}
        <path className="fill-gold-light" d="M100.5 4c.9 8 3 10 11 11-8 1-10.1 3-11 11-.9-8-3-10-11-11 8-1 10.1-3 11-11Z" />
      </svg>
      <p className="mt-6 font-display text-[22px] font-semibold tracking-[-0.02em]">{name}</p>
    </div>
  );
}
