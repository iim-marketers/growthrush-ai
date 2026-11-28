import { Library, Mail } from "lucide-react";
import {
  CtaBand,
  LinkCardGrid,
  PageHero,
  Section,
} from "@/components/site/blocks";
import { JsonLd } from "@/components/seo/json-ld";
import { resourcesHub } from "@/lib/marketing/resources";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/marketing/seo";
import { isMenu, siteNav, type NavGroup } from "@/lib/site-nav";

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Resources", href: "/resources" },
];

export const metadata = pageMetadata({
  title: resourcesHub.metaTitle,
  description: resourcesHub.description,
  path: "/resources",
});

const groups: NavGroup[] =
  siteNav.filter(isMenu).find((menu) => menu.href === "/resources")?.groups ??
  [];

export default function ResourcesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Resources"
        icon={Library}
        title={resourcesHub.title}
        intro={resourcesHub.intro}
        secondary={{
          label: "Try the CPL calculator",
          href: "/resources/tools/cpl-calculator",
        }}
      />

      {groups.map((group, i) => (
        <Section key={group.title} muted={i % 2 === 1} title={group.title}>
          <LinkCardGrid
            columns={group.links.length === 1 ? 2 : 3}
            items={group.links.flatMap((link) => [
              {
                href: link.href,
                title: link.extra ? "FAQs" : link.label,
                body: link.description ?? "",
                icon: link.icon,
                cta: "Open",
              },
              ...(link.extra
                ? [
                    {
                      href: link.extra.href,
                      title: link.extra.label,
                      body: "Talk to our product specialists directly.",
                      icon: Mail,
                      cta: "Open",
                    },
                  ]
                : []),
            ])}
          />
        </Section>
      ))}

      <CtaBand />
    </>
  );
}
