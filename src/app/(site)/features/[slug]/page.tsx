import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  CtaBand,
  HighlightRow,
  LinkCardGrid,
  PageHero,
  PointGrid,
  ProofBand,
  Section,
  StepList,
} from "@/components/site/blocks";
import { JsonLd } from "@/components/seo/json-ld";
import {
  featurePages,
  getFeature,
  type FeaturePage,
} from "@/lib/marketing/features";
import { pageJsonLd, pageMetadata, serviceEntity } from "@/lib/marketing/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return featurePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/features/[slug]">): Promise<Metadata> {
  const page = getFeature((await params).slug);
  if (!page) return {};
  return pageMetadata({
    title: page.metaTitle,
    keywords: page.keywords,
    description: page.description,
    path: `/features/${page.slug}`,
  });
}

export default async function FeatureDetailPage({
  params,
}: PageProps<"/features/[slug]">) {
  const page = getFeature((await params).slug);
  if (!page) notFound();

  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path: `/features/${page.slug}`,
          name: page.title,
          description: page.description,
          mainEntity: serviceEntity({
            name: `GrowthRush ${page.name}`,
            description: page.summary,
            serviceType: page.name,
          }),
        })}
      />
      <PageHero
        eyebrow={page.name}
        icon={page.icon}
        title={page.title}
        intro={page.intro}
        secondary={{ label: "All features", href: "/features" }}
        aside={<FeatureVisual page={page} />}
      >
        {page.highlights && <HighlightRow items={page.highlights} />}
      </PageHero>

      {page.sections.map((section, i) =>
        section.kind === "steps" ? (
          <Section key={section.title} muted title={section.title}>
            <StepList items={section.items} />
          </Section>
        ) : (
          <Section
            key={section.title}
            muted={i % 2 === 1}
            eyebrow={page.name}
            title={section.title}
          >
            <PointGrid items={section.items} />
          </Section>
        ),
      )}

      <Section eyebrow="Proof" title="Verified results from the field">
        <ProofBand />
      </Section>

      <Section muted title="Explore the rest of the platform">
        <LinkCardGrid
          items={featurePages
            .filter((other) => other.slug !== page.slug)
            .map((other) => ({
              href: `/features/${other.slug}`,
              title: other.name,
              body: other.summary,
              icon: other.icon,
            }))}
        />
      </Section>

      <CtaBand />
    </>
  );
}

function FeatureVisual({ page }: { page: FeaturePage }) {
  const Icon = page.icon;
  return (
    <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-card shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
      <div className="relative aspect-[4/3]">
        <Image
          src={page.image}
          alt={`${page.name} illustration`}
          fill
          priority
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-linear-to-t from-card via-card/30 to-transparent" />
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5 sm:p-6">
        <span className="flex size-11 items-center justify-center rounded-xl border border-white/10 bg-background/80 text-brand-soft backdrop-blur-sm">
          <Icon size={20} aria-hidden />
        </span>
        <span className="font-display text-lg font-extrabold text-ink">
          {page.name}
        </span>
      </div>
    </div>
  );
}
