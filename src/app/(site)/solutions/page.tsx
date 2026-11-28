import {
  Megaphone,
  MessageCircle,
  CalendarCheck,
  LayoutGrid,
} from "lucide-react";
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
import { breadcrumbJsonLd, pageMetadata } from "@/lib/marketing/seo";
import { solutionPages, solutionsHub } from "@/lib/marketing/solutions";

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
];

export const metadata = pageMetadata({
  title: solutionsHub.metaTitle,
  description: solutionsHub.description,
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Solutions"
        icon={LayoutGrid}
        title={solutionsHub.title}
        intro={solutionsHub.intro}
        secondary={{ label: "See client results", href: "/case-studies" }}
        aside={
          <FlowCard
            title="Every industry, one buying journey"
            steps={[
              {
                icon: Megaphone,
                title: "Industry-tuned Meta ads",
                body: "Creatives that speak the language of your buyers.",
              },
              {
                icon: MessageCircle,
                title: "Qualified on WhatsApp",
                body: "Quick intent questions in chat, not long web forms.",
              },
              {
                icon: CalendarCheck,
                title: "Booked by your team",
                body: "Appointments, test rides, admissions and dealer calls.",
              },
            ]}
          />
        }
      />

      <Section eyebrow="Industries" title={solutionsHub.exploreTitle}>
        <LinkCardGrid
          items={solutionPages.map((page) => ({
            href: `/solutions/${page.slug}`,
            title: page.name,
            body: page.summary,
            icon: page.icon,
          }))}
        />
      </Section>

      <Section muted eyebrow="Why it works" title={solutionsHub.whyTitle}>
        <PointGrid items={solutionsHub.whyPoints} columns={3} />
      </Section>

      <Section eyebrow="Proof" title="Results across industries">
        <ProofBand />
      </Section>

      <CtaBand />
    </>
  );
}
