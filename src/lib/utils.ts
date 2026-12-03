export function cn(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

/** True when a content value has really been filled in. */
export function isFilled(value: string | null | undefined): value is string {
  return typeof value === "string" && value.trim() !== "" && !value.includes("TODO");
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** `value` wrapped into [0, total). */
export function mod(value: number, total: number): number {
  return ((value % total) + total) % total;
}

/** Shortest signed distance from `active` to `index` on a ring of `total` items. */
export function ringOffset(index: number, active: number, total: number): number {
  const raw = mod(index - active, total);
  return raw > total / 2 ? raw - total : raw;
}

/** Props for a link that may or may not leave the site. */
export function linkProps(href: string): { href: string; target?: string; rel?: string } {
  return /^https?:/.test(href) ? { href, target: "_blank", rel: "noopener noreferrer" } : { href };
}
