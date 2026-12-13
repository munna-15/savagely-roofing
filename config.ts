/**
 * EDIT ONLY THIS FILE to turn this demo into a new client's website.
 * Replace text, colors, numbers and image paths. Nothing else needs to change.
 * Images go in /public/images and are referenced like "/images/hero.webp".
 */

export type IconName =
  | "home"
  | "wrench"
  | "cloud-lightning"
  | "building"
  | "droplets"
  | "shield"
  | "check"
  | "phone"
  | "star"
  | "clock"
  | "hammer"
  | "file-text"
  | "search"
  | "map-pin"
  | "mail"
  | "menu"
  | "x"
  | "chevron-down"
  | "arrow-right"
  | "plus"
  | "award"
  | "users"
  | "badge-check"
  | "dollar"
  | "calendar"
  | "camera"
  | "sparkles"
  | "arrow-up-right";

const stats: Array<{
  value: number;
  suffix: string;
  label: string;
  decimals: number;
}> = [];

const reviews: Array<{
  name: string;
  loc: string;
  text: string;
}> = [];

const social: Array<{
  label: string;
  href: string;
}> = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/savagelyroofingco_/",
  },
];

const teamMembers: Array<{
  name: string;
  role: string;
  image: string;
}> = [
  {
    name: "Tyler Arce & Sarahi",
    role: "Owners",
    image: "/images/team-1.png",
  },
];

export const site = {
  /* ---------- Brand ---------- */
  businessName: "Savagely Roofing Co.",
  tagline:
    "Keeping The Roof Over Your Head — El Paso's Trusted Roofing & Storm Restoration Experts.",
  logoText: {
    first: "SAVAGELY",
    second: "ROOFING",
    sub: "CO.",
  },

  /* ---------- Contact ---------- */
  phoneNumber: "(915) 346-4037",
  phoneHref: "tel:+19153464037",
  email: "tylerarce31@gmail.com",
  address: "6022 Caprock Court, El Paso, TX 79912",
  city: "El Paso",
  state: "TX",
  licenseNumber: "",
  hours: "Monday–Saturday: 8:00 AM–5:00 PM | Sunday: Closed",
  mapQuery: "6022 Caprock Court, El Paso, TX 79912",

  /* ---------- Theme ---------- */
  theme: {
    primary: "#173B5B",
    accent: "#D97732",
    background: "#FFFFFF",
    soft: "#F2F5F7",
    dark: "#102A43",
  },

  /* ---------- SEO ---------- */
  seo: {
    title: "Savagely Roofing Co. | Roofing & Storm Restoration in El Paso, TX",
    description:
      "Savagely Roofing Co. provides roof inspections, storm and hail damage reports, residential and commercial roof replacement, leak repairs and preventative roof maintenance in El Paso, Horizon City, Socorro, Canutillo and nearby areas.",
    ogImage: "/images/hero-og.jpg",
  },

  /* ---------- Navigation ---------- */
  nav: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Areas", href: "#areas" },
    { label: "FAQ", href: "#faq" },
  ],
  headerCta: {
    label: "Free Roof Inspection",
    href: "#quote",
  },
  topBar: "El Paso, TX | Roofing & Storm Restoration",

  /* ---------- Marquee ---------- */
  marquee: [
    "Roof Replacement",
    "Storm Damage Inspections",
    "Hail Damage Reports",
    "Roof Leak Repair",
    "Preventative Roof Maintenance",
  ],

  /* ---------- Statement ---------- */
  statement: {
    eyebrow: "The Savagely Roofing Co. Difference",
    text: "Your roof is your home's first line of defense. From storm damage inspections and roof replacements to leak repairs and preventative maintenance, get practical roofing solutions designed to help protect what matters most.",
    cta: {
      label: "Get Your Free Damage Report",
      href: "#quote",
    },
  },

  /* ---------- Hero ---------- */
  hero: {
    eyebrow: "El Paso, Texas",
    headline: "Keeping The Roof Over Your Head.",
    sub: "Roofing, storm damage inspections and restoration services for residential and commercial properties throughout El Paso and surrounding communities.",
    image: "/images/hero.webp",
    points: [
      "Free storm and hail damage reports with roof inspections",
      "Residential and commercial roof replacement",
      "Roof leak repair and preventative maintenance",
    ],
    primaryCta: {
      label: "Get Your Free Damage Report",
      href: "#quote",
    },
    formTitle: "Request Your Free Roof Inspection",
    formNote: "Call (915) 346-4037 or submit your inspection request.",
  },

  serviceOptions: [
    "Free Storm & Hail Damage Inspection",
    "Roof Replacement",
    "Shingle Roofing",
    "Tile Roofing",
    "Flat Roofing",
    "Roof Leak Repair",
    "Emergency Roof Restoration",
    "Preventative Roof Maintenance",
    "Storm Protection",
  ],

  /* ---------- Trust bar ---------- */
  trust: [
    {
      icon: "badge-check" as IconName,
      title: "Bonded & Insured in TX",
      text: "As stated in the supplied business information.",
    },
    {
      icon: "award" as IconName,
      title: "5-Year Workmanship Guarantee",
      text: "Workmanship guarantee stated in the supplied business information.",
    },
    {
      icon: "search" as IconName,
      title: "Free Inspections & Damage Reports",
      text: "Request a roof inspection and storm damage report.",
    },
    {
      icon: "users" as IconName,
      title: "Locally Owned",
      text: "Owned by Tyler Arce and Sarahi.",
    },
  ],

  /* ---------- About ---------- */
  about: {
    eyebrow: "About Savagely Roofing Co.",
    title: "Roofing solutions built around protecting your property.",
    text: [
      "Savagely Roofing Co. serves homeowners and property owners in El Paso, Texas, with roofing inspections, roof replacement, storm restoration, leak repairs and preventative maintenance.",
      "Whether you're dealing with storm damage, an unexpected leak or an aging roof, the first step is understanding your roof's condition and the options available for your property.",
    ],
    points: [
      "Residential and commercial roofing",
      "Free storm and hail damage reports",
      "Roof leak repair and restoration",
      "Preventative roof maintenance",
    ],
    image: "/images/crew.webp",
    badge: {
      value: "EL PASO",
      label: "Locally owned roofing company",
    },
    cta: {
      label: "Explore Our Services",
      href: "#services",
    },
  },

  stats,

  /* ---------- Services ---------- */
  servicesIntro: {
    eyebrow: "Our services",
    title: "Roofing protection from inspection to restoration.",
    sub: "Roof inspections, replacement, repairs and maintenance for El Paso properties.",
  },

  services: [
    {
      icon: "cloud-lightning" as IconName,
      title: "Free Storm & Hail Damage Report",
      text: "Get your roof checked for visible storm and hail damage. An inspection can help you understand your roof's condition and possible next steps.",
      image: "/images/svc-storm.webp",
      points: [
        "Free storm damage inspection",
        "Hail damage assessment",
        "Roof condition review",
        "Damage report",
      ],
    },
    {
      icon: "home" as IconName,
      title: "Residential & Commercial Roof Replacement",
      text: "Roof replacement options for residential and commercial properties, with shingle, tile and flat roofing solutions.",
      image: "/images/svc-replacement.webp",
      points: [
        "Residential roof replacement",
        "Commercial roofing",
        "Shingle roofing",
        "Tile and flat roofing",
      ],
    },
    {
      icon: "wrench" as IconName,
      title: "Roof Leak Repair & Emergency Restoration",
      text: "Address roof leaks and storm-related concerns with repair and restoration services focused on protecting your property.",
      image: "/images/svc-commercial.webp",
      points: [
        "Roof leak repairs",
        "Storm-related roof repairs",
        "Emergency restoration requests",
        "Roof condition assessments",
      ],
    },
    {
      icon: "shield" as IconName,
      title: "Preventative Roof Maintenance",
      text: "Keep an eye on your roof's condition with preventative maintenance and practical steps to prepare for changing weather.",
      image: "/images/svc-gutter.webp",
      points: [
        "Preventative roof inspections",
        "Roof condition monitoring",
        "Maintenance recommendations",
        "Storm protection planning",
      ],
    },
  ],

  /* ---------- Insurance ---------- */
  insurance: {
    eyebrow: "Storm damage support",
    title: "After a storm, know what is happening above your head.",
    text: "Hail and strong winds can affect roofing materials in ways that are difficult to identify from the ground. A professional inspection can help document visible concerns and clarify what repairs or restoration may be needed.",
    image: "/images/svc-storm.webp",
    steps: [
      {
        title: "Request your inspection",
        text: "Contact Savagely Roofing Co. to arrange a free storm and hail damage inspection.",
      },
      {
        title: "Review the roof condition",
        text: "Inspect visible roofing concerns and document relevant storm-related findings.",
      },
      {
        title: "Understand your options",
        text: "Discuss suitable repair, replacement or restoration options for your property.",
      },
    ],
    cta: {
      label: "Get Your Free Damage Report",
      href: "#quote",
    },
  },

  /* ---------- Process ---------- */
  processIntro: {
    eyebrow: "How it works",
    title: "A clear process for your next roofing project.",
  },

  process: [
    {
      icon: "calendar" as IconName,
      title: "Get in touch",
      text: "Call or submit a request and tell us about your roof or storm damage concerns.",
    },
    {
      icon: "search" as IconName,
      title: "Inspect your roof",
      text: "Review the roof's condition and identify visible damage or areas that may need attention.",
    },
    {
      icon: "file-text" as IconName,
      title: "Review the findings",
      text: "Discuss the inspection findings and possible repair, replacement or maintenance options.",
    },
    {
      icon: "hammer" as IconName,
      title: "Move forward",
      text: "Proceed with the agreed roofing work and protect your property.",
    },
  ],

  /* ---------- Projects ---------- */
  projectsIntro: {
    eyebrow: "Project showcase",
    title: "See the difference a roof transformation can make.",
    sub: "Demo Showcase — Sample Before & After Images. These are illustrative demo images, not verified Savagely Roofing Co. projects.",
  },

  projects: [
    {
      title: "Residential Roof Replacement",
      location: "Sample Project",
      category: "Demo showcase",
      before: "/images/p1-before.webp",
      after: "/images/p1-after.webp",
    },
    {
      title: "Storm Damage Restoration",
      location: "Sample Project",
      category: "Demo showcase",
      before: "/images/p2-before.webp",
      after: "/images/p2-after.webp",
    },
    {
      title: "Roofing Upgrade",
      location: "Sample Project",
      category: "Demo showcase",
      before: "/images/p3-before.webp",
      after: "/images/p3-after.webp",
    },
  ],

  /* ---------- Warranty + Financing ---------- */
  warranty: {
    eyebrow: "Protect your property",
    title: "A well-maintained roof starts with understanding its condition.",
    text: "Your roof protects the structure and everything inside it. Regular inspections, timely repairs and suitable replacement options can help you make informed decisions about its long-term care.",
    points: [
      "Roof inspections and damage reports",
      "Roof leak repair and restoration",
      "Preventative maintenance and replacement",
    ],
    image: "/images/p1-after.webp",
  },

  financing: {
    eyebrow: "Plan your roofing project",
    big: "TX",
    bigLabel: "El Paso, Texas",
    title: "Start with an inspection and a clear plan.",
    points: [
      "Discuss your property's roofing needs",
      "Review suitable roofing options",
      "Understand the recommended next steps",
    ],
    cta: {
      label: "Request Your Free Inspection",
      href: "#quote",
    },
    note: "Project scope and pricing are determined after reviewing the property.",
  },

  /* ---------- Team ---------- */
  team: {
    eyebrow: "Meet the owners",
    title: "Locally owned by Tyler Arce and Sarahi.",
    members: teamMembers,
  },

  /* ---------- Reviews ---------- */
  rating: "",
  reviewCount: "",
  reviewsIntro: {
    eyebrow: "Our approach",
    title: "Your property's protection starts with the right plan.",
  },
  reviews,

  /* ---------- Quote wizard ---------- */
  quote: {
    eyebrow: "Free roof inspection",
    title: "Tell us what your roof needs.",
    sub: "Share a few details about your property and the roofing service you're looking for. Call (915) 346-4037 or submit an inspection request.",
    bullets: [
      "Request a free storm and hail damage report",
      "Discuss roof leaks or storm damage",
      "Explore roof replacement and maintenance options",
    ],
    bgImage: "/images/p1-after.webp",
    services: [
      "Free Storm & Hail Damage Inspection",
      "Residential Roof Replacement",
      "Commercial Roof Replacement",
      "Shingle Roofing",
      "Tile Roofing",
      "Flat Roofing",
      "Roof Leak Repair",
      "Emergency Roof Restoration",
      "Preventative Roof Maintenance",
    ],

    // Placeholder values for the existing quote component.
    // Replace the price calculator with an inspection-request form
    // before publishing. No real prices have been supplied.
    materials: [
      { label: "Roof Replacement", low: 0, high: 0 },
      { label: "Roof Repair", low: 0, high: 0 },
      { label: "Storm Restoration", low: 0, high: 0 },
      { label: "Roof Maintenance", low: 0, high: 0 },
    ],

    sqft: {
      min: 800,
      max: 6000,
      step: 100,
      default: 2400,
    },
    disclaimer:
      "This is an inspection request, not an instant price estimate. Final project scope and pricing depend on an assessment of the property.",
  },

  /* ---------- Service areas ---------- */
  areasIntro: {
    eyebrow: "Service areas",
    title: "Serving El Paso and nearby communities.",
    sub: "Roofing inspections, replacement, repairs and storm restoration in El Paso and surrounding areas.",
    note: "Not sure if your property is within the service area? Call (915) 346-4037.",
  },

  serviceAreas: [
    "El Paso",
    "West El Paso",
    "Horizon City",
    "Socorro",
    "Canutillo",
    "Las Cruces Area",
    "El Paso County",
  ],

  /* ---------- FAQ ---------- */
  faqsIntro: {
    eyebrow: "FAQ",
    title: "Frequently asked questions.",
  },

  faqs: [
    {
      q: "What areas does Savagely Roofing Co. serve?",
      a: "Savagely Roofing Co. is based in El Paso, Texas. Its listed service areas include El Paso, West El Paso, Horizon City, Socorro, Canutillo and the Las Cruces area.",
    },
    {
      q: "Do you offer free roof inspections?",
      a: "The supplied business information lists free inspections and storm damage reports. Call (915) 346-4037 to arrange an inspection.",
    },
    {
      q: "Can you inspect hail and storm damage?",
      a: "Yes. Free storm and hail damage reports with roof inspections are among the listed services.",
    },
    {
      q: "What types of roofs do you work with?",
      a: "The listed roof replacement services include shingle, tile and flat roofing for residential and commercial properties.",
    },
    {
      q: "Do you repair roof leaks?",
      a: "Roof leak repair and emergency restoration are among the services listed by Savagely Roofing Co.",
    },
    {
      q: "Do you provide preventative roof maintenance?",
      a: "Yes. Preventative roof maintenance and storm protection are among the listed services.",
    },
    {
      q: "What are your business hours?",
      a: "The supplied business information lists Monday through Saturday, 8:00 AM to 5:00 PM, with Sunday closed.",
    },
    {
      q: "How can I schedule a roof inspection?",
      a: "Call (915) 346-4037 or submit an inspection request through this website.",
    },
  ],

  /* ---------- Final CTA ---------- */
  cta: {
    title: "Ready to protect the roof over your head?",
    text: "Get your free damage report and roof inspection from Savagely Roofing Co. in El Paso, TX.",
    primary: {
      label: "Get Your Free Damage Report",
      href: "#quote",
    },
  },

  /* ---------- Footer ---------- */
  footer: {
    year: 2026,
    about:
      "Savagely Roofing Co. provides roof inspections, storm and hail damage reports, residential and commercial roof replacement, leak repairs and preventative roof maintenance in El Paso, Texas and surrounding communities.",
    social,
  },
};

export type Site = typeof site;
