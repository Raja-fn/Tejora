import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { AppsShowcase } from "@/components/sections/AppsShowcase";
import { Capabilities } from "@/components/sections/Capabilities";
import { Clients } from "@/components/sections/Clients";
import { CTA } from "@/components/sections/CTA";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { ContactDialog } from "@/components/ui/ContactDialog";
import { PACKAGE_OPTIONS, SERVICE_OPTIONS } from "@/lib/contact";
import { getContent, siteUrl } from "@/lib/content";

export default function Home() {
  const content = getContent();
  const { brand, contact, logo, nav, pricing } = content;
  const workHref = content.apps.length > 0 ? "#apps" : "#services";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.name,
    description: brand.description,
    slogan: brand.tagline,
    url: siteUrl,
    image: `${siteUrl}/opengraph-image`,
    sameAs: [brand.instagram],
    ...(contact.email ? { email: contact.email } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // "<" is escaped so no content value can ever close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a
        href="#main"
        className="fixed left-4 top-4 z-[80] -translate-y-32 rounded-pill bg-gold px-6 py-3 font-semibold text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <Nav links={nav} booking={contact.booking} logo={logo} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero
          heroCards={content.heroCards}
          heroRepeat={content.heroRepeat}
          contact={contact}
          workHref={workHref}
        />
        {/* Each boundary hydrates on its own, so phones stay responsive while the page wakes up. */}
        <Capabilities items={content.capabilities} />
        <Suspense>
          <AppsShowcase apps={content.apps} addOns={pricing.addOns} />
        </Suspense>
        <Suspense>
          <Services services={content.services} />
        </Suspense>
        <Suspense>
          <Process steps={content.process} />
        </Suspense>
        <Suspense>
          <Pricing pricing={pricing} />
        </Suspense>
        <Suspense>
          <Clients
            clients={content.clients}
            testimonials={content.testimonials}
            showClients={content.showClients}
          />
        </Suspense>
        <Suspense>
          <CTA contact={contact} showPlaceholders={content.showPlaceholders} />
        </Suspense>
      </main>
      <Footer brand={brand} contact={contact} nav={nav} logo={logo} />
      <ContactDialog
        services={SERVICE_OPTIONS}
        packages={PACKAGE_OPTIONS}
        fallbackHref={contact.whatsapp ?? contact.dm}
        fallbackLabel={contact.whatsapp ? "message us on WhatsApp" : "DM us on Instagram"}
      />
    </>
  );
}
