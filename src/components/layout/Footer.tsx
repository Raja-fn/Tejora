import { Logo } from "@/components/ui/Logo";
import type { Content } from "@/lib/content";
import { linkProps } from "@/lib/utils";

type FooterProps = Pick<Content, "brand" | "contact" | "nav" | "logo">;

const linkClass = "inline-block py-1 text-ivory/80 transition-colors duration-hover hover:text-gold-light";

export function Footer({ brand, contact, nav, logo }: FooterProps) {
  const social = [
    { label: "Instagram", href: brand.instagram },
    ...(contact.whatsapp ? [{ label: "WhatsApp", href: contact.whatsapp }] : []),
    ...(contact.email ? [{ label: contact.email, href: `mailto:${contact.email}` }] : []),
  ];

  return (
    <footer className="border-t border-gold/15 bg-ink">
      <div className="shell grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-6">
          <Logo src={logo} />
          <p className="mt-6 max-w-[36ch] text-muted">{brand.tagline}</p>
          <p className="mt-1 text-[15px] text-muted">{brand.subTagline}</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <ul className="grid gap-1">
            {nav.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="grid content-start gap-1 md:col-span-3">
          {social.map((link) => (
            <li key={link.href}>
              <a {...linkProps(link.href)} className={linkClass}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="shell pb-8">
        <p className="flex flex-wrap items-center gap-2 border-t border-gold/15 pt-6 text-[14px] text-muted">
          © 2026 {brand.name}
        </p>
      </div>
    </footer>
  );
}
