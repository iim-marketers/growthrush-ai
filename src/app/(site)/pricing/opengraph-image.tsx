import { renderOgImage } from "@/lib/marketing/og-image";
import { pricingPage } from "@/lib/marketing/pricing";

export const alt = pricingPage.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ eyebrow: "Pricing", title: pricingPage.title });
}
