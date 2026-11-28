import { renderOgImage } from "@/lib/marketing/og-image";
import { help } from "@/lib/marketing/resources";

export const alt = help.connectTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ eyebrow: "Contact", title: help.connectTitle });
}
