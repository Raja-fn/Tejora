import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { BrandMark } from "@/lib/brandImage";
import { colors, goldGradient } from "@/lib/tokens";

export const alt = `${site.brand.name}: ${site.brand.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const font = await readFile(join(process.cwd(), "src/fonts/ClashDisplay-Semibold.ttf"));
  // "We Build Brands. We Create Impact." goes on two lines, the second in gold.
  const [first = "", ...others] = site.brand.tagline.split(/(?<=\.)\s+/);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: colors.ivory,
          background: colors.ink,
          backgroundImage: `radial-gradient(circle at 85% 0%, ${colors["gold-deep"]}66, ${colors.ink} 58%)`,
          fontFamily: "Clash Display",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {await BrandMark({ size: 88 })}
          <div style={{ fontSize: 32, letterSpacing: 4 }}>{site.brand.name.toUpperCase()}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 100, lineHeight: 1.06, letterSpacing: -2 }}>
          <div>{first}</div>
          <div style={{ backgroundImage: goldGradient, backgroundClip: "text", color: "transparent" }}>
            {others.join(" ")}
          </div>
        </div>
        <div style={{ fontSize: 30, color: colors.muted }}>{site.brand.subTagline}</div>
      </div>
    ),
    { ...size, fonts: [{ name: "Clash Display", data: font, weight: 600, style: "normal" }] },
  );
}
