import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { legalNav, POLICY_VERSION } from "@/lib/legal";
import { caseStudyPages } from "@/lib/marketing/case-studies";
import { featurePages } from "@/lib/marketing/features";
import { solutionPages } from "@/lib/marketing/solutions";

const marketingPaths: [string, number][] = [
  ["/features", 0.9],
  ...featurePages.map((p): [string, number] => [`/features/${p.slug}`, 0.8]),
  ["/solutions", 0.9],
  ...solutionPages.map((p): [string, number] => [`/solutions/${p.slug}`, 0.8]),
  ["/case-studies", 0.8],
  ...caseStudyPages.map((p): [string, number] => [
    `/case-studies/${p.slug}`,
    0.7,
  ]),
  ["/pricing", 0.9],
  ["/resources", 0.6],
  ["/resources/blog", 0.6],
  ["/resources/guides/whatsapp-marketing-playbook", 0.6],
  ["/resources/tools/cpl-calculator", 0.7],
  ["/about", 0.6],
  ["/faqs", 0.6],
  ["/contact", 0.6],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const policyDate = new Date(POLICY_VERSION);

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...marketingPaths.map(([path, priority]) => ({
      url: `${SITE_URL}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority,
    })),
    {
      url: `${SITE_URL}/legal`,
      lastModified: policyDate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...legalNav.map((entry) => ({
      url: `${SITE_URL}/legal/${entry.slug}`,
      lastModified: policyDate,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
