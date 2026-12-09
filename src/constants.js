// ============================================================
//  PORTFOLIO CONSTANTS
//  Edit everything here. No need to touch any other files.
// ============================================================

// -- PERSONAL INFO --------------------------------------------
export const PERSONAL = {
  name: "Ronak Lalwani",
  title: "Freelance React & Next.js Developer",
  tagline: "Web apps with AI for startups. Shopify stores too.",
  email: "ronaklalwani49@gmail.com",
  calendly: "https://calendly.com/ronak-lalwani/30min", // leave empty to hide every "Book a call" button
  domain: "builtbyronak.com",
  available: true, // toggles the green "Available" badge
  photo: "/images/ronak-640.webp", // leave empty to show initials
  initials: "RL",
  description:
    "Freelance developer with 7+ years building React and Next.js apps with AI features, admin panels and multi-tenant platforms for startups, plus Shopify stores and themes. Production work for healthcare, legal and SaaS companies. You work with me directly, no agency layers. Available for freelance and contract work now.",
  footerNote: "Built with React 19 · Deployed on Vercel",
};

// -- SOCIAL LINKS ---------------------------------------------
export const SOCIAL = {
  linkedin: "https://linkedin.com/in/ronak-lalwani",
  twitter: "", // leave empty to hide
};

// -- SERVICES --------------------------------------------------
export const SERVICES = [
  {
    icon: "Sparkles",
    name: "AI Integration",
    short: "Chat and copilot interfaces, streaming responses, document analysis, citations back to the source.",
    description:
      "Wire an LLM into your existing app. Chat and copilot interfaces, streaming responses that render token by token, document analysis, search over your own data. Includes the parts most builds get wrong: citations back to the source, and sensible handling when the model returns something wrong.",
    price: "From $2,000",
    turnaround: "2-4 weeks · scoped upfront",
  },
  {
    icon: "AppWindow",
    name: "Web App / SaaS Development",
    short: "Full web apps in React and Next.js: auth, roles, dashboards and APIs, deployed and documented.",
    flagship: true,
    description:
      "A complete web app in React and Next.js: authentication, roles and permissions, dashboards, and the APIs behind them, deployed and documented so your team can take it over.",
    price: "From $3,000",
    turnaround: "4-8 weeks · scoped upfront",
  },
  {
    icon: "LayoutDashboard",
    name: "Admin Panel Build",
    short: "React and TypeScript. Roles, permissions, data tables, multi-tenant if you need it.",
    description:
      "A full admin dashboard in React and TypeScript. User and role management, permissions, data tables, charts, search and filtering, dark mode. Multi-tenant if you need it. I've built these for platforms serving 500+ organisations.",
    price: "From $2,000",
    turnaround: "3-5 weeks · scoped upfront",
  },
  {
    icon: "Wrench",
    name: "Monthly Retainer",
    short: "Ongoing frontend capacity. Hours agreed upfront so scope stays clear on both sides.",
    description:
      "Ongoing frontend capacity for teams shipping continuously. Bug fixes, new features, and changes without hiring. Hours agreed upfront so scope stays clear on both sides.",
    price: "From $500/mo",
    turnaround: "Rolling monthly · cancel anytime",
  },
  {
    icon: "Store",
    name: "Shopify Store Development",
    short: "New stores built end to end: setup, design, product pages, apps and launch.",
    flagship: true,
    description:
      "A complete Shopify store, built end to end. Store setup, theme design, product and collection pages, navigation, apps, payments and shipping, then launch. I've delivered 15 stores for UK brands from brand identity through to the live site.",
    price: "From $1,800",
    turnaround: "3-5 weeks · scoped upfront",
  },
  {
    icon: "Code2",
    name: "Shopify Theme Development",
    short: "Custom Liquid themes and sections, theme customisation, migrations and speed fixes.",
    description:
      "Custom Liquid themes and sections built to your design, or focused work on the theme you already run. Theme customisation, theme-to-theme migrations, new sections and templates, app integrations, and speed fixes so the storefront loads fast on mobile.",
    price: "From $900",
    turnaround: "2-4 weeks · scoped upfront",
  },
  {
    icon: "Zap",
    name: "Landing Page",
    short: "One focused page. Mobile responsive, contact wired to your inbox, deployed and live.",
    description:
      "A single focused page built to convert. Mobile responsive, contact form wired to your inbox, deployed and live.",
    price: "From $200",
    turnaround: "2-3 days · 1 revision included",
  },
  {
    icon: "Gauge",
    name: "Performance Audit & Fix",
    short: "Lighthouse audit plus hands-on fixes to Core Web Vitals, load speed and mobile.",
    description:
      "Full Lighthouse audit plus hands-on fixes. Core Web Vitals, load speed, mobile performance. A good first project if you want to see how I work before committing to something larger.",
    price: "From $300",
    turnaround: "3-5 days · full report included",
  },
];

// -- WORK EXPERIENCE -------------------------------------------
export const WORK = [
  {
    period: "Apr 2026 to Present",
    company: "Independent",
    title: "Freelance React & Shopify Developer",
    body: "Working directly with startups and brands on React and Next.js web apps, and on Shopify stores.",
    bullets: [
      "Delivered 15 Shopify stores and sites, from brand identity to live store",
      "Custom Liquid sections, landing pages and store speed work",
      "React, Next.js, TypeScript and AI integration work for startups and product teams",
    ],
    tags: ["Shopify", "Liquid", "React", "TypeScript", "AI Integration"],
  },
  {
    period: "Apr 2024 to Mar 2026",
    company: "York IE",
    title: "Senior Frontend Engineer",
    body: "Clients: Laine, MedicalEase and Cyncly. Enterprise-grade React applications across healthcare, AI, and flooring marketplace verticals.",
    bullets: [
      "Architected production-grade Admin Panel for marketing teams using React, TypeScript & MUI",
      "Built Cyncly Homebase, a multi-tenant platform with RBAC, real-time notifications and complex interactive UIs",
      "Developed MedicalEase: cut case review time from roughly 40h to 6h per case",
      "Mentored 2 junior devs; established guild standards that improved onboarding speed by 25%",
    ],
    tags: [
      "React",
      "TypeScript",
      "Next.js",
      "Redux",
      "Tailwind CSS",
      "TanStack Query",
      "AI Workflows",
    ],
  },
  {
    period: "Apr 2023 to Nov 2023",
    company: "FitPeo",
    title: "Senior Web Developer",
    body: "Healthcare Technology Platform. Redesigned multi-portal analytics platform serving 5,000+ medical practices.",
    bullets: [
      "Directed end-to-end redesign of 4 HIPAA-compliant portals; migrated 50k lines of jQuery to React + TypeScript with zero downtime",
      "35% average performance uplift, LCP reduced from 3.8s to 2.5s via code-splitting and CSS inlining",
      "Eliminated 60% of runtime errors by leading TypeScript adoption across monorepo",
    ],
    tags: ["React", "TypeScript", "Next.js", "Redux"],
  },
  {
    period: "Oct 2018 to Jan 2023",
    company: "Clevision Technologies",
    title: "Frontend Developer",
    body: "Core engineering team for the React admin dashboard product line, 2,000+ enterprise deployments.",
    bullets: [
      "Built suite of React admin templates rated 4.8/5.0 across 2,000+ enterprise deployments",
      "Designed 100+ fully typed, documented components with dynamic theming and RBAC",
      "Implemented JWT + RBAC auth flows shared across the template line",
    ],
    tags: ["React", "Next.js", "TypeScript", "Material-UI", "JWT"],
  },
];

// -- PROJECTS --------------------------------------------------
//  image: path to screenshot e.g. '/images/cyncly.png'
//  leave image empty ('') to show the mock UI placeholder
export const PROJECTS = [
  {
    name: "MedicalEase",
    description:
      "AI-powered healthcare litigation platform. AI-generated chronologies, streaming document summaries, and an in-app PDF viewer with annotation panels, running across 2,400+ active cases.",
    metric: "Case review time cut from roughly 40h to 6h per case",
    cover: "/images/projects/Chronology-Timeline.webp",
    coverPosition: "62% 30%",
    role: "Senior Frontend Engineer, York IE",
    tracks: [
      "Case dashboard and case management",
      "AI-generated medical chronology and events timeline",
      "Streaming document summaries",
      "In-app PDF viewer with annotation panels",
      "Billing chronology and billing detail views",
      "Medical records and record detail pages",
    ],
    study: {
      problem:
        "Medical record review is the slowest part of a healthcare litigation case. Teams read through a patient's records by hand to build a chronology of what happened and when, and a single case took roughly 40 hours.",
      built:
        "A web platform where the records go in and a chronology comes out. AI generates the medical chronology and an events timeline, summaries of each document stream in as they are produced, and the original PDF opens beside them with annotation panels so every statement can be checked against its source. Billing chronologies, record detail pages and case management sit around it. It runs across 2,400+ active cases.",
      architecture:
        "A React 18 and TypeScript front end. TanStack Query handles server state, caching and refetching across the case, record and chronology views. AI output is streamed into the page as it is generated rather than waiting for a full response, and the chronology, PDF viewer and annotation panels live in one case workspace.",
      outcome: "Case review time cut from roughly 40 hours to 6 per case, across 2,400+ active cases.",
    },
    image: "",
    carouselImages: [
      "/images/projects/Dashboard.jpg",
      "/images/projects/New-Case.jpg",
      "/images/projects/Preview-Document.jpg",
      "/images/projects/Chronology-Timeline.jpg",
      "/images/projects/Billing-Chronology-Events.jpg",
      "/images/projects/Medical-Record-Detail.jpg",
      "/images/projects/Billing-Chronology.jpg",
      "/images/projects/Medical-Records.jpg",
      "/images/projects/Billing-Detail-View.jpg",
      "/images/projects/Case-Management.jpg",
      "/images/projects/Edit-Case-Details.jpg",
      "/images/projects/Chronology-Detail-View.jpg",
      "/images/projects/Medical-Chronology.jpg",
    ],
    tags: ["React 18", "TypeScript", "TanStack Query", "AI/ML"],
    links: [],
  },
  {
    name: "React Admin Templates",
    description:
      "Enterprise-grade dashboard template suite. 100+ fully typed components, dynamic theming and RBAC, powering 2,000+ production deployments.",
    metric: "4.8/5.0 marketplace rating, 2,000+ deployments",
    cover: "/images/projects/materio-dashboard.webp",
    coverPosition: "30% 40%",
    role: "Frontend Developer, Clevision Technologies",
    tracks: [
      "100+ fully typed, documented components",
      "Dynamic theming",
      "Role-based access control",
      "JWT authentication flows",
      "Dashboards, tables and forms for admin products",
      "Four templates: Vuexy, Materialize, Materio and Sneat",
    ],
    study: {
      problem:
        "Teams starting a new admin product lose weeks to the same groundwork: layout, tables, forms, theming, sign-in and permissions. A template only helps if it is typed, themeable and safe to extend.",
      built:
        "A suite of React admin templates for the Clevision product line: 100+ fully typed, documented components, dynamic theming, role-based access control and JWT auth flows shared across the line. The templates include Vuexy, Materialize, Materio and Sneat, each with a public demo.",
      architecture:
        "React, Next.js, TypeScript and Material-UI. Components are typed end to end and styled through one theming layer, and the RBAC and JWT authentication flows are shared across the template line instead of rebuilt for each one.",
      outcome: "A 4.8/5.0 marketplace rating and 2,000+ deployments.",
    },
    image: "",
    carouselImages: [
      "/images/projects/vuexy-dashboard.png",
      "/images/projects/materio-dashboard.png",
      "/images/projects/matieralize-admin.png",
      "/images/projects/sneat-dashboard.png",
      "/images/projects/templates-1.png",
      "/images/projects/templates-2.png",
      "/images/projects/templates-3.png",
      "/images/projects/templates-4.png",
      "/images/projects/templates-5.png",
      "/images/projects/templates-6.png",
    ],
    tags: ["React", "TypeScript", "Material-UI", "JWT"],
    links: [
      {
        label: "Vuexy",
        url: "https://demos.pixinvent.com/vuexy-nextjs-admin-template/landing/",
      },
      {
        label: "Materialize",
        url: "https://pixinvent.com/materialize-mui-nextjs-admin-template/",
      },
      {
        label: "Materio",
        url: "https://themeselection.com/item/materio-mui-nextjs-admin-template/",
      },
      {
        label: "Sneat",
        url: "https://themeselection.com/item/sneat-mui-react-nextjs-admin-template/",
      },
    ],
  },

  {
    name: "Cyncly Homebase",
    description:
      "Multi-tenant core platform for a flooring marketplace. Enterprise RBAC, plugin registry, and multi-channel notifications across in-app, push and SMS.",
    metric: "Multi-tenant core for 500+ retailers",
    cover: "/images/projects/cyncly/companies-list.webp",
    coverPosition: "30% 30%",
    role: "Senior Frontend Engineer, York IE",
    tracks: [
      "Company switching across tenants",
      "Add user, add role and add location wizards",
      "Role-based access control",
      "Plugin registry and plugin configuration",
      "Multi-channel notifications: in-app, push and SMS",
      "User account management",
    ],
    study: {
      problem:
        "A flooring marketplace needed one core platform for its retailers: each with their own users, roles and locations, all managed from one product, with access that stays inside the right company.",
      built:
        "Homebase, the multi-tenant core. Admins switch between companies, add users, roles and locations through guided wizards, and configure plugins from a registry. Role-based access control decides what each user can see and do, and notifications reach people in-app, by push and by SMS.",
      architecture:
        "React, Next.js and TypeScript with Redux for client state. Access is driven by roles rather than per-screen special cases, plugins are registered centrally and configured per company in JSON, and notification triggers are configured once and delivered across channels.",
      outcome: "A multi-tenant core platform serving 500+ retailers.",
    },
    image: "",
    carouselImages: [
      "/images/projects/cyncly/companies-list.jpg",
      "/images/projects/cyncly/add-user-wizard.png",
      "/images/projects/cyncly/add-role-wizard.png",
      "/images/projects/cyncly/add-locations-wizard.png",
      "/images/projects/cyncly/edit-user-account.png",
      "/images/projects/cyncly/notifications.png",
    ],
    tags: ["React", "Next.js", "TypeScript", "Redux"],
    links: [],
  },
];

// -- ALSO SHIPPED ----------------------------------------------
//  Text-only rows. Work with no usable screenshots, shown as a
//  compact list rather than cards with empty image slots.
export const ALSO_SHIPPED = [
  {
    name: "Healthcare Portal Suite",
    description:
      "4 HIPAA-compliant portals for FitPeo serving 5,000+ medical practices. Migrated 50k lines of legacy jQuery to React and TypeScript with zero downtime.",
    metric: "35% performance uplift, LCP 3.8s to 2.5s",
    tags: ["React", "TypeScript", "Next.js", "HIPAA"],
  },
  {
    name: "Laine",
    description:
      "AI marketing platform. Admin panel for enterprise campaign teams with multimodal AI capabilities and real-time analytics.",
    metric: "Senior Frontend Engineer via York IE: built the campaign admin panel",
    tags: ["React", "TypeScript", "Redux", "AI/ML"],
  },
];

// -- PROCESS ---------------------------------------------------
//  Genuinely sequential, so the numbering carries information.
export const PROCESS = [
  {
    title: "Understand",
    body: "A call and a written brief. What you're shipping, who uses it, and what counts as done.",
    when: "Day 1",
    get: "A written brief we both sign off",
  },
  {
    title: "Scope",
    body: "Fixed price, fixed deliverables, a start and end date. Sent in writing before any work begins.",
    when: "Within 2 days",
    get: "Fixed quote, deliverables and timeline",
  },
  {
    title: "Build",
    body: "Work in your repo, your process. Pull requests that explain themselves, so review never needs a call.",
    when: "Through the project",
    get: "Weekly progress updates and working builds",
  },
  {
    title: "Hand over",
    body: "Tested, documented, and maintainable by your team after I'm gone. No lock-in to me.",
    when: "Final week",
    get: "Docs, a handover walkthrough and your code",
  },
];

// -- NAV LINKS -------------------------------------------------
export const NAV_LINKS = [
  { label: "Work", href: "#projects" },
  { label: "Shopify", href: "#shopify" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#work" },
  { label: "Contact", href: "#contact" },
];

// -- PROOF STATS -----------------------------------------------
//  Shown in the credibility strip under the hero, not in the hero
//  itself. Each one is defensible and traceable to a named project.
export const PROOF_STATS = [
  { value: "2,400+", label: "Active cases" },
  { value: "500+", label: "Retailers" },
  { value: "4", label: "HIPAA portals" },
  { value: "50k", label: "Lines migrated" },
];

// -- MARKETPLACE PROOF -----------------------------------------
//  Public, third-party verifiable. The template products are linked
//  from the React Admin Templates project below.
export const MARKETPLACE = {
  rating: "4.8 / 5.0",
  detail: "across 2,000+ production deployments",
};

// -- SHOPIFY STORES --------------------------------------------
//  Done-for-you Shopify launches. Screenshots are 1280px WebP in
//  public/images/projects/shopify/<slug>/.
export const SHOPIFY_STORES = [
  {
    name: "Cozy Skies",
    blurb: "Outdoor sleep brand launched from scratch: product, brand and Shopify store.",
    summary: "A done-for-you launch for Cozy Skies, a UK outdoor brand built around one hero product, the Solace sleeping bag. Delivered end to end: product sourcing, brand identity, and the Shopify store design and build. The homepage sells one product the way campers weigh it up: a sunset-campsite hero, spec-led benefits, a comparison table against ordinary sleeping bags, use cases from wild camping to motorhomes, reviews, a Trail Stories blog and newsletter sign-up.",
    tags: [
      "Product sourcing",
      "Brand identity",
      "UI design",
      "Shopify"
    ],
    images: [
      "/images/projects/shopify/cozy-skies/cozy-skies-homepage-hero.webp",
      "/images/projects/shopify/cozy-skies/cozy-skies-product-benefits.webp",
      "/images/projects/shopify/cozy-skies/cozy-skies-comparison-table.webp",
      "/images/projects/shopify/cozy-skies/cozy-skies-use-cases.webp",
      "/images/projects/shopify/cozy-skies/cozy-skies-customer-reviews.webp",
      "/images/projects/shopify/cozy-skies/cozy-skies-brand-mission.webp",
      "/images/projects/shopify/cozy-skies/cozy-skies-trail-stories-blog.webp",
      "/images/projects/shopify/cozy-skies/cozy-skies-newsletter-footer.webp"
    ]
  },
  {
    name: "Snatched",
    blurb: "At-home beauty-tech brand: device range, salon-inspired identity and store.",
    summary: "A done-for-you launch for Snatched, a UK beauty brand selling LED, EMS and facial devices for use at home. Delivered end to end: product sourcing, brand identity, and the Shopify store design and build. The store leads with benefits and trust: a 'Lift, Sculpt, Glow' hero, a trust bar, a product grid with pricing and reviews, research-backed stats on facial EMS, explainers on LED, EMS and radio-frequency technology, a Journal of at-home routines and newsletter sign-up.",
    tags: [
      "Product sourcing",
      "Brand identity",
      "UI design",
      "Shopify"
    ],
    images: [
      "/images/projects/shopify/snatched/snatched-homepage-hero.webp",
      "/images/projects/shopify/snatched/snatched-trust-bar.webp",
      "/images/projects/shopify/snatched/snatched-product-grid.webp",
      "/images/projects/shopify/snatched/snatched-why-snatched.webp",
      "/images/projects/shopify/snatched/snatched-customer-reviews.webp",
      "/images/projects/shopify/snatched/snatched-ritual-technology.webp",
      "/images/projects/shopify/snatched/snatched-journal-blog.webp",
      "/images/projects/shopify/snatched/snatched-newsletter-footer.webp"
    ]
  },
  {
    name: "Soluna Wellness",
    blurb: "Premium sauna and cold-plunge brand, designed for high-ticket buying.",
    summary: "A done-for-you launch for Soluna Wellness, a UK brand selling saunas, ice baths and accessories. Delivered end to end: product sourcing, brand identity, and the Shopify store design and build. Because these are considered purchases, the store does the explaining: a full-width hero carousel, spotlights on the Halo outdoor sauna and the cold-plunge ritual, tabbed benefits for performance, health and longevity, collection carousels, customer results, a maintenance FAQ, buying guides in the Journal and newsletter sign-up.",
    tags: [
      "Product sourcing",
      "Brand identity",
      "UI design",
      "Shopify"
    ],
    images: [
      "/images/projects/shopify/soluna/soluna-homepage-hero.webp",
      "/images/projects/shopify/soluna/soluna-sauna-spotlight.webp",
      "/images/projects/shopify/soluna/soluna-cold-plunge-feature.webp",
      "/images/projects/shopify/soluna/soluna-sauna-benefits.webp",
      "/images/projects/shopify/soluna/soluna-benefits-grid.webp",
      "/images/projects/shopify/soluna/soluna-collections.webp",
      "/images/projects/shopify/soluna/soluna-proven-results.webp",
      "/images/projects/shopify/soluna/soluna-faq-support.webp",
      "/images/projects/shopify/soluna/soluna-journal-blog.webp",
      "/images/projects/shopify/soluna/soluna-newsletter-footer.webp"
    ]
  },
  {
    name: "Kovari",
    blurb: "Science-led haircare brand: range, identity and storefront.",
    summary: "A done-for-you launch for Kovari, a London haircare brand with cleanse, nourish and styling ranges. Delivered end to end: product sourcing, brand identity, and the Shopify store design and build. Glassy best-seller cards sit on an editorial hero, followed by product spotlights, a 'haircare by the numbers' stats band, eco-packaging and ingredients messaging, a Shop Haircare range with prices, the Styling Atelier, the Kovari Edit journal and an Insider Updates sign-up.",
    tags: [
      "Product sourcing",
      "Brand identity",
      "UI design",
      "Shopify"
    ],
    images: [
      "/images/projects/shopify/kovari/kovari-homepage-hero.webp",
      "/images/projects/shopify/kovari/kovari-trust-bar-brand.webp",
      "/images/projects/shopify/kovari/kovari-brand-spotlight.webp",
      "/images/projects/shopify/kovari/kovari-cleanse-range-stats.webp",
      "/images/projects/shopify/kovari/kovari-why-skin-eco.webp",
      "/images/projects/shopify/kovari/kovari-shop-haircare-styling.webp",
      "/images/projects/shopify/kovari/kovari-styling-edit-newsletter.webp",
      "/images/projects/shopify/kovari/kovari-reviews-testimonials.webp",
      "/images/projects/shopify/kovari/kovari-footer.webp"
    ]
  },
  {
    name: "Dear Glow",
    blurb: "Everyday beauty tools brand: brushes, sponges and organisers.",
    summary: "A done-for-you launch for Dear Glow, a skin and beauty brand selling makeup brushes, blending sponges and beauty storage. Delivered end to end: product sourcing, brand identity, and the Shopify store design and build. Product-led sections carry the store: a best-seller card for the 14-piece brush set, an 'Organised' feature for beauty storage, the Dear Glow difference, the Dear Glow Edit categories and journal, reviews and a 'Stay in the Glow' sign-up.",
    tags: [
      "Product sourcing",
      "Brand identity",
      "UI design",
      "Shopify"
    ],
    images: [
      "/images/projects/shopify/dear-glow/dear-glow-homepage-hero.webp",
      "/images/projects/shopify/dear-glow/dear-glow-organised.webp",
      "/images/projects/shopify/dear-glow/dear-glow-difference.webp",
      "/images/projects/shopify/dear-glow/dear-glow-edit-newsletter.webp",
      "/images/projects/shopify/dear-glow/dear-glow-makeup-simple.webp",
      "/images/projects/shopify/dear-glow/dear-glow-reviews.webp",
      "/images/projects/shopify/dear-glow/dear-glow-footer.webp"
    ]
  },
  {
    name: "Elqorin",
    blurb: "Home sauna and cold-plunge brand with contrast-therapy bundles.",
    summary: "A done-for-you launch for Elqorin, a UK recovery brand selling home saunas, cold plunges and heat-plus-cold contrast bundles. Delivered end to end: product sourcing, brand identity, and the Shopify store design and build. It tells a problem-to-solution story, then presents three priced paths (Saunas, Cold Plunges and Heat + Cold), the delivery, warranty and returns standard, accessories, an FAQ on electrics, space and installation, and a direct line to an expert.",
    tags: [
      "Product sourcing",
      "Brand identity",
      "UI design",
      "Shopify"
    ],
    images: [
      "/images/projects/shopify/elqorin/elqorin-homepage-hero.webp",
      "/images/projects/shopify/elqorin/elqorin-problem-reality.webp",
      "/images/projects/shopify/elqorin/elqorin-solution.webp",
      "/images/projects/shopify/elqorin/elqorin-collections.webp",
      "/images/projects/shopify/elqorin/elqorin-standard-stories.webp",
      "/images/projects/shopify/elqorin/elqorin-accessories.webp",
      "/images/projects/shopify/elqorin/elqorin-faq.webp",
      "/images/projects/shopify/elqorin/elqorin-footer.webp"
    ]
  },
  {
    name: "Consent in Practice",
    blurb: "Brand and Shopify site for a UK consent and safeguarding training consultancy.",
    summary: "Consent in Practice is a UK consultancy that trains organisations on consent, safeguarding and digital harm. Delivered end to end: brand identity and the Shopify site design and build. The site walks buyers from the problem to the business case and return on prevention, through five programmes from a 90-minute workshop to an annual partnership, the research-led methodology, case studies and founder Holly Kent's story, with consultation calls to action throughout.",
    tags: [
      "Brand identity",
      "UI design",
      "Shopify",
      "Lead generation"
    ],
    images: [
      "/images/projects/shopify/consent-in-practice/consent-homepage-hero.webp",
      "/images/projects/shopify/consent-in-practice/consent-problems-prevent.webp",
      "/images/projects/shopify/consent-in-practice/consent-who-we-help.webp",
      "/images/projects/shopify/consent-in-practice/consent-business-case.webp",
      "/images/projects/shopify/consent-in-practice/consent-return-on-prevention.webp",
      "/images/projects/shopify/consent-in-practice/consent-meet-holly.webp",
      "/images/projects/shopify/consent-in-practice/consent-programmes.webp",
      "/images/projects/shopify/consent-in-practice/consent-methodology-stats.webp",
      "/images/projects/shopify/consent-in-practice/consent-case-studies.webp",
      "/images/projects/shopify/consent-in-practice/consent-faq.webp",
      "/images/projects/shopify/consent-in-practice/consent-founder-story.webp",
      "/images/projects/shopify/consent-in-practice/consent-mission-approach.webp",
      "/images/projects/shopify/consent-in-practice/consent-about-mission.webp",
      "/images/projects/shopify/consent-in-practice/consent-footer.webp"
    ]
  },
  {
    name: "PJ Soul",
    blurb: "Matching family pyjama brand, launched for Christmas.",
    summary: "A done-for-you launch for PJ Soul, a family sleepwear brand selling matching Christmas pyjama sets. Delivered end to end: product sourcing, brand identity, and the Shopify store design and build. The store is built around the gifting season: a 'Christmas Starts Here' hero, a collection grid with Luxe, Sale and Premium badges, Christmas cards for one-at-a-time gifting, signature pyjama features, reviews, gift guides in the journal, a sale countdown and the Cosy Club loyalty programme.",
    tags: [
      "Product sourcing",
      "Brand identity",
      "UI design",
      "Shopify"
    ],
    images: [
      "/images/projects/shopify/pj-soul/pj-soul-homepage-hero.webp",
      "/images/projects/shopify/pj-soul/pj-soul-christmas-collection.webp",
      "/images/projects/shopify/pj-soul/pj-soul-product-grid.webp",
      "/images/projects/shopify/pj-soul/pj-soul-christmas-cards.webp",
      "/images/projects/shopify/pj-soul/pj-soul-signature-pjs.webp",
      "/images/projects/shopify/pj-soul/pj-soul-comfort-home.webp",
      "/images/projects/shopify/pj-soul/pj-soul-reviews.webp",
      "/images/projects/shopify/pj-soul/pj-soul-journal.webp",
      "/images/projects/shopify/pj-soul/pj-soul-sale-loyalty.webp",
      "/images/projects/shopify/pj-soul/pj-soul-footer.webp"
    ]
  },
  {
    name: "Milo & Mae",
    blurb: "Parenting brand built around one smart product, the SmartTemp thermos.",
    summary: "A done-for-you launch for Milo & Mae, a parenting brand built around the SmartTemp thermos, which shows the water temperature on its lid for feeds on the go. Delivered end to end: product sourcing, brand identity, and the Shopify store design and build. The pages follow a parent's day: an oversized SMART TEMP hero, 'Ready when you are' use cases for days out, parent reviews, Helpful Reads feeding guides, support cards for FAQs and contact, and a newsletter offer.",
    tags: [
      "Product sourcing",
      "Brand identity",
      "UI design",
      "Shopify"
    ],
    images: [
      "/images/projects/shopify/milo-and-mae/milo-mae-homepage-hero.webp",
      "/images/projects/shopify/milo-and-mae/milo-mae-trust-bar-mission.webp",
      "/images/projects/shopify/milo-and-mae/milo-mae-use-cases-product.webp",
      "/images/projects/shopify/milo-and-mae/milo-mae-reviews.webp",
      "/images/projects/shopify/milo-and-mae/milo-mae-blog.webp",
      "/images/projects/shopify/milo-and-mae/milo-mae-journal-newsletter.webp",
      "/images/projects/shopify/milo-and-mae/milo-mae-support.webp",
      "/images/projects/shopify/milo-and-mae/milo-mae-footer.webp"
    ]
  },
  {
    name: "Fig & Mouse",
    blurb: "Design-led dog walking accessories: product, brand and store.",
    summary: "A done-for-you launch for Fig & Mouse, a pet brand selling printed harnesses, leashes, poop-bag holders and bundled walk sets. Delivered end to end: product sourcing, brand identity, and the Shopify store design and build. A 'Walk with purpose' hero leads into shop-the-essentials collections, the comfort research behind the harness design, brand values, pet-parent reviews, a Giving Back section supporting the Pug Nation LA rescue, a journal and newsletter sign-up.",
    tags: [
      "Product sourcing",
      "Brand identity",
      "UI design",
      "Shopify"
    ],
    images: [
      "/images/projects/shopify/fig-and-mouse/fig-mouse-homepage-hero.webp",
      "/images/projects/shopify/fig-and-mouse/fig-mouse-shop-essentials.webp",
      "/images/projects/shopify/fig-and-mouse/fig-mouse-comfort-design.webp",
      "/images/projects/shopify/fig-and-mouse/fig-mouse-values.webp",
      "/images/projects/shopify/fig-and-mouse/fig-mouse-reviews.webp",
      "/images/projects/shopify/fig-and-mouse/fig-mouse-giving-back.webp",
      "/images/projects/shopify/fig-and-mouse/fig-mouse-journal.webp",
      "/images/projects/shopify/fig-and-mouse/fig-mouse-footer.webp"
    ]
  },
  {
    name: "Albies",
    blurb: "Dog walking and visibility gear brand: products, brand and store.",
    summary: "A done-for-you launch for Albies Pet Supplies, a dog gear brand selling LED harnesses, collars and leads. Delivered end to end: product sourcing, brand identity, and the Shopify store design and build. The range is organised around three needs, Control, Freedom and Safety, supported by research-led trust stats, an Everyday Essentials carousel, reviews, the brand and shelter-support story, a Dog Walking Edit journal and delivery and support perks with newsletter sign-up.",
    tags: [
      "Product sourcing",
      "Brand identity",
      "UI design",
      "Shopify"
    ],
    images: [
      "/images/projects/shopify/albies/albies-homepage-hero.webp",
      "/images/projects/shopify/albies/albies-trust-stats.webp",
      "/images/projects/shopify/albies/albies-pillars.webp",
      "/images/projects/shopify/albies/albies-everyday-essentials.webp",
      "/images/projects/shopify/albies/albies-reviews-story.webp",
      "/images/projects/shopify/albies/albies-our-story.webp",
      "/images/projects/shopify/albies/albies-journal.webp",
      "/images/projects/shopify/albies/albies-perks-newsletter.webp",
      "/images/projects/shopify/albies/albies-footer.webp"
    ]
  },
  {
    name: "Scented Drive",
    blurb: "Car fragrance brand built around an automatic vent diffuser.",
    summary: "A done-for-you launch for ScentedDrive, a UK car fragrance brand selling an automatic vent diffuser with refillable scents. Delivered end to end: product sourcing, brand identity, and the Shopify store design and build. A 'Freshness that drives with you' hero leads into product features, six scents from Lavender to White Tea, a three-step installation guide, refills, an FAQ on charging and usage, customer photo reviews, a journal and newsletter sign-up.",
    tags: [
      "Product sourcing",
      "Brand identity",
      "UI design",
      "Shopify"
    ],
    images: [
      "/images/projects/shopify/scented-drive/scented-drive-homepage-hero.webp",
      "/images/projects/shopify/scented-drive/scented-drive-product-features.webp",
      "/images/projects/shopify/scented-drive/scented-drive-scents.webp",
      "/images/projects/shopify/scented-drive/scented-drive-installation.webp",
      "/images/projects/shopify/scented-drive/scented-drive-fragrances-faq.webp",
      "/images/projects/shopify/scented-drive/scented-drive-faq.webp",
      "/images/projects/shopify/scented-drive/scented-drive-reviews.webp",
      "/images/projects/shopify/scented-drive/scented-drive-customer-photos.webp",
      "/images/projects/shopify/scented-drive/scented-drive-journal.webp",
      "/images/projects/shopify/scented-drive/scented-drive-newsletter-footer.webp"
    ]
  },
  {
    name: "Oryn Wellness",
    blurb: "Sauna and recovery brand, designed around the home ritual.",
    summary: "A done-for-you launch for Oryn Wellness, a UK brand selling saunas, ice baths and recovery accessories. Delivered end to end: product sourcing, brand identity, and the Shopify store design and build. A 'Reset, at your own pace' hero carousel opens onto ice bath, sauna and accessory categories, session guidance on temperature, duration and sizing, a setup-and-care FAQ, a 'Designed Around Your Ritual' carousel featuring the Arca sauna and Fjord cold plunge, the Oryn Journal and a founder note.",
    tags: [
      "Product sourcing",
      "Brand identity",
      "UI design",
      "Shopify"
    ],
    images: [
      "/images/projects/shopify/oryn-wellness/oryn-homepage-hero.webp",
      "/images/projects/shopify/oryn-wellness/oryn-categories-impact.webp",
      "/images/projects/shopify/oryn-wellness/oryn-wellbeing-stats.webp",
      "/images/projects/shopify/oryn-wellness/oryn-faq.webp",
      "/images/projects/shopify/oryn-wellness/oryn-ritual-products.webp",
      "/images/projects/shopify/oryn-wellness/oryn-journal.webp",
      "/images/projects/shopify/oryn-wellness/oryn-journal-footer.webp"
    ]
  },
  {
    name: "Elevate Her",
    blurb: "Women's supplement brand: range, identity and store.",
    summary: "A done-for-you launch for Elevate Her Supplements, a women's health brand selling vitamins, collagen, gut-health and menopause support. Delivered end to end: product sourcing, brand identity, and the Shopify store design and build. Ingredient education leads (B12, magnesium, D3, omega, probiotics and collagen), followed by customer favourites such as GI-Balance+ and MenoEase, the 'Shine From Within' mission, collections, a founder story rooted in one woman's postnatal journey, a journal and newsletter sign-up.",
    tags: [
      "Product sourcing",
      "Brand identity",
      "UI design",
      "Shopify"
    ],
    images: [
      "/images/projects/shopify/elevate-her/elevate-her-homepage-hero.webp",
      "/images/projects/shopify/elevate-her/elevate-her-ingredients.webp",
      "/images/projects/shopify/elevate-her/elevate-her-bestsellers.webp",
      "/images/projects/shopify/elevate-her/elevate-her-mission.webp",
      "/images/projects/shopify/elevate-her/elevate-her-collections.webp",
      "/images/projects/shopify/elevate-her/elevate-her-founder.webp",
      "/images/projects/shopify/elevate-her/elevate-her-journal.webp",
      "/images/projects/shopify/elevate-her/elevate-her-newsletter-footer.webp"
    ]
  },
  {
    name: "Avor Wellness",
    blurb: "Home sauna and portable ice bath brand for UK buyers.",
    summary: "A done-for-you launch for Avor Wellness, a UK home recovery brand selling infrared saunas and portable ice baths. Delivered end to end: product sourcing, brand identity, and the Shopify store design and build. A 'Your Space to Unwind' hero with a returns, delivery and quality trust bar leads into infrared research stats, priced products (the Flow ice bath and the Halo and Haven saunas), sauna benefits, reviews, an FAQ on heating, maintenance and running costs, a journal and a Talk to an Expert route.",
    tags: [
      "Product sourcing",
      "Brand identity",
      "UI design",
      "Shopify"
    ],
    images: [
      "/images/projects/shopify/avor-wellness/avor-homepage-hero.webp",
      "/images/projects/shopify/avor-wellness/avor-science-reset.webp",
      "/images/projects/shopify/avor-wellness/avor-products.webp",
      "/images/projects/shopify/avor-wellness/avor-benefits.webp",
      "/images/projects/shopify/avor-wellness/avor-reviews.webp",
      "/images/projects/shopify/avor-wellness/avor-faq.webp",
      "/images/projects/shopify/avor-wellness/avor-journal.webp",
      "/images/projects/shopify/avor-wellness/avor-journal-footer.webp"
    ]
  }
];

// -- STUDIO BUILDS (SIDE C) ------------------------------------
//  Websites, products and mobile apps I designed and built.
//  Most are concept builds with no client, and say so.
//  Screenshots are 1280px WebP (plus an -800 sibling) in
//  public/images/projects/<slug>/. images: [file, caption]; the
//  first one is the cover.
const CONCEPT_ROLE = "Concept build, no client";
export const STUDIO_BUILDS = [
  {
    slug: "paddock",
    name: "Paddock",
    sector: "Car consultancy concept",
    blurb: "Scroll-driven 4K video website for a premium car buying consultancy.",
    summary: "Paddock is a concept website for a car buying consultancy: the kind of firm that sources, inspects and imports cars for buyers who would rather not gamble. Designed and built as a concept, with no client. The hero plays 4K footage inside a steering wheel that opens into a full-screen reel as you scroll. Below it sit count-up stats, a full-screen numbered services slider, a sticky services section where the footage changes as you read, and a full-screen statement section. Graphite palette with a cognac accent, hand-coded as a single page with GSAP ScrollTrigger and Lenis smooth scrolling.",
    problem: "A consultancy advising on five- and six-figure cars has to look as considered as the cars. A template site with stock photos and a contact form reads like a dealer, not an advisor.",
    outcome: "Live as a reference for automotive, luxury and other video-led brand sites.",
    role: CONCEPT_ROLE,
    live: "https://paddock.thehive-digital.com",
    tags: ["HTML, CSS & JS", "GSAP ScrollTrigger", "Lenis", "4K video"],
    tracks: [
      "Steering-wheel hero playing 4K footage",
      "Full-screen reel that opens on scroll",
      "Count-up stats",
      "Numbered services slider with keyboard and swipe",
      "Sticky services section with changing footage",
      "Full-screen statement section and mobile menu",
    ],
    images: [
      ["/images/projects/paddock/paddock-hero-wheel.webp", "Hero with 4K footage inside a steering wheel"],
      ["/images/projects/paddock/paddock-hero-reel.webp", "Hero opened into a full-screen reel"],
      ["/images/projects/paddock/paddock-stats.webp", "Count-up stats"],
      ["/images/projects/paddock/paddock-services-slider.webp", "Numbered services slider"],
      ["/images/projects/paddock/paddock-what-we-offer.webp", "Services with a sticky video"],
      ["/images/projects/paddock/paddock-principles.webp", "Principles"],
      ["/images/projects/paddock/paddock-marques.webp", "Marques strip"],
      ["/images/projects/paddock/paddock-showcase.webp", "Full-screen statement over video"],
      ["/images/projects/paddock/paddock-contact.webp", "Contact and footer"],
    ],
  },
  {
    slug: "signalroom",
    name: "Signalroom",
    sector: "AI feedback SaaS concept",
    blurb: "Marketing site for an AI customer feedback product, built as a concept SaaS launch.",
    summary: "Signalroom is a made-up AI product for customer feedback, and this is its launch site: a concept I built to show what a funded SaaS brand site can look like. Reviews, support tickets, social posts and app store comments flow into a live hero feed, an interactive signal graph links seven channels to one checkout issue, and a dashboard preview shows issues ranked by impact. Built as a React app with Tailwind, shadcn/ui and Motion, with every line of copy in one content file so the brand can be changed fast.",
    problem: "An early product rarely has a dashboard worth demoing or customers worth quoting. The site has to explain the product, show it working and earn a demo request before anyone signs in.",
    outcome: "Live as a reference for SaaS, AI and B2B product launch sites.",
    role: CONCEPT_ROLE,
    live: "https://signalroom.thehive-digital.com",
    tags: ["React 19 & TypeScript", "Tailwind CSS v4", "shadcn/ui", "Motion"],
    tracks: [
      "Live hero feed of customer issues",
      "Interactive signal graph across seven channels",
      "Dashboard preview with issue counts and trends",
      "Four-step how it works section",
      "Demo form with toast feedback",
      "All copy in one content file",
    ],
    images: [
      ["/images/projects/signalroom/signalroom-hero.webp", "Hero with a live issue feed"],
      ["/images/projects/signalroom/signalroom-problem.webp", "Feedback without and with Signalroom"],
      ["/images/projects/signalroom/signalroom-graph.webp", "Signal graph"],
      ["/images/projects/signalroom/signalroom-how-it-works.webp", "How it works"],
      ["/images/projects/signalroom/signalroom-channels.webp", "Channels grid"],
      ["/images/projects/signalroom/signalroom-platform.webp", "Dashboard preview"],
      ["/images/projects/signalroom/signalroom-demo-cta.webp", "Demo request"],
    ],
  },
  {
    slug: "solcomb-solar",
    name: "Solcomb Solar",
    sector: "Home solar concept",
    blurb: "Website and savings tools for a home solar installer, built as a concept brand.",
    summary: "Solcomb Solar is a made-up US home solar and battery installer, and this is its full website: a concept I built to show what a lead-generating site for a home services company can look like. Visitors get a 60-second savings calculator, a roof designer, a loan calculator that compares the payment with their bill, nine sample projects on a filterable hex map of the US, and a five-step booking form. Every number on the site comes from one tested calculation library, so the savings, payments and project figures always agree. Built as a React app with Tailwind, shadcn/ui and Motion.",
    problem: "Solar is a big, unfamiliar purchase. Most installer sites hide the price behind a form, so visitors leave to compare elsewhere. The site has to show savings, payments and real-looking installs up front, and still turn that interest into a booked roof check.",
    outcome: "Live as a reference for solar, home services and trades websites.",
    role: CONCEPT_ROLE,
    live: "https://solcomb.thehive-digital.com",
    tags: ["React 19 & TypeScript", "Tailwind CSS v4", "shadcn/ui", "Motion", "Recharts"],
    tracks: [
      "Savings calculator with a break-even chart and shareable link",
      "Roof designer",
      "Loan calculator with a 25-year cost chart",
      "Nine sample projects on a hex map of the US",
      "Before and after bill slider",
      "Five-step booking form that keeps its place on refresh",
    ],
    images: [
      ["/images/projects/solcomb-solar/solcomb-hero.webp", "Home page hero"],
      ["/images/projects/solcomb-solar/solcomb-projects.webp", "Projects on a hex map of the US"],
      ["/images/projects/solcomb-solar/solcomb-bill.webp", "Before and after bill slider"],
      ["/images/projects/solcomb-solar/solcomb-financing.webp", "Loan calculator"],
      ["/images/projects/solcomb-solar/solcomb-roof-designer.webp", "Roof designer"],
      ["/images/projects/solcomb-solar/solcomb-savings.webp", "Savings calculator"],
      ["/images/projects/solcomb-solar/solcomb-team.webp", "Team"],
    ],
  },
  {
    slug: "intake",
    name: "Intake",
    sector: "Clinic check-in concept",
    blurb: "Patient check-in and a live triaged queue for clinics, built as a concept product.",
    summary: "Intake is a concept product I built to show what a modern clinic check-in can look like. Patients fill a five-step form on their phone covering their details, visit reason, symptoms and pain, allergies and medications, and insurance. Every check-in is triaged Urgent, Soon or Routine with the reasons shown, and lands in a live queue at the front desk with a full patient panel. Clinic staff also get a patient directory, a form builder with a printable QR check-in link, 14-day analytics and editable triage rules. Patients can only submit; only signed-in clinic staff can read the queue. Built with Next.js, TypeScript, Tailwind, shadcn/ui and Supabase, with fake patient data only.",
    problem: "In most clinics patients fill a clipboard, wait, and get called in arrival order. Staff only learn who is unwell, allergic or uninsured when the paper reaches them. A check-in has to be quick on a phone, and the desk needs the important details sorted before the patient sits down.",
    outcome: "Live as a reference for clinic, healthcare and booking products.",
    role: CONCEPT_ROLE,
    live: "https://intake.thehive-digital.com",
    tags: ["Next.js & TypeScript", "Tailwind CSS v4", "shadcn/ui", "Supabase Realtime", "Row-level security"],
    tracks: [
      "Five-step mobile check-in form",
      "Triage rules: Urgent, Soon or Routine, with reasons",
      "Live front-desk queue with a patient panel",
      "Form builder with a printable QR code",
      "Analytics on check-ins, wait times and symptoms",
      "Supabase sign-in, realtime and row-level security",
    ],
    images: [
      ["/images/projects/intake/intake-dashboard.webp", "Clinic dashboard with the live queue"],
      ["/images/projects/intake/intake-form.webp", "Patient check-in on a phone"],
      ["/images/projects/intake/intake-checkin-live.webp", "New urgent check-in in the queue"],
      ["/images/projects/intake/intake-analytics.webp", "Analytics"],
      ["/images/projects/intake/intake-forms-page.webp", "Forms and the QR check-in link"],
      ["/images/projects/intake/intake-landing.webp", "Landing page"],
    ],
  },
  {
    slug: "corvane",
    name: "Corvane Coachworks",
    sector: "Coachbuilder concept",
    blurb: "Scroll-driven brand site for a made-up coachbuilding studio.",
    summary: "Corvane Coachworks is a made-up studio that builds one-off cars, and this is its brand site: a concept I built to show what a premium automotive site can feel like. A scroll-scrubbed hero, a three-step process carousel, a statement that reveals word by word, a sticky services section where the photography changes with each discipline, and a full-screen closing statement. New name, logo and copy, dark studio car photography throughout, in a graphite palette with a copper accent.",
    problem: "People commissioning a one-off car rarely fill in a form on a whim. The site has to feel as considered as the cars, explain the process and make a first conversation feel safe.",
    outcome: "Live as a reference for automotive, luxury and other motion-led brand sites.",
    role: CONCEPT_ROLE,
    live: "https://corvane.thehive-digital.com",
    tags: ["Next.js", "Scroll-scrubbed video", "GSAP", "Car photography"],
    tracks: [
      "Hero where scrolling scrubs a studio film",
      "Three-step process carousel: Brief, Design, Finish",
      "Statement that reveals word by word",
      "Sticky services section with changing photography",
      "New wordmark, monogram and copy",
      "Full-screen closing statement",
    ],
    images: [
      ["/images/projects/corvane/corvane-hero.webp", "Hero"],
      ["/images/projects/corvane/corvane-process.webp", "Process introduction"],
      ["/images/projects/corvane/corvane-brief.webp", "Process carousel, the Brief step"],
      ["/images/projects/corvane/corvane-statement.webp", "Statement revealed word by word"],
      ["/images/projects/corvane/corvane-wheels.webp", "Services, Wheels"],
      ["/images/projects/corvane/corvane-lighting.webp", "Services, Lighting"],
      ["/images/projects/corvane/corvane-stops-here.webp", "Closing statement"],
      ["/images/projects/corvane/corvane-commissions.webp", "Recent commissions"],
    ],
  },
  {
    slug: "aulden",
    name: "Aulden Studio",
    sector: "Interior studio concept",
    blurb: "Calm, image-led site for a made-up interior design and architecture studio.",
    summary: "Aulden Studio is a made-up London practice for interiors, architecture and renovation, and this is its 13-page site: a concept I built to show what a premium studio site can feel like. A full-bleed hero, a word-by-word studio statement, a four-step process, a projects index with seven case-study pages, the team, FAQs and a contact page. New name, logo, copy and photography throughout, in warm stone and oak tones.",
    problem: "People hiring an interior designer judge the studio by its pictures and its tone long before they get in touch. The site has to feel as calm and considered as the rooms, show real depth of work and make a first conversation easy.",
    outcome: "Live as a reference for interior designers, architects and other design-led studios.",
    role: CONCEPT_ROLE,
    live: "https://aulden.thehive-digital.com",
    tags: ["Framer", "13 pages", "Scroll animation", "Custom photography"],
    tracks: [
      "Full-bleed hero",
      "Studio statement that reveals word by word",
      "Four-step process with isometric room renders",
      "Projects index and seven case-study pages",
      "About, team, FAQ and contact pages",
      "New name, logo, copy and photography",
    ],
    images: [
      ["/images/projects/aulden/aulden-hero.webp", "Hero"],
      ["/images/projects/aulden/aulden-intro.webp", "Studio statement"],
      ["/images/projects/aulden/aulden-process.webp", "Four-step process"],
      ["/images/projects/aulden/aulden-projects.webp", "Projects index"],
      ["/images/projects/aulden/aulden-project.webp", "Case study, Axis Works"],
      ["/images/projects/aulden/aulden-about.webp", "About"],
      ["/images/projects/aulden/aulden-team.webp", "Team"],
      ["/images/projects/aulden/aulden-contact.webp", "Contact"],
    ],
  },
  {
    slug: "soluna-app",
    name: "Soluna Wellness app",
    sector: "Shopify shopping app",
    blurb: "iOS and Android shopping app for a premium sauna and ice bath brand.",
    summary: "A shopping app for Soluna Wellness, the UK sauna and ice bath brand, whose Shopify store is on Side B. The app reads the catalogue straight from Shopify through the Storefront API, so products, prices, collections and Journal articles stay in step with the store, with no separate backend to run. Customers browse by category, filter and sort, search, open full product pages with a photo gallery, colourways and quantity, add to a bag, and read buying guides. Built with React Native and Expo for iOS and Android from one codebase. Product photos show as placeholders until the store's photography is uploaded.",
    problem: "A sauna is a considered purchase. Buyers compare models, read guides and return several times. An app keeps the brand on their phone between visits, but it must never drift from the store's prices and stock.",
    outcome: "Pre-launch. Built against the brand's Shopify catalogue; Shopify checkout in the app and app-store release are the next steps.",
    role: "Design and build",
    live: "",
    demo: { src: "/videos/soluna-app-demo.mp4", poster: "/videos/soluna-app-demo-poster.jpg", width: 576, height: 1248, duration: "1:05" },
    tags: ["React Native & Expo", "iOS & Android", "Shopify Storefront API", "TypeScript"],
    tracks: [
      "Home, shop, collection and search screens",
      "Product pages with gallery, colourways and quantity",
      "Bag, Journal, account, contact and policy screens",
      "Live catalogue from the Shopify Storefront API",
      "Filter and sort sheets",
      "One codebase for iOS and Android",
    ],
    images: [
      ["/images/projects/soluna-app/soluna-app-shop.webp", "Home, shop and product screens"],
      ["/images/projects/soluna-app/soluna-app-product.webp", "Product features, search and Journal"],
    ],
  },
  {
    slug: "karak-lane",
    name: "Karak Lane",
    sector: "Café ordering app concept",
    blurb: "Order-ahead app for a karak tea café chain, built as a concept product.",
    summary: "Karak Lane is a made-up Dubai karak café chain, and this is its ordering app: a concept I built to show what a café or quick-service brand can put in its customers' hands. Customers pick a branch, browse the menu, choose size, sugar and add-ons, and pay through a demo sheet with Apple Pay, card or pay at the counter. Orders can be walk-in or car pickup with a time slot, and a live tracker moves from received to collected, with a lock-screen preview. A stamp card, tier progress and offers bring people back, and a kitchen board lets staff move orders along by branch. Built with React Native and Expo for iOS and Android, with demo data and payments only.",
    problem: "Karak cafés are busiest in short morning and evening rushes. Customers who see a queue drive on. An ordering app has to be faster than the queue, remember their usual, and give them a reason to come back.",
    outcome: "A working reference for café, restaurant and quick-service ordering apps.",
    role: CONCEPT_ROLE,
    live: "",
    tags: ["React Native & Expo", "iOS & Android", "Expo Router", "TypeScript"],
    tracks: [
      "Branch picker with distance and wait times",
      "Menu with size, sugar and add-on options",
      "Bag with walk-in or car pickup and time slots",
      "Demo payment sheet: Apple Pay, card or counter",
      "Live order tracker with a lock-screen preview",
      "Stamp card, tiers, offers and a kitchen board",
    ],
    images: [
      ["/images/projects/karak-lane/karak-lane-ordering.webp", "Home, item options and bag"],
      ["/images/projects/karak-lane/karak-lane-checkout.webp", "Payment, order tracker and rewards"],
      ["/images/projects/karak-lane/karak-lane-branches.webp", "Branches, menu and past orders"],
    ],
  },
  {
    slug: "11labs-app",
    name: "11Labs app",
    sector: "Light therapy shopping app",
    blurb: "iOS and Android app for a UK light therapy and skincare brand, tuned by wavelength.",
    summary: "A shopping and ritual app for 11Labs, the UK red light therapy and skincare brand. One value, the light's wavelength from 633 to 940nm, lights the whole app: customers pick what they want to support, the dial tunes to it, and the products that run that wavelength come forward. Past 780nm the light is invisible, so the screen goes dark and the phone gives a pulse instead. The app carries the brand's real catalogue, prices and photos from its Shopify store, a guided four-step ritual timer that survives a locked phone, a science section, saved items, orders and a bag. Built with React Native and Expo for iOS and Android.",
    problem: "Light therapy products are sold by wavelength, and most shoppers do not know what 633nm or 850nm does for them. A product grid does not explain it. The app had to start from the outcome a customer wants and turn the science into something they can see and feel.",
    outcome: "Pre-launch. Built on the brand's real catalogue of 26 products; Shopify checkout, customer accounts and app-store release are the next steps.",
    role: "Design and build",
    live: "",
    demo: { src: "/videos/11labs-app-demo.mp4", poster: "/videos/11labs-app-demo-poster.jpg", width: 720, height: 1560, duration: "2:01" },
    tags: ["React Native & Expo", "iOS & Android", "Skia", "Reanimated", "Shopify", "TypeScript"],
    tracks: [
      "Wavelength dial from 633 to 940nm that drives every screen",
      "Outcome picker that re-sorts the matching products",
      "Shop with sort, filters and search",
      "Product pages with gallery, variants and a sticky buy bar",
      "Four-step ritual timer with haptics, reminders and streaks",
      "Catalogue, prices and photos synced from Shopify",
    ],
    images: [
      ["/images/projects/11labs-app/11labs-app-home.webp", "Home, outcome picker and matched products"],
      ["/images/projects/11labs-app/11labs-app-tune.webp", "Wavelength dial, shop and product page"],
      ["/images/projects/11labs-app/11labs-app-ritual.webp", "Ritual timer, science and account"],
    ],
  },
  {
    slug: "brixx-app",
    name: "Brixx Marketing app",
    sector: "Agency client portal app",
    blurb: "One app for a UK ads agency: prospects, a client portal and the team's admin console.",
    summary: "An app for Brixx Marketing, the UK social ads and lead generation agency for local businesses. One install has three doors. Discover shows a prospect the free 30-day offer, published results and FAQs, and books an assessment call. The client portal shows each business its enquiries, customers won, ad spend, campaigns, leads, reports, advert approvals and messages with its account manager. The admin console gives the agency team the whole portfolio, clients, sales pipeline, inbox, and creative and report publishing. Client and admin share the same data, so when the team publishes a report or an advert for approval, the client sees it. Built with React Native and Expo for iOS and Android.",
    problem: "Ad reports are usually full of impressions and click rates that mean little to a plumber or a barber. The app had to put the numbers in the order that matters to the business owner: customers, then enquiries, then cost, with clicks last.",
    outcome: "Pre-launch. A working app on demo data across 38 screens; the Meta ads data, SMS, payments and app-store release are the next steps.",
    role: "Design and build",
    live: "",
    demo: { src: "/videos/brixx-app-demo.mp4", poster: "/videos/brixx-app-demo-poster.jpg", width: 288, height: 640, duration: "4:53" },
    tags: ["React Native & Expo", "iOS & Android", "Skia charts", "Zustand", "TypeScript"],
    tracks: [
      "Discover: offer, results, FAQs and call booking",
      "Client portal: enquiries heatmap, leads and ad spend",
      "Campaign reports and advert approvals",
      "Admin console: portfolio, clients and sales pipeline",
      "Creative and report publishing, inbox and team",
      "Charts drawn with Skia, with unit-tested geometry",
    ],
    images: [
      ["/images/projects/brixx-app/brixx-app-client.webp", "Client dashboard, leads and campaign report"],
      ["/images/projects/brixx-app/brixx-app-discover.webp", "Free 30-day offer, results and call booking"],
      ["/images/projects/brixx-app/brixx-app-admin.webp", "Admin overview, sales pipeline and client detail"],
    ],
  },
  {
    slug: "learnet-app",
    name: "Learnet app",
    sector: "AI learning app concept",
    blurb: "Learning app with an AI teacher for school subjects and job-ready skills, plus an institute console.",
    summary: "Learnet is a concept learning app I designed and built as a clickable prototype: school subjects from Class 6 to 12 and job-ready skills like spoken English and Excel, taught by an AI teacher you can type or talk to. Learners pick their goals, log in with an OTP, follow a 20-minute daily plan, watch lessons with live transcripts in English, Bengali or Hindi, snap a photo of any textbook question for a step-by-step answer, practise interviews by voice, take quizzes for XP and earn certificates. A separate institute console turns an uploaded syllabus into a full course with AI lessons, routes doubts the AI could not settle to faculty, schedules live classes and sends parent reports. Built as a working prototype for Android and iPhone; tap through every screen.",
    problem: "Most learners study on a phone, in short bursts, often on a slow connection and not always in English. A learning app has to answer a doubt the moment it comes up, keep them coming back each day, and give the institute a way to build courses quickly without filming every lesson.",
    outcome: "A clickable prototype of 15 app screens and a 7-page institute console, ready to scope into a React Native build.",
    role: "Concept build, no client",
    live: "/demos/learnet/",
    liveLabel: "Try the prototype",
    tags: ["React Native & Expo (planned)", "iOS & Android", "AI tutor", "Admin console", "Prototype in HTML, CSS & JS"],
    tracks: [
      "Goals, OTP login and a daily learning plan",
      "Video lessons with transcripts in 3 languages",
      "AI teacher chat, snap-a-question and voice practice",
      "Quizzes, XP, streaks and a class leaderboard",
      "Progress, skills and shareable certificates",
      "Institute console: AI lesson builder, doubts, live classes",
    ],
    images: [
      ["/images/projects/learnet-app/learnet-app-learn.webp", "Welcome, home and video lesson"],
      ["/images/projects/learnet-app/learnet-app-tutor.webp", "AI teacher, snap a question and quiz"],
      ["/images/projects/learnet-app/learnet-app-progress.webp", "Explore, course detail and progress"],
      ["/images/projects/learnet-app/learnet-app-console.webp", "Institute console: syllabus in, lessons out"],
    ],
  },
];
