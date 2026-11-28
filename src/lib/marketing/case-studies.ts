import type { Highlight, Point } from "./types";

export type CaseStudyPage = {
  slug: string;
  name: string;
  metric: string;
  metricLabel: string;
  summary: string;
  metaTitle: string;
  keywords: string[];
  description: string;
  title: string;
  category: string;
  market?: string;
  logo?: { src: string; width: number; height: number; onDark?: boolean };
  overview?: string;
  challenge: string;
  execution: string;
  approach?: Point[];
  takeawaysTitle: string;
  takeaways: Point[];
  outcome: string;
  results: Highlight[];
  quote?: { text: string; name: string; role: string };
  solution: string;
  features: string[];
};

export const caseStudiesHub = {
  metaTitle: "Lead Generation Case Studies & Client Results",
  keywords: [
    "lead generation case studies",
    "ai lead generator results",
    "b2b lead generation case study",
    "meta ads case study",
  ],
  description:
    "See how Haldiram, Mercstone EV and Apex Fitness use GrowthRush's AI lead generator, B2B lead generation and local targeting to scale their pipeline.",
  title: "Verified Client Results: Real Leads, Lower CPL, Measurable Pipeline",
  intro:
    "GrowthRush is engineered to convert ad spend into immediate sales conversations. Explore how leading consumer brands, EV dealerships, and local fitness businesses use our **AI lead generator**, **B2B lead generation**, and local targeting platform to scale pipeline.",
  featuredTitle: "Featured Client Outcomes",
  apartTitle: "What Sets These Results Apart",
  apartPoints: [
    {
      title: "Transparent Attribution",
      body: "Every lead is tracked from Meta ad click directly to WhatsApp delivery.",
    },
    {
      title: "Repeatable Playbooks",
      body: "Proven across both high-volume national B2B expansion and hyperlocal single-location acquisition.",
    },
  ] satisfies Point[],
};

export const caseStudyPages: CaseStudyPage[] = [
  {
    slug: "haldirams",
    name: "Haldiram’s",
    metric: "4,000+",
    metricLabel: "distributor leads generated",
    summary: "4,000+ distributor leads via structured AI B2B lead generation.",
    metaTitle: "Haldiram’s: 4,000+ Distributor Leads with AI",
    keywords: [
      "haldiram case study",
      "distributor lead generation",
      "ai b2b lead generation",
      "b2b lead gen",
      "fmcg lead generation",
    ],
    description:
      "How Haldiram's generated 4,000+ distributor leads using GrowthRush's AI B2B lead generation, territory targeting and instant WhatsApp routing.",
    title:
      "How Haldiram Generated 4,000+ Distributor Leads with AI B2B Lead Generation",
    category: "FMCG",
    market: "Exports to 80+ countries",
    logo: { src: "/logos/haldiram-color.webp", width: 640, height: 400 },
    overview:
      "Haldiram's is a premier Indian sweets, snacks and restaurant company headquartered in Nagpur. Over eight decades it has become synonymous with traditional Indian taste, running a vast retail network and exporting to more than 80 countries.",
    challenge:
      "Expanding regional distribution networks requires reaching serious trade partners and stockists across multiple territories without burning budget on low-intent clicks or slow manual directories.",
    execution:
      "Using GrowthRush’s **AI B2B lead generation** and **B2B lead gen** engine, campaigns were structured with trade-focused ad creatives, territory targeting, and automated daily budget optimization. Every qualified distributor inquiry was routed directly to WhatsApp for immediate follow-up by the business development team.",
    takeawaysTitle: "Key Takeaways for B2B Brands",
    takeaways: [
      {
        title: "Creative Qualification Works",
        body: "Clear trade messaging filters out consumer noise and attracts genuine distributor applicants.",
      },
      {
        title: "WhatsApp Accelerates Territory Lock-In",
        body: "Instant chat handoff allows regional sales managers to qualify partners before competitors respond.",
      },
    ],
    outcome:
      "**4,000+ distributor leads generated** with transparent campaign tracking and rapid trade qualification.",
    results: [{ value: "4,000+", label: "Distributor leads generated" }],
    solution: "manufacturers-and-b2b",
    features: [
      "ai-ad-creator",
      "local-targeting-engine",
      "auto-budget-optimizer",
      "whatsapp-lead-delivery",
    ],
  },
  {
    slug: "mercstone-ev",
    name: "Mercstone EV",
    metric: "+150%",
    metricLabel: "monthly test-ride bookings",
    summary:
      "+150% monthly test-ride bookings through hyperlocal targeting and instant WhatsApp routing.",
    metaTitle: "Mercstone EV: +150% Test-Ride Bookings",
    keywords: [
      "mercstone ev case study",
      "ev dealership leads",
      "test ride bookings",
      "local targeting",
      "whatsapp lead delivery",
    ],
    description:
      "How Mercstone EV increased monthly showroom test-ride bookings by 150% with GrowthRush's Local Targeting Engine and WhatsApp Lead Delivery.",
    title:
      "How Mercstone EV Increased Monthly Showroom Test-Ride Bookings by 150%",
    category: "Electric Scooters",
    market: "Kolkata & West Bengal",
    logo: {
      src: "/logos/mercstone.webp",
      width: 620,
      height: 197,
      onDark: true,
    },
    overview:
      "Mercstone EV is a Kolkata-based maker of smart, connected electric scooters, built with LFP batteries, IoT anti-theft and app integration, and manufactured near Barrackpore through an Indo-Thai partnership with Assara Electric.",
    challenge:
      "Converting digital interest in electric scooters into confirmed showroom test rides requires reaching nearby commuters and following up before they visit a competing dealership.",
    execution:
      "Mercstone EV deployed GrowthRush’s **Local Targeting Engine** and **WhatsApp Lead Delivery** to target high-intent buyers around dealership catchments and push test-ride requests directly to showroom sales teams on WhatsApp.",
    approach: [
      {
        title: "Dealer-level local targeting",
        body: "Separate campaigns for each dealership, reaching commuters and delivery riders within a few kilometres of the showroom.",
      },
      {
        title: "Myth-busting creatives",
        body: "Ads built around running cost per km, real-world range and home charging, answering objections before the first call.",
      },
      {
        title: "Test rides to WhatsApp",
        body: "Every enquiry routed straight to the nearest dealer on WhatsApp, with a one-tap test-ride booking.",
      },
    ],
    takeawaysTitle: "Key Takeaways for Dealerships",
    takeaways: [
      {
        title: "Proximity Drives Footfall",
        body: "Tight geo-radius targeting ensures ad impressions reach riders who can realistically visit the showroom that week.",
      },
      {
        title: "Immediate Chat Engagement",
        body: "Sending location pins and test-ride slots on WhatsApp turns digital clicks into physical visits.",
      },
    ],
    outcome:
      "**+150% increase in monthly showroom test-ride bookings**, turning online ad clicks into measurable dealership footfall.",
    results: [
      { value: "+150%", label: "Monthly test-ride bookings" },
      { value: "40%", label: "Lower cost per lead" },
      { value: "3x", label: "Dealer enquiries per week" },
    ],
    solution: "ev-and-automotive",
    features: ["local-targeting-engine", "whatsapp-lead-delivery"],
  },
  {
    slug: "apex-fitness",
    name: "Apex Fitness",
    metric: "High-volume",
    metricLabel: "local gym signups",
    summary:
      "High-volume local gym signups achieved on a controlled daily budget.",
    metaTitle: "Apex Fitness: High-Volume Local Gym Signups",
    keywords: [
      "apex fitness case study",
      "gym lead generation",
      "gym membership signups",
      "ai for marketing",
      "local targeting",
    ],
    description:
      "How Apex Fitness drove high-volume local gym membership signups with neighborhood radius targeting, daily bid optimization and WhatsApp trial-pass alerts.",
    title:
      "How Apex Fitness Drove High-Volume Local Gym Signups on a Controlled Budget",
    category: "Fitness & Gyms",
    challenge:
      "Competing for local gym memberships in a crowded neighborhood demands tight geo-targeting and strict daily CPL control so ad spend translates directly into walk-in conversions.",
    execution:
      "Apex Fitness used GrowthRush’s **AI for marketing** suite—combining neighborhood radius targeting, automated daily bid optimization, and instant WhatsApp trial-pass alerts—to capture nearby fitness prospects without overspending.",
    takeawaysTitle: "Key Takeaways for Fitness Studios",
    takeaways: [
      {
        title: "Disciplined Daily Pacing",
        body: "Automated budget reallocation protects CPL during peak and off-peak weeks.",
      },
      {
        title: "Fast Front-Desk Follow-Up",
        body: "Instant WhatsApp notifications convert trial-pass inquiries into same-day gym tours.",
      },
    ],
    outcome:
      "**High-volume local gym membership signups** sustained on a predictable daily ad budget.",
    results: [],
    quote: {
      text: "The part I like is that the ad money stays in my account. I set ₹500 a day and I can see where every rupee went.",
      name: "Vikram Nair",
      role: "Owner, Apex Fitness",
    },
    solution: "fitness-and-gyms",
    features: [
      "local-targeting-engine",
      "auto-budget-optimizer",
      "whatsapp-lead-delivery",
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudyPages.find((page) => page.slug === slug);
}
