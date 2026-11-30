import { motion, AnimatePresence, MotionConfig, useMotionValue, useSpring, useScroll, useTransform } from "motion/react";
import { 
  ArrowRight, 
  Menu, 
  X, 
  ChevronDown, 
  ChevronLeft,
  ChevronRight,
  ArrowLeft, 
  ExternalLink, 
  Building2, 
  Film, 
  Cpu, 
  CheckCircle2, 
  Mail, 
  ArrowUpRight,
  HelpCircle,
  Eye,
  FileText,
  Download,
  BookOpen,
  Search,
  Calculator,
  Sparkles,
  Copy,
  Check,
  LayoutGrid,
  List,
  Play,
  MessageCircle,
  MessageSquare,
  ShieldCheck,
  Globe
} from "lucide-react";
import { useState, useEffect, useRef, Fragment, type MouseEvent as ReactMouseEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useParams, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/src/lib/utils";
import { GuidePage } from "./GuidePage";
import { DETAILED_GUIDES } from "./guidesData";
import { EstimateCalculatorModal } from "./EstimateCalculatorModal";
import { GlobalSearchModal } from "./GlobalSearchModal";
import { ContactModal } from "./ContactModal";
import { CaseVideoPlayerModal } from "./CaseVideoPlayerModal";
import { LanguageProvider, useLanguage } from "./i18n";
import { getLocalizedService, getLocalizedCase } from "./zhContent";
import {
  VIDEO_PRODUCTION_CASES,
  buildVideoObjectSchemas,
  type CaseStudy,
} from "./videoCasesData";
export type { CaseStudy };
import {
  AmbientGalleryMesh,
  EditorialMarquee,
  AgencyCustomCursor,
  ScrollProgressHairline,
  AmsterdamLiveClock,
  MagneticWrapper,
  TiltGalleryFrame,
  SpotlightSurface,
  ArchitecturalCornerMarks,
  CountUpMetric,
  EDITORIAL_EASE,
  editorialPageVariants,
  editorialSectionVariants,
  editorialStaggerContainer,
  editorialCardVariants,
  EditorialBlock,
} from "./CreativeEffects";

// --- Types & Data Models ---

export interface RateTierItem {
  category: string;
  price: string;
  vatNote: string;
  deliverables: string;
}

export interface DayRateItem {
  label: string;
  rate: string;
  detail: string;
}

export interface ServiceRateCard {
  eyebrow: string;
  title: string;
  subtitle: string;
  taxNote: string;
  tiers: RateTierItem[];
  dayRatesTitle: string;
  dayRatesSubtitle: string;
  dayRates: DayRateItem[];
  includedGuarantees: { title: string; detail: string }[];
  travelPolicy: { label: string; detail: string };
}

export interface ServiceDefinition {
  id: string;
  number: string;
  title: string;
  subBrand?: string;
  badge: string;
  tagline: string;
  desc: string;
  longOverview: string;
  icon: typeof Building2;
  heroImage: string;
  secondaryImage: string;
  scopeList: { title: string; desc: string }[];
  methodologySteps: { step: string; title: string; desc: string }[];
  externalUrl?: {
    label: string;
    description: string;
    url: string;
  };
  pdfUrl?: {
    label: string;
    filename: string;
    url: string;
  };
  metrics: { value: string; label: string }[];
  faqs: { q: string; a: string }[];
  rateCard?: ServiceRateCard;
  featuredSpotlight?: {
    title: string;
    subtitle: string;
    description: string;
    badge: string;
    image: string;
    pdfUrl?: string;
    stats: { label: string; value: string }[];
    link?: { label: string; url: string };
  };
}

// --- The Three Practices Data ---
// 1. Video Production (视频制作)
// 2. Corporate Consulting (企业咨询)
// 3. Software Development (软件开发)

export const SERVICES: ServiceDefinition[] = [
  { 
    id: "creative-agency",
    number: "01",
    title: "Storytelling & Content", 
    subBrand: "YEAH Agency Cinema & Content Studio",
    badge: "BRAND STORYTELLING · COMMERCIAL CONTENT · BROADCAST",
    tagline: "Cinematic brand storytelling, commercial content campaigns, architectural films, broadcast reality series, and destination wedding films.",
    desc: "The dedicated storytelling and content unit at YEAH Agency Amsterdam crafting architectural films (Arch Mist), wedding short films (Woerden), Amsterdam RAI exhibition aftermovies, high-impact brand commercials, and original reality television including 'Tram Dating'.",
    longOverview: "Operating as the in-house storytelling and content practice of YEAH Agency Amsterdam since 2020, our studio bridges cinematic visual narrative with commercial brand strategy and broadcast precision. Equipped with cinema-grade camera packages (ARRI, RED, Sony Cinema Line), licensed aerial drone systems, and full-spectrum post-production, we craft video content commanding international acclaim.",
    icon: Film,
    heroImage: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=2070&auto=format&fit=crop",
    featuredSpotlight: {
      title: "YEAH Agency Storytelling & Content — Amsterdam Studio",
      subtitle: "Amsterdam Brand Storytelling & Content Production Studio",
      description: "In-house storytelling and content division based in Amsterdam. Featured productions include Arch Mist architectural cinema, Woerden destination wedding film, Amsterdam RAI exhibition aftermovies, Aspadz Fatbike Amsterdam, Hanshow Budapest B2B interviews, Ymoas, Eindhoven Ramen, and the original reality dating series 'Tram Dating'.",
      badge: "IN-HOUSE CONTENT & STORYTELLING STUDIO · AMSTERDAM",
      image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2070&auto=format&fit=crop",
      stats: [
        { label: "Established", value: "2020 (AMS)" },
        { label: "Reach", value: "EMEA & APAC" },
        { label: "Camera Standard", value: "ARRI / RED 6K" }
      ],
    },
    metrics: [
      { value: "4K / 6K", label: "Cinema Standard Camera Packages" },
      { value: "Millions", label: "Broadcast & Digital Campaign Views" },
      { value: "Full-Cycle", label: "Script, Production, Sound & DaVinci DI" }
    ],
    scopeList: [
      {
        title: "Commercial Film & TVC Advertising",
        desc: "Cinema-grade commercials, digital brand campaigns, visual storytelling, and high-production product visual assets."
      },
      {
        title: "Broadcast Series & Reality Show Production",
        desc: "Unscripted reality television series (including 'Tram Dating'), multi-camera synchronized mobile rigs, and rapid daily editorial turns."
      },
      {
        title: "Luxury Destination Wedding Cinematography",
        desc: "Cinematic destination wedding films across Woerden, Amsterdam canals, French châteaux, Lake Como, and historic European estates."
      },
      {
        title: "Corporate Documentaries & Executive Profiles",
        desc: "Global brand identity films, Amsterdam RAI exhibition coverage, listed company media suites, and C-level thought leadership interviews."
      },
      {
        title: "DaVinci Resolve DI Color Grading & Sound Design",
        desc: "Precision film color timing, Dolby Atmos spatial sound design, original soundtrack composition, and multilingual subtitles."
      }
    ],
    methodologySteps: [
      {
        step: "01",
        title: "Script Treatment & Storyboarding",
        desc: "Translating commercial objectives, reality formats, or wedding narratives into precise scene treatments and location permits."
      },
      {
        step: "02",
        title: "On-Location Multi-Camera Cinematography",
        desc: "Deploying ARRI Alexa, RED, and Sony Cine packages with specialized wireless audio arrays and authorized drone flights."
      },
      {
        step: "03",
        title: "Editorial & DaVinci Color Mastering",
        desc: "Narrative pacing, precision color science grading in DaVinci Resolve, sound mixing, and bespoke acoustic arrangement."
      },
      {
        step: "04",
        title: "Broadcast & Multi-Platform Delivery",
        desc: "Delivering theatrical DCP masters, broadcast television packages, 4K archives, and vertical social teaser cuts."
      }
    ],
    rateCard: {
      eyebrow: "Transparent Rate Card · Amsterdam & Benelux",
      title: "Project Starting Rates & Crew Benchmarks",
      subtitle: "Clear B2B starting brackets (Starting from / Vanaf) covering pre-production briefing, filming, and essential edit—structured around concrete deliverables rather than gear jargon.",
      taxNote: "All rates shown are Starting From / Vanaf (excl. 21% BTW / VAT)",
      tiers: [
        {
          category: "Social Media & Commercial Shorts (Reels / TikTok / Ad Shorts)",
          price: "Starting from €850 – €1,500+",
          vatNote: "excl. 21% BTW / VAT",
          deliverables: "Half-day (~4 hrs) single-camera shoot with essential lighting & audio; delivers 1–3 vertical cutdowns (15–60s), color grading & licensed commercial music.",
        },
        {
          category: "Event & Conference Aftermovie",
          price: "Starting from €950 – €1,800+",
          vatNote: "excl. 21% BTW / VAT",
          deliverables: "Half-day to full-day live coverage; delivers 1 high-impact 60–90s aftermovie plus social highlight cutdowns for rapid post-event release.",
        },
        {
          category: "Corporate Film & Client Testimonial",
          price: "Starting from €1,800 – €3,500+",
          vatNote: "excl. 21% BTW / VAT",
          deliverables: "Includes creative script & storyboard planning, dual-camera interview lighting & audio, B-roll capture, and a 2–3 min brand story or customer testimonial.",
        },
        {
          category: "Video Podcast & Monthly Retainer Series",
          price: "Starting from €1,500 – €2,500+ / session",
          vatNote: "excl. 21% BTW / VAT",
          deliverables: "Studio or on-location multi-cam recording; delivers the full master episode plus 3–5 short highlight clips (ideal for monthly content retainers).",
        },
      ],
      dayRatesTitle: "Shoot-Only Crew & Post-Production Day Rates (Agency / Production Fixer)",
      dayRatesSubtitle: "For creative agencies or brands with an internal post-production team requiring Amsterdam camera crew & gear, or standalone editorial suites (benchmarked to Dutch market standards).",
      dayRates: [
        {
          label: "Half-Day Shoot (up to 4 hrs)",
          rate: "€500 – €750 (excl. 21% BTW)",
          detail: "Includes cinema/mirrorless camera body, core prime/zoom lenses & field audio kit.",
        },
        {
          label: "Full-Day Shoot (up to 8 hrs)",
          rate: "€850 – €1,300 (excl. 21% BTW)",
          detail: "Senior Amsterdam cinematographer / DoP standard day rate (complex lighting trucks or specialty gimbals quoted separately).",
        },
        {
          label: "Editing & Color Grading",
          rate: "€75 – €110 / hr or €550 – €800 / day",
          detail: "Offline/online edit, DaVinci Resolve color grading, sound design & multilingual subtitle mastering (excl. 21% BTW).",
        },
      ],
      includedGuarantees: [
        {
          title: "2 Revision Rounds Included",
          detail: "Two structured client feedback & edit refinement rounds included in every project tier.",
        },
        {
          title: "Commercial Music License Included",
          detail: "Pre-cleared commercial sync & paid-social music rights built into your turnkey fee.",
        },
        {
          title: "Delivered Within 7 Business Days",
          detail: "Predictable 7-business-day turnaround for standard commercial & event deliverables.",
        },
      ],
      travelPolicy: {
        label: "Travel & Mileage Boundary (Amsterdam Ring A10)",
        detail: "Free travel within Amsterdam city & Ring A10 (€0 surcharge). Shoots outside Ring A10 are billed transparently at €0.23 – €0.35 per km.",
      },
    },
    faqs: [
      {
        q: "How much does commercial video production or event filming cost in Amsterdam?",
        a: "Project starting rates (excl. 21% BTW / VAT) are: Social Media & Commercial Shorts (Reels/TikTok, ~4h shoot, 1–3 cutdowns) starting from €850 – €1,500+; Event & Conference Aftermovies starting from €950 – €1,800+; Corporate Films & Client Testimonials starting from €1,800 – €3,500+; and Video Podcasts / Monthly Series starting from €1,500 – €2,500+ per session. Every turnkey package includes 2 revision rounds, commercial music licensing, 7-business-day delivery, and free travel within Amsterdam Ring A10 (€0.23–€0.35/km beyond). Shoot-only agency crew day rates start at €500 – €750 (half-day ≤4h) and €850 – €1,300 (full-day ≤8h), with editing & color at €75 – €110/hr or €550 – €800/day."
      },
      {
        q: "What commercial work has YEAH Agency Amsterdam produced in the Netherlands and Europe?",
        a: "YEAH Agency Amsterdam has produced prominent commercial, architectural, event, and wedding projects, including the Arch Mist spatial design film, Woerden documentary wedding short film, Amsterdam RAI international exhibition aftermovie, commercial spots for Aspadz Fatbike, Ymoas, and Eindhoven Ramen, European B2B interviews for Hanshow in Budapest, and the reality dating series Tram Dating."
      },
      {
        q: "What is 'Tram Dating' and what is its current production status?",
        a: "'Tram Dating' is an original reality dating series currently in active production across the Netherlands. The show captures Asian singles meeting and dating aboard historic and scenic Dutch trams, pairing intimate romantic storytelling with vibrant urban cinematography."
      },
      {
        q: "What is included in destination wedding cinematography packages?",
        a: "We offer comprehensive wedding film packages across Europe: pre-wedding script consultations, scenic shoots in Woerden, along Amsterdam canals, or European estates, dual or triple 4K cinema cameras, official civil aviation drone permits, a 48-hour social preview teaser, and a full-length feature film."
      }
    ]
  },
  { 
    id: "business-consulting",
    number: "02",
    title: "Corporate Consulting",
    subBrand: "Dutch Branch Office, Immigration & Battery Compliance",
    badge: "DUTCH BRANCH OFFICE & BV · IMMIGRATION · BATTERY COMPLIANCE",
    tagline: "Helping international enterprises establish Dutch branch offices & BVs, manage corporate immigration, and comply with EU new energy battery & EPR regulations.",
    desc: "Direct European operational execution for overseas companies entering the Netherlands — establishing Dutch branch offices (Bijkantoor) and BV subsidiaries, handling IND corporate immigration & Kennismigrant visas, and delivering EU New Energy Battery Regulation (2023/1542) & EPR compliance.",
    longOverview: "Entering the European single market via the Netherlands unlocks premier logistics hubs, bilateral tax treaties, and regulatory clarity. YEAH operates as your dedicated execution partner in Amsterdam for foreign enterprises: establishing Dutch Branch Offices (Bijkantoor) and BV subsidiaries with Chamber of Commerce (KvK) registration, managing corporate immigration and employee visas (IND Recognized Sponsor, ~21-day EOR Kennismigrant dispatch & 30% Tax Ruling), and guiding new energy hardware and EV/energy-storage manufacturers through EU Battery Regulation (2023/1542), Stibat registration, and Dutch Packaging/WEEE EPR compliance.",
    icon: Building2,
    heroImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=1974&auto=format&fit=crop",
    externalUrl: {
      label: "View Dedicated Market Entry Dossier",
      description: "Explore our comprehensive visual brief detailing Dutch Branch Office & BV setup, immigration, and compliance.",
      url: "https://yeah-business-amsterdam-m6sjyle.gamma.site/yeah-en"
    },
    metrics: [
      { value: "2–4 Wks", label: "Foreign Branch Office & KvK Turnaround" },
      { value: "~21 Days", label: "IND Kennismigrant Visa & Dispatch Approval" },
      { value: "EU 2023/1542", label: "New Energy Battery & EPR Compliance" }
    ],
    scopeList: [
      {
        title: "Dutch Branch Office (Bijkantoor) & BV Setup for Overseas Firms",
        desc: "End-to-end support helping foreign companies open a Dutch branch office or independent BV subsidiary: parent Apostille coordination, Chamber of Commerce (KvK) filing, BTW/VAT & EU EORI activation."
      },
      {
        title: "Corporate Immigration, IND Sponsorship & Work Visas",
        desc: "Direct IND Recognized Sponsor applications and ~21-business-day third-party personnel dispatch (EOR) securing Kennismigrant Highly Skilled Migrant visas, ICT permits, and family residency."
      },
      {
        title: "New Energy Battery Regulation (EU 2023/1542) & EPR Compliance",
        desc: "Turnkey compliance for EV, e-bike, energy storage (ESS), and lithium-ion batteries entering Europe: EU Battery Regulation & Battery Passport readiness, Stichting Stibat Services registration, plus Verpact packaging & WEEE (Stichting OPEN)."
      },
      {
        title: "Tax Structuring, Belastingdienst & 30% Tax Ruling",
        desc: "Value Added Tax (BTW), Corporate Income Tax (VPB), customs Article 23 import VAT deferment, and 30% Tax Ruling exemptions for relocated foreign specialists."
      },
      {
        title: "European Commercial Banking & AML/UBO Onboarding",
        desc: "Navigating stringent European Anti-Money Laundering (AML) and Ultimate Beneficial Owner (UBO) verification to open Dutch and SEPA corporate accounts."
      }
    ],
    methodologySteps: [
      {
        step: "01",
        title: "Entity, Immigration & Regulatory Blueprint",
        desc: "Evaluating parent-company liability to select a Dutch Branch Office (Bijkantoor) or BV, alongside staff immigration and new energy battery / EPR scopes."
      },
      {
        step: "02",
        title: "Apostille, Notarial Filing & KvK Registration",
        desc: "Coordinating legalized parent documents remotely via Power of Attorney to secure your 8-digit KvK Handelsregister number and tax IDs."
      },
      {
        step: "03",
        title: "New Energy Battery / EPR Filings & Bank Rails",
        desc: "Completing EU Battery Regulation (2023/1542 / Stibat), Verpact packaging, and WEEE compliance numbers while onboarding tier-1 EU banking."
      },
      {
        step: "04",
        title: "Corporate Immigration & Operational Launch",
        desc: "Securing IND Kennismigrant visas, municipal BSN registrations, and 30% Ruling filings so your overseas team begins operating smoothly."
      }
    ],
    faqs: [
      {
        q: "How can an overseas company open a Dutch Branch Office (Bijkantoor) or BV without visiting Amsterdam?",
        a: "Foreign companies can open a Dutch Branch Office (Bijkantoor) remotely in 2–4 weeks with €0 minimum capital by providing notarized and apostilled parent corporate documents, a Power of Attorney, and a KvK-compliant Dutch business address. If limited liability is preferred, we coordinate Dutch civil-law notary BV incorporation remotely in 3–5 weeks."
      },
      {
        q: "How do you handle corporate immigration and work visas for foreign executives and engineers?",
        a: "We support both direct IND Recognized Sponsor (Erkend Referent) applications for your Dutch subsidiary and compliant third-party personnel dispatch (EOR) when immediate relocation is needed before sponsor approval—issuing valid Kennismigrant Highly Skilled Migrant visas in ~21 business days, including spouse work authorization and 30% Tax Ruling eligibility."
      },
      {
        q: "What compliance is required for new energy batteries, energy storage (ESS), and lithium products in the Netherlands and EU?",
        a: "Under the EU Battery Regulation (EU 2023/1542) and Dutch Extended Producer Responsibility (EPR) laws, companies placing EV batteries, energy storage systems, industrial packs, or portable lithium batteries on the market must register with Dutch producer body Stibat (Stichting Stibat Services), appoint a local Authorized Representative if non-EU established, report placed weights, and prepare Battery Passport & carbon footprint documentation—alongside Verpact packaging and Stichting OPEN (WEEE) compliance for accompanying hardware."
      },
      {
        q: "How does the Dutch 30% Tax Ruling benefit relocated international specialists?",
        a: "Qualifying foreign employees recruited from abroad who hold Kennismigrant permits and meet Dutch statutory salary thresholds can receive up to 30% of their gross salary tax-free for up to five years (subject to statutory phase-down thresholds)."
      }
    ]
  },
  { 
    id: "custom-it-services",
    number: "03",
    title: "Technology", 
    subBrand: "Digital Platforms & DriveViewer iOS",
    badge: "ENTERPRISE TECHNOLOGY & PROPRIETARY PLATFORMS",
    tagline: "Resilient cloud technology, GDPR compliance, and proprietary digital platforms.",
    desc: "Engineering custom enterprise technology, multi-region cloud backbones, and proprietary software ventures — exemplified by DriveViewer, our driving school management platform live on the Apple App Store.",
    longOverview: "Operating digital products and enterprise technology across Europe demands rigorous GDPR data protection, low-latency cross-border networks, and refined UX. YEAH Technology engineers bespoke enterprise platforms and incubates venture software. From our proprietary App Store product DriveViewer to multi-currency trading engines and high-availability cloud microservices, we build technology designed for long-term operational resilience.",
    icon: Cpu,
    heroImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop",
    externalUrl: {
      label: "View DriveViewer on Apple App Store",
      description: "Our proprietary iOS business application for modern driving schools and instructors, live on the App Store.",
      url: "https://apps.apple.com/nl/app/driveviewer/id6765847978?l=en-GB"
    },
    featuredSpotlight: {
      title: "DriveViewer — Modern Driving School iOS Platform",
      subtitle: "Proprietary Technology Venture Live on App Store",
      description: "Designed and engineered in Amsterdam by YEAH's engineering team, DriveViewer is a specialized iOS application built for driving schools (Rijscholen), instructors, and students across the Netherlands and Europe. Features include real-time lesson booking, 46-point CBR examination grading, dynamic calendar scheduling, and custom school branding.",
      badge: "LIVE ON APPLE APP STORE · DRIVEVIEWER",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop",
      stats: [
        { label: "Platform", value: "iOS / iPadOS" },
        { label: "Grading Criteria", value: "46 CBR Points" },
        { label: "App Store", value: "Business Category" }
      ],
      link: { label: "App Store Page", url: "https://apps.apple.com/nl/app/driveviewer/id6765847978?l=en-GB" }
    },
    metrics: [
      { value: "99.99%", label: "System Availability SLA Benchmark" },
      { value: "Sub-200ms", label: "Cross-Continent Synchronization Latency" },
      { value: "GDPR", label: "Full European Data Compliance Adherence" }
    ],
    scopeList: [
      {
        title: "DriveViewer & Proprietary Mobile Product Engineering",
        desc: "Designing and engineering iOS/Android business applications, including the DriveViewer platform with real-time lesson booking and CBR examination grading."
      },
      {
        title: "Bespoke Cross-Border ERP & Customs Trading Engines",
        desc: "Multi-currency foreign exchange settlement, direct integration with Dutch Douane EDI customs clearance, and supply chain inventory management."
      },
      {
        title: "European GDPR Privacy & Cryptographic Security",
        desc: "End-to-end data encryption, isolated European cloud storage (Frankfurt/Amsterdam), and tamper-evident cryptographic audit logs."
      },
      {
        title: "Multi-Region Cloud Infrastructure (AWS / GCP / Azure)",
        desc: "High-availability Kubernetes clusters, automated zero-downtime failover, and sub-200ms latency between European and Asian nodes."
      },
      {
        title: "Enterprise AI & Low-Latency API Middleware",
        desc: "Private generative AI workflows, intelligent document processing for trade documents, and robust REST/GraphQL microservices."
      }
    ],
    methodologySteps: [
      {
        step: "01",
        title: "Architecture & Compliance Audit",
        desc: "Assessing data flows, EU GDPR regulatory boundaries, latency requirements, and system integration points."
      },
      {
        step: "02",
        title: "Prototyping & Database Schema Design",
        desc: "Defining microservice API contracts, encrypted PostgreSQL schemas, and real-time event-driven messaging topologies."
      },
      {
        step: "03",
        title: "Iterative Engineering & Concurrency Testing",
        desc: "Automated CI/CD pipelines, stringent automated unit tests, and rigorous load simulations under high network concurrency."
      },
      {
        step: "04",
        title: "Zero-Downtime Deployment & 24/7 SLA Support",
        desc: "Live migration with zero operational disruption, real-time APM telemetry, and guaranteed enterprise SLA maintenance."
      }
    ],
    faqs: [
      {
        q: "What is DriveViewer and how does it demonstrate YEAH's software engineering capabilities?",
        a: "DriveViewer is a native iOS business app developed and launched on the Apple App Store by YEAH. It serves driving schools and instructors with real-time lesson booking, grading against 46 professional examination criteria (aligned with CBR standards), timeline scheduling, and white-label branding."
      },
      {
        q: "How does YEAH guarantee GDPR compliance for international businesses?",
        a: "We architect systems following European GDPR guidelines from day one. Personal data is isolated within EU cloud regions (such as Amsterdam or Frankfurt), with strict data pseudonymization, user consent mechanisms, and automated right-to-erasure workflows."
      },
      {
        q: "Can you integrate custom software with legacy ERP systems and customs authorities?",
        a: "Yes. We frequently develop high-performance API middleware that seamlessly bridges legacy accounting or warehousing systems with modern web/mobile interfaces and direct Dutch Customs (Douane EDI) declarations."
      }
    ]
  }
];

// --- Case Studies Archive ---

export const CASE_STUDIES: CaseStudy[] = [
  // 01. Video Production (视频制作 - YEAH Agency Amsterdam)
  ...VIDEO_PRODUCTION_CASES,

  // 02. Corporate Consulting (企业咨询)
  {
    id: "case-tech-landing",
    title: "Overseas Enterprise Dutch Branch Office & European HQ (BV) Setup",
    clientCategory: "International Technology & Manufacturing Group",
    serviceId: "business-consulting",
    serviceName: "Corporate Consulting",
    tag: "DUTCH BRANCH OFFICE · BV SETUP · KVK",
    summary: "Established the Netherlands branch office (Bijkantoor) and European headquarters BV for an international enterprise, completing Apostille legalization, KvK registration, BTW/EORI filings, and Amsterdam office launch.",
    challenge: "The overseas parent required compliant EU legal standing, anti-money laundering (AML) banking onboarding, and local employment rails within a tight 6-week deadline to qualify for a €10M+ European tender.",
    solution: "YEAH managed parent Apostille coordination, Chamber of Commerce (KvK) branch registration and Dutch civil-law notary BV structuring, activated BTW/VPB/EORI numbers, and opened tier-1 EU banking.",
    deliverables: [
      "Official Dutch Branch Office (Bijkantoor) & BV registered at KvK Handelsregister",
      "Tier-1 commercial banking with multi-currency SEPA/SWIFT settlement",
      "Dutch BTW VAT, EORI customs clearance & Article 23 deferment setup",
      "Amsterdam commercial registered office & executive local contracts"
    ],
    outcome: "Turnkey operational entity delivered on schedule; 12 executive & specialist work permits secured; client won the €10M+ European commercial tender.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    metrics: [
      { label: "Turnaround", value: "2–6 Weeks" },
      { label: "Tender Value", value: "€10M+" }
    ]
  },
  {
    id: "case-corporate-immigration",
    title: "Corporate Immigration, IND Recognized Sponsor & 30% Tax Ruling",
    clientCategory: "Multinational Leadership & Relocated Specialists",
    serviceId: "business-consulting",
    serviceName: "Corporate Consulting",
    tag: "CORPORATE IMMIGRATION · IND SPONSOR · VISAS",
    summary: "Managed corporate immigration end-to-end: secured Dutch Immigration Authority (IND) Recognized Sponsor status and relocated 8 international executive families with Kennismigrant permits and 30% Tax Ruling benefits.",
    challenge: "Overcoming strict IND financial solvency reviews for a newly established foreign subsidiary while ensuring seamless spousal work rights, schooling, and tax optimization.",
    solution: "Prepared comprehensive business substance documentation, obtained IND Recognized Sponsor certification, expedited Kennismigrant visas, and coordinated municipal BSN registrations.",
    deliverables: [
      "IND Recognized Sponsor (Erkend Referent) certification granted",
      "8 Kennismigrant residence permits and municipal BSN registrations completed",
      "30% Tax Ruling fiscal exemptions approved for qualifying specialists",
      "Spouse unrestricted work permits & family relocation onboarding"
    ],
    outcome: "100% immigration visa approval rate; all 8 international leadership families smoothly settled in Amsterdam on schedule.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2074&auto=format&fit=crop"
  },
  {
    id: "case-corporate-epr-dispatch",
    title: "New Energy Battery Regulation (EU 2023/1542), Dutch EPR & Technical Dispatch",
    clientCategory: "New Energy Storage (ESS) & Lithium Battery Manufacturer",
    serviceId: "business-consulting",
    serviceName: "Corporate Consulting",
    tag: "NEW ENERGY BATTERY COMPLIANCE · STIBAT · IMMIGRATION",
    summary: "Delivered EU New Energy Battery Regulation (2023/1542) and Dutch Stibat/EPR compliance for an overseas battery & energy storage manufacturer while deploying 6 field engineers to Amsterdam in 21 business days.",
    challenge: "Entering the Dutch and EU market with lithium battery packs and energy storage systems triggered strict EU Battery Regulation, Stibat, and WEEE/packaging EPR obligations, while project commissioning required overseas engineers on-site immediately.",
    solution: "YEAH established the local compliance framework across Stichting Stibat Services (new energy batteries), Verpact packaging, and Stichting OPEN (WEEE), prepared Battery Passport reporting templates, and secured Kennismigrant visas for 6 engineers in 21 business days.",
    deliverables: [
      "EU Battery Regulation (2023/1542) assessment & Dutch Stibat battery registration",
      "Verpact Packaging & Stichting OPEN (WEEE) statutory EPR certificates",
      "Battery Passport documentation & periodic eco-fee reporting setup",
      "6 Kennismigrant work residence permits & BSN registrations within 21 days"
    ],
    outcome: "100% European customs and regulatory clearance for new energy battery shipments, with 6 dispatched engineers legally operating on-site in Amsterdam within 3 weeks.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop",
    metrics: [
      { label: "Battery & EPR", value: "EU 2023/1542" },
      { label: "Engineers Visas", value: "21 Business Days" }
    ]
  },

  // 03. Software Development (软件开发 - DriveViewer & Cloud)
  {
    id: "case-driveviewer-ios",
    title: "DriveViewer — Modern Driving School & Instructor Management Platform",
    clientCategory: "Proprietary Technology Venture · Live on Apple App Store",
    serviceId: "custom-it-services",
    serviceName: "Technology",
    tag: "LIVE ON APPLE APP STORE · DRIVEVIEWER",
    summary: "Engineered and launched DriveViewer (iOS), a specialized mobile platform for modern driving schools (Rijscholen), certified instructors, and learner drivers across the Netherlands and Europe.",
    challenge: "Replacing fragmented paper lesson books and chaotic WhatsApp scheduling with a unified, real-time mobile app meeting Dutch CBR examination standards and European GDPR regulations.",
    solution: "Engineered native iOS app featuring real-time lesson slot bookings, interactive grading against all 46 official CBR examination points, dynamic instructor timeline calendars, and custom school branding.",
    deliverables: [
      "Native iOS application available on the Apple App Store (Developer: Yixin Ye)",
      "Interactive 46-point CBR examination grading and student feedback engine",
      "Real-time instructor schedule board with daily and weekly calendar filters",
      "Custom driving school white-label branding (logo, cover imagery & themes)",
      "Full European GDPR compliance with encrypted local user storage"
    ],
    outcome: "Live on the Apple App Store; streamlines operations for driving schools and independent instructors with sub-second booking updates and instant student progress tracking.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop",
    externalLink: {
      label: "Download on Apple App Store",
      url: "https://apps.apple.com/nl/app/driveviewer/id6765847978?l=en-GB"
    },
    metrics: [
      { label: "App Store", value: "Business" },
      { label: "CBR Criteria", value: "46 Points" },
      { label: "Platform", value: "iOS / iPadOS" }
    ]
  },
  {
    id: "case-cross-border-it",
    title: "Multi-Region Distributed Data Synchronization Backbone & GDPR Isolation",
    clientCategory: "Global Manufacturing & Trade Conglomerate",
    serviceId: "custom-it-services",
    serviceName: "Technology",
    tag: "ENTERPRISE CLOUD · GDPR ARCHITECTURE",
    summary: "Designed and engineered an event-driven distributed data sync backbone between Asian manufacturing hubs and European headquarters.",
    challenge: "Legacy systems suffered 4-hour synchronization lags and inventory conflicts, exposing the enterprise to European GDPR data violation liabilities.",
    solution: "Implemented Kafka + Kubernetes event-driven microservices on Frankfurt and Singapore cloud nodes, with automated GDPR privacy filtering.",
    deliverables: [
      "Distributed event-driven microservices using Apache Kafka",
      "GDPR-compliant European data storage and automated pseudonymization",
      "Sub-200ms real-time replication between Europe and Asia",
      "Automated zero-downtime failover and APM telemetry"
    ],
    outcome: "Achieved 99.995% uptime SLA; cut inter-continental sync latency from 4 hours to under 200ms; passed independent GDPR security audits.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "case-custom-erp",
    title: "Rotterdam Port Customs EDI & Automated Multi-Currency Trade ERP",
    clientCategory: "Multinational Import-Export Enterprise",
    serviceId: "custom-it-services",
    serviceName: "Technology",
    tag: "CUSTOM ERP · DOUANE EDI INTEGRATION",
    summary: "Engineered a cloud-native ERP trading platform integrated with Dutch Customs (Douane EDI) for goods entering Europe via the Port of Rotterdam.",
    challenge: "Manual paper clearance at Rotterdam led to costly clearance delays, currency exchange friction, and complex cross-border VAT reconciliation.",
    solution: "Developed modern web ERP with direct Douane EDI API connectivity, dynamic FX hedging, and automated EU one-stop-shop VAT calculations.",
    deliverables: [
      "Custom enterprise web ERP application with role-based security",
      "Direct API integration with Dutch Customs Douane EDI gateway",
      "Automated EU cross-border VAT and duty calculation engine",
      "Real-time container tracking and tamper-proof audit trail"
    ],
    outcome: "Processes over €45M in annual import-export volume; reduced port clearance processing time by 65%; eliminated calculation errors.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop"
  }
];

// --- Client-Side Dynamic SEO Hook ---

const DEFAULT_OG_IMAGE =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop";

const usePageSEO = ({
  title,
  description,
  keywords,
  canonicalUrl,
  ogImage,
  structuredData,
}: {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  structuredData?: Record<string, unknown> | null;
}) => {
  useEffect(() => {
    document.title = title;

    const setMetaTag = (attrName: "name" | "property", attrValue: string, content: string) => {
      let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attrName, attrValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    const resolvedImage = ogImage || DEFAULT_OG_IMAGE;

    setMetaTag("name", "description", description);
    setMetaTag("property", "og:type", "website");
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:image", resolvedImage);
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:image", resolvedImage);

    if (keywords) {
      setMetaTag("name", "keywords", keywords);
    }

    if (canonicalUrl) {
      setMetaTag("property", "og:url", canonicalUrl);
      let linkCanonical = document.querySelector('link[rel="canonical"]');
      if (!linkCanonical) {
        linkCanonical = document.createElement("link");
        linkCanonical.setAttribute("rel", "canonical");
        document.head.appendChild(linkCanonical);
      }
      linkCanonical.setAttribute("href", canonicalUrl);
    }

    const existingScript = document.getElementById("dynamic-route-jsonld");
    if (structuredData) {
      const script = existingScript || document.createElement("script");
      script.id = "dynamic-route-jsonld";
      script.setAttribute("type", "application/ld+json");
      script.textContent = JSON.stringify(structuredData);
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, keywords, canonicalUrl, ogImage, structuredData]);
};

// --- Scroll To Top On Navigation ---

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// --- Navigation Bar ---

const Navbar = ({ 
  onOpenSearch, 
  onOpenCalc,
  onOpenContact
}: { 
  onOpenSearch?: () => void; 
  onOpenCalc?: () => void; 
  onOpenContact?: () => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [wechatCopied, setWechatCopied] = useState(false);
  const location = useLocation();
  const { lang, setLang, t } = useLanguage();
  const localizedServices = SERVICES.map((s) => getLocalizedService(s, lang));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isCurrent = (path: string) => location.pathname === path;

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b border-[#141413]/10 px-6 md:px-12 flex items-center justify-between gap-4 transition-all duration-300 no-print",
        scrolled ? "bg-[#F6F4EF]/92 py-3 shadow-xs" : "bg-[#F6F4EF]/80 py-4"
      )}
    >
      <Link to="/" className="flex items-center gap-3 group shrink-0">
        <span className="font-serif text-2xl tracking-widest text-[#141413] uppercase group-hover:text-[#D94E28] transition-colors whitespace-nowrap shrink-0">
          YEAH
        </span>
        <span className="text-[10px] font-mono tracking-widest text-[#141413]/50 uppercase border-l border-[#141413]/15 pl-3 hidden sm:inline whitespace-nowrap">
          {t("Agency Amsterdam", "阿姆斯特丹机构", "Agency Amsterdam")}
        </span>
      </Link>

      {/* Desktop Links with Gliding Shared-Layout Underline */}
      <div className="hidden lg:flex items-center gap-4 xl:gap-5 text-[11px] font-mono tracking-widest uppercase">
        {[
          {
            to: "/services/creative-agency",
            label: t("01. Storytelling", "01. 品牌叙事与内容", "01. Storytelling"),
            active: isCurrent("/services/creative-agency") || isCurrent("/video-production") || isCurrent("/creative-agency"),
          },
          {
            to: "/services/business-consulting",
            label: t("02. Corporate", "02. 企业咨询", "02. Corporate"),
            active: isCurrent("/services/business-consulting") || isCurrent("/business-consulting"),
          },
          {
            to: "/services/custom-it-services",
            label: t("03. Technology", "03. 科技与软件", "03. Technology"),
            active: isCurrent("/services/custom-it-services") || isCurrent("/enterprise-it"),
          },
        ].map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={cn(
              "relative transition-colors py-1.5 whitespace-nowrap shrink-0",
              item.active ? "text-[#D94E28] font-medium" : "text-[#141413]/65 hover:text-[#141413]"
            )}
          >
            {item.label}
            {item.active && (
              <motion.span
                layoutId="nav-active-bar"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#D94E28]"
              />
            )}
          </Link>
        ))}
        <span className="text-[#141413]/20" aria-hidden="true">|</span>
        <Link 
          to="/guides/video-production-amsterdam"
          className={cn(
            "relative transition-colors py-1.5 whitespace-nowrap shrink-0",
            location.pathname.startsWith("/guides") || location.pathname.includes("wedding-photography") || location.pathname.includes("branch-office")
              ? "text-[#D94E28] font-medium"
              : "text-[#141413]/65 hover:text-[#141413]"
          )}
        >
          {t("Dossiers", "实操指南", "Dossiers")}
          {(location.pathname.startsWith("/guides") || location.pathname.includes("wedding-photography") || location.pathname.includes("branch-office")) && (
            <motion.span
              layoutId="nav-active-bar"
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#D94E28]"
            />
          )}
        </Link>
        <a href="/#about" className="text-[#141413]/65 hover:text-[#141413] transition-colors whitespace-nowrap shrink-0">
          {t("About", "关于我们", "Over ons")}
        </a>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {/* Site-wide EN / NL / 中文 Language Switcher */}
        <div
          role="group"
          aria-label="Language switcher"
          className="inline-flex items-center bg-white border border-[#141413]/15 rounded-sm p-0.5 shrink-0"
        >
          <Globe size={11} className="text-[#D94E28] ml-1.5 mr-1 hidden sm:inline shrink-0" />
          <button
            type="button"
            onClick={() => setLang("en")}
            className={cn(
              "px-2 py-1 text-[10px] font-mono uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer",
              lang === "en"
                ? "bg-[#141413] text-[#F6F4EF] font-medium"
                : "text-[#141413]/65 hover:text-[#141413]"
            )}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang("nl")}
            className={cn(
              "px-2 py-1 text-[10px] font-mono uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer",
              lang === "nl"
                ? "bg-[#141413] text-[#F6F4EF] font-medium"
                : "text-[#141413]/65 hover:text-[#141413]"
            )}
          >
            NL
          </button>
          <button
            type="button"
            onClick={() => setLang("zh")}
            className={cn(
              "px-2 py-1 text-[10px] font-mono rounded-[2px] transition-colors cursor-pointer",
              lang === "zh"
                ? "bg-[#D94E28] text-white font-medium"
                : "text-[#141413]/65 hover:text-[#141413]"
            )}
          >
            中文
          </button>
        </div>

        {/* Direct WhatsApp Quick-Link */}
        <a
          href="https://wa.me/31613939949"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-mono text-[#141413] hover:text-[#D94E28] bg-white hover:bg-[#ECE8DF] border border-[#141413]/12 rounded-sm transition-all whitespace-nowrap shrink-0"
          title={t("WhatsApp Direct (+31 06 13939949)", "WhatsApp 直连 (+31 06 13939949)", "Direct WhatsApp (+31 06 13939949)")}
        >
          <MessageCircle size={12} className="text-[#D94E28]" />
          <span>WhatsApp</span>
        </a>

        {/* Estimator Button */}
        <button
          onClick={onOpenCalc}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-[#D94E28] bg-[#D94E28]/10 hover:bg-[#D94E28] hover:text-white border border-[#D94E28]/25 rounded-sm transition-all cursor-pointer whitespace-nowrap shrink-0"
          title={t("Project Scope & Feasibility Estimator", "项目方案与预算智能测算", "Prijscalculator & Projectindicatie")}
        >
          <Calculator size={12} />
          <span>{t("Estimator", "报价测算", "Calculator")}</span>
        </button>

        {/* Global Search Button */}
        <button
          onClick={onOpenSearch}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-mono text-[#141413]/70 hover:text-[#141413] bg-white hover:bg-[#ECE8DF] border border-[#141413]/12 rounded-sm transition-all cursor-pointer whitespace-nowrap shrink-0"
          title={t("Global Practice & Guide Search (Cmd+K)", "全站服务与指南检索 (Cmd+K)", "Zoeken in diensten & dossiers (Cmd+K)")}
        >
          <Search size={12} />
          <kbd className="hidden md:inline text-[9px] bg-[#ECE8DF] px-1 py-0.5 rounded font-mono text-[#141413]/60">⌘K</kbd>
        </button>

        <button 
          onClick={onOpenContact}
          className="hidden lg:inline-flex items-center gap-2 px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-wider bg-[#141413] hover:bg-[#D94E28] text-[#F6F4EF] transition-all rounded-sm cursor-pointer whitespace-nowrap shrink-0"
          title={t("Contact Direct Mailbox", "发送在线咨询", "Direct contact opnemen")}
        >
          <Mail size={12} /> {t("Inquire", "立即咨询", "Contact")}
        </button>

        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-[#141413] hover:text-[#D94E28] transition-colors lg:hidden cursor-pointer"
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-[65px] bg-[#F6F4EF]/98 backdrop-blur-xl z-40 flex flex-col p-6 lg:hidden border-t border-[#141413]/10 overflow-y-auto"
          >
            {/* Quick Actions in Mobile */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              <button
                onClick={() => { setIsOpen(false); onOpenCalc?.(); }}
                className="py-2.5 px-3 bg-[#D94E28]/10 border border-[#D94E28]/25 text-[#D94E28] text-xs font-mono rounded flex items-center justify-center gap-1.5 font-medium"
              >
                <Calculator size={13} />
                <span>{t("Scope Estimator", "报价测算", "Prijscalculator")}</span>
              </button>
              <button
                onClick={() => { setIsOpen(false); onOpenSearch?.(); }}
                className="py-2.5 px-3 bg-white border border-[#141413]/12 text-[#141413] text-xs font-mono rounded flex items-center justify-center gap-1.5"
              >
                <Search size={13} />
                <span>{t("Search (⌘K)", "搜索 (⌘K)", "Zoeken (⌘K)")}</span>
              </button>
            </div>

            {/* Instant Messaging in Mobile */}
            <div className="grid grid-cols-2 gap-2 mb-6">
              <a
                href="https://wa.me/31613939949"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="py-2.5 px-3 bg-white border border-[#141413]/12 text-[#141413] text-xs font-mono rounded flex items-center justify-center gap-1.5"
              >
                <MessageCircle size={13} className="text-[#D94E28]" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText("yyx9534");
                  setWechatCopied(true);
                  setTimeout(() => setWechatCopied(false), 2000);
                }}
                className="py-2.5 px-3 bg-white border border-[#141413]/12 text-[#141413] text-xs font-mono rounded flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {wechatCopied ? <Check size={13} className="text-[#D94E28]" /> : <Copy size={12} className="text-[#D94E28]" />}
                <span>{wechatCopied ? t("Copied: yyx9534", "已复制: yyx9534", "Gekopieerd") : "WeChat: yyx9534"}</span>
              </button>
            </div>

            <div className="space-y-6">
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#141413]/50 block">
                {t("The Three Practice Subpages", "三大核心业务板块", "De Drie Kernpraktijken")}
              </span>
              <div className="space-y-4">
                {localizedServices.map((s) => (
                  <Link
                    key={s.id}
                    to={`/services/${s.id}`}
                    onClick={() => setIsOpen(false)}
                    className="block group py-2 border-b border-[#141413]/10"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs font-mono text-[#D94E28]">{s.number}</span>
                      <span className="text-xl font-serif text-[#141413] group-hover:text-[#D94E28] transition-colors">{s.title}</span>
                    </div>
                    {s.subBrand && (
                      <p className="text-[11px] text-[#141413]/60 mt-0.5 pl-7 font-mono uppercase tracking-wider">{s.subBrand}</p>
                    )}
                    <p className="text-xs text-[#141413]/55 mt-1 pl-7 line-clamp-1">{s.tagline}</p>
                  </Link>
                ))}
              </div>

              <div className="pt-6 border-t border-[#141413]/10 space-y-4 text-xs font-mono uppercase tracking-widest text-[#141413]/70">
                <Link to="/" onClick={() => setIsOpen(false)} className="block hover:text-[#141413]">{t("Home Portal", "返回首页", "Home")}</Link>
                <Link to="/guides/video-production-amsterdam" onClick={() => setIsOpen(false)} className="block text-[#D94E28] hover:text-[#141413]">{t("Dossiers & Guides", "专业实操指南", "Dossiers & Gidsen")}</Link>
                <a href="/#divisions" onClick={() => setIsOpen(false)} className="block hover:text-[#141413]">{t("The Three Practices", "三大核心业务", "De Drie Praktijken")}</a>
                <a href="/#about" onClick={() => setIsOpen(false)} className="block hover:text-[#141413]">{t("About YEAH Collective", "关于 YEAH 机构", "Over YEAH Agency")}</a>
                <button 
                  onClick={() => { setIsOpen(false); onOpenContact?.(); }} 
                  className="block text-left text-[#141413] hover:text-[#D94E28] transition-colors w-full"
                >
                  {t("Direct Inquiry", "在线咨询", "Direct Contact")}
                </button>
              </div>
            </div>

            <div className="mt-auto pt-8 border-t border-[#141413]/10">
              <button 
                onClick={() => { setIsOpen(false); onOpenContact?.(); }}
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#141413] text-[#F6F4EF] font-mono text-xs uppercase tracking-widest font-medium hover:bg-[#D94E28] transition-colors"
              >
                <Mail size={14} /> info@yeah-amsterdam.nl
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- Home Hero Section (Warm Ivory Gallery & Interactive Stage) ---

const Hero = ({ onOpenContact }: { onOpenContact?: () => void }) => {
  const { lang, t } = useLanguage();
  const localizedServices = SERVICES.map((s) => getLocalizedService(s, lang));
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [wechatCopied, setWechatCopied] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const stageParallaxY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SERVICES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeService = localizedServices[activeIndex] || localizedServices[0];

  const handleCopyWechat = () => {
    navigator.clipboard?.writeText("yyx9534");
    setWechatCopied(true);
    setTimeout(() => setWechatCopied(false), 2200);
  };

  return (
    <>
      <section ref={heroRef} className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-20 px-6 md:px-12 bg-[#F6F4EF]">
        <AmbientGalleryMesh />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Typographic Anchor */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                {/* Editorial Kicker with pulsing status dot & live Amsterdam clock */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                  className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.26em] text-[#141413]/65 mb-6"
                >
                  <span className="inline-flex items-center gap-2 text-[#D94E28] font-medium">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D94E28] opacity-65" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D94E28]" />
                    </span>
                    Amsterdam Agency
                  </span>
                  <span aria-hidden="true">·</span>
                  <AmsterdamLiveClock />
                  <span aria-hidden="true">·</span>
                  <span>{t("Est. 2020", "始于 2020", "Sinds 2020")}</span>
                </motion.div>

                {/* Kinetic Display Headline */}
                <div className="overflow-hidden mb-7">
                  <motion.h1
                    initial={{ opacity: 0, y: 36 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -24 }}
                    transition={{ duration: 0.75, delay: 0.08, ease: EDITORIAL_EASE }}
                    className="text-4xl sm:text-6xl md:text-7xl lg:text-[4.85rem] xl:text-[5.25rem] font-serif font-normal tracking-tight text-[#141413] leading-[1.04] text-balance"
                  >
                    {lang === "zh" ? (
                      <>
                        立足阿姆斯特丹的{" "}
                        <span className="relative inline-block italic text-[#D94E28] font-normal">
                          全案创意与企业服务
                          <motion.span
                            aria-hidden="true"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.7, delay: 0.45, ease: EDITORIAL_EASE }}
                            className="absolute left-0 right-0 bottom-1 h-[2px] bg-[#D94E28]/35 origin-left"
                          />
                        </span>{" "}
                        机构。
                      </>
                    ) : lang === "nl" ? (
                      <>
                        Een Full-Service{" "}
                        <span className="relative inline-block italic text-[#D94E28] font-normal">
                          Agency
                          <motion.span
                            aria-hidden="true"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.7, delay: 0.45, ease: EDITORIAL_EASE }}
                            className="absolute left-0 right-0 bottom-1 h-[2px] bg-[#D94E28]/35 origin-left"
                          />
                        </span>{" "}
                        in Amsterdam.
                      </>
                    ) : (
                      <>
                        A Full-Service{" "}
                        <span className="relative inline-block italic text-[#D94E28] font-normal">
                          Agency
                          <motion.span
                            aria-hidden="true"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.7, delay: 0.45, ease: EDITORIAL_EASE }}
                            className="absolute left-0 right-0 bottom-1 h-[2px] bg-[#D94E28]/35 origin-left"
                          />
                        </span>{" "}
                        in Amsterdam.
                      </>
                    )}
                  </motion.h1>
                </div>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.65, delay: 0.18, ease: EDITORIAL_EASE }}
                  className="text-base md:text-xl text-[#141413]/75 font-light leading-relaxed mb-9 max-w-2xl"
                >
                  {t(
                    "Operating as a full-service collective across three sovereign practices — uniting brand storytelling & content, strategic corporate counsel, and enterprise technology.",
                    "阿姆斯特丹全案服务机构，横跨三大自营核心板块，以国际视野连接品牌叙事与内容制片、荷兰企业合规咨询与企业级前沿科技。",
                    "Als full-service agency in Amsterdam verenigen wij drie zelfstandige disciplines — merkverhalen & videocontent, strategisch bedrijfsadvies en enterprise technologie."
                  )}
                </motion.p>
              </div>

              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.6, delay: 0.26, ease: EDITORIAL_EASE }}
                  className="flex flex-wrap items-center gap-4"
                >
                  <MagneticWrapper>
                    <a 
                      href="#divisions"
                      className="inline-flex items-center gap-3 px-7 py-4 bg-[#141413] text-[#F6F4EF] font-mono text-xs uppercase tracking-widest hover:bg-[#D94E28] hover:text-white transition-colors font-medium whitespace-nowrap shadow-[0_8px_24px_rgba(20,20,19,0.12)]"
                    >
                      {t("Explore 3 Dedicated Subpages", "探索三大核心业务板块", "Ontdek Onze 3 Disciplines")} <ArrowRight size={14} />
                    </a>
                  </MagneticWrapper>
                  <MagneticWrapper strength={0.16}>
                    <button 
                      type="button"
                      onClick={onOpenContact}
                      className="inline-flex items-center gap-3 px-7 py-4 bg-white/90 hover:bg-white text-[#141413] font-mono text-xs uppercase tracking-widest transition-colors border border-[#141413]/15 hover:border-[#D94E28] cursor-pointer whitespace-nowrap shadow-xs"
                    >
                      <Mail size={13} className="text-[#D94E28]" /> {t("Direct Inquiry", "直接联系合作", "Direct Contact")}
                    </button>
                  </MagneticWrapper>
                </motion.div>

                {/* Instant WhatsApp & WeChat Channels Strip */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.34, ease: EDITORIAL_EASE }}
                  className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono text-[#141413]/75"
                >
                  <a
                    href="https://wa.me/31613939949"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/85 hover:bg-[#141413] text-[#141413] hover:text-white border border-[#141413]/12 transition-colors"
                  >
                    <MessageCircle size={12} className="text-[#D94E28]" />
                    <span>WhatsApp: +31 06 13939949</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyWechat}
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/85 hover:bg-[#141413] text-[#141413] hover:text-white border border-[#141413]/12 transition-colors cursor-pointer"
                    title={t("Click to copy WeChat ID", "点击复制微信号", "Klik om WeChat-ID te kopiëren")}
                  >
                    {wechatCopied ? (
                      <Check size={12} className="text-[#D94E28]" />
                    ) : (
                      <Copy size={11} className="text-[#D94E28]" />
                    )}
                    <span>
                      {wechatCopied
                        ? t("WeChat Copied: yyx9534", "微信已复制: yyx9534", "Gekopieerd: yyx9534")
                        : t("WeChat: yyx9534", "微信: yyx9534", "WeChat: yyx9534")}
                    </span>
                  </button>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/85 text-[#141413] border border-[#141413]/12 select-all">
                    <Mail size={12} className="text-[#D94E28]" />
                    <span>info@yeah-amsterdam.nl</span>
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[#141413]/55">
                    <ShieldCheck size={12} className="text-[#D94E28]" />
                    <span>KVK 76958663</span>
                  </span>
                </motion.div>

                {/* Fast-Track Shoot Booking Strip (Direct Urgent Availability Hook) */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.4, ease: EDITORIAL_EASE }}
                  className="pt-3 border-t border-[#141413]/10 flex flex-wrap items-center gap-2 text-[11px] font-mono"
                >
                  <span className="inline-flex items-center gap-1.5 text-[#D94E28] uppercase tracking-wider font-medium mr-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D94E28]" />
                    {t("Available This Month · Quick Book:", "本月可约档期 · 极速预约:", "Direct Beschikbaar · Snel Boeken:")}
                  </span>
                  <a
                    href={`https://wa.me/31613939949?text=${encodeURIComponent(
                      t(
                        "Hi YEAH Agency, I want to check availability for an Event / RAI Aftermovie shoot (from €950).",
                        "你好 YEAH Agency，我想咨询预约荷兰展会/活动跟拍（€950 起）。",
                        "Hallo YEAH Agency, ik wil beschikbaarheid checken voor een Event / RAI Aftermovie (vanaf €950)."
                      )
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 bg-[#ECE8DF]/80 hover:bg-[#D94E28] text-[#141413] hover:text-white transition-colors"
                  >
                    {t("Event / RAI (€950+)", "展会活动跟拍 (€950+)", "Event / RAI (€950+)")}
                  </a>
                  <a
                    href={`https://wa.me/31613939949?text=${encodeURIComponent(
                      t(
                        "Hi YEAH Agency, I want to book Social Reels / Commercial Shorts (from €850).",
                        "你好 YEAH Agency，我想预约商业短视频 / Reels 拍摄（€850 起）。",
                        "Hallo YEAH Agency, ik wil Social Reels / Commercial Shorts boeken (vanaf €850)."
                      )
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 bg-[#ECE8DF]/80 hover:bg-[#D94E28] text-[#141413] hover:text-white transition-colors"
                  >
                    {t("Reels / Shorts (€850+)", "商业短视频 (€850+)", "Reels / Shorts (€850+)")}
                  </a>
                  <a
                    href={`https://wa.me/31613939949?text=${encodeURIComponent(
                      t(
                        "Hi YEAH Agency, I need Shoot-Only Camera Crew in Amsterdam (€500 half-day / €850 full-day).",
                        "你好 YEAH Agency，我想预约阿姆斯特丹纯拍摄团队档期（半天 €500+ / 全天 €850+）。",
                        "Hallo YEAH Agency, ik wil een cameraman / crew inhuren in Amsterdam (vanaf €500 halve dag)."
                      )
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 bg-[#ECE8DF]/80 hover:bg-[#D94E28] text-[#141413] hover:text-white transition-colors"
                  >
                    {t("Crew Hire (€500+/4h)", "纯拍团队 (€500+/半天)", "Cameraman (€500+/4u)")}
                  </a>
                </motion.div>
              </div>
            </div>

            {/* Right Interactive 3D Tilt Gallery Preview Stage with Scroll Depth & Auto-Advance Hairline */}
            <motion.div
              style={{ y: stageParallaxY }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.7, delay: 0.2, ease: EDITORIAL_EASE }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="lg:col-span-5 flex flex-col"
            >
              <TiltGalleryFrame maxTilt={5.5} className="group h-full min-h-[340px] lg:min-h-[430px] bg-[#161514] border border-[#141413]/15 shadow-[0_24px_60px_rgba(20,20,19,0.14)] overflow-hidden flex flex-col justify-between">
                <ArchitecturalCornerMarks dark />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                    className="absolute inset-0"
                  >
                    <img
                      src={activeService.heroImage}
                      alt={`${activeService.title} — YEAH Agency Amsterdam`}
                      fetchPriority={activeIndex === 0 ? "high" : "auto"}
                      decoding="async"
                      className="w-full h-full object-cover saturate-[1.08]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/92 via-[#141413]/35 to-[#141413]/35" />
                  </motion.div>
                </AnimatePresence>

                {/* Top Selector Strip (01..03 Interactive Switchers with Gliding Active Pill) */}
                <div className="relative z-10 p-5 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#F6F4EF]/85 whitespace-nowrap">
                    {t("Live Practice Preview", "实时业务预览", "Live Praktijkoverzicht")}
                  </span>
                  <div className="flex items-center gap-1 bg-[#141413]/75 backdrop-blur-md p-1 border border-white/15">
                    {localizedServices.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={cn(
                          "relative px-2.5 py-1 text-[10px] font-mono transition-colors cursor-pointer whitespace-nowrap z-10",
                          activeIndex === idx ? "text-white font-medium" : "text-[#F6F4EF]/70 hover:text-white"
                        )}
                        aria-label={`Preview Practice ${s.number}: ${s.title}`}
                      >
                        {activeIndex === idx && (
                          <motion.span
                            layoutId="hero-preview-pill"
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                            className="absolute inset-0 bg-[#D94E28] -z-10"
                          />
                        )}
                        {s.number}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bottom Caption Overlay */}
                <div className="relative z-10 p-6 mt-auto">
                  <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#D94E28] mb-1.5">
                    <span>{t(`Practice ${activeService.number}`, `业务板块 ${activeService.number}`, `Discipline ${activeService.number}`)}</span>
                    {activeService.subBrand && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#F6F4EF]/75 truncate">{activeService.subBrand}</span>
                      </>
                    )}
                  </div>
                  <h3 className="text-2xl font-serif text-white mb-2">
                    {activeService.title}
                  </h3>
                  <p className="text-xs text-[#F6F4EF]/80 font-light line-clamp-2 mb-4 leading-relaxed">
                    {activeService.tagline}
                  </p>
                  <Link
                    to={`/services/${activeService.id}`}
                    data-cursor="ENTER PRACTICE ↗"
                    className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-white hover:text-[#D94E28] transition-colors whitespace-nowrap"
                  >
                    <span>{t("Open Practice Subpage", "进入业务详情与案例", "Open Discipline & Cases")}</span>
                    <ArrowUpRight size={13} />
                  </Link>
                </div>

                {/* Animated Cycle Progress Hairline at bottom edge of stage */}
                <div className="relative z-20 h-[2px] w-full bg-white/10 overflow-hidden">
                  <motion.div
                    key={`${activeService.id}-${isPaused}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isPaused ? 0 : 1 }}
                    transition={{ duration: isPaused ? 0.2 : 6.5, ease: "linear" }}
                    className="h-full w-full bg-[#D94E28] origin-left"
                  />
                </div>
              </TiltGalleryFrame>
            </motion.div>
          </div>

          {/* Interactive Practice Quick Jump Bar (Hover/Focus syncs preview stage above) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.7, delay: 0.34, ease: EDITORIAL_EASE }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-14 md:mt-16 pt-8 border-t border-[#141413]/12"
          >
            {localizedServices.map((s, idx) => (
              <Link 
                key={s.id} 
                to={`/services/${s.id}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                data-cursor="OPEN ↗"
                className={cn(
                  "p-5 bg-white/85 hover:bg-white border transition-all duration-300 group shadow-[0_2px_12px_rgba(20,20,19,0.03)] hover:shadow-[0_12px_28px_rgba(20,20,19,0.07)] hover:-translate-y-1",
                  activeIndex === idx ? "border-[#D94E28] bg-white" : "border-[#141413]/10"
                )}
              >
                <div className="flex items-center justify-between text-xs font-mono text-[#141413]/45 mb-2">
                  <span className={cn("transition-colors", activeIndex === idx ? "text-[#D94E28] font-medium" : "group-hover:text-[#D94E28]")}>
                    {t(`PRACTICE ${s.number}`, `板块 ${s.number}`, `DISCIPLINE ${s.number}`)}
                  </span>
                  <ArrowUpRight size={14} className={cn("transition-all", activeIndex === idx ? "text-[#D94E28] translate-x-0.5 -translate-y-0.5" : "text-[#141413]/40 group-hover:text-[#D94E28]")} />
                </div>
                <h4 className="font-serif text-base text-[#141413] group-hover:italic transition-all line-clamp-1">{s.title}</h4>
                <p className="text-[11px] text-[#141413]/60 font-light mt-1 line-clamp-1">{s.tagline}</p>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      <EditorialBlock>
        <EditorialMarquee />
      </EditorialBlock>
    </>
  );
};

// --- Three Practices Portal (Gallery Cards + Kinetic Cursor-Preview Index) ---

const DivisionPortals = () => {
  const { lang, t } = useLanguage();
  const localizedServices = SERVICES.map((s) => getLocalizedService(s, lang));
  const [viewMode, setViewMode] = useState<"cards" | "index">("cards");
  const [hoveredService, setHoveredService] = useState<ServiceDefinition | null>(null);
  const floatX = useMotionValue(-300);
  const floatY = useMotionValue(-300);
  const smoothX = useSpring(floatX, { stiffness: 260, damping: 26 });
  const smoothY = useSpring(floatY, { stiffness: 260, damping: 26 });

  const handleIndexMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    floatX.set(e.clientX + 24);
    floatY.set(e.clientY - 120);
  };

  return (
    <section id="divisions" className="py-24 md:py-32 px-6 md:px-12 bg-[#F6F4EF] border-b border-[#141413]/10">
      <div className="max-w-7xl mx-auto">
        <EditorialBlock className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-8 border-b border-[#141413]/12 gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-3">
              {t("Core Structure", "核心业务架构", "Kernstructuur")}
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#141413] leading-tight">
              {lang === "zh" ? (
                <>
                  三大独立<span className="italic font-normal">专业板块</span>
                </>
              ) : lang === "nl" ? (
                <>
                  De Drie Zelfstandige <span className="italic font-normal">Disciplines</span>
                </>
              ) : (
                <>
                  The Three Independent <span className="italic font-normal">Practices</span>
                </>
              )}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="text-sm text-[#141413]/70 max-w-md font-light leading-relaxed">
              {t(
                "Rather than a conventional single-discipline firm, YEAH operates three sovereign practices with dedicated partners and independent subpages.",
                "区别于传统单一职能代理机构，YEAH 在阿姆斯特丹直营三大独立专业部门，由各自合伙人团队领衔并设有专属详情主页。",
                "In plaats van een eenzijdig bureau runt YEAH in Amsterdam drie zelfstandige praktijken met toegewijde partners en eigen hoofdpagina's."
              )}
            </p>
            {/* Interactive Gallery / Kinetic Index Mode Switcher with Gliding Tab Indicator */}
            <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#141413]/12 self-start shrink-0">
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={cn(
                  "relative inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap z-10",
                  viewMode === "cards"
                    ? "text-[#F6F4EF] font-medium"
                    : "text-[#141413]/65 hover:text-[#141413]"
                )}
              >
                {viewMode === "cards" && (
                  <motion.span
                    layoutId="portal-mode-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-[#141413] -z-10"
                  />
                )}
                <LayoutGrid size={13} />
                <span>{t("Gallery", "画廊视图", "Galerij")}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("index")}
                className={cn(
                  "relative inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap z-10",
                  viewMode === "index"
                    ? "text-white font-medium"
                    : "text-[#141413]/65 hover:text-[#141413]"
                )}
              >
                {viewMode === "index" && (
                  <motion.span
                    layoutId="portal-mode-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-[#D94E28] -z-10"
                  />
                )}
                <List size={13} />
                <span>{t("Kinetic Index", "目录索引", "Index")}</span>
              </button>
            </div>
          </div>
        </EditorialBlock>

        <AnimatePresence mode="wait">
          {viewMode === "cards" ? (
            <motion.div
              key="cards"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-7"
            >
              {localizedServices.map((service, index) => {
                const relatedCases = CASE_STUDIES.filter(c => c.serviceId === service.id);

                return (
                  <motion.div 
                    key={service.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    viewport={{ once: false, amount: "some" }}
                    transition={{ duration: 0.55, delay: index * 0.08, ease: EDITORIAL_EASE }}
                  >
                    <TiltGalleryFrame
                      maxTilt={3.2}
                      className="h-full bg-white border border-[#141413]/12 hover:border-[#D94E28]/60 hover:shadow-[0_24px_50px_rgba(20,20,19,0.10)] transition-all duration-500 flex flex-col justify-between group overflow-hidden"
                    >
                      <SpotlightSurface className="h-full flex flex-col justify-between">
                      <ArchitecturalCornerMarks />
                      <div>
                        {/* Full-Color Editorial Visual Header */}
                        <Link
                          to={`/services/${service.id}`}
                          data-cursor="VIEW PRACTICE ↗"
                          className="block relative aspect-[16/9] overflow-hidden bg-[#ECE8DF]"
                        >
                          <img 
                            src={service.heroImage} 
                            alt={`${service.title} — Practice ${service.number} at YEAH Agency Amsterdam`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover saturate-[1.06] group-hover:scale-105 transition-transform duration-700 ease-out"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/50 via-transparent to-black/15 opacity-75 group-hover:opacity-55 transition-opacity duration-500" />
                          
                          <div className="absolute top-4 left-4">
                            <span className="text-[11px] font-mono px-3 py-1 bg-[#F6F4EF]/95 backdrop-blur-md text-[#141413] tracking-wider font-medium shadow-xs">
                              {t(`PRACTICE ${service.number}`, `板块 ${service.number}`, `DISCIPLINE ${service.number}`)}
                            </span>
                          </div>
                          <div className="absolute top-4 right-4">
                            <span className="text-[10px] font-mono uppercase tracking-widest bg-[#141413]/80 backdrop-blur-md px-2.5 py-1 text-[#F6F4EF]">
                              {lang === "zh"
                                ? `${relatedCases.length} 个实证案例`
                                : lang === "nl"
                                ? `${relatedCases.length} ${relatedCases.length === 1 ? "gedocumenteerde case" : "gedocumenteerde cases"}`
                                : `${relatedCases.length} ${relatedCases.length === 1 ? "Documented Case" : "Documented Cases"}`}
                            </span>
                          </div>
                          {service.subBrand && (
                            <div className="absolute bottom-4 left-4">
                              <span className="text-[10px] font-mono uppercase tracking-widest bg-[#141413]/85 backdrop-blur-md px-2.5 py-1 text-[#F6F4EF]">
                                {service.subBrand}
                              </span>
                            </div>
                          )}
                        </Link>

                        {/* Body Content */}
                        <div className="p-8">
                          <div className="flex items-center gap-2 text-[10px] font-mono text-[#D94E28] uppercase tracking-widest mb-2">
                            <span>{service.badge}</span>
                          </div>
                          <h3 className="text-2xl md:text-3xl font-serif text-[#141413] mb-2 group-hover:text-[#D94E28] transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-xs font-mono text-[#141413]/55 uppercase tracking-wider mb-4">
                            {service.tagline}
                          </p>
                          <p className="text-sm text-[#141413]/75 font-light leading-relaxed mb-6">
                            {service.desc}
                          </p>

                          {/* Clean Unboxed Scope Typographic Index */}
                          <div className="pt-4 border-t border-[#141413]/8 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-mono text-[#141413]/65">
                            {service.scopeList.slice(0, 3).map((item, idx) => (
                              <Fragment key={idx}>
                                <span>{item.title}</span>
                                {idx < Math.min(service.scopeList.length, 3) - 1 && (
                                  <span className="text-[#D94E28]" aria-hidden="true">·</span>
                                )}
                              </Fragment>
                            ))}
                          </div>

                          {service.rateCard && (
                            <div className="mt-4 pt-3 border-t border-[#141413]/8 flex items-center justify-between text-[11px] font-mono">
                              <span className="text-[#141413]/60 uppercase tracking-wider">
                                {t("Starting Rates:", "参考起步价：", "Vanaf-tarieven:")}
                              </span>
                              <span className="text-[#D94E28] font-medium tabular-nums">
                                {t("From €850 (excl. 21% BTW)", "€850 起（不含 21% BTW）", "Vanaf €850 (excl. 21% BTW)")}
                              </span>
                            </div>
                          )}

                          {/* Topic-Cluster Dossier Links */}
                          {(() => {
                            const primaryGuide = DETAILED_GUIDES.find(
                              (g) => g.relatedPracticeId === service.id
                            );
                            if (!primaryGuide) return null;
                            return (
                              <Link
                                to={`/guides/${primaryGuide.slug}`}
                                className="mt-4 pt-3 border-t border-[#141413]/8 flex items-center justify-between gap-2 text-[11px] font-mono text-[#141413]/75 hover:text-[#D94E28] transition-colors"
                              >
                                <span className="truncate">{t("Dossier:", "指南：", "Dossier:")} {primaryGuide.title}</span>
                                <ArrowUpRight size={13} className="shrink-0 text-[#D94E28]" />
                              </Link>
                      );
                    })()}
                  </div>
                </div>

                {/* Subpage CTA Button Footer */}
                <div className="p-8 pt-0 flex flex-wrap items-center gap-3">
                  <Link 
                    to={`/services/${service.id}`}
                    className="flex-1 inline-flex items-center justify-between px-5 py-3.5 bg-[#141413] text-[#F6F4EF] font-mono text-xs uppercase tracking-widest hover:bg-[#D94E28] hover:text-white transition-colors font-medium whitespace-nowrap"
                  >
                    <span>{t("Enter Subpage & View Cases", "进入板块与案例详情", "Bekijk Discipline & Cases")}</span>
                    <ArrowRight size={14} />
                  </Link>

                  {service.externalUrl && (
                    <a 
                      href={service.externalUrl.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-3.5 bg-[#F6F4EF] hover:bg-[#ECE8DF] text-[#141413] font-mono text-xs uppercase tracking-wider border border-[#141413]/15 transition-colors shrink-0 whitespace-nowrap"
                      title={service.externalUrl.label}
                    >
                      <span>{t("Direct Portal", "直达官网", "Direct Portaal")}</span>
                      <ExternalLink size={13} />
                    </a>
                  )}

                  {service.pdfUrl && (
                    <a 
                      href={service.pdfUrl.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-3.5 bg-[#D94E28]/10 hover:bg-[#D94E28] text-[#D94E28] hover:text-white font-mono text-xs uppercase tracking-wider border border-[#D94E28]/30 transition-all shrink-0 font-medium whitespace-nowrap"
                      title="Open Official Artist Monograph PDF (Artist Ming_2022_EN.pdf)"
                    >
                      <FileText size={13} />
                      <span>{t("Monograph PDF", "专著 PDF", "Monografie PDF")}</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
                </SpotlightSurface>
              </TiltGalleryFrame>
            </motion.div>
          );
        })}
      </motion.div>
    ) : (
      <motion.div
        key="index"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.25 }}
        onMouseMove={handleIndexMouseMove}
        onMouseLeave={() => setHoveredService(null)}
        className="relative bg-white border border-[#141413]/12 divide-y divide-[#141413]/10"
      >
        {/* Floating Cursor-Following Editorial Preview Plate (Desktop Hover) */}
        <AnimatePresence>
          {hoveredService && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.18 }}
              style={{ left: smoothX, top: smoothY }}
              className="fixed z-50 pointer-events-none hidden lg:block w-[290px] bg-[#161514] border border-[#141413]/20 shadow-2xl overflow-hidden"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={hoveredService.heroImage}
                  alt={hoveredService.title}
                  className="w-full h-full object-cover saturate-[1.08]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-3.5 text-[#F6F4EF]">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] block">
                  {t(`Practice ${hoveredService.number}`, `板块 ${hoveredService.number}`, `Discipline ${hoveredService.number}`)}
                </span>
                <span className="text-sm font-serif text-white block mt-0.5">
                  {hoveredService.title}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {localizedServices.map((service) => {
          const relatedCases = CASE_STUDIES.filter(c => c.serviceId === service.id);
          return (
            <Link
              key={service.id}
              to={`/services/${service.id}`}
              onMouseEnter={() => setHoveredService(service)}
              onFocus={() => setHoveredService(service)}
              data-cursor="OPEN PRACTICE ↗"
              className="group flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 md:p-8 hover:bg-[#F6F4EF]/80 transition-colors"
            >
              <div className="flex items-start md:items-center gap-6">
                <span className="text-sm font-mono text-[#D94E28] tabular-nums shrink-0 pt-1 md:pt-0">
                  {service.number}
                </span>
                <div className="transition-transform duration-300 ease-out group-hover:translate-x-2">
                  <h3 className="text-2xl md:text-3xl font-serif text-[#141413] group-hover:text-[#D94E28] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs font-mono text-[#141413]/60 mt-1">
                    {service.subBrand ? `${service.subBrand} · ` : ""}
                    {service.tagline}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 shrink-0 pl-10 md:pl-0">
                <span className="text-xs font-mono text-[#141413]/55 tabular-nums whitespace-nowrap">
                  {lang === "zh"
                    ? `${relatedCases.length} 个案例`
                    : lang === "nl"
                    ? `${relatedCases.length} ${relatedCases.length === 1 ? "case" : "cases"}`
                    : `${relatedCases.length} ${relatedCases.length === 1 ? "Case" : "Cases"}`}
                </span>
                <span className="w-10 h-10 flex items-center justify-center border border-[#141413]/15 group-hover:bg-[#141413] group-hover:text-white group-hover:border-[#141413] transition-colors">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </Link>
          );
        })}
      </motion.div>
    )}
  </AnimatePresence>
      </div>
    </section>
  );
};

// --- Interactive Selected Works Deck (Scrubbable & Clickable Highlight Reel) ---

const FEATURED_CASE_IDS = [
  "case-arch-mist-youtube",
  "case-wedding-woerden",
  "case-event-rai-amsterdam",
  "case-corporate-epr-dispatch",
  "case-driveviewer-ios",
];

const InteractiveShowcaseReel = () => {
  const { lang, t } = useLanguage();
  const [activeVideoCase, setActiveVideoCase] = useState<CaseStudy | null>(null);
  const featuredCases = FEATURED_CASE_IDS
    .map((id) => CASE_STUDIES.find((c) => c.id === id))
    .filter((c): c is CaseStudy => Boolean(c))
    .map((c) => getLocalizedCase(c, lang));
  const playableCases = CASE_STUDIES.filter((c) => Boolean(c.embedUrl)).map((c) =>
    getLocalizedCase(c, lang)
  );

  const [currentIdx, setCurrentIdx] = useState(0);
  const currentCase = featuredCases[currentIdx] || featuredCases[0];

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev === 0 ? featuredCases.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev === featuredCases.length - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") handlePrev();
    if (e.key === "ArrowRight") handleNext();
  };

  if (!currentCase) return null;

  return (
    <section
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label={t("Selected Agency Works Interactive Stage", "精选案例作品交互展示台", "Interactieve Selectie van Projecten")}
      className="py-20 md:py-28 px-6 md:px-12 bg-[#EFECE4]/60 border-b border-[#141413]/10 focus:outline-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Bar + Chapter Tabs */}
        <EditorialBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-2">
              {t("Selected Deliverables", "精选代表案例", "Geselecteerd Werk")}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-[#141413]">
              {lang === "zh" ? (
                <>
                  精选作品交互<span className="italic font-normal">展台</span>
                </>
              ) : lang === "nl" ? (
                <>
                  Interactief Portfolio <span className="italic font-normal">Overzicht</span>
                </>
              ) : (
                <>
                  Interactive Showcase <span className="italic font-normal">Reel</span>
                </>
              )}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {featuredCases.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={cn(
                  "relative px-3 py-2 text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap z-10",
                  currentIdx === idx
                    ? "text-[#F6F4EF] border-[#141413] font-medium"
                    : "bg-white text-[#141413]/70 border-[#141413]/12 hover:border-[#D94E28] hover:text-[#141413]"
                )}
              >
                {currentIdx === idx && (
                  <motion.span
                    layoutId="reel-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-[#141413] -z-10"
                  />
                )}
                0{idx + 1} · {item.serviceName.split(" ")[0]}
              </button>
            ))}

            <div className="flex items-center gap-1.5 ml-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t("Previous work", "上一个案例", "Vorig project")}
                className="w-9 h-9 bg-white border border-[#141413]/15 hover:border-[#D94E28] hover:text-[#D94E28] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={t("Next work", "下一个案例", "Volgend project")}
                className="w-9 h-9 bg-white border border-[#141413]/15 hover:border-[#D94E28] hover:text-[#D94E28] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </EditorialBlock>

        {/* Draggable & Scrubbable Featured Showcase Stage */}
        <motion.div
          variants={editorialSectionVariants}
          custom={0.08}
          initial="hidden"
          whileInView="visible"
          exit="exit"
          viewport={{ once: false, amount: "some" }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.14}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) handleNext();
            if (info.offset.x > 60) handlePrev();
          }}
          className="relative bg-white border border-[#141413]/12 shadow-[0_22px_55px_rgba(20,20,19,0.08)] overflow-hidden cursor-grab active:cursor-grabbing"
        >
          {/* Animated Chapter Progress Hairline */}
          <div className="h-[2.5px] w-full bg-[#ECE8DF]">
            <motion.div
              animate={{ width: `${((currentIdx + 1) / featuredCases.length) * 100}%` }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="h-full bg-[#D94E28]"
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentCase.id}-${lang}`}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* Left Visual Plate */}
              <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[410px] overflow-hidden bg-[#ECE8DF] group">
                <ArchitecturalCornerMarks dark />
                {currentCase.embedUrl ? (
                  <button
                    type="button"
                    onClick={() => setActiveVideoCase(currentCase)}
                    data-cursor="PLAY FILM ▶"
                    className="block w-full h-full relative cursor-pointer text-left focus:outline-none"
                    aria-label={t(`Play ${currentCase.title} in page`, `页内播放 ${currentCase.title}`, `Speel ${currentCase.title} af`)}
                  >
                    <img
                      src={currentCase.image}
                      alt={currentCase.title}
                      className="w-full h-full object-cover saturate-[1.06] group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/75 via-[#141413]/15 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-16 h-16 rounded-full bg-[#F6F4EF]/95 text-[#141413] group-hover:bg-[#D94E28] group-hover:text-white group-hover:scale-110 transition-all duration-300 shadow-[0_14px_34px_rgba(0,0,0,0.42)] flex items-center justify-center">
                        <Play size={22} className="ml-0.5 fill-current" />
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 z-10 bg-[#D94E28] text-white px-3 py-1 text-[10px] font-mono uppercase tracking-widest flex items-center gap-1.5 shadow-sm">
                      <Play size={10} className="fill-current" />
                      <span>{t("Play Film", "直接播放短片", "Bekijk Video")}</span>
                    </div>
                  </button>
                ) : (
                  <>
                    <img
                      src={currentCase.image}
                      alt={currentCase.title}
                      className="w-full h-full object-cover saturate-[1.06] group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/70 via-transparent to-transparent" />
                  </>
                )}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[#F6F4EF] text-[11px] font-mono pointer-events-none">
                  <span className="bg-[#141413]/85 backdrop-blur-md px-3 py-1 uppercase tracking-widest">
                    {currentCase.serviceName}
                  </span>
                  <span className="bg-[#D94E28] px-2.5 py-1 tabular-nums">
                    0{currentIdx + 1} / 0{featuredCases.length}
                  </span>
                </div>
              </div>

              {/* Right Narrative & Direct Portals */}
              <div className="lg:col-span-6 p-8 md:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#D94E28] uppercase tracking-widest mb-3">
                    <span>{currentCase.clientCategory}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#141413]/55">{t("Drag Card or Use Arrows", "左右滑动或点击箭头切换", "Sleep Kaart of Gebruik Pijlen")}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-serif text-[#141413] mb-4 leading-snug">
                    {currentCase.title}
                  </h3>
                  <p className="text-sm text-[#141413]/75 font-light leading-relaxed mb-6">
                    {currentCase.summary}
                  </p>

                  {currentCase.metrics && currentCase.metrics.length > 0 && (
                    <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#141413]/10 mb-6">
                      {currentCase.metrics.map((m, mIdx) => (
                        <div key={mIdx}>
                          <span className="text-xl font-serif text-[#141413] block tabular-nums">{m.value}</span>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#141413]/55">{m.label}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="text-xs text-[#141413]/65 font-light leading-relaxed">
                    <strong className="font-mono text-[10px] uppercase tracking-wider text-[#141413] mr-2">
                      {t("Outcome:", "交付成果：", "Resultaat:")}
                    </strong>
                    {currentCase.outcome}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-8">
                  {currentCase.embedUrl && (
                    <button
                      type="button"
                      onClick={() => setActiveVideoCase(currentCase)}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#D94E28] text-white hover:bg-[#141413] font-mono text-xs uppercase tracking-widest transition-colors font-medium whitespace-nowrap cursor-pointer"
                    >
                      <Play size={13} className="fill-current" />
                      <span>{t("Play Film", "直接播放短片", "Bekijk Video")}</span>
                    </button>
                  )}

                  <Link
                    to={`/services/${currentCase.serviceId}`}
                    data-cursor="OPEN CASE ↗"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#141413] text-[#F6F4EF] hover:bg-[#D94E28] hover:text-white font-mono text-xs uppercase tracking-widest transition-colors font-medium whitespace-nowrap"
                  >
                    <span>{t("Explore Practice Dossier", "查看完整案例与业务", "Bekijk Dossier & Cases")}</span>
                    <ArrowRight size={14} />
                  </Link>

                  {currentCase.externalLink && (
                    <a
                      href={currentCase.externalLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-3 bg-[#F6F4EF] hover:bg-[#ECE8DF] text-[#141413] font-mono text-xs uppercase tracking-wider border border-[#141413]/15 transition-colors whitespace-nowrap"
                    >
                      <span>{currentCase.externalLink.label}</span>
                      <ExternalLink size={12} />
                    </a>
                  )}

                  {currentCase.pdfLink && (
                    <a
                      href={currentCase.pdfLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-3 bg-[#D94E28]/10 hover:bg-[#D94E28] text-[#D94E28] hover:text-white font-mono text-xs uppercase tracking-wider border border-[#D94E28]/25 transition-colors whitespace-nowrap"
                    >
                      <FileText size={12} />
                      <span>{currentCase.pdfLink.label}</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      <CaseVideoPlayerModal
        activeCase={activeVideoCase}
        playableCases={playableCases}
        onSelectCase={setActiveVideoCase}
        onClose={() => setActiveVideoCase(null)}
      />
    </section>
  );
};

// --- About & Operational Foundations Section (Editorial Warm Obsidian Contrast Band) ---

const AboutSection = () => {
  const { lang, t } = useLanguage();
  const pillars = lang === "zh"
    ? [
        {
          num: "01 / 品牌叙事与内容",
          title: "商业内容、真人秀与目的地婚礼",
          desc: "电影级品牌叙事与内容制片：覆盖《Arch Mist》建筑短片、阿姆斯特丹 RAI 国际展会回放、品牌广告（Aspadz、Hanshow、Ymoas）、原创真人秀《Tram Dating》及 Woerden / 欧洲目的地婚礼电影。",
          link: "/services/creative-agency",
        },
        {
          num: "02 / 企业咨询与合规落地",
          title: "荷兰分公司设立、移民与新能源电池合规",
          desc: "协助海外企业设立荷兰分公司（Bijkantoor）与 BV 子公司、办理 IND 企业移民与高技术移民工作签证，并提供欧盟新能源电池法规（EU 2023/1542）与 EPR 环保合规落地。",
          link: "/services/business-consulting",
        },
        {
          num: "03 / 科技与软件工程",
          title: "DriveViewer iOS 与企业级数字技术",
          desc: "自研驾校管理系统 DriveViewer（已正式上架欧洲区 App Store），并承接跨区域 GDPR 合规企业云平台与全栈科技定制研发。",
          link: "/services/custom-it-services",
        },
      ]
    : lang === "nl"
    ? [
        {
          num: "01 / Storytelling & Content",
          title: "Merkcontent, Televisie & Bruiloftsfilms",
          desc: "Bioscoopwaardige storytelling voor architectuurfilms (Arch Mist), RAI Amsterdam beursverslagen, merkcampagnes (Aspadz, Hanshow, Ymoas), het tv-format ‘Tram Dating’ en bruiloftsfilms in Woerden & Europa.",
          link: "/services/creative-agency",
        },
        {
          num: "02 / Bedrijfsadvies & Compliance",
          title: "Nevenvestiging, Immigratie & Batterijverordening",
          desc: "Ondersteuning voor internationale bedrijven bij het openen van een Nederlands filiaal (Bijkantoor) of BV, IND kennismigrantenvisa en naleving van de EU-Batterijverordening (2023/1542) & EPR.",
          link: "/services/business-consulting",
        },
        {
          num: "03 / Technologie",
          title: "DriveViewer iOS & Bedrijfssoftware",
          desc: "Eigen rijschoolplatform DriveViewer (live in de App Store) gecombineerd met AVG/GDPR-conforme cloudarchitecturen en maatwerkapplicaties.",
          link: "/services/custom-it-services",
        },
      ]
    : [
        {
          num: "01 / Storytelling & Content",
          title: "Brand Content, Broadcast & Weddings",
          desc: "Cinema-grade storytelling for architectural films (Arch Mist), Amsterdam RAI exhibitions, brand campaigns (Aspadz, Hanshow, Ymoas), the reality series ‘Tram Dating’, and Woerden & European weddings.",
          link: "/services/creative-agency",
        },
        {
          num: "02 / Corporate Consulting",
          title: "Branch Office, Immigration & Battery Compliance",
          desc: "Helping international enterprises open Dutch branch offices (Bijkantoor) & BVs, manage IND corporate immigration & Kennismigrant visas, and comply with EU New Energy Battery Regulation & EPR.",
          link: "/services/business-consulting",
        },
        {
          num: "03 / Technology",
          title: "DriveViewer & Enterprise Technology",
          desc: "Proprietary iOS platform for modern driving schools live on the App Store, coupled with multi-region GDPR cloud technology and custom engineering.",
          link: "/services/custom-it-services",
        },
      ];

  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-36 px-6 md:px-12 bg-[#161514] text-[#F6F4EF] border-b border-white/10">
      {/* Subtle Exhibition Wall Atmospheric Lighting & Architectural Grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none">
        <div
          className="absolute -top-40 right-[-10%] w-[540px] h-[540px] rounded-full opacity-25 blur-[130px]"
          style={{
            background: "radial-gradient(circle, rgba(217,78,40,0.42) 0%, rgba(22,21,20,0) 70%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(246,244,239,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(246,244,239,0.06) 1px, transparent 1px)",
            backgroundSize: "96px 96px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <EditorialBlock className="lg:col-span-5">
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-3">
              {t("Agency Foundations", "机构基石与概况", "Fundamenten van het Bureau")}
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#F6F4EF] mb-8 leading-tight">
              {lang === "zh" ? (
                <>
                  扎根阿姆斯特丹，<span className="italic text-[#D94E28] font-normal">协同连接</span>欧亚跨境业务。
                </>
              ) : lang === "nl" ? (
                <>
                  Geworteld in Amsterdam, <span className="italic text-[#D94E28] font-normal">Actief</span> Over Grenzen Heen.
                </>
              ) : (
                <>
                  Rooted in Amsterdam, <span className="italic text-[#D94E28] font-normal">Operating</span> Across Continents.
                </>
              )}
            </h2>
            <div className="space-y-6 text-[#F6F4EF]/75 font-light leading-relaxed text-base">
              <p>
                {t(
                  "The Netherlands represents the optimal European gateway for creative production, commerce, and digital infrastructure. However, film crews, international founders, and technology ventures frequently encounter bureaucratic friction, cultural distance, and fragmented execution.",
                  "荷兰是欧洲商业落地、创意影像制片与数字基础设施的理想门户。但跨国品牌团队、出海创始人在当地往往面临行政沟通壁垒、文化语境差异与落地资源分散等挑战。",
                  "Nederland vormt de ideale Europese toegangspoort voor hoogwaardige contentproductie, internationaal ondernemerschap en digitale infrastructuur. Toch lopen internationale oprichters en filmteams vaak tegen culturele afstand, regelgeving en versnipperde uitvoering aan."
                )}
              </p>
              <p>
                {t(
                  "YEAH Agency Amsterdam eliminates that friction through three focused, sovereign practices. Whether producing broadcast commercials and architectural films, navigating Dutch corporate incorporation, or engineering proprietary iOS software like DriveViewer — we deliver direct execution with European institutional rigor.",
                  "YEAH Agency Amsterdam 通过三大高度专注的自营核心业务消除跨国阻力。无论是商业影视与建筑影像制作、荷兰公司注册与合规派遣，还是打造如 DriveViewer 等 iOS 自研产品——我们都以阿姆斯特丹本地化专业标准直营交付。",
                  "YEAH Agency Amsterdam neemt die drempels weg met drie zelfstandige praktijken onder één dak. Van reclamefilms en architectuurcinema tot Nederlandse vestiging en maatwerksoftware zoals DriveViewer: wij leveren directe uitvoering met Amsterdamse precisie."
                )}
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-white/15 grid grid-cols-3 gap-6 text-left">
              <div>
                <span className="text-2xl md:text-3xl font-serif text-white block">
                  <CountUpMetric target={2020} startFrom={2010} durationMs={900} />
                </span>
                <span className="text-[10px] font-mono text-[#F6F4EF]/55 uppercase tracking-wider">
                  {t("Established", "创立年份", "Opgericht")}
                </span>
              </div>
              <div>
                <span className="text-2xl md:text-3xl font-serif text-white block">
                  {t("AMS", "阿姆斯特丹", "AMS")}
                </span>
                <span className="text-[10px] font-mono text-[#F6F4EF]/55 uppercase tracking-wider">
                  {t("Headquarters", "总部所在", "Hoofdkantoor")}
                </span>
              </div>
              <div>
                <span className="text-xl md:text-2xl font-serif text-[#D94E28] block tabular-nums">
                  76958663
                </span>
                <span className="text-[10px] font-mono text-[#F6F4EF]/55 uppercase tracking-wider">
                  {t("KVK-nummer", "荷兰商会注册号", "KVK-nummer")}
                </span>
              </div>
            </div>
          </EditorialBlock>

          <motion.div
            variants={editorialStaggerContainer}
            initial="hidden"
            whileInView="visible"
            exit="exit"
            viewport={{ once: false, amount: "some" }}
            className="lg:col-span-7 grid grid-cols-1 gap-4"
          >
            {pillars.map((item) => (
              <motion.div key={item.num} variants={editorialCardVariants}>
                <Link to={item.link} data-cursor="VIEW ↗" className="block group">
                  <SpotlightSurface
                    spotlightColor="rgba(217, 78, 40, 0.16)"
                    radius={320}
                    className="p-8 bg-white/[0.04] group-hover:bg-white/[0.07] border border-white/10 group-hover:border-[#D94E28]/50 transition-all duration-300 overflow-hidden"
                  >
                    <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#D94E28] scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300" />
                    <div className="relative z-10 flex items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-mono text-[#D94E28] block mb-2">{item.num}</span>
                        <h4 className="text-lg font-serif text-white mb-2 group-hover:text-[#F6F4EF] transition-colors">{item.title}</h4>
                        <p className="text-xs text-[#F6F4EF]/70 leading-relaxed font-light">{item.desc}</p>
                      </div>
                      <ArrowUpRight size={16} className="text-white/30 group-hover:text-[#D94E28] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
                    </div>
                  </SpotlightSurface>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// --- Contact & Direct Inquiries ---

const Contact = ({ onOpenContact }: { onOpenContact?: (practiceId?: string) => void }) => {
  const { lang, t } = useLanguage();
  const localizedServices = SERVICES.map((s) => getLocalizedService(s, lang));
  const [selectedPractice, setSelectedPractice] = useState<string>("creative-agency");
  const [copiedField, setCopiedField] = useState<"email" | "wechat" | null>(null);

  const handleCopy = (value: string, field: "email" | "wechat") => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2200);
  };

  return (
    <section id="contact" className="py-24 md:py-36 px-6 md:px-12 bg-[#F6F4EF] border-b border-[#141413]/10">
      <div className="max-w-4xl mx-auto text-center">
        <EditorialBlock>
          <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-4">
            {t("Direct Engagement", "直接联系与项目对接", "Direct Contact")}
          </span>
          <h2 className="text-4xl md:text-7xl font-serif text-[#141413] mb-6">
            {lang === "zh" ? (
              <>
                发起<span className="italic font-normal">合作咨询</span>
              </>
            ) : lang === "nl" ? (
              <>
                Start een <span className="italic font-normal">Aanvraag</span>
              </>
            ) : (
              <>
                Initiate an <span className="italic font-normal">Inquiry</span>
              </>
            )}
          </h2>
          <p className="text-base md:text-xl text-[#141413]/70 font-light max-w-2xl mx-auto mb-12">
            {t(
              "Message our Amsterdam partners directly on WhatsApp or WeChat, or submit an online brief without leaving the page.",
              "您可直接添加阿姆斯特丹合伙人 WhatsApp 或微信沟通，或直接在页面内提交在线项目需求。",
              "Stuur ons direct een bericht via WhatsApp of WeChat, of dien uw projectbriefing online in zonder deze pagina te verlaten."
            )}
          </p>
        </EditorialBlock>

        {/* Practice Selector & Instant Direct Channels */}
        <EditorialBlock delay={0.1} className="bg-white border border-[#141413]/12 p-6 md:p-8 rounded-sm text-left max-w-3xl mx-auto mb-10 shadow-[0_16px_40px_rgba(20,20,19,0.05)]">
          <label className="text-xs font-mono uppercase tracking-widest text-[#141413]/60 block mb-3">
            {t("Select Your Primary Area of Interest:", "请选择您希望咨询的核心业务方向：", "Kies uw gewenste vakgebied:")}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            {localizedServices.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedPractice(s.id)}
                className={cn(
                  "relative p-3.5 text-left text-xs font-mono uppercase tracking-wider border transition-colors flex items-center justify-between cursor-pointer z-10",
                  selectedPractice === s.id
                    ? "text-[#F6F4EF] border-[#141413] font-medium"
                    : "bg-[#F6F4EF] text-[#141413]/75 border-[#141413]/12 hover:border-[#D94E28] hover:text-[#141413]"
                )}
              >
                {selectedPractice === s.id && (
                  <motion.span
                    layoutId="contact-practice-bg"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-[#141413] -z-10"
                  />
                )}
                <span>{s.number}. {s.title}</span>
                {selectedPractice === s.id && <CheckCircle2 size={14} className="text-[#D94E28]" />}
              </button>
            ))}
          </div>

          {/* Direct Messaging Grid: WhatsApp, WeChat, Email */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-4 border-y border-[#141413]/10 mb-6">
            <a
              href="https://wa.me/31613939949"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 bg-[#F6F4EF] hover:bg-[#ECE8DF] border border-[#141413]/12 hover:border-[#D94E28] rounded-sm transition-colors flex items-center justify-between gap-2 group"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] block mb-0.5">
                  {t("WhatsApp Direct", "WhatsApp 直连", "Direct WhatsApp")}
                </span>
                <span className="text-xs font-mono font-semibold text-[#141413]">+31 06 13939949</span>
              </div>
              <MessageCircle size={15} className="text-[#D94E28] shrink-0" />
            </a>

            <button
              type="button"
              onClick={() => handleCopy("yyx9534", "wechat")}
              className="p-3.5 bg-[#F6F4EF] hover:bg-[#ECE8DF] border border-[#141413]/12 hover:border-[#D94E28] rounded-sm transition-colors flex items-center justify-between gap-2 text-left cursor-pointer"
              title={t("Click to copy WeChat ID", "点击复制微信号", "Klik om WeChat-ID te kopiëren")}
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] block mb-0.5">
                  WeChat · 微信
                </span>
                <span className="text-xs font-mono font-semibold text-[#141413]">
                  {copiedField === "wechat" ? t("Copied: yyx9534", "已复制: yyx9534", "Gekopieerd: yyx9534") : "yyx9534"}
                </span>
              </div>
              {copiedField === "wechat" ? (
                <Check size={15} className="text-[#D94E28] shrink-0" />
              ) : (
                <Copy size={14} className="text-[#141413]/45 shrink-0" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleCopy("info@yeah-amsterdam.nl", "email")}
              className="p-3.5 bg-[#F6F4EF] hover:bg-[#ECE8DF] border border-[#141413]/12 hover:border-[#D94E28] rounded-sm transition-colors flex items-center justify-between gap-2 text-left cursor-pointer"
              title={t("Click to copy email address", "点击复制邮箱地址", "Klik om e-mailadres te kopiëren")}
            >
              <div className="min-w-0">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#141413]/55 block mb-0.5">
                  {t("Email (Copy)", "官方邮箱（点击复制）", "E-mail (Kopieer)")}
                </span>
                <span className="text-xs font-mono font-medium text-[#141413] truncate block">
                  {copiedField === "email" ? t("Copied!", "已复制！", "Gekopieerd!") : "info@yeah-amsterdam.nl"}
                </span>
              </div>
              {copiedField === "email" ? (
                <Check size={15} className="text-[#D94E28] shrink-0" />
              ) : (
                <Copy size={14} className="text-[#141413]/45 shrink-0" />
              )}
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[#141413]/70">
              <ShieldCheck size={14} className="text-[#D94E28]" />
              <span>{t("KVK-nummer: 76958663 · Amsterdam, NL", "KVK 商会注册号：76958663 · 荷兰阿姆斯特丹", "KVK-nummer: 76958663 · Amsterdam, NL")}</span>
            </div>

            <MagneticWrapper>
              <button 
                type="button"
                onClick={() => onOpenContact?.(selectedPractice)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-[#D94E28] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#141413] transition-colors font-medium cursor-pointer"
              >
                {t("Send Online Inquiry", "发送在线需求", "Verstuur Online Aanvraag")} <ArrowRight size={14} />
              </button>
            </MagneticWrapper>
          </div>
        </EditorialBlock>

        <EditorialBlock delay={0.16}>
          <p className="text-xs font-mono text-[#141413]/50 tracking-wider">
            {t(
              "Typical response turnaround within 24 business hours. Amsterdam time (CET).",
              "阿姆斯特丹时间 (CET) 工作日 24 小时内由合伙人直接回复。",
              "Gebruikelijke reactietijd binnen 24 kantooruren. Amsterdamse tijd (CET)."
            )}
          </p>
        </EditorialBlock>
      </div>
    </section>
  );
};

// --- Footer ---

const Footer = ({ onOpenContact }: { onOpenContact?: () => void }) => {
  const { lang, t } = useLanguage();
  const localizedServices = SERVICES.map((s) => getLocalizedService(s, lang));

  return (
    <footer className="py-16 px-6 md:px-12 bg-[#ECE8DF] text-[#141413]/75 border-t border-[#141413]/12">
      <EditorialBlock className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#141413]/12">
          
          <div className="md:col-span-5">
            <span className="text-2xl font-serif text-[#141413] tracking-widest uppercase block mb-3">YEAH</span>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D94E28] mb-6">
              {t("Full-Service Agency Amsterdam · The Netherlands", "阿姆斯特丹全案服务机构 · 荷兰", "Full-Service Bureau Amsterdam · Nederland")}
            </p>
            <p className="text-xs text-[#141413]/70 leading-relaxed max-w-sm font-light mb-4">
              {t(
                "Full-service Amsterdam agency collective uniting Storytelling & Content (commercial cinema, broadcast & weddings), Corporate Consulting (Dutch branch offices & BVs for foreign firms, corporate immigration, EU new energy battery & EPR compliance), and Technology including DriveViewer.",
                "总部位于荷兰阿姆斯特丹的全案服务机构，主营品牌叙事与内容制作（商业影视与欧洲目的地婚礼电影）、企业合规咨询（海外企业荷兰分公司与 BV 设立、企业移民与工签、欧盟新能源电池与 EPR 合规）以及包括 DriveViewer 在内的前沿科技与软件工程。",
                "Full-service bureau in Amsterdam voor Storytelling & Content (commercials, televisie & bruiloften), Bedrijfsadvies (Nederlandse vestigingen & BV's, kennismigrantenvisa, EU-batterijverordening & EPR) en Technologie waaronder DriveViewer."
              )}
            </p>
            <p className="text-xs font-mono text-[#141413]/80">
              {t("KVK-nummer: 76958663", "KVK 商会注册号：76958663", "KVK-nummer: 76958663")}
            </p>
          </div>

          <div className="md:col-span-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#141413] block mb-4 font-medium">
              {t("The Three Practices", "三大核心业务", "De Drie Disciplines")}
            </span>
            <ul className="space-y-2 text-xs font-mono text-[#141413]/70">
              {localizedServices.map((s) => (
                <li key={s.id}>
                  <Link to={`/services/${s.id}`} className="hover:text-[#D94E28] transition-colors">
                    {s.number}. {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#141413] block mb-4 font-medium">
              {t("Direct Contact & Links", "直接联系与官方入口", "Direct Contact & Links")}
            </span>
            <div className="space-y-2 text-xs font-mono text-[#141413]/75">
              <p>{t("Amsterdam, The Netherlands", "荷兰阿姆斯特丹", "Amsterdam, Nederland")}</p>
              <p>
                WhatsApp:{" "}
                <a
                  href="https://wa.me/31613939949"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#141413] hover:text-[#D94E28] underline underline-offset-4"
                >
                  +31 06 13939949
                </a>
              </p>
              <p>{t("WeChat:", "微信:", "WeChat:")} <span className="text-[#141413] select-all">yyx9534</span></p>
              <p>
                {t("Email:", "邮箱:", "E-mail:")}{" "}
                <span className="text-[#141413] select-all">info@yeah-amsterdam.nl</span>
              </p>
              
              <div className="pt-2 space-y-1.5">
                <div>
                  <a 
                    href="https://apps.apple.com/nl/app/driveviewer/id6765847978?l=en-GB"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#141413]/80 hover:text-[#D94E28] inline-flex items-center gap-1.5 transition-colors"
                  >
                    {t("DriveViewer iOS App", "DriveViewer iOS 应用", "DriveViewer iOS App")} <ExternalLink size={11} />
                  </a>
                </div>
                <div>
                  <a 
                    href="https://yeah-business-amsterdam-m6sjyle.gamma.site/yeah-en"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#141413]/80 hover:text-[#D94E28] inline-flex items-center gap-1.5 transition-colors"
                  >
                    {t("Market Entry Dossier", "荷兰市场落地手册", "Marktintroductie Dossier")} <ExternalLink size={11} />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Global Practice Semantic Quick Jump */}
        <div className="py-8 border-b border-[#141413]/12 text-xs font-mono">
          <span className="text-[#141413]/55 uppercase tracking-widest block mb-3 text-[11px]">
            {t("Sovereign Practice Archive", "核心业务快速索引", "Overzicht van Praktijkgebieden")}
          </span>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[#141413]/70 text-xs">
            <Link to="/services/creative-agency" className="hover:text-[#D94E28] transition-colors">
              {t("• Storytelling & Content — Commercial Films & Architectural Cinema", "• 品牌叙事与内容 — 商业品牌广告与建筑影像", "• Storytelling & Content — Bedrijfsfilms & Architectuurcinema")}
            </Link>
            <Link to="/services/creative-agency" className="hover:text-[#D94E28] transition-colors">
              {t("• Storytelling & Content — Amsterdam RAI Events & Tram Dating", "• 品牌叙事与内容 — 阿姆斯特丹 RAI 展会与《Tram Dating》", "• Storytelling & Content — RAI Amsterdam Events & Tram Dating")}
            </Link>
            <Link to="/services/creative-agency" className="hover:text-[#D94E28] transition-colors">
              {t("• Storytelling & Content — Woerden & Destination Wedding Films", "• 品牌叙事与内容 — Woerden 与欧洲目的地婚礼电影", "• Storytelling & Content — Woerden & Bruiloftsfilms")}
            </Link>
            <Link to="/services/business-consulting" className="hover:text-[#D94E28] transition-colors">
              {t("• Corporate Consulting — Foreign Branch Office (Bijkantoor) & BV Setup", "• 企业咨询 — 境外企业荷兰分公司（Bijkantoor）与 BV 设立", "• Bedrijfsadvies — Bijkantoor & Nederlandse BV Oprichting")}
            </Link>
            <Link to="/services/business-consulting" className="hover:text-[#D94E28] transition-colors">
              {t("• Corporate Consulting — IND Corporate Immigration & Kennismigrant Visas", "• 企业咨询 — 荷兰企业移民、IND 保荐与高技术移民工签", "• Bedrijfsadvies — IND Kennismigranten & Immigratie")}
            </Link>
            <Link to="/services/business-consulting" className="hover:text-[#D94E28] transition-colors">
              {t("• Corporate Consulting — EU New Energy Battery Regulation & EPR", "• 企业咨询 — 欧盟新能源电池合规（EU 2023/1542）与 EPR 注册", "• Bedrijfsadvies — EU Batterijverordening & EPR")}
            </Link>
            <Link to="/services/custom-it-services" className="hover:text-[#D94E28] transition-colors">
              {t("• Technology — DriveViewer Driving School App (iOS)", "• 科技与软件 — DriveViewer 驾校管理应用 (iOS)", "• Technologie — DriveViewer Rijschool App (iOS)")}
            </Link>
            <Link to="/services/custom-it-services" className="hover:text-[#D94E28] transition-colors">
              {t("• Technology — Custom Cloud Architecture & GDPR", "• 科技与软件 — 企业级 GDPR 云架构定制开发", "• Technologie — Maatwerk Cloudarchitectuur & AVG/GDPR")}
            </Link>
          </div>
        </div>

        {/* High-Authority Practice Dossiers & Topic Clusters */}
        <div className="py-8 border-b border-[#141413]/12 text-xs">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[#D94E28] font-mono uppercase tracking-widest text-[11px]">
              {t("Practice Dossiers & Guides", "专业专题实操指南", "Praktijkdossiers & Gidsen")}
            </span>
            <span className="text-[#141413]/50 font-mono text-[10px] uppercase tracking-wider hidden sm:inline">
              {t("Verified Practice Knowledge (01–07)", "机构权威实操知识库 (01–07)", "Geverifieerde Praktijkkennis (01–07)")}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {DETAILED_GUIDES.map((g, idx) => (
              <Link
                key={g.slug}
                to={`/guides/${g.slug}`}
                className={cn(
                  "p-4 bg-[#F6F4EF] border border-[#141413]/12 hover:border-[#D94E28] transition-all group rounded-sm flex flex-col justify-between",
                  idx === 0 && "md:col-span-2 lg:col-span-3"
                )}
              >
                <div>
                  <div className="text-[10px] font-mono text-[#D94E28] uppercase tracking-wider mb-1">
                    {g.category}
                  </div>
                  <h5 className="font-serif text-sm text-[#141413] group-hover:text-[#D94E28] transition-colors mb-1 leading-snug">
                    {g.title}
                  </h5>
                </div>
                <p className="text-[11px] text-[#141413]/65 font-light line-clamp-2 mt-1">
                  {g.subtitle}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Concise Screen-Reader Multilingual Summary */}
        <div className="sr-only" aria-label="Multilingual Agency Overview">
          <p>
            YEAH Agency Amsterdam (KVK-nummer: 76958663) is a full-service agency operating in English, Dutch (Nederlands), Spanish (Español), and Chinese (中文), offering Storytelling &amp; Content production, luxury destination wedding cinema, Dutch branch office &amp; BV setup for overseas enterprises, corporate immigration &amp; Kennismigrant visas, EU new energy battery &amp; EPR compliance, and DriveViewer iOS technology. WhatsApp: +31 06 13939949, WeChat: yyx9534, Email: info@yeah-amsterdam.nl.
          </p>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono uppercase tracking-widest text-[#141413]/55">
          <div>© {new Date().getFullYear()} YEAH Agency Amsterdam. {t("All Rights Reserved.", "保留所有权利。", "Alle Rechten Voorbehouden.")}</div>
          <div className="flex flex-wrap gap-6">
            <span>KVK-nummer: 76958663</span>
            <span>{t("Dutch Registered Practice", "荷兰正式注册机构", "Geregistreerd in Nederland")}</span>
            <span>{t("GDPR Compliant", "符合欧盟 GDPR 合规标准", "AVG / GDPR Conform")}</span>
          </div>
        </div>
      </EditorialBlock>
    </footer>
  );
};

// --- Subpage FAQ Component ---

const SubpageFAQSection = ({ service }: { service: ServiceDefinition }) => {
  const { lang, t } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!service.faqs || service.faqs.length === 0) return null;

  return (
    <div className="py-20 border-b border-[#141413]/12">
      <div className="max-w-2xl mb-12">
        <div className="inline-flex items-center gap-2 text-[#D94E28] text-[11px] font-mono uppercase tracking-widest mb-3">
          <HelpCircle size={12} />
          <span>{t("Practice Guide & FAQ", "业务指南与常见问题", "Praktijkgids & Veelgestelde Vragen")}</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-serif text-[#141413]">
          {t("Frequently Answered Questions", "客户常见问题解答", "Veelgestelde Vragen")}
        </h2>
        <p className="text-xs font-mono text-[#141413]/55 uppercase tracking-wider mt-2">
          {lang === "zh"
            ? `关于「${service.title}」的核心执行与交付说明`
            : lang === "nl"
            ? `Belangrijke aandachtspunten rondom ${service.title}`
            : `Key considerations regarding ${service.title}`}
        </p>
      </div>

      <div className="space-y-4 max-w-4xl">
        {service.faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div 
              key={idx}
              className="bg-white border border-[#141413]/12 transition-all overflow-hidden"
            >
              <button 
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 group cursor-pointer"
              >
                <span className="text-base font-serif text-[#141413] group-hover:text-[#D94E28] transition-colors">
                  {faq.q}
                </span>
                <ChevronDown 
                  size={16} 
                  className={cn(
                    "text-[#141413]/50 transition-transform shrink-0",
                    isOpen && "rotate-180 text-[#D94E28]"
                  )} 
                />
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-sm text-[#141413]/75 font-light leading-relaxed border-t border-[#141413]/8 pt-4">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// --- Dedicated Practice Subpage View ---

const ServicePage = ({
  defaultId,
  onOpenContact,
}: {
  defaultId?: string;
  onOpenContact?: (practiceId?: string, defaultSubject?: string) => void;
}) => {
  const params = useParams();
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const id = defaultId || params.id;
  const [activeVideoCase, setActiveVideoCase] = useState<CaseStudy | null>(null);

  const rawService = SERVICES.find((s) => s.id === id);
  const service = rawService ? getLocalizedService(rawService, lang) : undefined;

  useEffect(() => {
    setActiveVideoCase(null);
    if (!rawService && id) {
      navigate("/");
    }
  }, [rawService, id, navigate]);

  const serviceUrl = rawService ? `https://yeah-amsterdam.nl/services/${rawService.id}` : "https://yeah-amsterdam.nl/";
  const serviceSchema = rawService
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "YEAH Agency Amsterdam", item: "https://yeah-amsterdam.nl/" },
              { "@type": "ListItem", position: 2, name: rawService.title, item: serviceUrl },
            ],
          },
          {
            "@type": "Service",
            name: rawService.title,
            serviceType: rawService.badge,
            description: `${rawService.desc} ${rawService.longOverview}`,
            url: serviceUrl,
            provider: { "@id": "https://yeah-amsterdam.nl/#organization" },
            areaServed: ["Netherlands", "European Union", "China", "United States"],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `${rawService.title} Deliverables`,
              itemListElement: rawService.scopeList.map((item) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: item.title,
                  description: item.desc,
                },
              })),
            },
          },
          ...(rawService.faqs && rawService.faqs.length > 0
            ? [
                {
                  "@type": "FAQPage",
                  mainEntity: rawService.faqs.map((faq) => ({
                    "@type": "Question",
                    name: faq.q,
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: faq.a,
                    },
                  })),
                },
              ]
            : []),
          ...(rawService.id === "creative-agency" ? buildVideoObjectSchemas() : []),
        ],
      }
    : null;

  const rawRelatedCases = rawService ? CASE_STUDIES.filter((c) => c.serviceId === rawService.id) : [];
  const relatedCases = rawRelatedCases.map((c) => getLocalizedCase(c, lang));
  const dynamicCaseKeywords = rawRelatedCases
    .flatMap((c) => c.seoKeywords || [])
    .slice(0, 36)
    .join(", ");

  usePageSEO({
    title: service ? `${service.title} | YEAH Agency Amsterdam` : "YEAH Agency Amsterdam",
    description: service
      ? `${service.desc.slice(0, 154)}`
      : "YEAH Agency Amsterdam",
    keywords: rawService
      ? [
          rawService.title,
          "YEAH Agency Amsterdam",
          rawService.badge,
          ...rawService.scopeList.map((s) => s.title),
          ...(dynamicCaseKeywords ? [dynamicCaseKeywords] : []),
        ].join(", ")
      : undefined,
    canonicalUrl: serviceUrl,
    ogImage: rawService?.heroImage,
    structuredData: serviceSchema,
  });

  if (!service || !rawService) return null;

  const playableCases = relatedCases.filter((c) => Boolean(c.embedUrl));
  const otherLocalizedServices = SERVICES.filter((s) => s.id !== id).map((s) => getLocalizedService(s, lang));

  return (
    <div className="pt-32 pb-28 px-6 md:px-12 bg-[#F6F4EF] min-h-screen text-[#141413]">
      <div className="max-w-7xl mx-auto">
        
        {/* Navigation Breadcrumb */}
        <EditorialBlock className="mb-10 flex items-center justify-between">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#141413]/60 hover:text-[#D94E28] transition-colors"
          >
            <ArrowLeft size={14} /> {t("Back to Agency Home", "返回机构首页", "Terug naar Home")}
          </Link>
          <div className="text-xs font-mono text-[#141413]/50 uppercase tracking-widest tabular-nums">
            {t(`Practice Division ${service.number} / 03`, `核心业务板块 ${service.number} / 03`, `Discipline ${service.number} / 03`)}
          </div>
        </EditorialBlock>

        {/* Subpage Hero */}
        <EditorialBlock delay={0.05} className="pb-16 border-b border-[#141413]/12">
          <div className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#D94E28] mb-5">
            {service.badge}
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif text-[#141413] mb-6 leading-tight max-w-4xl text-balance">
            {service.title}
          </h1>

          {service.subBrand && (
            <p className="text-sm md:text-base font-mono text-[#141413]/55 uppercase tracking-widest mb-6">
              {service.subBrand}
            </p>
          )}

          <p className="text-lg md:text-2xl text-[#141413]/80 font-light max-w-3xl leading-relaxed mb-10">
            {service.tagline}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 border-t border-[#141413]/12 items-start">
            <div className="lg:col-span-8">
              <p className="text-base text-[#141413]/75 font-light leading-relaxed">
                {service.longOverview}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onOpenContact?.(service.id, t(`Inquiry for ${service.title}`, `咨询：${service.title}`, `Aanvraag voor ${service.title}`))}
                className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 bg-[#141413] text-[#F6F4EF] font-mono text-xs uppercase tracking-widest hover:bg-[#D94E28] hover:text-white transition-colors font-medium cursor-pointer"
              >
                {t("Inquire With Practice Partners", "联系该板块合伙人", "Neem Contact Op met Partners")} <ArrowRight size={14} />
              </button>
              <a
                href={`https://wa.me/31613939949?text=${encodeURIComponent(`Hello YEAH Agency Amsterdam, I have an inquiry regarding ${rawService.title}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-white hover:bg-[#ECE8DF] text-[#141413] font-mono text-xs uppercase tracking-wider border border-[#141413]/15 transition-colors"
              >
                <MessageCircle size={13} className="text-[#D94E28]" />
                <span>WhatsApp +31 06 13939949</span>
              </a>
              {service.externalUrl && (
                <a 
                  href={service.externalUrl.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-white hover:bg-[#ECE8DF] text-[#141413] font-mono text-xs uppercase tracking-wider border border-[#141413]/15 transition-colors"
                >
                  <span>{service.externalUrl.label}</span>
                  <ExternalLink size={13} />
                </a>
              )}
              {service.pdfUrl && (
                <a 
                  href={service.pdfUrl.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#D94E28]/10 hover:bg-[#D94E28] text-[#D94E28] hover:text-white font-mono text-xs uppercase tracking-wider border border-[#D94E28]/30 transition-all font-medium"
                >
                  <FileText size={14} />
                  <span>{service.pdfUrl.label}</span>
                  <ExternalLink size={13} />
                </a>
              )}
            </div>
          </div>
        </EditorialBlock>

        {/* Metric Badges */}
        <motion.div
          variants={editorialStaggerContainer}
          initial="hidden"
          whileInView="visible"
          exit="exit"
          viewport={{ once: false, amount: "some" }}
          className="py-12 border-b border-[#141413]/12 grid grid-cols-1 sm:grid-cols-3 gap-8"
        >
          {service.metrics.map((m, idx) => (
            <motion.div key={idx} variants={editorialCardVariants} className="bg-white border border-[#141413]/10 p-6">
              <span className="text-3xl md:text-4xl font-serif text-[#141413] block mb-1 tabular-nums">{m.value}</span>
              <span className="text-xs font-mono text-[#141413]/55 uppercase tracking-wider block">{m.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Featured Spotlight (Warm Obsidian Contrast Showcase Frame) */}
        {service.featuredSpotlight && (
          <EditorialBlock className="py-20 border-b border-[#141413]/12">
            <div className="bg-[#161514] text-[#F6F4EF] p-8 md:p-12 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#D94E28] block mb-2">
                    {service.featuredSpotlight.badge}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-serif text-white mb-2">
                    {service.featuredSpotlight.title}
                  </h3>
                  <p className="text-xs font-mono text-[#F6F4EF]/60 uppercase tracking-wider mb-6">
                    {service.featuredSpotlight.subtitle}
                  </p>
                  <p className="text-sm text-[#F6F4EF]/80 font-light leading-relaxed mb-8">
                    {service.featuredSpotlight.description}
                  </p>

                  <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/15 mb-8">
                    {service.featuredSpotlight.stats.map((st, stIdx) => (
                      <div key={stIdx}>
                        <span className="text-sm md:text-base font-serif text-white block">{st.value}</span>
                        <span className="text-[10px] font-mono text-[#F6F4EF]/50 uppercase">{st.label}</span>
                      </div>
                    ))}
                  </div>

                  {service.featuredSpotlight.link && (
                    <a
                      href={service.featuredSpotlight.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D94E28] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#F6F4EF] hover:text-[#141413] transition-colors font-medium"
                    >
                      {service.featuredSpotlight.pdfUrl || service.featuredSpotlight.link.url.includes("shorturl") || service.featuredSpotlight.link.url.endsWith(".pdf") ? (
                        <>
                          <FileText size={14} />
                          <span>{service.featuredSpotlight.link.label}</span>
                          <ExternalLink size={13} />
                        </>
                      ) : (
                        <>
                          <span>{t("Visit", "访问", "Bezoek")} {service.featuredSpotlight.link.label}</span>
                          <ExternalLink size={13} />
                        </>
                      )}
                    </a>
                  )}
                </div>

                <div className="lg:col-span-5">
                  {service.featuredSpotlight.pdfUrl ? (
                    <a 
                      href={service.featuredSpotlight.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="OPEN PDF ↗"
                      className="block relative aspect-[4/3] overflow-hidden border border-white/15 group cursor-pointer"
                      title={service.featuredSpotlight.title}
                    >
                      <img 
                        src={service.featuredSpotlight.image} 
                        alt={service.featuredSpotlight.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover contrast-110 group-hover:scale-105 transition-all duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/25 group-hover:bg-black/5 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity px-4 py-2 bg-[#F6F4EF] text-[#141413] font-mono text-xs uppercase tracking-widest flex items-center gap-2">
                          <FileText size={14} className="text-[#D94E28]" /> {t("Open Monograph PDF ↗", "打开 PDF 专著 ↗", "Open Monografie PDF ↗")}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3 bg-[#141413]/90 backdrop-blur-md px-3 py-1 text-[11px] font-mono text-white flex items-center gap-1.5">
                        <FileText size={12} className="text-[#D94E28]" />
                        <span>{t("Official Monograph & Portfolio (PDF)", "官方专著与作品集 (PDF)", "Officiële Monografie & Portfolio (PDF)")}</span>
                      </div>
                    </a>
                  ) : (
                    <div className="relative aspect-[4/3] overflow-hidden border border-white/15">
                      <img 
                        src={service.featuredSpotlight.image} 
                        alt={service.featuredSpotlight.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover saturate-[1.05] hover:scale-105 transition-all duration-700"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </EditorialBlock>
        )}

        {/* Dedicated Case Studies for this Practice (Placed ahead of Scope & Methodology) */}
        <div className="py-20 border-b border-[#141413]/12">
          <EditorialBlock className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-3">
                {t("Case History", "精选案例实录", "Caseoverzicht")}
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#141413]">
                {t("Documented Case Studies", "代表性案例与作品展示", "Gedocumenteerde Cases")}
              </h2>
            </div>
            <p className="text-xs font-mono text-[#141413]/55 uppercase tracking-wider">
              {lang === "zh"
                ? `${relatedCases.length} 个已核验交付案例`
                : lang === "nl"
                ? `${relatedCases.length} ${relatedCases.length === 1 ? "geverifieerde case" : "geverifieerde projecten"}`
                : `${relatedCases.length} ${relatedCases.length === 1 ? "Verified Case Study" : "Verified Engagements"}`}
            </p>
          </EditorialBlock>

          <motion.div
            variants={editorialStaggerContainer}
            initial="hidden"
            whileInView="visible"
            exit="exit"
            viewport={{ once: false, amount: "some" }}
            className={cn(
              "grid gap-8",
              relatedCases.length === 1 ? "grid-cols-1 max-w-4xl" : "grid-cols-1 md:grid-cols-2"
            )}
          >
            {relatedCases.map((cs) => (
              <motion.div key={cs.id} variants={editorialCardVariants} className="bg-white border border-[#141413]/12 overflow-hidden flex flex-col justify-between group">
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#ECE8DF]">
                    {cs.pdfLink ? (
                      <a 
                        href={cs.pdfLink.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        data-cursor="OPEN PDF ↗"
                        className="block w-full h-full relative group/img cursor-pointer"
                        title={cs.pdfLink.label}
                      >
                        <img 
                          src={cs.image} 
                          alt={cs.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover saturate-[1.06] group-hover/img:scale-105 transition-all duration-700"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute bottom-3 right-3 z-10 bg-[#F6F4EF]/95 backdrop-blur-md px-2.5 py-1 text-[#141413] text-[10px] font-mono uppercase tracking-widest flex items-center gap-1.5 group-hover/img:bg-[#D94E28] group-hover/img:text-white transition-colors">
                          <FileText size={11} />
                          <span>{t("PDF Monograph ↗", "PDF 手册 ↗", "PDF Monografie ↗")}</span>
                        </div>
                      </a>
                    ) : cs.embedUrl ? (
                      <button
                        type="button"
                        onClick={() => setActiveVideoCase(cs)}
                        data-cursor="PLAY FILM ▶"
                        className="block w-full h-full relative group/play cursor-pointer text-left focus:outline-none"
                        aria-label={`Play ${cs.title} in page`}
                      >
                        <img 
                          src={cs.image} 
                          alt={`${cs.title} — ${cs.clientCategory}`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover saturate-[1.06] group-hover/play:scale-105 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/75 via-[#141413]/15 to-transparent group-hover/play:from-[#141413]/60 transition-colors" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="w-14 h-14 rounded-full bg-[#F6F4EF]/95 text-[#141413] group-hover/play:bg-[#D94E28] group-hover/play:text-white group-hover/play:scale-110 transition-all duration-300 shadow-[0_12px_32px_rgba(0,0,0,0.4)] flex items-center justify-center">
                            <Play size={20} className="ml-0.5 fill-current" />
                          </span>
                        </div>
                        <div className="absolute bottom-3 right-3 z-10 bg-[#141413]/90 backdrop-blur-md px-3 py-1.5 text-[#F6F4EF] text-[10px] font-mono uppercase tracking-widest flex items-center gap-1.5 group-hover/play:bg-[#D94E28] transition-colors">
                          <Play size={10} className="fill-current" />
                          <span>{t("Play In-Page", "页内直接播放", "Direct Afspelen")}</span>
                        </div>
                      </button>
                    ) : (
                      <img 
                        src={cs.image} 
                        alt={`${cs.title} — ${cs.clientCategory}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover saturate-[1.06] group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div className="absolute top-4 left-4 z-10 pointer-events-none">
                      <span className="text-[10px] font-mono uppercase tracking-widest bg-[#F6F4EF]/95 px-3 py-1 text-[#141413]">
                        {cs.tag}
                      </span>
                    </div>
                  </div>

                  <div className="p-8">
                    <span className="text-[11px] font-mono text-[#D94E28] uppercase tracking-wider block mb-2">
                      {cs.clientCategory}
                    </span>
                    <h3 className="text-2xl font-serif text-[#141413] mb-4 italic">
                      {cs.title}
                    </h3>
                    <p className="text-sm text-[#141413]/75 font-light leading-relaxed mb-6">
                      {cs.summary}
                    </p>

                    <div className="space-y-4 pt-4 border-t border-[#141413]/10 text-xs">
                      <div>
                        <strong className="text-[#141413] font-mono uppercase tracking-wider block mb-1">
                          {t("Challenge:", "项目难点：", "Uitdaging:")}
                        </strong>
                        <p className="text-[#141413]/70 font-light">{cs.challenge}</p>
                      </div>
                      <div>
                        <strong className="text-[#141413] font-mono uppercase tracking-wider block mb-1">
                          {t("Strategic Solution:", "执行方案：", "Oplossing:")}
                        </strong>
                        <p className="text-[#141413]/70 font-light">{cs.solution}</p>
                      </div>
                      <div>
                        <strong className="text-[#141413] font-mono uppercase tracking-wider block mb-2">
                          {t("Key Scope & Deliverables:", "核心交付内容：", "Scope & Oplevering:")}
                        </strong>
                        <ul className="space-y-1 text-[#141413]/70">
                          {cs.deliverables.map((d, dIdx) => (
                            <li key={dIdx} className="flex items-start gap-2">
                              <span className="text-[#D94E28]">•</span>
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      {cs.seoKeywords && cs.seoKeywords.length > 0 && (
                        <div className="pt-3 border-t border-[#141413]/8">
                          <strong className="text-[#141413]/60 font-mono text-[10px] uppercase tracking-wider block mb-1">
                            {t("Specialty & Regional Focus:", "领域与地域覆盖：", "Specialisatie & Regio:")}
                          </strong>
                          <p className="text-[11px] text-[#141413]/65 font-light leading-relaxed">
                            {cs.seoKeywords.join(" · ")}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-8 pt-0 space-y-4">
                  <div className="p-4 bg-[#F6F4EF] border border-[#141413]/10 rounded-sm">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] flex items-center gap-1.5 mb-1">
                      <CheckCircle2 size={12} /> {t("Results & Measured Impact", "最终成果与量化表现", "Resultaat & Impact")}
                    </span>
                    <p className="text-xs text-[#141413]/80 font-light">{cs.outcome}</p>
                  </div>

                  {(cs.embedUrl || cs.externalLink) && (
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {cs.embedUrl && (
                        <button
                          type="button"
                          onClick={() => setActiveVideoCase(cs)}
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#141413] text-[#F6F4EF] hover:bg-[#D94E28] hover:text-white font-mono text-xs uppercase tracking-wider transition-colors font-medium cursor-pointer"
                        >
                          <Play size={12} className="fill-current" />
                          <span>{t("Play Film / Showcase", "在线播放短片", "Bekijk Film")}</span>
                        </button>
                      )}

                      {cs.externalLink && (
                        <a
                          href={cs.externalLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-mono text-[#141413]/75 hover:text-[#D94E28] transition-colors uppercase tracking-wider py-2"
                        >
                          <span>{cs.externalLink.label}</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  )}

                  {cs.pdfLink && (
                    <a
                      href={cs.pdfLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 bg-[#141413] text-[#F6F4EF] font-mono text-xs uppercase tracking-wider hover:bg-[#D94E28] hover:text-white transition-colors font-medium"
                    >
                      <FileText size={14} />
                      <span>{cs.pdfLink.label}</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Transparent Investment & Starting Rate Card (when available for practice) */}
        {service.rateCard && (
          <div className="py-20 border-b border-[#141413]/12">
            <EditorialBlock className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
              <div className="max-w-2xl">
                <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-3">
                  {service.rateCard.eyebrow}
                </span>
                <h2 className="text-3xl md:text-4xl font-serif text-[#141413] mb-3">
                  {service.rateCard.title}
                </h2>
                <p className="text-sm text-[#141413]/75 font-light leading-relaxed">
                  {service.rateCard.subtitle}
                </p>
              </div>
              <div className="px-4 py-2.5 bg-[#ECE8DF] border border-[#141413]/15 text-[11px] font-mono uppercase tracking-wider text-[#141413] shrink-0">
                {service.rateCard.taxNote}
              </div>
            </EditorialBlock>

            {/* Project-Based Turnkey Tiers */}
            <motion.div
              variants={editorialStaggerContainer}
              initial="hidden"
              whileInView="visible"
              exit="exit"
              viewport={{ once: false, amount: "some" }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10"
            >
              {service.rateCard.tiers.map((tier, idx) => (
                <motion.div
                  key={idx}
                  variants={editorialCardVariants}
                  className="bg-white border border-[#141413]/12 hover:border-[#D94E28]/60 transition-colors p-7 flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <span className="text-xs font-mono text-[#D94E28] uppercase tracking-wider">
                        0{idx + 1} · {t("Project Package", "项目制套餐", "Projectpakket")}
                      </span>
                      <span className="text-[10px] font-mono text-[#141413]/55 uppercase tracking-wider">
                        {tier.vatNote}
                      </span>
                    </div>
                    <h3 className="text-xl font-serif text-[#141413] mb-3">{tier.category}</h3>
                    <div className="text-2xl md:text-3xl font-serif text-[#D94E28] tabular-nums mb-4">
                      {tier.price}
                    </div>
                    <p className="text-xs text-[#141413]/75 leading-relaxed font-light border-t border-[#141413]/10 pt-4">
                      {tier.deliverables}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenContact?.(
                        service.id,
                        `${tier.category} (${tier.price} ${tier.vatNote})`
                      )
                    }
                    className="w-full py-3 px-4 bg-[#F6F4EF] hover:bg-[#141413] text-[#141413] hover:text-[#F6F4EF] border border-[#141413]/15 font-mono text-[11px] uppercase tracking-widest transition-colors flex items-center justify-between cursor-pointer"
                  >
                    <span>{t("Request Quote for This Scope", "咨询该档位定制报价", "Vraag Offerte voor Dit Pakket")}</span>
                    <ArrowRight size={13} />
                  </button>
                </motion.div>
              ))}
            </motion.div>

            {/* Standard Deliverable Guarantees + Ring A10 Travel Policy */}
            <EditorialBlock className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
              {service.rateCard.includedGuarantees.map((g, gIdx) => (
                <div key={gIdx} className="p-5 bg-[#F6F4EF] border border-[#141413]/12">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#141413] font-medium mb-1.5">
                    <CheckCircle2 size={14} className="text-[#D94E28] shrink-0" />
                    <span>{g.title}</span>
                  </div>
                  <p className="text-xs text-[#141413]/70 font-light leading-relaxed">{g.detail}</p>
                </div>
              ))}
              <div className="p-5 bg-[#161514] text-[#F6F4EF] border border-[#141413]">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#D94E28] font-medium mb-1.5">
                  <ShieldCheck size={14} className="shrink-0" />
                  <span>{service.rateCard.travelPolicy.label}</span>
                </div>
                <p className="text-xs text-[#F6F4EF]/80 font-light leading-relaxed">
                  {service.rateCard.travelPolicy.detail}
                </p>
              </div>
            </EditorialBlock>

            {/* Shoot-Only Crew & Post-Production Day Rates */}
            <EditorialBlock className="bg-white border border-[#141413]/12 p-7 md:p-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#141413]/10 mb-6">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#D94E28] block mb-1.5">
                    {t("Agency & Production Fixer Benchmarks", "代理商协同与纯拍摄基准", "Richtprijzen voor Bureaus & Alleen Filmen")}
                  </span>
                  <h3 className="text-2xl font-serif text-[#141413]">{service.rateCard.dayRatesTitle}</h3>
                </div>
                <p className="text-xs text-[#141413]/65 font-light max-w-md">
                  {service.rateCard.dayRatesSubtitle}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {service.rateCard.dayRates.map((dr, drIdx) => (
                  <div key={drIdx} className="p-5 bg-[#F6F4EF]/75 border border-[#141413]/10 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-[#141413]/65 mb-2">
                        {dr.label}
                      </div>
                      <div className="text-xl font-serif text-[#141413] tabular-nums mb-2">
                        {dr.rate}
                      </div>
                    </div>
                    <p className="text-xs text-[#141413]/70 font-light leading-relaxed">
                      {dr.detail}
                    </p>
                  </div>
                ))}
              </div>
            </EditorialBlock>
          </div>
        )}

        {/* Scope of Practice & Capabilities */}
        <div className="py-20 border-b border-[#141413]/12">
          <EditorialBlock className="max-w-2xl mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-3">
              {t("Service Architecture", "核心服务矩阵", "Dienstarchitectuur")}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-[#141413]">
              {t("Full Scope of Deliverables", "完整服务范围与交付清单", "Volledig Pakket & Oplevering")}
            </h2>
          </EditorialBlock>

          <motion.div
            variants={editorialStaggerContainer}
            initial="hidden"
            whileInView="visible"
            exit="exit"
            viewport={{ once: false, amount: "some" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {service.scopeList.map((item, idx) => (
              <motion.div key={idx} variants={editorialCardVariants} className="p-8 bg-white border border-[#141413]/12 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono text-[#D94E28] block mb-4">0{idx + 1}</span>
                  <h3 className="text-lg font-serif text-[#141413] mb-3">{item.title}</h3>
                  <p className="text-xs text-[#141413]/70 leading-relaxed font-light">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Methodology Roadmap */}
        <div className="py-20 border-b border-[#141413]/12">
          <EditorialBlock className="max-w-2xl mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-3">
              {t("Working Process", "工作方法论", "Werkwijze")}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-[#141413]">
              {t("Methodology & Execution Pipeline", "标准执行流与交付管线", "Methodiek & Proces")}
            </h2>
          </EditorialBlock>

          <motion.div
            variants={editorialStaggerContainer}
            initial="hidden"
            whileInView="visible"
            exit="exit"
            viewport={{ once: false, amount: "some" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {service.methodologySteps.map((step, idx) => (
              <motion.div key={idx} variants={editorialCardVariants} className="p-6 bg-white border border-[#141413]/12">
                <span className="text-2xl font-serif text-[#D94E28] block mb-2 tabular-nums">{step.step}</span>
                <h4 className="text-sm font-mono uppercase tracking-wider text-[#141413] font-medium mb-3">{step.title}</h4>
                <p className="text-xs text-[#141413]/70 font-light leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Practice FAQ Guide */}
        <EditorialBlock>
          <SubpageFAQSection service={service} />
        </EditorialBlock>

        {/* Related Authoritative Practice Dossiers (Topic-Cluster Internal Links) */}
        {DETAILED_GUIDES.some((g) => g.relatedPracticeId === service.id) && (
          <EditorialBlock className="pt-16 pb-4">
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-3">
              {t("Practice Dossiers & Field Manuals", "专业实操指南与深度手册", "Praktijkdossiers & Handboeken")}
            </span>
            <h2 className="text-2xl md:text-3xl font-serif text-[#141413] mb-6">
              {lang === "zh"
                ? `${service.title} · 深度实操指南`
                : lang === "nl"
                ? `Diepgaande Gidsen voor ${service.title}`
                : `Deep-Dive Guides for ${service.title}`}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {DETAILED_GUIDES.filter((g) => g.relatedPracticeId === service.id).map((guideItem) => (
                <Link
                  key={guideItem.slug}
                  to={`/guides/${guideItem.slug}`}
                  className="p-6 bg-white border border-[#141413]/12 hover:border-[#D94E28] transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[10px] font-mono text-[#D94E28] uppercase tracking-wider mb-2">
                      {guideItem.readTime}
                    </div>
                    <h3 className="font-serif text-lg text-[#141413] group-hover:text-[#D94E28] transition-colors mb-2 leading-snug">
                      {guideItem.title}
                    </h3>
                    <p className="text-xs text-[#141413]/65 font-light line-clamp-2">
                      {guideItem.subtitle}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#141413]/8 flex items-center justify-between text-xs font-mono text-[#141413]/60 group-hover:text-[#D94E28]">
                    <span>{t("Read Full Dossier", "阅读完整指南", "Lees Volledig Dossier")}</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </EditorialBlock>
        )}

        {/* Practice Direct Inquire Banner */}
        <EditorialBlock className="mt-16 p-8 md:p-12 bg-[#161514] text-[#F6F4EF] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#D94E28] block mb-2">
              {t("Dedicated Practice Inquiry · KVK-nummer: 76958663", "专项业务直连 · KVK 商会注册号：76958663", "Directe Praktijkaanvraag · KVK-nummer: 76958663")}
            </span>
            <h3 className="text-2xl md:text-3xl font-serif text-white mb-2">
              {lang === "zh"
                ? `立即与「板块 ${service.number}：${service.title}」团队开启合作`
                : lang === "nl"
                ? `Start een Samenwerking met Discipline ${service.number}`
                : `Initiate an Engagement with Practice ${service.number}`}
            </h3>
            <p className="text-xs text-[#F6F4EF]/70 font-light max-w-xl mb-3">
              {t(
                "Direct consultation with our senior practice partners in Amsterdam via online brief, WhatsApp (+31 06 13939949), WeChat (yyx9534), or email (info@yeah-amsterdam.nl).",
                "可通过在线需求表、WhatsApp (+31 06 13939949)、微信 (yyx9534) 或邮箱 (info@yeah-amsterdam.nl) 直接联系阿姆斯特丹资深业务合伙人。",
                "Direct contact met onze Amsterdamse partners via het online aanvraagformulier, WhatsApp (+31 06 13939949), WeChat (yyx9534) of e-mail (info@yeah-amsterdam.nl)."
              )}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-[#F6F4EF]/75">
              <span>WhatsApp: +31 06 13939949</span>
              <span>·</span>
              <span>WeChat: <span className="select-all">yyx9534</span></span>
              <span>·</span>
              <span>{t("Email:", "邮箱:", "E-mail:")} <span className="select-all text-white">info@yeah-amsterdam.nl</span></span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenContact?.(service.id, `Engagement Inquiry for Practice ${service.number}: ${service.title}`)}
              className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-[#D94E28] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#F6F4EF] hover:text-[#141413] transition-colors font-medium shrink-0 cursor-pointer"
            >
              {t("Send Online Inquiry", "发送在线需求", "Verstuur Online Aanvraag")} <ArrowRight size={14} />
            </button>
            <a
              href={`https://wa.me/31613939949?text=${encodeURIComponent(`Hello YEAH Agency Amsterdam, inquiry for Practice ${rawService.number}: ${rawService.title}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-4 bg-white/10 hover:bg-white/20 text-white font-mono text-xs uppercase tracking-widest border border-white/15 transition-colors shrink-0"
            >
              <MessageCircle size={14} /> WhatsApp
            </a>
          </div>
        </EditorialBlock>

        {/* Cross-Practice Navigation */}
        <EditorialBlock className="pt-20">
          <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#141413]/55 block mb-6">
            {t("Explore Other Practice Subpages", "浏览其他核心业务板块", "Ontdek Andere Disciplines")}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {otherLocalizedServices.map((s) => (
              <Link 
                key={s.id} 
                to={`/services/${s.id}`}
                className="p-6 bg-white border border-[#141413]/12 hover:border-[#D94E28] transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#D94E28] mb-2">
                    <span>{t(`PRACTICE ${s.number}`, `板块 ${s.number}`, `DISCIPLINE ${s.number}`)}</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-[#141413]/45 group-hover:text-[#D94E28]" />
                  </div>
                  <h4 className="font-serif text-lg text-[#141413] group-hover:italic transition-all">{s.title}</h4>
                  {s.subBrand && (
                    <p className="text-[11px] font-mono text-[#141413]/55 mt-1">{s.subBrand}</p>
                  )}
                  <p className="text-xs text-[#141413]/65 font-light mt-2 line-clamp-2">{s.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </EditorialBlock>

      </div>

      <CaseVideoPlayerModal
        activeCase={activeVideoCase}
        playableCases={playableCases}
        onSelectCase={setActiveVideoCase}
        onClose={() => setActiveVideoCase(null)}
      />
    </div>
  );
};

// --- Verifiable Agency Proof & Fast Production Guarantees (Real Facts, Zero Fluff) ---

const VerifiedTrustSection = () => {
  const { lang, t } = useLanguage();
  const [activeVideoCase, setActiveVideoCase] = useState<CaseStudy | null>(null);
  const playableCases = CASE_STUDIES.filter((c) => Boolean(c.embedUrl)).map((c) =>
    getLocalizedCase(c, lang)
  );

  const realProductionChips = [
    { id: "case-arch-mist-youtube", label: "Arch Mist · Architecture 4K" },
    { id: "case-event-rai-amsterdam", label: "Amsterdam RAI · Expo Film" },
    { id: "case-aspadz-fatbike", label: "Aspadz Fatbike · Amsterdam Ad" },
    { id: "case-hanshow-budapest", label: "Hanshow · Budapest B2B" },
    { id: "case-ymoas-pet-commercial", label: "Ymoas · D2C Product Spot" },
    { id: "case-eindhoven-ramen", label: "Eindhoven Ramen · Culinary" },
    { id: "case-wedding-woerden", label: "Woerden · Wedding Film" },
  ];

  return (
    <section className="py-16 md:py-20 px-6 md:px-12 bg-white border-b border-[#141413]/10">
      <div className="max-w-7xl mx-auto">
        <EditorialBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-2">
              {t("Verifiable Credentials & Delivery Proof", "机构资质核验与公开交付保证", "Controleerbare Zekerheden")}
            </span>
            <h2 className="text-2xl md:text-4xl font-serif text-[#141413]">
              {t(
                "Registered in Amsterdam Since 2020 — Every Film Verifiable Online",
                "2020 年起荷兰正规注册直营 — 全站作品公开可查、交付标准书面透明",
                "Sinds 2020 Geregistreerd in Amsterdam — Elk Project Online Controleerbaar"
              )}
            </h2>
          </div>
          <a
            href={`https://wa.me/31613939949?text=${encodeURIComponent(
              t(
                "Hi YEAH Agency, I saw your portfolio online and want to discuss a shoot in the Netherlands.",
                "你好 YEAH Agency，我在官网看到了你们的公开案例，想咨询荷兰拍摄合作。",
                "Hallo YEAH Agency, ik zag jullie werk online en wil graag een videoproductie bespreken."
              )
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#D94E28] hover:bg-[#141413] text-white font-mono text-xs uppercase tracking-widest transition-colors shrink-0 self-start lg:self-auto"
          >
            <MessageCircle size={13} />
            <span>{t("Check Shoot Availability", "咨询近期拍摄档期", "Check Beschikbaarheid")}</span>
          </a>
        </EditorialBlock>

        {/* 4 Verifiable Fact Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-5 bg-[#F6F4EF] border border-[#141413]/12">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] block mb-1.5">
              01 · {t("KvK Registered", "荷兰商会官方备案", "KvK Geregistreerd")}
            </span>
            <h3 className="text-base font-serif text-[#141413] mb-1.5">
              KVK-nummer: 76958663
            </h3>
            <p className="text-xs text-[#141413]/70 font-light leading-relaxed">
              {t(
                "Active Dutch entity since 2020 issuing official 21% BTW invoices for European B2B clients.",
                "自 2020 年在阿姆斯特丹正规注册运营，可开具荷兰正规 21% BTW 企业发票。",
                "Sinds 2020 actief als Nederlandse onderneming met officiële B2B-facturatie (21% BTW)."
              )}
            </p>
          </div>

          <div className="p-5 bg-[#F6F4EF] border border-[#141413]/12">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] block mb-1.5">
              02 · {t("In-House Crew", "本地直营摄制组", "Eigen Filmteam")}
            </span>
            <h3 className="text-base font-serif text-[#141413] mb-1.5">
              {t("Zero Middleman Markup", "无外包差价 · Ring A10 免车费", "Geen Tussenpersonen")}
            </h3>
            <p className="text-xs text-[#141413]/70 font-light leading-relaxed">
              {t(
                "Direct access to our Amsterdam crew & cinema kit. €0 travel within Ring A10 (€0.23–0.35/km outside).",
                "直接与阿姆斯特丹主创摄影师对接拍摄，环线 Ring A10 内免交通费。",
                "Direct contact met onze eigen cameraman & editor. €0 reiskosten binnen Amsterdam Ring A10."
              )}
            </p>
          </div>

          <div className="p-5 bg-[#F6F4EF] border border-[#141413]/12">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] block mb-1.5">
              03 · {t("Written Terms", "明确交付保障", "Vaste Garanties")}
            </span>
            <h3 className="text-base font-serif text-[#141413] mb-1.5">
              {t("7-Day Delivery & 2 Revisions", "7 天交片 · 含 2 轮修改", "7 Werkdagen & 2 Revisies")}
            </h3>
            <p className="text-xs text-[#141413]/70 font-light leading-relaxed">
              {t(
                "Every video package includes 2 revision rounds, commercial music licensing, and 48h rush cut option for expos.",
                "每个视频套餐均含 2 轮免费修改与商用音乐版权；展会客户可选 48 小时加急回放。",
                "Elk pakket bevat 2 revisierondes, muzieklicentie en optionele 48-uurs spoedlevering voor events."
              )}
            </p>
          </div>

          <div className="p-5 bg-[#F6F4EF] border border-[#141413]/12">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] block mb-1.5">
              04 · {t("Public Footprint", "公开作品与产品背书", "Publiek Bewijs")}
            </span>
            <h3 className="text-base font-serif text-[#141413] mb-1.5">
              {t("YouTube / Vimeo & App Store", "全片可播放 & App Store 可查", "YouTube / Vimeo & App Store")}
            </h3>
            <p className="text-xs text-[#141413]/70 font-light leading-relaxed">
              {t(
                "9+ full productions playable directly on this site plus DriveViewer iOS live on Apple App Store (ID 6765847978).",
                "9+ 商业/展会/建筑作品页内即可点播核验，自研应用 DriveViewer 已上架欧洲区 App Store。",
                "9+ volledige films direct afspeelbaar op deze site, plus onze live DriveViewer-app in de App Store."
              )}
            </p>
          </div>
        </div>

        {/* Click-to-Verify Real Published Productions Bar */}
        <div className="p-5 bg-[#161514] text-[#F6F4EF] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="text-xs font-mono uppercase tracking-wider text-[#F6F4EF]/75 shrink-0">
            {t("Click Any Published Work to Watch:", "点击下方真实公开项目直接播放核验:", "Klik op een Project om Direct te Bekijken:")}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {realProductionChips.map((chip) => {
              const found = playableCases.find((c) => c.id === chip.id);
              if (!found) return null;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setActiveVideoCase(found)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-[#D94E28] text-white text-[11px] font-mono transition-colors cursor-pointer"
                >
                  <Play size={10} className="fill-current text-[#D94E28] group-hover:text-white" />
                  <span>{chip.label}</span>
                </button>
              );
            })}
            <a
              href="https://apps.apple.com/nl/app/driveviewer/id6765847978?l=en-GB"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/20 text-[#F6F4EF]/85 text-[11px] font-mono border border-white/15 transition-colors"
            >
              <span>DriveViewer (App Store)</span>
              <ExternalLink size={10} />
            </a>
          </div>
        </div>
      </div>

      <CaseVideoPlayerModal
        activeCase={activeVideoCase}
        playableCases={playableCases}
        onSelectCase={setActiveVideoCase}
        onClose={() => setActiveVideoCase(null)}
      />
    </section>
  );
};

// --- Home Page Composition ---

const HomePage = ({ onOpenContact }: { onOpenContact?: (practiceId?: string) => void }) => {
  usePageSEO({
    title: "YEAH Agency Amsterdam | Video Production, Videoproductie, Corporate & Technology",
    description: "Amsterdam video production & full-service agency (KVK: 76958663, est. 2020). Commercials, RAI Amsterdam event aftermovies & Reels from €850 (excl. 21% BTW), Dutch branch setup, EU battery compliance, and DriveViewer iOS.",
    keywords: "Video Production Amsterdam, Videoproductie Amsterdam, Bedrijfsfilm laten maken Amsterdam, Event Aftermovie Amsterdam RAI, Cameraman inhuren Amsterdam, Storytelling and Content Amsterdam, Architectural Film Netherlands, Wedding Videography Woerden Amsterdam, Tram Dating, Corporate Consulting Amsterdam, Dutch Branch Office Bijkantoor, Dutch BV Formation, Netherlands Corporate Immigration Kennismigrant, EU New Energy Battery Compliance Stibat, EPR Registration Netherlands, Technology Agency Amsterdam, DriveViewer iOS",
    canonicalUrl: "https://yeah-amsterdam.nl/"
  });

  return (
    <div>
      <Hero onOpenContact={() => onOpenContact?.()} />
      <InteractiveShowcaseReel />
      <VerifiedTrustSection />
      <DivisionPortals />
      <AboutSection />
      <Contact onOpenContact={onOpenContact} />
    </div>
  );
};

// --- Animated Route Switcher (enables real exit transitions across routes) ---

const AnimatedRoutes = ({
  onOpenContact,
  openCalcWithCategory,
}: {
  onOpenContact: (practiceId?: string, defaultSubject?: string) => void;
  openCalcWithCategory: (cat?: "consulting" | "video" | "wedding" | "software") => void;
}) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={editorialPageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage onOpenContact={onOpenContact} />} />
          <Route path="/services/video-production" element={<ServicePage defaultId="creative-agency" onOpenContact={onOpenContact} />} />
          <Route path="/services/enterprise-it" element={<ServicePage defaultId="custom-it-services" onOpenContact={onOpenContact} />} />
          <Route path="/services/:id" element={<ServicePage onOpenContact={onOpenContact} />} />
          <Route path="/business-consulting" element={<ServicePage defaultId="business-consulting" onOpenContact={onOpenContact} />} />
          <Route path="/video-production" element={<ServicePage defaultId="creative-agency" onOpenContact={onOpenContact} />} />
          <Route path="/videoproductie-amsterdam" element={<ServicePage defaultId="creative-agency" onOpenContact={onOpenContact} />} />
          <Route path="/creative-agency" element={<ServicePage defaultId="creative-agency" onOpenContact={onOpenContact} />} />
          <Route path="/custom-it-services" element={<ServicePage defaultId="custom-it-services" onOpenContact={onOpenContact} />} />
          <Route path="/enterprise-it" element={<ServicePage defaultId="custom-it-services" onOpenContact={onOpenContact} />} />

          {/* Dedicated High-Authority SEO Topic Dossiers & Long-Tail Landing Routes */}
          <Route 
            path="/guides/:slug" 
            element={<GuidePage onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/guides/dutch-branch-office-formation" 
            element={<GuidePage defaultSlug="dutch-branch-office-formation" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/dutch-branch-office" 
            element={<GuidePage defaultSlug="dutch-branch-office-formation" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/guides/video-production-amsterdam" 
            element={<GuidePage defaultSlug="video-production-amsterdam" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/video-production-amsterdam" 
            element={<GuidePage defaultSlug="video-production-amsterdam" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/guides/wedding-photography-amsterdam" 
            element={<GuidePage defaultSlug="wedding-photography-amsterdam" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/wedding-photography" 
            element={<GuidePage defaultSlug="wedding-photography-amsterdam" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

// --- Root Application ---

function AppShell() {
  const { t } = useLanguage();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactPractice, setContactPractice] = useState<string>("video-production");
  const [contactSubject, setContactSubject] = useState<string | undefined>(undefined);
  const [calcCategory, setCalcCategory] = useState<"consulting" | "video" | "wedding" | "software">("video");

  // Global Command+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const openCalcWithCategory = (cat?: "consulting" | "video" | "wedding" | "software") => {
    if (cat) setCalcCategory(cat);
    setIsCalcOpen(true);
  };

  const openContactWithPractice = (practiceId?: string, defaultSubject?: string) => {
    setContactPractice(practiceId || "video-production");
    setContactSubject(defaultSubject);
    setIsContactOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <ScrollToTop />
        <div className="relative min-h-screen font-sans selection:bg-[#D94E28] selection:text-white bg-[#F6F4EF] text-[#141413]">
          <div className="grain" />
          <ScrollProgressHairline />
          <AgencyCustomCursor />
          <Navbar 
            onOpenSearch={() => setIsSearchOpen(true)}
            onOpenCalc={() => openCalcWithCategory("video")}
            onOpenContact={() => openContactWithPractice()}
          />
          <main>
            <AnimatedRoutes
              onOpenContact={openContactWithPractice}
              openCalcWithCategory={openCalcWithCategory}
            />
          </main>
          <Footer onOpenContact={() => openContactWithPractice()} />

        {/* Floating Quick Utility Dock (Frosted Warm Gallery Dock) */}
        <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-white/90 backdrop-blur-md px-3 py-2 border border-[#141413]/15 rounded-full shadow-[0_12px_32px_rgba(20,20,19,0.12)] no-print">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F6F4EF] hover:bg-[#ECE8DF] text-[#141413] text-xs font-mono transition-all cursor-pointer"
            title={t("Global Search (Cmd+K)", "全站检索 (Cmd+K)", "Zoeken (Cmd+K)")}
          >
            <Search size={13} className="text-[#141413]/65" />
            <span className="hidden sm:inline">{t("Search", "搜索", "Zoeken")}</span>
            <kbd className="hidden md:inline px-1 py-0.2 bg-white border border-[#141413]/10 rounded text-[9px] text-[#141413]/60">⌘K</kbd>
          </button>
          <button 
            onClick={() => openCalcWithCategory("video")}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D94E28] hover:bg-[#141413] text-white text-xs font-mono transition-all cursor-pointer"
            title={t("Project Scope & Feasibility Estimator", "项目方案与预算智能测算", "Project Scope & Prijscalculator")}
          >
            <Calculator size={13} />
            <span className="font-medium">{t("Estimator", "测算", "Calculator")}</span>
          </button>
          <a
            href="https://wa.me/31613939949"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-full bg-[#141413]/5 hover:bg-[#D94E28] text-[#141413] hover:text-white transition-all flex items-center justify-center"
            title={t("Chat on WhatsApp (+31 06 13939949)", "WhatsApp 直连 (+31 06 13939949)", "Chat via WhatsApp (+31 06 13939949)")}
          >
            <MessageCircle size={13} />
          </a>
          <button 
            onClick={() => openContactWithPractice()}
            className="p-1.5 rounded-full bg-[#141413]/5 hover:bg-[#141413] text-[#141413] hover:text-white transition-all flex items-center justify-center cursor-pointer"
            title={t("Open Direct Contact (WeChat: yyx9534 · Online Form)", "打开在线咨询（微信：yyx9534）", "Open Direct Contact (WeChat: yyx9534 · Online Formulier)")}
          >
            <Mail size={13} />
          </button>
        </div>

        {/* Global Modals */}
        <EstimateCalculatorModal 
          isOpen={isCalcOpen}
          onClose={() => setIsCalcOpen(false)}
          defaultCategory={calcCategory}
        />
        <GlobalSearchModal 
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onOpenCalculator={() => openCalcWithCategory("video")}
        />
          <ContactModal
            isOpen={isContactOpen}
            onClose={() => setIsContactOpen(false)}
            defaultPractice={contactPractice}
            defaultSubject={contactSubject}
          />
        </div>
      </Router>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
