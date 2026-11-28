import type { Point } from "./types";

export const resourcesHub = {
  metaTitle: "Meta Ads & WhatsApp Lead-Gen Resources",
  keywords: [
    "meta ads guides",
    "whatsapp marketing resources",
    "lead generation tools",
    "ai lead generation",
  ],
  description:
    "Guides, a free WhatsApp marketing playbook and a CPL & ROI calculator to help business owners and agencies turn Meta ads into predictable WhatsApp revenue.",
  title: "Resources to Turn Paid Social into Predictable WhatsApp Revenue",
  intro:
    "Guides, playbooks and free tools for business owners, growth marketers and agencies running **AI lead generation** on Meta and WhatsApp.",
};

export const blog = {
  metaTitle: "Blog: Meta Ads & B2B Lead Generation Guides",
  keywords: [
    "meta ads guide",
    "ai marketing blog",
    "b2b lead generation",
    "best lead generation for realtors",
    "lead generation for marketing agencies",
    "franchise lead generation",
    "b2b lead list companies",
  ],
  description:
    "Guides on Meta ads, AI marketing and B2B lead generation for business owners, growth marketers and agencies turning paid social into WhatsApp revenue.",
  title: "Meta Ads, AI Marketing & B2B Lead Generation Guides",
  intro:
    "Actionable playbooks written for business owners, growth marketers, and agencies looking to turn paid social into predictable WhatsApp revenue.",
  featuredTitle: "Featured Guides & Comparisons",
  featured: [
    {
      tag: "Comparison",
      title: "Best B2B Lead List Companies vs. Inbound AI Lead Generation",
      body: "Why static contact lists decay fast and how live **AI B2B lead generation** captures active distributor and enterprise intent on WhatsApp.",
    },
    {
      tag: "Real estate",
      title: "Best Lead Generation for Realtors",
      body: "How brokers and developers capture exclusive site-visit bookings via hyperlocal Meta ads instead of sharing portal leads.",
    },
    {
      tag: "Agencies",
      title: "Lead Generation for Marketing Agencies",
      body: "How agencies automate creative production, daily bid management, and client-side WhatsApp lead alerts across SME accounts.",
    },
    {
      tag: "Franchise",
      title: "Franchise Lead Generation Blueprint",
      body: "Structuring pin-code targeting and investment-qualified creatives to expand franchise territories faster.",
    },
  ],
  goalsTitle: "Browse by Growth Goal",
  goals: [
    {
      title: "Lowering Meta CPL",
      body: "Practical breakdowns on creative testing, audience radius sizing, and daily budget pacing.",
    },
    {
      title: "WhatsApp Sales Conversion",
      body: "Scripts and response frameworks to turn raw enquiries into booked appointments and orders.",
    },
  ] satisfies Point[],
};

export const playbook = {
  metaTitle: "Free WhatsApp Marketing Playbook",
  keywords: [
    "whatsapp marketing playbook",
    "whatsapp marketing guide",
    "whatsapp follow up scripts",
    "speed to lead",
    "ai lead generation",
  ],
  description:
    "Download the free guide to pairing AI lead generation with high-converting WhatsApp sales workflows: speed-to-lead, follow-up scripts and no-show reduction.",
  title: "The Complete WhatsApp Marketing & Lead Conversion Playbook",
  intro:
    "Generating a lead is only half the equation—responding within seconds with the right message closes the deal. Download our free guide to pairing **AI lead generation** with high-converting WhatsApp sales workflows.",
  learnTitle: "What You Will Learn Inside",
  learn: [
    {
      title: "The Sub-10-Second Speed-to-Lead Framework",
      body: "How instant WhatsApp alerts double contact rates across clinics, realtors, gyms, and B2B sales teams.",
    },
    {
      title: "Copy-Paste WhatsApp Follow-Up Scripts",
      body: "Proven first-response templates for booking appointments, showroom test rides, batch counseling, and distributor calls.",
    },
    {
      title: "Ad-to-Chat Message Alignment",
      body: "Matching your Meta ad promise with your opening WhatsApp greeting to maximize reply rates.",
    },
    {
      title: "No-Show Reduction Checklist",
      body: "Automated reminder workflows that keep booked consultations and site visits on schedule.",
    },
  ] satisfies Point[],
};

export const calculator = {
  metaTitle: "Free CPL & ROI Calculator for Meta Ads",
  keywords: [
    "cpl calculator",
    "cost per lead calculator",
    "roi calculator",
    "meta ads calculator",
    "facebook ads lead calculator",
  ],
  description:
    "Free CPL & ROI calculator: model monthly leads, Cost Per Lead and return on ad spend for your industry and daily Meta budget, starting from ₹300/day.",
  title:
    "Free CPL & ROI Calculator: Estimate Monthly Leads by Industry & Spend",
  intro:
    "Plan your acquisition pipeline before spending a rupee. Use GrowthRush’s interactive **CPL & ROI Calculator** to model expected monthly leads, Cost Per Lead, and return on ad spend across B2B, franchise, real estate, healthcare, education, fitness, automotive, and retail verticals.",
  stepsTitle: "Model Your Growth in Three Steps",
  steps: [
    {
      title: "Choose Your Industry",
      body: "Select your vertical to apply realistic market benchmarks.",
    },
    {
      title: "Set Your Daily Meta Budget",
      body: "Test scenarios starting from **₹300/day** inside your own Meta ad account.",
    },
    {
      title: "Preview Monthly Pipeline",
      body: "Estimate total monthly WhatsApp leads, projected conversion volume, and expected return on ad spend.",
    },
  ] satisfies Point[],
};

export type IndustryBenchmark = {
  id: string;
  label: string;
  cplLow: number;
  cplHigh: number;
  closeRate: number;
  dealValue: number;
};

export const industryBenchmarks: IndustryBenchmark[] = [
  {
    id: "b2b",
    label: "Manufacturers & B2B",
    cplLow: 250,
    cplHigh: 600,
    closeRate: 5,
    dealValue: 150000,
  },
  {
    id: "franchise",
    label: "Franchise",
    cplLow: 300,
    cplHigh: 750,
    closeRate: 3,
    dealValue: 500000,
  },
  {
    id: "real-estate",
    label: "Real Estate",
    cplLow: 200,
    cplHigh: 550,
    closeRate: 2,
    dealValue: 200000,
  },
  {
    id: "healthcare",
    label: "Clinics & Healthcare",
    cplLow: 100,
    cplHigh: 250,
    closeRate: 15,
    dealValue: 3000,
  },
  {
    id: "education",
    label: "Coaching & Education",
    cplLow: 80,
    cplHigh: 200,
    closeRate: 8,
    dealValue: 25000,
  },
  {
    id: "fitness",
    label: "Fitness & Gyms",
    cplLow: 60,
    cplHigh: 150,
    closeRate: 12,
    dealValue: 12000,
  },
  {
    id: "automotive",
    label: "EV & Automotive",
    cplLow: 150,
    cplHigh: 400,
    closeRate: 5,
    dealValue: 90000,
  },
  {
    id: "retail",
    label: "Retail & D2C",
    cplLow: 40,
    cplHigh: 120,
    closeRate: 10,
    dealValue: 1500,
  },
];

export const about = {
  metaTitle: "About Us: Built by IIT-Bombay AI Scientists",
  keywords: [
    "about growthrush",
    "iit bombay ai",
    "estrellingent technology",
    "ai lead generator",
    "ai marketing company",
  ],
  description:
    "GrowthRush.ai is built by AI scientists from IIT-Bombay and developed by Estrellingent Technology Private Limited to deliver measurable customer conversations.",
  title: "About GrowthRush.ai: Built by IIT-Bombay AI Scientists",
  intro:
    "**GrowthRush.ai** is built by AI scientists from **IIT-Bombay** and developed by **Estrellingent Technology Private Limited**. We created GrowthRush to give business owners and marketing agencies an **AI lead generator** that delivers real, measurable customer conversations—without opaque retainers or lost budget control.",
  principlesTitle: "Our Core Principles",
  principles: [
    {
      title: "Practical AI for Marketing",
      body: "Purpose-built machine learning focused on lowering Cost Per Lead and accelerating WhatsApp conversions.",
    },
    {
      title: "100% Financial Transparency",
      body: "Campaigns run directly inside your own Meta ad account starting at ₹300/day, with mandatory approval before any ad goes live.",
    },
    {
      title: "Proven Commercial Impact",
      body: "Trusted across high-scale campaigns including **4,000+ distributor leads for Haldiram** and **+150% monthly test-ride bookings for Mercstone EV**.",
    },
    {
      title: "Built for Speed & Simplicity",
      body: "Eliminates complex media-buying overhead so founders, clinic directors, dealers, and agencies can focus on closing deals.",
    },
  ] satisfies Point[],
};

export const help = {
  title: "Help Center & Direct WhatsApp Support",
  intro:
    "Have questions about launching **AI lead generation**, scaling **B2B lead gen**, or managing **lead generation for marketing agencies**? Explore common answers below or message our team directly on WhatsApp.",
  faqsTitle: "Frequently Asked Questions",
  faqs: [
    {
      q: "How much budget do I need to start?",
      a: "You can launch campaigns starting at **₹300/day** directly inside your own Meta ad account.",
    },
    {
      q: "Do I approve ads before they go live?",
      a: "Yes. Every ad creative, targeting radius, and daily spend cap requires your explicit approval before publishing.",
    },
    {
      q: "Can GrowthRush support realtors, agencies, and B2B companies?",
      a: "Yes. GrowthRush powers **best lead generation for realtors** (exclusive site-visit leads), **lead generation for marketing agencies** (multi-client WhatsApp routing), and **AI B2B lead generation** for manufacturers and franchises.",
    },
    {
      q: "How is GrowthRush better than buying from B2B lead list companies?",
      a: "Unlike static contact lists that decay quickly and rely on cold outreach, GrowthRush captures active buyers who click your ad and initiate a live WhatsApp conversation.",
    },
    {
      q: "How fast do leads arrive after a prospect clicks my ad?",
      a: "Verified leads are delivered straight to your WhatsApp within seconds of submission.",
    },
  ],
  connectTitle: "Connect with GrowthRush on WhatsApp",
  connectBody:
    "Message our product specialists directly on WhatsApp to walk through your industry funnel, review live campaign examples, or launch your first campaign today.",
};
