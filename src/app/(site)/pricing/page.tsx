import { connection } from "next/server";
import { Tag } from "lucide-react";
import { Pricing } from "@/components/landing/pricing";
import {
  Container,
  CtaBand,
  PageHero,
  secondaryButton,
} from "@/components/site/blocks";
import { FaqList } from "@/components/site/faq-list";
import { SITE_URL } from "@/lib/site";
import { JsonLd } from "@/components/seo/json-ld";
import { faqs as homeFaqs } from "@/lib/landing-data";
import { contactChannel } from "@/lib/marketing/contact";
import { pricingPage } from "@/lib/marketing/pricing";
import { help } from "@/lib/marketing/resources";
import { pageJsonLd, pageMetadata } from "@/lib/marketing/seo";
import type { Plan } from "@/lib/plans";
import { getOfferedPlans } from "@/lib/queries";

export const metadata = pageMetadata({
  title: pricingPage.metaTitle,
  keywords: pricingPage.keywords,
  description: pricingPage.description,
  path: "/pricing",
});

const pricingFaqs = [homeFaqs[1], help.faqs[0], help.faqs[1], homeFaqs[2]];

export default async function PricingPage() {
  await connection();
  const plans: Plan[] = await getOfferedPlans().catch(() => []);
  const contact = contactChannel(
    "Hi GrowthRush, I have a question about pricing.",
  );

  return (
    <>
      <JsonLd
        data={pageJsonLd({
          path: "/pricing",
          name: pricingPage.title,
          description: pricingPage.description,
          mainEntity: {
            "@type": "OfferCatalog",
            name: "GrowthRush plans",
            itemListElement: plans.map((plan) => ({
              "@type": "Offer",
              name: plan.name,
              description: plan.description,
              price: (plan.pricePaise / 100).toFixed(2),
              priceCurrency: "INR",
              url: `${SITE_URL}/pricing`,
            })),
          },
        })}
      />
      <PageHero
        eyebrow="Pricing"
        icon={Tag}
        title={pricingPage.title}
        intro={pricingPage.intro}
        secondary={{
          label: "Estimate your leads",
          href: "/resources/tools/cpl-calculator",
        }}
      />

      {plans.length > 0 ? (
        <Pricing plans={plans} showIntro={false} />
      ) : (
        <section className="py-14 sm:py-18">
          <Container className="max-w-3xl">
            <div className="rounded-2xl border border-white/10 bg-card/60 p-8 text-center">
              <h2 className="text-2xl">Plans are being updated</h2>
              <p className="mt-3 text-subtle">
                Talk to our team for current pricing and the right plan for your
                business.
              </p>
              <a href={contact.href} className={`${secondaryButton} mt-6`}>
                {contact.label}
              </a>
            </div>
          </Container>
        </section>
      )}

      <section className="border-t border-white/[0.06] bg-white/[0.015] py-16 sm:py-20">
        <Container className="max-w-3xl">
          <h2 className="text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-tight">
            Pricing questions
          </h2>
          <div className="mt-8">
            <FaqList faqs={pricingFaqs} openFirst />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
