import Link from "next/link";
import { ArrowRight, Trophy } from "lucide-react";
import {
  CtaBand,
  PageHero,
  PointGrid,
  Section,
} from "@/components/site/blocks";
import { StudyLogo } from "@/components/site/study-logo";
import { JsonLd } from "@/components/seo/json-ld";
import { caseStudiesHub, caseStudyPages } from "@/lib/marketing/case-studies";
import { pageJsonLd, pageMetadata } from "@/lib/marketing/seo";

export const metadata = pageMetadata({
  title: caseStudiesHub.metaTitle,
  keywords: caseStudiesHub.keywords,
  description: caseStudiesHub.description,
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          type: "CollectionPage",
          path: "/case-studies",
          name: caseStudiesHub.title,
          description: caseStudiesHub.description,
          items: caseStudyPages.map((p) => ({
            name: p.title,
            path: `/case-studies/${p.slug}`,
          })),
        })}
      />
      <PageHero
        eyebrow="Case Studies"
        icon={Trophy}
        title={caseStudiesHub.title}
        intro={caseStudiesHub.intro}
        secondary={{ label: "Explore solutions", href: "/solutions" }}
      />

      <Section eyebrow="Client results" title={caseStudiesHub.featuredTitle}>
        <ul className="grid gap-5 md:grid-cols-3">
          {caseStudyPages.map((study) => (
            <li key={study.slug}>
              <Link
                href={`/case-studies/${study.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-card/70 transition-all hover:-translate-y-1 hover:border-brand/40"
              >
                <div className="flex items-center gap-4 border-b border-white/10 p-5">
                  <StudyLogo study={study} className="h-14 w-24 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-bold text-ink">{study.name}</p>
                    <p className="text-xs text-faint">
                      {study.category}
                      {study.market && ` · ${study.market}`}
                    </p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col bg-linear-to-b from-brand/10 to-transparent p-6">
                  <span className="bg-linear-to-r from-ink to-brand-soft bg-clip-text font-display text-4xl font-extrabold text-transparent">
                    {study.metric}
                  </span>
                  <span className="mt-1 text-sm text-subtle">
                    {study.metricLabel}
                  </span>
                  <p className="mt-5 flex-1 text-[0.95rem] leading-snug font-semibold text-ink">
                    {study.title}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-soft">
                    Read the case study
                    <ArrowRight
                      size={15}
                      aria-hidden
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section muted eyebrow="Why it matters" title={caseStudiesHub.apartTitle}>
        <PointGrid items={caseStudiesHub.apartPoints} />
      </Section>

      <CtaBand title="Be the next result on this page" />
    </>
  );
}
