import { CheckCircle2, FileText, MessageCircle } from "lucide-react";
import {
  CtaBand,
  PageHero,
  PointGrid,
  Section,
} from "@/components/site/blocks";
import { JsonLd } from "@/components/seo/json-ld";
import { contactChannel } from "@/lib/marketing/contact";
import { playbook } from "@/lib/marketing/resources";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/marketing/seo";

const path = "/resources/guides/whatsapp-marketing-playbook";

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Resources", href: "/resources" },
  { label: "WhatsApp Marketing Playbook", href: path },
];

export const metadata = pageMetadata({
  title: playbook.metaTitle,
  description: playbook.description,
  path,
});

export default function PlaybookPage() {
  const request = contactChannel(
    "Hi GrowthRush, please send me the WhatsApp Marketing Playbook.",
  );

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Free guide"
        icon={FileText}
        title={playbook.title}
        intro={playbook.intro}
        secondary={{ label: "Get the free playbook", href: request.href }}
        aside={<Cover chapters={playbook.learn.map((item) => item.title)} />}
      />

      <Section eyebrow="Inside the guide" title={playbook.learnTitle}>
        <PointGrid items={playbook.learn} />
      </Section>

      <CtaBand
        title="Pair the playbook with leads that arrive in seconds"
        body="GrowthRush sends every verified enquiry to your WhatsApp within seconds, so your team can put these scripts to work right away."
      />
    </>
  );
}

function Cover({ chapters }: { chapters: string[] }) {
  return (
    <div className="relative mx-auto max-w-sm lg:max-w-none">
      <div
        aria-hidden
        className="absolute inset-0 translate-x-3 translate-y-3 rounded-[1.5rem] border border-white/10 bg-brand/10"
      />
      <div className="relative overflow-hidden rounded-[1.5rem] border border-white/15 bg-linear-to-br from-brand via-brand/70 to-[#1a2350] p-7 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] sm:p-9">
        <div
          aria-hidden
          className="absolute -top-16 -right-16 size-56 rounded-full bg-white/15 blur-2xl"
        />
        <span className="relative flex size-12 items-center justify-center rounded-xl bg-white/15 text-white">
          <MessageCircle size={24} aria-hidden />
        </span>
        <p className="relative mt-6 text-xs font-bold tracking-[0.16em] text-white/70 uppercase">
          GrowthRush.ai · Free guide
        </p>
        <p className="relative mt-2 font-display text-[1.75rem] leading-tight font-extrabold text-white">
          The WhatsApp Marketing & Lead Conversion Playbook
        </p>
        <ul className="relative mt-7 space-y-2.5">
          {chapters.map((chapter) => (
            <li
              key={chapter}
              className="flex items-start gap-2.5 text-sm text-white/85"
            >
              <CheckCircle2 size={16} aria-hidden className="mt-0.5 shrink-0" />
              {chapter}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
