import { renderOgImage } from "@/lib/marketing/og-image";
import { blog } from "@/lib/marketing/resources";

export const alt = blog.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ eyebrow: "Blog", title: blog.title });
}
