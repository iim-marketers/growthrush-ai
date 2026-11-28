import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Container, PageHero, Section } from "@/components/site/blocks";
import { ContactCards } from "@/components/site/contact-cards";
import { FaqList } from "@/components/site/faq-list";
import { JsonLd } from "@/components/seo/json-ld";
import { help } from "@/lib/marketing/resources";
import { orgRef, pageJsonLd, pageMetadata } from "@/lib/marketing/seo";

const CONTACT_DESCRIPTION =
  "Message GrowthRush's product specialists on WhatsApp to walk through your industry funnel, review live campaign examples or launch your first campaign today.";

export const metadata = pageMetadata({
  title: "Contact GrowthRush on WhatsApp",
  keywords: [
    "contact growthrush",
    "growthrush whatsapp support",
    "ai lead generation agency contact",
  ],
  description: CONTACT_DESCRIPTION,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          type: "ContactPage",
          path: "/contact",
          name: help.connectTitle,
          description: CONTACT_DESCRIPTION,
          mainEntity: orgRef,
        })}
      />
      <PageHero
        eyebrow="Contact"
        icon={MessageCircle}
        title={help.title}
        intro={help.intro}
        secondary={{ label: "Browse FAQs", href: "/faqs" }}
      />

      <Section eyebrow="Get in touch" title={help.connectTitle}>
        <ContactCards />
      </Section>

      <section className="border-t border-white/[0.06] bg-white/[0.015] py-16 sm:py-20">
        <Container className="max-w-3xl">
          <h2 className="text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-tight">
            Quick answers
          </h2>
          <div className="mt-8">
            <FaqList faqs={help.faqs.slice(0, 3)} />
          </div>
          <Link
            href="/faqs"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-soft hover:text-ink"
          >
            See all FAQs
            <ArrowRight size={15} aria-hidden />
          </Link>
        </Container>
      </section>
    </>
  );
}
