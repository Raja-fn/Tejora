import Image from "next/image";
import { AvatarCloud, type CloudImage } from "@/components/ui/AvatarCloud";
import { PlaceholderTag } from "@/components/ui/Pill";
import { LineReveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import type { Content } from "@/lib/content";

type ClientsProps = Pick<Content, "clients" | "testimonials" | "showClients">;

export function Clients({ clients, testimonials, showClients }: ClientsProps) {
  if (!showClients) return null;

  const images = clients.flatMap<CloudImage>(({ name, logo }) =>
    logo ? [{ src: logo, alt: name, fit: "contain" }] : [],
  );

  return (
    <section id="clients" aria-labelledby="clients-title" className="paper relative py-12">
      <AvatarCloud images={images}>
        <div className="px-6 text-center">
          <LineReveal
            id="clients-title"
            className="font-display text-h2 font-semibold"
            lines={[
              "You’ll be in",
              <span key="company" className="serif-accent text-gold-deep">
                good company.
              </span>,
            ]}
          />
          {clients.length === 0 && (
            <PlaceholderTag className="mt-6">add clients in site.ts (hidden on the live site until then)</PlaceholderTag>
          )}
        </div>
      </AvatarCloud>

      {clients.length > 0 && (
        <div className="shell mt-12">
          <div className="grid items-center gap-8 border-t border-ink/15 py-12 lg:grid-cols-12">
            <p className="font-medium text-ink/70 lg:col-span-2">Trusted by</p>
            <ul className="flex flex-wrap items-center gap-x-12 gap-y-8 lg:col-span-10">
              {clients.map((client) => (
                <li key={client.name}>
                  {client.logo ? (
                    <Image
                      src={client.logo}
                      alt={client.name}
                      width={160}
                      height={48}
                      unoptimized={client.logo.endsWith(".svg")}
                      className="h-[40px] w-auto max-w-[160px] object-contain opacity-60 grayscale transition-[filter,opacity] duration-hover hover:opacity-100 hover:grayscale-0"
                    />
                  ) : (
                    <span className="font-display text-[20px] font-semibold text-ink/70">{client.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {testimonials.length > 0 && (
        <RevealGroup className="shell grid gap-6 pb-12 md:grid-cols-2">
          {testimonials.map((item) => (
            <RevealItem key={item.name + item.quote}>
              <figure className="flex h-full flex-col justify-between gap-8 rounded-card border border-ink/15 p-6 lg:p-8">
                <blockquote className="font-serif text-[clamp(24px,2.4vw,34px)] italic leading-[1.15]">
                  “{item.quote}”
                </blockquote>
                <figcaption className="text-[16px]">
                  <span className="font-semibold">{item.name}</span>
                  <span className="block text-ink/70">{item.role}</span>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      )}
    </section>
  );
}
