import { HelpCircle } from "lucide-react";
import { Container, PageHero, Section } from "@/components/site/blocks";
import { ContactCards } from "@/components/site/contact-cards";
import { FaqList } from "@/components/site/faq-list";
import { JsonLd } from "@/components/seo/json-ld";
import { help } from "@/lib/marketing/resources";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/marketing/seo";

const crumbs = [
  { label: "Home", href: "/" },
  { label: "FAQs", href: "/faqs" },
];

export const metadata = pageMetadata({
  title: "FAQs: Help Center & Direct WhatsApp Support",
  description:
    "Answers on budgets, ad approval, realtors, agencies, B2B lead generation and lead delivery speed, plus direct WhatsApp support from the GrowthRush team.",
  path: "/faqs",
});

export default function FaqsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(help.faqs)} />
      <PageHero
        crumbs={crumbs}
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
