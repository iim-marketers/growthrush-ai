import { Sparkles } from "lucide-react";
import {
  CtaBand,
  FlowCard,
  LinkCardGrid,
  PageHero,
  PointGrid,
  ProofBand,
  Section,
} from "@/components/site/blocks";
import { JsonLd } from "@/components/seo/json-ld";
import { featurePages, featuresHub } from "@/lib/marketing/features";
import { pageJsonLd, pageMetadata } from "@/lib/marketing/seo";

export const metadata = pageMetadata({
  title: featuresHub.metaTitle,
  keywords: featuresHub.keywords,
  description: featuresHub.description,
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          type: "CollectionPage",
          path: "/features",
          name: featuresHub.title,
          description: featuresHub.description,
          items: featurePages.map((p) => ({
            name: p.name,
            path: `/features/${p.slug}`,
          })),
        })}
      />
      <PageHero
        eyebrow="Features"
        icon={Sparkles}
        title={featuresHub.title}
        intro={featuresHub.intro}
        secondary={{ label: "See client results", href: "/case-studies" }}
        aside={
          <FlowCard
            title="One platform, end to end"
            steps={featurePages.map((page) => ({
              icon: page.icon,
              title: page.name,
              body: page.summary,
            }))}
          />
        }
      />

      <Section eyebrow="The platform" title={featuresHub.toolsTitle}>
        <LinkCardGrid
          columns={2}
          items={featurePages.map((page) => ({
            href: `/features/${page.slug}`,
            title: page.name,
            body: page.summary,
            icon: page.icon,
            image: page.image,
            cta: `Explore ${page.name}`,
          }))}
        />
      </Section>

      <Section muted eyebrow="Why switch" title={featuresHub.switchTitle}>
        <PointGrid items={featuresHub.switchPoints} columns={3} />
      </Section>

      <Section
        eyebrow="Proof"
        title={featuresHub.proofTitle}
        intro={featuresHub.proofBody}
      >
        <ProofBand />
      </Section>

      <CtaBand />
    </>
  );
}
