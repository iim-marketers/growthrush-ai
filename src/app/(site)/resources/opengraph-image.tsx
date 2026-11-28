import { renderOgImage } from "@/lib/marketing/og-image";
import { resourcesHub } from "@/lib/marketing/resources";

export const alt = resourcesHub.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ eyebrow: "Resources", title: resourcesHub.title });
}
