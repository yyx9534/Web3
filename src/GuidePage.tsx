import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Clock,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Share2,
  Printer,
  Calculator,
  MessageCircle,
  Copy,
  Check,
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { DETAILED_GUIDES, DetailedGuide } from "./guidesData";
import {
  CHINA_FIXER_LOCALE_LIST,
  CHINA_FIXER_LOCALES_MAP,
  ChinaFixerLocaleCode,
} from "./chinaFixerLocales";
import {
  editorialStaggerContainer,
  editorialCardVariants,
  EditorialBlock,
  EditorialSection,
} from "./CreativeEffects";
import { useLanguage } from "./i18n";
import {
  useDomainRealm,
  getRealmHomePath,
  getGuideSlugsForRealm,
  isDiscreetNicheSlug,
} from "./domainRealm";

export const GuidePage: React.FC<{
  defaultSlug?: string;
  chinaLocale?: ChinaFixerLocaleCode;
  onOpenCalculator?: (cat?: "consulting" | "video" | "wedding" | "software") => void;
  onOpenContact?: (practiceId?: string, defaultSubject?: string) => void;
}> = ({ defaultSlug, chinaLocale, onOpenCalculator, onOpenContact }) => {
  const params = useParams();
  const navigate = useNavigate();
  const slug = defaultSlug || params.slug;

  const baseGuide = DETAILED_GUIDES.find((g) => g.slug === slug);
  const localeCfg =
    baseGuide?.slug === "china-film-production-fixer" && chinaLocale
      ? CHINA_FIXER_LOCALES_MAP[chinaLocale]
      : undefined;
  const isLocalizedVariant = Boolean(localeCfg && localeCfg.code !== "en");
  const guide: DetailedGuide | undefined = baseGuide
    ? localeCfg && isLocalizedVariant
      ? {
          ...baseGuide,
          badge: localeCfg.badge,
          title: localeCfg.title,
          subtitle: localeCfg.subtitle,
          metaTitle: localeCfg.metaTitle,
          metaDescription: localeCfg.metaDescription,
          keywords: `${localeCfg.keywords}, ${baseGuide.keywords}`,
          canonicalUrl: localeCfg.canonicalUrl,
          introduction: localeCfg.introduction,
          faqs: [...localeCfg.faqs, ...baseGuide.faqs.slice(0, 3)],
        }
      : baseGuide
    : undefined;
  const { t } = useLanguage();
  const { realm, hostRealm } = useDomainRealm();
  const isDark = realm === "studio";
  const realmHomePath = getRealmHomePath(realm, hostRealm);
  const allowedGuideSlugs = getGuideSlugsForRealm(realm);
  const currentIsDiscreet = isDiscreetNicheSlug(guide?.slug);
  const relatedRealmGuides = DETAILED_GUIDES.filter(
    (g) =>
      g.slug !== guide?.slug &&
      allowedGuideSlugs.includes(g.slug) &&
      (currentIsDiscreet ? isDiscreetNicheSlug(g.slug) : !isDiscreetNicheSlug(g.slug))
  );
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);
  const [wechatCopied, setWechatCopied] = useState(false);

  const getCalcCategory = () => {
    if (guide?.slug.includes("branch-office")) return "consulting";
    if (guide?.slug.includes("video-production")) return "video";
    if (guide?.slug.includes("wedding-photography")) return "wedding";
    return "consulting";
  };

  const handlePrint = () => {
    window.print();
  };

  useEffect(() => {
    if (!guide && slug) {
      navigate("/");
    }
  }, [guide, slug, navigate]);

  useEffect(() => {
    if (guide) {
      document.title = guide.metaTitle;

      const setMetaTag = (attrName: "name" | "property", attrValue: string, content: string) => {
        let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
        if (!tag) {
          tag = document.createElement("meta");
          tag.setAttribute(attrName, attrValue);
          document.head.appendChild(tag);
        }
        tag.setAttribute("content", content);
      };

      setMetaTag("name", "description", guide.metaDescription);
      setMetaTag("name", "keywords", guide.keywords);
      setMetaTag("property", "og:type", "article");
      setMetaTag("property", "og:title", guide.metaTitle);
      setMetaTag("property", "og:description", guide.metaDescription);
      setMetaTag("property", "og:url", guide.canonicalUrl);
      setMetaTag("property", "og:image", guide.heroImage);
      setMetaTag("name", "twitter:title", guide.metaTitle);
      setMetaTag("name", "twitter:description", guide.metaDescription);
      setMetaTag("name", "twitter:image", guide.heroImage);

      let linkCanonical = document.querySelector('link[rel="canonical"]');
      if (!linkCanonical) {
        linkCanonical = document.createElement("link");
        linkCanonical.setAttribute("rel", "canonical");
        document.head.appendChild(linkCanonical);
      }
      linkCanonical.setAttribute("href", guide.canonicalUrl);

      document
        .querySelectorAll('link[data-china-hreflang="true"]')
        .forEach((node) => node.remove());

      if (guide.slug === "china-film-production-fixer") {
        document.documentElement.lang = localeCfg ? localeCfg.htmlLang : "en";
        const addAltLink = (hreflang: string, href: string) => {
          const link = document.createElement("link");
          link.setAttribute("rel", "alternate");
          link.setAttribute("hreflang", hreflang);
          link.setAttribute("href", href);
          link.setAttribute("data-china-hreflang", "true");
          document.head.appendChild(link);
        };
        addAltLink("x-default", CHINA_FIXER_LOCALES_MAP.en.canonicalUrl);
        CHINA_FIXER_LOCALE_LIST.forEach((loc) => addAltLink(loc.hreflang, loc.canonicalUrl));
      }

      const guideSchema = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "YEAH Agency Amsterdam", item: "https://yeah-amsterdam.nl/" },
              { "@type": "ListItem", position: 2, name: guide.relatedPracticeName, item: `https://yeah-amsterdam.nl/services/${guide.relatedPracticeId}` },
              { "@type": "ListItem", position: 3, name: guide.title, item: guide.canonicalUrl },
            ],
          },
          {
            "@type": "Article",
            headline: guide.title,
            description: guide.metaDescription,
            image: guide.heroImage,
            dateModified: "2026-12-07",
            inLanguage: localeCfg ? localeCfg.htmlLang : "en",
            author: { "@type": "Organization", name: "YEAH Agency Amsterdam", url: "https://yeah-amsterdam.nl/" },
            publisher: { "@type": "Organization", name: "YEAH Agency Amsterdam" },
            mainEntityOfPage: guide.canonicalUrl,
          },
          ...(guide.faqs && guide.faqs.length > 0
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

      const existingScript = document.getElementById("dynamic-route-jsonld");
      const script = existingScript || document.createElement("script");
      script.id = "dynamic-route-jsonld";
      script.setAttribute("type", "application/ld+json");
      script.textContent = JSON.stringify(guideSchema);
      if (!existingScript) {
        document.head.appendChild(script);
      }
    }
    return () => {
      document
        .querySelectorAll('link[data-china-hreflang="true"]')
        .forEach((node) => node.remove());
    };
  }, [guide, localeCfg]);

  if (!guide) return null;

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyWechat = () => {
    navigator.clipboard?.writeText("yyx9534");
    setWechatCopied(true);
    setTimeout(() => setWechatCopied(false), 2200);
  };

  const accentText = isDark ? "text-[#E54B2B]" : "text-[#D94E28]";
  const borderColor = isDark ? "border-white/10" : "border-[#141413]/12";
  const cardSurface = isDark ? "bg-[#131311] border border-white/10" : "bg-white border border-[#141413]/12";

  return (
    <div
      className={cn(
        "pt-28 md:pt-36 pb-28 px-6 md:px-12 min-h-screen",
        isDark ? "bg-[#0B0B0A] text-[#F2F0EA]" : "bg-[#F6F4EF] text-[#141413]"
      )}
    >
      <div className="max-w-5xl mx-auto">
        
        {/* Navigation & Breadcrumb */}
        <EditorialBlock className={cn("mb-10 flex flex-wrap items-center justify-between gap-4 border-b pb-6", borderColor)}>
          <Link
            to={realmHomePath}
            className={cn(
              "inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest transition-colors",
              isDark ? "text-[#F2F0EA]/60 hover:text-[#E54B2B]" : "text-[#141413]/60 hover:text-[#D94E28]"
            )}
          >
            <ArrowLeft size={14} />{" "}
            {realm === "advisory"
              ? t("Back to Advisory Overview", "返回企业咨询首页", "Terug naar Adviesoverzicht")
              : realm === "tech"
              ? t("Back to Technology Overview", "返回软件技术首页", "Terug naar Technologie")
              : realm === "wedding"
              ? t("Back to Wedding Cinema", "返回婚礼影像首页", "Terug naar Trouwfilms")
              : t("Back to Studio Home", "返回影视工作室首页", "Terug naar Studio")}
          </Link>
          <div className={cn("flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-mono no-print", isDark ? "text-[#F2F0EA]/65" : "text-[#141413]/65")}>
            <span className={cn("hidden sm:inline-flex items-center gap-1.5 mr-2", accentText)}>
              {guide.category}
            </span>
            {guide.slug !== "memorial-legacy-video-will-amsterdam" && (
              <button
                onClick={() => onOpenCalculator?.(getCalcCategory())}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0",
                  isDark
                    ? "bg-[#E54B2B] hover:bg-white text-white hover:text-[#0B0B0A] font-medium"
                    : "bg-[#D94E28] hover:bg-[#141413] text-white rounded-sm"
                )}
                title={t("Estimate Project Scope & Timeline", "测算预算与周期", "Bereken Projectindicatie")}
              >
                <Calculator size={12} />
                <span>{t("Scope Estimator", "智能测算方案", "Prijscalculator")}</span>
              </button>
            )}
            <button
              onClick={handlePrint}
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1.5 border transition-colors cursor-pointer whitespace-nowrap shrink-0",
                isDark
                  ? "bg-[#131311] hover:bg-white/10 text-[#F2F0EA] border-white/15"
                  : "bg-white hover:bg-[#ECE8DF] text-[#141413] border-[#141413]/15 rounded-sm"
              )}
              title={t("Save or Print as PDF", "保存/打印为 PDF 备忘录", "Opslaan als PDF")}
            >
              <Printer size={12} />
              <span className="hidden sm:inline">{t("Export PDF", "导出 PDF", "Exporteer PDF")}</span>
            </button>
            <button
              onClick={handleCopyLink}
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1.5 border transition-colors cursor-pointer whitespace-nowrap shrink-0",
                isDark
                  ? "bg-[#131311] hover:bg-white/10 text-[#F2F0EA] border-white/15"
                  : "bg-white hover:bg-[#ECE8DF] text-[#141413] border-[#141413]/15 rounded-sm"
              )}
              title={t("Copy share link", "复制分享链接", "Deellink kopiëren")}
            >
              <Share2 size={12} />
              <span>{copied ? t("Link Copied!", "已复制链接!", "Link gekopieerd!") : t("Share", "分享", "Delen")}</span>
            </button>
          </div>
        </EditorialBlock>

        {/* Header Kicker, Title, Summary & Meta Stats */}
        <EditorialBlock delay={0.05}>
          {guide.slug === "china-film-production-fixer" && (
            <div className={cn("mb-5 p-3 flex flex-wrap items-center gap-2 text-[11px] font-mono no-print", cardSurface)}>
              <span className={cn("uppercase tracking-wider mr-1", isDark ? "text-[#F2F0EA]/55" : "text-[#141413]/55")}>
                {t("Producer Languages:", "国际制片语言版本：", "Productietalen:")}
              </span>
              {CHINA_FIXER_LOCALE_LIST.map((loc) => {
                const active = (localeCfg?.code || "en") === loc.code;
                return (
                  <Link
                    key={loc.code}
                    to={loc.routePath}
                    hrefLang={loc.hreflang}
                    className={cn(
                      "px-2.5 py-1 border transition-colors",
                      active
                        ? isDark
                          ? "bg-[#E54B2B] border-[#E54B2B] text-white"
                          : "bg-[#D94E28] border-[#D94E28] text-white"
                        : isDark
                        ? "bg-[#0B0B0A] border-white/12 text-[#F2F0EA]/75 hover:border-[#E54B2B] hover:text-white"
                        : "bg-[#F6F4EF] border-[#141413]/12 text-[#141413]/75 hover:border-[#D94E28] hover:text-[#D94E28]"
                    )}
                  >
                    {loc.label} · {loc.nativeName}
                  </Link>
                );
              })}
            </div>
          )}

          <div className="mb-4">
            <span className={cn("text-[11px] font-mono uppercase tracking-[0.25em]", accentText)}>
              {guide.badge}
            </span>
          </div>

          {/* Article Title */}
          <h1
            className={cn(
              "text-3xl sm:text-4xl md:text-5xl mb-6 leading-[1.15] tracking-tight text-balance",
              isDark ? "font-display font-semibold text-white" : "font-serif text-[#141413]"
            )}
          >
            {guide.title}
          </h1>

          {/* Subtitle / Executive Summary */}
          <p className={cn("text-base sm:text-lg md:text-xl font-light leading-relaxed mb-8 max-w-4xl", isDark ? "text-[#F2F0EA]/75" : "text-[#141413]/75")}>
            {guide.subtitle}
          </p>

          {/* Meta Stats Row */}
          <div className={cn("flex flex-wrap items-center gap-6 text-xs font-mono mb-10 pb-8 border-b", borderColor, isDark ? "text-[#F2F0EA]/60" : "text-[#141413]/60")}>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} className={accentText} /> {guide.readTime}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={14} className={accentText} /> {guide.updatedDate}
            </span>
            <a
              href={`mailto:info@yeah-amsterdam.nl?subject=${encodeURIComponent(guide.title)}`}
              className={cn(
                "inline-flex items-center gap-1.5 underline underline-offset-4 transition-colors select-all",
                isDark ? "text-[#F2F0EA] hover:text-[#E54B2B]" : "text-[#141413] hover:text-[#D94E28]"
              )}
            >
              <Mail size={14} className={accentText} /> info@yeah-amsterdam.nl
            </a>
            <span>
              {t("Practice Lead:", "归属部门：", "Vakgebied:")}{" "}
              <Link
                to={`/services/${guide.relatedPracticeId}`}
                className={cn(
                  "underline underline-offset-4 ml-1 transition-colors",
                  isDark ? "text-[#F2F0EA] hover:text-[#E54B2B]" : "text-[#141413] hover:text-[#D94E28]"
                )}
              >
                {guide.relatedPracticeName}
              </Link>
            </span>
          </div>
        </EditorialBlock>

        {/* Hero Visual Banner with Key Metrics Strip */}
        <EditorialBlock delay={0.08} className={cn("relative mb-14 overflow-hidden", cardSurface)}>
          <div className="relative aspect-[21/9] sm:aspect-[21/8] overflow-hidden bg-[#0B0B0A]">
            <img
              src={guide.heroImage}
              alt={guide.title}
              className="w-full h-full object-cover"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className={cn("absolute inset-0 bg-gradient-to-t via-transparent to-transparent", isDark ? "from-[#0B0B0A]/80" : "from-[#141413]/45")} />
          </div>

          <div className={cn("p-6 md:p-8 border-t", borderColor, isDark ? "bg-[#131311]" : "bg-white")}>
            <motion.div
              variants={editorialStaggerContainer}
              initial="hidden"
              whileInView="visible"
              exit="exit"
              viewport={{ once: false, amount: "some" }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {guide.highlights.map((h, i) => (
                <motion.div
                  key={i}
                  variants={editorialCardVariants}
                  className={cn(
                    "p-3 border",
                    isDark ? "bg-[#0B0B0A] border-white/10" : "bg-[#F6F4EF] border-[#141413]/8"
                  )}
                >
                  <div className={cn("text-[10px] font-mono uppercase tracking-wider mb-1", isDark ? "text-[#F2F0EA]/55" : "text-[#141413]/55")}>
                    {h.label}
                  </div>
                  <div className={cn("text-xs md:text-sm font-medium tabular-nums", isDark ? "text-white" : "text-[#141413]")}>
                    {h.value}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </EditorialBlock>

        {/* Introduction */}
        <EditorialBlock className="max-w-none mb-16">
          <div className={cn("p-6 md:p-8 leading-relaxed text-sm md:text-base font-light", cardSurface, isDark ? "text-[#F2F0EA]/85" : "text-[#141413]/85")}>
            <p className="mb-0">{guide.introduction}</p>
          </div>
        </EditorialBlock>

        {/* Content Sections */}
        <div className="space-y-16">
          {guide.sections.map((section, sIdx) => (
            <EditorialSection key={sIdx} className={cn("scroll-mt-28 border-b pb-12", borderColor)}>
              <h2
                className={cn(
                  "text-2xl sm:text-3xl mb-2 leading-snug",
                  isDark ? "font-display font-semibold tracking-tight text-white" : "font-serif text-[#141413]"
                )}
              >
                {section.title}
              </h2>
              {section.subtitle && (
                <p className={cn("text-xs font-mono uppercase tracking-wider mb-6", accentText)}>
                  {section.subtitle}
                </p>
              )}

              <p className={cn("text-sm md:text-base font-light leading-relaxed mb-6", isDark ? "text-[#F2F0EA]/80" : "text-[#141413]/80")}>
                {section.content}
              </p>

              {/* Bullet Points */}
              {section.bulletPoints && section.bulletPoints.length > 0 && (
                <ul className="space-y-3 mb-6 pl-2">
                  {section.bulletPoints.map((bp, bpIdx) => (
                    <li key={bpIdx} className={cn("flex items-start gap-3 text-sm font-light", isDark ? "text-[#F2F0EA]/85" : "text-[#141413]/85")}>
                      <span className={cn("inline-block w-1.5 h-1.5 mt-2 shrink-0", isDark ? "bg-[#E54B2B]" : "rounded-full bg-[#D94E28]")} />
                      <span className="leading-relaxed">{bp}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Table Data */}
              {section.tableData && (
                <div className={cn("my-8 overflow-x-auto border", isDark ? "border-white/15 bg-[#131311]" : "border-[#141413]/15 bg-white")}>
                  <table className="w-full text-left border-collapse text-xs md:text-sm tabular-nums">
                    <thead>
                      <tr className={cn("border-b font-mono uppercase tracking-wider", isDark ? "border-white/15 bg-white/[0.04] text-white" : "border-[#141413]/15 bg-[#ECE8DF] text-[#141413]")}>
                        {section.tableData.headers.map((h, hIdx) => (
                          <th key={hIdx} className="p-4 font-semibold">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className={cn("divide-y font-light", isDark ? "divide-white/10 text-[#F2F0EA]/80" : "divide-[#141413]/8 text-[#141413]/80")}>
                      {section.tableData.rows.map((row, rIdx) => (
                        <tr key={rIdx} className={cn("transition-colors", isDark ? "hover:bg-white/[0.03]" : "hover:bg-[#F6F4EF]")}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={
                                cIdx === 0
                                  ? cn("p-4 font-medium font-mono text-xs", isDark ? "text-white" : "text-[#141413]")
                                  : "p-4"
                              }
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Callout Box */}
              {section.calloutBox && (
                <div
                  className={cn(
                    "my-6 p-5 border text-xs md:text-sm leading-relaxed flex items-start gap-3",
                    isDark
                      ? "border-[#E54B2B]/35 bg-[#E54B2B]/[0.08] text-[#F2F0EA]"
                      : "border-[#D94E28]/30 bg-[#D94E28]/5 text-[#141413] rounded-sm"
                  )}
                >
                  <CheckCircle2 size={16} className={cn(accentText, "mt-0.5 shrink-0")} />
                  <div>{section.calloutBox.text}</div>
                </div>
              )}
            </EditorialSection>
          ))}
        </div>

        {/* FAQ Accordion Section */}
        {guide.faqs && guide.faqs.length > 0 && (
          <EditorialBlock className={cn("py-14 border-b", borderColor)}>
            <div className="mb-8">
              <span className={cn("text-[11px] font-mono uppercase tracking-widest block mb-2", accentText)}>
                {t("Frequently Addressed Inquiries", "核心问题解答", "Veelgestelde Vragen")}
              </span>
              <h3 className={cn("text-2xl sm:text-3xl", isDark ? "font-display font-semibold text-white" : "font-serif text-[#141413]")}>
                {t("Detailed Practice FAQ", "实操常见问题 FAQ", "Praktische FAQ")}
              </h3>
            </div>

            <div className="space-y-4">
              {guide.faqs.map((faq, fIdx) => {
                const isOpen = openFaqIdx === fIdx;
                return (
                  <div key={fIdx} className={cn("overflow-hidden", cardSurface)}>
                    <button
                      onClick={() => setOpenFaqIdx(isOpen ? null : fIdx)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 group cursor-pointer"
                    >
                      <span
                        className={cn(
                          "text-sm md:text-base transition-colors",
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
                          <div className={cn("px-5 pb-5 pt-3 text-xs md:text-sm font-light leading-relaxed border-t", isDark ? "text-[#F2F0EA]/75 border-white/10" : "text-[#141413]/75 border-[#141413]/8")}>
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </EditorialBlock>
        )}

        {/* Engagement CTA Banner */}
        <EditorialBlock
          className={cn(
            "mt-14 p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8",
            isDark ? "bg-[#131311] border border-white/12 text-[#F2F0EA]" : "bg-[#161514] text-[#F6F4EF]"
          )}
        >
          <div className="max-w-xl">
            <span className={cn("text-[10px] font-mono uppercase tracking-[0.3em] block mb-2", isDark ? "text-[#E54B2B]" : "text-[#D94E28]")}>
              {t(
                "Operational Liaison in Amsterdam · KVK-nummer: 76958663",
                "阿姆斯特丹本地执行团队 · KVK-nummer: 76958663",
                "Operationeel Team in Amsterdam · KVK-nummer: 76958663"
              )}
            </span>
            <h4 className={cn("text-2xl md:text-3xl text-white mb-2", isDark ? "font-display font-semibold" : "font-serif")}>
              {guide.slug === "memorial-legacy-video-will-amsterdam"
                ? t(
                    "If You Would Rather Just Stay Present",
                    "如果此刻怕手抖，或只想安心陪在旁边",
                    "Als U Gewoon Aanwezig Wilt Zijn"
                  )
                : t("Ready to Initiate Your Engagement?", "准备开启您的荷兰项目或拍摄计划？", "Klaar om Uw Project in Amsterdam te Starten?")}
            </h4>
            <p className="text-xs text-[#F2F0EA]/75 font-light leading-relaxed mb-3">
              {guide.slug === "memorial-legacy-video-will-amsterdam"
                ? t(
                    "Send a quiet note to info@yeah-amsterdam.nl whenever you are ready—no rushed calls or sales follow-ups. WhatsApp (+31 06 13939949) and WeChat (yyx9534) are also checked discreetly.",
                    "不需要急着打电话，也不必担心商业推销；如果您觉得想让安静的第三双眼睛帮您留住家人或毛孩子的日常片段，只需给 info@yeah-amsterdam.nl 发一封简短邮件，或附带时间告知即可。WhatsApp (+31 06 13939949) 与微信 (yyx9534) 同样保持私密静默对接。",
                    "Stuur gerust een kort, rustig bericht naar info@yeah-amsterdam.nl zonder enige druk of verkoopgesprek. WhatsApp (+31 06 13939949) en WeChat (yyx9534) zijn eveneens discreet bereikbaar."
                  )
                : t(
                    "Contact our senior practice partners in Amsterdam primarily via email (info@yeah-amsterdam.nl) or online inquiry, as well as WhatsApp (+31 06 13939949) or WeChat (yyx9534).",
                    "优先推荐通过官方邮箱 (info@yeah-amsterdam.nl) 或在线提交联系我们的阿姆斯特丹团队，也可通过 WhatsApp (+31 06 13939949) 或微信 (yyx9534) 获取评估与排期确认。",
                    "Neem bij voorkeur contact op via e-mail (info@yeah-amsterdam.nl) of het formulier, of gebruik WhatsApp (+31 06 13939949) of WeChat (yyx9534)."
                  )}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-[#F2F0EA]/70">
              <a
                href={`mailto:info@yeah-amsterdam.nl?subject=${encodeURIComponent(guide.title)}`}
                className="select-all text-white underline underline-offset-4 hover:text-[#E54B2B] transition-colors font-medium"
              >
                {t("Email (Preferred):", "优先邮箱:", "E-mail:")} info@yeah-amsterdam.nl
              </a>
              <span>·</span>
              <a
                href={`https://wa.me/31613939949?text=${encodeURIComponent(`Hello YEAH Agency Amsterdam, I have an inquiry regarding: ${guide.title}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E54B2B] transition-colors"
              >
                WhatsApp: +31 06 13939949
              </a>
              <span>·</span>
              <button
                type="button"
                onClick={handleCopyWechat}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                {wechatCopied ? <Check size={12} className="text-[#E54B2B]" /> : <Copy size={12} />}
                <span>{wechatCopied ? t("WeChat Copied: yyx9534", "微信已复制: yyx9534", "WeChat gekopieerd: yyx9534") : t("WeChat: yyx9534", "微信号: yyx9534", "WeChat: yyx9534")}</span>
              </button>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full lg:w-auto shrink-0 no-print">
            <a
              href={`mailto:info@yeah-amsterdam.nl?subject=${encodeURIComponent(guide.title)}`}
              className={cn(
                "inline-flex items-center justify-center gap-2 px-5 py-3.5 text-white font-mono text-xs uppercase tracking-widest transition-colors font-medium whitespace-nowrap",
                isDark ? "bg-[#E54B2B] hover:bg-white hover:text-[#0B0B0A]" : "bg-[#D94E28] hover:bg-[#e55b35]"
              )}
            >
              <Mail size={14} />
              <span>{t("Email Directly", "发送邮件咨询", "Stuur E-mail")}</span>
            </a>
            <button
              type="button"
              onClick={() =>
                onOpenContact?.(
                  currentIsDiscreet ? "discreet-bespoke" : guide.relatedPracticeId,
                  `Engagement Inquiry regarding ${guide.title}`
                )
              }
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#F2F0EA] text-[#0B0B0A] font-mono text-xs uppercase tracking-widest hover:bg-white transition-colors font-medium whitespace-nowrap cursor-pointer"
            >
              <Calculator size={14} className={accentText} />
              <span>{t("Online Inquiry", "在线提交需求", "Online Aanvraag")}</span>
            </button>
            {guide.slug !== "memorial-legacy-video-will-amsterdam" && (
              <button
                type="button"
                onClick={() => onOpenCalculator?.(getCalcCategory())}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white font-mono text-xs uppercase tracking-widest border border-white/15 transition-colors font-medium cursor-pointer whitespace-nowrap"
              >
                <span>{t("Scope Estimator", "预算测算", "Calculator")}</span>
              </button>
            )}
            <a
              href={`https://wa.me/31613939949?text=${encodeURIComponent(`Hello YEAH Agency Amsterdam, I have an inquiry regarding: ${guide.title}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white font-mono text-xs uppercase tracking-widest border border-white/15 transition-colors whitespace-nowrap"
            >
              <MessageCircle size={14} />
              <span>WhatsApp</span>
            </a>
          </div>
        </EditorialBlock>

        {/* Explore Other Guides (Strictly Scoped to Active Realm) */}
        {relatedRealmGuides.length > 0 && (
          <EditorialBlock className="pt-20">
            <span className={cn("text-xs font-mono uppercase tracking-[0.3em] block mb-6", isDark ? "text-[#F2F0EA]/55" : "text-[#141413]/55")}>
              {t("Related Guides & Resources", "同领域相关实操指南", "Gerelateerde Gidsen & Dossiers")}
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedRealmGuides.map((other) => (
                <Link
                  key={other.slug}
                  to={`/guides/${other.slug}`}
                  className={cn(
                    "p-6 transition-all group flex flex-col justify-between",
                    cardSurface,
                    isDark ? "hover:border-[#E54B2B]" : "hover:border-[#D94E28]"
                  )}
                >
                  <div>
                    <div className={cn("text-[10px] font-mono uppercase tracking-wider mb-2", accentText)}>
                      {other.category}
                    </div>
                    <h5
                      className={cn(
                        "text-lg transition-all mb-2 leading-snug",
                        isDark
                          ? "font-display font-medium text-white group-hover:text-[#E54B2B]"
                          : "font-serif text-[#141413] group-hover:italic"
                      )}
                    >
                      {other.title}
                    </h5>
                    <p className={cn("text-xs font-light line-clamp-2", isDark ? "text-[#F2F0EA]/65" : "text-[#141413]/65")}>
                      {other.subtitle}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "mt-4 pt-4 border-t flex items-center justify-between text-xs font-mono transition-colors",
                      isDark
                        ? "border-white/10 text-[#F2F0EA]/60 group-hover:text-[#E54B2B]"
                        : "border-[#141413]/8 text-[#141413]/60 group-hover:text-[#D94E28]"
                    )}
                  >
                    <span>{other.readTime}</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </EditorialBlock>
        )}

      </div>
    </div>
  );
};
