import { renderOgImage } from "@/lib/marketing/og-image";
import { playbook } from "@/lib/marketing/resources";

export const alt = playbook.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ eyebrow: "Free Guide", title: playbook.title });
}
