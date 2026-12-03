import { Annotation } from "@/components/ui/Annotation";
import { ArcCarousel } from "@/components/ui/ArcCarousel";
import { Dust } from "@/components/ui/Atmosphere";
import { Button } from "@/components/ui/Button";
import { ArrowDown } from "@/components/ui/Icons";
import { Pill } from "@/components/ui/Pill";
import type { Content } from "@/lib/content";

type HeroProps = Pick<Content, "heroCards" | "heroRepeat" | "contact"> & { workHref: string };

/** Entrances here are plain CSS, so the headline doesn't wait for JavaScript. */
export function Hero({ heroCards, heroRepeat, contact, workHref }: HeroProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-x-clip pb-16 pt-24 lg:min-h-[100svh] lg:pb-12"
    >
      <div
        aria-hidden="true"
        className="glow -top-[420px] left-1/2 h-[840px] w-[min(1200px,140vw)] -translate-x-1/2"
      />
      <Dust />

      <div className="shell relative text-center">
        <div className="animate-rise">
          <Pill>Media • Marketing • Production • Tech</Pill>
        </div>

        <div className="relative mx-auto mt-6 w-fit">
          <h1 id="hero-title" className="font-display text-hero font-semibold md:whitespace-nowrap">
            <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
              <span className="block animate-line-up [animation-delay:80ms]">We build brands people</span>
            </span>{" "}
            <span className="-mb-[0.2em] block overflow-hidden pb-[0.2em]">
              <span className="block animate-line-up [animation-delay:160ms]">
                <span className="text-gold-gradient">can’t scroll past.</span>
              </span>
            </span>
          </h1>
          <Annotation
            text="elevate your brand"
            arrow="curl"
            delay={1050}
            className="absolute -right-[24px] bottom-[calc(100%-12px)] hidden -rotate-[4deg] lg:block"
            arrowClassName="ml-2 mt-1 w-[56px]"
          />
        </div>

        <p className="mx-auto mt-6 max-w-sub animate-rise text-muted [animation-delay:320ms]">
          Reels, campaigns, websites and apps that turn attention into customers.
        </p>
      </div>

      <div className="relative mt-8 animate-rise [animation-delay:420ms]">
        <ArcCarousel cards={heroCards} repeat={heroRepeat}>
          <div className="relative">
            <Annotation
              text="free page audit"
              arrow="swoop"
              delay={1600}
              className="absolute right-[calc(100%+16px)] top-[2px] hidden -rotate-[4deg] md:block"
              arrowClassName="ml-auto mr-2"
            />
            <Button href={contact.dm} size="lg" magnetic>
              DM ‘GROW’ / Start a project
            </Button>
          </div>
          <a
            href={workHref}
            className="inline-flex items-center gap-2 py-2 font-medium text-ivory/80 transition-colors duration-hover hover:text-gold-light md:absolute md:left-[calc(50%+170px)] md:top-1/2 md:-translate-y-1/2"
          >
            See our work <ArrowDown />
          </a>
        </ArcCarousel>
      </div>
    </section>
  );
}
