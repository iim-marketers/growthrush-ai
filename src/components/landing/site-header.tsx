"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Accordion, NavigationMenu } from "radix-ui";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
import { Logo } from "@/components/logo";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import {
  authLinks,
  isMenu,
  siteNav,
  type NavLink,
  type NavMenu,
} from "@/lib/site-nav";

function inSection(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

const panelWidth: Record<NavMenu["layout"], string> = {
  list: "w-[22rem]",
  grid: "w-[40rem]",
  groups: "w-[46rem]",
};

const panelAlign: Record<NavMenu["layout"], string> = {
  list: "left-1/2 -translate-x-1/2",
  grid: "left-1/2 -translate-x-1/2",
  groups: "right-0",
};

const topLink =
  "inline-flex h-9 items-center gap-1 rounded-full px-3.5 text-sm font-semibold text-subtle outline-none transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-brand/60 data-[active]:text-ink data-[state=open]:text-ink";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300",
        scrolled
          ? "border-white/10 bg-background/85 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="GrowthRush.ai home"
          className="shrink-0 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
        >
          <Logo size="sm" eager />
        </Link>

        <DesktopNav pathname={pathname} />

        <div className="ml-auto flex items-center gap-2 lg:ml-0 lg:gap-4">
          <Link
            href={authLinks.login.href}
            className="hidden rounded-full px-2 py-1 text-sm font-semibold text-subtle outline-none transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-brand/60 lg:inline-block"
          >
            {authLinks.login.label}
          </Link>
          <Link
            href={authLinks.getStarted.href}
            className="btn-glow inline-flex h-9 items-center rounded-full bg-brand px-4 font-display text-sm font-bold text-white outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-white/70 sm:px-5"
          >
            {authLinks.getStarted.label}
          </Link>
          <MobileNav pathname={pathname} />
        </div>
      </div>
    </header>
  );
}

function DesktopNav({ pathname }: { pathname: string }) {
  return (
    <NavigationMenu.Root
      aria-label="Main"
      delayDuration={80}
      className="hidden flex-1 justify-center lg:flex"
    >
      <NavigationMenu.List className="flex items-center gap-0.5">
        {siteNav.map((entry) =>
          isMenu(entry) ? (
            <NavigationMenu.Item key={entry.label} className="relative">
              <NavigationMenu.Trigger
                data-active={inSection(pathname, entry.href) || undefined}
                className={cn(topLink, "group")}
              >
                {entry.label}
                <ChevronDown
                  size={14}
                  aria-hidden
                  className="transition-transform duration-200 group-data-[state=open]:rotate-180"
                />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content
                className={cn(
                  "absolute top-full z-50 pt-3 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=open]:slide-in-from-top-1",
                  panelAlign[entry.layout],
                )}
              >
                <MenuPanel menu={entry} pathname={pathname} />
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          ) : (
            <NavigationMenu.Item key={entry.label}>
              <NavigationMenu.Link
                asChild
                active={inSection(pathname, entry.href)}
              >
                <Link href={entry.href} className={topLink}>
                  {entry.label}
                </Link>
              </NavigationMenu.Link>
            </NavigationMenu.Item>
          ),
        )}
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}

function MenuPanel({ menu, pathname }: { menu: NavMenu; pathname: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-white/10 bg-popover/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl",
        panelWidth[menu.layout],
      )}
    >
      {menu.layout === "groups" ? (
        <div className="grid grid-cols-3 gap-1 p-2">
          {menu.groups.map((group) => (
            <div key={group.title}>
              <p className="px-3 pt-2 pb-1 text-[0.7rem] font-bold tracking-[0.14em] text-faint uppercase">
                {group.title}
              </p>
              {group.links.map((link) => (
                <MenuItem key={link.href} link={link} pathname={pathname} />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div
          className={cn(
            "grid gap-1 p-2",
            menu.layout === "grid" && "grid-cols-2",
          )}
        >
          {menu.groups.flatMap((group) =>
            group.links.map((link) => (
              <MenuItem key={link.href} link={link} pathname={pathname} />
            )),
          )}
        </div>
      )}

      <div className="border-t border-white/10 bg-white/[0.02] px-2 py-1.5">
        <NavigationMenu.Link asChild>
          <Link
            href={menu.footer.href}
            className="group flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-brand-soft outline-none transition-colors hover:bg-white/5 hover:text-ink focus-visible:bg-white/5"
          >
            {menu.footer.label}
            <ArrowRight
              size={14}
              aria-hidden
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </NavigationMenu.Link>
      </div>
    </div>
  );
}

function ItemIcon({ link }: { link: NavLink }) {
  const Icon = link.icon;
  if (!Icon) return null;
  return (
    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-brand/10 text-brand-soft transition-colors group-hover:border-brand/40 group-hover:bg-brand/20">
      <Icon size={17} aria-hidden />
    </span>
  );
}

function ItemDescription({ link }: { link: NavLink }) {
  if (!link.description) return null;
  return (
    <span className="mt-0.5 block text-[0.8rem] leading-snug text-subtle">
      {link.metric && (
        <strong className="font-bold text-brand-soft">{link.metric} </strong>
      )}
      {link.description}
    </span>
  );
}

const itemRow =
  "group flex gap-3 rounded-xl p-3 outline-none transition-colors hover:bg-white/5 focus-visible:bg-white/5 data-[active]:bg-white/5";

function MenuItem({ link, pathname }: { link: NavLink; pathname: string }) {
  if (link.extra) {
    return (
      <div className={cn(itemRow, "hover:bg-transparent")}>
        <ItemIcon link={link} />
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-ink">
            <NavigationMenu.Link asChild>
              <Link
                href={link.href}
                className="rounded outline-none hover:text-brand-soft focus-visible:text-brand-soft"
              >
                {link.label}
              </Link>
            </NavigationMenu.Link>
            {" & "}
            <NavigationMenu.Link asChild>
              <Link
                href={link.extra.href}
                className="rounded outline-none hover:text-brand-soft focus-visible:text-brand-soft"
              >
                {link.extra.label}
              </Link>
            </NavigationMenu.Link>
          </span>
          <ItemDescription link={link} />
        </span>
      </div>
    );
  }

  return (
    <NavigationMenu.Link asChild active={pathname === link.href}>
      <Link href={link.href} className={itemRow}>
        <ItemIcon link={link} />
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-ink">
            {link.label}
          </span>
          <ItemDescription link={link} />
        </span>
      </Link>
    </NavigationMenu.Link>
  );
}

function MobileNav({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open menu"
        className="inline-flex size-9 items-center justify-center rounded-full border border-white/10 text-ink outline-none transition-colors hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-brand/60 lg:hidden"
      >
        <Menu size={18} aria-hidden />
      </SheetTrigger>
      <SheetContent
        side="right"
        className="gap-0 overflow-y-auto border-white/10 data-[side=right]:w-full"
      >
        <div className="flex h-16 shrink-0 items-center px-5">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <Link href="/" onClick={close} aria-label="GrowthRush.ai home">
            <Logo size="sm" />
          </Link>
        </div>

        <nav aria-label="Main" className="flex-1 pb-4">
          <Accordion.Root type="single" collapsible>
            {siteNav.map((entry) =>
              isMenu(entry) ? (
                <Accordion.Item
                  key={entry.label}
                  value={entry.label}
                  className="border-b border-white/10"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center justify-between px-5 py-3.5 text-left text-base font-semibold text-ink outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/60">
                      {entry.label}
                      <ChevronDown
                        size={18}
                        aria-hidden
                        className="text-subtle transition-transform duration-200 group-data-[state=open]:rotate-180"
                      />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                    <div className="px-3 pb-3">
                      {entry.groups.map((group) => (
                        <div key={group.title}>
                          {entry.layout === "groups" && (
                            <p className="px-2 pt-2 pb-1 text-[0.7rem] font-bold tracking-[0.14em] text-faint uppercase">
                              {group.title}
                            </p>
                          )}
                          {group.links.map((link) => (
                            <MobileItem
                              key={link.href}
                              link={link}
                              active={pathname === link.href}
                              onNavigate={close}
                            />
                          ))}
                        </div>
                      ))}
                      <Link
                        href={entry.footer.href}
                        onClick={close}
                        className="mt-1 flex items-center gap-1.5 rounded-lg px-2 py-2.5 text-sm font-semibold text-brand-soft"
                      >
                        {entry.footer.label}
                        <ArrowRight size={14} aria-hidden />
                      </Link>
                    </div>
                  </Accordion.Content>
                </Accordion.Item>
              ) : (
                <Link
                  key={entry.label}
                  href={entry.href}
                  onClick={close}
                  className="flex border-b border-white/10 px-5 py-3.5 text-base font-semibold text-ink"
                >
                  {entry.label}
                </Link>
              ),
            )}
          </Accordion.Root>
        </nav>

        <div className="sticky bottom-0 flex shrink-0 flex-col gap-2 border-t border-white/10 bg-popover p-4">
          <Link
            href={authLinks.getStarted.href}
            onClick={close}
            className="btn-glow inline-flex h-12 items-center justify-center rounded-full bg-brand font-display text-base font-bold text-white"
          >
            {authLinks.getStarted.label}
          </Link>
          <Link
            href={authLinks.login.href}
            onClick={close}
            className="inline-flex h-11 items-center justify-center rounded-full border border-white/15 text-sm font-semibold text-ink"
          >
            {authLinks.login.label}
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function MobileItem({
  link,
  active,
  onNavigate,
}: {
  link: NavLink;
  active: boolean;
  onNavigate: () => void;
}) {
  const Icon = link.icon;
  const title = link.extra ? (
    <>
      <Link href={link.href} onClick={onNavigate} className="hover:text-brand-soft">
        {link.label}
      </Link>
      {" & "}
      <Link
        href={link.extra.href}
        onClick={onNavigate}
        className="hover:text-brand-soft"
      >
        {link.extra.label}
      </Link>
    </>
  ) : (
    link.label
  );

  const body = (
    <>
      {Icon && (
        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand-soft">
          <Icon size={16} aria-hidden />
        </span>
      )}
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-ink">{title}</span>
        <ItemDescription link={link} />
      </span>
    </>
  );

  const row = cn(
    "flex gap-3 rounded-lg px-2 py-2.5",
    active && "bg-white/5",
  );

  if (link.extra) return <div className={row}>{body}</div>;

  return (
    <Link
      href={link.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(row, "transition-colors active:bg-white/5")}
    >
      {body}
    </Link>
  );
}
