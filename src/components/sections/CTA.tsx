import { Dust, JharokhaArch, Parallax } from "@/components/ui/Atmosphere";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight, Sticker, type StickerName } from "@/components/ui/Icons";
import { Marquee } from "@/components/ui/Marquee";
import { PlaceholderTag } from "@/components/ui/Pill";
import { RevealGroup, RevealItem, SectionHeading } from "@/components/ui/Reveal";
import type { Content } from "@/lib/content";

const phrases: { text: string; sticker: StickerName }[] = [
  { text: "Let’s grow together", sticker: "camera" },
  { text: "Chalo, grow karte hain", sticker: "play" },
  { text: "Book a free audit", sticker: "sparkle" },
];

type CTAProps = Pick<Content, "contact" | "showPlaceholders">;

export function CTA({ contact, showPlaceholders }: CTAProps) {
  const missing = [!contact.whatsapp && "WhatsApp link", !contact.email && "email"].filter(Boolean).join(" and ");

  return (
    <>
      <div className="bg-gold py-6 text-ink lg:py-8">
        <Marquee duration={36}>
          {phrases.map(({ text, sticker }) => (
            <span key={text} className="flex items-center">
              <span className="whitespace-nowrap font-display text-giant font-semibold">{text}</span>
              <Sticker name={sticker} className="mx-6 size-[clamp(48px,6vw,88px)] shrink-0 lg:mx-12" />
            </span>
          ))}
        </Marquee>
      </div>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="section flex items-center overflow-hidden lg:min-h-[820px]"
      >
        <div aria-hidden="true" className="glow -right-[160px] bottom-0 h-[900px] w-[900px]" />
        <Parallax
          distance={24}
          className="top-12 hidden w-[560px] lg:right-[max(0px,calc((100vw-1280px)/2-48px))] lg:block"
        >
          <JharokhaArch className="w-full" />
        </Parallax>
        <Dust />

        <div className="shell relative">
          <SectionHeading
            id="contact-title"
            lines={[
              "Your brand’s next",
              <span key="here">
                chapter starts <span className="serif-accent text-gold-gradient">here.</span>
              </span>,
            ]}
          />

          <RevealGroup className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap lg:mt-12">
            <RevealItem>
              <Button href="#contact" enquire="general" size="lg" magnetic className="w-full">
                Contact us <ArrowUpRight />
              </Button>
            </RevealItem>
            {contact.booking && (
              <RevealItem>
                <Button href={contact.booking} size="lg" variant="outline" className="w-full">
                  Book a call
                </Button>
              </RevealItem>
            )}
            {contact.whatsapp && (
              <RevealItem>
                <Button href={contact.whatsapp} size="lg" variant="outline" className="w-full">
                  WhatsApp us
                </Button>
              </RevealItem>
            )}
            <RevealItem>
              <Button href={contact.dm} size="lg" variant="outline" className="w-full">
                DM on Instagram
              </Button>
            </RevealItem>
          </RevealGroup>

          {contact.email && (
            <a
              href={`mailto:${contact.email}`}
              className="mt-8 inline-block break-all border-b border-gold/25 py-1 text-[clamp(18px,2vw,24px)] font-medium transition-colors duration-hover hover:border-gold hover:text-gold-light"
            >
              {contact.email}
            </a>
          )}
          {showPlaceholders && missing && (
            <div className="mt-8">
              <PlaceholderTag>add your {missing} in site.ts</PlaceholderTag>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
