import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Calculator,
  Car,
  Dumbbell,
  Factory,
  FileText,
  GraduationCap,
  HelpCircle,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";

export type NavLink = {
  label: string;
  href: string;
  description?: string;
  icon?: LucideIcon;
  metric?: string;
  extra?: { label: string; href: string };
};

export type NavGroup = { title: string; links: NavLink[] };

export type NavMenu = {
  label: string;
  href: string;
  layout: "list" | "grid" | "groups";
  groups: NavGroup[];
  footer: { label: string; href: string };
};

export type NavEntry = NavMenu | { label: string; href: string };

export const authLinks = {
  login: { label: "Login", href: "/login" },
  getStarted: { label: "Get Started", href: "/login" },
} as const;

export const siteNav: NavEntry[] = [
  {
    label: "Features",
    href: "/features",
    layout: "list",
    groups: [
      {
        title: "Features",
        links: [
          {
            label: "AI Ad Creator",
            href: "/features/ai-ad-creator",
            description: "Automated Meta ad copy and creative design",
            icon: Sparkles,
          },
          {
            label: "WhatsApp Lead Delivery",
            href: "/features/whatsapp-lead-delivery",
            description: "Instant lead routing and alerts to WhatsApp",
            icon: MessageCircle,
          },
          {
            label: "Local Targeting Engine",
            href: "/features/local-targeting-engine",
            description:
              "Geo-radius targeting synced to your Google Business Profile",
            icon: MapPin,
          },
          {
            label: "Auto-Budget Optimizer",
            href: "/features/auto-budget-optimizer",
            description: "Daily bid management to lower Cost Per Lead",
            icon: TrendingDown,
          },
        ],
      },
    ],
    footer: { label: "View All Features", href: "/features" },
  },
  {
    label: "Solutions",
    href: "/solutions",
    layout: "grid",
    groups: [
      {
        title: "By industry",
        links: [
          {
            label: "Coaching & Education",
            href: "/solutions/coaching-and-education",
            description: "Student enrollment & batch inquiries",
            icon: GraduationCap,
          },
          {
            label: "Clinics & Healthcare",
            href: "/solutions/clinics-and-healthcare",
            description: "Patient appointments via WhatsApp",
            icon: Stethoscope,
          },
          {
            label: "Fitness & Gyms",
            href: "/solutions/fitness-and-gyms",
            description: "Local membership signups on budget",
            icon: Dumbbell,
          },
          {
            label: "EV & Automotive",
            href: "/solutions/ev-and-automotive",
            description: "Showroom test-ride bookings",
            icon: Car,
          },
          {
            label: "Manufacturers & B2B",
            href: "/solutions/manufacturers-and-b2b",
            description: "Regional distributor & dealer leads",
            icon: Factory,
          },
          {
            label: "Retail & D2C",
            href: "/solutions/retail-and-d2c",
            description: "Direct WhatsApp catalog & order generation",
            icon: ShoppingBag,
          },
        ],
      },
    ],
    footer: { label: "Explore All Industries", href: "/solutions" },
  },
  {
    label: "Case Studies",
    href: "/case-studies",
    layout: "list",
    groups: [
      {
        title: "Featured results",
        links: [
          {
            label: "Haldiram’s",
            href: "/case-studies/haldirams",
            description: "distributor leads generated",
            metric: "4,000+",
            icon: TrendingUp,
          },
          {
            label: "Mercstone EV",
            href: "/case-studies/mercstone-ev",
            description: "monthly test-ride bookings",
            metric: "+150%",
            icon: TrendingUp,
          },
          {
            label: "Apex Fitness",
            href: "/case-studies/apex-fitness",
            description: "High-volume local gym signups",
            icon: TrendingUp,
          },
        ],
      },
    ],
    footer: { label: "See All Client Results", href: "/case-studies" },
  },
  { label: "Pricing", href: "/pricing" },
  {
    label: "Resources",
    href: "/resources",
    layout: "groups",
    groups: [
      {
        title: "Learn",
        links: [
          {
            label: "Blog",
            href: "/resources/blog",
            description: "Meta ads & WhatsApp lead-gen guides",
            icon: BookOpen,
          },
          {
            label: "WhatsApp Marketing Playbook",
            href: "/resources/guides/whatsapp-marketing-playbook",
            description: "Free downloadable guide",
            icon: FileText,
          },
        ],
      },
      {
        title: "Free Tools",
        links: [
          {
            label: "CPL & ROI Calculator",
            href: "/resources/tools/cpl-calculator",
            description: "Estimate monthly leads by industry & spend",
            icon: Calculator,
          },
        ],
      },
      {
        title: "Company",
        links: [
          {
            label: "About Us",
            href: "/about",
            description: "Built by IIT-Bombay AI scientists",
            icon: Users,
          },
          {
            label: "FAQs",
            href: "/faqs",
            description: "Help center & direct WhatsApp support",
            icon: HelpCircle,
            extra: { label: "Contact", href: "/contact" },
          },
        ],
      },
    ],
    footer: { label: "Browse All Resources", href: "/resources" },
  },
];

export function isMenu(entry: NavEntry): entry is NavMenu {
  return "groups" in entry;
}
