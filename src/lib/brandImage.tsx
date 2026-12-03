import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";
import { asset } from "./content";
import { colors } from "./tokens";

/** The real logo as a data URL, or null while the stand-in monogram is in use. */
async function logoDataUrl(): Promise<string | null> {
  const path = asset(site.brand.logo);
  if (!path) return null;
  const file = await readFile(join(/*turbopackIgnore: true*/ process.cwd(), "public", path));
  const type = path.endsWith(".svg") ? "svg+xml" : path.endsWith(".png") ? "png" : "jpeg";
  return `data:image/${type};base64,${file.toString("base64")}`;
}

/** Logo mark for generated images (icons and the social card). */
export async function BrandMark({ size }: { size: number }) {
  const logo = await logoDataUrl();
  if (logo) {
    // Rendered by ImageResponse, where next/image isn't available.
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={logo} alt="" width={size} height={size} style={{ objectFit: "contain" }} />;
  }
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <circle cx="24" cy="24" r="23" fill={colors.ink} stroke={colors.gold} strokeWidth="1" />
      <path d="M12 14h24v4.5h-9.6V36h-4.8V18.5H12z" fill={colors.gold} />
    </svg>
  );
}
