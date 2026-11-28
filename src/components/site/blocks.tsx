import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, type LucideIcon } from "lucide-react";
import { Inline } from "@/components/legal/legal-doc";
import { caseStudyPages } from "@/lib/marketing/case-studies";
import { contactChannel } from "@/lib/marketing/contact";
import type { Highlight, Point } from "@/lib/marketing/types";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; href: string };

export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)}
    >
      {children}
    </div>
  );
}

export function Rich({ text }: { text: string }) {
  return <Inline text={text} />;
}

export const primaryButton =
  "btn-glow inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 font-display text-[0.95rem] font-bold text-white transition-transform hover:-translate-y-0.5";

export const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 font-display text-[0.95rem] font-bold text-ink transition-colors hover:border-white/25 hover:bg-white/10";

function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-[0.8rem] text-faint">
        {crumbs.map((crumb, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={crumb.href} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="text-subtle">
                  {crumb.label}
                </span>
              ) : (
                <>
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-ink"
                  >
                    {crumb.label}
                  </Link>
                  <ChevronRight size={13} aria-hidden />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function Eyebrow({
  icon: Icon,
  children,
}: {
  icon?: LucideIcon;
  children: ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-3 py-1 text-xs font-bold tracking-[0.12em] text-brand-soft uppercase">
      {Icon && <Icon size={14} aria-hidden />}
      {children}
    </span>
  );
}

export function PageHero({
  crumbs,
  eyebrow,
  icon,
  title,
  intro,
  aside,
  secondary,
  children,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  icon?: LucideIcon;
  title: string;
  intro: string;
  aside?: ReactNode;
  secondary?: { label: string; href: string };
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="absolute -top-64 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(91,127,255,0.18) 0%, rgba(91,127,255,0.05) 45%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-30 mask-[radial-gradient(ellipse_at_top,black_15%,transparent_65%)]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
      </div>

      <Container className="relative pt-6 pb-14 sm:pt-8 sm:pb-18 lg:pb-20">
        <Breadcrumbs crumbs={crumbs} />
        <div
          className={cn(
            "mt-8 sm:mt-10",
            aside &&
              "lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-14",
          )}
        >
          <div className="animate-slide-up max-w-3xl">
            <Eyebrow icon={icon}>{eyebrow}</Eyebrow>
            <h1 className="mt-5 text-[clamp(1.85rem,1.2rem+2.4vw,3.1rem)] leading-[1.12]">
              {title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-subtle sm:text-[1.075rem]">
              <Rich text={intro} />
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/login" className={primaryButton}>
                Get Started
                <ArrowRight size={17} aria-hidden />
              </Link>
              {secondary &&
                (secondary.href.startsWith("/") ? (
                  <Link href={secondary.href} className={secondaryButton}>
                    {secondary.label}
                  </Link>
                ) : (
                  <a href={secondary.href} className={secondaryButton}>
                    {secondary.label}
                  </a>
                ))}
            </div>
          </div>
          {aside && (
            <div
              className="animate-slide-up mt-12 lg:mt-0"
              style={{ animationDelay: "0.1s" }}
            >
              {aside}
            </div>
          )}
        </div>
        {children}
      </Container>
    </section>
  );
}

export function HighlightRow({ items }: { items: Highlight[] }) {
  return (
    <dl className="mt-12 grid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] sm:grid-cols-3">
      {items.map((item, i) => (
        <div
          key={item.label}
          className={cn(
            "px-6 py-5 sm:py-6",
            i > 0 && "border-t border-white/10 sm:border-t-0 sm:border-l",
          )}
        >
          <dt className="sr-only">{item.label}</dt>
          <dd className="font-display text-2xl font-extrabold text-ink sm:text-[1.75rem]">
            {item.value}
          </dd>
          <dd className="mt-1 text-sm text-subtle">{item.label}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Section({
  eyebrow,
  title,
  intro,
  muted,
  center,
  className,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  muted?: boolean;
  center?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={cn(
        "py-16 sm:py-20",
        muted && "border-y border-white/[0.06] bg-white/[0.015]",
        className,
      )}
    >
      <Container>
        <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2
            className={cn(
              "text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-tight",
              eyebrow && "mt-4",
            )}
          >
            {title}
          </h2>
          {intro && (
            <p className="mt-4 text-base leading-relaxed text-subtle">
              <Rich text={intro} />
            </p>
          )}
        </div>
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}

export function PointGrid({
  items,
  columns = 2,
}: {
  items: Point[];
  columns?: 2 | 3 | 4;
}) {
  return (
    <ul
      className={cn(
        "grid gap-4",
        columns === 2 && "sm:grid-cols-2",
        columns === 3 && "sm:grid-cols-2 lg:grid-cols-3",
        columns === 4 && "sm:grid-cols-2 lg:grid-cols-4",
      )}
    >
      {items.map((item) => (
        <li
          key={item.title}
          className="flex gap-4 rounded-2xl border border-white/10 bg-card/60 p-5 sm:p-6"
        >
          <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand-soft">
            <Check size={15} strokeWidth={2.75} aria-hidden />
          </span>
          <div>
            <h3 className="font-bold text-ink">{item.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-subtle">
              <Rich text={item.body} />
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function StepList({ items }: { items: Point[] }) {
  return (
    <ol className="relative grid gap-4 lg:grid-cols-3 lg:gap-5">
      {items.map((item, i) => (
        <li
          key={item.title}
          className="relative rounded-2xl border border-white/10 bg-card/60 p-6 sm:p-7"
        >
          <span className="bg-linear-to-br from-brand to-brand-soft bg-clip-text font-display text-4xl font-extrabold text-transparent">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-3 text-lg font-bold text-ink">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-subtle">
            <Rich text={item.body} />
          </p>
        </li>
      ))}
    </ol>
  );
}

export type LinkCard = {
  href: string;
  title: string;
  body: string;
  icon?: LucideIcon;
  image?: string;
  cta?: string;
};

export function LinkCardGrid({
  items,
  columns = 3,
}: {
  items: LinkCard[];
  columns?: 2 | 3 | 4;
}) {
  return (
    <ul
      className={cn(
        "grid gap-4",
        columns === 2 && "sm:grid-cols-2",
        columns === 3 && "sm:grid-cols-2 lg:grid-cols-3",
        columns === 4 && "sm:grid-cols-2 lg:grid-cols-4",
      )}
    >
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-card/60 p-6 transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:bg-card"
            >
              {item.image && (
                <div className="relative -mx-6 -mt-6 mb-5 aspect-[16/8] overflow-hidden">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover opacity-50 transition-all duration-700 group-hover:scale-105 group-hover:opacity-65"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-card via-card/50 to-transparent" />
                </div>
              )}
              {Icon && (
                <span className="flex size-11 items-center justify-center rounded-xl border border-white/10 bg-brand/10 text-brand-soft transition-colors group-hover:bg-brand/20">
                  <Icon size={20} aria-hidden />
                </span>
              )}
              <h3 className={cn("text-lg font-bold text-ink", Icon && "mt-5")}>
                {item.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-subtle">
                <Rich text={item.body} />
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-soft">
                {item.cta ?? "Learn more"}
                <ArrowRight
                  size={15}
                  aria-hidden
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function ProofBand({ exclude }: { exclude?: string }) {
  const studies = caseStudyPages.filter((study) => study.slug !== exclude);
  return (
    <ul
      className={cn(
        "grid gap-4",
        studies.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2",
      )}
    >
      {studies.map((study) => (
        <li key={study.slug}>
          <Link
            href={`/case-studies/${study.slug}`}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-linear-to-br from-brand/12 via-card/70 to-card/70 p-6 transition-all hover:-translate-y-0.5 hover:border-brand/40"
          >
            <span className="text-xs font-bold tracking-[0.12em] text-faint uppercase">
              {study.category}
            </span>
            <span className="mt-4 bg-linear-to-r from-ink to-brand-soft bg-clip-text font-display text-4xl font-extrabold text-transparent">
              {study.metric}
            </span>
            <span className="mt-1 text-sm text-subtle">
              {study.metricLabel}
            </span>
            <span className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-semibold text-ink">
              {study.name}
              <ArrowRight
                size={15}
                aria-hidden
                className="text-brand-soft transition-transform group-hover:translate-x-0.5"
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function CtaBand({
  title = "Launch your first campaign from ₹300/day",
  body = "Approve every ad before it runs, keep your budget in your own Meta ad account, and get every enquiry on WhatsApp within seconds.",
}: {
  title?: string;
  body?: string;
}) {
  const contact = contactChannel("Hi GrowthRush, I'd like to know more.");
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-linear-to-br from-brand/25 via-brand/10 to-transparent px-6 py-12 text-center sm:px-12 sm:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-brand/25 blur-3xl"
          />
          <h2 className="relative mx-auto max-w-2xl text-[clamp(1.6rem,1.1rem+1.8vw,2.5rem)] leading-tight">
            {title}
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-base leading-relaxed text-subtle">
            {body}
          </p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/login" className={primaryButton}>
              Get Started
              <ArrowRight size={17} aria-hidden />
            </Link>
            <a href={contact.href} className={secondaryButton}>
              {contact.label}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function FlowCard({
  title,
  steps,
}: {
  title: string;
  steps: { icon: LucideIcon; title: string; body?: string }[];
}) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-card/70 p-6 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] backdrop-blur-sm sm:p-7">
      <p className="text-xs font-bold tracking-[0.12em] text-faint uppercase">
        {title}
      </p>
      <ol className="mt-6">
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-11 bottom-0 left-5 w-px bg-linear-to-b from-brand/60 to-white/10"
                />
              )}
              <span className="relative flex size-10 shrink-0 items-center justify-center rounded-xl border border-brand/30 bg-brand/15 text-brand-soft">
                <Icon size={18} aria-hidden />
              </span>
              <div className="min-w-0 pt-1.5">
                <p className="text-[0.95rem] leading-snug font-semibold text-ink">
                  {step.title}
                </p>
                {step.body && (
                  <p className="mt-1 text-sm leading-relaxed text-subtle">
                    {step.body}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function CompactLinks({
  items,
}: {
  items: { href: string; title: string; icon?: LucideIcon }[];
}) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group flex items-center gap-3 rounded-xl border border-white/10 bg-card/60 px-4 py-3.5 transition-colors hover:border-brand/40 hover:bg-card"
            >
              {Icon && (
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand-soft">
                  <Icon size={17} aria-hidden />
                </span>
              )}
              <span className="flex-1 text-sm font-semibold text-ink">
                {item.title}
              </span>
              <ArrowRight
                size={15}
                aria-hidden
                className="text-faint transition-all group-hover:translate-x-0.5 group-hover:text-brand-soft"
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
