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
import { JsonLd } from "@/components/seo/json-ld";
import { faqs as homeFaqs } from "@/lib/landing-data";
import { contactChannel } from "@/lib/marketing/contact";
import { help } from "@/lib/marketing/resources";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/marketing/seo";
import type { Plan } from "@/lib/plans";
import { getOfferedPlans } from "@/lib/queries";

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Pricing", href: "/pricing" },
];

export const metadata = pageMetadata({
  title: "Pricing: AI Lead Generation Plans from ₹300/day Ad Budget",
  description:
    "Simple GrowthRush plans covering creatives, targeting and daily management. Your Meta ad budget stays in your own account, starting at ₹300/day.",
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
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Pricing"
        icon={Tag}
        title="Simple plans. Your ad budget stays yours."
        intro="Try GrowthRush for a week, or go straight to fully managed monthly growth. The plan fee covers creatives, targeting and daily optimisation—your Meta ad spend stays in your own account, starting at **₹300/day**."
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
