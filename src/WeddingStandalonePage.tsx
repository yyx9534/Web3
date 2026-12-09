import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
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

interface WeddingStandalonePageProps {
  onOpenCalculator?: (cat?: "consulting" | "video" | "wedding" | "software") => void;
  onOpenContact?: (practiceId?: string, defaultSubject?: string) => void;
}

export const WeddingStandalonePage: React.FC<WeddingStandalonePageProps> = ({
  onOpenCalculator,
  onOpenContact,
}) => {
  const { lang, t } = useLanguage();
  const [activeVideoCase, setActiveVideoCase] = useState<CaseStudy | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [wechatCopied, setWechatCopied] = useState(false);

  const guide = DETAILED_GUIDES.find(
    (g) => g.slug === "wedding-photography-amsterdam"
  );
  const rawWeddingCase = VIDEO_PRODUCTION_CASES.find(
    (c) => c.id === "case-wedding-woerden"
  );
  const weddingCase = rawWeddingCase
    ? getLocalizedCase(rawWeddingCase, lang)
    : undefined;
  const playableWeddingCases = weddingCase ? [weddingCase] : [];

  useEffect(() => {
    if (!guide) return;

    const title = t(
      "YEAH Wedding Cinema | Luxury Wedding Photography & 4K Films in Amsterdam & Europe",
      "YEAH Wedding Cinema | 阿姆斯特丹与欧洲目的地高端婚礼摄影及 4K 电影",
      "YEAH Wedding Cinema | Luxe Bruidsfotografie & 4K Trouwfilms Amsterdam & Europa"
    );
    document.title = title;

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

    setMetaTag("name", "description", guide.metaDescription);
    setMetaTag("name", "keywords", guide.keywords);
    setMetaTag("property", "og:type", "website");
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", guide.metaDescription);
    setMetaTag("property", "og:url", guide.canonicalUrl);
    setMetaTag("property", "og:image", guide.heroImage);
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", guide.metaDescription);
    setMetaTag("name", "twitter:image", guide.heroImage);

    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement("link");
      linkCanonical.setAttribute("rel", "canonical");
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute("href", guide.canonicalUrl);

    const weddingSchema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          name: title,
          description: guide.metaDescription,
          url: guide.canonicalUrl,
          areaServed: ["Amsterdam", "Netherlands", "Paris", "Swiss Alps", "Lake Como"],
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
    script.textContent = JSON.stringify(weddingSchema);
    if (!existingScript) {
      document.head.appendChild(script);
    }
  }, [guide, lang, t]);

  const handleCopyWechat = () => {
    navigator.clipboard?.writeText("yyx9534");
    setWechatCopied(true);
    setTimeout(() => setWechatCopied(false), 2200);
  };

  const collections = [
    {
      num: "01",
      tag: t("Elopement & Engagement", "私密领证与运河旅拍", "Elopement & Pre-Wedding"),
      title: t(
        "Amsterdam Canal & Castle Stroll",
        "阿姆斯特丹运河与城堡轻旅拍",
        "Amsterdamse Grachten & Kasteel"
      ),
      duration: t("4–6 Hours · Dual Format", "4–6 小时 · 照片 + 短视频", "4–6 Uur · Foto + Highlights"),
      desc: t(
        "Quiet morning golden-hour sessions across Herengracht, Keizersgracht, Kasteel De Haar, or Keukenhof gardens without crowds.",
        "清晨黄金时段漫步绅士运河、德哈尔城堡（Kasteel De Haar）或库肯霍夫郁金香花园，兼顾松弛纪实摄影与 4K 电影短片。",
        "Stille gouden-uur sessies langs de Amsterdamse grachten, Kasteel De Haar of de Keukenhof zonder drukte."
      ),
      deliverables: [
        t("120+ editorial color-graded photographs + 30 medium format analog frames", "120+ 精修胶片感色调成片 + 中画幅实体胶卷扫描"),
        t("60–90s vertical & horizontal highlight cinema reel", "60–90 秒竖屏/横屏双比例婚礼预告电影"),
        t("Online private gallery ready within 10 days", "10 天内交付在线私密云相册"),
      ],
    },
    {
      num: "02",
      tag: t("Full Wedding Day", "全天婚礼跟拍", "Volledige Trouwdag"),
      title: t(
        "Dutch Estate & Castle Wedding Cinema",
        "荷兰庄园与古堡全天婚礼电影",
        "Volledige Bruiloftsreportage & Film"
      ),
      duration: t("10–12 Hours · 2-Person Team", "10–12 小时 · 双机位摄影摄像", "10–12 Uur · Foto & Video Team"),
      desc: t(
        "Complete storytelling from morning preparations through vows, champagne tower, speeches, and evening celebration with bilingual EN/ZH/NL coordination.",
        "从晨袍梳妆、宣誓仪式、城堡宴会到晚宴致辞与舞会全场记录；提供中/英/荷三语沟通，完美服务跨国与华裔家庭。",
        "Volledige vastlegging van voorbereiding en ceremonie tot speeches en feestavond met tweetalige begeleiding."
      ),
      deliverables: [
        t("Lead Photographer + Cinema Filmmaker dual coverage", "首席摄影师 + 电影级摄像师双机位协同跟拍"),
        t("4–7 min 4K Documentary Wedding Film + full ceremony vows edit", "4–7 分钟 4K 叙事主电影 + 完整宣誓发言实录"),
        t("400+ curated editorial gallery + next-day 15 preview stills", "400+ 全天精修写真集 + 次日交付 15 张抢先看大片"),
      ],
    },
    {
      num: "03",
      tag: t("European Destination", "跨国目的地婚拍", "Destination Europe"),
      title: t(
        "Paris, Swiss Alps & Lake Como",
        "巴黎、瑞士雪山与科莫湖定制",
        "Parijs, Zwitserse Alpen & Comomeer"
      ),
      duration: t("2–3 Days · Bespoke Travel", "2–3 天 · 欧洲跨国定制行拍", "2–3 Dagen · Europa Maatwerk"),
      desc: t(
        "Editorial destination photography & cinema production across Europe with licensed drone aerials and Kodachrome/Portra film tones.",
        "阿姆斯特丹团队直飞巴黎、瑞士阿尔卑斯山、意大利科莫湖或圣托里尼，含欧洲持证航拍与真实中画幅胶片拍摄。",
        "Redactionele destination fotografie en trouwfilm in Parijs, Zwitserland of Noord-Italië inclusief gecertificeerde drone."
      ),
      deliverables: [
        t("Multi-location scouting, timeline & sunrise coordination", "多国取景堪景规划、日出日落黄金光线动线设计"),
        t("EASA certified aerial cinema & Kodachrome medium-format film", "欧盟持证航拍电影画面 + Kodak Portra 120 胶片"),
        t("Master 4K USB heirloom box & archival fine-art gallery", "4K 典藏电影母带 + 博物馆级艺术微喷相册"),
      ],
    },
  ];

  const signatureLocations = [
    {
      name: t("Kasteel De Haar & Woerden", "乌得勒支德哈尔城堡与庄园"),
      note: t("Fairytale moated castle, stone bridges & grand estate gardens", "护城河古堡、石桥与欧式宫廷花园（Woerden 实拍地）"),
    },
    {
      name: t("Amsterdam Canal Ring", "阿姆斯特丹十七世纪运河环"),
      note: t("Golden-hour historic bridges, gable townhouses & salon boats", "金色夕阳拱桥、古典山墙建筑与私密游船"),
    },
    {
      name: t("Zaanse Schans & Keukenhof", "桑斯安斯风车村与库肯霍夫花田"),
      note: t("Classic Dutch windmills and seasonal tulip fields", "经典荷兰风车群与春季郁金香花海"),
    },
    {
      name: t("Paris, Switzerland & Como", "巴黎、瑞士雪山与科莫湖"),
      note: t("Seamless multi-day European destination itineraries", "阿姆斯特丹直飞欧洲浪漫地标"),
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
                  "YEAH Wedding Cinema · Amsterdam & Europe",
                  "YEAH 欧洲目的地婚礼电影与纪实摄影",
                  "YEAH Trouwfilm & Bruidsfotografie · Amsterdam"
                )}
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-[#141413] leading-[1.08] tracking-tight mb-6 text-balance">
                {lang === "zh" ? (
                  <>
                    阿姆斯特丹与欧洲 <span className="italic text-[#D94E28] font-normal">目的地婚礼电影</span> 与纪实摄影。
                  </>
                ) : lang === "nl" ? (
                  <>
                    Tijdloze <span className="italic text-[#D94E28] font-normal">Trouwfilms</span> &amp; Bruidsfotografie in Amsterdam.
                  </>
                ) : (
                  <>
                    Timeless <span className="italic text-[#D94E28] font-normal">Wedding Cinema</span> &amp; Editorial Photography.
                  </>
                )}
              </h1>
              <p className="text-base md:text-lg text-[#141413]/75 font-light leading-relaxed mb-8 max-w-xl">
                {t(
                  "Bilingual (EN / ZH / NL) editorial storytelling across Dutch castles, historic Amsterdam canals, and Europe's most iconic estates — captured in 4K cinema and authentic medium-format film.",
                  "专注荷兰古堡、阿姆斯特丹运河及欧洲多国目的地婚礼影像。中/英/荷三语团队全程贴心沟通，以 4K 电影级镜头与真实胶片记录自然动人瞬间。",
                  "Tweetalige bruidsfotografie en 4K trouwfilms bij Nederlandse kastelen, de Amsterdamse grachten en Europese bestemmingen — inclusief middenformaat analoge film."
                )}
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-6">
                <button
                  type="button"
                  onClick={() =>
                    onOpenContact?.(
                      "wedding",
                      t(
                        "Wedding Date & Availability Inquiry",
                        "咨询婚礼/旅拍档期与报价",
                        "Trouwdatum & Beschikbaarheid Aanvragen"
                      )
                    )
                  }
                  className="inline-flex items-center gap-2.5 px-6 py-4 bg-[#141413] hover:bg-[#D94E28] text-[#F6F4EF] font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer"
                >
                  <Calendar size={14} />
                  <span>{t("Check Wedding Date", "预约婚礼与旅拍档期", "Check Trouwdatum")}</span>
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
                  href={`https://wa.me/31613939949?text=${encodeURIComponent(
                    t(
                      "Hi YEAH Wedding Team, we would like to check availability for our wedding/elopement photography & film.",
                      "你好，我们想咨询荷兰/欧洲婚礼摄影与视频档期。",
                      "Hallo, wij willen graag beschikbaarheid checken voor bruidsfotografie / trouwfilm."
                    )
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#141413]/12 hover:border-[#D94E28] transition-colors"
                >
                  <MessageCircle size={12} className="text-[#D94E28]" />
                  <span>WhatsApp: +31 06 13939949</span>
                </a>
                <a
                  href="mailto:info@yeah-amsterdam.nl?subject=Wedding%20Photography%20%26%20Cinema%20Inquiry"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#141413]/12 hover:border-[#D94E28] transition-colors"
                >
                  <Mail size={12} className="text-[#D94E28]" />
                  <span className="select-all">info@yeah-amsterdam.nl</span>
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
                    {wechatCopied ? t("Copied: yyx9534", "微信已复制: yyx9534") : t("WeChat: yyx9534", "微信: yyx9534")}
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
                <div className="relative aspect-[16/10] overflow-hidden">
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
                      aria-label={t("Play Wedding Film", "播放婚礼电影成片")}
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
                        {t("Featured Wedding Film · Woerden, NL", "精选婚礼电影实拍 · 荷兰 Woerden")}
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

      {/* Highlights Band */}
      <section className="py-10 px-6 md:px-12 bg-white border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Camera, label: t("Medium Format Film", "120 中画幅实体胶片"), value: "Kodak Portra 400 / 800" },
            { icon: Film, label: t("Cinema Mastering", "4K 电影级双机位"), value: "ARRI / Sony Cinema + Drone" },
            { icon: Sparkles, label: t("Bilingual Coordination", "多语种无障碍沟通"), value: "EN · 中文 · 粤语 · NL" },
            { icon: MapPin, label: t("Coverage Region", "拍摄覆盖范围"), value: "Netherlands & All Europe" },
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

      {/* Collections Section */}
      <section id="collections" className="py-20 md:py-28 px-6 md:px-12 border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto">
          <EditorialBlock className="mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-2">
              {t("Curated Collections", "定制影像套系", "Trouwpakketten")}
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#141413]">
              {t("Photography & Cinema Collections", "婚礼摄影与电影套系方案", "Fotografie & Trouwfilm Pakketten")}
            </h2>
          </EditorialBlock>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {collections.map((col) => (
              <div
                key={col.num}
                className="bg-white border border-[#141413]/12 p-8 flex flex-col justify-between hover:border-[#D94E28]/60 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#D94E28] uppercase tracking-widest mb-3">
                    <span>{col.num} · {col.tag}</span>
                  </div>
                  <h3 className="text-2xl font-serif text-[#141413] mb-2">{col.title}</h3>
                  <div className="text-xs font-mono text-[#141413]/55 mb-5 pb-4 border-b border-[#141413]/10">
                    {col.duration}
                  </div>
                  <p className="text-sm text-[#141413]/75 font-light leading-relaxed mb-6">
                    {col.desc}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {col.deliverables.map((d, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2 text-xs text-[#141413]/80 font-light">
                        <CheckCircle2 size={14} className="text-[#D94E28] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenContact?.("wedding", `${col.title} (${col.duration})`)}
                  className="w-full py-3.5 px-5 bg-[#141413] hover:bg-[#D94E28] text-[#F6F4EF] font-mono text-xs uppercase tracking-widest transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>{t("Request Custom Quote", "咨询档期与报价", "Vraag Offerte Aan")}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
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
      {guide?.faqs && guide.faqs.length > 0 && (
        <section id="wedding-faq" className="py-20 px-6 md:px-12 border-b border-[#141413]/10">
          <div className="max-w-4xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-2">
              {t("Wedding Planning FAQ", "备婚与拍摄常见问题", "Veelgestelde Vragen")}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-[#141413] mb-8">
              {t("Frequently Asked Questions", "新人常见疑问解答", "Veelgestelde Vragen")}
            </h2>
            <div className="space-y-4">
              {guide.faqs.map((faq, fIdx) => {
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
              {t("Limited Annual Commissions", "每年仅承接有限定制档期", "Beperkte Beschikbaarheid")}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-3">
              {t("Tell Us About Your Wedding or Elopement Date", "分享你们的婚礼日期与浪漫构想", "Vertel Ons Over Jullie Trouwdatum")}
            </h2>
            <p className="text-sm text-[#F6F4EF]/75 font-light max-w-xl mb-3">
              {t(
                "Message us directly via WhatsApp (+31 06 13939949), WeChat (yyx9534), or email (info@yeah-amsterdam.nl) for full wedding film links and bespoke multi-day European rates.",
                "欢迎通过微信（yyx9534）、WhatsApp (+31 06 13939949) 或官方邮箱 (info@yeah-amsterdam.nl) 联系我们，获取更多完整婚礼样片与档期报价表。",
                "Neem direct contact op via WhatsApp (+31 06 13939949), WeChat (yyx9534) of e-mail (info@yeah-amsterdam.nl) voor uitgebreide voorbeelden en tarieven."
              )}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#F6F4EF]/75">
              <span>{t("Direct Email:", "联系邮箱:", "E-mail:")} <a href="mailto:info@yeah-amsterdam.nl" className="text-white underline underline-offset-4 hover:text-[#D94E28] select-all">info@yeah-amsterdam.nl</a></span>
              <span>·</span>
              <span>WeChat: <span className="text-white select-all">yyx9534</span></span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenContact?.("wedding", "Wedding Inquiry")}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#D94E28] hover:bg-[#F6F4EF] text-white hover:text-[#141413] font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer whitespace-nowrap"
            >
              <Mail size={14} />
              <span>{t("Reserve Your Date", "立即咨询档期", "Reserveer Datum")}</span>
            </button>
            <a
              href="https://wa.me/31613939949"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white/10 hover:bg-white/20 text-white font-mono text-xs uppercase tracking-widest border border-white/15 transition-colors whitespace-nowrap"
            >
              <MessageCircle size={14} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      <CaseVideoPlayerModal
        activeCase={activeVideoCase}
        playableCases={playableWeddingCases}
        onSelectCase={setActiveVideoCase}
        onClose={() => setActiveVideoCase(null)}
      />
    </div>
  );
};
