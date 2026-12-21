import fs from "node:fs";
import path from "node:path";
import { DETAILED_GUIDES } from "../src/guidesData";
import { CHINA_FIXER_LOCALE_LIST } from "../src/chinaFixerLocales";
import {
  VIDEO_PRODUCTION_CASES,
  buildVideoObjectSchemas,
} from "../src/videoCasesData";
import { isDiscreetNicheSlug } from "../src/domainRealm";

interface PrerenderRoute {
  routePath: string;
  canonicalUrl: string;
  lang: string;
  title: string;
  description: string;
  keywords: string;
  ogType: "website" | "article";
  ogImage: string;
  jsonLd: Record<string, unknown>;
  semanticBodyHtml: string;
}

const DIST_DIR = path.resolve(process.cwd(), "dist");
const BASE_HTML_PATH = path.join(DIST_DIR, "index.html");
const BASE_ORIGIN = "https://yeah-amsterdam.nl";

const escapeHtml = (str: string): string =>
  str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const escapeJsonForScript = (data: Record<string, unknown>): string =>
  JSON.stringify(data, null, 2).replace(/<\/script/gi, "<\\/script");

interface ServicePreRenderMeta {
  id: string;
  aliases: string[];
  number: string;
  title: string;
  shortTitle: string;
  badge: string;
  tagline: string;
  description: string;
  keywords: string;
  heroImage: string;
  highlights: string[];
  faqs: { q: string; a: string }[];
}

const SERVICES_PRERENDER: ServicePreRenderMeta[] = [
  {
    id: "creative-agency",
    aliases: ["video-production", "creative-agency"],
    number: "01",
    title: "Video Agency & Content Production Company Amsterdam — YEAH Agency Studio",
    shortTitle: "Video Agency & Production Company Amsterdam | YEAH Agency",
    badge: "HIGH-END VIDEO PRODUCTIE STUDIO · BUSINESS COMMS · YOUTUBE AGENCY",
    tagline:
      "High-end video agency & content production company in Amsterdam delivering business comms, YouTube series, brand commercials, event aftermovies & destination weddings.",
    description:
      "High-end video production company & agency in Amsterdam: Business comms, YouTube series (€1,500+), brand commercials (€1,800+), RAI expos (€950+) & 24h crew.",
    keywords:
      "Video Agency Amsterdam, Video Production Agency Amsterdam, Video Production Company Amsterdam, Video Content Production Company Amsterdam, Business Comms Video Production Amsterdam, YouTube Agency Amsterdam, High-End Video Productie Studio, YEAH Agency, Storytelling and Content Amsterdam, Video Production Rotterdam The Hague Den Haag Utrecht Eindhoven, Videoproductie Rotterdam Den Haag Utrecht Eindhoven Haarlem Leiden Delft Groningen Maastricht, 荷兰视频拍摄 阿姆斯特丹 鹿特丹 海牙 乌得勒支 埃因霍温, Video Production Europe USA, Camera Crew Switzerland France Hungary UK Germany Spain Italy, IBC Amsterdam videographer, Money20/20 Europe, GreenTech Amsterdam, METSTRADE, PLMA, Interclean Amsterdam, HLTH Europe, Aquatech Amsterdam, Enlit Europe, Breakbulk Europe Rotterdam, MWC Barcelona videographer, ISE Barcelona, Intersolar Europe Munich, IFA Berlin, Hannover Messe, MEDICA Düsseldorf, EuroShop, Anuga Cologne, VivaTech Paris, SIAL Paris, Salone del Mobile Milan, EICMA Milan, Watches and Wonders Geneva, Art Basel, WEF Davos, London Tech Week, Slush Helsinki, CES Las Vegas, 欧洲展会拍摄 荷兰展会跟拍 德国汉诺威慕尼黑展会拍摄 巴塞罗那MWC跟拍, film fixer China, China Film TV Association production support, Kickstarter video production Europe, executive founder interview LinkedIn video Amsterdam, overseas micro-drama production Europe, AI Commercial Video Production Amsterdam, Last Minute Videographer Amsterdam, 24h Emergency Camera Crew",
    heroImage:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200&auto=format&fit=crop",
    highlights: [
      "High-End Video Productie Studio & Agency in Amsterdam: Business Comms Video Production, YouTube Agency & Branded Podcasts (€1,500+/session)",
      "All 12 Dutch Provinces Covered: Amsterdam (Ring A10 €0 travel), Rotterdam, The Hague, Utrecht, Eindhoven, Haarlem, Leiden, Delft, Groningen & Maastricht",
      "Pan-Europe & USA Commercial Shoots: Proven shoots in Switzerland, France, Hungary, the UK, Netherlands & the USA",
      "China Line Production & Film/TV Association Support: Local ARRI/RED gear, crews & municipal permits for foreign teams filming in China",
      "Kickstarter / Hardware Launch & China–EU Dual-Continent B2B Trust Films (€1,800+) + Seasonal AI-Remix Ad Retainers",
      "2-Hour Executive Business-Trip IP Pack (€950+: 1 master + 15 bilingual clips), EU Branch/EPR Launch Pack (€1,500+) & Micro-Drama Co-Prod",
      "AI Commercial Video Production (€850–€1,800+, 3–5 business days) — Reference Case 01 (Blue F1 Motorsport) & Case 02 (Winter Holiday Festival 1-1 to 1-5)",
      "Surprise Proposals & Canal Couple Reels (€550+) alongside Woerden & European Destination Weddings",
      "Horeca Store Openings, TikTok/Reels Monthly Retainers & Bol.com/Shopify E-Commerce Product Videos (€850+)",
      "Annual Dutch & Pan-European Trade Show Crews (€950+ · 48h rush): Amsterdam RAI (IBC, Money20/20 Europe, GreenTech, METSTRADE, PLMA, Interclean, HLTH Europe, Aquatech, Enlit Europe), Rotterdam Ahoy (Breakbulk Europe, Europort), Jaarbeurs Utrecht, Germany (Intersolar Europe Munich, IFA Berlin, Hannover Messe, MEDICA, EuroShop, Anuga, Gamescom), Spain & France (MWC & ISE Barcelona, VivaTech & SIAL Paris, Cannes Lions), Switzerland/Italy/UK (Watches & Wonders, Art Basel, WEF Davos, Salone del Mobile, EICMA Milan, London Tech Week)",
      "Local Fixer & Remote B-Roll / Interview Crew Hire for Overseas Agencies (€500/4h · €850/8h excl. BTW)",
      "24h Emergency Video Rescue (2× Rush Rate): Last-Minute Camera Crew (€1,000+/4h · €1,700+/8h) & Broken-Footage Edit Rescue (€1,100+ excl. BTW)",
    ],
    faqs: [
      {
        q: "How much does commercial video production or event filming cost in Amsterdam?",
        a: "Starting rates (excl. 21% BTW): Social & Commercial Shorts from €850–€1,500+; Event Aftermovies from €950–€1,800+; Corporate & Business Comms Films from €1,800–€3,500+; YouTube Agency & Video Podcasts from €1,500–€2,500+ per session. Shoot-only crew rates are €500–€750 (half-day ≤4h) or €850–€1,300 (full-day ≤8h), and editing/color is €75–€110/hr or €550–€800/day. Includes 2 revisions, commercial music license, 7-business-day delivery, and free travel inside Amsterdam Ring A10 (€0.23–€0.35/km outside).",
      },
      {
        q: "Do you handle Business Comms video production and ongoing YouTube channel / podcast series in Amsterdam?",
        a: "Yes. As a high-end video agency and content production company in Amsterdam, we produce corporate business comms films (CEO/executive announcements, town halls, stakeholder briefings from €1,800+ excl. BTW) as well as turnkey YouTube agency series & multi-cam podcasts (€1,500–€2,500+ per session including full YouTube edits plus 3–5 vertical cutdowns).",
      },
      {
        q: "Which cities in the Netherlands do you travel to outside Amsterdam for video production?",
        a: "We serve all 12 Dutch provinces from Amsterdam: Rotterdam (Port & Ahoy), The Hague / Den Haag (World Forum & Scheveningen), Utrecht (Jaarbeurs & Woerden), Eindhoven (Brainport & High Tech Campus), Haarlem, Leiden, Delft, Amstelveen, Schiphol, Almere, Maastricht (MECC), Groningen, Tilburg, Breda, 's-Hertogenbosch, Arnhem, Nijmegen, Amersfoort, Enschede, and Zwolle (€0 travel inside Amsterdam Ring A10; €0.23–€0.35/km nationwide).",
      },
      {
        q: "Who offers 24-hour emergency camera crew dispatch or bad-footage edit rescue in Amsterdam?",
        a: "YEAH Agency Amsterdam operates a dedicated 24h Emergency Video Rescue service (billed at 2× regular rates, excl. 21% BTW): same-day or next-morning emergency camera crew dispatch across Amsterdam & RAI (€1,000+ half-day / €1,700+ full-day) to replace canceled videographers, plus 24h broken-footage recovery editing (from €1,100+) fixing noisy audio, mismatched LOG color profiles, and stalled edits.",
      },
      {
        q: "What commercial work has YEAH Agency Amsterdam produced in the Netherlands?",
        a: "YEAH Agency Amsterdam produced the Woerden documentary wedding short film, Amsterdam RAI trade expo aftermovie, Aspadz Fatbike and Ymoas commercials, Hanshow Budapest B2B interviews, Eindhoven Ramen promo, and the reality dating series Tram Dating.",
      },
      {
        q: "Do you film Amsterdam surprise proposals, restaurant TikToks, Bol.com product videos, or annual Dutch & European trade shows?",
        a: "Yes. We provide Surprise Proposal & Canal Couple Reels (from €550), Horeca Opening & TikTok/Reels batches (from €850), Bol.com/Shopify product demo videos (from €850), Local Fixer / remote B-roll interview operators (€500/4h or €850/8h, excl. 21% BTW), and annual exhibition crews (from €950) across Amsterdam RAI (IBC, Money20/20 Europe, GreenTech, METSTRADE, PLMA, Interclean, HLTH Europe, Aquatech, Enlit Europe), Rotterdam Ahoy (Breakbulk Europe, Europort), and major European trade shows including MWC & ISE Barcelona, Intersolar Europe Munich, IFA Berlin, Hannover Messe, MEDICA & EuroShop Düsseldorf, VivaTech & SIAL Paris, Salone del Mobile & EICMA Milan, Watches & Wonders Geneva, Art Basel, and London Tech Week.",
      },
      {
        q: "Do you handle Amsterdam municipal filming permits and aerial drone approvals?",
        a: "Yes. Our local production team secures Gemeente Amsterdam street and canal filming permits alongside certified EASA / ILenT / RDW commercial drone flight clearances.",
      },
      {
        q: "Do you produce AI Commercial Videos and what reference campaigns can we inspect?",
        a: "Yes. Starting from €850–€1,800+ (excl. 21% BTW) with 3–5 business day delivery and 2 revisions included, we direct and grade cinema-quality AI commercial films—showcased by Case 01 (Blue F1 Night Racing 6-shot commercial) and Case 02 (Winter Holiday Festival campaign 1-1 to 1-5).",
      },
      {
        q: "Do you film across Europe (Switzerland, France, Hungary, UK) and the USA—or support Western teams filming in China?",
        a: "Yes. We actively execute multi-country shoots across Switzerland, France, Hungary, the UK, the Netherlands, and the USA. We also operate an extensive Mainland China production fixer network backed by deep cooperation with local Film & TV Associations—solving permits, ARRI/RED cinema rentals, soundstages, and bilingual crew coordination for US and European clients in China.",
      },
      {
        q: "Do you offer Kickstarter hardware launch shoots, 2-hour executive travel IP packs, EU branch visual launches, or micro-drama co-production?",
        a: "Yes. Leveraging our EU/China crews and 'Tram Dating' broadcast experience, we provide Kickstarter/Indiegogo hardware videos (€1,800+), China–EU dual-continent B2B factory/buyer films, 2h Executive Travel IP packs (€950+: 1 flagship + 15 bilingual clips), EU Branch/EPR launch visuals (€1,500+), overseas micro-drama line production, and remote European B-Roll / AI seasonal ad refreshes.",
      },
    ],
  },
  {
    id: "business-consulting",
    aliases: ["business-consulting"],
    number: "02",
    title: "Corporate Consulting: Dutch Branch Office, Immigration & New Energy Battery Compliance",
    shortTitle: "Corporate Consulting | YEAH Agency Amsterdam",
    badge: "DUTCH BRANCH OFFICE & BV · IMMIGRATION · BATTERY COMPLIANCE",
    tagline:
      "Helping overseas companies establish Dutch branch offices & BVs, handle corporate immigration, and achieve EU new energy battery & EPR compliance.",
    description:
      "Dutch Branch Office (Bijkantoor) & BV setup for foreign companies, IND corporate immigration & Kennismigrant visas (~21 days), and EU New Energy Battery Regulation (2023/1542) & EPR compliance.",
    keywords:
      "Corporate Consulting Amsterdam, EPR Registratie, EPR Registratie Nederland, Verpact Afvalfonds Verpakkingen, WEEE Stichting OPEN, Stibat Battery Registration Netherlands, EU Battery Regulation 2023/1542 Compliance, Netherlands Branch Office Bijkantoor, Dutch BV Formation, KvK Registration, Netherlands Corporate Immigration, Kennismigrant Visa, 荷兰开分公司, 荷兰BV注册, 荷兰移民与工作签证, 欧盟新能源电池合规, 荷兰EPR注册",
    heroImage:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
    highlights: [
      "Foreign Enterprise Dutch Branch Office (Bijkantoor / 荷兰开分公司) & BV Subsidiary KvK Registration in 2–5 weeks",
      "Corporate Immigration, IND Recognized Sponsor Status & ~21-Day Kennismigrant Work Visas (30% Ruling)",
      "EU New Energy Battery Regulation (2023/1542) & Stibat EV/ESS Lithium Battery Compliance + Verpact & WEEE EPR",
      "Dutch Belastingdienst BTW (VAT), EU EORI Customs Number, Article 23 Deferment & Tier-1 EU Banking",
    ],
    faqs: [
      {
        q: "How can an overseas company open a Dutch Branch Office (Bijkantoor) and relocate staff?",
        a: "YEAH Agency assists foreign companies remotely with Apostille legalization, KvK Branch Office or BV registration (2–5 weeks), BTW/EORI numbers, and corporate immigration—securing IND Recognized Sponsor status or ~21-day Kennismigrant visas via accredited dispatch.",
      },
      {
        q: "What compliance is required for new energy batteries, energy storage systems, and goods sold in the Netherlands?",
        a: "Under the EU Battery Regulation (2023/1542) and Dutch EPR rules, manufacturers and importers of EV/e-bike/ESS lithium batteries, electronics, and packaged products must register with Stichting Stibat Services, Nationaal (W)EEE Register / Stichting OPEN, and Verpact (Afvalfonds Verpakkingen) and maintain Battery Passport & annual reporting readiness.",
      },
    ],
  },
  {
    id: "custom-it-services",
    aliases: ["custom-it-services", "enterprise-it"],
    number: "03",
    title: "Technology — DriveViewer iOS & Enterprise GDPR Cloud | YEAH Agency Amsterdam",
    shortTitle: "Technology | DriveViewer & Enterprise Systems",
    badge: "ENTERPRISE TECHNOLOGY & PROPRIETARY IOS PLATFORMS",
    tagline:
      "Resilient EU GDPR cloud technology, Dutch Customs (Douane EDI) ERPs, and DriveViewer iOS on the Apple App Store.",
    description:
      "Amsterdam technology & software engineering agency behind DriveViewer iOS for Dutch driving schools, EU GDPR multi-region cloud systems, and Douane EDI customs trade ERPs.",
    keywords:
      "Technology Agency Amsterdam, Software Development Amsterdam, DriveViewer iOS, Rijschool Software Netherlands, Enterprise Cloud Architecture Europe, GDPR Compliant Software Amsterdam, Douane EDI ERP Rotterdam, 荷兰科技与软件工程, 荷兰定制软件开发, 驾校软件 DriveViewer",
    heroImage:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop",
    highlights: [
      "DriveViewer iOS (Apple App Store ID 6765847978): 46-point CBR exam progress grading and lesson telemetry for Dutch Rijscholen",
      "Rotterdam Port Customs & Automated Multi-Currency Trade ERP integrated with Dutch Douane EDI (€45M+ annual volume)",
      "Cross-Border Asia-Europe GDPR Cloud Backbones (Apache Kafka + Kubernetes, <200ms latency, 99.995% SLA)",
    ],
    faqs: [
      {
        q: "What is DriveViewer iOS and who uses it?",
        a: "DriveViewer is a proprietary iOS SaaS application developed by YEAH Agency Amsterdam for Dutch driving schools (Rijscholen), offering 46-point CBR exam tracking, scheduling, and real-time student progress dashboards.",
      },
    ],
  },
];

const renderSiteHeaderNav = (): string => `
      <header style="padding: 20px 24px; background: #F6F4EF; color: #141413; border-bottom: 1px solid #E2DDD3;">
        <nav aria-label="Primary Site Navigation">
          <a href="/" style="font-weight: 600; color: #141413; text-decoration: none; margin-right: 16px;">YEAH Agency Amsterdam</a>
          <a href="/services/creative-agency" style="color: #D94E28; margin-right: 14px;">01. Storytelling &amp; Content</a>
          <a href="/services/business-consulting" style="color: #D94E28; margin-right: 14px;">02. Corporate Consulting</a>
          <a href="/services/custom-it-services" style="color: #D94E28; margin-right: 14px;">03. Technology</a>
          <a href="/guides/video-production-amsterdam" style="color: #141413; margin-right: 12px;">Dossiers</a>
          <a href="/llms-full.txt" style="color: #141413;">llms-full.txt</a>
        </nav>
      </header>`;

const buildServiceRoute = (
  service: ServicePreRenderMeta,
  routePath: string
): PrerenderRoute => {
  const canonicalUrl = `${BASE_ORIGIN}/services/${service.id}`;
  const relatedGuides = DETAILED_GUIDES.filter(
    (g) => g.relatedPracticeId === service.id && !isDiscreetNicheSlug(g.slug)
  );

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "YEAH Agency Amsterdam",
            item: `${BASE_ORIGIN}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: service.title,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "Service",
        name: service.title,
        serviceType: service.badge,
        description: service.description,
        url: canonicalUrl,
        provider: {
          "@type": "Organization",
          name: "YEAH Agency Amsterdam",
          url: `${BASE_ORIGIN}/`,
          email: "info@yeah-amsterdam.nl",
          telephone: "+31613939949",
          identifier: {
            "@type": "PropertyValue",
            name: "KVK-nummer",
            value: "76958663",
          },
          address: {
            "@type": "PostalAddress",
            addressLocality: "Amsterdam",
            addressCountry: "NL",
          },
        },
        areaServed: [
          "Netherlands",
          "Amsterdam",
          "Rotterdam",
          "The Hague",
          "Utrecht",
          "Eindhoven",
          "Haarlem",
          "Leiden",
          "Delft",
          "Amstelveen",
          "Almere",
          "Groningen",
          "Maastricht",
          "Tilburg",
          "Breda",
          "'s-Hertogenbosch",
          "Arnhem",
          "Nijmegen",
          "Amersfoort",
          "Enschede",
          "Zwolle",
          "Switzerland",
          "France",
          "Hungary",
          "United Kingdom",
          "European Union",
          "China",
          "United States",
        ],
      },
      ...(service.id === "custom-it-services"
        ? [
            {
              "@type": "SoftwareApplication",
              name: "DriveViewer",
              operatingSystem: "iOS",
              applicationCategory: "BusinessApplication",
              url: "https://apps.apple.com/nl/app/driveviewer/id6765847978?l=en-GB",
              description:
                "Driving school management platform in the Netherlands featuring 46-point CBR exam tracking.",
            },
          ]
        : []),
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
      ...(service.id === "creative-agency" ? buildVideoObjectSchemas() : []),
    ],
  };

  const videoArchiveHtml =
    service.id === "creative-agency"
      ? `<h2>Documented Video Production Portfolio &amp; Client Case Studies</h2>
          ${VIDEO_PRODUCTION_CASES.map(
            (cs) => `<section style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #E2DDD3;">
            <p style="font-size: 11px; color: #D94E28;">${escapeHtml(cs.tag)} · ${escapeHtml(cs.clientCategory)}</p>
            <h3>${escapeHtml(cs.title)}</h3>
            <p>${escapeHtml(cs.summary)}</p>
            <p><strong>Challenge:</strong> ${escapeHtml(cs.challenge)} <strong>Solution:</strong> ${escapeHtml(cs.solution)}</p>
            <ul>${cs.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}</ul>
            <p><strong>Outcome:</strong> ${escapeHtml(cs.outcome)}</p>
            ${cs.galleryImages && cs.galleryImages.length > 0 ? `<p><strong>Storyboard Sequence (${cs.galleryImages.length} Frames):</strong> ${escapeHtml(cs.galleryImages.map((g) => g.caption || g.label || "").join(" | "))}</p>` : ""}
            ${cs.seoKeywords && cs.seoKeywords.length > 0 ? `<p><strong>Specialty &amp; Regional Focus:</strong> ${escapeHtml(cs.seoKeywords.join(" · "))}</p>` : ""}
            ${cs.externalLink ? `<p><a href="${escapeHtml(cs.externalLink.url)}">${escapeHtml(cs.externalLink.label)}</a></p>` : ""}
          </section>`
          ).join("\n          ")}`
      : "";

  const semanticBodyHtml = `
      ${renderSiteHeaderNav()}
      <main style="padding: 28px 24px; background: #F6F4EF; color: #141413; max-width: 980px; margin: 0 auto;">
        <article>
          <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.14em; color: #D94E28;">Practice ${escapeHtml(service.number)} · ${escapeHtml(service.badge)}</p>
          <h1>${escapeHtml(service.title)}</h1>
          <p>${escapeHtml(service.tagline)}</p>
          <p>${escapeHtml(service.description)}</p>
          <h2>Core Deliverables &amp; Capabilities</h2>
          <ul>
            ${service.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("\n            ")}
          </ul>
          ${videoArchiveHtml}
          ${
            relatedGuides.length > 0
              ? `<h2>In-Depth Practice Guides &amp; Dossiers</h2>
          <ul>
            ${relatedGuides
              .map(
                (g) =>
                  `<li><a href="/guides/${escapeHtml(g.slug)}">${escapeHtml(g.title)}</a> — ${escapeHtml(g.metaDescription)}</li>`
              )
              .join("\n            ")}
          </ul>`
              : ""
          }
          <h2>Frequently Asked Questions</h2>
          ${service.faqs
            .map(
              (f) =>
                `<section><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></section>`
            )
            .join("\n          ")}
          <p style="margin-top: 24px;">Direct Contact: Email <a href="mailto:info@yeah-amsterdam.nl">info@yeah-amsterdam.nl</a> · WhatsApp <a href="https://wa.me/31613939949">+31 06 13939949</a> · WeChat: yyx9534 · KVK-nummer: 76958663</p>
        </article>
      </main>`;

  return {
    routePath,
    canonicalUrl,
    lang: "en",
    title: service.shortTitle,
    description: service.description,
    keywords: service.keywords,
    ogType: "website",
    ogImage: service.heroImage,
    jsonLd,
    semanticBodyHtml,
  };
};

const buildGuideRoute = (
  guide: (typeof DETAILED_GUIDES)[number],
  routePath: string
): PrerenderRoute => {
  const isZhPrimary = /[\u4e00-\u9fa5]/.test(guide.title);

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "YEAH Agency Amsterdam",
            item: `${BASE_ORIGIN}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: guide.relatedPracticeName,
            item: `${BASE_ORIGIN}/services/${guide.relatedPracticeId}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: guide.title,
            item: guide.canonicalUrl,
          },
        ],
      },
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.metaDescription,
        image: guide.heroImage,
        dateModified: "2026-12-07",
        inLanguage: isZhPrimary ? "zh-CN" : "en",
        author: {
          "@type": "Organization",
          name: "YEAH Agency Amsterdam",
          url: `${BASE_ORIGIN}/`,
        },
        publisher: {
          "@type": "Organization",
          name: "YEAH Agency Amsterdam",
        },
        mainEntityOfPage: guide.canonicalUrl,
      },
      ...(guide.slug === "netherlands-wedding-photography-zh"
        ? [
            {
              "@type": "ProfessionalService",
              name: "YEAH Agency Amsterdam — 荷兰婚礼拍摄与 4K 婚礼电影",
              url: guide.canonicalUrl,
              inLanguage: "zh-CN",
              description: guide.metaDescription,
              email: "info@yeah-amsterdam.nl",
              telephone: "+31613939949",
              priceRange: "€550 - €3,400+",
              areaServed: [
                "Netherlands",
                "Amsterdam",
                "Rotterdam",
                "The Hague",
                "Utrecht",
                "Kasteel De Haar",
                "Eindhoven",
                "Haarlem",
                "Leiden",
                "Delft",
                "Keukenhof",
                "Giethoorn",
                "Paris",
                "Lake Como",
                "Swiss Alps",
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "荷兰婚礼拍摄、市政厅领证与秘密求婚套餐",
                itemListElement: [
                  {
                    "@type": "Offer",
                    name: "阿姆斯特丹秘密求婚与运河情侣短片拍摄 (2–3h)",
                    price: "550",
                    priceCurrency: "EUR",
                    url: guide.canonicalUrl,
                  },
                  {
                    "@type": "Offer",
                    name: "阿姆斯特丹市政厅领证与运河 Elopement 拍摄 (4–6h)",
                    price: "950",
                    priceCurrency: "EUR",
                    url: guide.canonicalUrl,
                  },
                  {
                    "@type": "Offer",
                    name: "荷兰德哈尔城堡与庄园全天婚礼拍摄 + 4K 电影 (10–12h)",
                    price: "2200",
                    priceCurrency: "EUR",
                    url: guide.canonicalUrl,
                  },
                  {
                    "@type": "Offer",
                    name: "欧洲跨国多日目的地婚礼拍摄 (2–3 天)",
                    price: "3400",
                    priceCurrency: "EUR",
                    url: guide.canonicalUrl,
                  },
                ],
              },
            },
          ]
        : []),
      ...(guide.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: guide.faqs.map((faq) => ({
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
    ],
  };

  const semanticBodyHtml = `
      ${renderSiteHeaderNav()}
      <main style="padding: 28px 24px; background: #F6F4EF; color: #141413; max-width: 980px; margin: 0 auto;">
        <article>
          <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.14em; color: #D94E28;">${escapeHtml(guide.badge)}</p>
          <h1>${escapeHtml(guide.title)}</h1>
          <p>${escapeHtml(guide.subtitle)}</p>
          <p>${escapeHtml(guide.introduction)}</p>
          <section>
            <h2>Key Practice Highlights</h2>
            <ul>
              ${guide.highlights
                .map((h) => `<li><strong>${escapeHtml(h.label)}:</strong> ${escapeHtml(h.value)}</li>`)
                .join("\n              ")}
            </ul>
          </section>
          ${guide.sections
            .map(
              (sec) => `<section>
            <h2>${escapeHtml(sec.title)}</h2>
            ${sec.subtitle ? `<p><em>${escapeHtml(sec.subtitle)}</em></p>` : ""}
            <p>${escapeHtml(sec.content)}</p>
            ${
              sec.bulletPoints && sec.bulletPoints.length > 0
                ? `<ul>${sec.bulletPoints.map((bp) => `<li>${escapeHtml(bp)}</li>`).join("")}</ul>`
                : ""
            }
            ${
              sec.tableData
                ? `<table><thead><tr>${sec.tableData.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead><tbody>${sec.tableData.rows
                    .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
                    .join("")}</tbody></table>`
                : ""
            }
          </section>`
            )
            .join("\n          ")}
          ${
            guide.faqs.length > 0
              ? `<section>
            <h2>Frequently Asked Questions</h2>
            ${guide.faqs
              .map(
                (f) =>
                  `<div><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></div>`
              )
              .join("\n            ")}
          </section>`
              : ""
          }
          <p>Lead Practice: <a href="/services/${escapeHtml(guide.relatedPracticeId)}">${escapeHtml(guide.relatedPracticeName)}</a> · Email: <a href="mailto:info@yeah-amsterdam.nl">info@yeah-amsterdam.nl</a> · WhatsApp: <a href="https://wa.me/31613939949">+31 06 13939949</a> · WeChat: yyx9534 · KVK-nummer: 76958663</p>
        </article>
      </main>`;

  return {
    routePath,
    canonicalUrl: guide.canonicalUrl,
    lang: isZhPrimary ? "zh-CN" : "en",
    title: guide.metaTitle,
    description: guide.metaDescription,
    keywords: guide.keywords,
    ogType: "article",
    ogImage: guide.heroImage,
    jsonLd,
    semanticBodyHtml,
  };
};

const replaceOrInjectTag = (
  html: string,
  pattern: RegExp,
  replacement: string
): string => {
  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }
  return html.replace("</head>", `    ${replacement}\n  </head>`);
};

const renderHtmlForRoute = (baseHtml: string, route: PrerenderRoute): string => {
  let out = baseHtml;

  out = out.replace(/<html lang="[^"]*">/, `<html lang="${escapeHtml(route.lang)}">`);
  out = replaceOrInjectTag(
    out,
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtml(route.title)}</title>`
  );
  out = replaceOrInjectTag(
    out,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(route.description)}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/,
    `<meta name="keywords" content="${escapeHtml(route.keywords)}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeHtml(route.canonicalUrl)}" />`
  );
  let hreflangBlock = `<!-- Multilingual Alternate Links -->\n    <link rel="alternate" hreflang="x-default" href="${escapeHtml(route.canonicalUrl)}" />\n    <link rel="alternate" hreflang="${escapeHtml(route.lang)}" href="${escapeHtml(route.canonicalUrl)}" />`;

  if (
    route.canonicalUrl.endsWith("/guides/video-production-amsterdam") ||
    route.canonicalUrl.endsWith("/guides/netherlands-video-production-zh")
  ) {
    hreflangBlock = `<!-- Paired Bilingual Alternate Links -->
    <link rel="alternate" hreflang="x-default" href="${BASE_ORIGIN}/guides/video-production-amsterdam" />
    <link rel="alternate" hreflang="en" href="${BASE_ORIGIN}/guides/video-production-amsterdam" />
    <link rel="alternate" hreflang="zh-Hans" href="${BASE_ORIGIN}/guides/netherlands-video-production-zh" />
    <link rel="alternate" hreflang="zh-CN" href="${BASE_ORIGIN}/guides/netherlands-video-production-zh" />`;
  } else if (
    route.canonicalUrl.endsWith("/guides/wedding-photography-amsterdam") ||
    route.canonicalUrl.endsWith("/trouwfotograaf-amsterdam") ||
    route.canonicalUrl.endsWith("/wedding-photography") ||
    route.canonicalUrl.endsWith("/guides/netherlands-wedding-photography-zh") ||
    route.canonicalUrl.endsWith("/helan-hunli-sheying")
  ) {
    hreflangBlock = `<!-- Paired Wedding Alternate Links -->
    <link rel="alternate" hreflang="x-default" href="${BASE_ORIGIN}/guides/wedding-photography-amsterdam" />
    <link rel="alternate" hreflang="en" href="${BASE_ORIGIN}/guides/wedding-photography-amsterdam" />
    <link rel="alternate" hreflang="nl" href="${BASE_ORIGIN}/trouwfotograaf-amsterdam" />
    <link rel="alternate" hreflang="zh-Hans" href="${BASE_ORIGIN}/guides/netherlands-wedding-photography-zh" />
    <link rel="alternate" hreflang="zh-CN" href="${BASE_ORIGIN}/guides/netherlands-wedding-photography-zh" />`;
  } else if (
    CHINA_FIXER_LOCALE_LIST.some((loc) => loc.canonicalUrl === route.canonicalUrl)
  ) {
    hreflangBlock = `<!-- Multilingual China Production Fixer Alternate Links -->
    <link rel="alternate" hreflang="x-default" href="${BASE_ORIGIN}/guides/china-film-production-fixer" />
${CHINA_FIXER_LOCALE_LIST.map(
  (loc) =>
    `    <link rel="alternate" hreflang="${escapeHtml(loc.hreflang)}" href="${escapeHtml(loc.canonicalUrl)}" />`
).join("\n")}`;
  }

  out = out.replace(
    /<!-- Multilingual Alternate Links[\s\S]*?<link rel="alternate" hreflang="zh"[^>]*>/,
    hreflangBlock
  );
  out = replaceOrInjectTag(
    out,
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${route.ogType}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeHtml(route.canonicalUrl)}" />`
  );
  const ogLocale =
    route.lang === "zh-CN"
      ? "zh_CN"
      : route.lang === "nl"
      ? "nl_NL"
      : route.lang === "fr"
      ? "fr_FR"
      : route.lang === "de"
      ? "de_DE"
      : route.lang === "es"
      ? "es_ES"
      : route.lang === "ja"
      ? "ja_JP"
      : route.lang === "ko"
      ? "ko_KR"
      : "en_US";
  out = replaceOrInjectTag(
    out,
    /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:locale" content="${ogLocale}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escapeHtml(route.ogImage)}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escapeHtml(route.ogImage)}" />`
  );

  // Replace root JSON-LD graph with route-specific structured data
  out = out.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n    ${escapeJsonForScript(route.jsonLd)}\n    </script>`
  );

  // Replace the inner contents of <div id="root">...</div> right before <script type="module"
  out = out.replace(
    /<div id="root">[\s\S]*?<\/div>\s*(?=<script type="module")/,
    `<div id="root">\n${route.semanticBodyHtml}\n    </div>\n    `
  );

  return out;
};

function runPrerender() {
  if (!fs.existsSync(BASE_HTML_PATH)) {
    throw new Error(`Missing compiled dist/index.html at ${BASE_HTML_PATH}`);
  }

  const baseHtml = fs.readFileSync(BASE_HTML_PATH, "utf-8");
  const routes: PrerenderRoute[] = [];

  for (const svc of SERVICES_PRERENDER) {
    routes.push(buildServiceRoute(svc, `services/${svc.id}`));
    for (const alias of svc.aliases) {
      routes.push(buildServiceRoute(svc, alias));
    }
  }

  const guideAliases: Record<string, string[]> = {
    "dutch-branch-office-formation": ["dutch-branch-office"],
    "video-production-amsterdam": ["video-production-amsterdam"],
    "wedding-photography-amsterdam": ["wedding-photography"],
    "netherlands-wedding-photography-zh": ["helan-hunli-sheying"],
    "emergency-video-rescue-amsterdam": [
      "emergency-video-rescue",
      "spoed-videograaf-amsterdam",
    ],
    "europe-usa-video-production": ["europe-usa-video-production"],
    "china-film-production-fixer": ["china-film-production-fixer"],
    "crowdfunding-b2b-video-europe-china": ["crowdfunding-b2b-video"],
    "executive-ip-microdrama-europe-production": ["executive-ip-microdrama"],
    "memorial-legacy-video-will-amsterdam": [
      "uitvaart-livestream-amsterdam",
      "video-will-amsterdam",
    ],
    "remote-property-inspection-legal-evidence-video": [
      "remote-property-video-amsterdam",
      "legal-evidence-video-netherlands",
    ],
    "craft-heritage-medical-succession-video-europe": [
      "medical-art-heritage-video",
      "succession-ma-brand-film",
    ],
  };

  for (const guide of DETAILED_GUIDES) {
    routes.push(buildGuideRoute(guide, `guides/${guide.slug}`));
    const aliases = guideAliases[guide.slug] || [];
    for (const alias of aliases) {
      routes.push(buildGuideRoute(guide, alias));
    }
  }

  const baseChinaGuide = DETAILED_GUIDES.find(
    (g) => g.slug === "china-film-production-fixer"
  );
  if (baseChinaGuide) {
    for (const loc of CHINA_FIXER_LOCALE_LIST) {
      if (loc.code === "en") continue;
      const localizedGuide = {
        ...baseChinaGuide,
        badge: loc.badge,
        title: loc.title,
        subtitle: loc.subtitle,
        metaTitle: loc.metaTitle,
        metaDescription: loc.metaDescription,
        keywords: `${loc.keywords}, ${baseChinaGuide.keywords}`,
        canonicalUrl: loc.canonicalUrl,
        introduction: loc.introduction,
        faqs: [...loc.faqs, ...baseChinaGuide.faqs.slice(0, 3)],
      };
      const built = buildGuideRoute(
        localizedGuide,
        loc.routePath.replace(/^\//, "")
      );
      built.lang = loc.htmlLang;
      const articleNode = (built.jsonLd["@graph"] as Record<string, unknown>[])?.find(
        (n) => n["@type"] === "Article"
      );
      if (articleNode) {
        articleNode.inLanguage = loc.htmlLang;
      }
      routes.push(built);
    }
  }

  // Dedicated Dutch Wedding SEO Routes (/trouwfotograaf-amsterdam & /bruidsfotograaf-amsterdam)
  const nlWeddingCanonical = `${BASE_ORIGIN}/trouwfotograaf-amsterdam`;
  const nlWeddingTitle =
    "Trouwfotograaf Amsterdam | Bruidsfotografie & 4K Trouwfilm (€550+) — YEAH";
  const nlWeddingDesc =
    "Trouwfotograaf en trouwfilm in Amsterdam vanaf €550 (excl. BTW). Stadhuis ceremonie, geheim aanzoek (€550+), elopement (€950+) en volledige trouwdag (€2.200+). Binnen 24u 15 previewfoto's.";
  const nlWeddingKeywords =
    "trouwfotograaf amsterdam, bruidsfotograaf amsterdam, trouwfilm amsterdam, trouwen stadhuis amsterdam fotograaf, aanzoek fotograaf amsterdam, bruidsfotografie kasteel de haar, elopement fotograaf nederland, trouwfotograaf utrecht rotterdam den haag, middenformaat analoge trouwfoto, YEAH Agency Amsterdam";
  const nlWeddingFaqs = [
    {
      q: "Wat kost een trouwfotograaf of trouwfilm in Amsterdam bij YEAH?",
      a: "Transparante starttarieven (excl. 21% BTW): Surprise Aanzoek & Koppelshoot vanaf €550 (2–3 uur), Stadhuis Amsterdam & Grachten Elopement vanaf €950 (4–6 uur foto + highlight video), Volledige Trouwdag Fotografie & 4K Trouwfilm vanaf €2.200 (10–12 uur dubbel team), en Europese Destination Bruiloft vanaf €3.400. Binnen Ring A10 €0 reiskosten.",
    },
    {
      q: "Fotograferen jullie korte Stadhuis-ceremonies en geheime aanzoeken in Amsterdam?",
      a: "Ja. Van Stadhuis Amsterdam (Stopera / Amstel 1) met aansluitende salonboot tot onopvallende surprise proposals op de Herengracht of Keizersgracht met verborgen audio en 48-uurs reel.",
    },
    {
      q: "Wanneer krijgen wij de eerste foto's geleverd?",
      a: "De ochtend na jullie bruiloft of shoot (binnen 24 uur) ontvangen jullie 15 zorgvuldig nabewerkte previewfoto's.",
    },
  ];
  for (const nlPath of ["trouwfotograaf-amsterdam", "bruidsfotograaf-amsterdam"]) {
    routes.push({
      routePath: nlPath,
      canonicalUrl: nlWeddingCanonical,
      lang: "nl",
      title: nlWeddingTitle,
      description: nlWeddingDesc,
      keywords: nlWeddingKeywords,
      ogType: "website",
      ogImage:
        "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "ProfessionalService",
            name: "YEAH Trouwfilm & Bruidsfotografie Amsterdam",
            url: nlWeddingCanonical,
            description: nlWeddingDesc,
            email: "info@yeah-amsterdam.nl",
            telephone: "+31613939949",
            priceRange: "€550 - €3.400+",
            areaServed: [
              "Amsterdam",
              "Utrecht",
              "Kasteel De Haar",
              "Rotterdam",
              "Den Haag",
              "Keukenhof",
              "Nederland",
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Bruidsfotografie & Trouwfilm Pakketten Amsterdam",
              itemListElement: [
                {
                  "@type": "Offer",
                  name: "Verrassingsaanzoek & Grachten Reel (2–3 uur)",
                  price: "550",
                  priceCurrency: "EUR",
                  url: nlWeddingCanonical,
                },
                {
                  "@type": "Offer",
                  name: "Stadhuis Amsterdam & Grachten Elopement (4–6 uur)",
                  price: "950",
                  priceCurrency: "EUR",
                  url: nlWeddingCanonical,
                },
                {
                  "@type": "Offer",
                  name: "Volledige Trouwdag Fotografie & 4K Film (10–12 uur)",
                  price: "2200",
                  priceCurrency: "EUR",
                  url: nlWeddingCanonical,
                },
                {
                  "@type": "Offer",
                  name: "Europese Destination Bruiloft (2–3 dagen)",
                  price: "3400",
                  priceCurrency: "EUR",
                  url: nlWeddingCanonical,
                },
              ],
            },
          },
          {
            "@type": "FAQPage",
            mainEntity: nlWeddingFaqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ],
      },
      semanticBodyHtml: `
      ${renderSiteHeaderNav()}
      <main style="padding: 28px 24px; background: #F6F4EF; color: #141413; max-width: 980px; margin: 0 auto;">
        <article>
          <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.14em; color: #D94E28;">TROUWFOTOGRAFIE &amp; 4K TROUWFILM AMSTERDAM · VANAF €550</p>
          <h1>Trouwfotograaf Amsterdam: Stadhuis, Grachten, Aanzoek &amp; Kasteel De Haar</h1>
          <p>${escapeHtml(nlWeddingDesc)}</p>
          <h2>Transparante Starttarieven (excl. 21% BTW)</h2>
          <ul>
            <li><strong>Verrassingsaanzoek &amp; Kort Stadhuis (2–3 uur): vanaf €550</strong> — verborgen coördinatie op de grachten + 40+ foto's + 4K reel binnen 48 uur.</li>
            <li><strong>Stadhuis Amsterdam &amp; Grachten Elopement (4–6 uur): vanaf €950</strong> — 250+ foto's, Kodak Portra 120 film &amp; 2–3 min highlightfilm.</li>
            <li><strong>Volledige Trouwdag Fotografie &amp; 4K Trouwfilm (10–12 uur): vanaf €2.200</strong> — 2-persoons foto &amp; filmteam, RDW drone, 600+ foto's &amp; 5–8 min trouwfilm.</li>
            <li><strong>Destination Europa (Parijs, Zwitserland, Comomeer): vanaf €3.400</strong> — maatwerk over 2–3 dagen.</li>
          </ul>
          <h2>Veelgestelde Vragen</h2>
          ${nlWeddingFaqs.map((f) => `<section><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></section>`).join("\n          ")}
          <p>Contact: <a href="mailto:info@yeah-amsterdam.nl">info@yeah-amsterdam.nl</a> · WhatsApp <a href="https://wa.me/31613939949">+31 06 13939949</a> · WeChat: yyx9534 · KVK-nummer: 76958663</p>
        </article>
      </main>`,
    });
  }

  const legalDocs: {
    routePath: string;
    canonicalPath: string;
    lang: string;
    title: string;
    description: string;
    heading: string;
    summary: string;
  }[] = [
    {
      routePath: "privacy-policy",
      canonicalPath: "privacy-policy",
      lang: "en",
      title: "Privacy Policy (AVG / GDPR) | YEAH Agency Amsterdam",
      description:
        "EU GDPR and Dutch AVG Privacy Policy for YEAH Agency Amsterdam (KVK 76958663): data controller disclosures, NDA discreet filming confidentiality, and client rights.",
      heading: "Privacy Policy & Confidentiality Notice (AVG / GDPR)",
      summary:
        "YEAH Agency Amsterdam (KVK-nummer: 76958663, Amsterdam, Noord-Holland) processes voluntary client inquiry data solely to prepare commercial quotes and perform NDA-protected audiovisual productions under EU GDPR / Dutch AVG law.",
    },
    {
      routePath: "privacyverklaring",
      canonicalPath: "privacy-policy",
      lang: "nl",
      title: "Privacyverklaring (AVG / GDPR) | YEAH Agency Amsterdam",
      description:
        "AVG / GDPR privacyverklaring van YEAH Agency Amsterdam (KVK 76958663): gegevensverwerking, geheimhouding en besloten producties.",
      heading: "Privacyverklaring & Geheimhouding (AVG / GDPR)",
      summary:
        "YEAH Agency Amsterdam (KVK-nummer: 76958663) verwerkt persoonsgegevens uitsluitend voor offertes en productie-uitvoering conform de Nederlandse AVG en Europese GDPR.",
    },
    {
      routePath: "terms",
      canonicalPath: "terms",
      lang: "en",
      title: "Terms & Conditions (Algemene Voorwaarden) | YEAH Agency Amsterdam",
      description:
        "Commercial video production Terms & Conditions for YEAH Agency Amsterdam (KVK 76958663): 21% BTW invoicing, deposits, weather rescheduling, 7-day delivery, and copyright transfer.",
      heading: "Terms & Conditions (Algemene Voorwaarden)",
      summary:
        "Commercial video production terms for YEAH Agency Amsterdam (KVK-nummer: 76958663): 50% booking deposit, 14-day B2B 21% BTW invoice terms, free 24h weather reschedule, 7-business-day master delivery with 2 revision rounds, and commercial usage rights governed by Dutch law.",
    },
    {
      routePath: "algemene-voorwaarden",
      canonicalPath: "terms",
      lang: "nl",
      title: "Algemene Voorwaarden | YEAH Agency Amsterdam",
      description:
        "Algemene Voorwaarden voor commerciële videoproductie bij YEAH Agency Amsterdam (KVK 76958663): 21% BTW, aanbetaling, weersverplaatsing, revisies en auteursrecht.",
      heading: "Algemene Voorwaarden — YEAH Agency Amsterdam",
      summary:
        "Algemene Voorwaarden van YEAH Agency Amsterdam (KVK-nummer: 76958663): tarieven excl. 21% BTW, 50% aanbetaling, 14 dagen betalingstermijn, kosteloze weersverplaatsing en Nederlands recht.",
    },
  ];

  for (const doc of legalDocs) {
    const canonicalUrl = `${BASE_ORIGIN}/${doc.canonicalPath}`;
    routes.push({
      routePath: doc.routePath,
      canonicalUrl,
      lang: doc.lang,
      title: doc.title,
      description: doc.description,
      keywords:
        "YEAH Agency Amsterdam Privacy Policy, GDPR AVG Videoproductie, Algemene Voorwaarden Videoproductie Amsterdam, KVK 76958663",
      ogType: "website",
      ogImage:
        "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200&auto=format&fit=crop",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: doc.heading,
        url: canonicalUrl,
        description: doc.description,
        publisher: {
          "@type": "Organization",
          name: "YEAH Agency Amsterdam",
          url: `${BASE_ORIGIN}/`,
          identifier: {
            "@type": "PropertyValue",
            name: "KVK-nummer",
            value: "76958663",
          },
        },
      },
      semanticBodyHtml: `<main><h1>${escapeHtml(doc.heading)}</h1><p>${escapeHtml(doc.summary)}</p><p>Contact: info@yeah-amsterdam.nl · WhatsApp +31 06 13939949 · Amsterdam, Noord-Holland, The Netherlands (KVK-nummer: 76958663).</p></main>`,
    });
  }

  // Dedicated Transparent Rates & European Field Playbooks Route (/rates & /playbooks)
  const ratesCanonical = `${BASE_ORIGIN}/rates`;
  const ratesTitle = "Video Production Rates Amsterdam & Expo Playbooks | From €500 — YEAH";
  const ratesDesc =
    "Transparent Amsterdam video rates (excl. 21% BTW): Brand Commercials €1,800+, RAI Expo Aftermovies €950+, Horeca Reels €850+, Local Crew €500/4h, 24h Rescue Triage & GDPR Memo.";
  const ratesFaqs = [
    {
      q: "How can an exhibitor film 2 months of LinkedIn buyer proof in 90 minutes at Amsterdam RAI or Hannover Messe?",
      a: "Instead of shutting down your booth for a full day, follow our 5-question interview blueprint across 3 overseas buyers right at your stand (90 minutes total filming). You walk away with 1 flagship expo aftermovie plus 3 client endorsement cuts ready for 8 weeks of LinkedIn distribution.",
    },
    {
      q: "What are the EU GDPR portrait rules and wireless microphone RF rules when filming at European trade shows?",
      a: "Never film readable attendee name badges, confidential NDA prototypes, or screen specs without written consent. Keep sharp focus tight on signed booth staff/interviewees (f/2.0–f/2.8) so passing crowd stays legally unidentifiable. In NL/DE/ES halls, avoid congested 2.4 GHz Wi-Fi bands—use EU-legal 470–694 MHz UHF or 32-bit float bodypacks.",
    },
    {
      q: "How do I know if damaged footage can be rescued in 24 hours instead of re-shooting?",
      a: "Check 3 thresholds: (1) If voices are not clipped at 0 dBFS, AI spectral separation cleans heavy hall echo; (2) 10-bit LOG (S-Log3 / C-Log / LogC) safely recovers +2 to +3 stops overexposure; (3) If your event ends in 12 hours, capture the lead's 30s thesis, 1 buyer quote, and 1 wide + product macro shot first.",
    },
  ];
  for (const rPath of ["rates", "playbooks"]) {
    routes.push({
      routePath: rPath,
      canonicalUrl: ratesCanonical,
      lang: "en",
      title: ratesTitle,
      description: ratesDesc,
      keywords:
        "video production cost Amsterdam, Amsterdam RAI videographer rates, 90 minute trade show video blueprint, EU GDPR exhibition filming rules, 24h video rescue Amsterdam, local camera crew Amsterdam €500, AI commercial video pricing Netherlands",
      ogType: "website",
      ogImage:
        "https://i.vimeocdn.com/video/2010646482-5398af13c453aaad0f98b8c5bc813c10f1a9bca1ca8d715547e036055189cba6-d_1280?region=us",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "YEAH Agency Amsterdam", item: `${BASE_ORIGIN}/` },
              { "@type": "ListItem", position: 2, name: "Rates & Playbooks", item: ratesCanonical },
            ],
          },
          {
            "@type": "Service",
            name: "YEAH Agency Amsterdam — Production Rates & European Expo Playbooks",
            url: ratesCanonical,
            description: ratesDesc,
            provider: {
              "@type": "Organization",
              name: "YEAH Agency Amsterdam",
              url: `${BASE_ORIGIN}/`,
              email: "info@yeah-amsterdam.nl",
              telephone: "+31613939949",
              identifier: { "@type": "PropertyValue", name: "KVK-nummer", value: "76958663" },
            },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Amsterdam Commercial Video & Crew Packages (excl. 21% BTW)",
              itemListElement: [
                { "@type": "Offer", name: "Brand Commercial & Product Film", price: "1800", priceCurrency: "EUR", url: ratesCanonical },
                { "@type": "Offer", name: "Amsterdam RAI & European Expo Aftermovie", price: "950", priceCurrency: "EUR", url: ratesCanonical },
                { "@type": "Offer", name: "Horeca, Bol.com & Social Reels Batch", price: "850", priceCurrency: "EUR", url: ratesCanonical },
                { "@type": "Offer", name: "Local Fixer & Bilingual Camera Crew (4h)", price: "500", priceCurrency: "EUR", url: ratesCanonical },
                { "@type": "Offer", name: "AI Commercial Concept Video", price: "850", priceCurrency: "EUR", url: ratesCanonical },
                { "@type": "Offer", name: "24h Emergency Crew / Broken Footage Rescue", price: "1000", priceCurrency: "EUR", url: ratesCanonical },
              ],
            },
          },
          {
            "@type": "FAQPage",
            mainEntity: ratesFaqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ],
      },
      semanticBodyHtml: `
      ${renderSiteHeaderNav()}
      <main style="padding: 28px 24px; background: #0B0B0A; color: #F2F0EA; max-width: 980px; margin: 0 auto;">
        <article>
          <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.14em; color: #E54B2B;">RATES, PRODUCTION FORMATS &amp; EUROPEAN FIELD PLAYBOOKS · KVK 76958663</p>
          <h1>Production Rates &amp; European Shoot Playbooks</h1>
          <p>${escapeHtml(ratesDesc)}</p>
          <h2>Core Production Packages (Excl. 21% BTW · €0 Travel Ring A10)</h2>
          <ul>
            <li><strong>Brand Commercial &amp; Product Film: From €1,800</strong> — Script, storyboard, 1 full-day 4K/6K cinema crew + lighting, 60–120s master + 2 vertical cutdowns, DaVinci Resolve grade, 7-day delivery.</li>
            <li><strong>Amsterdam RAI &amp; European Expo Aftermovie: From €950</strong> — Half-day or full-day booth &amp; buyer interview coverage (IBC, GreenTech, Money20/20, PLMA, Interclean, Hannover Messe, MWC), optional 48h rush delivery.</li>
            <li><strong>Social Reels, Horeca &amp; Bol.com Product Batch: From €850</strong> — 4h storefront or studio shoot delivering 3–5 edited vertical Reels or e-commerce product demos.</li>
            <li><strong>Local Fixer &amp; Bilingual Camera Crew Hire: €500 / 4h · €850 / 8h</strong> — Senior EN/NL/ZH cameraman in Amsterdam with same-day raw 4K upload.</li>
            <li><strong>24h Emergency Video Rescue (2× Rush): €1,000+ Crew / €1,100+ Edit Recovery</strong> — Last-minute shoot replacement or overnight salvage of noisy audio &amp; LOG footage.</li>
          </ul>
          <h2>90-Minute European Expo Shoot Blueprint &amp; GDPR / RF Compliance</h2>
          <p>Capture 3 buyer endorsement interviews in 90 minutes using 5 scripted questions for 2 months of LinkedIn proof, while avoiding EU GDPR attendee-badge exposure and 2.4 GHz convention hall Wi-Fi interference.</p>
          <h2>3-Minute Emergency Rescue Self-Diagnostic</h2>
          <ul>
            <li><strong>Audio Echo &amp; Noise Limit:</strong> Voices unclipped below 0 dBFS can be isolated with AI spectral repair; total audio loss pairs existing B-roll with a clean 10-minute smartphone voiceover.</li>
            <li><strong>10-Bit LOG Overexposure:</strong> S-Log3 / C-Log / LogC tolerates +2 to +3 stops highlight recovery.</li>
            <li><strong>Last 12h Shoot Priority:</strong> Shoot Lead's 30s thesis, 1 overseas buyer quote, and 1 wide booth + product macro first.</li>
          </ul>
          <h2>Frequently Asked Questions</h2>
          ${ratesFaqs.map((f) => `<section><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></section>`).join("\n          ")}
          <p>Direct Booking: Email <a href="mailto:info@yeah-amsterdam.nl">info@yeah-amsterdam.nl</a> · WhatsApp <a href="https://wa.me/31613939949">+31 06 13939949</a> · WeChat: yyx9534 · KVK-nummer: 76958663</p>
        </article>
      </main>`,
    });
  }

  for (const route of routes) {
    const cleanRel = route.routePath.replace(/^\/+|\/+$/g, "");
    const html = renderHtmlForRoute(baseHtml, route);

    // Write clean extension file (dist/<route>.html) for Vercel cleanUrls & trailingSlash:false (HTTP 200, no redirect or directory conflict)
    const flatFile = path.join(DIST_DIR, `${cleanRel}.html`);
    fs.mkdirSync(path.dirname(flatFile), { recursive: true });
    fs.writeFileSync(flatFile, html, "utf-8");
  }

  console.log(
    `[SEO Prerender] Generated ${routes.length} static route HTML files in dist/ with unique canonicals, JSON-LD, and semantic markup.`
  );
}

runPrerender();
