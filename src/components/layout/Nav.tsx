"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { EASE } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { useLenis } from "./SmoothScroll";

interface NavProps {
  links: { label: string; href: string }[];
  /** A real booking page. Without one, the button opens the contact form. */
  booking: string | null;
  logo: string | null;
}

const menu = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5, ease: EASE, staggerChildren: 0.06, delayChildren: 0.1 } },
  exit: { opacity: 0, transition: { duration: 0.25, ease: EASE } },
};

const menuItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export function Nav({ links, booking, logo }: NavProps) {
  const action = booking
    ? { href: booking, label: "Book a call" }
    : { href: "#contact", label: "Contact us", enquire: "general" };
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
      if (event.key !== "Tab" || !header.current) return;
      // Keep focus inside the header while the menu covers the page.
      const items = [...header.current.querySelectorAll<HTMLElement>("a, button")].filter(
        (item) => item.getClientRects().length > 0,
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    // Rotating a tablet can reveal the desktop nav: don't leave the page locked behind it.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => desktop.matches && setOpen(false);

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", closeOnDesktop);
      document.documentElement.style.overflow = "";
      lenis?.start();
    };
  }, [open, lenis]);

  // Unlock before the browser or Lenis handles the jump, or it has nothing to scroll.
  function follow() {
    document.documentElement.style.overflow = "";
    lenis?.start();
    setOpen(false);
  }

  return (
    <header ref={header} className="fixed inset-x-0 top-0 z-50">
      {/* The blur sits on its own layer: on the header itself it would trap the fixed menu inside. */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 border-b border-gold/10 bg-ink/70 backdrop-blur-md backdrop-brightness-[0.35] transition-opacity duration-hover ease-out",
          scrolled && !open ? "opacity-100" : "opacity-0",
        )}
      />

      <div className="shell relative z-10 flex h-[72px] items-center justify-between">
        <a href="#top" onClick={follow} aria-label="Tejora Media, back to top">
          <Logo src={logo} />
        </a>

        <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
          <ul className="flex gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative block py-3 text-[15px] font-medium text-ivory/80 transition-colors duration-hover hover:text-ivory"
                >
                  {link.label}
                  <span className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-gold transition-transform duration-hover ease-out group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Button href={action.href} enquire={action.enquire} variant="outline" className="hidden lg:inline-flex">
          {action.label} <ArrowUpRight />
        </Button>

        <button
          ref={toggle}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-[48px] place-items-center rounded-pill border border-gold/25 lg:hidden"
        >
          <span className="relative block h-[8px] w-[20px]">
            <span
              className={cn(
                "absolute inset-x-0 top-0 h-[1.5px] bg-ivory transition-transform duration-hover ease-out",
                open && "translate-y-[3px] rotate-45",
              )}
            />
            <span
              className={cn(
                "absolute inset-x-0 bottom-0 h-[1.5px] bg-ivory transition-transform duration-hover ease-out",
                open && "-translate-y-[3.5px] -rotate-45",
              )}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            variants={menu}
            initial="hidden"
            animate="show"
            exit="exit"
            data-lenis-prevent
            className="fixed inset-0 flex flex-col justify-between gap-12 overflow-y-auto bg-ink px-6 pb-12 pt-32 lg:hidden"
          >
            <ul className="flex flex-col gap-3">
              {links.map((link) => (
                <m.li key={link.href} variants={menuItem}>
                  <a
                    href={link.href}
                    onClick={follow}
                    className="block py-1 font-display text-[48px] font-semibold leading-[1.05] tracking-[-0.02em]"
                  >
                    {link.label}
                  </a>
                </m.li>
              ))}
            </ul>
            <m.div variants={menuItem}>
              <Button href={action.href} enquire={action.enquire} size="lg" onClick={follow} className="w-full">
                {action.label} <ArrowUpRight />
              </Button>
            </m.div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
