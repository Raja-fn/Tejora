/**
 * TEJORA MEDIA: all site content lives here.
 * ---------------------------------------------------------------------------
 * How it works
 *  - Anything left as "TODO" or null, or pointing to a file that is not in
 *    /public, is treated as missing and never reaches a visitor.
 *  - While developing (npm run dev) and on Vercel preview deployments,
 *    unfilled sections show clearly labelled placeholders.
 *  - In production they are hidden, along with their nav links.
 *  - Use real numbers, clients and quotes only.
 */

export type Platform = "iOS" | "Android" | "Web";

export interface Reel {
  /** Vertical 9:16 .mp4 in /public/reels. Keep each one under about 2 MB. */
  src: string;
  /** Poster frame (.jpg), same 9:16 ratio. */
  poster: string;
  handle: string;
}

/** Abstract studio artwork used in the hero until at least 4 real reels exist. Never shown as client work. */
export interface StudioFrame {
  src: string;
  poster: string;
  title: string;
  caption: string;
  /** Text colour that reads on top of this clip. */
  tone: "light" | "dark";
}

export interface AppItem {
  name: string;
  tagline: string;
  /** Square app icon in /public/apps. */
  icon?: string;
  /** Who it was built for, when it's a client app. */
  client?: string;
  /** Portrait images in /public/apps. The first is the main one. */
  screenshots: string[];
  /**
   * "device": raw app screens, shown inside a phone frame.
   * "store": store graphics that already include a phone, shown as posters.
   */
  screenshotStyle?: "device" | "store";
  platforms: Platform[];
  links: { playStore?: string; appStore?: string; web?: string };
  featured?: boolean;
}

export type ServiceId = "media" | "social" | "branding" | "tech";

export interface Service {
  id: ServiceId;
  title: string;
  description: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface PricingPackage {
  name: "RISE" | "REIGN" | "CRAFT";
  price: string;
  period?: string;
  description: string;
  features: { text: string; highlight?: boolean }[];
  kind: "standard" | "popular" | "custom";
  cta: string;
}

export interface ComparisonRow {
  feature: string;
  rise: string;
  reign: string;
  craft: string;
}

export interface AddOn {
  name: string;
  price: string;
}

export interface Client {
  name: string;
  logo: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface SiteContent {
  brand: {
    name: string;
    tagline: string;
    subTagline: string;
    description: string;
    /** Drop the real file at this path and it replaces the stand-in monogram everywhere. */
    logo: string;
    instagram: string;
    instagramHandle: string;
    /** Opens an Instagram DM. */
    instagramDm: string;
    /** Full link, e.g. "https://wa.me/91XXXXXXXXXX" */
    whatsapp: string;
    email: string;
    /** Cal.com, Calendly or similar. While TODO, "Book a call" goes to the contact section. */
    bookingUrl: string;
  };
  reels: Reel[];
  studioFrames: StudioFrame[];
  /** Short names for the "What we make" strip under the hero. */
  capabilities: string[];
  apps: AppItem[];
  services: Service[];
  process: ProcessStep[];
  pricing: {
    packages: PricingPackage[];
    comparison: ComparisonRow[];
    addOns: AddOn[];
    footnote: string;
  };
  clients: Client[];
  testimonials: Testimonial[];
}

export const site: SiteContent = {
  brand: {
    name: "Tejora Media",
    tagline: "We Build Brands. We Create Impact.",
    subTagline: "Create • Influence • Grow",
    description:
      "Tejora Media is a media, marketing and tech studio. Reels, campaigns, websites and apps that turn attention into customers.",
    logo: "/brand/logo.png", // TODO: add this file
    instagram: "https://instagram.com/tejora.media",
    instagramHandle: "@tejora.media",
    instagramDm: "https://ig.me/m/tejora.media",
    whatsapp: "TODO", // "https://wa.me/91XXXXXXXXXX"
    email: "TODO",
    bookingUrl: "TODO", // optional
  },

  // -------------------------------------------------------------------------
  // HERO REELS. 4 or more real reels replace the studio frames completely.
  // -------------------------------------------------------------------------
  reels: [
    { src: "/reels/TODO.mp4", poster: "/reels/TODO.jpg", handle: "@TODO" },
  ],

  studioFrames: [
    { src: "/reels/studio-shoot.mp4", poster: "/reels/studio-shoot.jpg", title: "The shoot", caption: "Production", tone: "light" },
    { src: "/reels/studio-hook.mp4", poster: "/reels/studio-hook.jpg", title: "The hook", caption: "Reels", tone: "light" },
    { src: "/reels/studio-brand.mp4", poster: "/reels/studio-brand.jpg", title: "The brand", caption: "Identity", tone: "dark" },
    { src: "/reels/studio-launch.mp4", poster: "/reels/studio-launch.jpg", title: "The launch", caption: "Campaigns", tone: "light" },
    { src: "/reels/studio-edit.mp4", poster: "/reels/studio-edit.jpg", title: "The edit", caption: "Post-production", tone: "light" },
    { src: "/reels/studio-grid.mp4", poster: "/reels/studio-grid.jpg", title: "The grid", caption: "Social", tone: "dark" },
    { src: "/reels/studio-reach.mp4", poster: "/reels/studio-reach.jpg", title: "The reach", caption: "Ads", tone: "dark" },
    { src: "/reels/studio-build.mp4", poster: "/reels/studio-build.jpg", title: "The build", caption: "Web & apps", tone: "light" },
  ],

  capabilities: [
    "Reels",
    "Brand shoots",
    "Ad films",
    "Content calendars",
    "Page management",
    "Meta & Google Ads",
    "Logos & brand kits",
    "Websites",
    "Mobile apps",
    "WhatsApp automation",
  ],

  // -------------------------------------------------------------------------
  // APPS
  // -------------------------------------------------------------------------
  apps: [
    {
      name: "DevSpace",
      tagline: "Code, compete & level up. The gamified coding arena for engineering students.",
      icon: "/apps/devspace-icon.png",
      screenshots: ["/apps/devspace-1.jpg", "/apps/devspace-2.jpg", "/apps/devspace-3.jpg"],
      screenshotStyle: "store",
      platforms: ["Android", "iOS"], // TODO: confirm it's live on iOS, or remove "iOS"
      links: {
        playStore: "https://play.google.com/store/apps/details?id=com.devspace.community",
        appStore: "TODO",
      },
      featured: true,
    },
    {
      name: "NirmaanGo",
      tagline: "Buy construction materials & hire trusted contractors for your projects.",
      icon: "/apps/nirmaango-icon.png",
      client: "JMD WORLD",
      screenshots: ["/apps/nirmaango-1.jpg", "/apps/nirmaango-2.jpg"],
      screenshotStyle: "device",
      platforms: ["Android"],
      links: { playStore: "https://play.google.com/store/apps/details?id=com.nirmaango" },
    },
  ],

  services: [
    { id: "media", title: "Media & Production", description: "Shoots, reels, ads and edits." },
    {
      id: "social",
      title: "Social Media Marketing",
      description: "Strategy, content calendars, page management, Meta & Google Ads.",
    },
    { id: "branding", title: "Branding & Identity", description: "Logos, brand kits and a voice people remember." },
    { id: "tech", title: "Tech", description: "Websites, mobile apps, CRM setup and WhatsApp automation." },
  ],

  process: [
    { title: "Discover", description: "We audit your pages, agree on goals and get to know your audience." },
    { title: "Create", description: "We shoot, edit, design and build. One team, start to finish." },
    { title: "Grow", description: "We run the ads, look after the community and report back." },
  ],

  // -------------------------------------------------------------------------
  // PRICING. Must match the printed price sheet.
  // -------------------------------------------------------------------------
  pricing: {
    packages: [
      {
        name: "RISE",
        price: "₹39,999",
        period: "/month",
        description: "For growing brands ready to build a strong presence",
        kind: "standard",
        cta: "Start with RISE",
        features: [
          { text: "3 platforms" },
          { text: "15 posts + 5 carousels" },
          { text: "12 Reels" },
          { text: "20–25 story creatives" },
          { text: "1 professional shoot" },
          { text: "Meta Ads (2 campaigns)" },
          { text: "Basic SEO, branding & lead gen" },
          { text: "Dedicated account manager" },
          { text: "Monthly reporting" },
        ],
      },
      {
        name: "REIGN",
        price: "₹69,999",
        period: "/month",
        description: "For established brands that want to lead their market",
        kind: "popular",
        cta: "Start with REIGN",
        features: [
          { text: "Basic website included", highlight: true },
          { text: "4 platforms" },
          { text: "25 posts + 8 carousels" },
          { text: "18 Reels + 2 YouTube videos" },
          { text: "30–40 story creatives" },
          { text: "2 professional shoots" },
          { text: "Meta + Google Ads (up to 4 campaigns)" },
          { text: "Influencer marketing & PR" },
          { text: "Advanced SEO, branding & lead gen" },
          { text: "Priority account manager" },
          { text: "Weekly + monthly reporting" },
        ],
      },
      {
        name: "CRAFT",
        price: "Custom quote",
        description: "For brands with specific goals: a plan built around you",
        kind: "custom",
        cta: "Build my plan",
        features: [{ text: "Pick services" }, { text: "Add extras" }, { text: "Get your plan" }],
      },
    ],
    // Built only from the package details above. "–" means the item isn't listed in that package.
    comparison: [
      { feature: "Price", rise: "₹39,999/month", reign: "₹69,999/month", craft: "Custom quote" },
      { feature: "Platforms", rise: "3", reign: "4", craft: "Your choice" },
      { feature: "Posts", rise: "15", reign: "25", craft: "Your choice" },
      { feature: "Carousels", rise: "5", reign: "8", craft: "Your choice" },
      { feature: "Reels", rise: "12", reign: "18", craft: "Your choice" },
      { feature: "YouTube videos", rise: "–", reign: "2", craft: "Your choice" },
      { feature: "Story creatives", rise: "20–25", reign: "30–40", craft: "Your choice" },
      { feature: "Professional shoots", rise: "1", reign: "2", craft: "Your choice" },
      { feature: "Ad platforms", rise: "Meta", reign: "Meta + Google", craft: "Your choice" },
      { feature: "Ad campaigns", rise: "2", reign: "Up to 4", craft: "Your choice" },
      { feature: "SEO", rise: "Basic", reign: "Advanced", craft: "Your choice" },
      { feature: "Branding", rise: "Basic", reign: "Advanced", craft: "Your choice" },
      { feature: "Lead generation", rise: "Basic", reign: "Advanced", craft: "Your choice" },
      { feature: "Influencer marketing & PR", rise: "–", reign: "Included", craft: "Your choice" },
      { feature: "Website", rise: "–", reign: "Basic website included", craft: "Your choice" },
      { feature: "Account manager", rise: "Dedicated", reign: "Priority", craft: "Your choice" },
      { feature: "Reporting", rise: "Monthly", reign: "Weekly + monthly", craft: "Your choice" },
    ],
    addOns: [
      { name: "Website", price: "Custom quote" },
      { name: "Mobile App", price: "Custom quote" },
      { name: "CRM Setup", price: "Custom quote" },
      { name: "WhatsApp Automation", price: "Custom quote" },
    ],
    footnote: "Prices exclude GST. Ad spend and influencer fees billed separately.",
  },

  // -------------------------------------------------------------------------
  // CLIENTS & TESTIMONIALS. Real ones only, used with permission.
  // -------------------------------------------------------------------------
  clients: [{ name: "TODO", logo: "/clients/TODO.svg" }],
  testimonials: [],
};
