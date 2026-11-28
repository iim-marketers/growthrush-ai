import { renderOgImage } from "@/lib/marketing/og-image";
import { about } from "@/lib/marketing/resources";

export const alt = about.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ eyebrow: "About Us", title: about.title });
}
