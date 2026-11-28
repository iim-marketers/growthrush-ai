import { Building2, GraduationCap, Mail, MapPin, Users } from "lucide-react";
import {
  CtaBand,
  PageHero,
  PointGrid,
  ProofBand,
  Section,
} from "@/components/site/blocks";
import { JsonLd } from "@/components/seo/json-ld";
import { company, SUPPORT_EMAIL } from "@/lib/marketing/contact";
import { about } from "@/lib/marketing/resources";
import { orgRef, pageJsonLd, pageMetadata } from "@/lib/marketing/seo";

export const metadata = pageMetadata({
  title: about.metaTitle,
  keywords: about.keywords,
  description: about.description,
  path: "/about",
});

const facts = [
  {
    icon: GraduationCap,
    label: "Built by",
    value: "AI scientists from IIT-Bombay",
  },
  { icon: Building2, label: "Developed by", value: company.legalName },
  { icon: MapPin, label: "Headquarters", value: "Kolkata, West Bengal, India" },
  { icon: Mail, label: "Email", value: SUPPORT_EMAIL },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          type: "AboutPage",
          path: "/about",
          name: about.title,
          description: about.description,
          mainEntity: orgRef,
        })}
      />
      <PageHero
        eyebrow="About us"
        icon={Users}
        title={about.title}
        intro={about.intro}
        secondary={{ label: "Contact us", href: "/contact" }}
        aside={
          <div className="rounded-[1.5rem] border border-white/10 bg-card/70 p-6 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] sm:p-7">
            <p className="text-xs font-bold tracking-[0.12em] text-faint uppercase">
              Company
            </p>
            <dl className="mt-5 space-y-5">
              {facts.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div key={fact.label} className="flex gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-brand/30 bg-brand/15 text-brand-soft">
                      <Icon size={18} aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs text-faint">{fact.label}</dt>
                      <dd className="mt-0.5 font-semibold break-words text-ink">
                        {fact.value}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>
            <p className="mt-6 border-t border-white/10 pt-4 text-xs text-faint">
              CIN {company.cin}
            </p>
          </div>
        }
      />

      <Section eyebrow="What we stand for" title={about.principlesTitle}>
        <PointGrid items={about.principles} />
      </Section>

      <Section
        muted
        eyebrow="Proof"
        title="Trusted by brands that measure everything"
      >
        <ProofBand />
      </Section>

      <CtaBand />
    </>
  );
}
