import { renderOgImage } from "@/lib/marketing/og-image";
import { caseStudiesHub } from "@/lib/marketing/case-studies";

export const alt = caseStudiesHub.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "Case Studies",
    title: caseStudiesHub.title,
  });
}
