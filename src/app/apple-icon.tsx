import { ImageResponse } from "next/og";
import { BrandMark } from "@/lib/brandImage";
import { colors } from "@/lib/tokens";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: colors.ink,
        }}
      >
        {await BrandMark({ size: 132 })}
      </div>
    ),
    size,
  );
}
