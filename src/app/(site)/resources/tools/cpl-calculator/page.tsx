import { Calculator } from "lucide-react";
import {
  Container,
  CtaBand,
  PageHero,
  Section,
  StepList,
} from "@/components/site/blocks";
import { CplCalculator } from "@/components/site/cpl-calculator";
import { SITE_URL } from "@/lib/site";
import { JsonLd } from "@/components/seo/json-ld";
import { calculator } from "@/lib/marketing/resources";
import { orgRef, pageJsonLd, pageMetadata } from "@/lib/marketing/seo";

const path = "/resources/tools/cpl-calculator";

export const metadata = pageMetadata({
  title: calculator.metaTitle,
  keywords: calculator.keywords,
  description: calculator.description,
  path,
});

export default function CplCalculatorPage() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path,
          name: calculator.title,
          description: calculator.description,
          mainEntity: {
            "@type": "WebApplication",
            name: "GrowthRush CPL & ROI Calculator",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Any",
            url: `${SITE_URL}${path}`,
            offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
            provider: orgRef,
          },
        })}
      />
      <PageHero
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
