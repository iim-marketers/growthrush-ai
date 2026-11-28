import { HelpCircle } from "lucide-react";
import { Container, PageHero, Section } from "@/components/site/blocks";
import { ContactCards } from "@/components/site/contact-cards";
import { FaqList } from "@/components/site/faq-list";
import { JsonLd } from "@/components/seo/json-ld";
import { help } from "@/lib/marketing/resources";
import { pageJsonLd, pageMetadata } from "@/lib/marketing/seo";

const FAQS_DESCRIPTION =
  "Answers on budgets, ad approval, realtors, agencies, B2B lead generation and lead delivery speed, plus direct WhatsApp support from the GrowthRush team.";

export const metadata = pageMetadata({
  title: "FAQs: AI Lead Generation Help Center",
  keywords: [
    "growthrush faqs",
    "ai lead generation faq",
    "meta ads budget",
    "b2b lead list companies",
    "lead generation for marketing agencies",
    "best lead generation for realtors",
  ],
  description: FAQS_DESCRIPTION,
  path: "/faqs",
});

export default function FaqsPage() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          type: "FAQPage",
          path: "/faqs",
          name: help.title,
          description: FAQS_DESCRIPTION,
          questions: help.faqs,
        })}
      />
      <PageHero
        eyebrow="Help center"
        icon={HelpCircle}
        title={help.title}
        intro={help.intro}
        secondary={{ label: "Contact us", href: "/contact" }}
      />

      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <h2 className="text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-tight">
            {help.faqsTitle}
          </h2>
          <div className="mt-8">
            <FaqList faqs={help.faqs} />
          </div>
        </Container>
      </section>

      <Section
        muted
        eyebrow="Still have questions?"
        title="Talk to a product specialist"
      >
        <ContactCards />
      </Section>
    </>
  );
}
