import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useLocation } from "react-router-dom";
import {
  Play,
  ArrowRight,
  Calendar,
  MapPin,
  Calculator,
  Mail,
  MessageCircle,
  CheckCircle2,
  ChevronDown,
  Camera,
  Film,
  Sparkles,
  Copy,
  Check,
  Clock,
  ShieldCheck,
  Compass,
  X,
  ChevronLeft,
  ChevronRight,
  Mic,
  Globe,
} from "lucide-react";
import { DETAILED_GUIDES } from "./guidesData";
import { VIDEO_PRODUCTION_CASES, type CaseStudy } from "./videoCasesData";
import { CaseVideoPlayerModal } from "./CaseVideoPlayerModal";
import { getLocalizedCase } from "./zhContent";
import { useLanguage } from "./i18n";
import {
  EditorialBlock,
  EditorialSection,
  ArchitecturalCornerMarks,
  EDITORIAL_EASE,
} from "./CreativeEffects";

import founderPortrait from "./assets/images/team_yixin_ye_1796319639775.jpg";

import weddingCanalImg from "./assets/images/wedding_canal_amsterdam_1796903061785.jpg";
import weddingStadhuisImg from "./assets/images/wedding_stadhuis_elopement_1796903062168.jpg";
import weddingCastleImg from "./assets/images/wedding_castle_haar_1796903063607.jpg";
import weddingTulipImg from "./assets/images/wedding_tulip_spring_1796903064371.jpg";
import weddingProposalImg from "./assets/images/wedding_proposal_surprise_1796903064960.jpg";
import weddingEnschedeImg from "./assets/images/enschede_prewedding_1795703848969.jpg";

interface WeddingStandalonePageProps {
  onOpenCalculator?: (cat?: "consulting" | "video" | "wedding" | "software") => void;
  onOpenContact?: (practiceId?: string, defaultSubject?: string) => void;
  defaultDutch?: boolean;
  defaultLang?: "en" | "nl" | "zh";
}

interface GalleryScene {
  id: string;
  image: string;
  location: string;
  title: string;
  specs: string;
  caption: string;
  featured?: boolean;
}

export const WeddingStandalonePage: React.FC<WeddingStandalonePageProps> = ({
  onOpenCalculator,
  onOpenContact,
  defaultDutch = false,
  defaultLang,
}) => {
  const { lang: appLang, setLang, t } = useLanguage();
  const location = useLocation();
  const pathnameLower = location.pathname.toLowerCase();
  const isDutchRoute =
    defaultDutch ||
    defaultLang === "nl" ||
    pathnameLower.includes("trouwfotograaf") ||
    pathnameLower.includes("bruidsfotograaf");
  const isChineseRoute =
    defaultLang === "zh" ||
    pathnameLower.includes("netherlands-wedding-photography-zh") ||
    pathnameLower.includes("helan-hunli");

  const initLangPathRef = useRef<string | null>(null);
  // Ensure visitors landing directly on localized NL/ZH routes get matching copy on first load unless they explicitly picked ?lang= or switched manually
  useEffect(() => {
    if (initLangPathRef.current === location.pathname) return;
    initLangPathRef.current = location.pathname;
    if (typeof window !== "undefined" && window.location.search.includes("lang=")) return;
    if (isChineseRoute && appLang !== "zh") {
      setLang("zh");
    } else if (isDutchRoute && appLang !== "nl") {
      setLang("nl");
    }
  }, [location.pathname, isDutchRoute, isChineseRoute, appLang, setLang]);

  const lang =
    isChineseRoute && appLang === "en" && initLangPathRef.current !== location.pathname
      ? "zh"
      : isDutchRoute && appLang === "en" && initLangPathRef.current !== location.pathname
      ? "nl"
      : appLang;

  const [activeVideoCase, setActiveVideoCase] = useState<CaseStudy | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [wechatCopied, setWechatCopied] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeFieldTab, setActiveFieldTab] = useState<"crowd-free" | "rain-plan">("crowd-free");

  const enGuide = DETAILED_GUIDES.find(
    (g) => g.slug === "wedding-photography-amsterdam"
  );
  const zhGuide = DETAILED_GUIDES.find(
    (g) => g.slug === "netherlands-wedding-photography-zh"
  );
  const guide = isChineseRoute ? zhGuide || enGuide : enGuide;
  const rawWeddingCase = VIDEO_PRODUCTION_CASES.find(
    (c) => c.id === "case-wedding-woerden"
  );
  const weddingCase = rawWeddingCase
    ? getLocalizedCase(rawWeddingCase, lang)
    : undefined;
  const playableWeddingCases = weddingCase ? [weddingCase] : [];

  const nlFaqs = [
    {
      q: "Wat kost een trouwfotograaf of trouwfilm in Amsterdam bij YEAH?",
      a: "Onze transparante starttarieven (excl. 21% BTW): Surprise Aanzoek & Koppelshoot vanaf €550 (2–3 uur), Stadhuis Amsterdam & Grachten Elopement vanaf €950 (4–6 uur foto + highlight video), Volledige Trouwdag Fotografie & 4K Trouwfilm vanaf €2.200 (10–12 uur dubbel team), en Europese Destination Bruiloft vanaf €3.400. Binnen de Ring A10 rekenen wij €0 reiskosten.",
    },
    {
      q: "Fotograferen jullie ook korte Stadhuis-ceremonies in Amsterdam (trouwen op het stadhuis)?",
      a: "Ja, zeer regelmatig. Van intieme burgerlijke huwelijken bij Stadhuis Amsterdam (Stopera / Amstel 1) of stadsdeelkantoren tot een aansluitende grachtenrondvaart met salonboot. Stadhuis & Grachten Elopement start vanaf €950 (4–6 uur), en korte 2-uurs sessies starten vanaf €550.",
    },
    {
      q: "Hoe organiseren jullie een geheim aanzoek (surprise proposal) op de Amsterdamse grachten?",
      a: "Vooraf delen we via WhatsApp exacte GPS-coördinaten, loophouding en onopvallende aanwijzingen voor een rustige brug aan de Herengracht of Keizersgracht. Wij staan onzichtbaar klaar met telelens en verborgen audio, leggen het echte JA-moment ongestoord vast en maken daarna 45 minuten ontspannen verlovingsportretten.",
    },
    {
      q: "Wat gebeurt er als het regent op onze trouwdag of shoot in Nederland?",
      a: "We werken altijd met een concreet regen-back-up plan: luxe transparante paraplu's die prachtig fotograferen, stijlvolle overdekte locaties (zoals de Rijksmuseum-passage, historische hotels of orangerieën), en kosteloze weersverplaatsing binnen dezelfde week voor buitenshoots.",
    },
    {
      q: "Wanneer ontvangen wij de eerste foto's en spreken jullie Nederlands, Engels en Chinees?",
      a: "De dag na jullie bruiloft of shoot (binnen 24 uur) ontvangen jullie 15 zorgvuldig nabewerkte previewfoto's om direct te delen met familie. Ons team spreekt vloeiend Nederlands, Engels, Mandarijn en Kantonees — ideaal voor tweetalige en internationale gezelschappen.",
    },
  ];

  const activeFaqs =
    lang === "nl"
      ? nlFaqs
      : lang === "zh"
      ? zhGuide?.faqs || enGuide?.faqs || []
      : enGuide?.faqs || [];

  useEffect(() => {
    if (!guide) return;

    const canonicalUrl = isDutchRoute
      ? "https://yeah-amsterdam.nl/trouwfotograaf-amsterdam"
      : isChineseRoute
      ? "https://yeah-amsterdam.nl/guides/netherlands-wedding-photography-zh"
      : enGuide?.canonicalUrl || guide.canonicalUrl;

    const title = isDutchRoute
      ? "Trouwfotograaf Amsterdam | Bruidsfotografie & 4K Trouwfilm (€550+) — YEAH"
      : isChineseRoute
      ? zhGuide?.metaTitle ||
        "荷兰婚礼拍摄 | 阿姆斯特丹领证跟拍、求婚、婚纱与 4K 婚礼电影 (€550+) — YEAH"
      : t(
          "Wedding Photographer & Videographer Amsterdam | From €550 · Stadhuis, Proposals & Castles — YEAH",
          "荷兰婚礼拍摄 | 阿姆斯特丹领证跟拍、求婚、婚纱与 4K 婚礼电影 (€550+) — YEAH",
          "Trouwfotograaf Amsterdam | Bruidsfotografie & 4K Trouwfilm (€550+) — YEAH"
        );
    const desc = isDutchRoute
      ? "Trouwfotograaf en trouwfilm in Amsterdam vanaf €550 (excl. BTW). Stadhuis ceremonie, geheim aanzoek (€550+), elopement (€950+) en hele trouwdag (€2.200+). Binnen 24 uur 15 previewfoto's."
      : isChineseRoute
      ? zhGuide?.metaDescription || guide.metaDescription
      : guide.metaDescription;
    const inLanguage = isDutchRoute ? "nl" : isChineseRoute ? "zh-CN" : "en";

    document.title = title;
    document.documentElement.lang = inLanguage;

    const setMetaTag = (
      attrName: "name" | "property",
      attrValue: string,
      content: string
    ) => {
      let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attrName, attrValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    setMetaTag("name", "description", desc);
    setMetaTag("name", "keywords", guide.keywords);
    setMetaTag("property", "og:type", "website");
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", desc);
    setMetaTag("property", "og:url", canonicalUrl);
    setMetaTag("property", "og:image", guide.heroImage);
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", desc);
    setMetaTag("name", "twitter:image", guide.heroImage);

    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement("link");
      linkCanonical.setAttribute("rel", "canonical");
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute("href", canonicalUrl);

    const pairedAlternates: Array<{ hreflang: string; href: string }> = [
      {
        hreflang: "x-default",
        href: "https://yeah-amsterdam.nl/guides/wedding-photography-amsterdam",
      },
      {
        hreflang: "en",
        href: "https://yeah-amsterdam.nl/guides/wedding-photography-amsterdam",
      },
      {
        hreflang: "nl",
        href: "https://yeah-amsterdam.nl/trouwfotograaf-amsterdam",
      },
      {
        hreflang: "zh-Hans",
        href: "https://yeah-amsterdam.nl/guides/netherlands-wedding-photography-zh",
      },
      {
        hreflang: "zh-CN",
        href: "https://yeah-amsterdam.nl/guides/netherlands-wedding-photography-zh",
      },
    ];
    document
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((node) => node.remove());
    pairedAlternates.forEach(({ hreflang, href }) => {
      const link = document.createElement("link");
      link.setAttribute("rel", "alternate");
      link.setAttribute("hreflang", hreflang);
      link.setAttribute("href", href);
      document.head.appendChild(link);
    });

    const weddingSchema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ProfessionalService",
          name: isChineseRoute
            ? "YEAH Agency Amsterdam — 荷兰婚礼拍摄与 4K 婚礼电影"
            : isDutchRoute
            ? "YEAH Trouwfilm & Bruidsfotografie Amsterdam"
            : "YEAH Wedding Cinema Amsterdam",
          inLanguage,
          url: canonicalUrl,
          description: desc,
          email: "info@yeah-amsterdam.nl",
          telephone: "+31613939949",
          priceRange: "€550 - €3,400+",
          areaServed: [
            "Amsterdam",
            "Utrecht",
            "Kasteel De Haar",
            "Rotterdam",
            "Den Haag",
            "Keukenhof",
            "Netherlands",
            "Paris",
            "Lake Como",
            "Swiss Alps",
          ],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Amsterdam Wedding Photography, Elopement & Proposal Collections",
            itemListElement: [
              {
                "@type": "Offer",
                name: "Surprise Proposal & Canal Couple Reel (2–3h)",
                price: "550",
                priceCurrency: "EUR",
                url: canonicalUrl,
              },
              {
                "@type": "Offer",
                name: "Amsterdam Stadhuis & Canal Elopement (4–6h Photo + Highlight Film)",
                price: "950",
                priceCurrency: "EUR",
                url: canonicalUrl,
              },
              {
                "@type": "Offer",
                name: "Full-Day Dutch Estate & Castle Wedding (10–12h Dual Crew + 4K Film)",
                price: "2200",
                priceCurrency: "EUR",
                url: canonicalUrl,
              },
              {
                "@type": "Offer",
                name: "European Destination Multi-Day Wedding (2–3 Days)",
                price: "3400",
                priceCurrency: "EUR",
                url: canonicalUrl,
              },
            ],
          },
        },
        ...(activeFaqs.length > 0
          ? [
              {
                "@type": "FAQPage",
                mainEntity: activeFaqs.map((faq) => ({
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

    const existingScript = document.getElementById("dynamic-route-jsonld");
    const script = existingScript || document.createElement("script");
    script.id = "dynamic-route-jsonld";
    script.setAttribute("type", "application/ld+json");
    script.textContent = JSON.stringify(weddingSchema);
    if (!existingScript) {
      document.head.appendChild(script);
    }
  }, [guide, enGuide, zhGuide, isDutchRoute, isChineseRoute, lang, t, activeFaqs]);

  // Close Lightbox on Escape & support Arrow keys
  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % galleryScenes.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + galleryScenes.length) % galleryScenes.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIdx]);

  const handleCopyWechat = () => {
    navigator.clipboard?.writeText("yyx9534");
    setWechatCopied(true);
    setTimeout(() => setWechatCopied(false), 2200);
  };

  const galleryScenes: GalleryScene[] = [
    {
      id: "canal-golden-hour",
      image: weddingCanalImg,
      location: "Herengracht · Amsterdam",
      title: t(
        "Quiet Golden-Hour Canal Walk",
        "阿姆斯特丹清晨运河黄金光线纪实",
        "Gouden Uur langs de Herengracht"
      ),
      specs: "Leica 35mm · Kodak Portra 400",
      caption: t(
        "Unscripted morning movement across historic Herengracht arched bridges before the city wakes.",
        "避开人潮的清晨 8 点，沿着绅士运河拱桥自然漫步，保留最真实的笑容与胶片光影。",
        "Ongedwongen ochtendwandeling over de Amsterdamse grachtenbruggen in zacht ochtendlicht."
      ),
      featured: true,
    },
    {
      id: "stadhuis-elopement",
      image: weddingStadhuisImg,
      location: "Stadhuis · Amsterdam",
      title: t(
        "Amsterdam Stadhuis & Civil Vows",
        "阿姆斯特丹市政厅领证与双语跟拍",
        "Trouwen Stadhuis Amsterdam & Elopement"
      ),
      specs: "Portra 400 · 50mm Documentary",
      caption: t(
        "Warm daylight editorial frames straight from civil vows into private canal portraits.",
        "从市政厅宣誓签字到步出大门拥抱亲友，无缝衔接阿姆斯特丹运河游船肖像。",
        "Warme daglichtportretten direct na de huwelijksvoltrekking bij Stadhuis Amsterdam."
      ),
    },
    {
      id: "castle-haar",
      image: weddingCastleImg,
      location: "Kasteel De Haar · Utrecht",
      title: t(
        "Kasteel De Haar Estate Portraits",
        "乌得勒支德哈尔城堡庄园婚礼",
        "Kasteel De Haar & Landgoed Bruiloft"
      ),
      specs: "Hasselblad 120 Medium Format · Film",
      caption: t(
        "Fairytale stone moat bridges, formal rose gardens, and timeless veil movement at Holland's grandest castle.",
        "护城河石桥、欧式玫瑰花园与古堡尖塔前的风动头纱，兼具典雅构图与电影氛围。",
        "Sprookjesachtige bruidsportretten op de stenen brug en in de rozentuinen van Kasteel De Haar."
      ),
    },
    {
      id: "tulip-sunrise",
      image: weddingTulipImg,
      location: "Lisse & Keukenhof · Spring",
      title: t(
        "Sunrise Tulip Fields & Windmills",
        "库肯霍夫郁金香花海日出旅拍",
        "Zonsopgang tussen de Bollenvelden"
      ),
      specs: "Mid-April – Early May · Kodak Portra",
      caption: t(
        "Mist-softened Dutch spring rows photographed cleanly at first light before tour buses arrive.",
        "四月中旬至五月初限定，赶在游客大巴抵达前的第一缕晨雾金光下定格荷兰春日。",
        "Vroege lente-ochtend in de tulpenvelden bij Lisse, ver weg van de drukte."
      ),
    },
    {
      id: "surprise-proposal",
      image: weddingProposalImg,
      location: "Keizersgracht · Blue Hour",
      title: t(
        "Undercover Surprise Canal Proposal",
        "阿姆斯特丹运河秘密求婚跟拍",
        "Verrassingsaanzoek op de Grachten"
      ),
      specs: "Kodak Portra 800 · Wireless Vow Audio",
      caption: t(
        "Stealth tele-lens + hidden audio capturing the real YES reaction under antique Amsterdam streetlamps.",
        "提前协调站位与隐蔽收音，在复古街灯亮起时完整定格单膝跪地与拥抱的惊喜瞬间。",
        "Onopvallend vastgelegd verrassingsaanzoek bij het blauwe uur langs de verlichte grachten."
      ),
    },
    {
      id: "european-countryside",
      image: weddingEnschedeImg,
      location: t("Enschede, NL · Real Archive", "荷兰恩斯赫德 · 实拍档案", "Enschede, NL · Echt Archief"),
      title: t(
        "Real Countryside Pre-Wedding Archive",
        "恩斯赫德户外婚纱旅拍实拍",
        "Echte Liefdesshoot in Twente / Enschede"
      ),
      specs: "Real Production Archive · Natural Light",
      caption: t(
        "Captured in Twente/Enschede, Netherlands — relaxed natural-light couple portraiture with zero stiff posing.",
        "YEAH 真实实拍项目档案：荷兰东部的松弛自然光情侣旅拍，记录真实自然的互动质感。",
        "Echt gerealiseerd project in Twente / Enschede — ontspannen portretten in natuurlijk daglicht."
      ),
      featured: false,
    },
  ];

  const collections = [
    {
      num: "01",
      tag: t("Proposal & Quick Stadhuis", "秘密求婚 / 轻量领证", "Aanzoek & Kort Stadhuis"),
      price: "€550",
      priceNote: t("From · excl. 21% BTW", "起 · 不含 21% BTW", "Vanaf · excl. 21% BTW"),
      title: t(
        "Surprise Proposal & Canal Couple Reel",
        "运河秘密求婚 & 双人轻量跟拍",
        "Verrassingsaanzoek & Grachten Reel"
      ),
      duration: t("2–3 Hours · Photo + 4K Reel", "2–3 小时 · 照片 + 竖屏电影短片", "2–3 Uur · Foto + 4K Reel"),
      desc: t(
        "Discreet undercover bridge coordination capturing the exact YES moment on camera & wireless audio — or intimate 2h Stadhuis Amsterdam portrait walk.",
        "秘密求婚踩点隐藏跟拍（含隐藏无线收音），或 2 小时市政厅领证轻拍，48 小时极速交付求婚竖屏大片。",
        "Onopvallende coördinatie voor het echte JA-moment op de grachten inclusief draadloze audio, of een compacte 2-uurs Stadhuis-sessie."
      ),
      deliverables: [
        t("40+ editorial edited photos + 15 next-day previews", "40+ 精修胶片感写真 + 次日交付 15 张抢先看"),
        t("60–90s vertical/horizontal 4K highlight reel in 48h", "48 小时内交付 60–90 秒 4K 求婚/情侣电影短片"),
        t("Pre-shoot exact GPS pin & lighting consultation", "拍前免费提供精准桥梁定位、光线与服装搭配建议"),
      ],
    },
    {
      num: "02",
      tag: t("Most Popular · Elopement", "热门首选 · 领证与旅拍", "Meest Gekozen · Elopement"),
      price: "€950",
      priceNote: t("From · excl. 21% BTW", "起 · 不含 21% BTW", "Vanaf · excl. 21% BTW"),
      title: t(
        "Amsterdam Stadhuis, Canal & Castle Story",
        "市政厅领证、运河游船与城堡半日全包",
        "Stadhuis Amsterdam, Grachten & Kasteel"
      ),
      duration: t("4–6 Hours · Dual Format", "4–6 小时 · 照片 + 120 胶片 + 4K 短片", "4–6 Uur · Foto + 120 Film + Video"),
      desc: t(
        "Seamless coverage across Amsterdam Stadhuis civil ceremonies, private salon boat cruises, Herengracht bridges, Kasteel De Haar, or spring Keukenhof.",
        "覆盖阿姆斯特丹市政厅仪式、私人沙龙游船、德哈尔城堡或春季郁金香花田，兼顾松弛纪实与真实胶片质感。",
        "Ideaal voor een huwelijk bij Stadhuis Amsterdam, een privé salonboot over de grachten, Kasteel De Haar of de Keukenhof."
      ),
      deliverables: [
        t("250+ high-res edited photos + Kodak Portra 120 medium format frames", "250+ 全彩精修成片 + Kodak Portra 120 中画幅胶卷"),
        t("2–3 min 4K cinematic highlight film + original ceremony audio", "2–3 分钟 4K 婚礼故事电影短片 + 仪式原声保留"),
        t("15 next-day preview stills + full cloud gallery in 10 days", "次日交付 15 张抢先看 + 10 天内交付在线云相册"),
      ],
    },
    {
      num: "03",
      tag: t("Full Wedding Day", "全天双机位婚礼", "Volledige Trouwdag"),
      price: "€2,200",
      priceNote: t("From · excl. 21% BTW", "起 · 不含 21% BTW", "Vanaf · excl. 21% BTW"),
      title: t(
        "Full-Day Dutch Estate & Castle Wedding",
        "荷兰古堡庄园全天摄影 + 4K 电影团队",
        "Volledige Bruiloft & Kasteel Reportage"
      ),
      duration: t("10–12 Hours · 2-Person Team", "10–12 小时 · 首席摄影 + 电影导演双团队", "10–12 Uur · Fotograaf & Filmer"),
      desc: t(
        "Complete storytelling from morning prep and first look through vows, speeches, and evening celebration with bilingual EN/ZH/NL coordination.",
        "从晨袍梳妆、First Look、宣誓仪式到晚宴致辞与舞会全场双机位记录；中/英/荷三语沟通贴心照顾海内外双方亲友。",
        "Complete vastlegging van voorbereiding en ceremonie tot diner, speeches en feest met tweetalige begeleiding."
      ),
      deliverables: [
        t("Lead Photographer + Cinema Filmmaker + RDW aerial drone", "首席摄影师 + 电影级摄像师 + 欧盟持证航拍"),
        t("5–8 min 4K Documentary Wedding Film + full ceremony speeches edit", "5–8 分钟 4K 主婚礼电影 + 完整宣誓与亲友致辞全记录"),
        t("600+ edited stills + 15 next-day preview photos", "600+ 全天精修写真集 + 次日交付 15 张抢先看大片"),
      ],
    },
    {
      num: "04",
      tag: t("European Destination", "欧洲跨国多日定制", "Destination Europa"),
      price: "€3,400",
      priceNote: t("From · Bespoke Travel Quote", "起 · 按行程实报差旅", "Vanaf · Europa Maatwerk"),
      title: t(
        "Paris, Swiss Alps, Lake Como & Multi-Day",
        "巴黎、瑞士雪山与意大利科莫湖定制",
        "Parijs, Zwitserse Alpen & Comomeer"
      ),
      duration: t("2–3 Days · Pan-Europe Travel", "2–3 天 · 欧洲全境飞拍定制", "2–3 Dagen · Hele Europa"),
      desc: t(
        "Editorial destination photography & cinema production across Europe combining welcome dinners, celebration day, and sunrise after-session.",
        "阿姆斯特丹团队直飞巴黎、瑞士阿尔卑斯山、科莫湖或圣托里尼，囊括欢迎晚宴、正日婚礼及次日清晨自由旅拍。",
        "Redactionele destination fotografie en trouwfilm door heel Europa inclusief welkomstdiner en sunrise shoot."
      ),
      deliverables: [
        t("Multi-location scouting, sunrise timeline & travel logistics", "多国取景规划、日出黄金光线动线与场地踩点"),
        t("EASA certified aerial cinema + Kodak Portra 120 film rolls", "欧洲持证航拍电影画面 + 多卷真实中画幅胶片"),
        t("Archival linen photobook & lifetime master cloud vault", "欧洲手工亚麻典藏实体相册 + 4K 母带永久备份"),
      ],
    },
  ];

  const workflowSteps = [
    {
      step: "01",
      title: t("Route & Light Planning", "路线踩点与光线规划", "Route- & Lichtplan"),
      desc: t(
        "Before booking, we send exact Google Maps pins for crowd-free canal bridges, Stadhuis exit timing, and a covered rain Plan B.",
        "确认前免费提供精确 Google Maps 桥梁机位、市政厅出门动线与雨天备选，不用自己盲做攻略。",
        "Vooraf ontvang je exacte locatiespeldjes voor rustige grachtenbruggen, Stadhuis-timing en een regen-plan B."
      ),
    },
    {
      step: "02",
      title: t("Gentle Multilingual Direction", "中英荷三语自然引导", "Drietalige Begeleiding"),
      desc: t(
        "No awkward forced poses — Yixin & our crew guide you smoothly in English, Dutch, Mandarin, or Cantonese while staying unobtrusive.",
        "拒绝尴尬硬摆拍；主理人与团队用中、英、荷三语温和引导动作与节奏，亲友长辈都能轻松融入。",
        "Geen stijve poses: wij coachen ontspannen in Nederlands, Engels, Mandarijn of Kantonees."
      ),
    },
    {
      step: "03",
      title: t("Next-Morning 15 Stills", "次日即交 15 张抢先看", "Binnen 24u Preview"),
      desc: t(
        "You wake up to 15 color-graded highlight stills within 24 hours so you can share the moment immediately with family abroad.",
        "拍完第二天早晨即交付 15 张电影感精修预览图，方便第一时间与海内外亲友分享喜悦。",
        "De ochtend na de shoot ontvang je al 15 nabewerkte previewfoto's om direct te delen."
      ),
    },
    {
      step: "04",
      title: t("4K Film & Archival Gallery", "4K 主电影与云相册交付", "4K Trouwfilm & Galerij"),
      desc: t(
        "Elopement galleries arrive within 10 days (full weddings in 3 weeks), paired with DaVinci-graded 4K cinema film and lifetime cloud backup.",
        "领证与旅拍 10 天内交付全集（全天婚礼 3 周），附达芬奇调色 4K 影片与永久高清云端备份。",
        "Complete galerij binnen 10 dagen (hele bruiloft 3 weken) plus 4K trouwfilm in DaVinci Resolve."
      ),
    },
  ];

  const signatureLocations = [
    {
      name: t("Amsterdam Stadhuis & Canals", "阿姆斯特丹市政厅与运河环", "Stadhuis Amsterdam & Grachten"),
      note: t(
        "Stopera civil ceremonies, Herengracht brick bridges & private salon boats",
        "Stopera 市政厅宣誓、绅士运河拱桥与私密复古游船",
        "Stopera ceremonies, monumentale grachtenbruggen & privé salonboten"
      ),
    },
    {
      name: t("Kasteel De Haar & Woerden", "乌得勒支德哈尔城堡与庄园", "Kasteel De Haar & Woerden"),
      note: t(
        "Fairytale moated castle, stone bridges & grand estate gardens",
        "护城河古堡、石桥与欧式宫廷花园（Woerden 实拍地）",
        "Sprookjesachtig kasteel met slotgracht, stenen bruggen & rozentuinen"
      ),
    },
    {
      name: t("Zaanse Schans & Keukenhof", "桑斯安斯风车村与库肯霍夫花田", "Zaanse Schans & Bollenstreek"),
      note: t(
        "Classic Dutch windmills and early-morning spring tulip rows",
        "经典荷兰风车群与清晨无人打扰的春季郁金香花海",
        "Authentieke molens en vroege ochtendsessies tussen de tulpenvelden"
      ),
    },
    {
      name: t("Paris, Switzerland & Como", "巴黎、瑞士雪山与科莫湖", "Parijs, Alpen & Comomeer"),
      note: t(
        "Seamless multi-day European destination itineraries",
        "阿姆斯特丹团队直飞欧洲浪漫地标多日定制",
        "Meerdaagse destination bruiloften door heel West-Europa"
      ),
    },
  ];

  return (
    <div className="bg-[#F6F4EF] text-[#141413] min-h-screen">
      {/* Hero Section */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-24 px-6 md:px-12 border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <EditorialBlock>
              <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#D94E28] block mb-4">
                {t(
                  "YEAH Wedding Cinema · Trouwfotograaf Amsterdam · From €550",
                  "荷兰婚礼拍摄 · 中文摄影与 4K 婚礼电影 · €550 起 · 次日预览",
                  "YEAH Trouwfilm & Bruidsfotografie · Amsterdam · Vanaf €550"
                )}
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-[#141413] leading-[1.08] tracking-tight mb-6 text-balance">
                {lang === "zh" ? (
                  <>
                    荷兰婚礼拍摄：<span className="italic text-[#D94E28] font-normal">阿姆斯特丹领证</span>、求婚与 4K 婚礼电影。
                  </>
                ) : lang === "nl" ? (
                  <>
                    Tijdloze <span className="italic text-[#D94E28] font-normal">Bruidsfotografie</span> &amp; 4K Trouwfilm in Amsterdam.
                  </>
                ) : (
                  <>
                    Timeless <span className="italic text-[#D94E28] font-normal">Wedding Cinema</span> &amp; Editorial Photography.
                  </>
                )}
              </h1>
              <p className="text-base md:text-lg text-[#141413]/75 font-light leading-relaxed mb-6 max-w-xl">
                {t(
                  "Bilingual (EN / NL / 中文) editorial storytelling for Amsterdam Stadhuis weddings, surprise canal proposals, Kasteel De Haar estates, and European destinations — delivered with 15 next-day preview stills and transparent upfront rates.",
                  "专注荷兰全境婚礼拍摄、阿姆斯特丹市政厅领证跟拍、运河秘密求婚、德哈尔城堡庄园婚礼与婚纱旅拍（覆盖鹿特丹、海牙、乌得勒支、埃因霍温与羊角村）。中/粤/英/荷四语团队，拍完次日交付 15 张精修预览，明码标价不含隐形消费。",
                  "Tweetalige (NL / EN / 中文) bruidsfotografie en 4K trouwfilms voor Stadhuis Amsterdam, verrassingsaanzoeken, Kasteel De Haar en Europa — met transparante prijzen en binnen 24 uur 15 previewfoto's."
                )}
              </p>

              {/* Transparent Starting Anchors */}
              <div className="grid grid-cols-3 gap-3 py-4 mb-7 border-y border-[#141413]/12 font-mono tabular-nums">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#141413]/55">
                    {t("Proposal / 2h", "求婚 / 领证短拍", "Aanzoek / 2u")}
                  </div>
                  <div className="text-lg sm:text-xl font-serif text-[#141413] mt-0.5">
                    €550<span className="text-xs font-mono text-[#D94E28]">+</span>
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#141413]/55">
                    {t("Stadhuis & Canal", "市政厅 / 运河半天", "Stadhuis & Gracht")}
                  </div>
                  <div className="text-lg sm:text-xl font-serif text-[#141413] mt-0.5">
                    €950<span className="text-xs font-mono text-[#D94E28]">+</span>
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#141413]/55">
                    {t("Full-Day Photo+4K", "全天摄影+4K电影", "Hele Trouwdag")}
                  </div>
                  <div className="text-lg sm:text-xl font-serif text-[#141413] mt-0.5">
                    €2,200<span className="text-xs font-mono text-[#D94E28]">+</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 mb-6">
                <button
                  type="button"
                  onClick={() =>
                    onOpenContact?.(
                      "wedding",
                      t(
                        "Wedding Date Availability & Stadhuis Route Guide",
                        "预约婚礼/求婚档期并获取阿姆斯特丹路线建议",
                        "Trouwdatum Beschikbaarheid & Gratis Route Gids Aanvragen"
                      )
                    )
                  }
                  className="inline-flex items-center gap-2.5 px-6 py-4 bg-[#141413] hover:bg-[#D94E28] text-[#F6F4EF] font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer"
                >
                  <Calendar size={14} />
                  <span>{t("Check Date & Pricing", "预约档期与免费咨询", "Check Trouwdatum")}</span>
                  <ArrowRight size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenCalculator?.("wedding")}
                  className="inline-flex items-center gap-2 px-5 py-4 bg-white hover:bg-[#ECE8DF] border border-[#141413]/15 text-[#141413] font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer"
                >
                  <Calculator size={14} className="text-[#D94E28]" />
                  <span>{t("Collection Estimator", "套系方案测算", "Pakketcalculator")}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono text-[#141413]/70">
                <a
                  href="mailto:info@yeah-amsterdam.nl?subject=Wedding%20Photography%20%26%20Cinema%20Inquiry"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#D94E28]/35 hover:border-[#D94E28] text-[#141413] transition-colors"
                >
                  <Mail size={12} className="text-[#D94E28]" />
                  <span className="select-all font-medium">info@yeah-amsterdam.nl</span>
                </a>
                <a
                  href={`https://wa.me/31613939949?text=${encodeURIComponent(
                    t(
                      "Hi YEAH Wedding Team, we would like to check availability & pricing for our wedding/proposal in the Netherlands.",
                      "你好，我们想咨询荷兰/欧洲婚礼、领证或求婚拍摄档期与报价。",
                      "Hallo YEAH team, wij willen graag beschikbaarheid en prijzen aanvragen voor bruidsfotografie / trouwfilm in Nederland."
                    )
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#141413]/12 hover:border-[#D94E28] transition-colors"
                >
                  <MessageCircle size={12} className="text-[#D94E28]" />
                  <span>WhatsApp: +31 06 13939949</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyWechat}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#141413]/12 hover:border-[#D94E28] transition-colors cursor-pointer"
                >
                  {wechatCopied ? (
                    <Check size={12} className="text-[#D94E28]" />
                  ) : (
                    <Copy size={11} className="text-[#D94E28]" />
                  )}
                  <span>
                    {wechatCopied ? t("Copied: yyx9534", "微信已复制: yyx9534", "Gekopieerd: yyx9534") : t("WeChat: yyx9534", "微信: yyx9534", "WeChat: yyx9534")}
                  </span>
                </button>
              </div>
            </EditorialBlock>
          </div>

          {/* Right Playable Featured Wedding Film Frame */}
          <div className="lg:col-span-6">
            {weddingCase && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                className="relative bg-[#161514] border border-[#141413]/15 shadow-[0_24px_60px_rgba(20,20,19,0.14)] overflow-hidden group"
              >
                <ArchitecturalCornerMarks dark />
                <div className="relative aspect-[16/10] overflow-hidden bg-[#22201E]">
                  <img
                    src={weddingCase.image}
                    alt={weddingCase.title}
                    className="w-full h-full object-cover saturate-[1.06] group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/85 via-[#141413]/25 to-transparent" />
                  {weddingCase.embedUrl && (
                    <button
                      type="button"
                      onClick={() => setActiveVideoCase(weddingCase)}
                      aria-label={t("Play Wedding Film", "播放婚礼电影成片", "Speel Trouwfilm Af")}
                      className="absolute inset-0 flex items-center justify-center cursor-pointer"
                    >
                      <span className="w-16 h-16 rounded-full bg-[#F6F4EF]/95 hover:bg-[#D94E28] text-[#141413] hover:text-white hover:scale-110 transition-all duration-300 shadow-2xl flex items-center justify-center">
                        <Play size={22} className="ml-0.5 fill-current" />
                      </span>
                    </button>
                  )}
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 pointer-events-none">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] block mb-1">
                        {t("Featured Wedding Film · Woerden, NL", "精选婚礼电影实拍 · 荷兰 Woerden", "Uitgelichte Trouwfilm · Woerden, NL")}
                      </span>
                      <h2 className="text-xl font-serif text-white">{weddingCase.title}</h2>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#141413]/75 font-light leading-relaxed max-w-md">
                    {weddingCase.summary}
                  </p>
                  {weddingCase.embedUrl && (
                    <button
                      type="button"
                      onClick={() => setActiveVideoCase(weddingCase)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#141413] hover:bg-[#D94E28] text-[#F6F4EF] font-mono text-[11px] uppercase tracking-widest transition-colors shrink-0 cursor-pointer"
                    >
                      <Play size={11} className="fill-current" />
                      <span>{t("Watch Film", "播放完整短片", "Bekijk Film")}</span>
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Conversion Trust Strip */}
      <section className="py-10 px-6 md:px-12 bg-white border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Clock,
              label: t("24h Next-Day Previews", "24 小时极速抢先看", "Binnen 24 Uur Preview"),
              value: t("15 Edited Stills Next Morning", "次日交付 15 张精修预览", "15 Foto's Volgende Ochtend"),
            },
            {
              icon: Camera,
              label: t("Digital + Analog 120", "数码电影机 + 实体胶片", "Digitaal 4K + Analoge Film"),
              value: "Kodak Portra 400 / 800 + Sony 4K",
            },
            {
              icon: Sparkles,
              label: t("Bilingual Coordination", "三语无障碍沟通", "Meertalig Team"),
              value: "NL · EN · 普通话 · 粤语",
            },
            {
              icon: ShieldCheck,
              label: t("Clear Terms & Zero Surprise", "透明条款 · 环线内免路费", "Geen Verborgen Kosten"),
              value: t("€0 Amsterdam Travel · Free Rain Backup", "Ring A10 免差旅 · 免费雨天备选", "€0 Reiskosten A10 · Gratis Regen Plan B"),
            },
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <item.icon size={16} className="text-[#D94E28] shrink-0 mt-1" />
              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#141413]/55">
                  {item.label}
                </div>
                <div className="text-sm font-serif text-[#141413] mt-0.5">{item.value}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Visual Style & Real Archive Gallery (Bento + Lightbox) */}
      <section id="gallery" className="py-20 md:py-24 px-6 md:px-12 border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto">
          <EditorialBlock className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-2">
                {t("Location Lookbook & Real Archive", "经典拍摄机位视觉参考 · 含真实成片档案", "Locatie Lookbook & Echt Archief")}
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-[#141413] text-balance">
                {t(
                  "Amsterdam Canals, Stadhuis & Dutch Castles",
                  "市政厅领证、运河清晨到德哈尔古堡视觉风格",
                  "Amsterdamse Grachten, Stadhuis & Kastelen"
                )}
              </h2>
            </div>
            <p className="text-xs font-mono text-[#141413]/65 max-w-md leading-relaxed">
              {t(
                "Pairing our real Dutch archive (Woerden film above & Enschede session) with editorial location moodboards showing natural Kodak Portra & 4K color science across each setting.",
                "结合我们的真实荷兰实拍档案（上方 Woerden 婚礼短片与下方恩斯赫德实拍）以及五大热门地点的自然光色视觉参考。点击任意画面可查看大图并询问对应机位。",
                "Combinatie van ons eigen gerealiseerde werk (Woerden-trouwfilm & Enschede-shoot) en sfeerimpressies van de toplocaties. Klik op een foto voor volledig beeld en routetips."
              )}
            </p>
          </EditorialBlock>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {galleryScenes.map((scene, idx) => (
              <div
                key={scene.id}
                onClick={() => setLightboxIdx(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightboxIdx(idx);
                  }
                }}
                className={`group relative overflow-hidden bg-[#ECE8DF] border border-[#141413]/12 cursor-pointer flex flex-col justify-between ${
                  scene.featured ? "md:col-span-2 md:row-span-2" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#DED9CE] ${
                    scene.featured ? "aspect-[16/11] md:h-full md:min-h-[420px]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={scene.image}
                    alt={`${scene.title} — ${scene.location}`}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    loading={idx === 0 ? "eager" : "lazy"}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/85 via-[#141413]/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 text-white">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#F2B705] mb-1.5">
                      <span>{scene.location}</span>
                      <span>·</span>
                      <span className="text-white/75">{scene.specs}</span>
                    </div>
                    <h3 className={`font-serif text-white ${scene.featured ? "text-2xl md:text-3xl" : "text-lg md:text-xl"}`}>
                      {scene.title}
                    </h3>
                    {scene.featured && (
                      <p className="text-xs md:text-sm text-white/80 font-light mt-2 max-w-xl">
                        {scene.caption}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Pricing & Collections Section */}
      <section id="collections" className="py-20 md:py-28 px-6 md:px-12 bg-white border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto">
          <EditorialBlock className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-2">
                {t("Transparent Pricing · Collections", "明码标价 · 婚礼与旅拍套系", "Transparante Tarieven · Pakketten")}
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-[#141413]">
                {t(
                  "Photography & Cinema Collections",
                  "阿姆斯特丹婚礼摄影与电影套系方案",
                  "Fotografie & Trouwfilm Pakketten"
                )}
              </h2>
            </div>
            <div className="text-xs font-mono text-[#141413]/65">
              {t(
                "All listed starting prices excl. 21% BTW · Official KvK 76958663 invoice",
                "以下均为透明起步价（不含 21% BTW）· 开具荷兰正规 KvK 发票",
                "Alle starttarieven zijn excl. 21% BTW · Officiële KvK-factuur"
              )}
            </div>
          </EditorialBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {collections.map((col) => (
              <div
                key={col.num}
                className="bg-[#F6F4EF] border border-[#141413]/12 p-7 flex flex-col justify-between hover:border-[#D94E28] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#D94E28] uppercase tracking-widest mb-3">
                    <span>{col.num} · {col.tag}</span>
                  </div>
                  <h3 className="text-xl font-serif text-[#141413] mb-3 min-h-[3.5rem]">{col.title}</h3>
                  <div className="mb-4 pb-4 border-b border-[#141413]/10">
                    <div className="text-3xl font-serif text-[#141413] tabular-nums">{col.price}</div>
                    <div className="text-[11px] font-mono text-[#141413]/55 mt-1">{col.priceNote}</div>
                    <div className="text-[11px] font-mono text-[#D94E28] mt-1">{col.duration}</div>
                  </div>
                  <p className="text-xs text-[#141413]/75 font-light leading-relaxed mb-5">
                    {col.desc}
                  </p>
                  <ul className="space-y-2.5 mb-8">
                    {col.deliverables.map((d, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2 text-xs text-[#141413]/85 font-light leading-snug">
                        <CheckCircle2 size={13} className="text-[#D94E28] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenContact?.("wedding", `${col.title} (${col.price} · ${col.duration})`)
                  }
                  className="w-full py-3.5 px-4 bg-[#141413] hover:bg-[#D94E28] text-[#F6F4EF] font-mono text-[11px] uppercase tracking-widest transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>{t("Reserve or Customize", "预约此方案 / 咨询", "Offerte Aanvragen")}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practical Field Playbook: Crowd-Free Map & Dutch Rain Plan B (Non-Salesy Value) */}
      <section className="py-20 px-6 md:px-12 bg-white border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-[#141413]/12">
            <div className="max-w-2xl">
              <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#D94E28] block mb-2">
                {t(
                  "Open Amsterdam Field Notes · Use Even Without Booking",
                  "新人备婚避坑实操笔记 · 不预订也能直接抄作业",
                  "Praktische Veldgids · Gratis te Gebruiken"
                )}
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#141413] leading-tight">
                {t(
                  "Crowd-Free Bridge Coordinates & Dutch Rain Plan B",
                  "阿姆斯特丹领证求婚避坑图 & 荷兰雨天 B 计划清单",
                  "Rustige Bruggen, Geheim Aanzoek & Regen Plan B"
                )}
              </h2>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ECE8DF] border border-[#141413]/12 self-start lg:self-auto">
              <button
                type="button"
                onClick={() => setActiveFieldTab("crowd-free")}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFieldTab === "crowd-free"
                    ? "bg-[#141413] text-[#F6F4EF] font-medium"
                    : "text-[#141413]/70 hover:text-[#141413]"
                }`}
              >
                {t("01 · Crowd-Free & Coffee Decoy", "01 · 零人潮避坑图", "01 · Rustige Route & Aanzoek")}
              </button>
              <button
                type="button"
                onClick={() => setActiveFieldTab("rain-plan")}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFieldTab === "rain-plan"
                    ? "bg-[#141413] text-[#F6F4EF] font-medium"
                    : "text-[#141413]/70 hover:text-[#141413]"
                }`}
              >
                {t("02 · Rain Plan B List", "02 · 雨天室内备选清单", "02 · Regen Plan B Lijst")}
              </button>
            </div>
          </div>

          {activeFieldTab === "crowd-free" ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-7 bg-[#F6F4EF] border border-[#141413]/12 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] block mb-2 tabular-nums">
                    07:30 – 09:00 CET · {t("Zero Tour-Boat Light", "避开逆光与游船人潮", "Zonder Drukte & Tegenlicht")}
                  </span>
                  <h3 className="text-xl font-serif text-[#141413] mb-3">
                    {t("3 Canal Bridges Before Tourists Wake", "清晨不用 P 路人的 3 座顺光运河桥", "3 Grachtenbruggen Zonder Mensenmassa")}
                  </h3>
                  <ul className="space-y-2.5 text-xs text-[#141413]/80 font-light leading-relaxed">
                    <li>
                      <strong className="font-medium text-[#141413]">1. Staalmeestersbrug (Groenburgwal):</strong>{" "}
                      {t(
                        "Facing Zuiderkerk spire with calm mirror water and zero bus groups until 09:30.",
                        "正对南教堂尖顶与倒影水面，09:30 前几乎没有旅行团经过，顺光不发黑。",
                        "Uitzicht op de Zuiderkerk met spiegelend water en zacht ochtendlicht."
                      )}
                    </li>
                    <li>
                      <strong className="font-medium text-[#141413]">2. Reguliersgracht · 7 Bridges Corner:</strong>{" "}
                      {t(
                        "Clean multi-arch depth facing South; best 07:45–08:45 before canal boat traffic starts.",
                        "经典七桥连拱纵深机位，07:45–08:45 之间游船未开航，水面最干净。",
                        "De zeven bogen in beeld voordat de rondvaartboten om 09:30 starten."
                      )}
                    </li>
                    <li>
                      <strong className="font-medium text-[#141413]">3. Brouwersgracht / Herengracht Bend:</strong>{" "}
                      {t(
                        "Historic warehouse brick facades shelter wind and bounce warm soft light onto faces.",
                        "红砖仓库立面自带天然柔光反光板，防风且避开自行车主干道拥堵。",
                        "Historische pakhuizen geven beschutting tegen wind en hard zonlicht."
                      )}
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-7 bg-[#F6F4EF] border border-[#141413]/12 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] block mb-2 tabular-nums">
                    ≤ 15 MIN FROM AMSTEL 1 · {t("Stopera Stadhuis Walk", "市政厅步行 15 分钟内", "Op Loopafstand van Stopera")}
                  </span>
                  <h3 className="text-xl font-serif text-[#141413] mb-3">
                    {t("2 Dry Covered Arcades After Civil Vows", "Stopera 市政厅领证后 15 分钟内可达的 2 个躲雨拱廊", "2 Overdekte Arcades Direct Na het Stadhuis")}
                  </h3>
                  <ul className="space-y-2.5 text-xs text-[#141413]/80 font-light leading-relaxed">
                    <li>
                      <strong className="font-medium text-[#141413]">1. Oudemanhuispoort (3 min walk):</strong>{" "}
                      {t(
                        "18th-century covered book-market passage steps from Amstel 1 — stone arches keep drizzle completely off veil & suits.",
                        "距离 Stopera 市政厅步行仅 3 分钟！百年拱形书廊与内部庭院完全遮雨，拍出来很有欧洲学院复古感。",
                        "Slechts 3 minuten lopen van Amstel 1: overdekte historische boekenpassage en stenen bogen."
                      )}
                    </li>
                    <li>
                      <strong className="font-medium text-[#141413]">2. Rijksmuseum Vaulted Passage (12 min):</strong>{" "}
                      {t(
                        "Monumental vaulted brick hall open free all day — clean architectural echo, zero mud on wedding shoes.",
                        "免费开放的国家博物馆宏大红砖穹顶通道，头顶全遮蔽不淋雨，地面平整不脏婚纱和皮鞋。",
                        "Gratis toegankelijke gewelfde doorgang; droog, indrukwekkend en vriendelijk voor trouwschoenen."
                      )}
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-7 bg-[#F6F4EF] border border-[#141413]/12 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] block mb-2">
                    {t("Anti-Awkward Decoy Script", "秘密求婚不露馅话术", "Onopvallend Aanzoek-Script")}
                  </span>
                  <h3 className="text-xl font-serif text-[#141413] mb-3">
                    {t("The 'Morning Coffee' Proposal Routine", "怎么借口“喝杯咖啡”自然走到求婚桥不穿帮", "Met een 'Koffiewandeling' Zonder Argwaan")}
                  </h3>
                  <p className="text-xs text-[#141413]/80 font-light leading-relaxed mb-3">
                    {t(
                      "Partners instantly sense a setup when you insist on dressing up 'just for canal photos' or ask them to stand on a chalk X while a stranger raises a camera.",
                      "如果突然要求对方穿得特别正式“去运河边打卡”或者停在人多的桥头等机位，90% 的人当场就会猜到。更自然的做法是：",
                      "Een aanzoek valt op als u zonder reden naar één brug stuurt. Gebruik deze simpele koffie-route:"
                    )}
                  </p>
                  <ul className="space-y-2 text-xs text-[#141413]/80 font-light leading-relaxed">
                    <li>
                      •{" "}
                      {t(
                        "Say: 'Let's walk via Groenburgwal to grab a cardamom bun & coffee near Staalstraat before sightseeing.'",
                        "借口路线：约她「先沿着 Groenburgwal 散步去 Staalstraat 那边买杯热咖啡和肉桂卷，再去游船/逛街」。",
                        "Zeg: 'Laten we via de Groenburgwal wandelen voor een goede espresso en kaneelbroodje.'"
                      )}
                    </li>
                    <li>
                      •{" "}
                      {t(
                        "Pause 15 seconds facing the Zuiderkerk spire reflection while our undercover photographer sits casually on a bench with a 70–200mm lens and hidden mic.",
                        "路过 Staalmeestersbrug 时顺势停 15 秒指一下教堂水面倒影；我们的摄影师已提前坐在长椅或咖啡外摆位用长焦就位，全程零指令偷拍。",
                        "Stop 15 seconden om het uitzicht te bekijken; onze fotograaf staat onopvallend op afstand klaar met telelens."
                      )}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-[#F6F4EF] border border-[#141413]/12 overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <thead>
                  <tr className="border-b border-[#141413]/15 bg-[#ECE8DF] text-[#141413] font-mono uppercase tracking-wider text-[11px]">
                    <th className="p-4 font-semibold">{t("Rain Backup Location", "高颜值防雨备选地点", "Overdekte Locatie")}</th>
                    <th className="p-4 font-semibold">{t("Cost / Access", "门票与预约门槛", "Kosten / Toegang")}</th>
                    <th className="p-4 font-semibold">{t("Why It Works on Rainy Days", "为什么雨天出片反而更好看", "Waarom Ideaal Bij Regen")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141413]/10 font-light text-[#141413]/85">
                  <tr>
                    <td className="p-4 font-medium text-[#141413]">
                      Oudemanhuispoort (Amsterdam Centrum)
                    </td>
                    <td className="p-4 font-mono text-xs tabular-nums">
                      {t("€0 Free · 3 min from Stadhuis", "免费开放 · 距市政厅 3 分钟", "€0 Gratis · 3 min v. Stopera")}
                    </td>
                    <td className="p-4">
                      {t(
                        "18th-century covered wooden book gallery & inner stone courtyard arches; warm diffused light without umbrellas.",
                        "18 世纪复古书廊拱门与内庭院全顶部遮蔽，雨天无需撑伞就能拍出老电影质感。",
                        "Overdekte historische boekengalerij en stenen binnenhof; geen paraplu nodig."
                      )}
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-[#141413]">
                      Rijksmuseum Vaulted Passage (Museumkwartier)
                    </td>
                    <td className="p-4 font-mono text-xs tabular-nums">
                      {t("€0 Free · Open daily", "免费免门票 · 全天开放", "€0 Gratis · Dagelijks open")}
                    </td>
                    <td className="p-4">
                      {t(
                        "High brick cathedral vaults shelter wind and heavy rain while framing sweeping wide-angle silhouettes.",
                        "宏伟红砖穹顶拱廊完全挡风遮雨，天然形成对称纵深构图，广角构图极具仪式感。",
                        "Hoge bakstenen gewelven houden wind en regen tegen met diepe symmetrische lijnen."
                      )}
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-[#141413]">
                      Hortus Botanicus · Palm Greenhouse (Plantage)
                    </td>
                    <td className="p-4 font-mono text-xs tabular-nums">
                      {t("~€13.50/person · 6 min from Stadhuis", "约 €13.50/人门票 · 距市政厅 6 分钟", "~€13,50 p.p. · 6 min lopen")}
                    </td>
                    <td className="p-4">
                      {t(
                        "Monumental 1912 glass conservatory full of tropical palms and warm diffused humidity—raindrops on glass roofs add cinematic atmosphere.",
                        "百年历史玻璃棕榈温室与三层气候馆，既避寒避雨又能拍出热带绿植杂志感，雨滴落在玻璃顶上更有氛围。",
                        "Monumentale palmenkas vol tropisch groen en zacht diffuus licht door het glazen dak."
                      )}
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-[#141413]">
                      Pandhof van de Dom (Utrecht Centrum)
                    </td>
                    <td className="p-4 font-mono text-xs tabular-nums">
                      {t("€0 Free · Near Kasteel De Haar", "免费开放 · 乌得勒支教堂回廊", "€0 Gratis · Utrecht Centrum")}
                    </td>
                    <td className="p-4">
                      {t(
                        "14th-century covered Gothic stone cloister wrapping a tranquil herb garden—ideal paired with Kasteel De Haar or Woerden weddings.",
                        "14 世纪哥特式有顶回廊环绕药草花园，前往古堡途中遇到阵雨时是最从容的免费备选场地。",
                        "14e-eeuwse overdekte kloostergang rondom een binnentuin, ideaal vlak bij Kasteel De Haar."
                      )}
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-[#141413]">
                      {t("Private Salon Boat + 24h Weather Shift", "私密复古沙龙游船 + 24 小时免费微调档期", "Privé Salonboot + Flexibel Verplaatsen")}
                    </td>
                    <td className="p-4 font-mono text-xs tabular-nums">
                      {t("Included Weather Flexibility", "户外旅拍支持免费微调改期", "Gratis Weersgarantie")}
                    </td>
                    <td className="p-4">
                      {t(
                        "Covered mahogany canal salon boats keep guests warm with champagne while gliding past historic gables; outdoor elopements can shift times free within the week.",
                        "全封闭复古桃花心木游船内自带暖气与通透玻璃窗，雨中在船舱喝香槟航拍同样惬意；纯户外旅拍还支持同周免费灵活调换时段。",
                        "Verwarmde salonboot met grote ramen over de grachten, of kosteloos verplaatsen binnen dezelfde week."
                      )}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Light-Conversion Lead Magnet: Free Stadhuis & Golden-Hour Route Guide */}
      <section className="py-16 px-6 md:px-12 bg-[#ECE8DF]/75 border-b border-[#141413]/10">
        <div className="max-w-6xl mx-auto bg-white border border-[#141413]/15 p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.28em] text-[#D94E28] mb-3">
              <Compass size={14} />
              <span>
                {t(
                  "Free Before You Book · No Obligation",
                  "拍前免费领取 · 零压力路线规划",
                  "Gratis Voorafgaand · Vrijblijvend Advies"
                )}
              </span>
            </div>
            <h2 className="text-2xl md:text-4xl font-serif text-[#141413] mb-3">
              {t(
                "Free Amsterdam Stadhuis, Canal & Proposal Golden-Hour Timeline",
                "免费获取：阿姆斯特丹市政厅领证、求婚与运河黄金光线路线指南",
                "Gratis Route- & Lichtplan: Stadhuis Amsterdam, Grachten & Aanzoek"
              )}
            </h2>
            <p className="text-sm text-[#141413]/75 font-light leading-relaxed">
              {t(
                "Still comparing dates or venues? Email info@yeah-amsterdam.nl with your preferred month or Stadhuis time slot — within 24 hours we reply with exact crowd-free canal bridges, private salon boat boarding piers, and a tailored indoor rain backup list.",
                "还在对比日期或场地？发邮件至 info@yeah-amsterdam.nl 告诉我们意向月份或市政厅领证时间段——24 小时内免费回寄一份专属路线建议（含避开人群的桥梁定位、游船登船点与雨天室内备选清单）。",
                "Twijfelen jullie nog over de beste datum of locatie? Mail naar info@yeah-amsterdam.nl met jullie gewenste maand of Stadhuis-tijdslot en ontvang binnen 24 uur een gratis routeplan met rustige bruggen en regen-back-up."
              )}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <a
              href={`mailto:info@yeah-amsterdam.nl?subject=${encodeURIComponent(
                t(
                  "Free Amsterdam Stadhuis & Golden-Hour Route Guide Request",
                  "领取免费阿姆斯特丹领证/求婚光线路线指南",
                  "Aanvraag Gratis Amsterdam Route- & Lichtplan"
                )
              )}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#D94E28] hover:bg-[#141413] text-white font-mono text-xs uppercase tracking-widest transition-colors whitespace-nowrap"
            >
              <Mail size={14} />
              <span>{t("Email for Route Plan", "发邮件免费领取路线", "Mail voor Routeplan")}</span>
            </a>
            <button
              type="button"
              onClick={() =>
                onOpenContact?.(
                  "wedding",
                  t(
                    "Free Amsterdam Stadhuis & Golden-Hour Route Guide Request",
                    "领取免费阿姆斯特丹领证/求婚光线路线指南",
                    "Aanvraag Gratis Amsterdam Route- & Lichtplan"
                  )
                )
              }
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#141413] hover:bg-[#D94E28] text-[#F6F4EF] font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer whitespace-nowrap"
            >
              <Compass size={14} />
              <span>{t("Request Online", "在线填表领取", "Online Aanvragen")}</span>
            </button>
            <a
              href={`https://wa.me/31613939949?text=${encodeURIComponent(
                t(
                  "Hi YEAH Team, could you share your free Amsterdam Stadhuis & Golden-Hour Route Guide for our shoot?",
                  "你好，我想免费获取一份阿姆斯特丹市政厅/运河拍照黄金光线路线建议。",
                  "Hallo, kunnen jullie het gratis Amsterdam route- & lichtplan delen voor onze trouwdatum?"
                )
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#F6F4EF] hover:bg-[#ECE8DF] border border-[#141413]/15 text-[#141413] font-mono text-xs uppercase tracking-widest transition-colors whitespace-nowrap"
            >
              <MessageCircle size={14} className="text-[#D94E28]" />
              <span>{t("Ask via WhatsApp", "WhatsApp 领取", "Ontvang via WhatsApp")}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Producer Pedigree & Stress-Free Wedding Process (Zero Fabricated Claims) */}
      <section className="py-20 px-6 md:px-12 border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto space-y-14">
          {/* Producer Pedigree */}
          <EditorialSection>
            <div className="bg-white border border-[#141413]/15 p-7 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 aspect-[4/3] overflow-hidden bg-[#ECE8DF] border border-[#141413]/10">
                <img
                  src={founderPortrait}
                  alt="Yixin Ye — Lead Producer & Photographer at YEAH Agency Amsterdam"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.25em] text-[#D94E28]">
                  <Globe size={13} />
                  <span>
                    {t(
                      "In-House Commercial Cinema Team Behind Every Wedding",
                      "商业电影原班团队亲自执拍 · 自 2020 年立足阿姆斯特丹",
                      "Ervaren Commercieel Filmteam Achter Jullie Bruiloft"
                    )}
                  </span>
                </div>
                <h2 className="text-2xl md:text-4xl font-serif text-[#141413]">
                  {t(
                    "Shot Directly by Yixin Ye & Our Amsterdam Studio Crew",
                    "主理人 Yixin Ye 与自有摄影师团队全程直连执拍，不外包",
                    "Persoonlijk Vastgelegd door Yixin Ye & Ons Amsterdamse Team"
                  )}
                </h2>
                <p className="text-sm text-[#141413]/75 font-light leading-relaxed max-w-3xl">
                  {t(
                    "Rather than hiring random freelance wedding shooters, your elopement or wedding is photographed and filmed by YEAH Agency Amsterdam (KVK 76958663, Est. 2020) — the same commercial cinema team trusted across Europe by Hanshow Europe, Aspadz, Amsterdam RAI, and the Dutch reality show 'Tram Dating'. You get studio-grade Sony 4K & Kodak 120 film reliability with zero middleman markup.",
                    "不同于临时拼凑的兼职婚摄团队，你的婚礼或领证跟拍由 YEAH Agency Amsterdam（KVK 76958663，2020 年成立）主理人与自有商业影视团队直接拍摄——正是汉朔欧洲、Aspadz、Amsterdam RAI 及荷兰原创真人秀《Tram Dating》背后的同一支电影级摄制队伍。器材、收音与色调标准全线拉满，绝不转包。",
                    "Geen willekeurige freelancers, maar het vaste camerateam van YEAH Agency Amsterdam (KVK 76958663, sinds 2020) — bekend van commerciële producties voor o.a. Hanshow Europe, Aspadz, Amsterdam RAI en het Nederlandse programma 'Tram Dating'. Direct contact, professionele audio en cinema-kleurcorrectie."
                  )}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-6 text-xs font-mono text-[#141413]/70">
                  <span className="inline-flex items-center gap-1.5">
                    <Camera size={13} className="text-[#D94E28]" />
                    Sony 4K Cinema + Kodak Portra 120
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mic size={13} className="text-[#D94E28]" />
                    {t("Dual Wireless Vow Audio", "双通道隐蔽宣誓收音", "Verborgen Gelofte Audio")}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck size={13} className="text-[#D94E28]" />
                    KVK 76958663 · Ring A10 €0 Travel
                  </span>
                </div>
              </div>
            </div>
          </EditorialSection>

          {/* 4-Step Transparent Shoot Process */}
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-2">
              {t("How We Work Together", "拍摄全流程保障", "Zo Werken Wij")}
            </span>
            <h3 className="text-2xl md:text-4xl font-serif text-[#141413] mb-8">
              {t(
                "From First Email or Message to Next-Day Previews",
                "从首次邮件或消息沟通到次日清晨抢先看成片",
                "Van Eerste E-mail tot 24-Uurs Preview"
              )}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {workflowSteps.map((w) => (
                <div
                  key={w.step}
                  className="bg-white border border-[#141413]/12 p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-mono text-[#D94E28] block mb-2">
                      STEP {w.step}
                    </span>
                    <h4 className="text-lg font-serif text-[#141413] mb-2">{w.title}</h4>
                    <p className="text-xs text-[#141413]/75 font-light leading-relaxed">
                      {w.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Signature Locations */}
      <section id="locations" className="py-20 px-6 md:px-12 bg-[#ECE8DF]/60 border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto">
          <EditorialSection>
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-2">
              {t("Curated Backdrops", "经典取景地", "Locaties")}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-[#141413] mb-10">
              {t("Netherlands & European Estates We Shoot", "阿姆斯特丹、荷兰古堡与欧洲热门拍摄地", "Nederlandse Kastelen & Europese Bestemmingen")}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {signatureLocations.map((loc, idx) => (
                <div key={idx} className="p-6 bg-white border border-[#141413]/10">
                  <span className="text-xs font-mono text-[#D94E28] block mb-2">0{idx + 1}</span>
                  <h3 className="font-serif text-xl text-[#141413] mb-2">{loc.name}</h3>
                  <p className="text-xs text-[#141413]/70 font-light leading-relaxed">{loc.note}</p>
                </div>
              ))}
            </div>
          </EditorialSection>
        </div>
      </section>

      {/* FAQ Section */}
      {activeFaqs.length > 0 && (
        <section id="wedding-faq" className="py-20 px-6 md:px-12 border-b border-[#141413]/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-2">
              {t("Wedding Planning FAQ", "备婚与拍摄常见问题", "Veelgestelde Vragen")}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-[#141413] mb-8">
              {t("Frequently Asked Questions", "新人常见疑问解答", "Veelgestelde Vragen")}
            </h2>
            <div className="space-y-4">
              {activeFaqs.map((faq, fIdx) => {
                const isOpen = openFaqIdx === fIdx;
                return (
                  <div key={fIdx} className="border border-[#141413]/12 bg-white overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : fIdx)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 group cursor-pointer"
                    >
                      <span className="text-base font-serif text-[#141413] group-hover:text-[#D94E28] transition-colors">
                        {faq.q}
                      </span>
                      <ChevronDown
                        size={16}
                        className={`text-[#141413]/50 transition-transform shrink-0 ${
                          isOpen ? "rotate-180 text-[#D94E28]" : ""
                        }`}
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
                          <div className="px-5 pb-5 pt-3 text-sm text-[#141413]/75 font-light leading-relaxed border-t border-[#141413]/8">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Final Conversion CTA */}
      <section className="py-20 px-6 md:px-12 bg-[#161514] text-[#F6F4EF]">
        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-[#D94E28] block mb-2">
              {t("Limited Annual Commissions · 2026/2027 Open", "2026/2027 档期开放 · 每年限量承接", "Beperkte Beschikbaarheid · 2026/2027")}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-3">
              {t("Tell Us About Your Wedding or Proposal Date", "分享你们的婚礼日期、市政厅领证或求婚计划", "Vertel Ons Over Jullie Trouwdatum of Aanzoek")}
            </h2>
            <p className="text-sm text-[#F6F4EF]/75 font-light max-w-xl mb-3">
              {t(
                "Write to us first via email (info@yeah-amsterdam.nl), or message via WhatsApp (+31 06 13939949) or WeChat (yyx9534) for full uncropped couple galleries, Stadhuis timing tips, and custom European travel rates.",
                "欢迎优先发送邮件至 info@yeah-amsterdam.nl，或通过 WhatsApp (+31 06 13939949) / 微信 (yyx9534) 联系我们，获取婚礼实拍全集、市政厅时间建议与定制报价表。",
                "Stuur bij voorkeur een e-mail naar info@yeah-amsterdam.nl, of neem contact op via WhatsApp (+31 06 13939949) of WeChat (yyx9534) voor beschikbaarheid."
              )}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#F6F4EF]/75">
              <span>{t("Email (Preferred):", "优先邮箱:", "E-mail:")} <a href="mailto:info@yeah-amsterdam.nl" className="text-white underline underline-offset-4 hover:text-[#D94E28] select-all">info@yeah-amsterdam.nl</a></span>
              <span>·</span>
              <span>WhatsApp: <a href="https://wa.me/31613939949" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#D94E28]">+31 06 13939949</a></span>
              <span>·</span>
              <span>WeChat: <span className="text-white select-all">yyx9534</span></span>
              <span>·</span>
              <span>KVK: 76958663</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href="mailto:info@yeah-amsterdam.nl?subject=Wedding%20%2F%20Proposal%20Inquiry"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#D94E28] hover:bg-[#F6F4EF] text-white hover:text-[#141413] font-mono text-xs uppercase tracking-widest transition-colors whitespace-nowrap"
            >
              <Mail size={14} />
              <span>{t("Email Us Directly", "发送咨询邮件", "Stuur E-mail")}</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenContact?.("wedding", "Wedding / Proposal Inquiry")}
              className="inline-flex items-center justify-center gap-2 px-5 py-4 bg-white/10 hover:bg-white/20 text-white font-mono text-xs uppercase tracking-widest border border-white/15 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t("Online Form", "在线留档", "Formulier")}</span>
            </button>
            <a
              href="https://wa.me/31613939949"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-4 bg-white/10 hover:bg-white/20 text-white font-mono text-xs uppercase tracking-widest border border-white/15 transition-colors whitespace-nowrap"
            >
              <MessageCircle size={14} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Viewer */}
      <AnimatePresence>
        {lightboxIdx !== null && galleryScenes[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 bg-[#0C0B0A]/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close Preview"
              className="absolute top-5 right-5 w-11 h-11 bg-white/10 hover:bg-[#D94E28] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx - 1 + galleryScenes.length) % galleryScenes.length);
              }}
              aria-label="Previous Photo"
              className="hidden md:flex absolute left-6 w-11 h-11 bg-white/10 hover:bg-[#D94E28] text-white items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full bg-[#141413] border border-white/15 overflow-hidden shadow-2xl"
            >
              <div className="relative max-h-[70vh] bg-[#0C0B0A] flex items-center justify-center overflow-hidden">
                <img
                  src={galleryScenes[lightboxIdx].image}
                  alt={galleryScenes[lightboxIdx].title}
                  className="max-h-[70vh] w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#161514] text-[#F6F4EF]">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#D94E28] mb-1">
                    {galleryScenes[lightboxIdx].location} · {galleryScenes[lightboxIdx].specs}
                  </div>
                  <h3 className="text-xl font-serif text-white">
                    {galleryScenes[lightboxIdx].title}
                  </h3>
                  <p className="text-xs text-[#F6F4EF]/75 font-light mt-1 max-w-2xl">
                    {galleryScenes[lightboxIdx].caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const chosenTitle = galleryScenes[lightboxIdx].title;
                    setLightboxIdx(null);
                    onOpenContact?.("wedding", `Location Inquiry: ${chosenTitle}`);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#D94E28] hover:bg-[#F6F4EF] text-white hover:text-[#141413] font-mono text-[11px] uppercase tracking-widest transition-colors shrink-0 cursor-pointer"
                >
                  <span>{t("Inquire About This Route", "预约同款机位路线", "Vraag Deze Locatie Aan")}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx + 1) % galleryScenes.length);
              }}
              aria-label="Next Photo"
              className="hidden md:flex absolute right-6 w-11 h-11 bg-white/10 hover:bg-[#D94E28] text-white items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <CaseVideoPlayerModal
        activeCase={activeVideoCase}
        playableCases={playableWeddingCases}
        onSelectCase={setActiveVideoCase}
        onClose={() => setActiveVideoCase(null)}
      />
    </div>
  );
};
