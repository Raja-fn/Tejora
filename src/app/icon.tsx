import { ImageResponse } from "next/og";
import { BrandMark } from "@/lib/brandImage";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

export default async function Icon() {
  return new ImageResponse(await BrandMark({ size: 96 }), size);
}
