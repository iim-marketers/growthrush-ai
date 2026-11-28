import { renderOgImage } from "@/lib/marketing/og-image";
import { featuresHub } from "@/lib/marketing/features";

export const alt = featuresHub.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ eyebrow: "Features", title: featuresHub.title });
}
