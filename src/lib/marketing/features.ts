import { MapPin, MessageCircle, Sparkles, TrendingDown } from "lucide-react";
import type { DetailPage, Point } from "./types";

export type FeaturePage = DetailPage & { image: string };

export const featuresHub = {
  metaTitle: "AI Lead Generator & AI Marketing Platform",
  keywords: [
    "ai lead generator",
    "ai marketing",
    "ai marketing platform",
    "ai for marketing",
    "ai lead generation",
    "whatsapp lead generation",
    "meta ads automation",
  ],
  description:
    "GrowthRush.ai is an end-to-end AI lead generator: it writes your Meta ads, targets local buyers, optimises daily bids and sends enquiries to WhatsApp.",
  title:
    "AI Lead Generator & AI Marketing Platform Built for Real WhatsApp Conversations",
  intro:
    "Most **AI marketing** tools stop at generating generic text—leaving you to configure Meta Ads Manager, test audiences, and chase cold form fills. **GrowthRush.ai** is an end-to-end **AI lead generator** built by AI scientists from IIT-Bombay and operated by **Estrellingent Technology Private Limited** that turns high-intent Meta traffic directly into instant WhatsApp enquiries.",
  toolsTitle: "How GrowthRush Powers AI for Marketing",
  switchTitle: "Why Businesses Switch from Agencies & Manual Ads to GrowthRush",
  switchPoints: [
    {
      title: "No 15–20% Agency Retainer Drag",
      body: "Every rupee of media budget goes directly toward reaching buyers in your own Meta ad account.",
    },
    {
      title: "Zero Technical Bottlenecks",
      body: "Skip complex pixel debugging, audience overlap guesswork, and daily spreadsheet reporting.",
    },
    {
      title: "Built for Indian & Regional Conversion Habits",
      body: "Customers prefer messaging on WhatsApp over filling out multi-step web forms—turning curiosity into live conversations immediately.",
    },
  ] satisfies Point[],
  proofTitle: "Transparent Control & Verified Field Proof",
  proofBody:
    "Your ad spend never passes through an opaque agency wallet—every campaign runs inside your own Meta ad account with your explicit approval before launch. From generating **4,000+ distributor leads for Haldiram** to driving **+150% monthly showroom test-ride bookings for Mercstone EV**, GrowthRush turns **AI lead generation** into measurable revenue.",
};

export const featurePages: FeaturePage[] = [
  {
    slug: "ai-ad-creator",
    name: "AI Ad Creator",
    summary:
      "Generates conversion-focused Meta ad copy and creative designs tailored to your offer, with mandatory pre-launch approval.",
    metaTitle: "AI Ad Creator: Meta Ad Copy & Creatives",
    keywords: [
      "ai ad creator",
      "ai ad copy generator",
      "meta ad creative",
      "ai creative advertising",
      "facebook ad copy ai",
      "ai marketing",
    ],
    description:
      "GrowthRush's AI Ad Creator drafts headlines, primary copy and visual concepts for Meta ads, tailored to your offer, with 100% pre-launch approval.",
    title:
      "Automated Meta Ad Copy and Creative Design for High-Converting AI Marketing",
    intro:
      "Effective **AI marketing** starts with ad creatives that stop the scroll and filter for genuine buyer intent. GrowthRush’s **AI Ad Creator** acts as a conversion-trained **AI lead generator** creative engine, drafting headlines, primary copy, and visual concepts built for local businesses, agencies, and B2B brands.",
    icon: Sparkles,
    image: "/images/feature-creatives.webp",
    highlights: [
      { value: "100%", label: "of ads approved by you before launch" },
      { value: "3 steps", label: "from brief to live ad" },
      { value: "₹300/day", label: "starting budget in your own account" },
    ],
    sections: [
      {
        kind: "points",
        title: "What Makes the AI Ad Creator Different",
        items: [
          {
            title: "Offer-Aligned Messaging",
            body: "Structures hooks around appointments, test rides, batch admissions, franchise territories, or direct product orders.",
          },
          {
            title: "Multi-Format Readiness",
            body: "Produces cohesive copy and visual layouts optimized for Instagram Reels, Stories, and Facebook Feeds.",
          },
          {
            title: "100% Pre-Launch Approval",
            body: "You review, edit, and approve every ad creative before a single rupee is spent in your Meta ad account (from ₹300/day).",
          },
          {
            title: "Continuous Creative Refresh",
            body: "Automatically tests and rotates fresh variations before ad fatigue drives up your Cost Per Lead.",
          },
        ],
      },
      {
        kind: "steps",
        title: "From Brief to Live Ad in Three Steps",
        items: [
          {
            title: "Input Your Offer & Location",
            body: "Share your core service, target city or radius, and primary call to action.",
          },
          {
            title: "Review AI-Generated Variants",
            body: "Inspect multiple headline, primary text, and creative combinations tailored to buyer pain points.",
          },
          {
            title: "Approve & Launch",
            body: "Lock in your preferred ads and launch directly in your Meta account.",
          },
        ],
      },
    ],
  },
  {
    slug: "whatsapp-lead-delivery",
    name: "WhatsApp Lead Delivery",
    summary:
      "Routes verified enquiries straight to your WhatsApp within seconds so sales teams respond while buyer intent is peaking.",
    metaTitle: "WhatsApp Lead Delivery: Instant Lead Alerts",
    keywords: [
      "whatsapp lead delivery",
      "whatsapp lead alerts",
      "speed to lead",
      "lead routing",
      "ai lead generation",
      "meta lead ads whatsapp",
    ],
    description:
      "Push every verified Meta ad enquiry to your sales team's WhatsApp in seconds, with the prospect's name, number and the campaign they clicked.",
    title: "Instant Lead Routing and Real-Time Alerts to WhatsApp",
    intro:
      "Speed-to-lead separates booked appointments from lost prospects. GrowthRush’s **WhatsApp Lead Delivery** connects **AI lead generation** directly to your sales team’s phone—pushing every verified enquiry to WhatsApp in seconds with full contact details and campaign context.",
    icon: MessageCircle,
    image: "/images/feature-whatsapp.webp",
    highlights: [
      { value: "<10 sec", label: "from enquiry to WhatsApp alert" },
      { value: "Zero", label: "CSV downloads or CRM delays" },
      { value: "1 min", label: "reply window that wins the booking" },
    ],
    sections: [
      {
        kind: "points",
        title: "Built for Immediate Sales Action",
        items: [
          {
            title: "Sub-10-Second Notifications",
            body: "Engage buyers on WhatsApp while they are actively looking at your offer.",
          },
          {
            title: "Zero Dashboard Bottlenecks",
            body: "No CSV downloads, CRM delays, or manual ad-manager checks required.",
          },
          {
            title: "Ready-to-Reply Context",
            body: "Every alert includes the prospect’s name, verified WhatsApp number, and the exact campaign they clicked.",
          },
          {
            title: "Higher Contact & Show-Up Rates",
            body: "Prospects who receive a warm WhatsApp reply within one minute are far more likely to book a call, visit a clinic, or walk into a showroom.",
          },
        ],
      },
    ],
  },
  {
    slug: "local-targeting-engine",
    name: "Local Targeting Engine",
    summary:
      "Uses geo-radius targeting synced to your Google Business Profile to eliminate wasted impressions.",
    metaTitle: "Local Targeting Engine: Geo-Radius Meta Ads",
    keywords: [
      "local targeting",
      "geo radius targeting",
      "hyperlocal facebook ads",
      "google business profile ads",
      "ai for marketing",
      "local lead generation",
    ],
    description:
      "Hyperlocal geo-radius targeting on Meta, synced to your Google Business Profile, so your budget only reaches buyers within realistic travel distance.",
    title:
      "Hyperlocal Geo-Radius Targeting Synced to Your Google Business Profile",
    intro:
      "Local customers buy close to home and work. GrowthRush’s **Local Targeting Engine** uses **AI for marketing** to sync location signals from your Google Business Profile with precise geo-radius targeting on Meta—ensuring your budget reaches buyers within realistic travel distance.",
    icon: MapPin,
    image: "/images/feature-targeting.webp",
    highlights: [
      { value: "2–25 km", label: "custom radius around each location" },
      { value: "Synced", label: "with your Google Business Profile" },
      { value: "Multi-branch", label: "distinct radius per outlet" },
    ],
    sections: [
      {
        kind: "points",
        title: "Precision Catchment Control",
        items: [
          {
            title: "Custom Geo-Radius Fencing",
            body: "Focus spend within 2 km to 25 km of your clinic, coaching center, gym, showroom, or retail store.",
          },
          {
            title: "Zero Wasted Regional Spend",
            body: "Stop paying for clicks from neighborhoods or cities you do not serve.",
          },
          {
            title: "Demographic & Interest Layering",
            body: "Combines pin-drop proximity with relevant lifestyle and buyer intent signals.",
          },
          {
            title: "Multi-Location Scalability",
            body: "Run distinct local radii across multiple branches while maintaining full ownership of your Meta ad account (starting at ₹300/day).",
          },
        ],
      },
    ],
  },
  {
    slug: "auto-budget-optimizer",
    name: "Auto-Budget Optimizer",
    summary:
      "Adjusts daily bids automatically to lower Cost Per Lead (CPL) inside your own Meta ad account, starting at ₹300/day.",
    metaTitle: "Auto-Budget Optimizer: Lower Your Cost Per Lead",
    keywords: [
      "auto budget optimizer",
      "meta ads bid management",
      "lower cost per lead",
      "cpl optimization",
      "ai lead generation",
      "facebook ads budget",
    ],
    description:
      "Automated daily bid and budget management that shifts spend toward winning audiences and pauses weak creatives to steadily lower your Cost Per Lead.",
    title: "Automated Daily Bid Management to Lower Cost Per Lead",
    intro:
      "Manual bid adjustments react too slowly to shifting auction costs. GrowthRush’s **Auto-Budget Optimizer** applies **AI lead generation** algorithms to monitor ad-set performance daily—shifting spend toward winning audiences and pausing underperforming creatives to steadily lower CPL.",
    icon: TrendingDown,
    image: "/images/feature-optimisation.webp",
    highlights: [
      { value: "Daily", label: "bid and budget reallocation" },
      { value: "₹300/day", label: "starting budget in your own account" },
      { value: "Hard caps", label: "on every campaign you approve" },
    ],
    sections: [
      {
        kind: "points",
        title: "Predictable Spend, Complete Ownership",
        items: [
          {
            title: "Algorithmic Daily Pacing",
            body: "Reallocates daily budgets automatically toward high-converting segments without overspending on low-intent clicks.",
          },
          {
            title: "Learning-Phase Protection",
            body: "Prevents premature ad resets while systematically trimming underperforming placements.",
          },
          {
            title: "Start at ₹300/Day",
            body: "Enter with a controlled daily budget directly inside your own Meta ad account.",
          },
          {
            title: "Hard Spend Caps",
            body: "Set strict daily limits and approve every campaign parameter before launch.",
          },
        ],
      },
    ],
  },
];

export function getFeature(slug: string) {
  return featurePages.find((page) => page.slug === slug);
}
