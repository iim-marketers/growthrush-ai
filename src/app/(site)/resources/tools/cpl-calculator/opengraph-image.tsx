import { renderOgImage } from "@/lib/marketing/og-image";
import { calculator } from "@/lib/marketing/resources";

export const alt = calculator.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ eyebrow: "Free Tool", title: calculator.title });
}
