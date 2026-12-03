import Image from "next/image";
import { CardFan } from "@/components/ui/CardFan";
import { ArrowUpRight } from "@/components/ui/Icons";
import { AppScreen, PhoneFrame } from "@/components/ui/PhoneFrame";
import { Pill } from "@/components/ui/Pill";
import { RevealGroup, RevealItem, SectionHeading } from "@/components/ui/Reveal";
import type { AddOn } from "@/content/site";
import type { AppCard } from "@/lib/content";
import { cn } from "@/lib/utils";

const lift = "transition-transform duration-hover ease-out motion-safe:fine:hover:-translate-y-[6px]";
const slide = "transition-transform duration-reveal ease-out motion-safe:fine:group-hover:-translate-y-3";

function AppDetails({ app, large = false }: { app: AppCard; large?: boolean }) {
  return (
    <div className="relative flex flex-col items-start">
      <div className="flex flex-wrap items-center gap-3">
        {app.icon && (
          <Image
            src={app.icon}
            alt=""
            width={56}
            height={56}
            className={cn("size-[56px] rounded-sm", large ? "ring-1 ring-gold/25" : "ring-1 ring-ink/10")}
          />
        )}
        <ul className="flex flex-wrap gap-2" aria-label="Available on">
          {app.platforms.map((platform) => (
            <li key={platform}>
              <Pill tone={large ? "dark" : "paper"}>{platform}</Pill>
            </li>
          ))}
        </ul>
      </div>
      <h3
        className={cn(
          "mt-6 font-display font-semibold",
          large ? "text-[clamp(40px,5vw,72px)] leading-[1] tracking-[-0.02em]" : "text-h3",
        )}
      >
        {app.name}
      </h3>
      {app.client && (
        <p className={cn("mt-2 text-[15px]", large ? "text-muted" : "text-ink/70")}>Built for {app.client}</p>
      )}
      {app.tagline && <p className={cn("mt-4 max-w-[34ch]", large ? "text-ivory/80" : "text-ink/70")}>{app.tagline}</p>}
      {app.links.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {app.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${app.name} on ${link.label}`}
                className="inline-flex items-center gap-2 border-b border-current py-1 font-medium"
              >
                {link.label} <ArrowUpRight />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Resting and hover angles for up to three store posters, back to front. */
const POSTERS = [
  "left-0 top-12 -rotate-[8deg] motion-safe:fine:group-hover:-translate-x-6 motion-safe:fine:group-hover:-rotate-[11deg]",
  "right-0 top-12 rotate-[8deg] motion-safe:fine:group-hover:translate-x-6 motion-safe:fine:group-hover:rotate-[11deg]",
  "left-1/2 top-0 -translate-x-1/2 motion-safe:fine:group-hover:-translate-y-3",
];

/** Store graphics already contain a phone, so they're shown as posters, never inside another phone. */
function StorePosters({ app }: { app: AppCard }) {
  const shots = app.screenshots.slice(0, 3);
  // The first (main) screenshot goes on top, in the middle.
  const order = shots.length === 3 ? [shots[1]!, shots[2]!, shots[0]!] : shots;
  return (
    <div className="relative mx-auto h-[400px] w-full max-w-[400px] sm:h-[460px]">
      {order.map((shot, index) => (
        <div
          key={shot}
          className={cn(
            "card-edge absolute aspect-[9/16] w-[52%] overflow-hidden rounded-card transition-transform duration-reveal ease-out",
            order.length === 3 ? POSTERS[index] : "left-1/2 top-0 -translate-x-1/2",
            order.length === 3 && index < 2 && "opacity-90",
          )}
        >
          <Image
            src={shot}
            alt={index === order.length - 1 ? `${app.name} on Google Play` : ""}
            fill
            sizes="(min-width: 1024px) 210px, 50vw"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}

function FeaturedApp({ app }: { app: AppCard }) {
  const store = app.screenshotStyle === "store" && app.screenshots.length > 0;
  return (
    <article
      className={cn(
        "group relative grid h-full min-h-[560px] items-center gap-12 overflow-hidden rounded-card bg-ink p-6 text-ivory sm:grid-cols-2 sm:p-12",
        lift,
      )}
    >
      <div aria-hidden="true" className="glow -right-[180px] top-[10%] h-[640px] w-[640px]" />
      <AppDetails app={app} large />
      <div className="relative">
        {store ? (
          <StorePosters app={app} />
        ) : (
          <PhoneFrame className={cn("mx-auto w-[230px] sm:w-[260px]", slide)}>
            <AppScreen name={app.name} screenshot={app.screenshots[0] ?? null} sizes="260px" />
          </PhoneFrame>
        )}
      </div>
    </article>
  );
}

/** A tall card: details on top, one or two phones below. */
function TallApp({ app }: { app: AppCard }) {
  const [main, second] = app.screenshots;
  const store = app.screenshotStyle === "store";
  return (
    <article
      className={cn(
        "group relative flex h-full min-h-[560px] flex-col gap-8 overflow-hidden rounded-card border border-ink/10 p-6 lg:p-8",
        lift,
      )}
    >
      <AppDetails app={app} />
      {/* PhoneFrame positions itself (relative), so each phone sits in its own absolute wrapper. */}
      <div className="relative mt-auto h-[360px]">
        {second && !store && (
          <div
            className={cn(
              "absolute left-[6%] top-12 w-[148px] -rotate-[7deg] opacity-90",
              "transition-transform duration-reveal ease-out motion-safe:fine:group-hover:-translate-x-2 motion-safe:fine:group-hover:-rotate-[10deg]",
            )}
          >
            <PhoneFrame>
              <AppScreen name={app.name} screenshot={second} sizes="148px" />
            </PhoneFrame>
          </div>
        )}
        <div className={cn("absolute right-[6%] top-0 w-[164px]", slide)}>
          {store && main ? (
            <div className="card-edge relative aspect-[9/16] overflow-hidden rounded-card">
              <Image src={main} alt={`${app.name} on Google Play`} fill sizes="164px" className="object-cover" />
            </div>
          ) : (
            <PhoneFrame>
              <AppScreen name={app.name} screenshot={main ?? null} sizes="164px" />
            </PhoneFrame>
          )}
        </div>
      </div>
    </article>
  );
}

/** What else we build, as a fanned stack of cards. */
function BuildFan({ items, wide = false }: { items: AddOn[]; wide?: boolean }) {
  return (
    <article
      className={cn(
        "group flex h-full min-h-[320px] flex-col overflow-hidden rounded-card border border-ink/10 p-6",
        wide && "lg:flex-row lg:items-center lg:gap-12 lg:p-8",
        lift,
      )}
    >
      <h3 className={cn("font-display text-h3 font-semibold", wide && "lg:max-w-[9ch] lg:shrink-0")}>We also build</h3>
      <CardFan items={items.map((item) => item.name)} />
    </article>
  );
}

function NextApp() {
  return (
    <a
      href="#contact"
      className={cn("group flex h-full min-h-[200px] flex-col justify-between gap-12 rounded-card bg-gold p-6 text-ink", lift)}
    >
      <ArrowUpRight className="self-end text-[32px]" />
      <span className="font-display text-h3 font-semibold">
        Yours could be <span className="serif-accent">next.</span>
      </span>
    </a>
  );
}

export function AppsShowcase({ apps, addOns }: { apps: AppCard[]; addOns: AddOn[] }) {
  const [featured, ...rest] = apps;
  if (!featured) return null;
  return (
    <section id="apps" aria-labelledby="apps-title" className="section paper">
      <div className="shell">
        <SectionHeading
          id="apps-title"
          eyebrow="Built by us"
          tone="paper"
          lines={[
            "Apps & products",
            <span key="shipped">
              we’ve <span className="serif-accent text-gold-deep">shipped.</span>
            </span>,
          ]}
        />
        <RevealGroup className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12">
          <RevealItem className="lg:col-span-8">
            <FeaturedApp app={featured} />
          </RevealItem>

          {rest.length === 0 ? (
            // Only one app: the side column holds the extras instead.
            <RevealItem className="grid gap-6 lg:col-span-4">
              <BuildFan items={addOns} />
              <NextApp />
            </RevealItem>
          ) : (
            <>
              {rest.map((app) => (
                <RevealItem key={app.name} className="lg:col-span-4">
                  <TallApp app={app} />
                </RevealItem>
              ))}
              <RevealItem className="lg:col-span-8">
                <BuildFan items={addOns} wide />
              </RevealItem>
              <RevealItem className="lg:col-span-4">
                <NextApp />
              </RevealItem>
            </>
          )}
        </RevealGroup>
      </div>
    </section>
  );
}
