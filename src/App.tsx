import { motion, AnimatePresence, MotionConfig } from "motion/react";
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
  Play,
  MessageCircle,
  MessageSquare,
  ShieldCheck,
  Globe,
  Maximize2,
  Zap,
  Clock,
  Layers
} from "lucide-react";
import { useState, useEffect, Fragment, type MouseEvent as ReactMouseEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useParams, useLocation, useNavigate } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { cn } from "@/src/lib/utils";
import { trackSiteEvent } from "@/src/lib/analytics";
import { GuidePage } from "./GuidePage";
import { WeddingStandalonePage } from "./WeddingStandalonePage";
import { LegalPage } from "./LegalPage";
import { StudioProofSection } from "./StudioProofSection";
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
  AmbientGalleryMesh,
  EditorialMarquee,
  AgencyCustomCursor,
  ScrollProgressHairline,
  AmsterdamLiveClock,
  MagneticWrapper,
  ArchitecturalCornerMarks,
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
        "fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b border-[#141413]/10 px-6 md:px-12 flex items-center justify-between gap-6 transition-all duration-300 no-print",
        scrolled ? "bg-[#F6F4EF]/92 py-3 shadow-xs" : "bg-[#F6F4EF]/80 py-4"
      )}
    >
      <Link to={homePath} className="inline-flex items-baseline gap-2.5 whitespace-nowrap shrink-0 group">
        <span className="font-serif text-2xl tracking-widest text-[#141413] uppercase group-hover:text-[#D94E28] transition-colors">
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
            <a href="/#work" className="text-[#141413]/70 hover:text-[#141413] transition-colors py-1.5 whitespace-nowrap shrink-0">
              {t("Works", "精选作品", "Portfolio")}
            </a>
            <a href="/#packages" className="text-[#141413]/70 hover:text-[#141413] transition-colors py-1.5 whitespace-nowrap shrink-0">
              {t("Rates & Packages", "套餐与报价", "Tarieven")}
            </a>
            <Link
              to="/services/creative-agency"
              className={cn(
                "relative transition-colors py-1.5 whitespace-nowrap shrink-0",
                isPortfolioRoute ? "text-[#D94E28] font-medium" : "text-[#141413]/70 hover:text-[#141413]"
              )}
            >
              {t("Showreel", "完整案例", "Studio Dossier")}
              {isPortfolioRoute && (
                <motion.span
                  layoutId="nav-active-bar"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#D94E28]"
                />
              )}
            </Link>
            <Link
              to="/guides/video-production-amsterdam"
              className={cn(
                "relative transition-colors py-1.5 whitespace-nowrap shrink-0",
                isGuideRoute ? "text-[#D94E28] font-medium" : "text-[#141413]/70 hover:text-[#141413]"
              )}
            >
              {t("Guides", "制片指南", "Gidsen")}
              {isGuideRoute && (
                <motion.span
                  layoutId="nav-active-bar"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#D94E28]"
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

        {/* Estimator Button */}
        <button
          onClick={onOpenCalc}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-[#D94E28] bg-[#D94E28]/10 hover:bg-[#D94E28] hover:text-white border border-[#D94E28]/25 rounded-sm transition-all cursor-pointer whitespace-nowrap shrink-0"
          title={t("Scope & Budget Estimator", "方案与预算测算", "Prijscalculator")}
        >
          <Calculator size={12} />
          <span>{t("Estimator", "方案测算", "Calculator")}</span>
        </button>

        {/* Global Search Button */}
        <button
          onClick={onOpenSearch}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-mono text-[#141413]/70 hover:text-[#141413] bg-white hover:bg-[#ECE8DF] border border-[#141413]/12 rounded-sm transition-all cursor-pointer whitespace-nowrap shrink-0"
          title={t("Search (Cmd+K)", "检索内容 (Cmd+K)", "Zoeken (Cmd+K)")}
        >
          <Search size={12} />
          <kbd className="hidden md:inline text-[9px] bg-[#ECE8DF] px-1 py-0.5 rounded font-mono text-[#141413]/60">⌘K</kbd>
        </button>

        <button 
          onClick={onOpenContact}
          className="hidden lg:inline-flex items-center gap-2 px-4 py-1.5 text-[11px] font-mono uppercase tracking-wider bg-[#141413] hover:bg-[#D94E28] text-[#F6F4EF] transition-all rounded-sm cursor-pointer whitespace-nowrap shrink-0"
        >
          <Mail size={12} /> {ctaLabel}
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
            <div className="grid grid-cols-2 gap-2 mb-3">
              <button
                onClick={() => { setIsOpen(false); onOpenCalc?.(); }}
                className="py-2.5 px-3 bg-[#D94E28]/10 border border-[#D94E28]/25 text-[#D94E28] text-xs font-mono rounded flex items-center justify-center gap-1.5 font-medium"
              >
                <Calculator size={13} />
                <span>{t("Estimator", "方案测算", "Calculator")}</span>
              </button>
              <button
                onClick={() => { setIsOpen(false); onOpenSearch?.(); }}
                className="py-2.5 px-3 bg-white border border-[#141413]/12 text-[#141413] text-xs font-mono rounded flex items-center justify-center gap-1.5"
              >
                <Search size={13} />
                <span>{t("Search (⌘K)", "搜索 (⌘K)", "Zoeken (⌘K)")}</span>
              </button>
            </div>

            <div className="space-y-2 mb-6">
              <a
                href="mailto:info@yeah-amsterdam.nl"
                onClick={() => setIsOpen(false)}
                className="w-full py-2.5 px-3 bg-white border border-[#D94E28]/35 text-[#141413] text-xs font-mono rounded flex items-center justify-center gap-1.5"
              >
                <Mail size={13} className="text-[#D94E28]" />
                <span className="select-all">info@yeah-amsterdam.nl</span>
              </a>
              <div className="grid grid-cols-2 gap-2">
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
            </div>

            <div className="space-y-4 text-xs font-mono uppercase tracking-widest text-[#141413]/80">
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
                  <Link to="/" onClick={() => setIsOpen(false)} className="block py-2 border-b border-[#141413]/10">{t("Home", "首页", "Home")}</Link>
                  <a href="/#work" onClick={() => setIsOpen(false)} className="block py-2 border-b border-[#141413]/10">{t("Selected Works", "精选商业作品", "Portfolio")}</a>
                  <a href="/#packages" onClick={() => setIsOpen(false)} className="block py-2 border-b border-[#141413]/10">{t("Packages & Pricing", "拍摄套餐与透明报价", "Tarieven & Pakketten")}</a>
                  <Link to="/services/creative-agency" onClick={() => setIsOpen(false)} className="block py-2 border-b border-[#141413]/10">{t("Full Film Portfolio", "全部视频案例", "Alle Producties")}</Link>
                  <Link to="/guides/video-production-amsterdam" onClick={() => setIsOpen(false)} className="block py-2 border-b border-[#141413]/10 text-[#D94E28]">{t("Production Guides", "拍摄实操指南", "Productiegidsen")}</Link>
                </>
              )}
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

// --- Home Hero Section (Full-Width Widescreen Commercial Film Stage) ---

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

const Hero = ({ onOpenContact }: { onOpenContact?: () => void }) => {
  const { lang, t } = useLanguage();
  const heroCases = HERO_CASE_IDS
    .map((id) => VIDEO_PRODUCTION_CASES.find((c) => c.id === id))
    .filter((c): c is CaseStudy => Boolean(c))
    .map((c) => getLocalizedCase(c, lang));
  const playableCases = VIDEO_PRODUCTION_CASES.filter((c) => Boolean(c.embedUrl)).map((c) =>
    getLocalizedCase(c, lang)
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isPlayingInline, setIsPlayingInline] = useState(false);
  const [wechatCopied, setWechatCopied] = useState(false);
  const [activeVideoCase, setActiveVideoCase] = useState<CaseStudy | null>(null);

  useEffect(() => {
    if (isPaused || isPlayingInline || activeVideoCase || heroCases.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroCases.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, isPlayingInline, activeVideoCase, heroCases.length]);

  const activeFilm = heroCases[activeIndex] || heroCases[0];

  const handleCopyWechat = () => {
    navigator.clipboard?.writeText("yyx9534");
    setWechatCopied(true);
    setTimeout(() => setWechatCopied(false), 2200);
  };

  const heroPillars = [
    {
      num: "01",
      label: t("PILLAR 01", "核心服务 01", "PIJLER 01"),
      title: t("Brand Commercials & Spots", "品牌商业广告与产品 TVC", "Merkcommercials & Spots"),
      meta: t("From €1,800 excl. BTW · 4K Master", "€1,800 起（不含 BTW）· 4K 成片", "Vanaf €1.800 excl. BTW · 4K Master"),
    },
    {
      num: "02",
      label: t("PILLAR 02", "核心服务 02", "PIJLER 02"),
      title: t("Amsterdam RAI & Event Films", "阿姆斯特丹 RAI 展会与活动回顾", "Amsterdam RAI & Eventfilms"),
      meta: t("From €950 excl. BTW · 48h Rush Option", "€950 起（不含 BTW）· 可选 48h 加急", "Vanaf €950 excl. BTW · 48u Optie"),
    },
    {
      num: "03",
      label: t("PILLAR 03", "核心服务 03", "PIJLER 03"),
      title: t("Social Reels & Bilingual Crew", "商业短视频批量制片与双语摄制组", "Social Reels & Tweetalige Crew"),
      meta: t("Reels €850+ · Crew €500+/4h", "短视频 €850 起 · 纯拍团队 €500+/4h", "Reels €850+ · Crew €500+/4u"),
    },
  ];

  const shortFilmLabels = [
    t("Aspadz Commercial", "Aspadz 商业广告", "Aspadz Commercial"),
    t("Amsterdam RAI Expo", "RAI 国际展会片", "Amsterdam RAI Beurs"),
    t("Hanshow Europe B2B", "Hanshow 欧洲专访", "Hanshow Europa B2B"),
    t("Ymoas Product Ad", "Ymoas 产品广告", "Ymoas Productfilm"),
  ];

  return (
    <>
      <section className="relative overflow-hidden pt-24 pb-12 md:pt-28 md:pb-16 px-6 md:px-12 bg-[#F6F4EF]">
        <AmbientGalleryMesh />

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Compact Editorial Above-the-Fold Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end mb-6 md:mb-8">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.26em] text-[#141413]/65 mb-3.5"
              >
                <span className="text-[#D94E28] font-medium">
                  {t("Amsterdam Commercial Film Studio", "阿姆斯特丹商业影视制片工作室", "Commerciële Videostudio Amsterdam")}
                </span>
                <span aria-hidden="true">·</span>
                <AmsterdamLiveClock />
                <span aria-hidden="true">·</span>
                <span>KVK 76958663</span>
              </motion.div>

              <div className="overflow-hidden">
                <motion.h1
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.7, delay: 0.06, ease: EDITORIAL_EASE }}
                  className="text-3xl sm:text-5xl lg:text-[3.3rem] xl:text-[3.75rem] font-serif font-normal tracking-tight text-[#141413] leading-[1.06] text-balance"
                >
                  {lang === "zh" ? (
                    <>
                      阿姆斯特丹{" "}
                      <span className="relative inline-block italic text-[#D94E28] font-normal">
                        商业视频制片
                        <motion.span
                          aria-hidden="true"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.7, delay: 0.4, ease: EDITORIAL_EASE }}
                          className="absolute left-0 right-0 bottom-1 h-[2px] bg-[#D94E28]/35 origin-left"
                        />
                      </span>{" "}
                      与展会影像工作室。
                    </>
                  ) : lang === "nl" ? (
                    <>
                      Commerciële{" "}
                      <span className="relative inline-block italic text-[#D94E28] font-normal">
                        Videoproductie
                        <motion.span
                          aria-hidden="true"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.7, delay: 0.4, ease: EDITORIAL_EASE }}
                          className="absolute left-0 right-0 bottom-1 h-[2px] bg-[#D94E28]/35 origin-left"
                        />
                      </span>{" "}
                      &amp; Eventfilms in Amsterdam.
                    </>
                  ) : (
                    <>
                      Commercial Video &amp;{" "}
                      <span className="relative inline-block italic text-[#D94E28] font-normal">
                        Event Production
                        <motion.span
                          aria-hidden="true"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.7, delay: 0.4, ease: EDITORIAL_EASE }}
                          className="absolute left-0 right-0 bottom-1 h-[2px] bg-[#D94E28]/35 origin-left"
                        />
                      </span>{" "}
                      in Amsterdam.
                    </>
                  )}
                </motion.h1>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.6, delay: 0.14, ease: EDITORIAL_EASE }}
              className="lg:col-span-5 flex flex-col lg:items-end gap-4"
            >
              <p className="text-sm md:text-[15px] text-[#141413]/75 font-light leading-relaxed lg:text-right max-w-md">
                {t(
                  "In-house 4K/6K crew for European brand films & Amsterdam RAI expos — fixed packages from €850 (excl. BTW) with 7-day delivery.",
                  "阿姆斯特丹直营 4K/6K 摄制团队，专攻企业广告与 RAI 国际展会跟拍——明码套餐 €850 起，7 个工作日准时交片。",
                  "Eigen 4K/6K filmcrew voor merkfilms & RAI-beurzen — vaste pakketten vanaf €850 (excl. BTW), oplevering binnen 7 werkdagen."
                )}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <MagneticWrapper>
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="inline-flex items-center gap-2.5 px-5 py-3.5 bg-[#141413] text-[#F6F4EF] font-mono text-xs uppercase tracking-widest hover:bg-[#D94E28] hover:text-white transition-colors font-medium whitespace-nowrap shadow-[0_8px_24px_rgba(20,20,19,0.12)] cursor-pointer"
                  >
                    {t("Book Shoot & Quote", "预约拍摄档期与报价", "Offerte & Datum")} <ArrowRight size={14} />
                  </button>
                </MagneticWrapper>
                <button
                  type="button"
                  onClick={() => {
                    if (activeFilm?.embedUrl) {
                      setIsPlayingInline(true);
                    }
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3.5 bg-white hover:bg-[#ECE8DF] text-[#141413] font-mono text-xs uppercase tracking-widest transition-colors border border-[#141413]/15 hover:border-[#D94E28] whitespace-nowrap cursor-pointer"
                >
                  <Play size={12} className="text-[#D94E28] fill-current" />
                  <span>{t("Watch Showreel", "立即播放作品集", "Bekijk Showreel")}</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* GIANT FULL-WIDTH WIDESCREEN CINEMA SHOWCASE STAGE */}
          {activeFilm && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EDITORIAL_EASE }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="relative group w-full aspect-[16/9] sm:aspect-[16/9] lg:aspect-auto lg:h-[540px] xl:h-[600px] bg-[#161514] border border-[#141413]/20 shadow-[0_28px_72px_rgba(20,20,19,0.18)] overflow-hidden flex flex-col justify-between"
            >
              <ArchitecturalCornerMarks dark />

              {isPlayingInline && activeFilm.embedUrl ? (
                <>
                  {/* Sleek Inline Cinema Top Control Strip */}
                  <div className="relative z-30 px-4 sm:px-6 py-3 bg-[#141413]/95 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                      {heroCases.map((film, idx) => (
                        <button
                          key={film.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          className={cn(
                            "px-3 py-1.5 text-[11px] font-mono transition-colors whitespace-nowrap cursor-pointer border",
                            activeIndex === idx
                              ? "bg-[#D94E28] border-[#D94E28] text-white font-medium"
                              : "bg-white/5 border-white/10 text-[#F6F4EF]/75 hover:text-white hover:border-white/30"
                          )}
                        >
                          0{idx + 1} · {shortFilmLabels[idx] || film.clientCategory}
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
                        <span className="hidden sm:inline">{t("Theater", "影院模式", "Theater")}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsPlayingInline(false)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-[#D94E28] text-white text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer"
                        aria-label={t("Exit inline video", "退出播放", "Sluit speler")}
                      >
                        <X size={12} />
                        <span>{t("Close", "关闭", "Sluiten")}</span>
                      </button>
                    </div>
                  </div>

                  {/* Direct Full-Stage Embedded Player */}
                  <div className="relative flex-1 w-full bg-black">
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
                </>
              ) : (
                <>
                  {/* Widescreen Animated Cover Image */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeFilm.id}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="absolute inset-0"
                    >
                      <img
                        src={activeFilm.image}
                        alt={`${activeFilm.title} — YEAH Agency Amsterdam`}
                        fetchPriority={activeIndex === 0 ? "high" : "auto"}
                        decoding="async"
                        className="w-full h-full object-cover saturate-[1.08] group-hover:scale-[1.02] transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/92 via-[#141413]/25 to-[#141413]/45" />
                    </motion.div>
                  </AnimatePresence>

                  {/* Top Selector Tabs Across Full Stage Width */}
                  <div className="relative z-10 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#141413]/75 backdrop-blur-md border border-white/15">
                      <span className="w-2 h-2 rounded-full bg-[#D94E28] animate-pulse" />
                      <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#F6F4EF] whitespace-nowrap">
                        {t("4K Commercial Showreel · Click Play", "4K 商业成片展映 · 点击即播", "4K Commerciële Showreel")}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1 bg-[#141413]/80 backdrop-blur-md p-1 border border-white/15">
                      {heroCases.map((film, idx) => (
                        <button
                          key={film.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          className={cn(
                            "relative px-2.5 sm:px-3 py-1 text-[10px] font-mono transition-colors cursor-pointer whitespace-nowrap z-10",
                            activeIndex === idx ? "text-white font-medium" : "text-[#F6F4EF]/75 hover:text-white"
                          )}
                          aria-label={`Preview film 0${idx + 1}: ${film.title}`}
                        >
                          {activeIndex === idx && (
                            <motion.span
                              layoutId="hero-preview-pill"
                              transition={{ type: "spring", stiffness: 380, damping: 32 }}
                              className="absolute inset-0 bg-[#D94E28] -z-10"
                            />
                          )}
                          <span>0{idx + 1}</span>
                          <span className="hidden md:inline"> · {shortFilmLabels[idx]}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Centered Oversized Cinema Play Trigger */}
                  {activeFilm.embedUrl && (
                    <div className="relative z-10 flex flex-col items-center justify-center my-auto px-4">
                      <button
                        type="button"
                        onClick={() => setIsPlayingInline(true)}
                        data-cursor="PLAY REEL ▶"
                        aria-label={t(`Play ${activeFilm.title}`, `播放 ${activeFilm.title}`, `Speel ${activeFilm.title}`)}
                        className="group/play relative flex flex-col items-center gap-3 cursor-pointer"
                      >
                        <span className="relative flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#F6F4EF]/95 group-hover/play:bg-[#D94E28] text-[#141413] group-hover/play:text-white group-hover/play:scale-105 transition-all duration-300 shadow-[0_18px_46px_rgba(0,0,0,0.55)]">
                          <span className="absolute -inset-2 rounded-full border border-white/30 group-hover/play:border-[#D94E28]/70 animate-ping opacity-40 pointer-events-none" />
                          <Play size={28} className="ml-1 fill-current" />
                        </span>
                        <span className="px-4 py-1.5 bg-[#141413]/85 backdrop-blur-md border border-white/20 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em] text-white group-hover/play:border-[#D94E28] transition-colors">
                          {t("Click to Play Film Inline ▶", "点击直接在首屏播放成片 ▶", "Klik om Video Direct te Spelen ▶")}
                        </span>
                      </button>
                    </div>
                  )}

                  {/* Bottom Widescreen Film Title & Actions Overlay */}
                  <div className="relative z-10 p-5 sm:p-7 md:p-8 mt-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div className="max-w-2xl">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] mb-1.5">
                        {activeFilm.clientCategory}
                      </div>
                      <h2 className="text-xl sm:text-3xl md:text-4xl font-serif text-white leading-tight mb-2">
                        {activeFilm.title}
                      </h2>
                      <p className="hidden sm:block text-xs md:text-sm text-[#F6F4EF]/80 font-light line-clamp-2 leading-relaxed">
                        {activeFilm.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      {activeFilm.embedUrl && (
                        <>
                          <button
                            type="button"
                            onClick={() => setIsPlayingInline(true)}
                            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#D94E28] hover:bg-white text-white hover:text-[#141413] text-[11px] font-mono uppercase tracking-widest transition-colors whitespace-nowrap cursor-pointer font-medium"
                          >
                            <Play size={11} className="fill-current" />
                            <span>{t("Play Now", "立即播放", "Speel Nu")}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveVideoCase(activeFilm)}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#141413]/80 hover:bg-white text-white hover:text-[#141413] border border-white/25 text-[11px] font-mono uppercase tracking-widest transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <Maximize2 size={11} />
                            <span>{t("Theater", "影院弹窗", "Theater")}</span>
                          </button>
                        </>
                      )}
                      <Link
                        to="/services/creative-agency"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/15 text-[11px] font-mono uppercase tracking-widest transition-colors whitespace-nowrap"
                      >
                        <span>{t("All Films", "全部作品", "Alle Producties")}</span>
                        <ArrowUpRight size={13} />
                      </Link>
                    </div>
                  </div>

                  {/* Animated Cycle Progress Hairline at bottom edge of stage */}
                  <div className="relative z-20 h-[3px] w-full bg-white/15 overflow-hidden">
                    <motion.div
                      key={`${activeFilm.id}-${isPaused}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isPaused ? 0 : 1 }}
                      transition={{ duration: isPaused ? 0.2 : 6.5, ease: "linear" }}
                      className="h-full w-full bg-[#D94E28] origin-left"
                    />
                  </div>
                </>
              )}
            </motion.div>
          )}

          {/* Direct Contact + Quick WhatsApp Booking Strip Below Giant Stage */}
          <div className="mt-6 py-4 border-y border-[#141413]/12 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-[11px] font-mono">
            <div className="flex flex-wrap items-center gap-2 text-[#141413]/75">
              <a
                href="mailto:info@yeah-amsterdam.nl"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-[#141413] text-[#141413] hover:text-white border border-[#D94E28]/35 transition-colors select-all font-medium"
              >
                <Mail size={12} className="text-[#D94E28]" />
                <span>info@yeah-amsterdam.nl</span>
              </a>
              <a
                href="https://wa.me/31613939949"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-white hover:bg-[#141413] text-[#141413] hover:text-white border border-[#141413]/12 transition-colors"
              >
                <MessageCircle size={12} className="text-[#D94E28]" />
                <span>WhatsApp: +31 06 13939949</span>
              </a>
              <button
                type="button"
                onClick={handleCopyWechat}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-white hover:bg-[#141413] text-[#141413] hover:text-white border border-[#141413]/12 transition-colors cursor-pointer"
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
              <span className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[#141413]/60">
                <ShieldCheck size={12} className="text-[#D94E28]" />
                <span>{t("€0 Travel Ring A10", "Ring A10 内免车费", "€0 Reiskosten Ring A10")}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[#D94E28] uppercase tracking-wider font-medium mr-1">
                {t("Quick Book:", "极速档期确认:", "Snel Boeken:")}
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
                className="px-2.5 py-1.5 bg-[#ECE8DF] hover:bg-[#D94E28] text-[#141413] hover:text-white transition-colors"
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
                className="px-2.5 py-1.5 bg-[#ECE8DF] hover:bg-[#D94E28] text-[#141413] hover:text-white transition-colors"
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
                className="px-2.5 py-1.5 bg-[#ECE8DF] hover:bg-[#D94E28] text-[#141413] hover:text-white transition-colors"
              >
                {t("Crew Hire (€500+/4h)", "纯拍团队 (€500+/半天)", "Cameraman (€500+/4u)")}
              </a>
              <a
                href="/#ai-video-service"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#ECE8DF] hover:bg-[#D94E28] text-[#141413] hover:text-white transition-colors"
              >
                <Sparkles size={11} className="text-[#D94E28]" />
                <span>{t("AI Video (€850+)", "AI 商业视频 (€850+)", "AI Video (€850+)")}</span>
              </a>
              <a
                href={`https://wa.me/31613939949?text=${encodeURIComponent(
                  t(
                    "URGENT SOS: I need YEAH Agency's 24h Emergency Video Rescue (last-minute event crew or footage edit fix).",
                    "紧急救火 SOS：我需要 YEAH Agency 的 24 小时影视急救方案（临时活动补拍或素材抢救剪辑）。",
                    "SPOED SOS: Ik heb de 24-uurs Video Rescue nodig (spoedcameraman of montage-redding)."
                  )
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#141413] hover:bg-[#D94E28] text-white transition-colors font-medium"
              >
                <Zap size={11} className="text-[#D94E28] fill-current" />
                <span>{t("24h SOS Rescue", "24h 紧急救火", "24u Spoed Rescue")}</span>
              </a>
            </div>
          </div>

          {/* Interactive 3-Pillar Commercial Video Jump Bar */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.6, delay: 0.25, ease: EDITORIAL_EASE }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6"
          >
            {heroPillars.map((pillar, idx) => (
              <a
                key={pillar.num}
                href="/#packages"
                onMouseEnter={() => {
                  if (!isPlayingInline) setActiveIndex(idx % heroCases.length);
                }}
                onFocus={() => {
                  if (!isPlayingInline) setActiveIndex(idx % heroCases.length);
                }}
                data-cursor="RATES ↗"
                className={cn(
                  "p-5 bg-white/85 hover:bg-white border transition-all duration-300 group shadow-[0_2px_12px_rgba(20,20,19,0.03)] hover:shadow-[0_12px_28px_rgba(20,20,19,0.07)] hover:-translate-y-1",
                  activeIndex === idx ? "border-[#D94E28] bg-white" : "border-[#141413]/10"
                )}
              >
                <div className="flex items-center justify-between text-xs font-mono text-[#141413]/45 mb-2">
                  <span className={cn("transition-colors", activeIndex === idx ? "text-[#D94E28] font-medium" : "group-hover:text-[#D94E28]")}>
                    {pillar.label}
                  </span>
                  <ArrowUpRight size={14} className={cn("transition-all", activeIndex === idx ? "text-[#D94E28] translate-x-0.5 -translate-y-0.5" : "text-[#141413]/40 group-hover:text-[#D94E28]")} />
                </div>
                <h4 className="font-serif text-base text-[#141413] group-hover:italic transition-all line-clamp-1">{pillar.title}</h4>
                <p className="text-[11px] text-[#141413]/60 font-mono mt-1 line-clamp-1">{pillar.meta}</p>
              </a>
            ))}
          </motion.div>
        </div>
      </section>

      <EditorialBlock>
        <EditorialMarquee />
      </EditorialBlock>

      <CaseVideoPlayerModal
        activeCase={activeVideoCase}
        playableCases={playableCases}
        onSelectCase={setActiveVideoCase}
        onClose={() => setActiveVideoCase(null)}
      />
    </>
  );
};

// --- Commercial Video Production Packages & Transparent Pricing (#packages) ---

const DivisionPortals = ({
  onOpenContact,
  onOpenCalc,
}: {
  onOpenContact?: (practiceId?: string, defaultSubject?: string) => void;
  onOpenCalc?: () => void;
}) => {
  const { lang, t } = useLanguage();
  const [motorsportFrame, setMotorsportFrame] = useState(2);
  const [holidayFrame, setHolidayFrame] = useState(0);
  const [activeStoryboardModal, setActiveStoryboardModal] = useState<{
    cs: CaseStudy;
    frame: number;
  } | null>(null);
  const [activeExpoTab, setActiveExpoTab] = useState<"blueprint" | "gdpr">("blueprint");
  const [copiedBlueprint, setCopiedBlueprint] = useState(false);

  const rawMotorsportCase = VIDEO_PRODUCTION_CASES.find(
    (c) => c.id === "case-ai-motorsport-blue"
  );
  const rawHolidayCase = VIDEO_PRODUCTION_CASES.find(
    (c) => c.id === "case-ai-winter-festival"
  );
  const motorsportCase = rawMotorsportCase
    ? getLocalizedCase(rawMotorsportCase, lang)
    : null;
  const holidayCase = rawHolidayCase
    ? getLocalizedCase(rawHolidayCase, lang)
    : null;
  const allInteractiveCases = VIDEO_PRODUCTION_CASES.filter((c) =>
    Boolean(c.embedUrl || c.galleryImages?.length)
  ).map((c) => getLocalizedCase(c, lang));

  const packages = [
    {
      num: "01",
      tag: t("Flagship Commercial", "旗舰品牌商业片", "Vlaggenschip Commercial"),
      title: t(
        "Brand Commercial & Product Film",
        "品牌商业广告片与产品宣传片",
        "Merkcommercial & Productfilm"
      ),
      price: t("From €1,800", "€1,800 起", "Vanaf €1.800"),
      vat: t("excl. 21% BTW · 7-Day Master", "不含 21% BTW · 7个工作日交片", "excl. 21% BTW · 7 Werkdagen"),
      desc: t(
        "Full-cycle commercial spot engineered for brand launches, hardware, mobility, and European B2B authority.",
        "适合硬件品牌出海、欧洲本土市场推广及官网首页形象片的全流程商业广告摄制。",
        "Volledige commerciële productie voor merklanceringen, e-commerce en Europese B2B-autoriteit."
      ),
      deliverables: [
        t("Pre-production script, storyboard & location scouting", "前期脚本策划、分镜与堪景", "Script, storyboard & locatiescouting"),
        t("1 Full-Day 4K/6K Cinema Crew + Pro Lighting + Wireless Audio", "全天 4K/6K 电影机双人组+电影灯光+无线收音", "Volledige dag 4K/6K crew + licht + audio"),
        t("1x Hero Commercial (60–120s) + 2x Vertical Social Cutdowns", "1条主广告片 (60–120秒) + 2条竖屏剪辑", "1x Hoofdfilm (60–120s) + 2x Social Cutdowns"),
        t("DaVinci Resolve color grade, licensed music & 2 revision rounds", "达芬奇调色、商用配乐授权及 2 轮免费修改", "DaVinci grading, muzieklicentie & 2 revisies"),
      ],
      subject: t(
        "Brand Commercial / Product Film (From €1,800)",
        "咨询商业广告片套餐（€1,800 起）",
        "Merkcommercial / Productfilm (Vanaf €1.800)"
      ),
    },
    {
      num: "02",
      tag: t("Exhibitions & Live Events", "国际展会与活动", "Beurzen & Events"),
      title: t(
        "Amsterdam RAI & Expo Aftermovie",
        "阿姆斯特丹 RAI 展会与企业活动片",
        "Amsterdam RAI & Event Aftermovie"
      ),
      price: t("From €950", "€950 起", "Vanaf €950"),
      vat: t("excl. 21% BTW · 48h Rush Option", "不含 21% BTW · 可选 48h 加急", "excl. 21% BTW · 48u Spoedoptie"),
      desc: t(
        "High-energy booth, keynote, and buyer-interview films tailored for IBC, GreenTech, Money20/20 Europe, PLMA & Interclean at RAI Amsterdam.",
        "专为阿姆斯特丹 RAI 展会（IBC 广电展、GreenTech、Money20/20、PLMA、Interclean 等）的展台人气、高管访谈及展会战报打造。",
        "Dynamische beursregistratie, keynotes en interviews voor exposanten op IBC, GreenTech, Money20/20, PLMA en Interclean in RAI Amsterdam."
      ),
      deliverables: [
        t("Half-Day (4h) or Full-Day (8h) agile gimbal & interview unit", "半天 4 小时或全天 8 小时机动双语摄制组", "Halve (4u) of hele dag (8u) gimbal + interview"),
        t("Booth atmosphere, product demos & on-site buyer interviews", "展位人潮实况、产品演示与现场买家采访", "Beursimpressie, demo's & klantinterviews"),
        t("1x High-Impact Aftermovie (60–90s) + Multi-language subtitles", "1条高燃展会回顾片 (60–90秒) + 中英双语字幕", "1x Krachtige Aftermovie (60–90s) + ondertiteling"),
        t("Optional 48h express turnaround for immediate LinkedIn PR", "可选 48 小时极速剪辑交付用于领英新闻发布", "Optionele 48-uurs spoedlevering voor PR"),
      ],
      subject: t(
        "Amsterdam RAI / Expo Aftermovie (IBC, GreenTech, Money20/20 · From €950)",
        "咨询 RAI 展会与活动跟拍（IBC / GreenTech / Money20/20 · €950 起）",
        "RAI / Beurs Aftermovie (IBC, GreenTech, Money20/20 · Vanaf €950)"
      ),
    },
    {
      num: "03",
      tag: t("Horeca, Bol.com & TikTok", "门店探店 · 电商产品 · Reels", "Horeca, Webshop & TikTok"),
      title: t(
        "Social Reels, Horeca & E-Com Product Batch",
        "门店开业探店 / 电商产品 / Reels 短视频",
        "Social Reels, Horeca & Productvideo"
      ),
      price: t("From €850", "€850 起", "Vanaf €850"),
      vat: t("excl. 21% BTW · Monthly Retainer Ready", "不含 21% BTW · 可按月包月", "excl. 21% BTW · Ook per Maand"),
      desc: t(
        "Conversion-driven vertical TikTok/Reels & product demo videos built for Amsterdam restaurants, store openings, Bol.com & Shopify sellers.",
        "专为阿姆斯特丹餐饮探店、新店开业、小红书/TikTok 本地引流，以及 Bol.com / Shopify 独立站产品演示打造。",
        "Conversiegerichte TikToks, Instagram Reels en productvideo's voor horeca, winkelopeningen en Bol.com / Shopify webshops."
      ),
      deliverables: [
        t("4h Storefront, Kitchen or Studio Shoot (Ring A10 €0 travel)", "4 小时上门实拍或棚拍（阿姆斯特丹 Ring A10 内免车费）", "4 uur in zaak, keuken of studio (€0 reiskosten A10)"),
        t("3x to 5x Edited 9:16 TikTok/Reels or Bol.com Product Demos (15–35s)", "3–5 条精剪 TikTok/Reels 探店或 Bol.com 产品开箱展示 (15–35s)", "3x tot 5x Gemonteerde Reels / TikToks of productdemo's"),
        t("Subtitles, motion hooks & licensed audio ready for paid ads", "含强钩子字幕动效与商用音效，直接适配投流与小红书发布", "Ondertiteling, hooks & muziek klaar voor advertenties"),
        t("Optional monthly content subscription (€1,500+/mo) · 7-day master", "支持门店月度内容代拍订阅 · 7 个工作日内交片", "Maandelijks content abonnement mogelijk · Binnen 7 werkdagen"),
      ],
      subject: t(
        "Horeca Opening / Bol.com Product / Social Reels Batch (From €850)",
        "咨询餐饮探店 / Bol.com 产品短视频 / Reels 套餐（€850 起）",
        "Horeca / Bol.com Productvideo / Social Reels (Vanaf €850)"
      ),
    },
    {
      num: "04",
      tag: t("Local Fixer & Overseas B-Roll", "本地代采 · 地陪摄影日租", "Lokale Fixer & B-Roll Crew"),
      title: t(
        "Local Fixer & Bilingual Camera Crew Hire",
        "阿姆斯特丹本地代采 / 双语摄制组日租",
        "Lokale Camera Crew & Fixer Huren"
      ),
      price: t("€500 / 4h · €850 / 8h", "半天 €500 · 全天 €850", "€500 / 4u · €850 / 8u"),
      vat: t("excl. 21% BTW · Raw 4K Transfer", "不含 21% BTW · 当日网盘传原片", "excl. 21% BTW · Direct Ruw Beeld"),
      desc: t(
        "Save overseas flights & hotel costs: hire our local Amsterdam DoP for remote executive interviews, city B-roll, and agency production support.",
        "省去国内团队飞荷兰机酒：直接雇佣阿姆斯特丹本地摄影师拍高管远程采访或城市 B-roll 空镜，当日回传剪辑。",
        "Bespaar vliegkosten: huur onze Amsterdamse DoP in voor remote interviews, B-roll opnames en productieondersteuning."
      ),
      deliverables: [
        t("1x Senior Bilingual Cameraman / Local Fixer (EN / NL / ZH)", "1名资深三语摄影师兼本地制片协助（中/英/荷全语种）", "1x Ervaren Tweetalige Cameraman / Fixer (NL / EN / ZH)"),
        t("4K 10-bit Cinema Camera, Prime Lenses, Gimbal & Wireless Mics", "含 4K 10-bit 电影机、大光圈镜头、稳定器与无线麦", "4K 10-bit Cinema Camera, lenzen, gimbal & audio"),
        t("Remote live director monitoring via Zoom/WeChat + RDW drone option", "支持微信/Zoom 远程监看指导，可选持证 RDW 无人机航拍", "Live meekijken op afstand + optionele RDW-drone"),
        t("Same-day Frame.io / Google Drive / SSD proxy & LOG offload", "拍摄当天 Frame.io / 网盘极速直传原片给总部后期", "Zelfde dag Frame.io / cloud upload voor direct gebruik"),
      ],
      subject: t(
        "Local Fixer / B-Roll / Remote Interview Crew (€500 / 4h or €850 / 8h)",
        "预约阿姆斯特丹本地代采/高管采访纯拍（€500/半天）",
        "Lokale Camera Crew / B-Roll Fixer (€500 / 4u of €850 / 8u)"
      ),
    },
  ];

  const fastBookingNiches = [
    {
      badge: t("Secret Proposal & Canal Reel", "高频热门 · 秘密求婚/旅拍"),
      title: t("Amsterdam Surprise Proposal & Couple Film", "阿姆斯特丹运河秘密求婚 & 情侣短片", "Verrassingsaanzoek & Koppel Film"),
      price: t("From €550", "€550 起", "Vanaf €550"),
      desc: t(
        "Undercover canal-bridge timing, discrete 4K capture of the YES moment, 60–90s vertical reel + 40 curated stills within 48 hours.",
        "运河桥点踩点潜伏抓拍、隐蔽无线麦收录说 Yes 瞬间，48 小时内交付 60–90 秒竖屏电影短片 + 40 张精修照。",
        "Onopvallende opname op de grachten, draadloze audio van het ja-woord, 60–90s reel + 40 foto's binnen 48 uur."
      ),
      subject: t(
        "Amsterdam Surprise Proposal / Couple Reel Shoot (From €550)",
        "咨询阿姆斯特丹运河求婚跟拍 / 情侣旅拍短片（€550 起）",
        "Verrassingsaanzoek / Koppelfilm Amsterdam (Vanaf €550)"
      ),
    },
    {
      badge: t("Horeca & Store Openings", "本地门店 · 餐饮开店引流"),
      title: t("Restaurant Opening, TikTok & Xiaohongshu Pack", "餐饮新店开业探店 · TikTok / 小红书", "Horeca Video & TikTok Abonnement"),
      price: t("From €850", "€850 起", "Vanaf €850"),
      desc: t(
        "Fast-cut food prep, ambiance, and owner hooks built to fill tables across Amsterdam, The Hague, Rotterdam & Eindhoven.",
        "专拍明厨烟火气、菜品特写与店长钩子，适配小红书、TikTok 与 IG Reels 本地吃喝玩乐流量转化。",
        "Smaakvolle keuken-shots, sfeerbeelden en hooks voor restaurants, cafés en nieuwe winkels in de Randstad."
      ),
      subject: t(
        "Horeca Opening / TikTok & Reels Short Video Shoot (From €850)",
        "咨询餐饮/新店开业短视频与小红书探店代拍（€850 起）",
        "Horeca Video / TikTok & Reels Laten Maken (Vanaf €850)"
      ),
    },
    {
      badge: t("Bol.com & Shopify E-Commerce", "荷兰电商 · 卖货转化视频"),
      title: t("Bol.com, Amazon NL & Shopify Product Videos", "Bol.com / Shopify 电商产品演示短片", "Productvideo Bol.com & Webshop"),
      price: t("From €850", "€850 起", "Vanaf €850"),
      desc: t(
        "Clean studio unboxing, lifestyle usage scenes, and feature callouts formatted for Bol.com listings, Meta Ads & D2C landing pages.",
        "针对荷兰 Bol.com、Amazon NL 及独立站卖家的痛点开箱、场景演示与广告切片，提高商品点击率与转化率。",
        "Strakke productdemo's, unboxing en lifestyle-shots speciaal voor Bol.com-verkopers, Meta Ads en Shopify."
      ),
      subject: t(
        "Bol.com / Shopify Product Video Production (From €850)",
        "咨询 Bol.com / Shopify 电商产品视频拍摄（€850 起）",
        "Bol.com / Webshop Productvideo Laten Maken (Vanaf €850)"
      ),
    },
    {
      badge: t("2026/2027 RAI Expo Unit", "具体展会卡位 · 48h 快剪"),
      title: t("IBC · Money20/20 · GreenTech · PLMA Booth Video", "IBC · Money20/20 · GreenTech · PLMA 专拍", "IBC · Money20/20 · GreenTech Video"),
      price: t("From €950", "€950 起", "Vanaf €950"),
      desc: t(
        "Dedicated booth film crews for major Amsterdam RAI & European expos—interview buyers on-site and publish your LinkedIn recap within 48h.",
        "精准驻守阿姆斯特丹 RAI 各大国际展会，展位实地拍买家采访与产品演示，支持 48 小时内出片发领英/微信。",
        "Gespecialiseerde beurs-crews op RAI Amsterdam voor snelle klantinterviews en aftermovies binnen 48 uur."
      ),
      subject: t(
        "Amsterdam RAI Show Video (IBC / Money20/20 / GreenTech / PLMA · From €950)",
        "预约 RAI 具体展会展位拍摄（IBC / Money20/20 / GreenTech · €950 起）",
        "RAI Beursvideo (IBC / Money20/20 / GreenTech / PLMA · Vanaf €950)"
      ),
    },
  ];

  return (
    <section id="packages" className="py-24 md:py-32 px-6 md:px-12 bg-[#F6F4EF] border-b border-[#141413]/10">
      <div className="max-w-7xl mx-auto">
        <EditorialBlock className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 pb-8 border-b border-[#141413]/12 gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-3">
              {t("Transparent Studio Pricing", "明码标价 · 透明制作预算", "Transparante Tarieven")}
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#141413] leading-tight text-balance">
              {lang === "zh" ? (
                <>
                  商业视频拍摄 <span className="italic font-normal">套餐与报价</span>
                </>
              ) : lang === "nl" ? (
                <>
                  Productiepakketten &amp; <span className="italic font-normal">Tarieven</span>
                </>
              ) : (
                <>
                  Production Packages &amp; <span className="italic font-normal">Rates</span>
                </>
              )}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {onOpenCalc && (
              <button
                type="button"
                onClick={onOpenCalc}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#141413] hover:bg-[#D94E28] text-[#F6F4EF] font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer"
              >
                <Calculator size={14} />
                <span>{t("Open Budget Calculator", "打开智能预算测算", "Open Prijscalculator")}</span>
              </button>
            )}
            <Link
              to="/videoproductie-amsterdam"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-[#ECE8DF] border border-[#141413]/15 text-[#141413] font-mono text-xs uppercase tracking-widest transition-colors"
            >
              <span>{t("Full Rate Sheet & Specs", "查看完整器材与报价明细", "Volledige Tarievenlijst")}</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </EditorialBlock>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: "some" }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: EDITORIAL_EASE }}
              className="bg-white border border-[#141413]/12 hover:border-[#D94E28]/60 shadow-[0_8px_28px_rgba(20,20,19,0.04)] hover:shadow-[0_20px_48px_rgba(20,20,19,0.09)] transition-all duration-300 flex flex-col justify-between p-8"
            >
              <div>
                <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#141413]/10">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#D94E28] block mb-2">
                      {pkg.num} · {pkg.tag}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-serif text-[#141413] leading-snug">
                      {pkg.title}
                    </h3>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-2xl md:text-3xl font-serif text-[#141413] tabular-nums">
                      {pkg.price}
                    </div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#141413]/55 mt-1">
                      {pkg.vat}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-[#141413]/75 font-light leading-relaxed my-6">
                  {pkg.desc}
                </p>

                <ul className="space-y-3 mb-8">
                  {pkg.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#141413]/80 font-light">
                      <CheckCircle2 size={15} className="text-[#D94E28] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-[#141413]/10 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenContact?.("video-production", pkg.subject)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#141413] hover:bg-[#D94E28] text-[#F6F4EF] font-mono text-xs uppercase tracking-widest transition-colors font-medium cursor-pointer whitespace-nowrap"
                >
                  <span>{t("Book This Package", "预约此拍摄套餐", "Boek Dit Pakket")}</span>
                  <ArrowRight size={14} />
                </button>
                <a
                  href={`https://wa.me/31613939949?text=${encodeURIComponent(
                    `${t("Hi YEAH Agency, I would like to inquire about:", "你好 YEAH Agency，我想咨询以下套餐：", "Hallo YEAH Agency, ik heb interesse in:")} ${pkg.subject}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 bg-[#F6F4EF] hover:bg-[#ECE8DF] border border-[#141413]/15 text-[#141413] font-mono text-xs uppercase tracking-wider transition-colors whitespace-nowrap"
                >
                  <MessageCircle size={13} className="text-[#D94E28]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* High-Demand Specialized Amsterdam Shoots Strip (Quick-Booking Niche Demands) */}
        <EditorialBlock className="mt-8 bg-[#ECE8DF]/75 border border-[#141413]/12 p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-6 border-b border-[#141413]/10">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#D94E28] block mb-1.5">
                {t(
                  "Fast-Turnaround Specialty Shoots · Amsterdam",
                  "高需求细分场景快约 · 阿姆斯特丹直营",
                  "Direct Beschikbare Specialisaties"
                )}
              </span>
              <h3 className="text-xl md:text-2xl font-serif text-[#141413]">
                {t(
                  "Proposals, Store Openings, Bol.com Products & Major RAI Trade Shows",
                  "求婚旅拍、餐饮新店探店、Bol.com 电商及热门展会专拍",
                  "Aanzoeken, Horeca TikToks, Bol.com Productvideo’s & RAI Beurzen"
                )}
              </h3>
            </div>
            <span className="text-[11px] font-mono text-[#141413]/60">
              {t("Excl. 21% BTW · €0 Travel inside Ring A10", "不含 21% BTW · 阿姆斯特丹环内免车费", "Excl. 21% BTW · €0 Reiskosten A10")}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {fastBookingNiches.map((niche, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#141413]/12 hover:border-[#D94E28] p-5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#D94E28] block mb-1.5">
                    {niche.badge}
                  </span>
                  <h4 className="text-base font-serif text-[#141413] leading-snug mb-2">
                    {niche.title}
                  </h4>
                  <p className="text-xs text-[#141413]/70 font-light leading-relaxed mb-4">
                    {niche.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#141413]/10 flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-semibold text-[#141413]">
                    {niche.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenContact?.("video-production", niche.subject)}
                    className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-[#D94E28] hover:text-[#141413] cursor-pointer font-medium"
                  >
                    <span>{t("Book Now", "立即预约", "Boek Direct")}</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </EditorialBlock>

        {/* AI Commercial Video Production & Dual Reference Case Studies */}
        {motorsportCase && holidayCase && (
          <EditorialBlock
            id="ai-video-service"
            className="mt-8 bg-white border border-[#141413]/15 p-6 md:p-10 shadow-[0_16px_42px_rgba(20,20,19,0.06)]"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-[#141413]/12">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.28em] text-[#D94E28] mb-2">
                  <Sparkles size={13} />
                  <span>
                    {t(
                      "AI Commercial Video Production · 3–5 Business Days",
                      "新增业务 · AI 商业视频制片与概念大片（3–5 工作日交付）",
                      "AI Commerciële Videoproductie · Binnen 3–5 Werkdagen"
                    )}
                  </span>
                </div>
                <h3 className="text-2xl md:text-4xl font-serif text-[#141413] leading-tight mb-2.5">
                  {lang === "zh" ? (
                    <>
                      AI 商业视频制片：<span className="italic font-normal text-[#D94E28]">极夜赛车</span> 与{" "}
                      <span className="italic font-normal text-[#D94E28]">冰雪节日盛典</span> 双案例参考
                    </>
                  ) : lang === "nl" ? (
                    <>
                      AI Commercial Video’s: <span className="italic font-normal text-[#D94E28]">Motorsport</span> &amp;{" "}
                      <span className="italic font-normal text-[#D94E28]">Feestdagen</span> Referentiecases
                    </>
                  ) : (
                    <>
                      AI Commercial Video: <span className="italic font-normal text-[#D94E28]">Motorsport</span> &amp;{" "}
                      <span className="italic font-normal text-[#D94E28]">Festival</span> Visual Cases
                    </>
                  )}
                </h3>
                <p className="text-xs md:text-sm text-[#141413]/75 font-light leading-relaxed">
                  {t(
                    "Full directorial storyboarding, locked vehicle & character continuity, spatial sound design, and DaVinci Resolve finishing—achieving cinema-level car races and enchanted seasonal spectacles without six-figure circuit closures or 8-week CGI pipelines.",
                    "由阿姆斯特丹导演团队统筹分镜与一致性锁定，结合达芬奇调色与空间声效混音，无需高昂封路实拍或数月传统三维特效周期，3–5 天极速交付 16:9 横屏与 9:16 竖屏商业大片。",
                    "Regiegestuurde AI-campagnes met vaste voertuig- en karaktercontinuïteit, sound design en DaVinci Resolve grading—bioscoopwaardig resultaat zonder wekenlange CGI of dure circuitafsluitingen."
                  )}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 shrink-0">
                <div className="text-left lg:text-right">
                  <div className="text-2xl md:text-3xl font-serif text-[#141413] tabular-nums">
                    {t("From €850 – €1,800+", "€850 – €1,800 起", "Vanaf €850 – €1.800+")}
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#141413]/55">
                    {t("excl. 21% BTW · 2 Revisions Included", "不含 21% BTW · 含 2 轮修改与配乐", "excl. 21% BTW · Incl. 2 Revisies")}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenContact?.(
                        "ai-video",
                        t(
                          "AI Commercial Video & Concept Film (€850–€1,800+)",
                          "咨询 AI 商业视频定制拍摄与制作（€850–€1,800 起）",
                          "AI Commerciële Video & Conceptfilm (Vanaf €850)"
                        )
                      )
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#141413] hover:bg-[#D94E28] text-[#F6F4EF] font-mono text-xs uppercase tracking-widest transition-colors font-medium cursor-pointer whitespace-nowrap"
                  >
                    <span>{t("Book AI Video", "定制 AI 视频", "Boek AI Video")}</span>
                    <ArrowRight size={13} />
                  </button>
                  <a
                    href={`mailto:info@yeah-amsterdam.nl?subject=${encodeURIComponent(
                      t(
                        "Inquiry: AI Commercial Video & Concept Film (€850–€1,800+)",
                        "咨询：AI 商业视频定制拍摄与制作（€850–€1,800 起）",
                        "Aanvraag: AI Commerciële Video & Conceptfilm (Vanaf €850)"
                      )
                    )}`}
                    className="inline-flex items-center gap-1.5 px-4 py-3 bg-[#D94E28] hover:bg-[#141413] text-white font-mono text-xs uppercase tracking-wider transition-colors whitespace-nowrap"
                  >
                    <Mail size={13} />
                    <span>{t("Email", "邮件咨询", "E-mail")}</span>
                  </a>
                  <a
                    href={`https://wa.me/31613939949?text=${encodeURIComponent(
                      t(
                        "Hi YEAH Agency, I would like to commission an AI Commercial Video (like Case 01 Motorsport or Case 02 Festival).",
                        "你好 YEAH Agency，我想咨询定制 AI 商业视频（参考赛车案例 01 或节日活动案例 02）。",
                        "Hallo YEAH Agency, ik wil graag een AI Commercial Video aanvragen (referentie Motorsport of Feestdagen)."
                      )
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-3 bg-[#F6F4EF] hover:bg-[#ECE8DF] border border-[#141413]/15 text-[#141413] font-mono text-xs uppercase tracking-wider transition-colors whitespace-nowrap"
                  >
                    <MessageCircle size={13} className="text-[#D94E28]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
              {[
                {
                  caseItem: motorsportCase,
                  badgeLabel: t(
                    "AI VIDEO CASE 01 · MOTORSPORT (6 FRAMES)",
                    "AI 视频案例 01 · 蓝色 F1 赛车商业大片（6 镜连贯）",
                    "AI VIDEO CASE 01 · MOTORSPORT (6 SHOTS)"
                  ),
                  activeFrameIdx: motorsportFrame,
                  setActiveFrameIdx: setMotorsportFrame,
                  ctaLabel: t("Open 6-Shot Storyboard", "全屏查看 6 镜分镜细节", "Open 6-Shot Storyboard"),
                },
                {
                  caseItem: holidayCase,
                  badgeLabel: t(
                    "AI VIDEO CASE 02 · FESTIVAL CAMPAIGN (1-1 TO 1-5)",
                    "AI 视频案例 02 · 冬季冰雪节日活动短片（1-1 至 1-5）",
                    "AI VIDEO CASE 02 · FEESTDAGEN (1-1 T/M 1-5)"
                  ),
                  activeFrameIdx: holidayFrame,
                  setActiveFrameIdx: setHolidayFrame,
                  ctaLabel: t("Open 1-1 to 1-5 Sequence", "全屏浏览 1-1 至 1-5 剧情序幕", "Open 1-1 t/m 1-5 Reeks"),
                },
              ].map(({ caseItem, badgeLabel, activeFrameIdx, setActiveFrameIdx, ctaLabel }) => {
                const frames = caseItem.galleryImages || [];
                const activeFrame = frames[activeFrameIdx] || frames[0];
                return (
                  <div
                    key={caseItem.id}
                    className="bg-[#F6F4EF]/65 border border-[#141413]/12 hover:border-[#D94E28]/60 transition-colors flex flex-col justify-between overflow-hidden"
                  >
                    <div>
                      <div className="relative aspect-[16/9] bg-[#141413] overflow-hidden group">
                        {activeFrame && (
                          <img
                            src={activeFrame.src}
                            alt={activeFrame.caption || caseItem.title}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/85 via-transparent to-[#141413]/35 pointer-events-none" />
                        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                          <span className="bg-[#141413]/85 backdrop-blur-md text-white px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider border border-white/15">
                            {badgeLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveStoryboardModal({
                                cs: caseItem,
                                frame: activeFrameIdx,
                              })
                            }
                            aria-label={ctaLabel}
                            className="inline-flex items-center gap-1.5 bg-[#D94E28] hover:bg-white text-white hover:text-[#141413] px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer"
                          >
                            <Maximize2 size={11} />
                            <span>{t("Zoom", "全屏大图", "Vergroot")}</span>
                          </button>
                        </div>

                        {activeFrame?.caption && (
                          <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-3 text-white pointer-events-none">
                            <p className="text-[11px] sm:text-xs font-light leading-snug text-[#F6F4EF]/95 line-clamp-2">
                              {activeFrame.caption}
                            </p>
                            <span className="text-[10px] font-mono text-[#D94E28] bg-[#141413]/85 px-2 py-0.5 shrink-0 tabular-nums border border-white/10">
                              {String(activeFrameIdx + 1).padStart(2, "0")} / {String(frames.length).padStart(2, "0")}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Interactive Shot / Scene Switcher Strip */}
                      <div className="p-3 bg-[#161514] border-y border-[#141413] flex items-center gap-2 overflow-x-auto">
                        {frames.map((frame, fIdx) => (
                          <button
                            key={frame.src}
                            type="button"
                            onClick={() => setActiveFrameIdx(fIdx)}
                            className={cn(
                              "relative shrink-0 w-20 sm:w-24 aspect-video overflow-hidden border transition-all cursor-pointer",
                              fIdx === activeFrameIdx
                                ? "border-[#D94E28] ring-1 ring-[#D94E28] opacity-100"
                                : "border-white/15 opacity-55 hover:opacity-95"
                            )}
                          >
                            <img
                              src={frame.src}
                              alt={frame.label || `Frame ${fIdx + 1}`}
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute bottom-0.5 left-0.5 right-0.5 bg-[#141413]/85 px-1 py-0.5 text-[8px] font-mono text-white truncate text-center">
                              {frame.label || String(fIdx + 1).padStart(2, "0")}
                            </span>
                          </button>
                        ))}
                      </div>

                      <div className="p-6">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] block mb-1.5">
                          {caseItem.clientCategory}
                        </span>
                        <h4 className="text-xl font-serif text-[#141413] leading-snug mb-2">
                          {caseItem.title}
                        </h4>
                        <p className="text-xs text-[#141413]/75 font-light leading-relaxed mb-4">
                          {caseItem.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-3 border-t border-[#141413]/10 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveStoryboardModal({
                            cs: caseItem,
                            frame: activeFrameIdx,
                          })
                        }
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#141413] hover:bg-[#D94E28] text-[#F6F4EF] font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        <Layers size={12} />
                        <span>{ctaLabel}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenContact?.("ai-video", caseItem.title)}
                        className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#D94E28] hover:text-[#141413] cursor-pointer font-medium"
                      >
                        <span>{t("Commission Similar", "定制同款视觉短片", "Bestel Vergelijkbaar")}</span>
                        <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </EditorialBlock>
        )}

        {/* 24-Hour Emergency Video Rescue Banner (Temporary Event Crew + Footage Edit Fix) */}
        <EditorialBlock className="mt-8 bg-[#161514] text-[#F6F4EF] border border-[#141413] p-8 md:p-10 shadow-[0_24px_60px_rgba(20,20,19,0.16)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.28em] text-[#D94E28] mb-2.5">
                <Zap size={13} className="fill-current" />
                <span>
                  {t(
                    "24h Emergency Video Rescue · Same-Day Dispatch",
                    "24 小时影视急救方案 · 临时救火专线",
                    "24-Uurs Video Spoedservice · Directe Inzet"
                  )}
                </span>
              </div>
              <h3 className="text-2xl md:text-4xl font-serif text-white leading-tight mb-2.5">
                {lang === "zh" ? (
                  <>
                    临时活动缺人手、或者现有素材剪不出来？<span className="italic text-[#D94E28] font-normal">24 小时内现场救火交付。</span>
                  </>
                ) : lang === "nl" ? (
                  <>
                    Last-minute event of vastgelopen montage? <span className="italic text-[#D94E28] font-normal">Binnen 24 uur opgelost.</span>
                  </>
                ) : (
                  <>
                    Last-Minute Event Crew or Uncut Footage? <span className="italic text-[#D94E28] font-normal">Rescued Within 24 Hours.</span>
                  </>
                )}
              </h3>
              <p className="text-xs md:text-sm text-[#F6F4EF]/75 font-light leading-relaxed">
                {t(
                  "When a scheduled videographer cancels, an urgent VIP/RAI event pops up tomorrow, or raw footage has broken audio, mismatched LOG profiles, and chaotic timelines—our senior Amsterdam crew and post engineers step in immediately.",
                  "无论遇到原定摄影师临时爽约、明天展会/活动突发加拍，还是手里素材收音嘈杂、色彩不统一、逻辑混乱剪不成片——阿姆斯特丹直营主创与高级后期剪辑师 24 小时响应接管救场。",
                  "Valt uw cameraman uit, is er morgen een spoedevent of krijgt u het ruwe beeldmateriaal niet gemonteerd door slechte audio of wisselende kleurprofielen? Ons Amsterdamse team springt direct bij."
                )}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <a
                href={`mailto:info@yeah-amsterdam.nl?subject=${encodeURIComponent(
                  t(
                    "URGENT 24h Video Rescue Request",
                    "紧急求助：YEAH Agency 24 小时影视急救方案",
                    "SPOED 24u Video Rescue Aanvraag"
                  )
                )}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D94E28] hover:bg-white text-white hover:text-[#141413] font-mono text-xs uppercase tracking-widest transition-colors font-medium whitespace-nowrap"
              >
                <Mail size={14} />
                <span>{t("Email 24h SOS", "紧急邮件求助", "E-mail 24u Spoed")}</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  onOpenContact?.(
                    "video-rescue",
                    t(
                      "24h Emergency Video Rescue (Crew Dispatch / Edit Fix)",
                      "24 小时影视急救方案（临时跟拍 / 素材抢救剪辑）",
                      "24-Uurs Video Spoedservice (Crew / Montage)"
                    )
                  )
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white text-white hover:text-[#141413] border border-white/20 font-mono text-xs uppercase tracking-widest transition-colors whitespace-nowrap cursor-pointer"
              >
                <Clock size={13} />
                <span>{t("Send 24h Rescue Brief", "在线提交急救需求", "Stuur Spoedaanvraag")}</span>
              </button>
              <a
                href={`https://wa.me/31613939949?text=${encodeURIComponent(
                  t(
                    "URGENT 24h Video Rescue Request: I need emergency event crew or broken-footage editing rescue in the Netherlands.",
                    "紧急求助：我需要 YEAH Agency 24 小时影视急救方案（临时活动补拍 / 问题素材抢救成片）。",
                    "SPOED 24u Video Rescue: Ik heb direct een cameraman of montage-redding nodig."
                  )
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/5 hover:bg-white text-white/85 hover:text-[#141413] border border-white/15 font-mono text-xs uppercase tracking-widest transition-colors whitespace-nowrap"
              >
                <MessageCircle size={13} />
                <span>{t("WhatsApp 24h SOS", "WhatsApp 救火", "WhatsApp Spoedlijn")}</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
            <div className="p-6 bg-white/[0.04] border border-white/12">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#D94E28]">
                  {t("Rescue 01 · On-Site Crew Dispatch (2× Rate)", "急救情景 01 · 临时活动缺人救场（常规 2 倍加急价）", "Spoed 01 · Last-Minute Cameraman (2× Tarief)")}
                </span>
                <span className="text-xs font-mono text-white font-medium">
                  {t("€1,000+/4h · €1,700+/8h", "半天 €1,000+ · 全天 €1,700+", "€1.000+/4u · €1.700+/8u")}
                </span>
              </div>
              <h4 className="text-xl font-serif text-white mb-2">
                {t("Same-Day / Next-Morning Emergency Shoot Crew", "当天 / 次日极速到场补拍", "Dezelfde Dag of Morgen Op Locatie")}
              </h4>
              <p className="text-xs md:text-sm text-[#F6F4EF]/70 font-light leading-relaxed mb-4">
                {t(
                  "Rapid dispatch across Amsterdam, RAI, Utrecht & Rotterdam with cinema camera, gimbal, lighting & wireless audio—plus optional same-night rough cut (2× standard crew day rate, excl. 21% BTW).",
                  "阿姆斯特丹、RAI 展馆及全荷快速出警：携带全套 4K 电影机、稳定器、灯光及无线收音即时顶岗补拍，支持当晚出粗剪回顾（按标准拍摄档期 2 倍加急计费，不含 21% BTW）。",
                  "Snelle inzet in Amsterdam, RAI, Utrecht & Rotterdam met cinema-camera, gimbal, licht en audio — optioneel met directe nachtmontage (2× regulier crew-tarief, excl. BTW)."
                )}
              </p>
              <div className="text-[11px] font-mono text-[#F6F4EF]/55">
                {t("Response time: Within 1–2h via Email (info@yeah-amsterdam.nl) / WhatsApp / WeChat", "响应速度：官方邮箱 info@yeah-amsterdam.nl / WhatsApp / 微信 (yyx9534) 1–2 小时内确认", "Reactie: Binnen 1–2 uur via E-mail / WhatsApp / WeChat")}
              </div>
            </div>

            <div className="p-6 bg-white/[0.04] border border-white/12">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#D94E28]">
                  {t("Rescue 02 · Broken Footage & Edit Fix (2× Rate)", "急救情景 02 · 素材翻车/剪不出来抢救（常规 2 倍加急价）", "Spoed 02 · Montage Redding (2× Tarief)")}
                </span>
                <span className="text-xs font-mono text-white font-medium">
                  {t("From €1,100+ excl. BTW", "€1,100 起（不含 21% BTW）", "Vanaf €1.100+ excl. BTW")}
                </span>
              </div>
              <h4 className="text-xl font-serif text-white mb-2">
                {t("24h Footage Recovery, Color Match & Final Cut", "问题素材 24 小时结构重组与成片抢救", "24u Beeldherstel, Kleurmatch & Eindmontage")}
              </h4>
              <p className="text-xs md:text-sm text-[#F6F4EF]/70 font-light leading-relaxed mb-4">
                {t(
                  "Send us your tangled Google Drive / Frame.io / SSD footage. Our senior editors rebuild the story arc, repair dialogue noise, match mixed camera LOG/Rec709 colors, and stabilize shaky shots within 24 hours (2× standard post rate).",
                  "把杂乱、晃动、偏色或收音噪点严重的网盘/硬盘素材发给我们：资深剪辑与达芬奇调色师停下常规排期优先通宵接管，24 小时内重构叙事节奏、降噪人声、统一肤色与防抖交付（常规后期 2 倍加急价）。",
                  "Stuur uw losse bestanden of vastgelopen project via Drive/Frame.io. Binnen 24 uur herstellen wij ruisende audio, matchen kleurprofielen en leveren een strakke eindmontage (2× regulier spoedtarief)."
                )}
              </p>
              <div className="text-[11px] font-mono text-[#F6F4EF]/55">
                {t("Turnaround: 12–24h express delivery in 16:9 & 9:16", "交付周期：12–24 小时极速交付 16:9 / 9:16 成片", "Levertijd: 12–24 uur spoedoplevering in 16:9 & 9:16")}
              </div>
            </div>
          </div>

          {/* 3-Minute Footage Rescue Triage Self-Check (Practical Certainty Before Reshooting) */}
          <div className="relative z-10 mt-6 p-6 bg-white/[0.03] border border-white/12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.26em] text-[#D94E28] block mb-1">
                  {t(
                    "3-Minute Self-Diagnostic · Check Before Panic-Reshooting",
                    "素材抢救 3 分钟自检指南 · 先别急着全部重拍",
                    "3-Minuten Zelfcheck · Controleer Voor U Opnieuw Filmt"
                  )}
                </span>
                <h4 className="text-lg md:text-xl font-serif text-white">
                  {t(
                    "Can Your Damaged Footage Still Be Saved Tonight?",
                    "先对照这 3 条基准，判断手里的废片能不能今晚直接抢救成片：",
                    "Is Uw Beschadigde Materiaal Vannacht Nog te Redden?"
                  )}
                </h4>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-light leading-relaxed text-[#F6F4EF]/80">
              <div className="p-4 bg-[#141413]/70 border border-white/10">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#D94E28] mb-1.5">
                  01 · {t("Audio Echo & Hall Noise Limit", "声音底噪与展馆回声临界线", "Audio-Ruis & Galmgrens")}
                </div>
                <p>
                  {t(
                    "If voices aren't digitally clipped at 0 dBFS into harsh distortion, spectral voice isolation can pull intelligible speech out of loud RAI expo halls or windy streets. Total dropout? We lock clean B-roll to a quick 10-min re-recorded VO.",
                    "只要人声没有严重爆音削波（0 dBFS 方波失真），展馆混响、空调底噪或大风呼啸通常可用频谱人声分离抢救回来；若麦克风彻底没录上声音，可直接保留画面空镜并在酒店 10 分钟补录清晰旁白配平。",
                    "Zolang stemmen niet digitaal geclipt zijn op 0 dBFS, haalt spectrale spraakisolatie veel galm en beurslawaai weg."
                  )}
                </p>
              </div>
              <div className="p-4 bg-[#141413]/70 border border-white/10">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#D94E28] mb-1.5">
                  02 · {t("LOG Overexposure Tolerance", "LOG 灰片过曝拉回极限", "LOG Overbelichting Limiet")}
                </div>
                <p>
                  {t(
                    "10-bit LOG (S-Log3 / C-Log / LogC) safely recovers +2 to +3 stops of bright highlights with natural skin tones. Only hard-clipped 8-bit Rec.709 pure white (255) lacks texture—which we cut around using B-roll reaction cutaways.",
                    "10-bit 灰片素材（S-Log3 / C-Log / Arri LogC）在过曝 2–3 档以内仍能稳妥拉回高光与自然肤色；仅当 8-bit 普通模式已经完全死白（255 纯白）时无法还原纹理，需通过穿插空镜与局部调色遮掩。",
                    "10-bit LOG (S-Log3/C-Log) herstelt tot +2 à +3 stops overbelichting. Alleen geclipt 8-bit wit vereist slimme B-roll cuts."
                  )}
                </p>
              </div>
              <div className="p-4 bg-[#141413]/70 border border-white/10">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#D94E28] mb-1.5">
                  03 · {t("Final 12h Shoot Triage Priority", "最后 12 小时先保哪 3 个镜头", "Laatste 12u: Welke 3 Shots Eerst")}
                </div>
                <p>
                  {t(
                    "Running out of event hours before tear-down? Capture these 3 first: (1) Founder / Country Lead 30s summary at the booth, (2) 1 overseas buyer's 20s verdict, (3) 1 clean booth wide + hero product macro. That alone guarantees a publishable cut.",
                    "若撤展前只剩最后 12 小时，按顺序先保住这 3 个人/景：① 负责人站在展位前讲 30 秒核心结论；② 抓 1 位海外买家或合伙人聊 20 秒评价；③ 1 条稳健展台全景 + 产品特写。有这 3 条就能稳稳交差。",
                    "Nog maar weinig tijd voor beursafbouw? Film eerst: (1) Directie-samenvatting van 30s, (2) 1 klantquote van 20s, (3) Standtotaal + productdetail."
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono">
            <span className="text-[#F6F4EF]/55">
              {t(
                "Covering: Last-Minute Crew Replacement · Broken Audio/Color Recovery · Unfinished Edit Takeover",
                "涵盖：摄影师爽约当天补位 · 问题素材降噪救色 · 烂尾剪辑接盘",
                "Inclusief: Vervanging Cameraman · Audio/Kleurherstel · Spoedmontage Overname"
              )}
            </span>
            <Link
              to="/guides/emergency-video-rescue-amsterdam"
              className="inline-flex items-center gap-1.5 text-[#D94E28] hover:text-white transition-colors uppercase tracking-wider"
            >
              <span>{t("Read 24h Rescue Specs & SLA", "查看 24 小时急救详情与标准", "Bekijk 24u Spoedvoorwaarden")}</span>
              <ArrowRight size={12} />
            </Link>
          </div>
        </EditorialBlock>

        {/* Global Cross-Border Production Network: Pan-Europe, USA & China Film/TV Association Bridge */}
        <EditorialBlock id="global-corridor" className="mt-8 bg-white border border-[#141413]/12 p-8 md:p-10 shadow-[0_12px_36px_rgba(20,20,19,0.04)]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#141413]/12 mb-7">
            <div className="max-w-3xl">
              <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#D94E28] block mb-2">
                {t(
                  "Cross-Border Production Network · Europe, USA & China",
                  "跨国直营制片网络 · 全欧洲 · 美国 · 中国影视协拍",
                  "Grensoverschrijdend Productienetwerk · Europa, VS & China"
                )}
              </span>
              <h3 className="text-2xl md:text-3xl font-serif text-[#141413] leading-tight">
                {lang === "zh" ? (
                  <>
                    全欧洲与美国跨国拍片 <span className="italic text-[#D94E28] font-normal">⇄ 中国本土影视协会协拍网络</span>
                  </>
                ) : lang === "nl" ? (
                  <>
                    Pan-Europa &amp; VS Opnamen <span className="italic text-[#D94E28] font-normal">⇄ China Film- &amp; TV-Netwerk</span>
                  </>
                ) : (
                  <>
                    Pan-Europe &amp; USA Shoots <span className="italic text-[#D94E28] font-normal">⇄ China Line Production Network</span>
                  </>
                )}
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#141413]/65 shrink-0">
              <Globe size={14} className="text-[#D94E28]" />
              <span>
                {t(
                  "CH · FR · UK · HU · NL · USA · CN",
                  "瑞士 · 法国 · 英国 · 匈牙利 · 荷兰 · 美国 · 中国",
                  "CH · FR · VK · HU · NL · VS · CN"
                )}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Corridor 01: Pan-Europe & USA */}
            <div className="p-6 bg-[#F6F4EF] border border-[#141413]/10 flex flex-col justify-between gap-5">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#D94E28] mb-2">
                  {t(
                    "01 · Proven Across 6+ Western Markets",
                    "01 · 全欧洲与美国跨国摄制执行",
                    "01 · Pan-Europa & Verenigde Staten"
                  )}
                </div>
                <h4 className="text-xl font-serif text-[#141413] mb-2.5">
                  {t(
                    "Switzerland, France, Hungary, UK, Netherlands & USA",
                    "瑞士、法国、匈牙利、英国、荷兰及美国全境实拍",
                    "Zwitserland, Frankrijk, Hongarije, VK, NL & VS"
                  )}
                </h4>
                <p className="text-xs md:text-sm text-[#141413]/75 font-light leading-relaxed mb-4">
                  {t(
                    "Already filmed in Switzerland, France, Hungary (Budapest), the UK, and the Netherlands—and deploying bilingual crews across the USA. Matched 4K/6K cinema specs across borders under one Amsterdam KvK invoice, zero domestic flight waste.",
                    "拥有瑞士、法国、匈牙利（布达佩斯案例）、英国、荷兰及美国多国实拍经验：统一 4K/6K 电影机色彩管线与阿姆斯特丹单一企业开票，帮助出海品牌与海外团队省去大组跨洲差旅成本。",
                    "Bewezen producties in Zwitserland, Frankrijk, Hongarije (Boedapest), het VK, Nederland en de VS — met consistente 4K/6K cinema-specs en één overzichtelijke KVK-factuur."
                  )}
                </p>
              </div>
              <div className="pt-4 border-t border-[#141413]/10 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to="/guides/europe-usa-video-production"
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#141413] hover:text-[#D94E28] transition-colors font-medium"
                >
                  <span>{t("Europe & USA Dossier", "查看欧洲与美国制片指南", "Europa & VS Dossier")}</span>
                  <ArrowRight size={12} />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    onOpenContact?.(
                      "europe-usa-shoot",
                      t(
                        "Pan-Europe / USA Shoot Inquiry (CH / FR / UK / HU / US)",
                        "跨国视频拍摄需求（全欧洲 / 瑞士 / 法国 / 英国 / 匈牙利 / 美国）",
                        "Aanvraag Pan-Europa / VS Productie"
                      )
                    )
                  }
                  className="px-4 py-2 bg-[#141413] hover:bg-[#D94E28] text-white font-mono text-[10px] uppercase tracking-widest transition-colors cursor-pointer"
                >
                  {t("Book EU / US Crew", "预约欧洲 / 美国团队", "Boek EU / VS Crew")}
                </button>
              </div>
            </div>

            {/* Corridor 02: China Line Production & Film/TV Association Support */}
            <div className="p-6 bg-[#F6F4EF] border border-[#141413]/10 flex flex-col justify-between gap-5">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#D94E28] mb-2">
                  {t(
                    "02 · For US & European Teams Filming in China",
                    "02 · 欧美客户来华拍摄协拍 · 影视协会深度合作",
                    "02 · Voor Europese & Amerikaanse Teams in China"
                  )}
                </div>
                <h4 className="text-xl font-serif text-[#141413] mb-2.5">
                  {t(
                    "China Fixer Network, Gear & Film/TV Association Support",
                    "中国庞大拍摄人脉：本地器材、制片统筹与电影电视剧协会协拍",
                    "China Fixer Netwerk, Apparatuur & Film-/TV-Verenigingen"
                  )}
                </h4>
                <p className="text-xs md:text-sm text-[#141413]/75 font-light leading-relaxed mb-4">
                  {t(
                    "Backed by deep partnerships with local Film & Television Associations across China (Shanghai, Beijing, Shenzhen, Chengdu). We solve municipal permits, local ARRI/RED rentals, studio stages, and bilingual HOD crews for Western agencies.",
                    "在中国各地拥有深厚的影视制片人脉资源，并与地方电影电视剧协会深度合作：协助欧美品牌与海外制作团队解决在华拍摄许可审批、ARRI/RED 本地器材调配、专业制片统筹与场地难题。",
                    "Dankzij onze diepgaande samenwerking met lokale Film- en Televisieverenigingen in China regelen wij vergunningen, lokale ARRI/RED-apparatuur en tweetalige crews voor westerse teams."
                  )}
                </p>
              </div>
              <div>
                <div className="pt-3 flex flex-wrap gap-1.5 text-[10px] font-mono text-[#141413]/60 mb-3">
                  <Link to="/tournage-chine-fixer" className="px-2 py-0.5 border border-[#141413]/12 hover:border-[#D94E28] hover:text-[#D94E28] transition-colors">FR · Tournage Chine</Link>
                  <Link to="/filmproduktion-china-fixer" className="px-2 py-0.5 border border-[#141413]/12 hover:border-[#D94E28] hover:text-[#D94E28] transition-colors">DE · Filmproduktion China</Link>
                  <Link to="/rodaje-china-fixer" className="px-2 py-0.5 border border-[#141413]/12 hover:border-[#D94E28] hover:text-[#D94E28] transition-colors">ES · Rodaje China</Link>
                  <Link to="/china-productie-fixer" className="px-2 py-0.5 border border-[#141413]/12 hover:border-[#D94E28] hover:text-[#D94E28] transition-colors">NL · Filmen in China</Link>
                  <Link to="/ja-china-film-fixer" className="px-2 py-0.5 border border-[#141413]/12 hover:border-[#D94E28] hover:text-[#D94E28] transition-colors">日本語 · 中国撮影</Link>
                  <Link to="/ko-china-film-fixer" className="px-2 py-0.5 border border-[#141413]/12 hover:border-[#D94E28] hover:text-[#D94E28] transition-colors">한국어 · 중국 촬영</Link>
                </div>
                <div className="pt-4 border-t border-[#141413]/10 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to="/guides/china-film-production-fixer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#141413] hover:text-[#D94E28] transition-colors font-medium"
                  >
                    <span>{t("China Fixer Dossier", "查看中国来华协拍详情", "China Productiedossier")}</span>
                    <ArrowRight size={12} />
                  </Link>
                <button
                  type="button"
                  onClick={() =>
                    onOpenContact?.(
                      "china-fixer",
                      t(
                        "Filming in China Inquiry (Gear, Permits & Association Support)",
                        "欧美团队赴华拍摄协拍需求（器材/制片/影视协会审批）",
                        "Aanvraag Filmen in China (Crew & Vergunningen)"
                      )
                    )
                  }
                  className="px-4 py-2 bg-[#D94E28] hover:bg-[#141413] text-white font-mono text-[10px] uppercase tracking-widest transition-colors cursor-pointer"
                >
                  {t("Book China Fixer", "预约中国协拍制片", "Boek China Fixer")}
                </button>
                </div>
              </div>
            </div>
          </div>
        </EditorialBlock>

        {/* Cross-Border Growth & Specialized Production Formats (6 High-ROI Offerings) */}
        <EditorialBlock id="growth-formats" className="mt-8 p-6 md:p-8 bg-[#ECE8DF]/45 border border-[#141413]/12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#D94E28] block mb-1.5">
                {t("Growth Formats & Specialized Retainers", "出海增长与跨国高客单业务矩阵", "Groeiformaten & Gespecialiseerde Retainers")}
              </span>
              <h3 className="text-2xl md:text-3xl font-serif text-[#141413]">
                {t(
                  "Hardware Launches, Executive IP, EU Entry & Micro-Dramas",
                  "众筹出海 · 高管随行IP · 欧盟落地视觉 · 微短剧与返单包月",
                  "Hardware-lanceringen, Executive IP, EU-entree & Micro-drama's"
                )}
              </h3>
            </div>
            <p className="text-xs font-mono text-[#141413]/65 max-w-md">
              {t(
                "Engineered directly from YEAH Agency's EU/US/China crews, Tram Dating broadcast pipeline, and Dutch corporate desk.",
                "深度打通欧美实拍、中国影视协会资源、《Tram Dating》综艺制片与荷兰公司落地咨询优势。",
                "Direct gebouwd op onze EU/VS/China-crews, Tram Dating-ervaring en Nederlandse adviespraktijk."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Format 01: Kickstarter & Dual-Continent B2B */}
            <div className="p-5 bg-white border border-[#141413]/12 flex flex-col justify-between gap-4">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#D94E28] mb-1.5">
                  {t("01 · Hardware & Dual-Site B2B · From €1,800+", "01 · 众筹出海 & 中欧双端背书 · €1,800 起", "01 · Crowdfunding & Dual-Site B2B · Vanaf €1.800+")}
                </div>
                <h4 className="text-lg font-serif text-[#141413] mb-2">
                  {t(
                    "Kickstarter Launches & China–EU B2B Trust Films",
                    "Kickstarter 硬件出海广告 & 中欧工厂/客户双端背书片",
                    "Kickstarter Campagnes & China–EU B2B Bedrijfsfilms"
                  )}
                </h4>
                <p className="text-xs text-[#141413]/75 font-light leading-relaxed">
                  {t(
                    "Shoot European actors & street proof in EU/US, pair with China factory engineering via our Mainland crew, plus black-friday/holiday AI seasonal ad refreshes built from original product footage.",
                    "支持产品寄拍：在欧美拍外籍真人口播与实景测评，联动国内智造工厂验厂拍摄，并以「实拍底片+AI换季重塑」极速迭代黑五/圣诞新款投流片。",
                    "Authentieke Europese lifestyle-opnames gecombineerd met Chinese fabrieksproductie plus seizoensgebonden AI-advertenties zonder nieuwe draaidagen."
                  )}
                </p>
              </div>
              <div className="pt-3 border-t border-[#141413]/10 flex flex-wrap items-center justify-between gap-2">
                <Link
                  to="/guides/crowdfunding-b2b-video-europe-china"
                  className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#141413] hover:text-[#D94E28] font-medium"
                >
                  <span>{t("Conversion Brief", "查看众筹/B2B方案", "Bekijk Dossier")}</span>
                  <ArrowRight size={11} />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    onOpenContact?.(
                      "crowdfunding-b2b",
                      t(
                        "Kickstarter / Dual-Continent B2B / Seasonal AI Remix Inquiry",
                        "海外众筹 / 中欧双端B2B背书片 / AI换季返单需求",
                        "Aanvraag Kickstarter / B2B Dual-Continent Video"
                      )
                    )
                  }
                  className="px-3 py-1.5 bg-[#141413] hover:bg-[#D94E28] text-white font-mono text-[10px] uppercase tracking-widest transition-colors cursor-pointer"
                >
                  {t("Book Package", "预约方案", "Boek Pakket")}
                </button>
              </div>
            </div>

            {/* Format 02: 2h Executive IP & EU Branch Visual Pack */}
            <div className="p-5 bg-white border border-[#141413]/12 flex flex-col justify-between gap-4">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#D94E28] mb-1.5">
                  {t("02 · Travel IP & EU Market Entry · €950+ / €1,500+", "02 · 差旅高管IP & 荷兰落地包 · €950+ / €1,500+", "02 · Executive IP & NL Vestigingspakket · €950+")}
                </div>
                <h4 className="text-lg font-serif text-[#141413] mb-2">
                  {t(
                    "2h Executive Travel IP & Branch Launch Visuals",
                    "高管赴欧随行 2h IP 包 & 分公司落地首月视觉包",
                    "2u Executive Travel IP & NL Marktintroductie Pakket"
                  )}
                </h4>
                <p className="text-xs text-[#141413]/75 font-light leading-relaxed">
                  {t(
                    "Extract 1 flagship film + 15 bilingual LinkedIn/WeChat clips in 2 hours during Amsterdam/EU trips—or bundle Day-1 office, warehouse & English founder films when opening your Dutch Branch/EPR entity.",
                    "趁高管赴欧参展或出差抽 2 小时，一次性拍完 1 条故事主片+15条双语口播切片；或随荷兰分公司/EPR合规同步交付海外仓、团队实拍与英文宣传片。",
                    "Maak in 2 uur 15 tweetalige LinkedIn/WeChat-clips tijdens een zakenreis, of bundel kantoor- en teamvideo's bij de start van uw Nederlandse Bijkantoor/BV."
                  )}
                </p>
              </div>
              <div className="pt-3 border-t border-[#141413]/10 flex flex-wrap items-center justify-between gap-2">
                <Link
                  to="/guides/executive-ip-microdrama-europe-production"
                  className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#141413] hover:text-[#D94E28] font-medium"
                >
                  <span>{t("IP & Entry Guide", "查看高管IP/落地包", "Bekijk IP Dossier")}</span>
                  <ArrowRight size={11} />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    onOpenContact?.(
                      "executive-ip",
                      t(
                        "2h Executive Travel IP / EU Market-Entry Launch Visual Inquiry",
                        "高管赴欧随行2小时IP包 / 荷兰分公司首月视觉包咨询",
                        "Aanvraag Executive IP / NL Vestiging Visueel Pakket"
                      )
                    )
                  }
                  className="px-3 py-1.5 bg-[#141413] hover:bg-[#D94E28] text-white font-mono text-[10px] uppercase tracking-widest transition-colors cursor-pointer"
                >
                  {t("Book Slot", "锁定档期", "Boek Slot")}
                </button>
              </div>
            </div>

            {/* Format 03: Overseas Micro-Drama & Remote B-Roll Retainers */}
            <div className="p-5 bg-white border border-[#141413]/12 flex flex-col justify-between gap-4">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#D94E28] mb-1.5">
                  {t("03 · Broadcast Co-Prod & Retainers · €500+ / Custom", "03 · 出海微短剧承制 & 欧美代采订阅 · €500+ / 定制", "03 · Micro-Drama Coproductie & B-Roll Abonnement")}
                </div>
                <h4 className="text-lg font-serif text-[#141413] mb-2">
                  {t(
                    "EU Micro-Drama / Variety & Remote B-Roll Packs",
                    "海外微短剧/品牌微综艺欧洲承制 & 实景素材代采包月",
                    "Europese Micro-Drama Productie & Remote B-Roll Packs"
                  )}
                </h4>
                <p className="text-xs text-[#141413]/75 font-light leading-relaxed">
                  {t(
                    "Built by the creators of 'Tram Dating': multi-cam permits & European actors for overseas micro-dramas, plus recurring €500+/4h European street/retail B-Roll packs for e-commerce brands & MCNs.",
                    "依托《Tram Dating》原班制片管线承接出海短剧、跨文化街头综艺与外籍演员/许可统筹；同步面向跨境卖家提供 €500+/半天的欧美实景 4K 原素材代采订阅。",
                    "Opgezet door de makers van 'Tram Dating': vergunningen en cast voor Europese micro-drama's plus maandelijkse 4K B-Roll-pakketten (€500+/4u)."
                  )}
                </p>
              </div>
              <div className="pt-3 border-t border-[#141413]/10 flex flex-wrap items-center justify-between gap-2">
                <Link
                  to="/guides/executive-ip-microdrama-europe-production"
                  className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#141413] hover:text-[#D94E28] font-medium"
                >
                  <span>{t("Co-Prod & Specs", "了解承制与代采细节", "Details & Tarieven")}</span>
                  <ArrowRight size={11} />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    onOpenContact?.(
                      "microdrama-broll",
                      t(
                        "EU Micro-Drama Co-Production / Remote B-Roll Subscription Inquiry",
                        "海外微短剧/品牌微综艺欧洲承制或实景素材代采订阅咨询",
                        "Aanvraag Micro-Drama / Remote B-Roll Abonnement"
                      )
                    )
                  }
                  className="px-3 py-1.5 bg-[#D94E28] hover:bg-[#141413] text-white font-mono text-[10px] uppercase tracking-widest transition-colors cursor-pointer"
                >
                  {t("Inquire Now", "咨询合作", "Vraag Aan")}
                </button>
              </div>
            </div>
          </div>
        </EditorialBlock>

        {/* Nationwide Netherlands City Coverage Strip */}
        <div className="mt-8 p-6 bg-white border border-[#141413]/12">
          <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#D94E28] mb-2">
            {t(
              "All 12 Dutch Provinces · On-Location Film Crews Across The Netherlands",
              "覆盖荷兰 12 省 · 全荷兰主力城市上门实拍网络",
              "Alle 12 Provincies · Videoproductie door Heel Nederland"
            )}
          </div>
          <p className="text-xs md:text-sm text-[#141413]/80 font-light leading-relaxed">
            {t(
              "Amsterdam (RAI / Zuidas / Canal Ring) · Rotterdam (Port / Ahoy) · The Hague / Den Haag (World Forum) · Utrecht (Jaarbeurs / Woerden) · Eindhoven (Brainport / High Tech Campus) · Haarlem · Leiden · Delft · Amstelveen · Schiphol · Almere · Maastricht (MECC) · Groningen · Tilburg · Breda · 's-Hertogenbosch · Arnhem · Nijmegen · Amersfoort · Enschede · Zwolle · Giethoorn.",
              "阿姆斯特丹（RAI / Zuidas / 运河区）· 鹿特丹（港口 / Ahoy）· 海牙（Den Haag / 国际会议中心）· 乌得勒支（Jaarbeurs / 沃尔登）· 埃因霍温（Brainport 科技园）· 哈勒姆 · 莱顿 · 代尔夫特 · 阿姆斯特尔芬 · 史基浦 · 阿尔梅勒 · 马斯特里赫特 · 格罗宁根 · 蒂尔堡 · 布雷达 · 登博世 · 阿纳姆 · 奈梅亨 · 阿默斯福特 · 恩斯赫德 · 兹沃勒 · 羊角村。",
              "Amsterdam (RAI / Zuidas) · Rotterdam (Haven / Ahoy) · Den Haag (World Forum) · Utrecht (Jaarbeurs / Woerden) · Eindhoven (Brainport) · Haarlem · Leiden · Delft · Amstelveen · Schiphol · Almere · Maastricht · Groningen · Tilburg · Breda · 's-Hertogenbosch · Arnhem · Nijmegen · Amersfoort · Enschede · Zwolle · Giethoorn."
            )}
          </p>
        </div>

        {/* European Expo Marketing Manager Playbook: 90-Min LinkedIn Blueprint & EU GDPR/RF Memo */}
        <EditorialBlock id="expo-field-playbook" className="mt-8 bg-white border border-[#141413]/15 p-6 md:p-8 shadow-[0_12px_36px_rgba(20,20,19,0.04)]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 mb-6 border-b border-[#141413]/12">
            <div className="max-w-2xl">
              <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#D94E28] block mb-1.5">
                {t(
                  "For B2B Marketing Managers & Overseas Exhibitors",
                  "写给参展市场经理与品牌出海负责人 · 直接抄作业",
                  "Voor B2B Marketingmanagers & Europese Exposanten"
                )}
              </span>
              <h3 className="text-2xl md:text-3xl font-serif text-[#141413]">
                {t(
                  "90-Minute European Expo Shoot Blueprint & GDPR / RF Compliance Memo",
                  "《欧洲参展 90 分钟高效率素材清单》与《欧洲拍摄 GDPR / 无线麦避坑备忘》",
                  "90-Minuten Beurs Blueprint & AVG / GDPR Filmgids Europa"
                )}
              </h3>
            </div>
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ECE8DF] border border-[#141413]/12 self-start lg:self-auto">
              <button
                type="button"
                onClick={() => setActiveExpoTab("blueprint")}
                className={`px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeExpoTab === "blueprint"
                    ? "bg-[#141413] text-[#F6F4EF] font-medium"
                    : "text-[#141413]/70 hover:text-[#141413]"
                }`}
              >
                {t("01 · 90-Min Shoot Checklist", "01 · 90 分钟 5 问素材清单", "01 · 90-Min Blueprint")}
              </button>
              <button
                type="button"
                onClick={() => setActiveExpoTab("gdpr")}
                className={`px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeExpoTab === "gdpr"
                    ? "bg-[#141413] text-[#F6F4EF] font-medium"
                    : "text-[#141413]/70 hover:text-[#141413]"
                }`}
              >
                {t("02 · GDPR & RF Audio Memo", "02 · GDPR 肖像权与频段避坑", "02 · GDPR & Audio Memo")}
              </button>
            </div>
          </div>

          {activeExpoTab === "blueprint" ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs md:text-sm text-[#141413]/80 font-light leading-relaxed">
                  {t(
                    "Exhibiting at Amsterdam RAI, Hannover Messe, Intersolar Munich, or MWC Barcelona? You do NOT need to halt booth sales for 8 hours. Block just 90 quiet minutes to ask 3 visiting European clients these 5 questions + 20 min hardware B-roll — yielding enough proof clips for 2 full months of LinkedIn B2B trust posts:",
                    "来荷兰 RAI、德国汉诺威、慕尼黑 Intersolar 或巴塞罗那 MWC 参展，不需要停工配合拍摄一整天。只要按这套 5 个问题模板在展位抓 3 位海外客户聊 90 分钟，再配 20 分钟展品特写，就能直接剪出未来 2 个月在 LinkedIn 用的真实客户背书视频，轻松向老板交代参展 ROI：",
                    "Geen hele beursdag blokkeren op RAI, Hannover Messe of MWC: volg deze 5 interviewvragen met 3 bezoekende klanten in 90 minuten voor 2 maanden aan LinkedIn B2B-bewijsmateriaal:"
                  )}
                </p>
                <ol className="space-y-2.5 text-xs text-[#141413]/85 font-light">
                  <li className="p-3 bg-[#F6F4EF] border border-[#141413]/10">
                    <strong className="font-mono text-[#D94E28] mr-2">Q1.</strong>
                    {t(
                      "\"What operational bottleneck made your team look for a European supplier/solution like ours this year?\"",
                      "「是什么具体业务卡点，让您团队今年来展会寻找这类新方案？」（帮客户痛点开场）",
                      "\"Welk concreet knelpunt bracht jullie dit jaar naar een oplossing zoals de onze?\""
                    )}
                  </li>
                  <li className="p-3 bg-[#F6F4EF] border border-[#141413]/10">
                    <strong className="font-mono text-[#D94E28] mr-2">Q2.</strong>
                    {t(
                      "\"Which compliance spec, lead time, or live demo detail stood out most when testing at the booth?\"",
                      "「刚才在展台上手看演示后，哪个技术规格、欧盟合规细节或交付周期最打动您？」",
                      "\"Welke technische specificatie of demo viel vandaag het meeste op?\""
                    )}
                  </li>
                  <li className="p-3 bg-[#F6F4EF] border border-[#141413]/10">
                    <strong className="font-mono text-[#D94E28] mr-2">Q3.</strong>
                    {t(
                      "\"What changed in daily downtime or unit cost after deploying our hardware/software?\"",
                      "「上线或试样后，你们现场效率或维护成本最直观的变化是什么？」",
                      "\"Wat is het merkbare verschil in efficiëntie of kosten sinds de uitrol?\""
                    )}
                  </li>
                  <li className="p-3 bg-[#F6F4EF] border border-[#141413]/10">
                    <strong className="font-mono text-[#D94E28] mr-2">Q4.</strong>
                    {t(
                      "\"What would you tell an industry peer who is hesitant to switch vendors across Europe?\"",
                      "「如果同行还在犹豫要不要从传统欧系/旧方案切换过来，您会给他们什么真实建议？」",
                      "\"Wat zou u een branchegenoot adviseren die nog twijfelt om over te stappen?\""
                    )}
                  </li>
                  <li className="p-3 bg-[#F6F4EF] border border-[#141413]/10">
                    <strong className="font-mono text-[#D94E28] mr-2">Q5.</strong>
                    {t(
                      "\"Looking ahead 12 months, what milestone are our two teams scaling next in Europe?\"",
                      "「展望未来 12 个月，两家团队在欧洲下一阶段最期待共同落地的里程碑是什么？」",
                      "\"Welke mijlpaal gaan onze teams de komende 12 maanden samen in Europa realiseren?\""
                    )}
                  </li>
                </ol>
              </div>
              <div className="lg:col-span-5 p-6 bg-[#F6F4EF] border border-[#141413]/12 space-y-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] block">
                  {t("90-Minute Schedule Allocation", "90 分钟现场时间分配表", "90-Minuten Tijdschema")}
                </span>
                <div className="space-y-2.5 text-xs font-mono text-[#141413]/85 tabular-nums">
                  <div className="flex justify-between border-b border-[#141413]/10 pb-2">
                    <span>00–15 min</span>
                    <span className="font-sans font-light">{t("Mic check + booth framing away from aisle glare", "选角避光 + 双频段无线麦测试", "Geluidstest + rustig standhoekje")}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#141413]/10 pb-2">
                    <span>15–60 min</span>
                    <span className="font-sans font-light">{t("3× 12-min overseas client / partner interviews", "连续拍摄 3 位海外客户/渠道商快访（各 12 分钟）", "3× 12-min korte klantinterviews")}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#141413]/10 pb-2">
                    <span>60–80 min</span>
                    <span className="font-sans font-light">{t("Product macro hands-on + crowd energy B-roll", "硬件屏幕操作特写 + 展台洽谈氛围空镜", "Productdetail shots + standdrukte")}</span>
                  </div>
                  <div className="flex justify-between pb-1">
                    <span>80–90 min</span>
                    <span className="font-sans font-light">{t("Country Lead 30s LinkedIn intro & wrap", "欧洲区负责人 30 秒结尾呼吁与数据备份", "30s Directie intro & back-up")}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const text = `90-Min EU Expo Interview Blueprint (5 Questions):\n1. What operational bottleneck made your team look for a solution like ours this year?\n2. Which compliance spec, lead time, or demo detail stood out most at the booth?\n3. What changed in daily efficiency or cost after testing/deploying?\n4. What would you tell a European peer hesitant to switch vendors?\n5. What milestone are we scaling next over the next 12 months?`;
                    navigator.clipboard?.writeText(text);
                    setCopiedBlueprint(true);
                    setTimeout(() => setCopiedBlueprint(false), 2200);
                  }}
                  className="w-full py-2.5 px-4 bg-[#141413] hover:bg-[#D94E28] text-white font-mono text-[11px] uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copiedBlueprint ? <Check size={13} /> : <Copy size={13} />}
                  <span>
                    {copiedBlueprint
                      ? t("5-Question Checklist Copied!", "已复制 5 问采访清单！", "5-Vragenlijst Gekopieerd!")
                      : t("Copy 5-Question Script for Your Team", "一键复制给团队照抄使用", "Kopieer 5-Vragenlijst")}
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs font-light leading-relaxed text-[#141413]/80">
              <div className="p-5 bg-[#F6F4EF] border border-[#141413]/12">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#D94E28] mb-2">
                  01 · {t("GDPR / AVG & KunstUrhG Portrait Rules", "肖像权与 GDPR 什么能拍、什么不能拍", "AVG / GDPR Portretrecht")}
                </div>
                <p>
                  {t(
                    "In the Netherlands & Germany, wide atmospheric crowd shots across official trade-fair aisles are generally fine for B2B recaps—but zooming closely onto recognizable passersby, visitor lanyard name badges, or private screen quotes without a signed 1-tap release invites GDPR/DPA takedown notices.",
                    "在荷兰及德国展会，正常距离拍摄大场景走道人群通常合规；但切忌用长焦特写未授权路人的清晰正脸、胸牌姓名或电脑屏幕上的私密报价单。凡是出镜开口或单独特写的海外客户，我们现场均备有 10 秒电子版 GDPR 肖像授权卡签字留档。",
                    "Overzichtsshots van beursgangpaden zijn gangbaar, maar close-ups van herkenbare bezoekersbadges of schermen vereisen expliciete toestemming."
                  )}
                </p>
              </div>
              <div className="p-5 bg-[#F6F4EF] border border-[#141413]/12">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#D94E28] mb-2">
                  02 · {t("Neighboring Booth IP & Hall Accreditation", "邻近竞品背景避让与展馆媒体证", "Concurrenten & Beursaccreditatie")}
                </div>
                <p>
                  {t(
                    "Never leave adjacent competitors' branding or NDA prototypes sitting in shallow background blur—angle interviews slightly inward toward your own architecture. Major halls (RAI, Hannover, Messe München, Fira Barcelona) also require exhibitor filming notices or official press/photo permits.",
                    "很多国内团队在展台随手拍采访，把对面竞品大 Logo 或未公开样机参数拍进背景里造成公关风险。此外 RAI、慕尼黑与汉诺威展馆需提前确认参展商自用拍摄报备，避免被保安中途叫停设备。",
                    "Vermijd logo's van concurrerende stands in de achtergrond en meld filmopnames vooraf bij de beursorganisatie (RAI / Messe)."
                  )}
                </p>
              </div>
              <div className="p-5 bg-[#F6F4EF] border border-[#141413]/12">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#D94E28] mb-2">
                  03 · {t("Beat 2.4GHz Expo Wireless Interference", "欧洲展馆无线麦频段防断频方案", "2.4GHz Interferentie in Beurshallen")}
                </div>
                <p>
                  {t(
                    "Consumer 2.4 GHz wireless mics routinely stutter inside dense halls like MWC or IBC due to thousands of Wi-Fi beacons. We run EU-allocated UHF RF bands paired with onboard 32-bit float bodypack recording—zero dropped syllables.",
                    "在 MWC、IBC 或汉诺威等高密度展馆，常见消费级 2.4GHz 无线麦极易受海量 Wi-Fi 与蓝牙信号干扰出现爆音卡顿。我们全部使用符合欧洲 UHF 合法频段的专业无线系统 + 发射器内置 32-bit 防爆音本地备份，确保高管采访零失误。",
                    "Consumenten-microfoons op 2.4 GHz storen in drukke beurshallen; wij gebruiken legale EU UHF-frequenties plus interne 32-bit float back-up."
                  )}
                </p>
              </div>
            </div>
          )}
        </EditorialBlock>

        <div className="mt-6 p-6 bg-[#ECE8DF]/70 border border-[#141413]/10 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs font-mono text-[#141413]/75">
          <span>
            {t(
              "All packages include €0 travel within Amsterdam Ring A10 (€0.23–€0.35/km across NL), commercial music license, and official Dutch 21% BTW invoicing (KVK 76958663).",
              "以上报价均免阿姆斯特丹 Ring A10 内交通费（荷兰外埠 €0.23–€0.35/km），含商用音乐授权及荷兰正规 21% BTW 企业发票（KVK 76958663）。",
              "Alle pakketten zijn inclusief €0 reiskosten binnen Ring A10 Amsterdam (€0,23–€0,35/km buiten Ring A10), muzieklicentie en officiële 21% BTW factuur."
            )}
          </span>
          <Link
            to="/services/creative-agency"
            className="text-[#D94E28] hover:text-[#141413] uppercase tracking-wider font-medium shrink-0 inline-flex items-center gap-1.5"
          >
            <span>{t("View Equipment & Full Subpage →", "查看器材清单与作品全页 →", "Bekijk Apparatuur & Portfolio →")}</span>
          </Link>
        </div>
      </div>

      <CaseVideoPlayerModal
        activeCase={activeStoryboardModal?.cs ?? null}
        initialFrameIndex={activeStoryboardModal?.frame ?? 0}
        playableCases={allInteractiveCases}
        onSelectCase={(nextCase) => setActiveStoryboardModal({ cs: nextCase, frame: 0 })}
        onClose={() => setActiveStoryboardModal(null)}
      />
    </section>
  );
};

// --- Interactive Selected Works Deck (Scrubbable & Clickable Highlight Reel) ---

const FEATURED_CASE_IDS = [
  "case-aspadz-fatbike",
  "case-event-rai-amsterdam",
  "case-ai-motorsport-blue",
  "case-ai-winter-festival",
  "case-hanshow-budapest",
  "case-tram-dating",
];

const InteractiveShowcaseReel = () => {
  const { lang, t } = useLanguage();
  const [activeVideoCase, setActiveVideoCase] = useState<CaseStudy | null>(null);
  const featuredCases = FEATURED_CASE_IDS
    .map((id) => CASE_STUDIES.find((c) => c.id === id))
    .filter((c): c is CaseStudy => Boolean(c))
    .map((c) => getLocalizedCase(c, lang));
  const playableCases = CASE_STUDIES.filter((c) =>
    Boolean(c.embedUrl || c.galleryImages?.length)
  ).map((c) => getLocalizedCase(c, lang));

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
      id="work"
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
                {currentCase.embedUrl || currentCase.galleryImages?.length ? (
                  <button
                    type="button"
                    onClick={() => setActiveVideoCase(currentCase)}
                    data-cursor={currentCase.embedUrl ? "PLAY FILM ▶" : "STORYBOARD ⊞"}
                    className="block w-full h-full relative cursor-pointer text-left focus:outline-none"
                    aria-label={t(`Open ${currentCase.title}`, `查看 ${currentCase.title}`, `Bekijk ${currentCase.title}`)}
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
                        {currentCase.embedUrl ? (
                          <Play size={22} className="ml-0.5 fill-current" />
                        ) : (
                          <Layers size={22} />
                        )}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 z-10 bg-[#D94E28] text-white px-3 py-1 text-[10px] font-mono uppercase tracking-widest flex items-center gap-1.5 shadow-sm">
                      {currentCase.embedUrl ? (
                        <>
                          <Play size={10} className="fill-current" />
                          <span>{t("Play Film", "直接播放短片", "Bekijk Video")}</span>
                        </>
                      ) : (
                        <>
                          <Layers size={10} />
                          <span>
                            {lang === "zh"
                              ? `浏览 ${currentCase.galleryImages?.length || 0} 帧分镜`
                              : lang === "nl"
                              ? `Bekijk ${currentCase.galleryImages?.length || 0} Frames`
                              : `Inspect ${currentCase.galleryImages?.length || 0} Frames`}
                          </span>
                        </>
                      )}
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
                  {(currentCase.embedUrl || currentCase.galleryImages?.length) && (
                    <button
                      type="button"
                      onClick={() => setActiveVideoCase(currentCase)}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#D94E28] text-white hover:bg-[#141413] font-mono text-xs uppercase tracking-widest transition-colors font-medium whitespace-nowrap cursor-pointer"
                    >
                      {currentCase.embedUrl ? (
                        <>
                          <Play size={13} className="fill-current" />
                          <span>{t("Play Film", "直接播放短片", "Bekijk Video")}</span>
                        </>
                      ) : (
                        <>
                          <Layers size={13} />
                          <span>{t("Inspect Storyboard", "查看分镜案例图", "Bekijk Storyboard")}</span>
                        </>
                      )}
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
  const { t } = useLanguage();
  const workflowSteps = [
    {
      num: "01 · 24h Turnaround",
      title: t("Brief, Treatment & Exact Quote", "沟通需求 · 24 小时出分镜与报价", "Briefing, Script & Vaste Offerte"),
      desc: t(
        "Share your launch date, venue (RAI Amsterdam, office, or street locations), and format targets. Receive a clear call sheet and fixed-fee proposal within 24 business hours.",
        "告诉我们拍摄时间、地点（阿姆斯特丹 RAI 展馆、公司实景或街头外景）与成片规格，24 小时内提供明确分镜思路与一口价报价单。",
        "Deel je datum, locatie en doelformat. Binnen 24 kantooruren ontvang je een helder draaiboek en een vaste prijsopgave."
      ),
    },
    {
      num: "02 · On-Location Execution",
      title: t("Bilingual Cinema Shoot in AMS & EU", "阿姆斯特丹及欧洲实地多机位拍摄", "Opnames Op Locatie in NL & Europa"),
      desc: t(
        "Our in-house DoP, lighting lead, and bilingual producer arrive ready with ARRI/RED/Sony Cinema rigs and wireless interview audio — €0 travel fee inside Ring A10.",
        "自营摄影指导、灯光师与双语制片携带 4K/6K 电影机及无线访谈收音准时进场，阿姆斯特丹 A10 环线内免差旅费。",
        "Ons eigen camerateam met bioscoopoptiek, lichtset en draadloze audio draait direct op locatie — €0 reiskosten binnen Ring A10."
      ),
    },
    {
      num: "03 · 7-Day Master Delivery",
      title: t("Edit, DaVinci Color & Multi-Ratio Cuts", "剪辑调色与多比例商业母带交付", "Montage, Grading & Levering in 7 Dagen"),
      desc: t(
        "Receive calibrated 16:9 brand masters plus 9:16 social cutdowns within 7 business days (48h rush available for trade shows), backed by 2 included revision rounds.",
        "7 个工作日内交付 16:9 横屏主片与 9:16 竖屏切片（展会支持 48 小时加急出片），均包含 2 轮免费修改与商用音乐授权。",
        "Binnen 7 werkdagen ontvang je 16:9 masters én 9:16 social cutdowns (48u spoed optioneel), inclusief 2 revisierondes."
      ),
    },
  ];

  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-32 px-6 md:px-12 bg-[#161514] text-[#F6F4EF] border-b border-white/10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none">
        <div
          className="absolute -top-40 right-[-10%] w-[540px] h-[540px] rounded-full opacity-25 blur-[130px]"
          style={{
            background: "radial-gradient(circle, rgba(217,78,40,0.42) 0%, rgba(22,21,20,0) 70%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <EditorialBlock className="lg:col-span-5">
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-3">
              {t("Production Workflow", "标准化制片交付流程", "Productieproces")}
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#F6F4EF] mb-6 leading-tight text-balance">
              {t(
                "How We Take Your Shoot From Brief to Broadcast.",
                "从开机需求到成片上线，三步可控落地交付。",
                "In Drie Heldere Stappen Van Briefing Tot Oplevering."
              )}
            </h2>
            <p className="text-[#F6F4EF]/75 font-light leading-relaxed text-base mb-8">
              {t(
                "International brands and Amsterdam exhibitors rely on predictable timelines, clear local Dutch invoicing (21% BTW), and crews fluent in English, Dutch, and Mandarin.",
                "欧洲本土企业与出海参展品牌看重确定性：明确排期、荷兰正规 21% BTW 发票，以及无需翻译转达的三语现场沟通效率。",
                "Internationale merken en exposanten kiezen voor vaste deadlines, heldere Nederlandse BTW-facturatie en directe drietalige communicatie."
              )}
            </p>

            <div className="pt-8 border-t border-white/15 grid grid-cols-3 gap-6 text-left">
              <div>
                <span className="text-2xl md:text-3xl font-serif text-white block tabular-nums">
                  24h
                </span>
                <span className="text-[10px] font-mono text-[#F6F4EF]/55 uppercase tracking-wider">
                  {t("Quote SLA", "报价响应", "Offerte Binnen")}
                </span>
              </div>
              <div>
                <span className="text-2xl md:text-3xl font-serif text-white block tabular-nums">
                  7 Days
                </span>
                <span className="text-[10px] font-mono text-[#F6F4EF]/55 uppercase tracking-wider">
                  {t("Master Edit", "成品交期", "Oplevertijd")}
                </span>
              </div>
              <div>
                <span className="text-xl md:text-2xl font-serif text-[#D94E28] block tabular-nums">
                  76958663
                </span>
                <span className="text-[10px] font-mono text-[#F6F4EF]/55 uppercase tracking-wider">
                  KVK-nummer
                </span>
              </div>
            </div>
          </EditorialBlock>

          <div className="lg:col-span-7 grid grid-cols-1 gap-4">
            {workflowSteps.map((step) => (
              <div
                key={step.num}
                className="p-8 bg-white/[0.04] border border-white/10"
              >
                <span className="text-xs font-mono text-[#D94E28] block mb-2">{step.num}</span>
                <h3 className="text-lg md:text-xl font-serif text-white mb-2">{step.title}</h3>
                <p className="text-xs md:text-sm text-[#F6F4EF]/70 leading-relaxed font-light">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Contact & Direct Booking Section ---

const Contact = ({ onOpenContact }: { onOpenContact?: (practiceId?: string, defaultSubject?: string) => void }) => {
  const { lang, t } = useLanguage();
  const shootOptions = [
    {
      id: "brand-film",
      label: t("Brand Commercial (€1,800+)", "品牌商业广告 (€1,800+)", "Bedrijfsfilm (€1.800+)"),
    },
    {
      id: "rai-expo",
      label: t("RAI Expo · IBC / Money20/20 (€950+)", "RAI 展会 · IBC / GreenTech (€950+)", "RAI Beurs · IBC / Money20/20 (€950+)"),
    },
    {
      id: "social-reels",
      label: t("Horeca / TikTok & Reels (€850+)", "餐饮新店探店 / TikTok (€850+)", "Horeca / TikTok Reels (€850+)"),
    },
    {
      id: "ecommerce-product",
      label: t("Bol.com / Shopify Product Video (€850+)", "Bol.com / 独立站产品视频 (€850+)", "Bol.com / Productvideo (€850+)"),
    },
    {
      id: "surprise-proposal",
      label: t("Surprise Proposal / Couple Reel (€550+)", "阿姆斯特丹求婚 / 情侣短片 (€550+)", "Verrassingsaanzoek / Koppel (€550+)"),
    },
    {
      id: "crew-hire",
      label: t("Local Fixer / B-Roll Crew (€500+/4h)", "本地代采 / B-Roll 纯拍 (€500+/半天)", "Lokale Fixer / B-Roll (€500+/4u)"),
    },
    {
      id: "ai-video",
      label: t("AI Commercial Video & Concept Film (€850+)", "AI 商业视频与概念短片 (€850+)", "AI Commerciële Video (€850+)"),
    },
    {
      id: "europe-usa-shoot",
      label: t("Pan-Europe & USA Shoot (CH/FR/UK/HU/US)", "全欧洲及美国拍摄 (瑞士/法/英/匈/美)", "Europa & VS Productie (CH/FR/VK/HU/VS)"),
    },
    {
      id: "china-fixer",
      label: t("Filming in China (Gear & Association Fixer)", "欧美团队赴华拍摄 (器材/制片/影视协会)", "Filmen in China (Crew & Vergunningen)"),
    },
    {
      id: "crowdfunding-b2b",
      label: t("Kickstarter / China–EU B2B & AI Remix (€1,800+)", "Kickstarter 众筹 / 中欧双端背书 / AI换季 (€1,800+)", "Kickstarter / Dual-Site B2B & AI (€1.800+)"),
    },
    {
      id: "executive-ip",
      label: t("2h Executive Travel IP / EU Entry Pack (€950+)", "高管赴欧2h IP包 / 荷兰落地视觉包 (€950+)", "2u Executive IP / NL Vestigingspakket (€950+)"),
    },
    {
      id: "microdrama-broll",
      label: t("EU Micro-Drama / Variety & B-Roll Sub (€500+)", "出海微短剧欧洲承制 / B-Roll 代采订阅 (€500+)", "EU Micro-Drama / Remote B-Roll Abonnement"),
    },
    {
      id: "video-rescue",
      label: t("24h Emergency Crew €1,000+ / Edit €1,100+ (2× Rate)", "24h 影视急救：补拍 €1,000+ / 剪辑 €1,100+（2 倍）", "24u Spoed Crew €1.000+ / Montage €1.100+ (2×)"),
    },
  ];

  const [selectedShoot, setSelectedShoot] = useState<string>(shootOptions[0].label);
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
            {t("Book Your Shoot", "档期确认与拍摄咨询", "Boek Je Productie")}
          </span>
          <h2 className="text-4xl md:text-6xl font-serif text-[#141413] mb-6 text-balance">
            {lang === "zh" ? (
              <>
                获取拍摄档期与<span className="italic font-normal"> 24 小时报价</span>
              </>
            ) : lang === "nl" ? (
              <>
                Check Beschikbaarheid &amp; <span className="italic font-normal">Offerte</span>
              </>
            ) : (
              <>
                Check Shoot Availability &amp; <span className="italic font-normal">Quote</span>
              </>
            )}
          </h2>
          <p className="text-base md:text-xl text-[#141413]/70 font-light max-w-2xl mx-auto mb-12">
            {t(
              "Pick your production format below to email our Amsterdam producers directly, reach us on WhatsApp or WeChat, or submit a brief.",
              "选择您的拍摄需求类型后，请优先发送邮件至 info@yeah-amsterdam.nl 对接阿姆斯特丹制片团队，也可通过 WhatsApp、微信或在线简报联系。",
              "Kies hieronder uw gewenste videoformaat om direct te e-mailen naar onze Amsterdamse producers, of neem contact op via WhatsApp of WeChat."
            )}
          </p>
        </EditorialBlock>

        <EditorialBlock delay={0.1} className="bg-white border border-[#141413]/12 p-6 md:p-8 rounded-sm text-left max-w-3xl mx-auto mb-10 shadow-[0_16px_40px_rgba(20,20,19,0.05)]">
          <label className="text-xs font-mono uppercase tracking-widest text-[#141413]/60 block mb-3">
            {t("What Are You Planning to Film?", "您计划拍摄的项目类型：", "Wat Wil Je Laten Filmen?")}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {shootOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedShoot(opt.label)}
                className={cn(
                  "relative p-3.5 text-left text-xs font-mono uppercase tracking-wider border transition-colors flex items-center justify-between cursor-pointer z-10",
                  selectedShoot === opt.label
                    ? "text-[#F6F4EF] border-[#141413] font-medium"
                    : opt.id === "video-rescue"
                    ? "bg-[#D94E28]/8 text-[#141413] border-[#D94E28]/35 hover:border-[#D94E28]"
                    : "bg-[#F6F4EF] text-[#141413]/75 border-[#141413]/12 hover:border-[#D94E28] hover:text-[#141413]"
                )}
              >
                {selectedShoot === opt.label && (
                  <motion.span
                    layoutId="contact-practice-bg"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-[#141413] -z-10"
                  />
                )}
                <span className="inline-flex items-center gap-2">
                  {opt.id === "video-rescue" && <Zap size={13} className="text-[#D94E28] fill-current shrink-0" />}
                  <span>{opt.label}</span>
                </span>
                {selectedShoot === opt.label && <CheckCircle2 size={14} className="text-[#D94E28]" />}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-4 border-y border-[#141413]/10 mb-6">
            <a
              href={`mailto:info@yeah-amsterdam.nl?subject=${encodeURIComponent(`Shoot Inquiry: ${selectedShoot}`)}`}
              onClick={() => handleCopy("info@yeah-amsterdam.nl", "email")}
              className="p-3.5 bg-[#F6F4EF] hover:bg-[#ECE8DF] border border-[#D94E28]/35 hover:border-[#D94E28] rounded-sm transition-colors flex items-center justify-between gap-2 text-left cursor-pointer"
              title={t("Email or copy address", "点击写邮件或复制邮箱", "Mail of kopieer e-mailadres")}
            >
              <div className="min-w-0">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] block mb-0.5">
                  {t("Email · Preferred", "优先 · 官方邮箱", "E-mail · Voorkeur")}
                </span>
                <span className="text-xs font-mono font-semibold text-[#141413] truncate block">
                  {copiedField === "email" ? t("Copied!", "已复制！", "Gekopieerd!") : "info@yeah-amsterdam.nl"}
                </span>
              </div>
              {copiedField === "email" ? (
                <Check size={15} className="text-[#D94E28] shrink-0" />
              ) : (
                <Mail size={15} className="text-[#D94E28] shrink-0" />
              )}
            </a>

            <a
              href={`https://wa.me/31613939949?text=${encodeURIComponent(
                `Hi YEAH Agency, I would like to inquire about: ${selectedShoot}`
              )}`}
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
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#141413]/60 block mb-0.5">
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
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[#141413]/70">
              <ShieldCheck size={14} className="text-[#D94E28]" />
              <span>{t("KVK-nummer: 76958663 · Official 21% BTW Invoice", "KVK 商会注册号：76958663 · 正规 21% BTW 发票", "KVK-nummer: 76958663 · Officiële 21% BTW Factuur")}</span>
            </div>

            <MagneticWrapper>
              <button 
                type="button"
                onClick={() => onOpenContact?.("video-production", selectedShoot)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-[#D94E28] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#141413] transition-colors font-medium cursor-pointer"
              >
                {t("Send Production Brief", "提交拍摄需求简报", "Verstuur Briefing")} <ArrowRight size={14} />
              </button>
            </MagneticWrapper>
          </div>
        </EditorialBlock>

        <EditorialBlock delay={0.16}>
          <p className="text-xs font-mono text-[#141413]/50 tracking-wider">
            {t(
              "Quotes and shoot availability confirmed within 24 business hours (CET).",
              "阿姆斯特丹时间 (CET) 工作日 24 小时内确认拍摄档期与正式报价。",
              "Offerte en beschikbaarheid bevestigd binnen 24 kantooruren (CET)."
            )}
          </p>
        </EditorialBlock>
      </div>
    </section>
  );
};

// --- Footer ---

const Footer = ({ onOpenContact }: { onOpenContact?: () => void }) => {
  const { t } = useLanguage();
  const { realm, hostRealm } = useDomainRealm();
  const homePath = getRealmHomePath(realm, hostRealm);

  return (
    <footer className="py-16 px-6 md:px-12 bg-[#ECE8DF] text-[#141413]/75 border-t border-[#141413]/12">
      <EditorialBlock className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#141413]/12">
          
          <div className="md:col-span-5">
            <span className="text-2xl font-serif text-[#141413] tracking-widest uppercase block mb-3">YEAH</span>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D94E28] mb-6">
              {realm === "advisory"
                ? t("Corporate & Regulatory Advisory · Amsterdam", "荷兰企业落地与合规咨询 · 阿姆斯特丹", "Zakelijk & Juridisch Advies · Amsterdam")
                : realm === "tech"
                ? t("Technology & Cloud Engineering · Amsterdam", "软件研发与企业技术工程 · 阿姆斯特丹", "Technologie & Softwareontwikkeling · Amsterdam")
                : realm === "wedding"
                ? t("Wedding Cinema & Photography · Amsterdam & Europe", "阿姆斯特丹与欧洲目的地婚礼电影", "Trouwfilms & Bruidsfotografie · Amsterdam")
                : t("Commercial Video Production Studio · Amsterdam", "阿姆斯特丹商业影视制片工作室 · 荷兰", "Commerciële Videoproductie Studio · Amsterdam")}
            </p>
            <p className="text-xs text-[#141413]/70 leading-relaxed max-w-sm font-light mb-4">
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
            <p className="text-xs font-mono text-[#141413]/80">
              KVK-nummer: 76958663
            </p>
          </div>

          <div className="md:col-span-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#141413] block mb-4 font-medium">
              {realm === "advisory"
                ? t("Advisory Dossiers & Guides", "企业咨询专项与指南", "Advies & Gidsen")
                : realm === "tech"
                ? t("Systems & Engineering", "技术产品与系统", "Systemen & Documentatie")
                : realm === "wedding"
                ? t("Collections & Destinations", "婚礼套系与拍摄地", "Pakketten & Locaties")
                : t("Studio & Rate Cards", "视频制片业务与报价指南", "Studio & Tarieven")}
            </span>
            <ul className="space-y-2 text-xs font-mono text-[#141413]/70">
              {realm === "advisory" ? (
                <>
                  <li>
                    <Link to={homePath} className="hover:text-[#D94E28] transition-colors">
                      {t("Corporate Advisory Overview", "荷兰企业咨询服务总览", "Overzicht Bedrijfsadvies")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/dutch-branch-office-formation" className="hover:text-[#D94E28] transition-colors">
                      {t("Dutch Branch Office & BV Setup Guide", "荷兰开分公司与 BV 设立全指南", "Gids Bijkantoor & BV Oprichting")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/dutch-epr-packaging-weee-compliance" className="hover:text-[#D94E28] transition-colors">
                      {t("EU New Energy Battery & EPR Compliance", "欧盟新能源电池与荷兰 EPR 合规", "EU Batterij & EPR Compliance")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/netherlands-personnel-dispatch-kennismigrant" className="hover:text-[#D94E28] transition-colors">
                      {t("IND Kennismigrant Visas & EOR Dispatch", "高技术移民工签与合规派遣指南", "Kennismigrant & EOR Gids")}
                    </Link>
                  </li>
                </>
              ) : realm === "tech" ? (
                <>
                  <li>
                    <Link to={homePath} className="hover:text-[#D94E28] transition-colors">
                      {t("Technology & Enterprise Systems", "企业软件与技术架构总览", "Technologie & Systemen")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/driveviewer-ios-enterprise-software-amsterdam" className="hover:text-[#D94E28] transition-colors">
                      {t("DriveViewer iOS & GDPR Cloud Dossier", "DriveViewer iOS 与 GDPR 云白皮书", "DriveViewer & GDPR Cloud Dossier")}
                    </Link>
                  </li>
                </>
              ) : realm === "wedding" ? (
                <>
                  <li>
                    <Link to={homePath} className="hover:text-[#D94E28] transition-colors">
                      {t("Wedding Cinema Showcase", "婚礼电影展示主页", "Trouwfilms Overzicht")}
                    </Link>
                  </li>
                  <li>
                    <a href="#collections" className="hover:text-[#D94E28] transition-colors">
                      {t("Photography & Cinema Collections", "婚礼摄影与电影套系", "Trouwpakketten")}
                    </a>
                  </li>
                  <li>
                    <a href="#locations" className="hover:text-[#D94E28] transition-colors">
                      {t("Castles, Canals & European Locations", "荷兰古堡与欧洲旅拍取景地", "Kastelen & Europese Locaties")}
                    </a>
                  </li>
                  <li>
                    <a href="#wedding-faq" className="hover:text-[#D94E28] transition-colors">
                      {t("Wedding Planning FAQ", "备婚常见问题解答", "Veelgestelde Vragen")}
                    </a>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link to="/services/creative-agency" className="hover:text-[#D94E28] transition-colors">
                      {t("Full Commercial Film Portfolio", "全部商业视频作品案例", "Volledig Videoportfolio")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/videoproductie-amsterdam" className="hover:text-[#D94E28] transition-colors">
                      {t("Videoproductie Amsterdam (NL Rates)", "阿姆斯特丹视频拍摄报价页 (NL)", "Videoproductie Amsterdam Tarieven")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/video-production-amsterdam" className="hover:text-[#D94E28] transition-colors">
                      {t("Commercial Video Production Guide (EN)", "商业视频制片全指南 (EN)", "Video Production Guide (EN)")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/netherlands-video-production-zh" className="hover:text-[#D94E28] transition-colors">
                      {t("Netherlands Production Guide (中文)", "荷兰影视与展会拍摄实操指南 (中文)", "Nederland Productiegids (ZH)")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/europe-usa-video-production" className="hover:text-[#D94E28] transition-colors">
                      {t("Pan-Europe & USA Filming Crew (CH/FR/UK/HU/US)", "全欧洲与美国拍摄指南 (瑞士/法/英/匈/美)", "Europa & VS Videoproductie Gids")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/china-film-production-fixer" className="hover:text-[#D94E28] transition-colors">
                      {t("Filming in China · EU/US Fixer & Associations", "欧美团队来华拍摄协拍 · 影视协会合作", "Filmen in China · Crew & Verenigingen")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/crowdfunding-b2b-video-europe-china" className="hover:text-[#D94E28] transition-colors">
                      {t("Kickstarter Hardware & China–EU B2B Films", "Kickstarter 众筹 & 中欧双端背书片", "Kickstarter & China–EU B2B Video")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/executive-ip-microdrama-europe-production" className="hover:text-[#D94E28] transition-colors">
                      {t("Executive Travel IP & EU Micro-Drama Co-Prod", "高管赴欧IP包 & 海外微短剧欧洲承制", "Executive IP & Micro-Drama Europa")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/wedding-photography-amsterdam" className="hover:text-[#D94E28] transition-colors">
                      {t("Destination Wedding Films Archive", "欧洲目的地婚礼电影专档", "Trouwfilms & Bruidsfotografie")}
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div className="md:col-span-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#141413] block mb-4 font-medium">
              {t("Direct Contact", "直接联系", "Direct Contact")}
            </span>
            <div className="space-y-2 text-xs font-mono text-[#141413]/75">
              <p>{t("Amsterdam, The Netherlands", "荷兰阿姆斯特丹", "Amsterdam, Nederland")}</p>
              <p>
                {t("Email (Preferred):", "优先邮箱:", "E-mail:")}{" "}
                <a
                  href="mailto:info@yeah-amsterdam.nl"
                  className="text-[#141413] font-medium hover:text-[#D94E28] underline underline-offset-4 select-all transition-colors"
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
                  className="text-[#141413] hover:text-[#D94E28] underline underline-offset-4"
                >
                  +31 06 13939949
                </a>
              </p>
              <p>{t("WeChat:", "微信:", "WeChat:")} <span className="text-[#141413] select-all">yyx9534</span></p>
              {onOpenContact && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenContact()}
                    className="text-xs text-[#D94E28] hover:text-[#141413] underline underline-offset-4 cursor-pointer"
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
          <div className="py-6 border-b border-[#141413]/10 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono text-[#141413]/55">
            <span className="uppercase tracking-wider">
              {t("Sister Corporate & Tech Advisory:", "关联企业合规与技术子页：", "Overige Zakelijke Divisies:")}
            </span>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <Link to="/services/business-consulting" className="hover:text-[#D94E28] transition-colors">
                {t("Dutch Corporate Consulting", "荷兰企业落地咨询", "Bedrijfsadvies NL")}
              </Link>
              <Link to="/guides/dutch-branch-office-formation" className="hover:text-[#D94E28] transition-colors">
                {t("Branch Office & BV", "荷兰分公司设立", "Bijkantoor & BV")}
              </Link>
              <Link to="/guides/dutch-epr-packaging-weee-compliance" className="hover:text-[#D94E28] transition-colors">
                {t("Battery & EPR Compliance", "EPR 包装与电池合规", "Batterij & EPR Compliance")}
              </Link>
              <Link to="/guides/netherlands-personnel-dispatch-kennismigrant" className="hover:text-[#D94E28] transition-colors">
                {t("IND Kennismigrant", "高技术移民派遣", "Kennismigrant Visum")}
              </Link>
              <Link to="/services/custom-it-services" className="hover:text-[#D94E28] transition-colors">
                {t("Enterprise IT & DriveViewer", "企业技术与 DriveViewer", "IT & DriveViewer")}
              </Link>
            </div>
          </div>
        )}

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-mono uppercase tracking-widest text-[#141413]/55">
          <div>
            © {new Date().getFullYear()} YEAH Agency Amsterdam · Amsterdam, Noord-Holland (Ring A10 Studio Hub).
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <span>KVK-nummer: 76958663</span>
            <span>{t("Official 21% BTW Invoice (VAT ID on Proposal)", "21% BTW 增值税发票（报价单及发票列明税号）", "Officiële 21% BTW Factuur (BTW-ID op Factuur)")}</span>
            <Link to="/privacy-policy" className="text-[#141413]/75 hover:text-[#D94E28] underline underline-offset-4 transition-colors">
              {t("Privacy Policy (GDPR / AVG)", "隐私政策 (GDPR)", "Privacyverklaring (AVG)")}
            </Link>
            <Link to="/terms" className="text-[#141413]/75 hover:text-[#D94E28] underline underline-offset-4 transition-colors">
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
  const { isIsolated } = useDomainRealm();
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
    <div className="pt-32 pb-28 px-6 md:px-12 bg-[#F6F4EF] min-h-screen text-[#141413]">
      <div className="max-w-7xl mx-auto">
        
        {/* Navigation Breadcrumb (Standalone realms keep focus without linking out) */}
        <EditorialBlock className="mb-10 flex items-center justify-between">
          {isIsolated ? (
            <div className="text-xs font-mono uppercase tracking-widest text-[#141413]/55">
              Amsterdam, The Netherlands · Est. 2020
            </div>
          ) : (
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#141413]/60 hover:text-[#D94E28] transition-colors"
            >
              <ArrowLeft size={14} /> {t("Back to Studio Home", "返回影视工作室首页", "Terug naar Studio")}
            </Link>
          )}
          <div className="text-xs font-mono text-[#141413]/50 uppercase tracking-widest tabular-nums">
            KVK-nummer: 76958663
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
                href={`mailto:info@yeah-amsterdam.nl?subject=${encodeURIComponent(`Inquiry: ${rawService.title}`)}`}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-white hover:bg-[#ECE8DF] text-[#141413] font-mono text-xs tracking-wider border border-[#D94E28]/35 transition-colors select-all font-medium"
              >
                <Mail size={13} className="text-[#D94E28]" />
                <span>info@yeah-amsterdam.nl</span>
              </a>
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
                        <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/75 via-[#141413]/15 to-transparent group-hover/play:from-[#141413]/60 transition-colors" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="w-14 h-14 rounded-full bg-[#F6F4EF]/95 text-[#141413] group-hover/play:bg-[#D94E28] group-hover/play:text-white group-hover/play:scale-110 transition-all duration-300 shadow-[0_12px_32px_rgba(0,0,0,0.4)] flex items-center justify-center">
                            {cs.embedUrl ? (
                              <Play size={20} className="ml-0.5 fill-current" />
                            ) : (
                              <Layers size={20} />
                            )}
                          </span>
                        </div>
                        <div className="absolute bottom-3 right-3 z-10 bg-[#141413]/90 backdrop-blur-md px-3 py-1.5 text-[#F6F4EF] text-[10px] font-mono uppercase tracking-widest flex items-center gap-1.5 group-hover/play:bg-[#D94E28] transition-colors">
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
                      <span className="text-[10px] font-mono uppercase tracking-widest bg-[#F6F4EF]/95 px-3 py-1 text-[#141413]">
                        {cs.tag}
                      </span>
                    </div>
                  </div>
                  {!cs.embedUrl && cs.galleryImages && cs.galleryImages.length > 0 && (
                    <div className="px-4 py-2.5 bg-[#161514] border-b border-[#141413]/12 flex items-center gap-2 overflow-x-auto">
                      {cs.galleryImages.map((frame, fIdx) => (
                        <button
                          key={frame.src}
                          type="button"
                          onClick={() => {
                            setActiveVideoFrame(fIdx);
                            setActiveVideoCase(cs);
                          }}
                          className="relative shrink-0 w-16 aspect-video overflow-hidden border border-white/20 hover:border-[#D94E28] transition-colors cursor-pointer"
                          title={frame.caption || frame.label}
                        >
                          <img
                            src={frame.src}
                            alt={frame.label || `Frame ${fIdx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute bottom-0 left-0 right-0 bg-[#141413]/85 text-[8px] font-mono text-white px-1 truncate">
                            {String(fIdx + 1).padStart(2, "0")}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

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

                  {(cs.embedUrl || cs.galleryImages?.length || cs.externalLink) && (
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {(cs.embedUrl || cs.galleryImages?.length) && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveVideoFrame(0);
                            setActiveVideoCase(cs);
                          }}
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#141413] text-[#F6F4EF] hover:bg-[#D94E28] hover:text-white font-mono text-xs uppercase tracking-wider transition-colors font-medium cursor-pointer"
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
                "Direct consultation with our senior practice partners in Amsterdam primarily via email (info@yeah-amsterdam.nl) or online brief, as well as WhatsApp (+31 06 13939949) or WeChat (yyx9534).",
                "优先推荐通过官方邮箱 (info@yeah-amsterdam.nl) 或在线需求表联系阿姆斯特丹业务团队，也可通过 WhatsApp (+31 06 13939949) 或微信 (yyx9534) 对接。",
                "Direct contact met onze Amsterdamse partners bij voorkeur via e-mail (info@yeah-amsterdam.nl) of het aanvraagformulier, of via WhatsApp (+31 06 13939949) en WeChat (yyx9534)."
              )}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-[#F6F4EF]/75">
              <span>{t("Email (Preferred):", "优先邮箱:", "E-mail:")} <a href="mailto:info@yeah-amsterdam.nl" className="select-all text-white underline underline-offset-4 hover:text-[#D94E28]">info@yeah-amsterdam.nl</a></span>
              <span>·</span>
              <span>WhatsApp: <a href="https://wa.me/31613939949" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#D94E28]">+31 06 13939949</a></span>
              <span>·</span>
              <span>WeChat: <span className="select-all">yyx9534</span></span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={`mailto:info@yeah-amsterdam.nl?subject=${encodeURIComponent(`Inquiry for Practice ${rawService.number}: ${rawService.title}`)}`}
              className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-[#D94E28] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#F6F4EF] hover:text-[#141413] transition-colors font-medium shrink-0"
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
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#141413]/55 block mb-6">
              {t("Other Specialist Teams", "关联专业顾问板块", "Overige Specialistische Teams")}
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
                      <span>{s.badge}</span>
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

// --- Verifiable Agency Proof & Fast Production Guarantees (Real Facts, Zero Fluff) ---

const VerifiedTrustSection = () => {
  const { lang, t } = useLanguage();
  const [activeVideoCase, setActiveVideoCase] = useState<CaseStudy | null>(null);
  const playableCases = CASE_STUDIES.filter((c) =>
    Boolean(c.embedUrl || c.galleryImages?.length)
  ).map((c) => getLocalizedCase(c, lang));

  const realProductionChips = [
    { id: "case-aspadz-fatbike", label: "Aspadz Fatbike · Amsterdam Ad" },
    { id: "case-event-rai-amsterdam", label: "Amsterdam RAI · Expo Film" },
    { id: "case-ai-motorsport-blue", label: "AI Case 01 · Motorsport (6 Shots)" },
    { id: "case-ai-winter-festival", label: "AI Case 02 · Festival (1-1 to 1-5)" },
    { id: "case-hanshow-budapest", label: "Hanshow · Budapest B2B" },
    { id: "case-ymoas-pet-commercial", label: "Ymoas · D2C Product Spot" },
    { id: "case-eindhoven-ramen", label: "Eindhoven Ramen · Culinary" },
  ];

  return (
    <section className="py-16 md:py-20 px-6 md:px-12 bg-white border-b border-[#141413]/10">
      <div className="max-w-7xl mx-auto">
        <EditorialBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-2">
              {t("Verifiable Studio Credentials", "正规备案与交付保障", "Controleerbare Zekerheden")}
            </span>
            <h2 className="text-2xl md:text-4xl font-serif text-[#141413]">
              {t(
                "Registered in Amsterdam Since 2020 — Every Film Playable Inline",
                "2020 年起荷兰正规注册直营 — 全站商业作品在线点播核验",
                "Sinds 2020 Geregistreerd in Amsterdam — Elk Project Direct Afspeelbaar"
              )}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start lg:self-auto">
            <a
              href={`mailto:info@yeah-amsterdam.nl?subject=${encodeURIComponent(
                t(
                  "Shoot Availability Inquiry — YEAH Agency Amsterdam",
                  "咨询荷兰商业拍摄档期 — YEAH Agency Amsterdam",
                  "Aanvraag Beschikbaarheid — YEAH Agency Amsterdam"
                )
              )}`}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#D94E28] hover:bg-[#141413] text-white font-mono text-xs uppercase tracking-widest transition-colors shrink-0"
            >
              <Mail size={13} />
              <span>{t("Email Availability", "邮件咨询拍摄档期", "Mail Beschikbaarheid")}</span>
            </a>
            <a
              href={`https://wa.me/31613939949?text=${encodeURIComponent(
                t(
                  "Hi YEAH Agency, I saw your portfolio online and want to discuss a shoot in the Netherlands.",
                  "你好 YEAH Agency，我在官网看到了你们的公开案例，想咨询荷兰商业拍摄档期。",
                  "Hallo YEAH Agency, ik zag jullie werk online en wil graag een videoproductie bespreken."
                )
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 bg-[#F6F4EF] hover:bg-[#ECE8DF] border border-[#141413]/15 text-[#141413] font-mono text-xs uppercase tracking-widest transition-colors shrink-0"
            >
              <MessageCircle size={13} className="text-[#D94E28]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </EditorialBlock>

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
              04 · {t("Public Portfolio", "公开成片直验", "Publiek Bewijs")}
            </span>
            <h3 className="text-base font-serif text-[#141413] mb-1.5">
              {t("YouTube & Vimeo Master Links", "YouTube / Vimeo 全片直验", "YouTube & Vimeo Masters")}
            </h3>
            <p className="text-xs text-[#141413]/70 font-light leading-relaxed">
              {t(
                "Commercial spots, RAI Amsterdam expo films, and multi-cam European productions playable inline below.",
                "品牌商业广告、阿姆斯特丹 RAI 展会回顾片及欧洲跨国访谈页内可直接点击核验。",
                "Commercials, RAI Amsterdam aftermovies en Europese producties direct hieronder afspeelbaar."
              )}
            </p>
          </div>
        </div>

        {/* Click-to-Verify Real Published Productions Bar */}
        <div className="p-5 bg-[#161514] text-[#F6F4EF] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="text-xs font-mono uppercase tracking-wider text-[#F6F4EF]/75 shrink-0">
            {t("Click Any Commercial Film to Watch:", "点击下方商业项目直接播放核验:", "Klik op een Film om Direct te Bekijken:")}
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
                  <Play size={10} className="fill-current text-[#D94E28]" />
                  <span>{chip.label}</span>
                </button>
              );
            })}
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

const HomePage = ({
  onOpenContact,
  onOpenCalc,
}: {
  onOpenContact?: (practiceId?: string, defaultSubject?: string) => void;
  onOpenCalc?: () => void;
}) => {
  usePageSEO({
    title: "YEAH Agency | Video Agency & Production Company Amsterdam",
    description: "High-end video agency & production company in Amsterdam (KVK 76958663): Business comms, YouTube series, RAI expos €950+, commercials €1,800+ & 24h rescue.",
    keywords: "Video Agency Amsterdam, Video Production Company Amsterdam, Video Production Agency Amsterdam, Video Content Production Company Amsterdam, Business Comms Video Production Amsterdam, YouTube Agency Amsterdam, High-End Video Productie Studio, YEAH Agency, YEAH Agency Amsterdam, Video Production Europe, Camera Crew Switzerland France UK Hungary USA, Filming in China Fixer EU US Brands, AI Commercial Video Amsterdam, Videoproductie Amsterdam, RAI Amsterdam IBC Money20/20 Videographer, Emergency Camera Crew 24h, EPR Registratie Nederland",
    canonicalUrl: "https://yeah-amsterdam.nl/"
  });

  return (
    <div>
      <Hero onOpenContact={() => onOpenContact?.("video-production")} />
      <InteractiveShowcaseReel />
      <VerifiedTrustSection />
      <StudioProofSection onOpenContact={onOpenContact} />
      <DivisionPortals onOpenContact={onOpenContact} onOpenCalc={onOpenCalc} />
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
    <div className="relative min-h-screen font-sans selection:bg-[#D94E28] selection:text-white bg-[#F6F4EF] text-[#141413]">
      <div className="grain" />
      <ScrollProgressHairline />
      <AgencyCustomCursor />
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

      {/* Floating Quick Utility Dock */}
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
