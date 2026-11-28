import {
  Car,
  Dumbbell,
  Factory,
  GraduationCap,
  ShoppingBag,
  Stethoscope,
} from "lucide-react";
import type { DetailPage, Point } from "./types";

export type SolutionPage = DetailPage & {
  journey: [string, string, string];
  caseStudy?: string;
};

export const solutionsHub = {
  metaTitle: "AI Lead Generation Solutions by Industry",
  keywords: [
    "ai lead generation",
    "b2b lead generation",
    "franchise lead generation",
    "lead generation by industry",
    "whatsapp lead generation",
  ],
  description:
    "GrowthRush adapts AI lead generation, B2B lead generation and franchise lead generation to each industry's buying journey, with leads on WhatsApp.",
  title:
    "AI Lead Generation & B2B Lead Gen Solutions Tailored to Your Industry",
  intro:
    "A neighborhood gym needs local membership signups on a tight daily budget, while a national manufacturer needs regional distributors. GrowthRush adapts **AI lead generation**, **B2B lead generation**, and **franchise lead generation** to each industry’s exact buying journey—delivering verified enquiries straight to WhatsApp.",
  exploreTitle: "Explore Solutions by Industry",
  whyTitle: "Why Vertical-Specific AI Outperforms Generic Campaigns",
  whyPoints: [
    {
      title: "Industry-Tuned Hooks",
      body: "Ad creatives speak the exact language of parents, patients, gym-goers, test-ride seekers, or B2B distributors.",
    },
    {
      title: "Friction-Free WhatsApp Qualification",
      body: "Prospects answer quick intent questions in chat instead of abandoning long web forms.",
    },
    {
      title: "Scalable Daily Budgets",
      body: "Test a single branch at ₹300/day or scale across dozens of regional territories simultaneously.",
    },
  ] satisfies Point[],
};

export const solutionPages: SolutionPage[] = [
  {
    slug: "coaching-and-education",
    name: "Coaching & Education",
    summary: "Student enrollment and batch inquiries via WhatsApp.",
    metaTitle: "Lead Generation for Coaching & Education",
    keywords: [
      "coaching institute lead generation",
      "education lead generation",
      "student enrollment leads",
      "admission leads",
      "ai lead generation",
    ],
    description:
      "AI lead generation for academies, test-prep centers and skill institutes: hyperlocal Meta ads with instant WhatsApp admission alerts for your counselors.",
    title: "Student Enrollment & Batch Inquiries via WhatsApp",
    intro:
      "Parents and students evaluate coaching institutes quickly ahead of admission deadlines and new batch launches. GrowthRush powers **AI lead generation** for academies, test-prep centers, and skill institutes—combining hyperlocal targeting with instant WhatsApp admission alerts.",
    icon: GraduationCap,
    journey: [
      "A parent sees your new batch or demo-class ad",
      "The enquiry lands on your counselor’s WhatsApp",
      "A counseling session is booked before rivals call",
    ],
    sections: [
      {
        kind: "points",
        title: "How Institutes Grow Admissions",
        items: [
          {
            title: "Course & Batch Campaigns",
            body: "Highlight faculty credentials, demo classes, scholarship tests, and batch timings.",
          },
          {
            title: "Catchment & City Targeting",
            body: "Reach students within commuting radius of your center or across target states for online cohorts.",
          },
          {
            title: "Instant Counselor Handoff",
            body: "Admission inquiries land on your counselor’s WhatsApp immediately so you book counseling sessions before competing institutes call.",
          },
          {
            title: "Seasonal Peak Readiness",
            body: "Scale daily spend during board results, entrance exam windows, and new semester intakes with full budget approval.",
          },
        ],
      },
    ],
  },
  {
    slug: "clinics-and-healthcare",
    name: "Clinics & Healthcare",
    summary: "Patient appointments booked directly on WhatsApp.",
    metaTitle: "Patient Lead Generation for Clinics",
    keywords: [
      "clinic lead generation",
      "healthcare lead generation",
      "patient appointment leads",
      "dental clinic marketing",
      "ai marketing",
    ],
    description:
      "Connect nearby patients with your clinic's reception on WhatsApp using AI marketing and geo-radius targeting synced to your Google Business Profile.",
    title:
      "Patient Appointments via WhatsApp for Clinics & Healthcare Practices",
    intro:
      "Patients searching for dermatology, dental, diagnostic, or specialty care want fast answers and friction-free booking. GrowthRush uses **AI marketing** and geo-radius targeting synced to your Google Business Profile to connect nearby patients directly with your clinic’s reception on WhatsApp.",
    icon: Stethoscope,
    journey: [
      "A nearby patient sees your treatment ad",
      "Your reception gets the enquiry on WhatsApp",
      "A consultation slot is confirmed in seconds",
    ],
    sections: [
      {
        kind: "points",
        title: "Built for Clinic Front Desks",
        items: [
          {
            title: "Neighborhood Patient Reach",
            body: "Focus ad spend on families and professionals living near your clinic.",
          },
          {
            title: "Treatment-Specific Campaigns",
            body: "Run focused patient awareness and consultation campaigns for skin, dental, physiotherapy, or specialty care.",
          },
          {
            title: "Direct WhatsApp Appointment Flow",
            body: "Confirm consultation slots, share clinic directions, and answer pre-visit questions in seconds.",
          },
          {
            title: "Full Clinical Approval",
            body: "Every creative and daily spend limit (starting at ₹300/day) is approved by your team before going live.",
          },
        ],
      },
    ],
  },
  {
    slug: "fitness-and-gyms",
    name: "Fitness & Gyms",
    summary: "Local membership signups on a predictable daily budget.",
    metaTitle: "Gym & Fitness Lead Generation",
    keywords: [
      "gym lead generation",
      "fitness lead generation",
      "gym membership leads",
      "gym marketing",
      "ai lead generation",
    ],
    description:
      "Hyperlocal AI lead generation for gyms, yoga studios and fitness clubs that turns neighborhood Meta traffic into WhatsApp trial passes and memberships.",
    title: "Local Gym Membership Signups on a Predictable Budget",
    intro:
      "Fitness seekers join gyms located within minutes of their home or office. GrowthRush delivers hyperlocal **AI lead generation** for gyms, yoga studios, and fitness clubs—turning neighborhood Meta traffic into instant WhatsApp trial passes and membership signups.",
    icon: Dumbbell,
    caseStudy: "apex-fitness",
    journey: [
      "A local fitness seeker sees your trial-pass offer",
      "Your front desk gets the lead on WhatsApp",
      "A facility tour is booked on the spot",
    ],
    sections: [
      {
        kind: "points",
        title: "Consistent Walk-Ins Without Agency Overhead",
        items: [
          {
            title: "Hyperlocal Radius Targeting",
            body: "Reach nearby fitness prospects ready to book a trial session or transformation consultation.",
          },
          {
            title: "Transformation & Trial Offers",
            body: "Promote free 3-day passes, personal training assessments, and seasonal membership bundles.",
          },
          {
            title: "Daily CPL Optimization",
            body: "Start at ₹300/day while automated bid management keeps acquisition costs disciplined.",
          },
          {
            title: "Immediate Front-Desk Alerts",
            body: "Every lead arrives on WhatsApp so your trainers or reception can book facility tours on the spot.",
          },
        ],
      },
    ],
  },
  {
    slug: "ev-and-automotive",
    name: "EV & Automotive",
    summary: "High-intent showroom test-ride bookings.",
    metaTitle: "EV & Automotive Dealership Lead Generation",
    keywords: [
      "ev dealership lead generation",
      "automotive lead generation",
      "test ride bookings",
      "two wheeler dealer leads",
      "ai lead generation",
    ],
    description:
      "Drive high-intent showroom test-ride bookings with localized AI lead generation and instant WhatsApp sales routing for EV and automotive dealerships.",
    title: "Showroom Test-Ride Bookings for EV & Automotive Dealerships",
    intro:
      "Two-wheeler and EV buyers compare range, charging, and financing online before stepping into a showroom. GrowthRush drives high-intent showroom test-ride bookings using localized **AI lead generation** and instant WhatsApp sales routing.",
    icon: Car,
    caseStudy: "mercstone-ev",
    journey: [
      "A nearby rider sees your EV model ad",
      "Specs, EMI and a location pin go out on WhatsApp",
      "A showroom test ride is booked",
    ],
    sections: [
      {
        kind: "points",
        title: "Turn Online Interest into Showroom Footfall",
        items: [
          {
            title: "Dealership Catchment Targeting",
            body: "Capture buyers within riding distance of your showroom or service network.",
          },
          {
            title: "Instant WhatsApp Test-Ride Scheduling",
            body: "Share model specs, on-road pricing, EMI options, and showroom location pins the moment a buyer enquires.",
          },
          {
            title: "Multi-Showroom Expansion",
            body: "Launch localized campaigns for every dealer outlet while maintaining central visibility.",
          },
          {
            title: "Verified EV Dealership Impact",
            body: "Demonstrated by **+150% monthly test-ride bookings for Mercstone EV**.",
          },
        ],
      },
    ],
  },
  {
    slug: "manufacturers-and-b2b",
    name: "Manufacturers & B2B",
    summary: "Regional distributor, dealer, and franchise leads.",
    metaTitle: "AI B2B Lead Generation & Franchise Leads",
    keywords: [
      "ai b2b lead generation",
      "b2b lead generation",
      "b2b lead gen",
      "franchise lead generation",
      "distributor lead generation",
      "dealer lead generation",
    ],
    description:
      "AI B2B lead generation for manufacturers: pin-code targeting and intent-qualified creatives that bring distributor, dealer and franchise enquiries to WhatsApp.",
    title:
      "AI B2B Lead Generation, Dealer Expansion & Franchise Lead Generation",
    intro:
      "Effective **B2B lead generation** and **franchise lead generation** rarely come from cold email blasts or stale trade directories. Regional distributors, stockists, and franchise investors scroll Meta platforms daily—and prefer inquiring via a quick WhatsApp message over filling out lengthy enterprise forms.",
    icon: Factory,
    caseStudy: "haldirams",
    journey: [
      "A distributor in your target territory sees your trade ad",
      "The qualified enquiry reaches your BD team on WhatsApp",
      "Dealership terms are shared before competitors respond",
    ],
    sections: [
      {
        kind: "points",
        title: "How GrowthRush Scales B2B Lead Gen",
        items: [
          {
            title: "Pin-Code & Territory Targeting",
            body: "Lock campaigns onto target districts, industrial clusters, and Tier-2/Tier-3 expansion markets.",
          },
          {
            title: "Intent-Qualified Creatives",
            body: "Our **AI B2B lead generation** engine structures ad copy around investment tiers, territory availability, and distributor margins to filter out casual clicks.",
          },
          {
            title: "Instant Business Development Alerts",
            body: "Qualified dealer and franchise enquiries arrive directly on your team’s WhatsApp—proven at scale with **4,000+ distributor leads generated for Haldiram**.",
          },
          {
            title: "Consistent Pipeline Without Cold Calling",
            body: "Replace low-response cold lists with inbound trade prospects actively requesting dealership terms.",
          },
        ],
      },
    ],
  },
  {
    slug: "retail-and-d2c",
    name: "Retail & D2C",
    summary: "Direct WhatsApp catalog inquiries and order generation.",
    metaTitle: "WhatsApp Order Generation for Retail & D2C",
    keywords: [
      "whatsapp catalog",
      "d2c lead generation",
      "retail lead generation",
      "whatsapp commerce",
      "ai for marketing",
      "ai lead generator",
    ],
    description:
      "Turn Meta product discovery into WhatsApp catalog conversations and repeat orders with AI-generated product creatives and frictionless chat checkout.",
    title: "Direct WhatsApp Catalog & Order Generation for Retail & D2C",
    intro:
      "Modern shoppers frequently ask about sizing, bundles, or delivery timelines on chat before placing an order. GrowthRush uses **AI for marketing** and **AI lead generator** workflows to turn Meta product discovery into direct WhatsApp catalog conversations and repeat orders.",
    icon: ShoppingBag,
    journey: [
      "A shopper discovers your bestseller on Instagram",
      "They ask about sizing or delivery on WhatsApp",
      "Catalog, payment link and order confirmation follow in chat",
    ],
    sections: [
      {
        kind: "points",
        title: "Convert Social Discovery into Chat Orders",
        items: [
          {
            title: "High-Intent Product Creatives",
            body: "Showcase bestsellers, seasonal offers, and curated bundles approved by your brand team.",
          },
          {
            title: "Frictionless WhatsApp Checkout",
            body: "Guide buyers from ad click to product catalog, payment link, and order confirmation inside WhatsApp.",
          },
          {
            title: "Higher Conversion on Assisted Sales",
            body: "Answer product questions in real time to turn hesitant browsers into paying customers.",
          },
          {
            title: "Controlled Daily Scaling",
            body: "Launch from ₹300/day in your own Meta ad account and scale winning product campaigns profitably.",
          },
        ],
      },
    ],
  },
];

export function getSolution(slug: string) {
  return solutionPages.find((page) => page.slug === slug);
}
