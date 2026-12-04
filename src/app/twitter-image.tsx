import { renderOgImage } from "@/lib/og";

export const alt = "Premium jewellery websites & Apps, starting at ₹4,999 - SparkBeta Tech";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage();
}
