import Link from "next/link";
import { Logo } from "@/components/logo";
import { footer } from "@/lib/landing-data";
import { isMenu, siteNav, type NavEntry } from "@/lib/site-nav";

type FooterColumn = {
  title: string;
  href: string;
  links: { label: string; href: string }[];
};

function footerColumns(entries: NavEntry[]): FooterColumn[] {
  const menus = entries.filter(isMenu);
  const direct = entries.filter((entry) => !isMenu(entry));

  return menus.map((menu, index) => ({
    title: index === 0 ? "Product" : menu.label,
    href: menu.href,
    links: [
      ...menu.groups.flatMap((group) =>
        group.links.flatMap((link) => [
          { label: link.label, href: link.href },
          ...(link.extra ? [link.extra] : []),
        ]),
      ),
      ...(index === 0
        ? direct.map(({ label, href }) => ({ label, href }))
        : []),
    ],
  }));
}

const columns = footerColumns(siteNav);

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-white/2">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,16rem)_1fr] lg:gap-12">
          <div>
            <Link href="/" aria-label="GrowthRush.ai home" className="inline-block">
              <Logo size="sm" />
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-subtle">
              {footer.tagline}
            </p>
            <Link
              href="/login"
              className="mt-5 inline-block text-sm font-semibold text-brand transition-colors hover:text-brand-soft"
            >
              Get Started →
            </Link>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-4"
          >
            {columns.map((column) => (
              <div key={column.title}>
                <Link
                  href={column.href}
                  className="text-xs font-bold tracking-[0.14em] text-ink uppercase transition-colors hover:text-brand-soft"
                >
                  {column.title}
                </Link>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-subtle transition-colors hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-faint">
            © Estrellingent Technology Private Limited{" "}
            {new Date().getFullYear()}
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            {footer.legal.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-subtle transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
