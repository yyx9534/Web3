import { motion, AnimatePresence, MotionConfig } from "motion/react";
import { 
  ArrowRight, 
  Menu, 
  X, 
  ChevronDown, 
  ArrowLeft, 
  ExternalLink, 
  Building2, 
  Film, 
  Cpu, 
  CheckCircle2, 
  Mail, 
  ArrowUpRight,
  HelpCircle,
  FileText,
  Search,
  Calculator,
  Copy,
  Check,
  Play,
  MessageCircle,
  ShieldCheck,
  Globe,
  Maximize2,
  Layers
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useParams, useLocation, useNavigate } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { cn } from "@/src/lib/utils";
import { trackSiteEvent } from "@/src/lib/analytics";
import { GuidePage } from "./GuidePage";
import { WeddingStandalonePage } from "./WeddingStandalonePage";
import { LegalPage } from "./LegalPage";
import { RatesPlaybooksPage } from "./RatesPlaybooksPage";
import founderPortrait from "./assets/images/team_yixin_ye_1796319639775.jpg";
import {
  useDomainRealm,
  getRealmHomePath,
  getDefaultCalculatorCategoryForRealm,
  getDefaultPracticeForRealm,
} from "./domainRealm";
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
  toCanonicalVideoEmbedUrl,
  type CaseStudy,
} from "./videoCasesData";
export type { CaseStudy };
import {
  ScrollProgressHairline,
  MagneticWrapper,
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
    tagline: "Cinematic brand storytelling, commercial content campaigns, event aftermovies, broadcast reality series, and destination wedding films.",
    desc: "The dedicated storytelling and content unit at YEAH Agency Amsterdam crafting wedding short films (Woerden), Amsterdam RAI exhibition aftermovies, high-impact brand commercials, and original reality television including 'Tram Dating'.",
    longOverview: "Operating as the in-house storytelling and content practice of YEAH Agency Amsterdam since 2020, our studio bridges cinematic visual narrative with commercial brand strategy and broadcast precision. Equipped with cinema-grade camera packages (ARRI, RED, Sony Cinema Line), licensed aerial drone systems, and full-spectrum post-production, we craft video content commanding international acclaim.",
    icon: Film,
    heroImage: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=2070&auto=format&fit=crop",
    featuredSpotlight: {
      title: "YEAH Agency Storytelling & Content — Amsterdam Studio",
      subtitle: "Amsterdam Brand Storytelling & Content Production Studio",
      description: "In-house storytelling and content division based in Amsterdam. Featured productions include Woerden destination wedding film, Amsterdam RAI exhibition aftermovies, Aspadz Fatbike Amsterdam, Hanshow Budapest B2B interviews, Ymoas, Eindhoven Ramen, and the original reality dating series 'Tram Dating'.",
      badge: "IN-HOUSE CONTENT & STORYTELLING STUDIO · AMSTERDAM",
      image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2070&auto=format&fit=crop",
      stats: [
        { label: "Established", value: "2020 (AMS)" },
        { label: "Coverage", value: "Europe · USA · China" },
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
        title: "Dutch & European Trade Show Filming (RAI, Ahoy, Germany, Spain, France)",
        desc: "Exhibitor aftermovies, executive booth interviews & 48h recaps across Amsterdam RAI (IBC, Money20/20, GreenTech, METSTRADE, PLMA, Interclean, HLTH Europe), Breakbulk Europe, MWC/ISE Barcelona, Intersolar Munich, IFA Berlin, Hannover Messe, MEDICA, EuroShop & VivaTech Paris."
      },
      {
        title: "YouTube Agency Series & Branded Video Podcasts",
        desc: "End-to-end YouTube channel filming, studio/office multi-cam podcast capture, retention editing, thumbnails, and short-form vertical cutdowns for Amsterdam B2B and founder brands."
      },
      {
        title: "AI Commercial Video & Visual Concept Films",
        desc: "Directed AI cinema campaigns combining shot-locked character & vehicle continuity, spatial sound design, and DaVinci Resolve grading—delivered in 3–5 business days."
      },
      {
        title: "DaVinci Resolve DI Color Grading & Sound Design",
        desc: "Precision film color timing, Dolby Atmos spatial sound design, original soundtrack composition, and multilingual subtitles."
      },
      {
        title: "Pan-Europe & USA Shoots · China Film/TV Association Network",
        desc: "Multi-country commercial shoots across Switzerland, France, Hungary, the UK, Netherlands, and the USA—plus local China camera gear, crews & Film/TV Association permit support for Western teams."
      },
      {
        title: "Kickstarter Hardware, Executive Travel IP & Micro-Drama Co-Prod",
        desc: "EU-shot Kickstarter/D2C launch films (€1,800+), China-factory + EU-buyer B2B trust documentaries, 2h Executive Travel IP packs (€950+), EU Branch/EPR launch visuals (€1,500+), overseas micro-drama line production, and remote B-Roll / AI seasonal retainers."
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
        {
          category: "AI Commercial Video & Visual Concept Films",
          price: "Starting from €850 – €1,800+",
          vatNote: "excl. 21% BTW / VAT",
          deliverables: "3–5 business days turnaround: creative storyboarding, locked vehicle/subject continuity across multi-shot sequences, DaVinci Resolve color grading, spatial SFX/music, 16:9 & 9:16 social cutdowns, plus 2 revision rounds.",
        },
        {
          category: "24h Emergency Rescue (Last-Minute Shoot Crew / Broken Footage Edit Fix)",
          price: "2× Priority Rate · €1,000+/4h (Crew) · From €1,100+ (Edit Rescue)",
          vatNote: "excl. 21% BTW · 2× Standard Emergency Rate",
          deliverables: "On-call Amsterdam cameraman dispatch for sudden event shortages/cancellations (€1,000+/4h · €1,700+/8h), OR senior 24h post-production rescue for unusable, noisy, shaky, or mismatched raw footage delivered publish-ready (from €1,100+).",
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
        a: "YEAH Agency Amsterdam has produced prominent commercial, event, and wedding projects, including the Woerden documentary wedding short film, Amsterdam RAI international exhibition aftermovie, commercial spots for Aspadz Fatbike, Ymoas, and Eindhoven Ramen, European B2B interviews for Hanshow in Budapest, and the reality dating series Tram Dating."
      },
      {
        q: "What is 'Tram Dating' and what is its current production status?",
        a: "'Tram Dating' is an original reality dating series currently in active production across the Netherlands. The show captures Asian singles meeting and dating aboard historic and scenic Dutch trams, pairing intimate romantic storytelling with vibrant urban cinematography."
      },
      {
        q: "What is included in destination wedding cinematography packages?",
        a: "We offer comprehensive wedding film packages across Europe: pre-wedding script consultations, scenic shoots in Woerden, along Amsterdam canals, or European estates, dual or triple 4K cinema cameras, official civil aviation drone permits, a 48-hour social preview teaser, and a full-length feature film."
      },
      {
        q: "Do you handle 24-hour emergency event shoots or rescue uneditable raw video footage?",
        a: "Yes. Our 24h Emergency Video Rescue unit covers two critical situations: (1) Same-day or next-morning cameraman dispatch in Amsterdam and across the Netherlands when an event suddenly needs extra hands or a booked freelancer cancels; and (2) 24-hour post-production rescue when existing footage has mismatched color profiles, unstable handheld shots, noisy venue audio, or tangled timelines—delivered as a clean, publish-ready 16:9 or 9:16 master via Frame.io or WeTransfer."
      },
      {
        q: "Do you produce AI commercial videos and visual concept campaigns, and what reference cases can we see?",
        a: "Yes. Our AI Commercial Video production combines director-led storyboarding, locked multi-shot subject/vehicle continuity, spatial sound design, and DaVinci Resolve grading—delivered in 3–5 business days from €850 – €1,800+ (excl. 21% BTW). Featured reference cases on our portfolio include Case 01: Blue Night F1 Motorsport Commercial (6 coherent shots) and Case 02: Winter Wonderland New Year Festival Campaign (scenes 1-1 to 1-5)."
      },
      {
        q: "Do you film Amsterdam surprise proposals, restaurant TikTok/Reels openings, Bol.com product videos, or local B-roll for overseas teams?",
        a: "Yes. Beyond major brand commercials and Dutch/European expos (Amsterdam RAI: IBC, GreenTech, Money20/20 Europe, METSTRADE, PLMA, Interclean, HLTH Europe; Rotterdam Breakbulk Europe; plus MWC/ISE Barcelona, Intersolar Munich, IFA Berlin, Hannover Messe, MEDICA, EuroShop & VivaTech Paris), we offer fast-turnaround Surprise Proposal & Canal Couple Reels (from €550), Horeca & Store Opening TikTok/Reels packs (from €850), Bol.com/Shopify product demo reels (from €850), and Local Production Fixer / remote B-roll interview units (€500/4h or €850/8h, excl. 21% BTW) for foreign agencies."
      },
      {
        q: "Do you cover multi-country shoots across Europe and the USA—and can you also support Western agencies filming in China?",
        a: "Yes. We actively shoot across Europe (Switzerland, France, Hungary, the United Kingdom, Netherlands) and the USA. In addition, YEAH Agency maintains an extensive Mainland China production network backed by deep cooperation with local Film & Television Associations—arranging local ARRI/RED cinema gear, line producers, location permits, and full crews for European and US brands filming in China."
      },
      {
        q: "Do you offer Kickstarter hardware launch shoots, 2-hour executive business-trip IP packs, EU branch visual launches, or micro-drama co-production?",
        a: "Yes. We combine European/US location shoots, China factory access, and our 'Tram Dating' broadcast pipeline to deliver Kickstarter/Indiegogo hardware videos (€1,800+), China–EU dual-continent B2B factory/buyer case studies, 2-hour Executive Travel IP sessions (1 master + 15 bilingual clips, €950+), EU Branch/EPR Day-1 visual packs (€1,500+), overseas micro-drama line production, and monthly European B-Roll / AI seasonal ad refreshes."
      },
      {
        q: "Does YEAH Agency handle Business Comms video production or YouTube channel / podcast series in Amsterdam?",
        a: "Yes. As a high-end video agency and content production company in Amsterdam, we produce corporate business comms films (CEO updates, investor/stakeholder films, town halls, and product rollouts from €1,800+ excl. BTW) as well as ongoing YouTube agency & video podcast production (€1,500–€2,500+ per session for full master episodes plus 3–5 vertical cutdowns)."
      },
      {
        q: "Which Dutch cities do you cover outside Amsterdam for video shoots and camera crew hire?",
        a: "We deploy mobile cinema crews across all 12 Dutch provinces: Rotterdam (Ahoy & Port), The Hague / Den Haag (World Forum & Scheveningen), Utrecht (Jaarbeurs & Woerden), Eindhoven (Brainport & High Tech Campus), Haarlem, Leiden, Delft, Amstelveen, Schiphol, Almere, Groningen, Maastricht (MECC & TEFAF), Tilburg, Breda, 's-Hertogenbosch, Arnhem, Nijmegen, Amersfoort, Zwolle, Enschede, and Giethoorn—with €0 travel inside Amsterdam Ring A10 and €0.23–€0.35/km nationwide."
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
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const targetId = hash.replace("#", "");
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        window.scrollTo(0, 0);
      }, 120);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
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
  const { realm, hostRealm } = useDomainRealm();
  const homePath = getRealmHomePath(realm, hostRealm);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isGuideRoute =
    location.pathname.startsWith("/guides") ||
    location.pathname.includes("wedding-photography") ||
    location.pathname.includes("branch-office");

  const isPortfolioRoute =
    location.pathname === "/services/creative-agency" ||
    location.pathname === "/video-production" ||
    location.pathname === "/videoproductie-amsterdam" ||
    location.pathname === "/creative-agency";

  const isRatesRoute =
    location.pathname.startsWith("/rates") ||
    location.pathname.startsWith("/playbooks");

  const isDarkStudio = realm === "studio";

  const realmSubtitle =
    realm === "advisory"
      ? t("Corporate Advisory", "企业咨询", "Bedrijfsadvies")
      : realm === "tech"
      ? t("Technology", "科技研发", "Technologie")
      : realm === "wedding"
      ? t("Wedding Cinema", "婚礼电影", "Trouwfilms")
      : null;

  const ctaLabel =
    realm === "advisory"
      ? t("Book Consult", "预约顾问", "Adviesgesprek")
      : realm === "tech"
      ? t("Start Project", "项目沟通", "Project Starten")
      : realm === "wedding"
      ? t("Check Date", "咨询档期", "Check Datum")
      : t("Book Shoot", "预约档期", "Boek Shoot");

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b px-6 md:px-12 flex items-center justify-between gap-6 transition-all duration-300 no-print",
        isDarkStudio
          ? scrolled
            ? "bg-[#0B0B0A]/92 border-white/10 text-[#F2F0EA] py-3"
            : "bg-[#0B0B0A]/60 border-white/10 text-[#F2F0EA] py-4"
          : scrolled
          ? "bg-[#F6F4EF]/92 border-[#141413]/10 py-3 shadow-xs"
          : "bg-[#F6F4EF]/80 border-[#141413]/10 py-4"
      )}
    >
      <Link to={homePath} className="inline-flex items-baseline gap-2.5 whitespace-nowrap shrink-0 group">
        <span
          className={cn(
            "uppercase transition-colors",
            isDarkStudio
              ? "font-display font-bold text-xl tracking-[0.14em] text-[#F2F0EA] group-hover:text-[#E54B2B]"
              : "font-serif text-2xl tracking-widest text-[#141413] group-hover:text-[#D94E28]"
          )}
        >
          YEAH
        </span>
        {realmSubtitle && (
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.22em] text-[#D94E28]">
            {realmSubtitle}
          </span>
        )}
      </Link>

      {/* Clean Single-Line Nav Links Scoped Strictly to Active Realm */}
      <div className="hidden lg:flex items-center gap-6 text-[11px] font-mono tracking-widest uppercase">
        {realm === "advisory" ? (
          <>
            <Link
              to={homePath}
              className={cn(
                "transition-colors py-1.5 whitespace-nowrap shrink-0",
                !isGuideRoute ? "text-[#D94E28] font-medium" : "text-[#141413]/70 hover:text-[#141413]"
              )}
            >
              {t("Advisory Overview", "咨询总览", "Overzicht")}
            </Link>
            <Link
              to="/guides/dutch-branch-office-formation"
              className={cn(
                "transition-colors py-1.5 whitespace-nowrap shrink-0",
                location.pathname.includes("branch-office") ? "text-[#D94E28] font-medium" : "text-[#141413]/70 hover:text-[#141413]"
              )}
            >
              {t("Branch & BV", "分公司与 BV", "Bijkantoor & BV")}
            </Link>
            <Link
              to="/guides/dutch-epr-packaging-weee-compliance"
              className={cn(
                "transition-colors py-1.5 whitespace-nowrap shrink-0",
                location.pathname.includes("epr") ? "text-[#D94E28] font-medium" : "text-[#141413]/70 hover:text-[#141413]"
              )}
            >
              {t("Battery & EPR", "电池与 EPR 合规", "Batterij & EPR")}
            </Link>
            <Link
              to="/guides/netherlands-personnel-dispatch-kennismigrant"
              className={cn(
                "transition-colors py-1.5 whitespace-nowrap shrink-0",
                location.pathname.includes("kennismigrant") ? "text-[#D94E28] font-medium" : "text-[#141413]/70 hover:text-[#141413]"
              )}
            >
              {t("IND Visas & EOR", "移民工签派遣", "Kennismigrant")}
            </Link>
          </>
        ) : realm === "tech" ? (
          <>
            <Link
              to={homePath}
              className={cn(
                "transition-colors py-1.5 whitespace-nowrap shrink-0",
                !isGuideRoute ? "text-[#D94E28] font-medium" : "text-[#141413]/70 hover:text-[#141413]"
              )}
            >
              {t("Systems & Platforms", "系统与架构", "Systemen & Platforms")}
            </Link>
            <Link
              to="/guides/driveviewer-ios-enterprise-software-amsterdam"
              className={cn(
                "transition-colors py-1.5 whitespace-nowrap shrink-0",
                isGuideRoute ? "text-[#D94E28] font-medium" : "text-[#141413]/70 hover:text-[#141413]"
              )}
            >
              {t("DriveViewer & GDPR Cloud", "DriveViewer 与云架构", "DriveViewer & Cloud")}
            </Link>
          </>
        ) : realm === "wedding" ? (
          <>
            <Link
              to={homePath}
              className="text-[#D94E28] font-medium transition-colors py-1.5 whitespace-nowrap shrink-0"
            >
              {t("Wedding Cinema", "婚礼电影", "Trouwfilms")}
            </Link>
            <a href="#collections" className="text-[#141413]/70 hover:text-[#141413] transition-colors py-1.5 whitespace-nowrap shrink-0">
              {t("Collections", "套系方案", "Pakketten")}
            </a>
            <a href="#locations" className="text-[#141413]/70 hover:text-[#141413] transition-colors py-1.5 whitespace-nowrap shrink-0">
              {t("Destinations", "取景地", "Locaties")}
            </a>
            <a href="#wedding-faq" className="text-[#141413]/70 hover:text-[#141413] transition-colors py-1.5 whitespace-nowrap shrink-0">
              {t("FAQ", "常见问答", "FAQ")}
            </a>
          </>
        ) : (
          <>
            <a
              href="/#work"
              className={cn(
                "transition-colors py-1.5 whitespace-nowrap shrink-0",
                isDarkStudio ? "text-[#F2F0EA]/70 hover:text-white" : "text-[#141413]/70 hover:text-[#141413]"
              )}
            >
              {t("Works", "精选作品", "Portfolio")}
            </a>
            <Link
              to="/rates"
              className={cn(
                "relative transition-colors py-1.5 whitespace-nowrap shrink-0",
                isRatesRoute
                  ? "text-[#E54B2B] font-medium"
                  : isDarkStudio
                  ? "text-[#F2F0EA]/70 hover:text-white"
                  : "text-[#141413]/70 hover:text-[#141413]"
              )}
            >
              {t("Rates & Playbooks", "报价与手册", "Tarieven & Gids")}
              {isRatesRoute && (
                <motion.span
                  layoutId="nav-active-bar"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#E54B2B]"
                />
              )}
            </Link>
            <Link
              to="/services/creative-agency"
              className={cn(
                "relative transition-colors py-1.5 whitespace-nowrap shrink-0",
                isPortfolioRoute
                  ? "text-[#E54B2B] font-medium"
                  : isDarkStudio
                  ? "text-[#F2F0EA]/70 hover:text-white"
                  : "text-[#141413]/70 hover:text-[#141413]"
              )}
            >
              {t("Archive", "完整案例", "Archief")}
              {isPortfolioRoute && (
                <motion.span
                  layoutId="nav-active-bar"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#E54B2B]"
                />
              )}
            </Link>
            <Link
              to="/guides/video-production-amsterdam"
              className={cn(
                "relative transition-colors py-1.5 whitespace-nowrap shrink-0",
                isGuideRoute
                  ? "text-[#E54B2B] font-medium"
                  : isDarkStudio
                  ? "text-[#F2F0EA]/70 hover:text-white"
                  : "text-[#141413]/70 hover:text-[#141413]"
              )}
            >
              {t("Guides", "制片指南", "Gidsen")}
              {isGuideRoute && (
                <motion.span
                  layoutId="nav-active-bar"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#E54B2B]"
                />
              )}
            </Link>
          </>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {/* Site-wide EN / NL / 中文 Language Switcher */}
        <div
          role="group"
          aria-label="Language switcher"
          className={cn(
            "inline-flex items-center rounded-sm p-0.5 shrink-0 border",
            isDarkStudio ? "bg-white/5 border-white/15" : "bg-white border-[#141413]/15"
          )}
        >
          <Globe size={11} className={cn("ml-1.5 mr-1 hidden sm:inline shrink-0", isDarkStudio ? "text-[#E54B2B]" : "text-[#D94E28]")} />
          <button
            type="button"
            onClick={() => setLang("en")}
            className={cn(
              "px-2 py-1 text-[10px] font-mono uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer",
              lang === "en"
                ? isDarkStudio
                  ? "bg-white text-[#0B0B0A] font-medium"
                  : "bg-[#141413] text-[#F6F4EF] font-medium"
                : isDarkStudio
                ? "text-[#F2F0EA]/65 hover:text-white"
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
                ? isDarkStudio
                  ? "bg-white text-[#0B0B0A] font-medium"
                  : "bg-[#141413] text-[#F6F4EF] font-medium"
                : isDarkStudio
                ? "text-[#F2F0EA]/65 hover:text-white"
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
                ? "bg-[#E54B2B] text-white font-medium"
                : isDarkStudio
                ? "text-[#F2F0EA]/65 hover:text-white"
                : "text-[#141413]/65 hover:text-[#141413]"
            )}
          >
            中文
          </button>
        </div>

        {/* Estimator Button */}
        <button
          onClick={onOpenCalc}
          className={cn(
            "hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider border rounded-sm transition-all cursor-pointer whitespace-nowrap shrink-0",
            isDarkStudio
              ? "text-[#F2F0EA]/80 hover:text-white bg-white/5 hover:bg-white/15 border-white/15"
              : "text-[#D94E28] bg-[#D94E28]/10 hover:bg-[#D94E28] hover:text-white border-[#D94E28]/25"
          )}
          title={t("Scope & Budget Estimator", "方案与预算测算", "Prijscalculator")}
        >
          <Calculator size={12} className={isDarkStudio ? "text-[#E54B2B]" : ""} />
          <span>{t("Estimator", "测算", "Calculator")}</span>
        </button>

        {/* Global Search Button */}
        <button
          onClick={onOpenSearch}
          className={cn(
            "inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-mono border rounded-sm transition-all cursor-pointer whitespace-nowrap shrink-0",
            isDarkStudio
              ? "text-[#F2F0EA]/75 hover:text-white bg-white/5 hover:bg-white/15 border-white/15"
              : "text-[#141413]/70 hover:text-[#141413] bg-white hover:bg-[#ECE8DF] border-[#141413]/12"
          )}
          title={t("Search (Cmd+K)", "检索内容 (Cmd+K)", "Zoeken (Cmd+K)")}
        >
          <Search size={12} />
          <kbd className={cn("hidden md:inline text-[9px] px-1 py-0.5 rounded font-mono", isDarkStudio ? "bg-white/10 text-[#F2F0EA]/70" : "bg-[#ECE8DF] text-[#141413]/60")}>⌘K</kbd>
        </button>

        <button 
          onClick={onOpenContact}
          className={cn(
            "hidden lg:inline-flex items-center gap-2 px-4 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-all rounded-sm cursor-pointer whitespace-nowrap shrink-0",
            isDarkStudio
              ? "bg-[#E54B2B] hover:bg-white text-white hover:text-[#0B0B0A] font-medium"
              : "bg-[#141413] hover:bg-[#D94E28] text-[#F6F4EF]"
          )}
        >
          <Mail size={12} /> {ctaLabel}
        </button>

        <button 
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "p-2 transition-colors lg:hidden cursor-pointer",
            isDarkStudio ? "text-[#F2F0EA] hover:text-[#E54B2B]" : "text-[#141413] hover:text-[#D94E28]"
          )}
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
            className={cn(
              "fixed inset-0 top-[65px] backdrop-blur-xl z-40 flex flex-col p-6 lg:hidden border-t overflow-y-auto",
              isDarkStudio
                ? "bg-[#0B0B0A]/98 text-[#F2F0EA] border-white/10"
                : "bg-[#F6F4EF]/98 text-[#141413] border-[#141413]/10"
            )}
          >
            <div className="grid grid-cols-2 gap-2 mb-3">
              <button
                onClick={() => { setIsOpen(false); onOpenCalc?.(); }}
                className={cn(
                  "py-2.5 px-3 border text-xs font-mono rounded flex items-center justify-center gap-1.5 font-medium",
                  isDarkStudio
                    ? "bg-[#E54B2B]/15 border-[#E54B2B]/40 text-[#E54B2B]"
                    : "bg-[#D94E28]/10 border-[#D94E28]/25 text-[#D94E28]"
                )}
              >
                <Calculator size={13} />
                <span>{t("Estimator", "方案测算", "Calculator")}</span>
              </button>
              <button
                onClick={() => { setIsOpen(false); onOpenSearch?.(); }}
                className={cn(
                  "py-2.5 px-3 border text-xs font-mono rounded flex items-center justify-center gap-1.5",
                  isDarkStudio
                    ? "bg-white/5 border-white/15 text-[#F2F0EA]"
                    : "bg-white border-[#141413]/12 text-[#141413]"
                )}
              >
                <Search size={13} />
                <span>{t("Search (⌘K)", "搜索 (⌘K)", "Zoeken (⌘K)")}</span>
              </button>
            </div>

            <div className="space-y-2 mb-6">
              <a
                href="mailto:info@yeah-amsterdam.nl"
                onClick={() => setIsOpen(false)}
                className={cn(
                  "w-full py-2.5 px-3 border text-xs font-mono rounded flex items-center justify-center gap-1.5",
                  isDarkStudio
                    ? "bg-white/5 border-[#E54B2B]/45 text-[#F2F0EA]"
                    : "bg-white border-[#D94E28]/35 text-[#141413]"
                )}
              >
                <Mail size={13} className="text-[#E54B2B]" />
                <span className="select-all">info@yeah-amsterdam.nl</span>
              </a>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="https://wa.me/31613939949"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "py-2.5 px-3 border text-xs font-mono rounded flex items-center justify-center gap-1.5",
                    isDarkStudio
                      ? "bg-white/5 border-white/15 text-[#F2F0EA]"
                      : "bg-white border-[#141413]/12 text-[#141413]"
                  )}
                >
                  <MessageCircle size={13} className="text-[#E54B2B]" />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText("yyx9534");
                    setWechatCopied(true);
                    setTimeout(() => setWechatCopied(false), 2000);
                  }}
                  className={cn(
                    "py-2.5 px-3 border text-xs font-mono rounded flex items-center justify-center gap-1.5 cursor-pointer",
                    isDarkStudio
                      ? "bg-white/5 border-white/15 text-[#F2F0EA]"
                      : "bg-white border-[#141413]/12 text-[#141413]"
                  )}
                >
                  {wechatCopied ? <Check size={13} className="text-[#E54B2B]" /> : <Copy size={12} className="text-[#E54B2B]" />}
                  <span>{wechatCopied ? t("Copied: yyx9534", "已复制: yyx9534", "Gekopieerd") : "WeChat: yyx9534"}</span>
                </button>
              </div>
            </div>

            <div className={cn("space-y-4 text-xs font-mono uppercase tracking-widest", isDarkStudio ? "text-[#F2F0EA]/85" : "text-[#141413]/80")}>
              {realm === "advisory" ? (
                <>
                  <Link to={homePath} onClick={() => setIsOpen(false)} className="block py-2 border-b border-[#141413]/10">{t("Advisory Overview", "咨询业务总览", "Overzicht")}</Link>
                  <Link to="/guides/dutch-branch-office-formation" onClick={() => setIsOpen(false)} className="block py-2 border-b border-[#141413]/10">{t("Branch Office & BV Setup", "荷兰开分公司与 BV 指南", "Bijkantoor & BV")}</Link>
                  <Link to="/guides/dutch-epr-packaging-weee-compliance" onClick={() => setIsOpen(false)} className="block py-2 border-b border-[#141413]/10">{t("EU Battery & EPR Compliance", "欧盟电池与 EPR 合规", "Batterij & EPR")}</Link>
                  <Link to="/guides/netherlands-personnel-dispatch-kennismigrant" onClick={() => setIsOpen(false)} className="block py-2 border-b border-[#141413]/10 text-[#D94E28]">{t("IND Visas & EOR Dispatch", "高技术移民与人员派遣", "Kennismigrant")}</Link>
                </>
              ) : realm === "tech" ? (
                <>
                  <Link to={homePath} onClick={() => setIsOpen(false)} className="block py-2 border-b border-[#141413]/10">{t("Platforms & Systems", "软件与系统研发", "Systemen & Platforms")}</Link>
                  <Link to="/guides/driveviewer-ios-enterprise-software-amsterdam" onClick={() => setIsOpen(false)} className="block py-2 border-b border-[#141413]/10 text-[#D94E28]">{t("DriveViewer & GDPR Cloud", "DriveViewer 与云架构", "DriveViewer & Cloud")}</Link>
                </>
              ) : realm === "wedding" ? (
                <>
                  <Link to={homePath} onClick={() => setIsOpen(false)} className="block py-2 border-b border-[#141413]/10">{t("Wedding Cinema Home", "婚礼电影首页", "Trouwfilms Home")}</Link>
                  <a href="#collections" onClick={() => setIsOpen(false)} className="block py-2 border-b border-[#141413]/10">{t("Collections", "套系方案", "Pakketten")}</a>
                  <a href="#locations" onClick={() => setIsOpen(false)} className="block py-2 border-b border-[#141413]/10">{t("Locations", "经典取景地", "Locaties")}</a>
                  <a href="#wedding-faq" onClick={() => setIsOpen(false)} className="block py-2 border-b border-[#141413]/10 text-[#D94E28]">{t("FAQ", "常见问题", "FAQ")}</a>
                </>
              ) : (
                <>
                  <Link to="/" onClick={() => setIsOpen(false)} className={cn("block py-2 border-b", isDarkStudio ? "border-white/10" : "border-[#141413]/10")}>{t("Director Showcase", "导演作品展映", "Studio Home")}</Link>
                  <a href="/#work" onClick={() => setIsOpen(false)} className={cn("block py-2 border-b", isDarkStudio ? "border-white/10" : "border-[#141413]/10")}>{t("Selected Works", "精选商业作品", "Portfolio")}</a>
                  <Link to="/rates" onClick={() => setIsOpen(false)} className={cn("block py-2 border-b text-[#E54B2B]", isDarkStudio ? "border-white/10" : "border-[#141413]/10")}>{t("Rates, Expo & AI Playbooks", "报价表、参展与急救手册", "Tarieven & Draaiboeken")}</Link>
                  <Link to="/services/creative-agency" onClick={() => setIsOpen(false)} className={cn("block py-2 border-b", isDarkStudio ? "border-white/10" : "border-[#141413]/10")}>{t("Full Film Portfolio", "全部视频案例", "Alle Producties")}</Link>
                  <Link to="/guides/video-production-amsterdam" onClick={() => setIsOpen(false)} className={cn("block py-2 border-b", isDarkStudio ? "border-white/10" : "border-[#141413]/10")}>{t("Production Guides", "拍摄实操指南", "Productiegidsen")}</Link>
                </>
              )}
            </div>

            <div className={cn("mt-auto pt-8 border-t", isDarkStudio ? "border-white/10" : "border-[#141413]/10")}>
              <button 
                onClick={() => { setIsOpen(false); onOpenContact?.(); }}
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#E54B2B] text-white font-mono text-xs uppercase tracking-widest font-medium hover:bg-white hover:text-[#0B0B0A] transition-colors"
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

// --- Home Hero Section (Full-Bleed Darkroom Cinema Stage) ---

const HERO_CASE_IDS = [
  "case-aspadz-fatbike",
  "case-event-rai-amsterdam",
  "case-hanshow-budapest",
  "case-ymoas-pet-commercial",
] as const;

const toHeroAutoplayUrl = (rawUrl: string): string => {
  const canonical = toCanonicalVideoEmbedUrl(rawUrl);
  if (/player\.vimeo\.com\/video\//i.test(canonical)) {
    return `${canonical}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`;
  }
  if (/youtube-nocookie\.com\/embed\//i.test(canonical)) {
    return `${canonical}?autoplay=1&rel=0&modestbranding=1`;
  }
  return canonical;
};

const toHeroSilentBackdropUrl = (rawUrl?: string): string | null => {
  if (!rawUrl) return null;
  const canonical = toCanonicalVideoEmbedUrl(rawUrl);
  if (/player\.vimeo\.com\/video\//i.test(canonical)) {
    return `${canonical}?background=1&autoplay=1&loop=1&muted=1&autopause=0&dnt=1`;
  }
  const ytMatch = canonical.match(/youtube-nocookie\.com\/embed\/([A-Za-z0-9_-]{6,})/i);
  if (ytMatch) {
    return `${canonical}?autoplay=1&mute=1&controls=0&loop=1&playlist=${ytMatch[1]}&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1`;
  }
  return null;
};

const Hero = ({
  onOpenContact,
}: {
  onOpenContact?: (practiceId?: string, defaultSubject?: string) => void;
}) => {
  const { lang, t } = useLanguage();
  const heroCases = HERO_CASE_IDS
    .map((id) => VIDEO_PRODUCTION_CASES.find((c) => c.id === id))
    .filter((c): c is CaseStudy => Boolean(c))
    .map((c) => getLocalizedCase(c, lang));
  const playableCases = VIDEO_PRODUCTION_CASES.filter((c) => Boolean(c.embedUrl)).map((c) =>
    getLocalizedCase(c, lang)
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlayingInline, setIsPlayingInline] = useState(false);
  const [activeVideoCase, setActiveVideoCase] = useState<CaseStudy | null>(null);
  const [isBackdropReady, setIsBackdropReady] = useState(false);
  const backdropTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPlayingInline || activeVideoCase || heroCases.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroCases.length);
    }, 9000);
    return () => window.clearInterval(timer);
  }, [isPlayingInline, activeVideoCase, heroCases.length]);

  const activeFilm = heroCases[activeIndex] || heroCases[0];
  const silentBackdropUrl = toHeroSilentBackdropUrl(activeFilm?.embedUrl);

  useEffect(() => {
    if (backdropTimerRef.current) {
      window.clearTimeout(backdropTimerRef.current);
      backdropTimerRef.current = null;
    }
    setIsBackdropReady(false);
    return () => {
      if (backdropTimerRef.current) {
        window.clearTimeout(backdropTimerRef.current);
        backdropTimerRef.current = null;
      }
    };
  }, [activeFilm?.id]);

  const shortFilmLabels = [
    t("Aspadz TVC", "Aspadz 商业广告", "Aspadz Spot"),
    t("Amsterdam RAI", "RAI 国际展会", "Amsterdam RAI"),
    t("Hanshow Europe", "Hanshow 欧洲", "Hanshow Europa"),
    t("Ymoas Ad", "Ymoas 产品片", "Ymoas Video"),
  ];

  return (
    <>
      <section className="relative min-h-[90vh] w-full bg-[#0B0B0A] text-[#F2F0EA] overflow-hidden flex flex-col justify-between pt-24 pb-10 md:pb-14 px-6 md:px-12 border-b border-white/10">
        {/* Background Ambient Cinema Canvas */}
        {activeFilm && !isPlayingInline && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilm.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
                className="absolute inset-0"
              >
                <img
                  src={activeFilm.image}
                  alt={`${activeFilm.title} — YEAH Agency Amsterdam`}
                  fetchPriority={activeIndex === 0 ? "high" : "auto"}
                  decoding="async"
                  className={cn(
                    "w-full h-full object-cover scale-[1.03] brightness-[0.72] contrast-[1.04] transition-opacity duration-500",
                    silentBackdropUrl && isBackdropReady ? "opacity-100 md:opacity-0" : "opacity-100"
                  )}
                  referrerPolicy="no-referrer"
                />
                {silentBackdropUrl && (
                  <iframe
                    src={silentBackdropUrl}
                    title={`${activeFilm.title} ambient loop`}
                    allow="autoplay; fullscreen"
                    referrerPolicy="strict-origin-when-cross-origin"
                    onLoad={() => {
                      if (backdropTimerRef.current) window.clearTimeout(backdropTimerRef.current);
                      backdropTimerRef.current = window.setTimeout(() => {
                        setIsBackdropReady(true);
                      }, 250);
                    }}
                    className={cn(
                      "hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[max(100%,178vh)] h-[max(100%,56.25vw)] min-w-full min-h-full border-0 pointer-events-none transition-opacity duration-500",
                      isBackdropReady ? "opacity-100" : "opacity-0"
                    )}
                  />
                )}
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/90 via-transparent to-[#0B0B0A]/35" />
          </div>
        )}

        {/* Inline Unmuted Fullscreen Player Stage */}
        {isPlayingInline && activeFilm?.embedUrl ? (
          <div className="relative z-20 max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center py-4">
            <div className="w-full bg-black border border-white/15 overflow-hidden">
              <div className="px-4 sm:px-6 py-3 bg-[#121211] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                  {heroCases.map((film, idx) => (
                    <button
                      key={film.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        "px-3 py-1.5 text-[11px] font-mono transition-colors whitespace-nowrap cursor-pointer border",
                        activeIndex === idx
                          ? "bg-[#E54B2B] border-[#E54B2B] text-white font-medium"
                          : "bg-white/5 border-white/10 text-[#F2F0EA]/70 hover:text-white"
                      )}
                    >
                      0{idx + 1} · {shortFilmLabels[idx]}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 ml-auto shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveVideoCase(activeFilm)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <Maximize2 size={11} />
                    <span>{t("Theater", "影院模式", "Theater")}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPlayingInline(false)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-[#E54B2B] text-white text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <X size={12} />
                    <span>{t("Exit Player", "退出播放", "Sluiten")}</span>
                  </button>
                </div>
              </div>
              <div className="aspect-[16/9] w-full bg-black">
                <iframe
                  key={activeFilm.id}
                  src={toHeroAutoplayUrl(activeFilm.embedUrl)}
                  title={activeFilm.title}
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Top Minimal Reel Switcher Row */}
            <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="text-[11px] font-mono uppercase tracking-[0.26em] text-[#F2F0EA]/65">
                {activeFilm ? (
                  <span>
                    <span className="text-[#E54B2B] mr-2">REEL 0{activeIndex + 1}</span>
                    {activeFilm.title}
                  </span>
                ) : (
                  "AMSTERDAM COMMERCIAL STUDIO"
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {heroCases.map((film, idx) => (
                  <button
                    key={film.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "px-2.5 py-1 text-[10px] font-mono tracking-wider transition-colors border cursor-pointer whitespace-nowrap",
                      activeIndex === idx
                        ? "bg-[#E54B2B] border-[#E54B2B] text-white"
                        : "bg-[#0B0B0A]/60 border-white/15 text-[#F2F0EA]/65 hover:text-white hover:border-white/35"
                    )}
                  >
                    0{idx + 1}
                    <span className="hidden md:inline"> · {shortFilmLabels[idx]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom Key-Art Editorial Title + Clean Controls */}
            <div className="relative z-10 max-w-7xl mx-auto w-full mt-auto pt-36 md:pt-48">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-8">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                    className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#E54B2B] mb-4"
                  >
                    {t(
                      "YEAH AGENCY AMSTERDAM · EST. 2020 · KVK 76958663",
                      "YEAH AGENCY AMSTERDAM · 2020 年创立 · KVK 76958663",
                      "YEAH AGENCY AMSTERDAM · SINDS 2020 · KVK 76958663"
                    )}
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.05, ease: EDITORIAL_EASE }}
                    className="text-4xl sm:text-6xl lg:text-[4.4rem] font-display font-semibold tracking-tight text-white leading-[0.98]"
                  >
                    {lang === "zh" ? (
                      <>
                        阿姆斯特丹商业影视
                        <br />
                        与品牌广告制片。
                      </>
                    ) : lang === "nl" ? (
                      <>
                        Commerciële Film
                        <br />
                        &amp; Regie in Amsterdam.
                      </>
                    ) : (
                      <>
                        Commercial Film
                        <br />
                        &amp; Direction.
                      </>
                    )}
                  </motion.h1>

                  <p className="mt-5 text-sm md:text-base text-[#F2F0EA]/75 font-light max-w-xl leading-relaxed">
                    {t(
                      "Amsterdam · Europe · China — Brand commercials, RAI trade expos & AI cinema directed by our bilingual in-house crew.",
                      "立足阿姆斯特丹、面向欧洲与中国——自营三语影视团队打造品牌商业广告、RAI 国际展会片与 AI 概念广告。",
                      "Amsterdam · Europa · China — Merkfilms, RAI-beurzen en AI-cinema door ons eigen drietalige regieteam."
                    )}
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col lg:items-end gap-3.5">
                  <div className="flex flex-wrap items-center gap-3">
                    {activeFilm?.embedUrl && (
                      <button
                        type="button"
                        onClick={() => setIsPlayingInline(true)}
                        className="inline-flex items-center gap-2.5 px-5 py-3.5 bg-[#E54B2B] hover:bg-white text-white hover:text-[#0B0B0A] font-mono text-xs uppercase tracking-widest transition-colors font-medium cursor-pointer whitespace-nowrap"
                      >
                        <Play size={13} className="fill-current" />
                        <span>{t("Watch Reel", "播放作品集", "Bekijk Reel")}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        onOpenContact?.(
                          "video-production",
                          t(
                            "Check Shoot Date & Fixed Quote",
                            "查询拍摄档期与固定报价",
                            "Beschikbaarheid & Offerte Aanvragen"
                          )
                        )
                      }
                      className="inline-flex items-center gap-2 px-5 py-3.5 bg-white text-[#0B0B0A] hover:bg-[#E54B2B] hover:text-white font-mono text-xs uppercase tracking-widest transition-colors font-medium cursor-pointer whitespace-nowrap"
                    >
                      <span>{t("Check Date & Quote", "查档期与报价", "Check Datum")}</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-mono uppercase tracking-[0.2em]">
                    <a
                      href="#work"
                      className="text-[#F2F0EA]/75 hover:text-white transition-colors"
                    >
                      {t("Selected Works ↓", "精选作品 ↓", "Portfolio ↓")}
                    </a>
                    <Link
                      to="/rates"
                      className="text-[#E54B2B] hover:text-white transition-colors"
                    >
                      {t(
                        "Rates & Expo Playbooks →",
                        "透明报价与实战手册 →",
                        "Tarieven & Draaiboeken →"
                      )}
                    </Link>
                  </div>
                </div>
              </div>

              {/* 3-Column High-Intent Playbook Entry Strip */}
              <div className="mt-8 pt-5 border-t border-white/12 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                <Link
                  to="/rates#expo-field-playbook"
                  className="group flex items-center justify-between gap-3 border-l-2 border-[#E54B2B] pl-3.5 py-1 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#E54B2B] block">
                      01 · {t("RAI & EU Expos", "欧洲展会 · RAI", "RAI & Europese Beurzen")}
                    </span>
                    <span className="text-xs font-light text-[#F2F0EA]/80 group-hover:text-white transition-colors truncate block">
                      {t("90-Min Booth Blueprint & GDPR Memo", "90 分钟 5 问素材清单与 GDPR 备忘", "90-Min Blueprint & AVG/GDPR Gids")}
                    </span>
                  </div>
                  <ArrowUpRight size={14} className="text-[#F2F0EA]/45 group-hover:text-[#E54B2B] shrink-0 transition-colors" />
                </Link>

                <Link
                  to="/rates#rescue-triage"
                  className="group flex items-center justify-between gap-3 border-l-2 border-white/25 hover:border-[#E54B2B] pl-3.5 py-1 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#F2F0EA]/60 group-hover:text-[#E54B2B] transition-colors block">
                      02 · {t("24h Shoot Rescue", "24h 突发救场", "24u Spoedservice")}
                    </span>
                    <span className="text-xs font-light text-[#F2F0EA]/80 group-hover:text-white transition-colors truncate block">
                      {t("3-Min Broken Footage & Audio Triage", "3 分钟判断废片/噪音能否保住", "3-Minuten Materiaal Zelfcheck")}
                    </span>
                  </div>
                  <ArrowUpRight size={14} className="text-[#F2F0EA]/45 group-hover:text-[#E54B2B] shrink-0 transition-colors" />
                </Link>

                <Link
                  to="/guides/wedding-photography-amsterdam"
                  className="group flex items-center justify-between gap-3 border-l-2 border-white/25 hover:border-[#E54B2B] pl-3.5 py-1 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#F2F0EA]/60 group-hover:text-[#E54B2B] transition-colors block">
                      03 · {t("Proposals & Stadhuis", "领证与求婚跟拍", "Aanzoek & Trouwfilm")}
                    </span>
                    <span className="text-xs font-light text-[#F2F0EA]/80 group-hover:text-white transition-colors truncate block">
                      {t("Zero-Crowd Canal Map & Rain Plan B", "领证零人潮避坑图与雨天室内 B 计划", "Stadhuis Gids & Regen Back-up")}
                    </span>
                  </div>
                  <ArrowUpRight size={14} className="text-[#F2F0EA]/45 group-hover:text-[#E54B2B] shrink-0 transition-colors" />
                </Link>
              </div>
            </div>
          </>
        )}
      </section>

      <CaseVideoPlayerModal
        activeCase={activeVideoCase}
        playableCases={playableCases}
        onSelectCase={setActiveVideoCase}
        onClose={() => setActiveVideoCase(null)}
      />
    </>
  );
};

// --- 01 · Asymmetric Director's Selected Works Gallery & Credits Index ---

const FILM_INDEX_IDS = [
  "case-aspadz-fatbike",
  "case-event-rai-amsterdam",
  "case-hanshow-budapest",
  "case-ymoas-pet-commercial",
  "case-eindhoven-ramen",
  "case-ai-motorsport-blue",
  "case-ai-winter-festival",
  "case-wedding-woerden",
  "case-tram-dating",
] as const;

const SelectedWorksWall = () => {
  const { lang, t } = useLanguage();
  const [activeVideoCase, setActiveVideoCase] = useState<CaseStudy | null>(null);
  const [hoveredCreditId, setHoveredCreditId] = useState<string>(FILM_INDEX_IDS[0]);

  const playableCases = VIDEO_PRODUCTION_CASES.filter((c) =>
    Boolean(c.embedUrl || c.galleryImages?.length)
  ).map((c) => getLocalizedCase(c, lang));

  const filmIndexCases = FILM_INDEX_IDS
    .map((id) => VIDEO_PRODUCTION_CASES.find((c) => c.id === id))
    .filter((c): c is CaseStudy => Boolean(c))
    .map((c) => getLocalizedCase(c, lang));

  const flagshipWork = filmIndexCases[0];
  const expoWork = filmIndexCases[1];
  const budapestWork = filmIndexCases[2];
  const activePreview =
    filmIndexCases.find((c) => c.id === hoveredCreditId) || filmIndexCases[0];

  const creditMeta: Record<string, { role: string; spec: string }> = {
    "case-aspadz-fatbike": {
      role: t("TVC Commercial · Amsterdam", "品牌商业广告 · 阿姆斯特丹", "TVC Commercial · Amsterdam"),
      spec: "0:57 · Vimeo",
    },
    "case-event-rai-amsterdam": {
      role: t("Trade Expo · Amsterdam RAI", "国际展会回顾 · RAI", "Beurs Aftermovie · RAI"),
      spec: "YouTube",
    },
    "case-hanshow-budapest": {
      role: t("Enterprise B2B · Budapest", "企业客户专访 · 布达佩斯", "B2B Klantfilm · Boedapest"),
      spec: "3:19 · Vimeo",
    },
    "case-ymoas-pet-commercial": {
      role: t("D2C Product Spot · EU", "跨境电商广告 · 欧洲", "D2C Productvideo · EU"),
      spec: "0:22 · Vimeo",
    },
    "case-eindhoven-ramen": {
      role: t("Hospitality Film · Eindhoven", "餐饮品牌视觉 · 埃因霍温", "Horeca Film · Eindhoven"),
      spec: "YouTube",
    },
    "case-ai-motorsport-blue": {
      role: t("AI Cinema · 6-Shot Sequence", "AI 商业广告 · 6 镜连贯", "AI Cinema · 6 Shots"),
      spec: "Storyboard",
    },
    "case-ai-winter-festival": {
      role: t("AI Campaign · 1-1 to 1-5", "AI 节日宣传 · 1-1 至 1-5", "AI Campagne · 1-1 t/m 1-5"),
      spec: "Storyboard",
    },
    "case-wedding-woerden": {
      role: t("Wedding Cinema · Woerden", "目的地婚礼电影 · 乌尔登", "Trouwfilm · Woerden"),
      spec: "YouTube",
    },
    "case-tram-dating": {
      role: t("Reality Series · Netherlands", "原创电车真人秀 · 荷兰", "Realityserie · NL"),
      spec: t("Production", "制作中", "In Productie"),
    },
  };

  return (
    <section
      id="work"
      className="py-24 md:py-32 px-6 md:px-12 bg-[#0B0B0A] text-[#F2F0EA] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <EditorialBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-14 border-b border-white/10">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#E54B2B] block mb-2.5">
              01 / {t("SELECTED WORKS", "精选导演成片", "GESELECTEERD WERK")}
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-semibold tracking-tight text-white">
              {t(
                "Commercials, Expos & Directed Works.",
                "商业广告、国际展会与导演作品集。",
                "Commercials, Beurzen & Regiewerk."
              )}
            </h2>
          </div>

          <Link
            to="/services/creative-agency"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F2F0EA]/70 hover:text-[#E54B2B] transition-colors shrink-0"
          >
            <span>{t("Open Full Production Archive", "浏览完整成片档案库", "Open Volledig Portfolio")}</span>
            <ArrowUpRight size={14} />
          </Link>
        </EditorialBlock>

        {/* Block A: Flagship Widescreen Split */}
        {flagshipWork && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-20">
            <div className="lg:col-span-8">
              <button
                type="button"
                onClick={() => setActiveVideoCase(flagshipWork)}
                className="group relative block w-full aspect-[16/9] overflow-hidden bg-[#121211] border border-white/10 cursor-pointer text-left focus:outline-none"
                aria-label={`Play ${flagshipWork.title}`}
              >
                <img
                  src={flagshipWork.image}
                  alt={flagshipWork.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/80 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2.5 px-4 py-2 bg-[#E54B2B] group-hover:bg-white text-white group-hover:text-[#0B0B0A] font-mono text-[11px] uppercase tracking-widest transition-colors">
                    <Play size={11} className="fill-current" />
                    <span>{t("Play Commercial · 0:57", "播放广告成片 · 0:57", "Bekijk Spot · 0:57")}</span>
                  </span>
                  <span className="hidden sm:inline text-[11px] font-mono uppercase tracking-widest text-[#F2F0EA]/75">
                    VIMEO MASTER
                  </span>
                </div>
              </button>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#E54B2B] block mb-2">
                  {flagshipWork.tag}
                </span>
                <h3 className="text-2xl md:text-3xl font-display font-medium text-white leading-snug mb-4">
                  {flagshipWork.title}
                </h3>
                <p className="text-sm text-[#F2F0EA]/70 font-light leading-relaxed mb-5">
                  {flagshipWork.summary}
                </p>
                <p className="text-xs font-mono text-[#F2F0EA]/55 leading-relaxed border-t border-white/10 pt-4">
                  {flagshipWork.outcome}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveVideoCase(flagshipWork)}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F2F0EA] hover:text-[#E54B2B] transition-colors self-start cursor-pointer"
              >
                <Play size={12} className="fill-current text-[#E54B2B]" />
                <span>{t("Watch Film", "观看成片", "Bekijk Film")}</span>
              </button>
            </div>
          </div>
        )}

        {/* Block B: Asymmetric Staggered Diptych */}
        {expoWork && budapestWork && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-24">
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => setActiveVideoCase(expoWork)}
                className="group block w-full text-left cursor-pointer focus:outline-none"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#121211] border border-white/10 mb-5">
                  <img
                    src={expoWork.image}
                    alt={expoWork.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/75 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 bg-[#0B0B0A]/85 border border-white/20 text-[10px] font-mono uppercase tracking-widest text-white group-hover:bg-[#E54B2B] group-hover:border-[#E54B2B] transition-colors">
                    <Play size={10} className="fill-current" />
                    <span>{t("Watch Expo Cut", "播放展会成片", "Bekijk Beursfilm")}</span>
                  </span>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#E54B2B] block mb-1.5">
                  {expoWork.tag}
                </span>
                <h3 className="text-xl md:text-2xl font-display font-medium text-white group-hover:text-[#E54B2B] transition-colors mb-2">
                  {expoWork.title}
                </h3>
                <p className="text-xs md:text-sm text-[#F2F0EA]/65 font-light leading-relaxed max-w-xl">
                  {expoWork.outcome}
                </p>
              </button>
            </div>

            <div className="lg:col-span-5 lg:pt-16">
              <button
                type="button"
                onClick={() => setActiveVideoCase(budapestWork)}
                className="group block w-full text-left cursor-pointer focus:outline-none"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#121211] border border-white/10 mb-5">
                  <img
                    src={budapestWork.image}
                    alt={budapestWork.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/75 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 bg-[#0B0B0A]/85 border border-white/20 text-[10px] font-mono uppercase tracking-widest text-white group-hover:bg-[#E54B2B] group-hover:border-[#E54B2B] transition-colors">
                    <Play size={10} className="fill-current" />
                    <span>{t("Watch Case · 3:19", "播放案例 · 3:19", "Bekijk Case · 3:19")}</span>
                  </span>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#E54B2B] block mb-1.5">
                  {budapestWork.tag}
                </span>
                <h3 className="text-xl md:text-2xl font-display font-medium text-white group-hover:text-[#E54B2B] transition-colors mb-2">
                  {budapestWork.title}
                </h3>
                <p className="text-xs md:text-sm text-[#F2F0EA]/65 font-light leading-relaxed">
                  {budapestWork.outcome}
                </p>
              </button>
            </div>
          </div>
        )}

        {/* Block C: Director's Credits Index with Hover Frame Preview */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-[#E54B2B] block mb-1.5">
                {t("Director's Filmography & Credits", "导演作品目录与可核验成片索引", "Filmografie & Productie-Index")}
              </span>
              <h3 className="text-xl md:text-2xl font-display font-medium text-white">
                {t(
                  "Click any production to watch or inspect AI storyboards",
                  "点击任意行即可直接播放商业成片或查验 AI 分镜序列",
                  "Klik op een productie om direct te bekijken"
                )}
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
              {filmIndexCases.map((item, idx) => {
                const isPlayable = Boolean(item.embedUrl || item.galleryImages?.length);
                const meta = creditMeta[item.id];
                const isHovered = hoveredCreditId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setHoveredCreditId(item.id)}
                    onFocus={() => setHoveredCreditId(item.id)}
                    onClick={() => isPlayable && setActiveVideoCase(item)}
                    className={cn(
                      "w-full py-4 px-2 flex items-center justify-between gap-4 text-left transition-colors",
                      isPlayable ? "cursor-pointer" : "cursor-default",
                      isHovered ? "bg-white/[0.03]" : "hover:bg-white/[0.02]"
                    )}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={cn(
                          "font-mono text-xs tabular-nums shrink-0 transition-colors",
                          isHovered ? "text-[#E54B2B]" : "text-[#F2F0EA]/40"
                        )}
                      >
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div
                          className={cn(
                            "text-sm md:text-base font-display transition-colors truncate",
                            isHovered ? "text-white" : "text-[#F2F0EA]/85"
                          )}
                        >
                          {item.title}
                        </div>
                        <div className="text-[11px] font-mono text-[#F2F0EA]/45 truncate mt-0.5">
                          {meta?.role || item.clientCategory}
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider">
                      <span className={cn(isHovered ? "text-[#E54B2B]" : "text-[#F2F0EA]/55")}>
                        {meta?.spec || "Master"}
                      </span>
                      {isPlayable ? (
                        item.embedUrl ? (
                          <Play size={11} className="fill-current text-[#E54B2B]" />
                        ) : (
                          <Layers size={11} className="text-[#E54B2B]" />
                        )
                      ) : null}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Pinned Hover Preview Monitor on Desktop */}
            {activePreview && (
              <div className="hidden lg:block lg:col-span-5 sticky top-28">
                <div className="bg-[#121211] border border-white/12 p-4">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black mb-4">
                    <img
                      src={activePreview.image}
                      alt={activePreview.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#E54B2B] mb-1">
                    {activePreview.clientCategory}
                  </div>
                  <div className="text-base font-display font-medium text-white mb-2">
                    {activePreview.title}
                  </div>
                  <p className="text-xs text-[#F2F0EA]/65 font-light leading-relaxed mb-4 line-clamp-2">
                    {activePreview.summary}
                  </p>
                  {(activePreview.embedUrl || activePreview.galleryImages?.length) && (
                    <button
                      type="button"
                      onClick={() => setActiveVideoCase(activePreview)}
                      className="w-full py-2.5 bg-[#E54B2B] hover:bg-white text-white hover:text-[#0B0B0A] font-mono text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {activePreview.embedUrl ? (
                        <>
                          <Play size={11} className="fill-current" />
                          <span>{t("Play Film", "直接播放短片", "Speel Video")}</span>
                        </>
                      ) : (
                        <>
                          <Layers size={11} />
                          <span>{t("Inspect AI Frames", "查看 AI 分镜组图", "Bekijk AI Frames")}</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            )}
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

// --- 02 · Minimal Studio Ethos & 4 Commercial Disciplines (#packages) ---

const StudioEthosAndDisciplines = ({
  onOpenCalc,
}: {
  onOpenCalc?: () => void;
}) => {
  const { t } = useLanguage();

  const disciplines = [
    {
      num: "01",
      title: t("Brand Commercials & Product Films", "品牌商业广告片与出海产品宣传片", "Merkcommercials & Productfilms"),
      rate: t("From €1,800", "€1,800 起", "Vanaf €1.800"),
      meta: t("4K/6K Master · Multi-ratio social cuts · 7-day delivery", "全套策划 + 电影机双人组 + 达芬奇调色", "4K/6K Cinema · Inclusief kleurcorrectie"),
      to: "/rates",
    },
    {
      num: "02",
      title: t("Amsterdam RAI & European Trade Expos", "阿姆斯特丹 RAI 展会与欧洲跨国跟拍", "Amsterdam RAI & Europese Beurzen"),
      rate: t("From €950", "€950 起", "Vanaf €950"),
      meta: t("90-min booth interview unit · 48h LinkedIn rush · GDPR compliant", "90 分钟展位采访方案 · 可选 48h 极速交付", "90-min beursdraaiboek · 48u optie"),
      to: "/rates",
    },
    {
      num: "03",
      title: t("AI Commercial Cinema & Multi-Country Fixer", "AI 商业广告片与欧美/中国跨国协拍", "AI Commerciële Video & Fixer Network"),
      rate: t("From €850", "€850 起", "Vanaf €850"),
      meta: t("Shot-locked AI spots (3–5 days) · EU/US crews · China Association support", "AI 商业短片 3–5 日交片 · 瑞法英匈美及中国本地制片网", "AI Spots in 3–5 dagen · EU, VS & China"),
      to: "/rates",
    },
    {
      num: "04",
      title: t("Local Crew Hire & 24h Emergency Rescue", "Ring A10 本地纯拍日租与 24h 影视急救", "Lokale Camera Crew & 24u Spoedhulp"),
      rate: t("€500/4h · 2× SOS", "半天 €500 · 急救 2 倍", "€500/4u · 2× Spoed"),
      meta: t("€0 travel Ring A10 · Last-minute event replacement & broken LOG/audio rescue", "阿姆斯特丹环线内免车费 · 3 分钟废片可救自检", "€0 reiskosten Ring A10 · Directe redding"),
      to: "/rates",
    },
  ];

  return (
    <section
      id="packages"
      className="py-24 md:py-32 px-6 md:px-12 bg-[#111110] text-[#F2F0EA] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Founder & In-House Credentials */}
          <EditorialBlock className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#E54B2B] block mb-2.5">
                02 / {t("THE STUDIO", "工作室档案", "DE STUDIO")}
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-semibold text-white leading-tight">
                {t(
                  "Direct Director-Led Execution. Zero Agency Bloat.",
                  "主创直接执导交付，无层层转包溢价。",
                  "Directe Regie. Zonder Tussenpersonen."
                )}
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-6 items-start pt-2">
              <div className="w-full sm:w-48 lg:w-72 aspect-[4/3] overflow-hidden bg-[#0B0B0A] border border-white/12">
                <img
                  src={founderPortrait}
                  alt="Yixin Ye — Founder & Director at YEAH Agency Amsterdam"
                  className="w-full h-full object-cover object-top grayscale-[25%] contrast-[1.06]"
                  loading="lazy"
                />
              </div>
              <div className="space-y-3">
                <div className="text-sm font-display font-medium text-white">
                  Yixin Ye <span className="font-mono text-xs text-[#E54B2B] ml-2">Founder & Lead Director</span>
                </div>
                <p className="text-xs md:text-sm text-[#F2F0EA]/70 font-light leading-relaxed">
                  {t(
                    "Registered in Amsterdam since 2020 (KVK 76958663). Direct trilingual communication (EN / 中文 / NL) with in-house ARRI, RED & Sony Cinema packages, certified RDW drone ops, and DaVinci Resolve mastering.",
                    "2020 年在阿姆斯特丹正规注册直营（KVK 76958663）。中/英/荷三语主创团队自带 ARRI / RED / Sony 电影机、持证航拍与达芬奇调色系统，开具 21% BTW 正规发票。",
                    "Sinds 2020 gevestigd in Amsterdam (KVK 76958663). Drietalig (NL / EN / ZH) met eigen ARRI, RED & Sony Cinema apparatuur, RDW-drones en DaVinci Resolve."
                  )}
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/rates"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#E54B2B] hover:bg-white text-white hover:text-[#0B0B0A] font-mono text-xs uppercase tracking-widest transition-colors font-medium"
              >
                <span>{t("Open Full Rates & Expo Playbooks", "打开完整报价表与参展急救手册", "Bekijk Tarieven & Draaiboeken")}</span>
                <ArrowRight size={13} />
              </Link>
              <Link
                to="/terms"
                className="text-xs font-mono text-[#F2F0EA]/60 hover:text-[#E54B2B] underline underline-offset-4 transition-colors"
              >
                {t("B2B SLA & Terms", "交付标准与条款", "Voorwaarden")}
              </Link>
            </div>
          </EditorialBlock>

          {/* 4 Hairline Commercial Disciplines */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between pb-4 border-b border-white/12 mb-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.26em] text-[#F2F0EA]/55">
                {t("Core Production Formats", "核心制片板块", "Productiedisciplines")}
              </span>
              <span className="text-[11px] font-mono text-[#F2F0EA]/45">
                {t("Excl. 21% BTW · €0 Ring A10", "不含 21% BTW · A10 内免车费", "Excl. 21% BTW")}
              </span>
            </div>

            <div className="divide-y divide-white/12 border-b border-white/12">
              {disciplines.map((d) => (
                <Link
                  key={d.num}
                  to={d.to}
                  className="group py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/[0.02] px-1 transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#E54B2B]">{d.num}</span>
                      <h3 className="text-lg md:text-xl font-display font-medium text-white group-hover:text-[#E54B2B] transition-colors">
                        {d.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[#F2F0EA]/60 font-light pl-7">
                      {d.meta}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 pl-7 sm:pl-0 shrink-0">
                    <span className="font-mono text-sm text-white tabular-nums">{d.rate}</span>
                    <ArrowUpRight size={15} className="text-[#F2F0EA]/45 group-hover:text-[#E54B2B] transition-colors" />
                  </div>
                </Link>
              ))}
            </div>

            <div className="pt-8 flex flex-wrap items-center justify-between gap-4">
              {onOpenCalc && (
                <button
                  type="button"
                  onClick={onOpenCalc}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/15 border border-white/15 text-[#F2F0EA] font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer"
                >
                  <Calculator size={13} className="text-[#E54B2B]" />
                  <span>{t("Launch Interactive Budget Estimator", "打开智能预算测算工具", "Open Prijscalculator")}</span>
                </button>
              )}
              <Link
                to="/services/creative-agency"
                className="text-xs font-mono uppercase tracking-widest text-[#F2F0EA]/65 hover:text-[#E54B2B] transition-colors"
              >
                {t("Full Equipment Kit & Case Studies →", "查看全部器材清单与长文案例 →", "Apparatuur & Cases →")}
              </Link>
            </div>
          </div>
        </div>

        {/* Verified Productions & 3-Step Zero-Friction Booking SLA */}
        <div className="mt-16 pt-10 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <span className="text-[10px] font-mono uppercase tracking-[0.26em] text-[#E54B2B] block mb-2.5">
              {t("Verified Productions · Documented Archive", "已交付真实制片记录 · 全部可点开核验成片", "Geverifieerde Producties")}
            </span>
            <p className="text-xs font-mono text-[#F2F0EA]/80 leading-relaxed">
              Aspadz Fatbike Amsterdam · Amsterdam RAI · Hanshow Europe (Budapest) · Ymoas D2C · Eindhoven Ramen · Woerden Wedding · Tram Dating
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                step: "01",
                title: t("24h CET Date & Quote", "24 小时确认档期与固定报价", "Binnen 24u Vaste Offerte"),
                desc: t("Email or WhatsApp your brief; receive locked pricing excl. 21% BTW.", "发送需求后 1 个工作日内确认排期与含交付清单报价。", "Direct heldere prijsopgave en beschikbaarheid."),
              },
              {
                step: "02",
                title: t("Call Sheet & Permits", "确认脚本、通告单与许可", "Draaiboek & Vergunning"),
                desc: t("EN/NL/ZH prep, RAI/municipal permits & RDW drone clearances.", "三语协同筹备，统筹阿姆斯特丹市政及展会许可。", "NL/EN/ZH voorbereiding, locatie & RDW-drone."),
              },
              {
                step: "03",
                title: t("48h–7d Master + BTW", "48h 极速 / 7 日交付与正规发票", "48u–7d Levering + BTW"),
                desc: t("2 revisions, commercial music license & official KvK invoice.", "含 2 轮免费修改、商用配乐授权与荷兰 KvK 发票。", "2 revisies, muzieklicentie & officiële KVK-factuur."),
              },
            ].map((item) => (
              <div key={item.step} className="border-t border-white/15 pt-3">
                <span className="text-[10px] font-mono text-[#E54B2B] block mb-1">
                  STEP {item.step}
                </span>
                <div className="text-sm font-display font-medium text-white mb-1">
                  {item.title}
                </div>
                <p className="text-xs text-[#F2F0EA]/60 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 03 · Restrained Darkroom Closing Contact (#contact) ---

const Contact = ({
  onOpenContact,
}: {
  onOpenContact?: (practiceId?: string, defaultSubject?: string) => void;
}) => {
  const { t } = useLanguage();
  const [copiedField, setCopiedField] = useState<"email" | "wechat" | null>(null);

  const handleCopy = (value: string, field: "email" | "wechat") => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2200);
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-36 px-6 md:px-12 bg-[#0B0B0A] text-[#F2F0EA] border-b border-white/10"
    >
      <div className="max-w-5xl mx-auto">
        <EditorialBlock className="mb-12 max-w-2xl">
          <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#E54B2B] block mb-3">
            03 / {t("BOOKING & INQUIRIES", "档期确认与联络", "BOEKING & CONTACT")}
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-semibold tracking-tight text-white mb-5 leading-[1.03]">
            {t("Start a Production.", "开启项目制片与档期确认。", "Start Een Productie.")}
          </h2>
          <p className="text-sm md:text-base text-[#F2F0EA]/65 font-light leading-relaxed">
            {t(
              "Quotes and shoot availability confirmed within 24 business hours (CET). Please email us first for commercial briefs, or message directly on WhatsApp or WeChat.",
              "阿姆斯特丹时间 (CET) 工作日 24 小时内确认档期与正式报价。欢迎优先通过邮件发送需求简报，或使用 WhatsApp 与微信直接沟通。",
              "Offerte en beschikbaarheid binnen 24 kantooruren (CET). Mail ons bij voorkeur voor projectbriefings, of stuur direct een bericht via WhatsApp."
            )}
          </p>
        </EditorialBlock>

        {/* Strict User Priority Order: 1. Email -> 2. WhatsApp -> 3. WeChat */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-y border-white/12 divide-y md:divide-y-0 md:divide-x divide-white/12 mb-10">
          <a
            href="mailto:info@yeah-amsterdam.nl"
            onClick={() => handleCopy("info@yeah-amsterdam.nl", "email")}
            className="py-7 md:pr-6 flex items-center justify-between gap-4 group hover:bg-white/[0.02] transition-colors"
          >
            <div className="min-w-0">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#E54B2B] block mb-1.5">
                01 · {t("Email (Preferred)", "优先联系 · 官方邮箱", "01 · E-mail (Voorkeur)")}
              </span>
              <span className="text-sm md:text-base font-mono text-white group-hover:text-[#E54B2B] transition-colors truncate block select-all">
                {copiedField === "email" ? t("Copied!", "已复制！", "Gekopieerd!") : "info@yeah-amsterdam.nl"}
              </span>
            </div>
            {copiedField === "email" ? (
              <Check size={16} className="text-[#E54B2B] shrink-0" />
            ) : (
              <Mail size={16} className="text-[#E54B2B] shrink-0" />
            )}
          </a>

          <a
            href="https://wa.me/31613939949"
            target="_blank"
            rel="noopener noreferrer"
            className="py-7 md:px-6 flex items-center justify-between gap-4 group hover:bg-white/[0.02] transition-colors"
          >
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#F2F0EA]/55 block mb-1.5">
                02 · {t("WhatsApp Direct", "WhatsApp 直连", "02 · WhatsApp Direct")}
              </span>
              <span className="text-sm md:text-base font-mono text-white group-hover:text-[#E54B2B] transition-colors block">
                +31 06 13939949
              </span>
            </div>
            <MessageCircle size={16} className="text-[#E54B2B] shrink-0" />
          </a>

          <button
            type="button"
            onClick={() => handleCopy("yyx9534", "wechat")}
            className="py-7 md:pl-6 flex items-center justify-between gap-4 text-left group hover:bg-white/[0.02] transition-colors cursor-pointer"
          >
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#F2F0EA]/55 block mb-1.5">
                03 · WeChat · 微信
              </span>
              <span className="text-sm md:text-base font-mono text-white group-hover:text-[#E54B2B] transition-colors block">
                {copiedField === "wechat" ? t("Copied: yyx9534", "已复制: yyx9534", "Gekopieerd: yyx9534") : "yyx9534"}
              </span>
            </div>
            {copiedField === "wechat" ? (
              <Check size={16} className="text-[#E54B2B] shrink-0" />
            ) : (
              <Copy size={15} className="text-[#F2F0EA]/55 shrink-0" />
            )}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-4">
            <MagneticWrapper>
              <button
                type="button"
                onClick={() => onOpenContact?.("video-production")}
                className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#E54B2B] hover:bg-white text-white hover:text-[#0B0B0A] font-mono text-xs uppercase tracking-widest transition-colors font-medium cursor-pointer"
              >
                <span>{t("Send Production Brief", "填写在线需求简报", "Verstuur Briefing")}</span>
                <ArrowRight size={14} />
              </button>
            </MagneticWrapper>

            <Link
              to="/rates"
              className="inline-flex items-center gap-2 px-5 py-3.5 bg-white/5 hover:bg-white/15 border border-white/15 text-[#F2F0EA] font-mono text-xs uppercase tracking-widest transition-colors"
            >
              <span>{t("Rates & Playbooks", "透明报价表与手册", "Tarieven & Draaiboeken")}</span>
            </Link>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#F2F0EA]/55">
            <ShieldCheck size={14} className="text-[#E54B2B]" />
            <span>
              {t(
                "KVK-nummer: 76958663 · Official 21% BTW Invoice",
                "KVK 商会注册号：76958663 · 荷兰正规 21% BTW 发票",
                "KVK-nummer: 76958663 · Officiële 21% BTW Factuur"
              )}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Footer ---

const Footer = ({ onOpenContact }: { onOpenContact?: () => void }) => {
  const { t } = useLanguage();
  const { realm, hostRealm } = useDomainRealm();
  const homePath = getRealmHomePath(realm, hostRealm);
  const isDarkStudio = realm === "studio";

  const headingCls = isDarkStudio ? "text-white" : "text-[#141413]";
  const accentCls = isDarkStudio ? "text-[#E54B2B]" : "text-[#D94E28]";
  const hoverAccentCls = isDarkStudio ? "hover:text-[#E54B2B]" : "hover:text-[#D94E28]";
  const mutedBodyCls = isDarkStudio ? "text-[#F2F0EA]/65" : "text-[#141413]/70";
  const linkValueCls = isDarkStudio ? "text-[#F2F0EA]" : "text-[#141413]";
  const borderCls = isDarkStudio ? "border-white/10" : "border-[#141413]/12";

  return (
    <footer
      className={cn(
        "py-16 px-6 md:px-12 border-t",
        isDarkStudio
          ? "bg-[#0B0B0A] text-[#F2F0EA]/70 border-white/10"
          : "bg-[#ECE8DF] text-[#141413]/75 border-[#141413]/12"
      )}
    >
      <EditorialBlock className="max-w-7xl mx-auto">
        <div className={cn("grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b", borderCls)}>
          
          <div className="md:col-span-5">
            <span
              className={cn(
                "text-2xl tracking-widest uppercase block mb-3",
                isDarkStudio ? "font-display font-semibold text-white" : "font-serif text-[#141413]"
              )}
            >
              YEAH
            </span>
            <p className={cn("text-xs font-mono uppercase tracking-[0.2em] mb-6", accentCls)}>
              {realm === "advisory"
                ? t("Corporate & Regulatory Advisory · Amsterdam", "荷兰企业落地与合规咨询 · 阿姆斯特丹", "Zakelijk & Juridisch Advies · Amsterdam")
                : realm === "tech"
                ? t("Technology & Cloud Engineering · Amsterdam", "软件研发与企业技术工程 · 阿姆斯特丹", "Technologie & Softwareontwikkeling · Amsterdam")
                : realm === "wedding"
                ? t("Wedding Cinema & Photography · Amsterdam & Europe", "阿姆斯特丹与欧洲目的地婚礼电影", "Trouwfilms & Bruidsfotografie · Amsterdam")
                : t("Commercial Video Production Studio · Amsterdam", "阿姆斯特丹商业影视制片工作室 · 荷兰", "Commerciële Videoproductie Studio · Amsterdam")}
            </p>
            <p className={cn("text-xs leading-relaxed max-w-sm font-light mb-4", mutedBodyCls)}>
              {realm === "advisory"
                ? t(
                    "Amsterdam corporate advisory assisting international firms with Dutch Branch Office (Bijkantoor) & BV formation, IND Kennismigrant visas (~21 days), and EU New Energy Battery / EPR compliance.",
                    "立足阿姆斯特丹的企业落地顾问团队，为出海企业提供荷兰分公司 (Bijkantoor) 与 BV 设立、IND 高技术移民工签派遣及欧盟新能源电池 / EPR 合规办理。",
                    "Adviesbureau in Amsterdam voor bijkantoor- en BV-oprichting, IND Kennismigrant-visums en EU-batterij- & EPR-compliance."
                  )
                : realm === "tech"
                ? t(
                    "Amsterdam software engineering practice developing DriveViewer iOS (Apple App Store) alongside GDPR-compliant multi-region European cloud systems and Dutch Customs EDI ERP platforms.",
                    "阿姆斯特丹软件研发工程团队，独立运营 DriveViewer iOS 应用（App Store 已上线），并交付 GDPR 欧洲云架构与荷兰海关报关 EDI 系统。",
                    "Software-engineering in Amsterdam: ontwikkelaar van DriveViewer iOS, GDPR-conforme Europese cloudarchitecturen en Douane EDI ERP."
                  )
                : realm === "wedding"
                ? t(
                    "Bilingual (EN / ZH / NL) editorial wedding photography, 4K cinema films, and medium-format analog coverage across Amsterdam canals, Dutch castles, Paris, and the Swiss Alps.",
                    "中/英/荷三语目的地婚礼摄影与 4K 电影制作团队，覆盖阿姆斯特丹运河、荷兰古堡、巴黎、瑞士雪山及全欧各地。",
                    "Tweetalige bruidsfotografie en 4K trouwfilms in Amsterdam, bij Nederlandse kastelen en door heel Europa."
                  )
                : t(
                    "Amsterdam-based commercial film studio producing brand commercials, Amsterdam RAI exhibition aftermovies, B2B executive interviews, and social campaigns across the Netherlands and Europe.",
                    "立足荷兰阿姆斯特丹的商业影视制片工作室，提供企业商业广告、阿姆斯特丹 RAI 展会回顾片、欧洲高管专访及品牌短视频全流程制作服务。",
                    "Videoproductiestudio in Amsterdam voor merkfilms, RAI Amsterdam beurs-aftermovies, B2B klantinterviews en social media campagnes door heel Europa."
                  )}
            </p>
            <p className={cn("text-xs font-mono", isDarkStudio ? "text-[#F2F0EA]/75" : "text-[#141413]/80")}>
              KVK-nummer: 76958663
            </p>
          </div>

          <div className="md:col-span-4">
            <span className={cn("text-xs font-mono uppercase tracking-widest block mb-4 font-medium", headingCls)}>
              {realm === "advisory"
                ? t("Advisory Dossiers & Guides", "企业咨询专项与指南", "Advies & Gidsen")
                : realm === "tech"
                ? t("Systems & Engineering", "技术产品与系统", "Systemen & Documentatie")
                : realm === "wedding"
                ? t("Collections & Destinations", "婚礼套系与拍摄地", "Pakketten & Locaties")
                : t("Studio & Rate Cards", "视频制片业务与报价指南", "Studio & Tarieven")}
            </span>
            <ul className={cn("space-y-2 text-xs font-mono", mutedBodyCls)}>
              {realm === "advisory" ? (
                <>
                  <li>
                    <Link to={homePath} className={cn(hoverAccentCls, "transition-colors")}>
                      {t("Corporate Advisory Overview", "荷兰企业咨询服务总览", "Overzicht Bedrijfsadvies")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/dutch-branch-office-formation" className={cn(hoverAccentCls, "transition-colors")}>
                      {t("Dutch Branch Office & BV Setup Guide", "荷兰开分公司与 BV 设立全指南", "Gids Bijkantoor & BV Oprichting")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/dutch-epr-packaging-weee-compliance" className={cn(hoverAccentCls, "transition-colors")}>
                      {t("EU New Energy Battery & EPR Compliance", "欧盟新能源电池与荷兰 EPR 合规", "EU Batterij & EPR Compliance")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/netherlands-personnel-dispatch-kennismigrant" className={cn(hoverAccentCls, "transition-colors")}>
                      {t("IND Kennismigrant Visas & EOR Dispatch", "高技术移民工签与合规派遣指南", "Kennismigrant & EOR Gids")}
                    </Link>
                  </li>
                </>
              ) : realm === "tech" ? (
                <>
                  <li>
                    <Link to={homePath} className={cn(hoverAccentCls, "transition-colors")}>
                      {t("Technology & Enterprise Systems", "企业软件与技术架构总览", "Technologie & Systemen")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/driveviewer-ios-enterprise-software-amsterdam" className={cn(hoverAccentCls, "transition-colors")}>
                      {t("DriveViewer iOS & GDPR Cloud Dossier", "DriveViewer iOS 与 GDPR 云白皮书", "DriveViewer & GDPR Cloud Dossier")}
                    </Link>
                  </li>
                </>
              ) : realm === "wedding" ? (
                <>
                  <li>
                    <Link to={homePath} className={cn(hoverAccentCls, "transition-colors")}>
                      {t("Wedding Cinema Showcase", "婚礼电影展示主页", "Trouwfilms Overzicht")}
                    </Link>
                  </li>
                  <li>
                    <a href="#collections" className={cn(hoverAccentCls, "transition-colors")}>
                      {t("Photography & Cinema Collections", "婚礼摄影与电影套系", "Trouwpakketten")}
                    </a>
                  </li>
                  <li>
                    <a href="#locations" className={cn(hoverAccentCls, "transition-colors")}>
                      {t("Castles, Canals & European Locations", "荷兰古堡与欧洲旅拍取景地", "Kastelen & Europese Locaties")}
                    </a>
                  </li>
                  <li>
                    <a href="#wedding-faq" className={cn(hoverAccentCls, "transition-colors")}>
                      {t("Wedding Planning FAQ", "备婚常见问题解答", "Veelgestelde Vragen")}
                    </a>
                  </li>
                  <li>
                    <Link to="/guides/netherlands-wedding-photography-zh" className={cn(hoverAccentCls, "transition-colors")}>
                      {t("Chinese Wedding Guide (荷兰婚礼拍摄)", "荷兰婚礼拍摄与领证全攻略 (中文)", "Chinese Bruidsgids (荷兰婚礼拍摄)")}
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link to="/rates" className={cn(hoverAccentCls, "transition-colors")}>
                      {t("Transparent Rates & Field Playbooks", "商业报价表、避坑备忘与应急指南", "Tarieven & Draaiboeken")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/services/creative-agency" className={cn(hoverAccentCls, "transition-colors")}>
                      {t("Full Commercial Film Portfolio", "全部商业视频作品案例", "Volledig Videoportfolio")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/videoproductie-amsterdam" className={cn(hoverAccentCls, "transition-colors")}>
                      {t("Videoproductie Amsterdam (NL Rates)", "阿姆斯特丹视频拍摄报价页 (NL)", "Videoproductie Amsterdam Tarieven")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/video-production-amsterdam" className={cn(hoverAccentCls, "transition-colors")}>
                      {t("Commercial Video Production Guide (EN)", "商业视频制片全指南 (EN)", "Video Production Guide (EN)")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/netherlands-video-production-zh" className={cn(hoverAccentCls, "transition-colors")}>
                      {t("Netherlands Production Guide (中文)", "荷兰影视与展会拍摄实操指南 (中文)", "Nederland Productiegids (ZH)")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/europe-usa-video-production" className={cn(hoverAccentCls, "transition-colors")}>
                      {t("Pan-Europe & USA Filming Crew (CH/FR/UK/HU/US)", "全欧洲与美国拍摄指南 (瑞士/法/英/匈/美)", "Europa & VS Videoproductie Gids")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/china-film-production-fixer" className={cn(hoverAccentCls, "transition-colors")}>
                      {t("Filming in China · EU/US Fixer & Associations", "欧美团队来华拍摄协拍 · 影视协会合作", "Filmen in China · Crew & Verenigingen")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/crowdfunding-b2b-video-europe-china" className={cn(hoverAccentCls, "transition-colors")}>
                      {t("Kickstarter Hardware & China–EU B2B Films", "Kickstarter 众筹 & 中欧双端背书片", "Kickstarter & China–EU B2B Video")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/executive-ip-microdrama-europe-production" className={cn(hoverAccentCls, "transition-colors")}>
                      {t("Executive Travel IP & EU Micro-Drama Co-Prod", "高管赴欧IP包 & 海外微短剧欧洲承制", "Executive IP & Micro-Drama Europa")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/wedding-photography-amsterdam" className={cn(hoverAccentCls, "transition-colors")}>
                      {t("Destination Wedding Films Archive", "欧洲目的地婚礼电影专档", "Trouwfilms & Bruidsfotografie")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/netherlands-wedding-photography-zh" className={cn(hoverAccentCls, "transition-colors")}>
                      {t("Netherlands Wedding Guide (荷兰婚礼拍摄)", "荷兰婚礼拍摄与领证攻略 (中文)", "Nederlandse Bruiloftsgids (荷兰婚礼拍摄)")}
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div className="md:col-span-3">
            <span className={cn("text-xs font-mono uppercase tracking-widest block mb-4 font-medium", headingCls)}>
              {t("Direct Contact", "直接联系", "Direct Contact")}
            </span>
            <div className={cn("space-y-2 text-xs font-mono", isDarkStudio ? "text-[#F2F0EA]/75" : "text-[#141413]/75")}>
              <p>{t("Amsterdam, The Netherlands", "荷兰阿姆斯特丹", "Amsterdam, Nederland")}</p>
              <p>
                {t("Email (Preferred):", "优先邮箱:", "E-mail:")}{" "}
                <a
                  href="mailto:info@yeah-amsterdam.nl"
                  className={cn(linkValueCls, "font-medium", hoverAccentCls, "underline underline-offset-4 select-all transition-colors")}
                >
                  info@yeah-amsterdam.nl
                </a>
              </p>
              <p>
                WhatsApp:{" "}
                <a
                  href="https://wa.me/31613939949"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(linkValueCls, hoverAccentCls, "underline underline-offset-4 transition-colors")}
                >
                  +31 06 13939949
                </a>
              </p>
              <p>{t("WeChat:", "微信:", "WeChat:")} <span className={cn(linkValueCls, "select-all")}>yyx9534</span></p>
              {onOpenContact && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenContact()}
                    className={cn("text-xs underline underline-offset-4 cursor-pointer transition-colors", accentCls, isDarkStudio ? "hover:text-white" : "hover:text-[#141413]")}
                  >
                    {t("Send Online Brief →", "提交在线需求 →", "Stuur Online Briefing →")}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quiet Archived Links Shown Only on Main Studio Domain for SEO Continuity */}
        {realm === "studio" && (
          <div className={cn("py-6 border-b flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono", isDarkStudio ? "border-white/10 text-[#F2F0EA]/50" : "border-[#141413]/10 text-[#141413]/55")}>
            <span className="uppercase tracking-wider">
              {t("Sister Corporate & Tech Advisory:", "关联企业合规与技术子页：", "Overige Zakelijke Divisies:")}
            </span>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <Link to="/services/business-consulting" className={cn(hoverAccentCls, "transition-colors")}>
                {t("Dutch Corporate Consulting", "荷兰企业落地咨询", "Bedrijfsadvies NL")}
              </Link>
              <Link to="/guides/dutch-branch-office-formation" className={cn(hoverAccentCls, "transition-colors")}>
                {t("Branch Office & BV", "荷兰分公司设立", "Bijkantoor & BV")}
              </Link>
              <Link to="/guides/dutch-epr-packaging-weee-compliance" className={cn(hoverAccentCls, "transition-colors")}>
                {t("Battery & EPR Compliance", "EPR 包装与电池合规", "Batterij & EPR Compliance")}
              </Link>
              <Link to="/guides/netherlands-personnel-dispatch-kennismigrant" className={cn(hoverAccentCls, "transition-colors")}>
                {t("IND Kennismigrant", "高技术移民派遣", "Kennismigrant Visum")}
              </Link>
              <Link to="/services/custom-it-services" className={cn(hoverAccentCls, "transition-colors")}>
                {t("Enterprise IT & DriveViewer", "企业技术与 DriveViewer", "IT & DriveViewer")}
              </Link>
            </div>
          </div>
        )}

        <div className={cn("pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-mono uppercase tracking-widest", isDarkStudio ? "text-[#F2F0EA]/50" : "text-[#141413]/55")}>
          <div>
            © {new Date().getFullYear()} YEAH Agency Amsterdam · Amsterdam, Noord-Holland (Ring A10 Studio Hub).
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <span>KVK-nummer: 76958663</span>
            <span>{t("Official 21% BTW Invoice (VAT ID on Proposal)", "21% BTW 增值税发票（报价单及发票列明税号）", "Officiële 21% BTW Factuur (BTW-ID op Factuur)")}</span>
            <Link to="/privacy-policy" className={cn(isDarkStudio ? "text-[#F2F0EA]/70" : "text-[#141413]/75", hoverAccentCls, "underline underline-offset-4 transition-colors")}>
              {t("Privacy Policy (GDPR / AVG)", "隐私政策 (GDPR)", "Privacyverklaring (AVG)")}
            </Link>
            <Link to="/terms" className={cn(isDarkStudio ? "text-[#F2F0EA]/70" : "text-[#141413]/75", hoverAccentCls, "underline underline-offset-4 transition-colors")}>
              {t("Terms & Conditions", "商业拍摄条款", "Algemene Voorwaarden")}
            </Link>
          </div>
        </div>
      </EditorialBlock>
    </footer>
  );
};

// --- Subpage FAQ Component ---

const SubpageFAQSection = ({ service }: { service: ServiceDefinition }) => {
  const { lang, t } = useLanguage();
  const { realm } = useDomainRealm();
  const isDark = realm === "studio";
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!service.faqs || service.faqs.length === 0) return null;

  return (
    <div className={cn("py-20 border-b", isDark ? "border-white/10" : "border-[#141413]/12")}>
      <div className="max-w-2xl mb-12">
        <div className={cn("inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest mb-3", isDark ? "text-[#E54B2B]" : "text-[#D94E28]")}>
          <HelpCircle size={12} />
          <span>{t("Practice Guide & FAQ", "业务指南与常见问题", "Praktijkgids & Veelgestelde Vragen")}</span>
        </div>
        <h2 className={cn("text-3xl md:text-4xl", isDark ? "font-display font-semibold tracking-tight text-white" : "font-serif text-[#141413]")}>
          {t("Frequently Answered Questions", "客户常见问题解答", "Veelgestelde Vragen")}
        </h2>
        <p className={cn("text-xs font-mono uppercase tracking-wider mt-2", isDark ? "text-[#F2F0EA]/55" : "text-[#141413]/55")}>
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
              className={cn(
                "border transition-all overflow-hidden",
                isDark ? "bg-[#131311] border-white/12" : "bg-white border-[#141413]/12"
              )}
            >
              <button 
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 group cursor-pointer"
              >
                <span
                  className={cn(
                    "text-base transition-colors",
                    isDark
                      ? "font-display font-medium text-white group-hover:text-[#E54B2B]"
                      : "font-serif text-[#141413] group-hover:text-[#D94E28]"
                  )}
                >
                  {faq.q}
                </span>
                <ChevronDown 
                  size={16} 
                  className={cn(
                    "transition-transform shrink-0",
                    isDark ? "text-[#F2F0EA]/50" : "text-[#141413]/50",
                    isOpen && (isDark ? "rotate-180 text-[#E54B2B]" : "rotate-180 text-[#D94E28]")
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
                    <p
                      className={cn(
                        "px-6 pb-6 text-sm font-light leading-relaxed border-t pt-4",
                        isDark ? "text-[#F2F0EA]/75 border-white/10" : "text-[#141413]/75 border-[#141413]/8"
                      )}
                    >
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
  const { realm, isIsolated } = useDomainRealm();
  const isDark = realm === "studio";
  const accentText = isDark ? "text-[#E54B2B]" : "text-[#D94E28]";
  const borderCls = isDark ? "border-white/10" : "border-[#141413]/12";
  const surfaceCls = isDark ? "bg-[#131311] border border-white/12" : "bg-white border border-[#141413]/12";
  const id = defaultId || params.id;
  const [activeVideoCase, setActiveVideoCase] = useState<CaseStudy | null>(null);
  const [activeVideoFrame, setActiveVideoFrame] = useState<number>(0);
  const [eprChecked, setEprChecked] = useState<Record<string, boolean>>({});

  const rawService = SERVICES.find((s) => s.id === id);
  const service = rawService ? getLocalizedService(rawService, lang) : undefined;

  useEffect(() => {
    setActiveVideoCase(null);
    setActiveVideoFrame(0);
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

  const playableCases = relatedCases.filter((c) =>
    Boolean(c.embedUrl || c.galleryImages?.length)
  );
  const otherLocalizedServices = SERVICES.filter((s) => s.id !== id).map((s) => getLocalizedService(s, lang));

  return (
    <div
      className={cn(
        "pt-32 pb-28 px-6 md:px-12 min-h-screen",
        isDark ? "bg-[#0B0B0A] text-[#F2F0EA]" : "bg-[#F6F4EF] text-[#141413]"
      )}
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Navigation Breadcrumb (Standalone realms keep focus without linking out) */}
        <EditorialBlock className="mb-10 flex items-center justify-between">
          {isIsolated ? (
            <div className={cn("text-xs font-mono uppercase tracking-widest", isDark ? "text-[#F2F0EA]/55" : "text-[#141413]/55")}>
              Amsterdam, The Netherlands · Est. 2020
            </div>
          ) : (
            <Link 
              to="/" 
              className={cn(
                "inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest transition-colors",
                isDark ? "text-[#F2F0EA]/60 hover:text-[#E54B2B]" : "text-[#141413]/60 hover:text-[#D94E28]"
              )}
            >
              <ArrowLeft size={14} /> {t("Back to Studio Home", "返回影视工作室首页", "Terug naar Studio")}
            </Link>
          )}
          <div className={cn("text-xs font-mono uppercase tracking-widest tabular-nums", isDark ? "text-[#F2F0EA]/50" : "text-[#141413]/50")}>
            KVK-nummer: 76958663
          </div>
        </EditorialBlock>

        {/* Subpage Hero */}
        <EditorialBlock delay={0.05} className={cn("pb-16 border-b", borderCls)}>
          <div className={cn("text-[11px] font-mono uppercase tracking-[0.28em] mb-5", accentText)}>
            {service.badge}
          </div>

          <h1
            className={cn(
              "text-4xl sm:text-6xl md:text-7xl mb-6 leading-tight max-w-4xl text-balance",
              isDark ? "font-display font-semibold tracking-tight text-white" : "font-serif text-[#141413]"
            )}
          >
            {service.title}
          </h1>

          {service.subBrand && (
            <p className={cn("text-sm md:text-base font-mono uppercase tracking-widest mb-6", isDark ? "text-[#F2F0EA]/55" : "text-[#141413]/55")}>
              {service.subBrand}
            </p>
          )}

          <p className={cn("text-lg md:text-2xl font-light max-w-3xl leading-relaxed mb-10", isDark ? "text-[#F2F0EA]/80" : "text-[#141413]/80")}>
            {service.tagline}
          </p>

          <div className={cn("grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 border-t items-start", borderCls)}>
            <div className="lg:col-span-8">
              <p className={cn("text-base font-light leading-relaxed", isDark ? "text-[#F2F0EA]/75" : "text-[#141413]/75")}>
                {service.longOverview}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <a
                href={`mailto:info@yeah-amsterdam.nl?subject=${encodeURIComponent(`Inquiry: ${rawService.title}`)}`}
                className={cn(
                  "w-full inline-flex items-center justify-center gap-2 py-4 px-6 font-mono text-xs uppercase tracking-widest transition-colors select-all font-medium",
                  isDark
                    ? "bg-[#E54B2B] hover:bg-white text-white hover:text-[#0B0B0A]"
                    : "bg-[#141413] text-[#F6F4EF] hover:bg-[#D94E28] hover:text-white"
                )}
              >
                <Mail size={13} />
                <span>info@yeah-amsterdam.nl</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenContact?.(service.id, t(`Inquiry for ${service.title}`, `咨询：${service.title}`, `Aanvraag voor ${service.title}`))}
                className={cn(
                  "w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 font-mono text-xs uppercase tracking-widest border transition-colors font-medium cursor-pointer",
                  isDark
                    ? "bg-[#131311] hover:bg-white/10 text-[#F2F0EA] border-white/15"
                    : "bg-white hover:bg-[#ECE8DF] text-[#141413] border-[#D94E28]/35"
                )}
              >
                {t("Inquire With Practice Partners", "联系该板块合伙人", "Neem Contact Op met Partners")} <ArrowRight size={14} />
              </button>
              <a
                href={`https://wa.me/31613939949?text=${encodeURIComponent(`Hello YEAH Agency Amsterdam, I have an inquiry regarding ${rawService.title}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 font-mono text-xs uppercase tracking-wider border transition-colors",
                  isDark
                    ? "bg-[#131311] hover:bg-white/10 text-[#F2F0EA] border-white/15"
                    : "bg-white hover:bg-[#ECE8DF] text-[#141413] border-[#141413]/15"
                )}
              >
                <MessageCircle size={13} className={accentText} />
                <span>WhatsApp +31 06 13939949</span>
              </a>
              {service.externalUrl && (
                <a 
                  href={service.externalUrl.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 font-mono text-xs uppercase tracking-wider border transition-colors",
                    isDark
                      ? "bg-[#131311] hover:bg-white/10 text-[#F2F0EA] border-white/15"
                      : "bg-white hover:bg-[#ECE8DF] text-[#141413] border-[#141413]/15"
                  )}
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
                  className={cn(
                    "w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 font-mono text-xs uppercase tracking-wider border transition-all font-medium",
                    isDark
                      ? "bg-[#E54B2B]/15 hover:bg-[#E54B2B] text-[#E54B2B] hover:text-white border-[#E54B2B]/35"
                      : "bg-[#D94E28]/10 hover:bg-[#D94E28] text-[#D94E28] hover:text-white border-[#D94E28]/30"
                  )}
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
          className={cn("py-12 border-b grid grid-cols-1 sm:grid-cols-3 gap-8", borderCls)}
        >
          {service.metrics.map((m, idx) => (
            <motion.div
              key={idx}
              variants={editorialCardVariants}
              className={cn("border p-6", isDark ? "bg-[#131311] border-white/10" : "bg-white border-[#141413]/10")}
            >
              <span className={cn("text-3xl md:text-4xl block mb-1 tabular-nums", isDark ? "font-display font-semibold text-white" : "font-serif text-[#141413]")}>
                {m.value}
              </span>
              <span className={cn("text-xs font-mono uppercase tracking-wider block", isDark ? "text-[#F2F0EA]/55" : "text-[#141413]/55")}>
                {m.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Corporate & EPR Pre-Check + Contrarian BV vs Branch Advice (For Practice 02) */}
        {service.id === "business-consulting" && (
          <EditorialBlock className="py-16 border-b border-[#141413]/12">
            <div className="mb-8">
              <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#D94E28] block mb-2">
                {t(
                  "Objective Compliance Self-Check · Know When NOT to Overspend",
                  "出海合规自查表 & 「什么情况先别花钱」避坑对照",
                  "Objectieve Zelfcheck · Voorkom Onnodige Kosten"
                )}
              </span>
              <h2 className="text-2xl md:text-4xl font-serif text-[#141413]">
                {t(
                  "Dutch EPR Pre-Sale Checklist & Branch Office vs. BV Reality Check",
                  "《在荷兰卖带电/包装产品前 4 项自查》与《何时先别急着注册 BV》",
                  "4-Punten EPR Zelfcheck & Bijkantoor vs. BV Keuzehulp"
                )}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Interactive 4-Item Pre-Sale EPR Checklist */}
              <div className="lg:col-span-6 bg-white border border-[#141413]/15 p-7 space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#141413]/10">
                  <h3 className="text-xl font-serif text-[#141413]">
                    {t(
                      "Check These 4 Items Before Selling in NL",
                      "在荷兰销售带电/带包装产品前先勾选这 4 项",
                      "Vink Deze 4 Punten Af Voor U in NL Verkoopt"
                    )}
                  </h3>
                  <span className="text-[11px] font-mono text-[#D94E28] tabular-nums shrink-0">
                    {Object.values(eprChecked).filter(Boolean).length} / 4
                  </span>
                </div>
                <div className="space-y-3">
                  {[
                    {
                      id: "pkg",
                      title: t("01 · Regular Packaging ≤ 50,000 kg/yr? (Verpact Exemption)", "01 · 年普通包装重是否低于 50,000 公斤？（可能免缴垃圾费）", "01 · Minder dan 50.000 kg verpakkingen p/j? (Verpact)"),
                      note: t(
                        "If total non-SUP cardboard/plastic weight is ≤ 50t/yr, you are exempt from Verpact per-kg tariff fees—don't pay unnecessary packaging retainers unless shipping Single-Use Plastics (SUP).",
                        "如果全年出口荷兰的普通纸箱/缠绕膜总重不超过 5 万公斤，可免缴常规包装回收年费，不必花冤枉钱；但若含一次性塑料（SUP），从第 1 件起必须申报。",
                        "Onder 50.000 kg p/j bent u vrijgesteld van de afvalbeheerbijdrage, behalve bij eenmalige kunststoffen (SUP)."
                      ),
                    },
                    {
                      id: "weee",
                      title: t("02 · Any Electronics, Cables or LEDs? (Stichting OPEN)", "02 · 是否含电子器件、充电器、灯具？（WEEE 零豁免）", "02 · Elektronica, kabels of LED's? (Stichting OPEN)"),
                      note: t(
                        "WEEE applies from unit #1 sold on Amazon/Bol.com or B2B. Without a Dutch legal entity, EU law mandates a Dutch Authorized Representative.",
                        "带插头或电路板的产品在荷兰没有最低免征额，从第 1 台起就必须登记 Nationaal (W)EEE Register；非荷兰公司须指定荷兰授权代表（AR）。",
                        "Verplicht vanaf het allereerste product; zonder NL-entiteit is een gevolmachtigde vereist."
                      ),
                    },
                    {
                      id: "bat",
                      title: t("03 · Lithium Batteries / EV / ESS? (EU 2023/1542 & Stibat)", "03 · 是否含锂电池、电摩电池或储能？（欧盟新电池法）", "03 · Lithium-accu's of opslag? (EU 2023/1542 & Stibat)"),
                      note: t(
                        "Separate from WEEE: lithium-ion packs, e-bike batteries, and solar storage require Stibat registration, AR appointment, and EU Battery Passport readiness.",
                        "电池与整机 WEEE 分开监管：含锂电池、电动滑板车/自行车电池及工商业储能必须单独对接 Stibat 备案、指定欧盟授权代表并准备电池护照数据。",
                        "Staat los van WEEE: vereist registratie bij Stibat, een Authorized Representative en Batterijpaspoort-voorbereiding."
                      ),
                    },
                    {
                      id: "customs",
                      title: t("04 · Direct Rotterdam/Schiphol Clearance? (EORI + Art. 23)", "04 · 是否自己包税清关？（决定需不需要申请 Article 23）", "04 · Directe douane-inklaring via Rotterdam/Schiphol?"),
                      note: t(
                        "Only need Dutch Article 23 import-VAT deferment if acting as Importer of Record via NL ports; if 100% platform-fulfilled via existing EU distributor, skip unnecessary customs filings.",
                        "只有贵司自己做进口商（IOR）从鹿特丹/史基浦清关才需要办理 EORI 与 Article 23 递延免垫付 21% 增值税；若全权交由欧洲总代清关，这一步可暂缓省钱。",
                        "Alleen nodig als u zelf als Importer of Record inklaringen verzorgt."
                      ),
                    },
                  ].map((item) => {
                    const checked = Boolean(eprChecked[item.id]);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setEprChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                        className={`w-full text-left p-4 border transition-colors flex items-start gap-3 cursor-pointer ${
                          checked
                            ? "bg-[#F6F4EF] border-[#D94E28]/50"
                            : "bg-[#F6F4EF]/50 border-[#141413]/12 hover:border-[#141413]/35"
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-4 h-4 border flex items-center justify-center shrink-0 transition-colors ${
                            checked ? "bg-[#D94E28] border-[#D94E28] text-white" : "bg-white border-[#141413]/30"
                          }`}
                        >
                          {checked && <Check size={11} />}
                        </span>
                        <div>
                          <div className="text-xs font-mono font-medium text-[#141413] mb-1">{item.title}</div>
                          <p className="text-xs text-[#141413]/75 font-light leading-relaxed">{item.note}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Objective Contrarian Advice: Branch Office vs BV */}
              <div className="lg:col-span-6 bg-[#161514] text-[#F6F4EF] border border-[#141413] p-7 space-y-5">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] block mb-1.5">
                    {t("Honest Advisory Benchmark", "不兜售多余架构的实话参考", "Eerlijk Structuuradvies")}
                  </span>
                  <h3 className="text-xl md:text-2xl font-serif text-white">
                    {t(
                      "When NOT to Rush Into a Dutch BV (Start With a Branch Office Instead)",
                      "什么情况下千万别急着注册独立 BV，先开荷兰分公司（Bijkantoor）更省钱？",
                      "Wanneer NIET Meteen een BV Oprichten (Start Met een Bijkantoor)"
                    )}
                  </h3>
                </div>

                <div className="space-y-3 text-xs font-light leading-relaxed text-[#F6F4EF]/85">
                  <div className="p-4 bg-white/[0.04] border border-white/12">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#D94E28] mb-1">
                      {t("Save €2,500–€5,000+ Year 1 · Open a Branch Office First If:", "这 3 种情况先开 Bijkantoor 分公司，首年直接省下 €2,500–€5,000+：", "Bespaar €2.500–€5.000+ in Jaar 1 · Kies Eerst Voor een Bijkantoor Als:")}
                    </div>
                    <p>
                      {t(
                        "Your Year-1 goal in Europe is market validation, trade show presence, after-sales showroom, or hiring 1–3 engineers/sales reps via EOR dispatch. A Branch requires €0 notary formation deed, €0 share-capital deposit, and gets a real 8-digit KvK + BTW + EORI number in 2–4 weeks.",
                        "如果您进入欧洲第一年只是设立展厅/售后联络点、挂靠海外仓联络、或先派驻 1–3 名中国销售/技术工程师（可配合我方第三方 EOR 21 天下签），先开分公司完全免除荷兰公证处立契费、免实缴资本金，2–4 周就能拿齐 KvK 号 + BTW + EORI。",
                        "Ideaal als u in jaar 1 eerst de markt test, een showroom opent of 1–3 specialisten via EOR uitzendt: €0 notariskosten en binnen 2–4 weken KvK + BTW geregeld."
                      )}
                    </p>
                  </div>

                  <div className="p-4 bg-white/[0.04] border border-white/12">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-white mb-1">
                      {t("Upgrade to an Independent Dutch BV Only When:", "只有遇到这 3 种硬需求，才建议直接上独立 BV 子公司：", "Kies Wel Direct Voor een BV Als:")}
                    </div>
                    <p>
                      {t(
                        "(1) Signing large European liability contracts where you must legally firewall the Chinese/US parent company; (2) Participating in tenders requiring a standalone Dutch legal entity; or (3) Building long-term independent IND Recognized Sponsor status under your own entity.",
                        "① 在欧洲独立签署大额商业合同，必须在法律上与国内母公司做债务风险隔离；② 投标欧洲大客户明确要求投标方为荷兰独立法人；③ 计划未来以自己名义长期独立担保外籍员工工签并申请荷兰本地银行授信。",
                        "(1) Aansprakelijkheid volledig afschermen van het moederbedrijf; (2) Aanbestedingen die een aparte NL rechtspersoon eisen; (3) Zelfstandige IND-erkend referentschap opbouwen."
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </EditorialBlock>
        )}

        {/* Featured Spotlight (Warm Obsidian Contrast Showcase Frame) */}
        {service.featuredSpotlight && (
          <EditorialBlock className={cn("py-20 border-b", borderCls)}>
            <div className={cn("p-8 md:p-12 overflow-hidden", isDark ? "bg-[#131311] border border-white/12 text-[#F2F0EA]" : "bg-[#161514] text-[#F6F4EF]")}>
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
        <div className={cn("py-20 border-b", borderCls)}>
          <EditorialBlock className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className={cn("text-xs font-mono uppercase tracking-[0.35em] block mb-3", accentText)}>
                {t("Case History", "精选案例实录", "Caseoverzicht")}
              </span>
              <h2 className={cn("text-3xl md:text-4xl", isDark ? "font-display font-semibold tracking-tight text-white" : "font-serif text-[#141413]")}>
                {t("Documented Case Studies", "代表性案例与作品展示", "Gedocumenteerde Cases")}
              </h2>
            </div>
            <p className={cn("text-xs font-mono uppercase tracking-wider", isDark ? "text-[#F2F0EA]/55" : "text-[#141413]/55")}>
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
              <motion.div key={cs.id} variants={editorialCardVariants} className={cn("overflow-hidden flex flex-col justify-between group", surfaceCls)}>
                <div>
                  <div className={cn("relative aspect-[16/10] overflow-hidden", isDark ? "bg-[#0B0B0A]" : "bg-[#ECE8DF]")}>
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
                        <div className={cn("absolute bottom-3 right-3 z-10 backdrop-blur-md px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest flex items-center gap-1.5 transition-colors", isDark ? "bg-[#0B0B0A]/90 text-[#F2F0EA] border border-white/15 group-hover/img:bg-[#E54B2B] group-hover/img:text-white" : "bg-[#F6F4EF]/95 text-[#141413] group-hover/img:bg-[#D94E28] group-hover/img:text-white")}>
                          <FileText size={11} />
                          <span>{t("PDF Monograph ↗", "PDF 手册 ↗", "PDF Monografie ↗")}</span>
                        </div>
                      </a>
                    ) : cs.embedUrl || cs.galleryImages?.length ? (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveVideoFrame(0);
                          setActiveVideoCase(cs);
                        }}
                        data-cursor={cs.embedUrl ? "PLAY FILM ▶" : "STORYBOARD ⊞"}
                        className="block w-full h-full relative group/play cursor-pointer text-left focus:outline-none"
                        aria-label={`Open ${cs.title} in page`}
                      >
                        <img 
                          src={cs.image} 
                          alt={`${cs.title} — ${cs.clientCategory}`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover saturate-[1.06] group-hover/play:scale-105 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/80 via-[#0B0B0A]/20 to-transparent group-hover/play:from-[#0B0B0A]/60 transition-colors" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span
                            className={cn(
                              "w-14 h-14 rounded-full transition-all duration-300 shadow-[0_12px_32px_rgba(0,0,0,0.45)] flex items-center justify-center group-hover/play:scale-110",
                              isDark
                                ? "bg-[#0B0B0A]/90 border border-white/25 text-white group-hover/play:bg-[#E54B2B] group-hover/play:border-[#E54B2B]"
                                : "bg-[#F6F4EF]/95 text-[#141413] group-hover/play:bg-[#D94E28] group-hover/play:text-white"
                            )}
                          >
                            {cs.embedUrl ? (
                              <Play size={20} className="ml-0.5 fill-current" />
                            ) : (
                              <Layers size={20} />
                            )}
                          </span>
                        </div>
                        <div
                          className={cn(
                            "absolute bottom-3 right-3 z-10 backdrop-blur-md px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest flex items-center gap-1.5 transition-colors",
                            isDark
                              ? "bg-[#0B0B0A]/90 border border-white/15 text-[#F2F0EA] group-hover/play:bg-[#E54B2B] group-hover/play:border-[#E54B2B]"
                              : "bg-[#141413]/90 text-[#F6F4EF] group-hover/play:bg-[#D94E28]"
                          )}
                        >
                          {cs.embedUrl ? (
                            <>
                              <Play size={10} className="fill-current" />
                              <span>{t("Play In-Page", "页内直接播放", "Direct Afspelen")}</span>
                            </>
                          ) : (
                            <>
                              <Layers size={10} />
                              <span>
                                {lang === "zh"
                                  ? `查看 ${cs.galleryImages?.length || 0} 帧分镜`
                                  : lang === "nl"
                                  ? `Bekijk ${cs.galleryImages?.length || 0} Frames`
                                  : `View ${cs.galleryImages?.length || 0} Frames`}
                              </span>
                            </>
                          )}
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
                      <span
                        className={cn(
                          "text-[10px] font-mono uppercase tracking-widest px-3 py-1",
                          isDark
                            ? "bg-[#0B0B0A]/90 border border-white/15 text-[#F2F0EA]"
                            : "bg-[#F6F4EF]/95 text-[#141413]"
                        )}
                      >
                        {cs.tag}
                      </span>
                    </div>
                  </div>
                  {!cs.embedUrl && cs.galleryImages && cs.galleryImages.length > 0 && (
                    <div className={cn("px-4 py-2.5 border-b flex items-center gap-2 overflow-x-auto", isDark ? "bg-[#0B0B0A] border-white/10" : "bg-[#161514] border-[#141413]/12")}>
                      {cs.galleryImages.map((frame, fIdx) => (
                        <button
                          key={frame.src}
                          type="button"
                          onClick={() => {
                            setActiveVideoFrame(fIdx);
                            setActiveVideoCase(cs);
                          }}
                          className={cn(
                            "relative shrink-0 w-16 aspect-video overflow-hidden border transition-colors cursor-pointer",
                            isDark ? "border-white/20 hover:border-[#E54B2B]" : "border-white/20 hover:border-[#D94E28]"
                          )}
                          title={frame.caption || frame.label}
                        >
                          <img
                            src={frame.src}
                            alt={frame.label || `Frame ${fIdx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute bottom-0 left-0 right-0 bg-[#0B0B0A]/85 text-[8px] font-mono text-white px-1 truncate">
                            {String(fIdx + 1).padStart(2, "0")}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="p-8">
                    <span className={cn("text-[11px] font-mono uppercase tracking-wider block mb-2", accentText)}>
                      {cs.clientCategory}
                    </span>
                    <h3
                      className={cn(
                        "text-2xl mb-4",
                        isDark ? "font-display font-semibold tracking-tight text-white" : "font-serif text-[#141413] italic"
                      )}
                    >
                      {cs.title}
                    </h3>
                    <p className={cn("text-sm font-light leading-relaxed mb-6", isDark ? "text-[#F2F0EA]/75" : "text-[#141413]/75")}>
                      {cs.summary}
                    </p>

                    <div className={cn("space-y-4 pt-4 border-t text-xs", borderCls)}>
                      <div>
                        <strong className={cn("font-mono uppercase tracking-wider block mb-1", isDark ? "text-white" : "text-[#141413]")}>
                          {t("Challenge:", "项目难点：", "Uitdaging:")}
                        </strong>
                        <p className={cn("font-light", isDark ? "text-[#F2F0EA]/70" : "text-[#141413]/70")}>{cs.challenge}</p>
                      </div>
                      <div>
                        <strong className={cn("font-mono uppercase tracking-wider block mb-1", isDark ? "text-white" : "text-[#141413]")}>
                          {t("Strategic Solution:", "执行方案：", "Oplossing:")}
                        </strong>
                        <p className={cn("font-light", isDark ? "text-[#F2F0EA]/70" : "text-[#141413]/70")}>{cs.solution}</p>
                      </div>
                      <div>
                        <strong className={cn("font-mono uppercase tracking-wider block mb-2", isDark ? "text-white" : "text-[#141413]")}>
                          {t("Key Scope & Deliverables:", "核心交付内容：", "Scope & Oplevering:")}
                        </strong>
                        <ul className={cn("space-y-1", isDark ? "text-[#F2F0EA]/70" : "text-[#141413]/70")}>
                          {cs.deliverables.map((d, dIdx) => (
                            <li key={dIdx} className="flex items-start gap-2">
                              <span className={accentText}>•</span>
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      {cs.seoKeywords && cs.seoKeywords.length > 0 && (
                        <div className={cn("pt-3 border-t", isDark ? "border-white/10" : "border-[#141413]/8")}>
                          <strong className={cn("font-mono text-[10px] uppercase tracking-wider block mb-1", isDark ? "text-[#F2F0EA]/55" : "text-[#141413]/60")}>
                            {t("Specialty & Regional Focus:", "领域与地域覆盖：", "Specialisatie & Regio:")}
                          </strong>
                          <p className={cn("text-[11px] font-light leading-relaxed", isDark ? "text-[#F2F0EA]/60" : "text-[#141413]/65")}>
                            {cs.seoKeywords.join(" · ")}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-8 pt-0 space-y-4">
                  <div className={cn("p-4 border", isDark ? "bg-[#0B0B0A] border-white/10" : "bg-[#F6F4EF] border-[#141413]/10 rounded-sm")}>
                    <span className={cn("text-[10px] font-mono uppercase tracking-widest flex items-center gap-1.5 mb-1", accentText)}>
                      <CheckCircle2 size={12} /> {t("Results & Measured Impact", "最终成果与量化表现", "Resultaat & Impact")}
                    </span>
                    <p className={cn("text-xs font-light", isDark ? "text-[#F2F0EA]/80" : "text-[#141413]/80")}>{cs.outcome}</p>
                  </div>

                  {(cs.embedUrl || cs.galleryImages?.length || cs.externalLink) && (
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {(cs.embedUrl || cs.galleryImages?.length) && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveVideoFrame(0);
                            setActiveVideoCase(cs);
                          }}
                          className={cn(
                            "inline-flex items-center justify-center gap-2 px-5 py-3 font-mono text-xs uppercase tracking-wider transition-colors font-medium cursor-pointer",
                            isDark
                              ? "bg-[#E54B2B] text-white hover:bg-white hover:text-[#0B0B0A]"
                              : "bg-[#141413] text-[#F6F4EF] hover:bg-[#D94E28] hover:text-white"
                          )}
                        >
                          {cs.embedUrl ? (
                            <>
                              <Play size={12} className="fill-current" />
                              <span>{t("Play Film / Showcase", "在线播放短片", "Bekijk Film")}</span>
                            </>
                          ) : (
                            <>
                              <Layers size={12} />
                              <span>{t("Inspect Storyboard Frames", "查看 AI 分镜长图", "Bekijk Storyboard")}</span>
                            </>
                          )}
                        </button>
                      )}

                      {cs.externalLink && (
                        <a
                          href={cs.externalLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            "inline-flex items-center gap-2 text-xs font-mono transition-colors uppercase tracking-wider py-2",
                            isDark ? "text-[#F2F0EA]/75 hover:text-[#E54B2B]" : "text-[#141413]/75 hover:text-[#D94E28]"
                          )}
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
                      className={cn(
                        "inline-flex items-center justify-center gap-2 w-full py-3 px-4 font-mono text-xs uppercase tracking-wider transition-colors font-medium",
                        isDark
                          ? "bg-[#E54B2B] text-white hover:bg-white hover:text-[#0B0B0A]"
                          : "bg-[#141413] text-[#F6F4EF] hover:bg-[#D94E28] hover:text-white"
                      )}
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
          <div className={cn("py-20 border-b", borderCls)}>
            <EditorialBlock className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
              <div className="max-w-2xl">
                <span className={cn("text-xs font-mono uppercase tracking-[0.35em] block mb-3", accentText)}>
                  {service.rateCard.eyebrow}
                </span>
                <h2 className={cn("text-3xl md:text-4xl mb-3", isDark ? "font-display font-semibold tracking-tight text-white" : "font-serif text-[#141413]")}>
                  {service.rateCard.title}
                </h2>
                <p className={cn("text-sm font-light leading-relaxed", isDark ? "text-[#F2F0EA]/75" : "text-[#141413]/75")}>
                  {service.rateCard.subtitle}
                </p>
              </div>
              <div
                className={cn(
                  "px-4 py-2.5 border text-[11px] font-mono uppercase tracking-wider shrink-0",
                  isDark ? "bg-[#131311] border-white/15 text-[#F2F0EA]" : "bg-[#ECE8DF] border-[#141413]/15 text-[#141413]"
                )}
              >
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
                  className={cn(
                    "transition-colors p-7 flex flex-col justify-between gap-6",
                    surfaceCls,
                    isDark ? "hover:border-[#E54B2B]/70" : "hover:border-[#D94E28]/60"
                  )}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <span className={cn("text-xs font-mono uppercase tracking-wider", accentText)}>
                        0{idx + 1} · {t("Project Package", "项目制套餐", "Projectpakket")}
                      </span>
                      <span className={cn("text-[10px] font-mono uppercase tracking-wider", isDark ? "text-[#F2F0EA]/55" : "text-[#141413]/55")}>
                        {tier.vatNote}
                      </span>
                    </div>
                    <h3 className={cn("text-xl mb-3", isDark ? "font-display font-semibold text-white" : "font-serif text-[#141413]")}>
                      {tier.category}
                    </h3>
                    <div className={cn("text-2xl md:text-3xl tabular-nums mb-4", isDark ? "font-display font-semibold text-[#E54B2B]" : "font-serif text-[#D94E28]")}>
                      {tier.price}
                    </div>
                    <p className={cn("text-xs leading-relaxed font-light border-t pt-4", borderCls, isDark ? "text-[#F2F0EA]/75" : "text-[#141413]/75")}>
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
                    className={cn(
                      "w-full py-3 px-4 border font-mono text-[11px] uppercase tracking-widest transition-colors flex items-center justify-between cursor-pointer",
                      isDark
                        ? "bg-[#0B0B0A] hover:bg-[#E54B2B] text-[#F2F0EA] hover:text-white border-white/15"
                        : "bg-[#F6F4EF] hover:bg-[#141413] text-[#141413] hover:text-[#F6F4EF] border-[#141413]/15"
                    )}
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
                <div
                  key={gIdx}
                  className={cn(
                    "p-5 border",
                    isDark ? "bg-[#131311] border-white/10" : "bg-[#F6F4EF] border-[#141413]/12"
                  )}
                >
                  <div className={cn("flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-medium mb-1.5", isDark ? "text-white" : "text-[#141413]")}>
                    <CheckCircle2 size={14} className={cn(accentText, "shrink-0")} />
                    <span>{g.title}</span>
                  </div>
                  <p className={cn("text-xs font-light leading-relaxed", isDark ? "text-[#F2F0EA]/70" : "text-[#141413]/70")}>{g.detail}</p>
                </div>
              ))}
              <div
                className={cn(
                  "p-5 border",
                  isDark ? "bg-[#131311] border-[#E54B2B]/40 text-[#F2F0EA]" : "bg-[#161514] text-[#F6F4EF] border-[#141413]"
                )}
              >
                <div className={cn("flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-medium mb-1.5", accentText)}>
                  <ShieldCheck size={14} className="shrink-0" />
                  <span>{service.rateCard.travelPolicy.label}</span>
                </div>
                <p className="text-xs text-[#F2F0EA]/80 font-light leading-relaxed">
                  {service.rateCard.travelPolicy.detail}
                </p>
              </div>
            </EditorialBlock>

            {/* Shoot-Only Crew & Post-Production Day Rates */}
            <EditorialBlock className={cn("p-7 md:p-8", surfaceCls)}>
              <div className={cn("flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b mb-6", borderCls)}>
                <div>
                  <span className={cn("text-[11px] font-mono uppercase tracking-[0.28em] block mb-1.5", accentText)}>
                    {t("Agency & Production Fixer Benchmarks", "代理商协同与纯拍摄基准", "Richtprijzen voor Bureaus & Alleen Filmen")}
                  </span>
                  <h3 className={cn("text-2xl", isDark ? "font-display font-semibold text-white" : "font-serif text-[#141413]")}>
                    {service.rateCard.dayRatesTitle}
                  </h3>
                </div>
                <p className={cn("text-xs font-light max-w-md", isDark ? "text-[#F2F0EA]/65" : "text-[#141413]/65")}>
                  {service.rateCard.dayRatesSubtitle}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {service.rateCard.dayRates.map((dr, drIdx) => (
                  <div
                    key={drIdx}
                    className={cn(
                      "p-5 border flex flex-col justify-between",
                      isDark ? "bg-[#0B0B0A] border-white/10" : "bg-[#F6F4EF]/75 border-[#141413]/10"
                    )}
                  >
                    <div>
                      <div className={cn("text-xs font-mono uppercase tracking-wider mb-2", isDark ? "text-[#F2F0EA]/65" : "text-[#141413]/65")}>
                        {dr.label}
                      </div>
                      <div className={cn("text-xl tabular-nums mb-2", isDark ? "font-display font-semibold text-white" : "font-serif text-[#141413]")}>
                        {dr.rate}
                      </div>
                    </div>
                    <p className={cn("text-xs font-light leading-relaxed", isDark ? "text-[#F2F0EA]/70" : "text-[#141413]/70")}>
                      {dr.detail}
                    </p>
                  </div>
                ))}
              </div>
            </EditorialBlock>
          </div>
        )}

        {/* Scope of Practice & Capabilities */}
        <div className={cn("py-20 border-b", borderCls)}>
          <EditorialBlock className="max-w-2xl mb-12">
            <span className={cn("text-xs font-mono uppercase tracking-[0.35em] block mb-3", accentText)}>
              {t("Service Architecture", "核心服务矩阵", "Dienstarchitectuur")}
            </span>
            <h2 className={cn("text-3xl md:text-4xl", isDark ? "font-display font-semibold tracking-tight text-white" : "font-serif text-[#141413]")}>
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
              <motion.div key={idx} variants={editorialCardVariants} className={cn("p-8 flex flex-col justify-between", surfaceCls)}>
                <div>
                  <span className={cn("text-xs font-mono block mb-4", accentText)}>0{idx + 1}</span>
                  <h3 className={cn("text-lg mb-3", isDark ? "font-display font-semibold text-white" : "font-serif text-[#141413]")}>
                    {item.title}
                  </h3>
                  <p className={cn("text-xs leading-relaxed font-light", isDark ? "text-[#F2F0EA]/70" : "text-[#141413]/70")}>
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Methodology Roadmap */}
        <div className={cn("py-20 border-b", borderCls)}>
          <EditorialBlock className="max-w-2xl mb-12">
            <span className={cn("text-xs font-mono uppercase tracking-[0.35em] block mb-3", accentText)}>
              {t("Working Process", "工作方法论", "Werkwijze")}
            </span>
            <h2 className={cn("text-3xl md:text-4xl", isDark ? "font-display font-semibold tracking-tight text-white" : "font-serif text-[#141413]")}>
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
              <motion.div key={idx} variants={editorialCardVariants} className={cn("p-6", surfaceCls)}>
                <span className={cn("text-2xl block mb-2 tabular-nums", accentText, isDark ? "font-display font-semibold" : "font-serif")}>
                  {step.step}
                </span>
                <h4 className={cn("text-sm font-mono uppercase tracking-wider font-medium mb-3", isDark ? "text-white" : "text-[#141413]")}>
                  {step.title}
                </h4>
                <p className={cn("text-xs font-light leading-relaxed", isDark ? "text-[#F2F0EA]/70" : "text-[#141413]/70")}>
                  {step.desc}
                </p>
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
            <span className={cn("text-xs font-mono uppercase tracking-[0.35em] block mb-3", accentText)}>
              {t("Practice Dossiers & Field Manuals", "专业实操指南与深度手册", "Praktijkdossiers & Handboeken")}
            </span>
            <h2 className={cn("text-2xl md:text-3xl mb-6", isDark ? "font-display font-semibold text-white" : "font-serif text-[#141413]")}>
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
                  className={cn(
                    "p-6 transition-all group flex flex-col justify-between",
                    surfaceCls,
                    isDark ? "hover:border-[#E54B2B]" : "hover:border-[#D94E28]"
                  )}
                >
                  <div>
                    <div className={cn("text-[10px] font-mono uppercase tracking-wider mb-2", accentText)}>
                      {guideItem.readTime}
                    </div>
                    <h3
                      className={cn(
                        "text-lg transition-colors mb-2 leading-snug",
                        isDark
                          ? "font-display font-medium text-white group-hover:text-[#E54B2B]"
                          : "font-serif text-[#141413] group-hover:text-[#D94E28]"
                      )}
                    >
                      {guideItem.title}
                    </h3>
                    <p className={cn("text-xs font-light line-clamp-2", isDark ? "text-[#F2F0EA]/65" : "text-[#141413]/65")}>
                      {guideItem.subtitle}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "mt-4 pt-3 border-t flex items-center justify-between text-xs font-mono transition-colors",
                      isDark
                        ? "border-white/10 text-[#F2F0EA]/60 group-hover:text-[#E54B2B]"
                        : "border-[#141413]/8 text-[#141413]/60 group-hover:text-[#D94E28]"
                    )}
                  >
                    <span>{t("Read Full Dossier", "阅读完整指南", "Lees Volledig Dossier")}</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </EditorialBlock>
        )}

        {/* Practice Direct Inquire Banner */}
        <EditorialBlock
          className={cn(
            "mt-16 p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6",
            isDark ? "bg-[#131311] border border-white/12 text-[#F2F0EA]" : "bg-[#161514] text-[#F6F4EF]"
          )}
        >
          <div>
            <span className={cn("text-[10px] font-mono uppercase tracking-[0.3em] block mb-2", accentText)}>
              {t("Dedicated Practice Inquiry · KVK-nummer: 76958663", "专项业务直连 · KVK 商会注册号：76958663", "Directe Praktijkaanvraag · KVK-nummer: 76958663")}
            </span>
            <h3 className={cn("text-2xl md:text-3xl text-white mb-2", isDark ? "font-display font-semibold" : "font-serif")}>
              {lang === "zh"
                ? `立即与「板块 ${service.number}：${service.title}」团队开启合作`
                : lang === "nl"
                ? `Start een Samenwerking met Discipline ${service.number}`
                : `Initiate an Engagement with Practice ${service.number}`}
            </h3>
            <p className="text-xs text-[#F2F0EA]/70 font-light max-w-xl mb-3">
              {t(
                "Direct consultation with our senior practice partners in Amsterdam primarily via email (info@yeah-amsterdam.nl) or online brief, as well as WhatsApp (+31 06 13939949) or WeChat (yyx9534).",
                "优先推荐通过官方邮箱 (info@yeah-amsterdam.nl) 或在线需求表联系阿姆斯特丹业务团队，也可通过 WhatsApp (+31 06 13939949) 或微信 (yyx9534) 对接。",
                "Direct contact met onze Amsterdamse partners bij voorkeur via e-mail (info@yeah-amsterdam.nl) of het aanvraagformulier, of via WhatsApp (+31 06 13939949) en WeChat (yyx9534)."
              )}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-[#F2F0EA]/75">
              <span>{t("Email (Preferred):", "优先邮箱:", "E-mail:")} <a href="mailto:info@yeah-amsterdam.nl" className="select-all text-white underline underline-offset-4 hover:text-[#E54B2B]">info@yeah-amsterdam.nl</a></span>
              <span>·</span>
              <span>WhatsApp: <a href="https://wa.me/31613939949" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#E54B2B]">+31 06 13939949</a></span>
              <span>·</span>
              <span>WeChat: <span className="select-all">yyx9534</span></span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={`mailto:info@yeah-amsterdam.nl?subject=${encodeURIComponent(`Inquiry for Practice ${rawService.number}: ${rawService.title}`)}`}
              className={cn(
                "inline-flex items-center justify-center gap-3 px-6 py-4 text-white font-mono text-xs uppercase tracking-widest transition-colors font-medium shrink-0",
                isDark ? "bg-[#E54B2B] hover:bg-white hover:text-[#0B0B0A]" : "bg-[#D94E28] hover:bg-[#F6F4EF] hover:text-[#141413]"
              )}
            >
              <Mail size={14} /> {t("Email Directly", "发送邮件", "Stuur E-mail")}
            </a>
            <button
              type="button"
              onClick={() => onOpenContact?.(service.id, `Engagement Inquiry for Practice ${service.number}: ${service.title}`)}
              className="inline-flex items-center justify-center gap-2 px-5 py-4 bg-white/10 hover:bg-white/20 text-white font-mono text-xs uppercase tracking-widest border border-white/15 transition-colors font-medium shrink-0 cursor-pointer"
            >
              {t("Online Form", "在线提交", "Formulier")} <ArrowRight size={14} />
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

        {/* Cross-Practice Navigation Hidden in Standalone Realms */}
        {!isIsolated && (
          <EditorialBlock className="pt-20">
            <span className={cn("text-xs font-mono uppercase tracking-[0.35em] block mb-6", isDark ? "text-[#F2F0EA]/55" : "text-[#141413]/55")}>
              {t("Other Specialist Teams", "关联专业顾问板块", "Overige Specialistische Teams")}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {otherLocalizedServices.map((s) => (
                <Link 
                  key={s.id} 
                  to={`/services/${s.id}`}
                  className={cn(
                    "p-6 transition-all group flex flex-col justify-between",
                    surfaceCls,
                    isDark ? "hover:border-[#E54B2B]" : "hover:border-[#D94E28]"
                  )}
                >
                  <div>
                    <div className={cn("flex items-center justify-between text-xs font-mono mb-2", accentText)}>
                      <span>{s.badge}</span>
                      <ArrowRight
                        size={14}
                        className={cn(
                          "group-hover:translate-x-1 transition-transform",
                          isDark ? "text-[#F2F0EA]/45 group-hover:text-[#E54B2B]" : "text-[#141413]/45 group-hover:text-[#D94E28]"
                        )}
                      />
                    </div>
                    <h4
                      className={cn(
                        "text-lg transition-all",
                        isDark ? "font-display font-medium text-white group-hover:text-[#E54B2B]" : "font-serif text-[#141413] group-hover:italic"
                      )}
                    >
                      {s.title}
                    </h4>
                    {s.subBrand && (
                      <p className={cn("text-[11px] font-mono mt-1", isDark ? "text-[#F2F0EA]/55" : "text-[#141413]/55")}>{s.subBrand}</p>
                    )}
                    <p className={cn("text-xs font-light mt-2 line-clamp-2", isDark ? "text-[#F2F0EA]/65" : "text-[#141413]/65")}>{s.tagline}</p>
                  </div>
                </Link>
              ))}
            </div>
          </EditorialBlock>
        )}

      </div>

      <CaseVideoPlayerModal
        activeCase={activeVideoCase}
        initialFrameIndex={activeVideoFrame}
        playableCases={playableCases}
        onSelectCase={(nextCase) => {
          setActiveVideoFrame(0);
          setActiveVideoCase(nextCase);
        }}
        onClose={() => setActiveVideoCase(null)}
      />
    </div>
  );
};

// --- Home Page Composition (Darkroom Cinema Direction A) ---

const HomePage = ({
  onOpenContact,
  onOpenCalc,
}: {
  onOpenContact?: (practiceId?: string, defaultSubject?: string) => void;
  onOpenCalc?: () => void;
}) => {
  usePageSEO({
    title: "YEAH Agency | Commercial Video Production Amsterdam",
    description:
      "Commercial film & video production studio in Amsterdam (KVK 76958663): brand films (€1,800+), RAI trade expos (€950+), AI cinema & 24h rescue. EN/NL/ZH crew.",
    keywords:
      "Video Agency Amsterdam, Video Production Company Amsterdam, Commercial Film Production Netherlands, Videoproductie Amsterdam, Amsterdam RAI Videographer, Business Comms Video Production Amsterdam, YouTube Agency Amsterdam, AI Commercial Video Production, 24h Emergency Camera Crew Amsterdam, Local Fixer Camera Crew Amsterdam, China Film Fixer, KVK 76958663",
    canonicalUrl: "https://yeah-amsterdam.nl/",
    ogImage:
      "https://i.vimeocdn.com/video/2010646482-5398af13c453aaad0f98b8c5bc813c10f1a9bca1ca8d715547e036055189cba6-d_1280?region=us",
  });

  return (
    <div className="bg-[#0B0B0A] text-[#F2F0EA]">
      <Hero onOpenContact={onOpenContact} />
      <SelectedWorksWall />
      <StudioEthosAndDisciplines onOpenCalc={onOpenCalc} />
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
  const { hostRealm } = useDomainRealm();

  const renderRootPage = () => {
    if (hostRealm === "advisory") {
      return <ServicePage defaultId="business-consulting" onOpenContact={onOpenContact} />;
    }
    if (hostRealm === "tech") {
      return <ServicePage defaultId="custom-it-services" onOpenContact={onOpenContact} />;
    }
    if (hostRealm === "wedding") {
      return <WeddingStandalonePage onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />;
    }
    return <HomePage onOpenContact={onOpenContact} onOpenCalc={() => openCalcWithCategory("video")} />;
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`${hostRealm}-${location.pathname}`}
        variants={editorialPageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <Routes location={location}>
          <Route path="/" element={renderRootPage()} />
          <Route
            path="/rates"
            element={
              <RatesPlaybooksPage
                onOpenContact={onOpenContact}
                onOpenCalc={() => openCalcWithCategory("video")}
              />
            }
          />
          <Route
            path="/playbooks"
            element={
              <RatesPlaybooksPage
                onOpenContact={onOpenContact}
                onOpenCalc={() => openCalcWithCategory("video")}
              />
            }
          />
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
            path="/emergency-video-rescue" 
            element={<GuidePage defaultSlug="emergency-video-rescue-amsterdam" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/spoed-videograaf-amsterdam" 
            element={<GuidePage defaultSlug="emergency-video-rescue-amsterdam" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/europe-usa-video-production" 
            element={<GuidePage defaultSlug="europe-usa-video-production" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/china-film-production-fixer" 
            element={<GuidePage defaultSlug="china-film-production-fixer" chinaLocale="en" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/tournage-chine-fixer" 
            element={<GuidePage defaultSlug="china-film-production-fixer" chinaLocale="fr" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/filmproduktion-china-fixer" 
            element={<GuidePage defaultSlug="china-film-production-fixer" chinaLocale="de" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/rodaje-china-fixer" 
            element={<GuidePage defaultSlug="china-film-production-fixer" chinaLocale="es" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/china-productie-fixer" 
            element={<GuidePage defaultSlug="china-film-production-fixer" chinaLocale="nl" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/ja-china-film-fixer" 
            element={<GuidePage defaultSlug="china-film-production-fixer" chinaLocale="ja" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/ko-china-film-fixer" 
            element={<GuidePage defaultSlug="china-film-production-fixer" chinaLocale="ko" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/crowdfunding-b2b-video" 
            element={<GuidePage defaultSlug="crowdfunding-b2b-video-europe-china" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/executive-ip-microdrama" 
            element={<GuidePage defaultSlug="executive-ip-microdrama-europe-production" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/uitvaart-livestream-amsterdam" 
            element={<GuidePage defaultSlug="memorial-legacy-video-will-amsterdam" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/video-will-amsterdam" 
            element={<GuidePage defaultSlug="memorial-legacy-video-will-amsterdam" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/remote-property-video-amsterdam" 
            element={<GuidePage defaultSlug="remote-property-inspection-legal-evidence-video" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/legal-evidence-video-netherlands" 
            element={<GuidePage defaultSlug="remote-property-inspection-legal-evidence-video" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/medical-art-heritage-video" 
            element={<GuidePage defaultSlug="craft-heritage-medical-succession-video-europe" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/succession-ma-brand-film" 
            element={<GuidePage defaultSlug="craft-heritage-medical-succession-video-europe" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/guides/wedding-photography-amsterdam" 
            element={<WeddingStandalonePage onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/wedding-photography" 
            element={<WeddingStandalonePage onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/trouwfotograaf-amsterdam" 
            element={<WeddingStandalonePage defaultDutch onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/bruidsfotograaf-amsterdam" 
            element={<WeddingStandalonePage defaultDutch onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/guides/netherlands-wedding-photography-zh" 
            element={<WeddingStandalonePage defaultLang="zh" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route 
            path="/helan-hunli-sheying" 
            element={<WeddingStandalonePage defaultLang="zh" onOpenCalculator={openCalcWithCategory} onOpenContact={onOpenContact} />} 
          />
          <Route
            path="/privacy-policy"
            element={<LegalPage type="privacy" onOpenContact={onOpenContact} />}
          />
          <Route
            path="/privacyverklaring"
            element={<LegalPage type="privacy" onOpenContact={onOpenContact} />}
          />
          <Route
            path="/terms"
            element={<LegalPage type="terms" onOpenContact={onOpenContact} />}
          />
          <Route
            path="/algemene-voorwaarden"
            element={<LegalPage type="terms" onOpenContact={onOpenContact} />}
          />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

// --- Root Application ---

const RealmAppContent = () => {
  const { t } = useLanguage();
  const { realm } = useDomainRealm();
  const isDarkStudio = realm === "studio";
  const realmDefaultCalc = getDefaultCalculatorCategoryForRealm(realm);
  const realmDefaultPractice = getDefaultPracticeForRealm(realm);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactPractice, setContactPractice] = useState<string>(realmDefaultPractice);
  const [contactSubject, setContactSubject] = useState<string | undefined>(undefined);
  const [calcCategory, setCalcCategory] = useState<"consulting" | "video" | "wedding" | "software">(realmDefaultCalc);

  useEffect(() => {
    setCalcCategory(realmDefaultCalc);
    setContactPractice(realmDefaultPractice);
  }, [realmDefaultCalc, realmDefaultPractice]);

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
    const targetCat = cat || realmDefaultCalc;
    setCalcCategory(targetCat);
    setIsCalcOpen(true);
    trackSiteEvent("Estimator Opened", { category: targetCat, realm });
  };

  const openContactWithPractice = (practiceId?: string, defaultSubject?: string) => {
    const targetPractice = practiceId || realmDefaultPractice;
    setContactPractice(targetPractice);
    setContactSubject(defaultSubject);
    setIsContactOpen(true);
    trackSiteEvent("Contact Modal Opened", { practice: targetPractice, realm });
  };

  return (
    <div
      className={cn(
        "relative min-h-screen font-sans selection:text-white",
        isDarkStudio
          ? "bg-[#0B0B0A] text-[#F2F0EA] selection:bg-[#E54B2B]"
          : "bg-[#F6F4EF] text-[#141413] selection:bg-[#D94E28]"
      )}
    >
      <div className="grain" />
      <ScrollProgressHairline />
      <Navbar 
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCalc={() => openCalcWithCategory()}
        onOpenContact={() => openContactWithPractice()}
      />
      <main>
        <AnimatedRoutes
          onOpenContact={openContactWithPractice}
          openCalcWithCategory={openCalcWithCategory}
        />
      </main>
      <Footer onOpenContact={() => openContactWithPractice()} />

      {/* Floating Quick Utility Dock (Hidden on Darkroom Studio routes to keep cinema frame pure) */}
      {!isDarkStudio && (
        <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-white/90 backdrop-blur-md px-3 py-2 border border-[#141413]/15 rounded-full shadow-[0_12px_32px_rgba(20,20,19,0.12)] no-print">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F6F4EF] hover:bg-[#ECE8DF] text-[#141413] text-xs font-mono transition-all cursor-pointer"
            title={t("Search (Cmd+K)", "检索 (Cmd+K)", "Zoeken (Cmd+K)")}
          >
            <Search size={13} className="text-[#141413]/65" />
            <span className="hidden sm:inline">{t("Search", "搜索", "Zoeken")}</span>
            <kbd className="hidden md:inline px-1 py-0.2 bg-white border border-[#141413]/10 rounded text-[9px] text-[#141413]/60">⌘K</kbd>
          </button>
          <button 
            onClick={() => openCalcWithCategory()}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D94E28] hover:bg-[#141413] text-white text-xs font-mono transition-all cursor-pointer"
            title={t("Scope & Budget Estimator", "方案与预算测算", "Prijscalculator")}
          >
            <Calculator size={13} />
            <span className="font-medium">{t("Estimator", "测算", "Calculator")}</span>
          </button>
          <button 
            onClick={() => openContactWithPractice()}
            className="p-1.5 rounded-full bg-[#141413]/5 hover:bg-[#141413] text-[#141413] hover:text-white transition-all flex items-center justify-center cursor-pointer"
            title={t("Email & Online Inquiry (info@yeah-amsterdam.nl)", "邮箱及在线咨询 (info@yeah-amsterdam.nl)", "E-mail & Online Contact (info@yeah-amsterdam.nl)")}
          >
            <Mail size={13} />
          </button>
          <a
            href="https://wa.me/31613939949"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackSiteEvent("WhatsApp Click", { source: "floating_dock", realm })}
            className="p-1.5 rounded-full bg-[#141413]/5 hover:bg-[#D94E28] text-[#141413] hover:text-white transition-all flex items-center justify-center"
            title={t("Chat on WhatsApp (+31 06 13939949)", "WhatsApp 沟通 (+31 06 13939949)", "Chat via WhatsApp (+31 06 13939949)")}
          >
            <MessageCircle size={13} />
          </a>
        </div>
      )}

      {/* Global Modals Scoped Automatically to Active Realm */}
      <EstimateCalculatorModal 
        isOpen={isCalcOpen}
        onClose={() => setIsCalcOpen(false)}
        defaultCategory={calcCategory}
      />
      <GlobalSearchModal 
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onOpenCalculator={() => openCalcWithCategory()}
      />
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        defaultPractice={contactPractice}
        defaultSubject={contactSubject}
      />
    </div>
  );
};

function AppShell() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <ScrollToTop />
        <RealmAppContent />
      </Router>
      <Analytics />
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
