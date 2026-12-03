import { Star } from "@/components/ui/Icons";
import { Marquee } from "@/components/ui/Marquee";

/** A running list of what the studio makes, between the hero and the work. */
export function Capabilities({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <section aria-label="What we make" className="relative border-y border-gold/15 bg-ink-2">
      <div className="flex items-center">
        <p className="shrink-0 border-r border-gold/15 py-6 pl-6 pr-6 text-[14px] font-medium text-ivory xl:pl-[max(24px,calc((100vw-1280px)/2))]">
          What we make
        </p>
        <Marquee duration={Math.max(32, items.length * 5)} className="edge-fade min-w-0 flex-1">
          {items.map((item) => (
            <span key={item} className="flex items-center">
              <span className="whitespace-nowrap px-6 py-6 font-display text-[clamp(20px,2vw,28px)] font-medium text-ivory/80">
                {item}
              </span>
              <Star className="text-[14px] text-gold" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
