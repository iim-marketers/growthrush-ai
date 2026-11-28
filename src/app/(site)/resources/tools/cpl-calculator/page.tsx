import { Calculator } from "lucide-react";
import {
  Container,
  CtaBand,
  PageHero,
  Section,
  StepList,
} from "@/components/site/blocks";
import { CplCalculator } from "@/components/site/cpl-calculator";
import { JsonLd } from "@/components/seo/json-ld";
import { calculator } from "@/lib/marketing/resources";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/marketing/seo";

const path = "/resources/tools/cpl-calculator";

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Resources", href: "/resources" },
  { label: "CPL & ROI Calculator", href: path },
];

export const metadata = pageMetadata({
  title: calculator.metaTitle,
  description: calculator.description,
  path,
});

export default function CplCalculatorPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Free tool"
        icon={Calculator}
        title={calculator.title}
        intro={calculator.intro}
      />

      <section id="calculator" className="py-12 sm:py-16">
        <Container>
          <CplCalculator />
        </Container>
      </section>

      <Section muted eyebrow="How it works" title={calculator.stepsTitle}>
        <StepList items={calculator.steps} />
      </Section>

      <CtaBand />
    </>
  );
}
