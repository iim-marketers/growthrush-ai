import { renderOgImage } from "@/lib/marketing/og-image";
import { solutionsHub } from "@/lib/marketing/solutions";

export const alt = solutionsHub.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ eyebrow: "Solutions", title: solutionsHub.title });
}
