import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  site,
  type AppItem,
  type Platform,
  type StudioFrame,
} from "@/content/site";
import { isFilled } from "./utils";

/**
 * Turns raw site.ts into content that is safe to render: TODO values and
 * missing files become null or drop out, so no component has to check.
 * Runs at build time because the homepage is static.
 */

export const showPlaceholders =
  process.env.SHOW_PLACEHOLDERS !== undefined
    ? process.env.SHOW_PLACEHOLDERS === "1"
    : process.env.NODE_ENV !== "production" || process.env.VERCEL_ENV === "preview";

const filled = (value: string | null | undefined) => (isFilled(value) ? value : null);

/** The public path if the file exists, otherwise null. */
export function asset(path: string): string | null {
  if (!isFilled(path)) return null;
  return existsSync(join(/*turbopackIgnore: true*/ process.cwd(), "public", path)) ? path : null;
}

export type HeroCard =
  | { kind: "reel"; src: string; poster: string | null; handle: string | null }
  | ({ kind: "studio" } & StudioFrame);

export interface AppCard {
  name: string;
  tagline: string | null;
  icon: string | null;
  client: string | null;
  screenshots: string[];
  screenshotStyle: "device" | "store";
  platforms: Platform[];
  links: { label: string; href: string }[];
  featured: boolean;
}

export interface ClientCard {
  name: string;
  logo: string | null;
}

/** The arc shows 7 cards, so the ring needs at least one more to wrap out of sight. */
const MIN_RING = 8;
const MIN_REAL_REELS = 4;

function getHeroCards(): HeroCard[] {
  const reels = site.reels.flatMap<HeroCard>((reel) => {
    const src = asset(reel.src);
    return src ? [{ kind: "reel", src, poster: asset(reel.poster), handle: filled(reel.handle) }] : [];
  });
  if (reels.length >= MIN_REAL_REELS) return reels;

  const frames = site.studioFrames
    .filter((frame) => asset(frame.src) && asset(frame.poster))
    .map<HeroCard>((frame) => ({ kind: "studio", ...frame }));
  return [...reels, ...frames];
}

function toAppCard(app: AppItem): AppCard {
  const links = [
    { label: "Google Play", href: app.links.playStore },
    { label: "App Store", href: app.links.appStore },
    { label: "Website", href: app.links.web },
  ];
  return {
    name: app.name,
    tagline: filled(app.tagline),
    icon: app.icon ? asset(app.icon) : null,
    client: filled(app.client),
    screenshots: app.screenshots.flatMap((shot) => asset(shot) ?? []),
    screenshotStyle: app.screenshotStyle ?? "device",
    platforms: app.platforms,
    links: links.flatMap(({ label, href }) => (isFilled(href) ? [{ label, href }] : [])),
    featured: app.featured ?? false,
  };
}

export function getContent() {
  const { brand } = site;
  const heroCards = getHeroCards();
  const apps = site.apps
    .filter((app) => isFilled(app.name))
    .map(toAppCard)
    .sort((a, b) => Number(b.featured) - Number(a.featured));
  const clients: ClientCard[] = site.clients
    .filter((client) => isFilled(client.name))
    .map((client) => ({ name: client.name, logo: asset(client.logo) }));

  const whatsapp = filled(brand.whatsapp);
  const booking = filled(brand.bookingUrl);

  return {
    brand,
    services: site.services,
    capabilities: site.capabilities.filter(isFilled),
    process: site.process,
    pricing: site.pricing,
    logo: asset(brand.logo),
    // Repeated so the ring is long enough to loop without a visible seam.
    heroCards,
    heroRepeat: heroCards.length > 0 ? Math.ceil(MIN_RING / heroCards.length) : 0,
    apps,
    clients,
    showClients: clients.length > 0 || showPlaceholders,
    testimonials: site.testimonials.filter((item) => isFilled(item.quote) && isFilled(item.name)),
    nav: [
      ...(apps.length > 0 ? [{ label: "Apps", href: "#apps" }] : []),
      { label: "Services", href: "#services" },
      { label: "Pricing", href: "#pricing" },
      { label: "Contact", href: "#contact" },
    ],
    contact: {
      whatsapp,
      email: filled(brand.email),
      dm: brand.instagramDm,
      /** A real booking page, if there is one. */
      booking,
    },
    showPlaceholders,
  };
}

export type Content = ReturnType<typeof getContent>;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
