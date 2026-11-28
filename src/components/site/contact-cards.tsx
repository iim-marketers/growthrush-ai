import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import {
  company,
  contactChannel,
  SUPPORT_EMAIL,
} from "@/lib/marketing/contact";
import { help } from "@/lib/marketing/resources";

export function ContactCards() {
  const primary = contactChannel(
    "Hi GrowthRush, I'd like to launch my first campaign.",
  );
  const whatsapp = primary.channel === "whatsapp";

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <a
        href={primary.href}
        {...(whatsapp ? { target: "_blank", rel: "noopener" } : {})}
        className="group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-brand/30 bg-linear-to-br from-brand/25 via-brand/10 to-transparent p-7 transition-colors hover:border-brand/60 sm:p-9"
      >
        <span className="flex size-12 items-center justify-center rounded-xl bg-brand text-white">
          {whatsapp ? (
            <MessageCircle size={22} aria-hidden />
          ) : (
            <Mail size={22} aria-hidden />
          )}
        </span>
        <h3 className="mt-6 font-display text-2xl font-extrabold text-ink">
          {help.connectTitle}
        </h3>
        <p className="mt-3 max-w-lg text-base leading-relaxed text-subtle">
          {help.connectBody}
        </p>
        <span className="mt-8 inline-flex items-center gap-2 font-display font-bold text-ink">
          {primary.label}
          <ArrowUpRight
            size={18}
            aria-hidden
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </a>

      <div className="grid gap-4">
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="group flex gap-4 rounded-2xl border border-white/10 bg-card/60 p-6 transition-colors hover:border-brand/40"
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand-soft">
            <Mail size={20} aria-hidden />
          </span>
          <div>
            <h3 className="font-bold text-ink">Email</h3>
            <p className="mt-1 text-sm text-brand-soft group-hover:underline">
              {SUPPORT_EMAIL}
            </p>
          </div>
        </a>
        <div className="flex gap-4 rounded-2xl border border-white/10 bg-card/60 p-6">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand-soft">
            <MapPin size={20} aria-hidden />
          </span>
          <div>
            <h3 className="font-bold text-ink">Registered office</h3>
            <p className="mt-1 text-sm leading-relaxed text-subtle">
              {company.legalName}
              <br />
              {company.address}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
