import { Button } from "@/components/ui/Button";
import { CompareTable } from "@/components/ui/CompareTable";
import { Check } from "@/components/ui/Icons";
import { RevealGroup, RevealItem, SectionHeading } from "@/components/ui/Reveal";
import type { PricingPackage, SiteContent } from "@/content/site";
import { cn } from "@/lib/utils";

const cardStyle = {
  standard: "card-edge bg-ink-2",
  popular: "border border-gold bg-ink-2 shadow-[0_0_96px_-32px_theme(colors.gold/60%)]",
  custom: "border border-dashed border-gold/40",
};

function PackageCard({ item }: { item: PricingPackage }) {
  const popular = item.kind === "popular";
  const custom = item.kind === "custom";
  return (
    <article
      aria-labelledby={`package-${item.name}`}
      className={cn("relative flex h-full flex-col rounded-card p-6 xl:p-8", cardStyle[item.kind])}
    >
      {popular && (
        <p className="absolute -top-px left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-pill bg-gold px-4 py-2 text-[12px] font-semibold uppercase leading-[12px] tracking-[0.16em] text-ink">
          Most popular
        </p>
      )}

      <h3 id={`package-${item.name}`} className="font-display text-[24px] font-semibold tracking-[0.04em]">
        {item.name}
      </h3>
      <p className="mt-2 min-h-[54px] max-w-[32ch] text-[16px] leading-[27px] text-muted">{item.description}</p>

      <p className="mt-6 flex flex-wrap items-baseline gap-x-1 font-display font-semibold tracking-[-0.02em]">
        <span className={cn("text-[clamp(36px,3.6vw,48px)] leading-[1.1]", popular && "text-gold-gradient")}>
          {item.price}
        </span>
        {item.period && <span className="text-[17px] font-medium tracking-normal text-muted">{item.period}</span>}
      </p>

      {custom ? (
        <ol className="my-6 flex flex-1 flex-col justify-center border-t border-gold/15">
          {item.features.map((feature, index) => (
            <li
              key={feature.text}
              className="flex flex-1 items-center gap-6 border-b border-gold/15 py-6 font-display text-[22px] font-semibold tracking-[-0.02em]"
            >
              <span
                aria-hidden="true"
                className="text-outline w-[32px] shrink-0 text-center text-[56px] leading-[1]"
              >
                {index + 1}
              </span>
              {feature.text}
            </li>
          ))}
        </ol>
      ) : (
        <ul className="my-6 grid flex-1 content-start gap-3 border-t border-gold/15 pt-6 text-[16px] leading-[24px]">
          {item.features.map((feature) => (
            <li key={feature.text} className={cn("flex gap-3", feature.highlight && "font-semibold text-gold-light")}>
              <Check className="mt-1 shrink-0 text-gold" />
              {feature.text}
            </li>
          ))}
        </ul>
      )}

      <Button href="#contact" enquire={item.name} variant={popular ? "gold" : "outline"} size="lg" className="w-full">
        {item.cta}
      </Button>
    </article>
  );
}

export function Pricing({ pricing }: { pricing: SiteContent["pricing"] }) {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section border-t border-gold/15">
      <div className="shell">
        <SectionHeading
          id="pricing-title"
          eyebrow="Pricing"
          lines={[
            "Pick your",
            <span key="pace" className="serif-accent text-gold-gradient">
              pace.
            </span>,
          ]}
        >
          Two monthly packages, or a plan built around you.
        </SectionHeading>
      </div>

      {/* Below lg: snap cards with REIGN first. From lg: three across, REIGN raised in the middle. */}
      <div
        role="region"
        aria-label="Packages"
        tabIndex={0}
        className="hide-scrollbar mx-auto mt-6 max-w-shell snap-x snap-mandatory scroll-px-6 overflow-x-auto outline-offset-0 lg:mt-12 lg:overflow-visible"
      >
        <RevealGroup className="flex w-max gap-4 px-6 pb-2 pt-8 lg:grid lg:w-full lg:grid-cols-3 lg:items-stretch lg:gap-6">
          {pricing.packages.map((item) => (
            <RevealItem
              key={item.name}
              className={cn(
                "w-[min(84vw,380px)] snap-start lg:w-auto",
                item.kind === "popular" ? "order-first lg:order-none lg:-my-6" : "",
              )}
            >
              <PackageCard item={item} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      <div className="shell lg:mt-12">
        <CompareTable rows={pricing.comparison} />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <h3 className="font-display text-[clamp(20px,2vw,28px)] font-semibold tracking-[-0.02em] lg:col-span-3">
            Add-ons
          </h3>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-gold/15 bg-gold/15 lg:col-span-9 lg:grid-cols-4">
            {pricing.addOns.map((addOn) => (
              <div key={addOn.name} className="flex flex-col justify-between gap-6 bg-ink p-4 sm:p-6">
                <dt className="font-semibold leading-[24px]">{addOn.name}</dt>
                <dd className="text-[15px] text-muted">{addOn.price}</dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="mt-8 text-[15px] text-muted">{pricing.footnote}</p>
      </div>
    </section>
  );
}
