import { notFound } from "next/navigation";
import { renderOgImage } from "@/lib/marketing/og-image";
import { getSolution } from "@/lib/marketing/solutions";

export const alt = "GrowthRush.ai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const page = getSolution((await params).slug);
  if (!page) notFound();
  return renderOgImage({ eyebrow: page.name, title: page.title });
}
