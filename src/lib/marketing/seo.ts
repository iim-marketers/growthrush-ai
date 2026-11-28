import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const baseKeywords = ["growthrush", "growthrush.ai", "growthrush ai"];

export function pageMetadata({
  title,
  description,
  path,
  keywords = [],
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
}): Metadata {
  const fullTitle = `${title} · ${SITE_NAME}`;
  return {
    title,
    description,
    keywords: [...keywords, ...baseKeywords],
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: `${SITE_URL}${path}`,
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

type PageType =
  "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage" | "FAQPage";

export function pageJsonLd({
  type = "WebPage",
  path,
  name,
  description,
  mainEntity,
  items,
  questions,
}: {
  type?: PageType;
  path: string;
  name: string;
  description: string;
  mainEntity?: Record<string, unknown>;
  items?: { name: string; path: string }[];
  questions?: { q: string; a: string }[];
}) {
  const url = `${SITE_URL}${path}`;
  const page: Record<string, unknown> = {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
  };

  const graph: Record<string, unknown>[] = [page];

  if (items) {
    page.mainEntity = {
      "@type": "ItemList",
      itemListElement: items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: `${SITE_URL}${item.path}`,
      })),
    };
  }

  if (questions) page.mainEntity = faqEntities(questions);

  if (mainEntity && Object.keys(mainEntity).length === 1 && mainEntity["@id"]) {
    page.mainEntity = mainEntity;
  } else if (mainEntity) {
    const entity = { "@id": `${url}#main`, ...mainEntity };
    page.mainEntity = { "@id": entity["@id"] };
    graph.push(entity);
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function serviceEntity({
  name,
  description,
  serviceType,
}: {
  name: string;
  description: string;
  serviceType: string;
}) {
  return {
    "@type": "Service",
    name,
    description,
    serviceType,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "India" },
  };
}

export function articleEntity({
  headline,
  description,
  about,
  image,
}: {
  headline: string;
  description: string;
  about: string;
  image?: string;
}) {
  return {
    "@type": "Article",
    headline,
    description,
    ...(image ? { image: `${SITE_URL}${image}` } : {}),
    about: { "@type": "Organization", name: about },
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

export function faqEntities(faqs: { q: string; a: string }[]) {
  return faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a.replace(/\*\*(.+?)\*\*/g, "$1"),
    },
  }));
}

export const orgRef = { "@id": ORG_ID };
