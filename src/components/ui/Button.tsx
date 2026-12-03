"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { clamp, cn, linkProps } from "@/lib/utils";

const variants = {
  gold: "bg-gold text-ink hover:bg-gold-light",
  outline: "border border-gold/25 text-ivory hover:border-gold hover:text-gold-light",
  dark: "bg-ink text-ivory hover:bg-ink-2",
} as const;

const sizes = {
  md: "h-[44px] px-6 text-[15px]",
  lg: "h-[56px] px-8 text-[17px]",
} as const;

const MAX_PULL = 6;

/** The button look, for real <button> elements. */
export function buttonClass(variant: keyof typeof variants = "gold", size: keyof typeof sizes = "md") {
  return cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill font-semibold",
    "transition-[transform,background-color,border-color,color] duration-hover ease-out",
    variants[variant],
    sizes[size],
  );
}

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  /** Main CTAs only. */
  magnetic?: boolean;
  className?: string;
  onClick?: () => void;
  /** Opens the contact form instead of following the link. The value preselects a package. */
  enquire?: string;
}

export function Button({
  href,
  children,
  variant = "gold",
  size = "md",
  magnetic = false,
  className,
  onClick,
  enquire,
}: ButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  function pull(event: PointerEvent) {
    const el = ref.current;
    if (!magnetic || !el || event.pointerType !== "mouse") return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const box = el.getBoundingClientRect();
    const x = clamp(((event.clientX - box.left) / box.width - 0.5) * 2, -1, 1) * MAX_PULL;
    const y = clamp(((event.clientY - box.top) / box.height - 0.5) * 2, -1, 1) * MAX_PULL;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  function release() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <a
      ref={ref}
      {...linkProps(href)}
      onClick={onClick}
      data-enquire={enquire}
      onPointerMove={pull}
      onPointerLeave={release}
      className={cn(buttonClass(variant, size), className)}
    >
      {children}
    </a>
  );
}
