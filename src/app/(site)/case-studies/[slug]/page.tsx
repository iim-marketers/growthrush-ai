import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BadgeCheck, Quote, Trophy } from "lucide-react";
import {
  Container,
  CtaBand,
  HighlightRow,
  PageHero,
  ProofBand,
  Rich,
  Section,
  primaryButton,
} from "@/components/site/blocks";
import { StudyLogo } from "@/components/site/study-logo";
import { JsonLd } from "@/components/seo/json-ld";
import {
  caseStudyPages,
  getCaseStudy,
  type CaseStudyPage,
} from "@/lib/marketing/case-studies";
import { getFeature } from "@/lib/marketing/features";
import { articleEntity, pageJsonLd, pageMetadata } from "@/lib/marketing/seo";
import { getSolution } from "@/lib/marketing/solutions";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudyPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  return pageMetadata({
    title: study.metaTitle,
    keywords: study.keywords,
    description: study.description,
    path: `/case-studies/${study.slug}`,
    type: "article",
  });
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/case-studies/[slug]">) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path: `/case-studies/${study.slug}`,
          name: study.title,
          description: study.description,
          mainEntity: articleEntity({
            headline: study.title,
            description: study.description,
            about: study.name,
            image: study.logo?.src,
          }),
        })}
      />
      <PageHero
        eyebrow="Case study"
        icon={Trophy}
        title={study.title}
        intro={study.description}
        secondary={{ label: "All client results", href: "/case-studies" }}
        aside={<StudyCard study={study} />}
      >
        {study.results.length > 1 && <HighlightRow items={study.results} />}
      </PageHero>

      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <article className="min-w-0 space-y-12">
            {study.overview && (
              <Block title={`About ${study.name}`}>
                <p>{study.overview}</p>
              </Block>
            )}
            <Block title="The Challenge">
              <p>
                <Rich text={study.challenge} />
              </p>
            </Block>
            <Block title="The GrowthRush Execution">
              <p>
                <Rich text={study.execution} />
              </p>
              {study.approach && (
                <ol className="mt-6 grid gap-3 sm:grid-cols-3">
                  {study.approach.map((item, i) => (
                    <li
                      key={item.title}
                      className="rounded-xl border border-white/10 bg-card/60 p-5"
                    >
                      <span className="font-display text-sm font-extrabold text-brand-soft">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-2 font-bold text-ink">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-subtle">
                        {item.body}
                      </p>
                    </li>
                  ))}
                </ol>
              )}
            </Block>
            <Block title={study.takeawaysTitle}>
              <ul className="grid gap-3 sm:grid-cols-2">
                {study.takeaways.map((item) => (
                  <li
                    key={item.title}
                    className="rounded-xl border border-white/10 bg-card/60 p-5"
                  >
                    <h3 className="font-bold text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-subtle">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>
            </Block>

            <div className="rounded-2xl border border-success/30 bg-success/[0.07] p-6 sm:p-7">
              <p className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-success uppercase">
                <BadgeCheck size={16} aria-hidden />
                Verified outcome
              </p>
              <p className="mt-3 text-lg leading-relaxed text-ink">
                <Rich text={study.outcome} />
              </p>
            </div>

            {study.quote && (
              <figure className="relative rounded-2xl border border-white/10 bg-card/60 p-6 sm:p-8">
                <Quote
                  size={28}
                  aria-hidden
                  className="text-brand-soft opacity-60"
                />
                <blockquote className="mt-3 text-lg leading-relaxed text-ink">
                  “{study.quote.text}”
                </blockquote>
                <figcaption className="mt-4 text-sm text-subtle">
                  <span className="font-semibold text-ink">
                    {study.quote.name}
                  </span>{" "}
                  · {study.quote.role}
                </figcaption>
              </figure>
            )}
          </article>

          <AtAGlance study={study} />
        </Container>
      </section>

      <Section muted eyebrow="More proof" title="More client results">
        <ProofBand exclude={study.slug} />
      </Section>

      <CtaBand />
    </>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="text-[clamp(1.35rem,1.1rem+1vw,1.75rem)] leading-tight">
        {title}
      </h2>
      <div className="mt-4 text-base leading-relaxed text-subtle">
        {children}
      </div>
    </div>
  );
}

function StudyCard({ study }: { study: CaseStudyPage }) {
  return (
    <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-card/70 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
      <StudyLogo
        study={study}
        className="h-36 rounded-none border-0 border-b border-white/10 sm:h-44"
      />
      <div className="bg-linear-to-br from-brand/20 via-brand/5 to-transparent p-6 sm:p-7">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-subtle">
            {study.category}
          </span>
          {study.market && (
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-subtle">
              {study.market}
            </span>
          )}
        </div>
        <p className="mt-5 font-display text-4xl font-extrabold text-ink sm:text-5xl">
          {study.metric}
        </p>
        <p className="mt-1.5 text-subtle">{study.metricLabel}</p>
      </div>
    </div>
  );
}

function AtAGlance({ study }: { study: CaseStudyPage }) {
  const solution = getSolution(study.solution);
  const features = study.features
    .map((slug) => getFeature(slug))
    .filter((feature) => feature !== undefined);

  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <div className="rounded-2xl border border-white/10 bg-card/70 p-6">
        <p className="text-xs font-bold tracking-[0.12em] text-faint uppercase">
          At a glance
        </p>
        <dl className="mt-5 space-y-5 text-sm">
          <div>
            <dt className="text-faint">Client</dt>
            <dd className="mt-1 font-semibold text-ink">{study.name}</dd>
          </div>
          {solution && (
            <div>
              <dt className="text-faint">Industry</dt>
              <dd className="mt-1">
                <Link
                  href={`/solutions/${solution.slug}`}
                  className="font-semibold text-brand-soft hover:underline"
                >
                  {solution.name}
                </Link>
              </dd>
            </div>
          )}
          <div>
            <dt className="text-faint">Result</dt>
            <dd className="mt-1 font-semibold text-ink">
              {study.metric} {study.metricLabel}
            </dd>
          </div>
          <div>
            <dt className="text-faint">Features used</dt>
            <dd className="mt-2 flex flex-col gap-2">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Link
                    key={feature.slug}
                    href={`/features/${feature.slug}`}
                    className="group flex items-center gap-2.5 font-semibold text-ink hover:text-brand-soft"
                  >
                    <span className="flex size-7 items-center justify-center rounded-lg bg-brand/10 text-brand-soft">
                      <Icon size={14} aria-hidden />
                    </span>
                    {feature.name}
                  </Link>
                );
              })}
            </dd>
          </div>
        </dl>
        <Link href="/login" className={`${primaryButton} mt-6 w-full`}>
          Get results like these
          <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
    </aside>
  );
}
