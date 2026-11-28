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
import { breadcrumbJsonLd, pageMetadata } from "@/lib/marketing/seo";

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
];

export const metadata = pageMetadata({
  title: featuresHub.metaTitle,
  description: featuresHub.description,
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero
        crumbs={crumbs}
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
