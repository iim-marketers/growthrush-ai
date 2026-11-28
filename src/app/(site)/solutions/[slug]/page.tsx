import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CalendarCheck,
  Megaphone,
  MessageCircle,
} from "lucide-react";
import {
  CompactLinks,
  CtaBand,
  FlowCard,
  LinkCardGrid,
  PageHero,
  PointGrid,
  ProofBand,
  Rich,
  Section,
} from "@/components/site/blocks";
import { JsonLd } from "@/components/seo/json-ld";
import { getCaseStudy } from "@/lib/marketing/case-studies";
import { featurePages } from "@/lib/marketing/features";
import { pageJsonLd, pageMetadata, serviceEntity } from "@/lib/marketing/seo";
import { getSolution, solutionPages } from "@/lib/marketing/solutions";

export const dynamicParams = false;

export function generateStaticParams() {
  return solutionPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const page = getSolution((await params).slug);
  if (!page) return {};
  return pageMetadata({
    title: page.metaTitle,
    keywords: page.keywords,
    description: page.description,
    path: `/solutions/${page.slug}`,
  });
}

const journeyIcons = [Megaphone, MessageCircle, CalendarCheck];

export default async function SolutionDetailPage({
  params,
}: PageProps<"/solutions/[slug]">) {
  const page = getSolution((await params).slug);
  if (!page) notFound();

  const study = page.caseStudy ? getCaseStudy(page.caseStudy) : undefined;

  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path: `/solutions/${page.slug}`,
          name: page.title,
          description: page.description,
          mainEntity: serviceEntity({
            name: `AI lead generation for ${page.name}`,
            description: page.summary,
            serviceType: "Lead generation",
          }),
        })}
      />
      <PageHero
        eyebrow={page.name}
        icon={page.icon}
        title={page.title}
        intro={page.intro}
        secondary={{ label: "All industries", href: "/solutions" }}
        aside={
          <FlowCard
            title="How a lead flows"
            steps={page.journey.map((title, i) => ({
              icon: journeyIcons[i],
              title,
            }))}
          />
        }
      />

      {page.sections.map((section) => (
        <Section key={section.title} eyebrow={page.name} title={section.title}>
          <PointGrid items={section.items} />
        </Section>
      ))}

      <Section
        muted
        eyebrow="Proof"
        title={
          study
            ? `Proven with ${study.name}`
            : "Verified results from the field"
        }
      >
        {study ? (
          <Link
            href={`/case-studies/${study.slug}`}
            className="group grid overflow-hidden rounded-[1.5rem] border border-white/10 bg-card/70 transition-colors hover:border-brand/40 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
          >
            <div className="flex flex-col justify-center bg-linear-to-br from-brand/25 via-brand/10 to-transparent p-7 sm:p-9">
              <span className="text-xs font-bold tracking-[0.12em] text-faint uppercase">
                {study.category}
              </span>
              <span className="mt-3 font-display text-5xl font-extrabold text-ink">
                {study.metric}
              </span>
              <span className="mt-1.5 text-subtle">{study.metricLabel}</span>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-9">
              <h3 className="text-xl leading-snug font-bold text-ink">
                {study.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-subtle">
                <Rich text={study.challenge} />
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
        ) : (
          <ProofBand />
        )}
      </Section>

      <Section
        eyebrow="Platform"
        title={`Features behind every ${page.name} campaign`}
      >
        <LinkCardGrid
          columns={4}
          items={featurePages.map((feature) => ({
            href: `/features/${feature.slug}`,
            title: feature.name,
            body: feature.summary,
            icon: feature.icon,
          }))}
        />
      </Section>

      <Section muted title="Explore other industries">
        <CompactLinks
          items={solutionPages
            .filter((other) => other.slug !== page.slug)
            .map((other) => ({
              href: `/solutions/${other.slug}`,
              title: other.name,
              icon: other.icon,
            }))}
        />
      </Section>

      <CtaBand />
    </>
  );
}
