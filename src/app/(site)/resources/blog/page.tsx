import {
  BookOpen,
  Calculator,
  FileText,
  MessageCircle,
  TrendingDown,
} from "lucide-react";
import {
  CtaBand,
  LinkCardGrid,
  PageHero,
  Rich,
  Section,
} from "@/components/site/blocks";
import { JsonLd } from "@/components/seo/json-ld";
import { blog } from "@/lib/marketing/resources";
import { pageJsonLd, pageMetadata } from "@/lib/marketing/seo";

export const metadata = pageMetadata({
  title: blog.metaTitle,
  keywords: blog.keywords,
  description: blog.description,
  path: "/resources/blog",
});

const goalIcons = [TrendingDown, MessageCircle];

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          type: "CollectionPage",
          path: "/resources/blog",
          name: blog.title,
          description: blog.description,
        })}
      />
      <PageHero
        eyebrow="Blog"
        icon={BookOpen}
        title={blog.title}
        intro={blog.intro}
        secondary={{
          label: "Get the free playbook",
          href: "/resources/guides/whatsapp-marketing-playbook",
        }}
      />

      <Section eyebrow="Featured" title={blog.featuredTitle}>
        <ul className="grid gap-4 sm:grid-cols-2">
          {blog.featured.map((post) => (
            <li
              key={post.title}
              className="flex h-full flex-col rounded-2xl border border-white/10 bg-card/60 p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full border border-brand/25 bg-brand/10 px-2.5 py-0.5 text-[0.7rem] font-bold tracking-[0.1em] text-brand-soft uppercase">
                  {post.tag}
                </span>
                <span className="text-xs font-semibold text-faint">
                  Coming soon
                </span>
              </div>
              <h3 className="mt-5 text-lg leading-snug font-bold text-ink">
                {post.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-subtle">
                <Rich text={post.body} />
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section muted eyebrow="Topics" title={blog.goalsTitle}>
        <ul className="grid gap-4 sm:grid-cols-2">
          {blog.goals.map((goal, i) => {
            const Icon = goalIcons[i];
            return (
              <li
                key={goal.title}
                className="flex gap-4 rounded-2xl border border-white/10 bg-card/60 p-6"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand-soft">
                  <Icon size={20} aria-hidden />
                </span>
                <div>
                  <h3 className="font-bold text-ink">{goal.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-subtle">
                    {goal.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title="Free resources you can use today">
        <LinkCardGrid
          columns={2}
          items={[
            {
              href: "/resources/guides/whatsapp-marketing-playbook",
              title: "WhatsApp Marketing Playbook",
              body: "Speed-to-lead frameworks, copy-paste follow-up scripts and a no-show reduction checklist.",
              icon: FileText,
              cta: "Get the playbook",
            },
            {
              href: "/resources/tools/cpl-calculator",
              title: "CPL & ROI Calculator",
              body: "Estimate monthly leads, Cost Per Lead and return on ad spend by industry and daily budget.",
              icon: Calculator,
              cta: "Open the calculator",
            },
          ]}
        />
      </Section>

      <CtaBand />
    </>
  );
}
