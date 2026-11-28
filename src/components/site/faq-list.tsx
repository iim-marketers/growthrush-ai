"use client";

import { Accordion } from "radix-ui";
import { Plus } from "lucide-react";
import { Inline } from "@/components/legal/legal-doc";

export function FaqList({
  faqs,
  openFirst = false,
}: {
  faqs: { q: string; a: string }[];
  openFirst?: boolean;
}) {
  return (
    <Accordion.Root
      type="single"
      collapsible
      defaultValue={openFirst ? faqs[0]?.q : undefined}
      className="flex flex-col gap-3"
    >
      {faqs.map((faq) => (
        <Accordion.Item
          key={faq.q}
          value={faq.q}
          className="overflow-hidden rounded-xl border border-white/10 bg-card/60 transition-colors data-[state=open]:border-brand/30"
        >
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 p-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-inset sm:p-6">
              <span className="font-bold text-ink">{faq.q}</span>
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white/8 text-subtle transition-transform duration-200 group-data-[state=open]:rotate-45">
                <Plus size={15} aria-hidden />
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="px-5 pb-5 text-sm leading-relaxed text-subtle sm:px-6 sm:pb-6">
              <Inline text={faq.a} />
            </p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
