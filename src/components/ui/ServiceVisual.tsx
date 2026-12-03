import Image from "next/image";
import type { ReactNode } from "react";
import type { ServiceId } from "@/content/site";
import { cn } from "@/lib/utils";
import { Check, PlaySmall, Star } from "./Icons";
import { Monogram } from "./Logo";

/**
 * Composed collages, one per service. All decorative: they show the kind of
 * thing we make, never client work, results or made-up numbers.
 * [data-piece] elements drift in separately when Services is pinned.
 */

function Piece({ children, className }: { children: ReactNode; className: string }) {
  return (
    <div data-piece className={cn("absolute", className)}>
      {children}
    </div>
  );
}

const panel = "card-edge h-full overflow-hidden rounded-card";

function Frame({ src, className }: { src: string; className?: string }) {
  return (
    <div className={cn(panel, "relative bg-ink-2", className)}>
      <Image src={src} alt="" fill sizes="(min-width: 1024px) 360px, 60vw" className="object-cover" />
    </div>
  );
}

function Media() {
  const corner = "absolute size-[24px] border-ivory/80";
  return (
    <>
      <Piece className="left-0 top-[4%] h-[64%] w-[74%]">
        <div className={cn(panel, "relative")}>
          <Image
            src="/reels/studio-shoot.jpg"
            alt=""
            fill
            sizes="(min-width: 1024px) 440px, 70vw"
            className="object-cover object-[50%_62%]"
          />
          <span className={cn(corner, "left-4 top-4 border-l border-t")} />
          <span className={cn(corner, "right-4 top-4 border-r border-t")} />
          <span className={cn(corner, "bottom-4 left-4 border-b border-l")} />
          <span className={cn(corner, "bottom-4 right-4 border-b border-r")} />
          <span className="absolute left-8 top-8 flex items-center gap-2 text-[13px] font-medium">
            <span className="size-[8px] rounded-pill bg-gold" /> Rec
          </span>
        </div>
      </Piece>
      <Piece className="right-0 top-0 aspect-[9/16] w-[30%]">
        <Frame src="/reels/studio-launch.jpg" />
      </Piece>
      <Piece className="bottom-[14%] right-[16%] aspect-[9/16] w-[26%]">
        <Frame src="/reels/studio-hook.jpg" />
        <span className="absolute left-1/2 top-1/2 grid size-[48px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-pill bg-ivory text-[20px] text-ink">
          <PlaySmall />
        </span>
      </Piece>
      {/* Edit timeline */}
      <Piece className="bottom-0 left-[6%] h-[23%] w-[76%]">
        <div className={cn(panel, "relative flex flex-col justify-center gap-2 bg-ink-2 px-4")}>
          <div className="flex h-[28%] gap-1">
            {[3, 5, 2, 4, 3].map((grow, index) => (
              <span
                key={index}
                style={{ flexGrow: grow }}
                className={cn("rounded-[4px]", index % 2 ? "bg-gold-deep" : "bg-gold")}
              />
            ))}
          </div>
          <div className="flex h-[22%] items-center gap-[3px]">
            {Array.from({ length: 48 }, (_, n) => (
              <span
                key={n}
                className="flex-1 rounded-pill bg-ivory/40"
                style={{ height: `${25 + ((n * 37 + (n % 5) * 19) % 75)}%` }}
              />
            ))}
          </div>
          <span className="absolute inset-y-2 left-[42%] w-[2px] bg-ivory" />
        </div>
      </Piece>
    </>
  );
}

/** Which days of the sample calendar have something planned. */
const PLAN: Record<number, "Reel" | "Post" | "Story"> = {
  1: "Reel",
  3: "Post",
  5: "Story",
  8: "Post",
  9: "Reel",
  12: "Story",
  15: "Reel",
  17: "Post",
  20: "Reel",
  22: "Story",
  24: "Post",
  26: "Reel",
};

const planTone = {
  Reel: "bg-gold text-ink",
  Post: "bg-ink text-ivory",
  Story: "border border-ink/25 text-ink",
};

function Social() {
  return (
    <>
      <Piece className="left-0 top-[6%] h-[70%] w-[80%]">
        <div className={cn(panel, "flex flex-col bg-ivory p-4 text-ink lg:p-6")}>
          <p className="font-display text-[20px] font-semibold tracking-[-0.02em] lg:text-[24px]">Content calendar</p>
          <div className="mt-4 grid flex-1 grid-cols-7 grid-rows-4 gap-1 lg:gap-2">
            {Array.from({ length: 28 }, (_, day) => {
              const item = PLAN[day];
              return (
                <span
                  key={day}
                  className={cn(
                    "flex items-end overflow-hidden rounded-[6px] p-1 text-[11px] font-medium leading-[12px]",
                    item ? planTone[item] : "bg-ink/5",
                  )}
                >
                  <span className="hidden sm:inline">{item}</span>
                </span>
              );
            })}
          </div>
        </div>
      </Piece>
      <Piece className="right-0 top-0 aspect-[9/16] w-[32%]">
        <Frame src="/reels/studio-grid.jpg" />
      </Piece>
      <Piece className="bottom-0 right-[6%] w-[62%]">
        <div className={cn(panel, "bg-ink-2 px-4 lg:px-6")}>
          {["Meta Ads", "Google Ads"].map((name) => (
            <p
              key={name}
              className="flex items-center justify-between border-b border-gold/15 py-4 font-medium last:border-0"
            >
              {name}
              <span className="flex h-[24px] w-[44px] justify-end rounded-pill bg-gold p-[3px]">
                <span className="size-[18px] rounded-pill bg-ink" />
              </span>
            </p>
          ))}
        </div>
      </Piece>
    </>
  );
}

function Branding() {
  return (
    <>
      <Piece className="left-0 top-0 h-[56%] w-[56%]">
        <div className={cn(panel, "relative grid place-items-center bg-ink-2")}>
          {/* Construction lines */}
          <span className="absolute inset-x-0 top-[22%] h-px bg-gold/25" />
          <span className="absolute inset-x-0 bottom-[22%] h-px bg-gold/25" />
          <span className="absolute inset-y-0 left-[22%] w-px bg-gold/25" />
          <span className="absolute inset-y-0 right-[22%] w-px bg-gold/25" />
          <Monogram className="size-[56%]" />
        </div>
      </Piece>
      <Piece className="right-0 top-[8%] h-[40%] w-[40%]">
        <div className={cn(panel, "flex flex-col justify-between bg-ivory p-4 text-ink lg:p-6")}>
          <p className="text-[clamp(48px,6vw,88px)] leading-[1]">
            <span className="font-display font-semibold">A</span>
            <span className="font-serif italic">a</span>
          </p>
          <p className="hidden text-[13px] leading-[18px] text-ink/70 xl:block">Clash Display with Instrument Serif</p>
        </div>
      </Piece>
      <Piece className="bottom-[4%] left-[6%] h-[36%] w-[50%]">
        <div className={cn(panel, "flex")}>
          {[
            ["Ink", "bg-ink text-ivory"],
            ["Ivory", "bg-ivory text-ink"],
            ["Gold", "bg-gold text-ink"],
          ].map(([name, tone]) => (
            <span key={name} className={cn("flex flex-1 items-end p-3 text-[13px] font-medium", tone)}>
              {name}
            </span>
          ))}
        </div>
      </Piece>
      <Piece className="bottom-0 right-0 h-[44%] w-[40%]">
        <div className={cn(panel, "flex flex-col justify-between bg-gold p-4 text-ink lg:p-6")}>
          <Star className="text-[20px]" />
          <p className="font-serif text-[clamp(20px,2.8vw,40px)] italic leading-[1.02]">Confident, short, human.</p>
        </div>
      </Piece>
    </>
  );
}

function Tech() {
  const bubble = "max-w-[88%] rounded-sm px-3 py-2 text-[13px] leading-[18px]";
  return (
    <>
      <Piece className="left-0 top-0 h-[58%] w-[86%]">
        <div className={cn(panel, "flex flex-col bg-ink-2")}>
          <div className="flex items-center gap-2 border-b border-gold/15 px-4 py-3">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="size-[8px] rounded-pill bg-ivory/25" />
            ))}
            <span className="ml-2 h-[12px] w-[40%] rounded-pill bg-ivory/10" />
          </div>
          <div className="relative flex-1">
            <Image
              src="/reels/studio-build.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 500px, 80vw"
              className="object-cover object-[50%_30%]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/0" />
            <p className="relative max-w-[8ch] p-4 font-display text-[clamp(22px,2.6vw,36px)] font-semibold leading-[1] tracking-[-0.02em] lg:p-6">
              Your new website
            </p>
          </div>
        </div>
      </Piece>
      {/* WhatsApp automation */}
      <Piece className="bottom-0 right-0 w-[52%]">
        <div className={cn(panel, "flex flex-col gap-2 bg-ivory p-4 text-ink")}>
          <p className={cn(bubble, "self-start bg-ink/10")}>Hi, what do you charge?</p>
          <p className={cn(bubble, "self-end bg-gold")}>Here’s our price list. Want to book a call?</p>
          <p className="flex items-center gap-1 self-end text-[12px] leading-[16px] text-ink/70">
            Sent automatically <Check />
          </p>
        </div>
      </Piece>
      {/* CRM pipeline */}
      <Piece className="bottom-[4%] left-[4%] h-[34%] w-[40%]">
        <div className={cn(panel, "grid grid-cols-3 gap-2 bg-ink-2 p-3")}>
          {[
            ["New", 3],
            ["Open", 2],
            ["Won", 1],
          ].map(([stage, count]) => (
            <div key={stage} className="flex min-w-0 flex-col gap-1">
              <p className="text-[11px] font-medium leading-[16px] text-ivory/80">{stage}</p>
              {Array.from({ length: Number(count) }, (_, n) => (
                <span key={n} className={cn("h-[20%] rounded-[6px]", stage === "Won" ? "bg-gold" : "bg-ivory/15")} />
              ))}
            </div>
          ))}
        </div>
      </Piece>
    </>
  );
}

const collages: Record<ServiceId, () => ReactNode> = { media: Media, social: Social, branding: Branding, tech: Tech };

export function ServiceVisual({ id }: { id: ServiceId }) {
  const Collage = collages[id];
  return (
    <div aria-hidden="true" className="relative h-full w-full">
      <Collage />
    </div>
  );
}
