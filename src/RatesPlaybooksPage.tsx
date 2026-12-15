import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Globe,
  Layers,
  Mail,
  Maximize2,
  MessageCircle,
  Sparkles,
  Zap,
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "./i18n";
import { VIDEO_PRODUCTION_CASES, type CaseStudy } from "./videoCasesData";
import { getLocalizedCase } from "./zhContent";
import { CaseVideoPlayerModal } from "./CaseVideoPlayerModal";
import { EditorialBlock } from "./CreativeEffects";

interface RatesPlaybooksPageProps {
  onOpenContact?: (practiceId?: string, defaultSubject?: string) => void;
  onOpenCalc?: () => void;
}

export const RatesPlaybooksPage = ({
  onOpenContact,
  onOpenCalc,
}: RatesPlaybooksPageProps) => {
  const { lang, t } = useLanguage();
  const [motorsportFrame, setMotorsportFrame] = useState(2);
  const [holidayFrame, setHolidayFrame] = useState(0);
  const [activeStoryboardModal, setActiveStoryboardModal] = useState<{
    cs: CaseStudy;
    frame: number;
  } | null>(null);
  const [activeExpoTab, setActiveExpoTab] = useState<"blueprint" | "gdpr">("blueprint");
  const [copiedBlueprint, setCopiedBlueprint] = useState(false);

  useEffect(() => {
    const title = t(
      "Video Production Rates Amsterdam & Expo Playbooks | From €500 — YEAH",
      "阿姆斯特丹视频制片透明报价表与欧洲参展/急救实战手册 — YEAH Agency",
      "Videoproductie Tarieven Amsterdam & Beursdraaiboeken | Vanaf €500 — YEAH"
    );
    const description = t(
      "Transparent Amsterdam video rates (excl. 21% BTW): Brand Commercials €1,800+, RAI Expo Aftermovies €950+, Horeca Reels €850+, Local Crew €500/4h, 24h Rescue Triage & GDPR Memo.",
      "阿姆斯特丹商业影视全透明起步价（不含 21% BTW）：品牌广告 €1,800+、RAI 展会 €950+、探店/电商短视频 €850+、本地代采 €500 起，含欧洲参展 90 分钟清单与 3 分钟废片自检。",
      "Transparante vanaf-prijzen in Amsterdam (excl. 21% BTW): Merkfilms €1.800+, RAI Beursvideo €950+, Horeca Reels €850+, Lokale Crew €500/4u en 24u Spoedcheck."
    );
    const canonicalUrl = "https://yeah-amsterdam.nl/rates";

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
    setMetaTag("name", "description", description);
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:url", canonicalUrl);
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", description);

    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement("link");
      linkCanonical.setAttribute("rel", "canonical");
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute("href", canonicalUrl);
  }, [lang, t]);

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
    <div className="pt-28 pb-28 px-6 md:px-12 bg-[#0B0B0A] text-[#F2F0EA] min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Top Back Navigation & Action Strip */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F2F0EA]/60 hover:text-[#E54B2B] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>{t("Back to Director Showcase", "返回导演作品展映首页", "Terug naar Studio Home")}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            {onOpenCalc && (
              <button
                type="button"
                onClick={onOpenCalc}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#E54B2B] hover:bg-white text-white hover:text-[#0B0B0A] font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer"
              >
                <Calculator size={13} />
                <span>{t("Open Budget Calculator", "智能报价测算", "Open Prijscalculator")}</span>
              </button>
            )}
            <a
              href="mailto:info@yeah-amsterdam.nl"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/15 border border-white/15 text-[#F2F0EA] font-mono text-xs uppercase tracking-widest transition-colors"
            >
              <Mail size={13} className="text-[#E54B2B]" />
              <span>info@yeah-amsterdam.nl</span>
            </a>
          </div>
        </div>

        {/* Header */}
        <EditorialBlock className="mb-14 max-w-4xl">
          <span className="text-xs font-mono uppercase tracking-[0.28em] text-[#E54B2B] block mb-3">
            {t("Rates, Production Formats & Field Playbooks · KVK 76958663", "透明报价表 · 拍摄方案 · 欧洲制片实战手册", "Tarieven, Producties & Praktijkgidsen")}
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-semibold tracking-tight text-white leading-[1.05] mb-5">
            {t(
              "Production Rates & European Shoot Playbooks.",
              "商业制片报价表与欧洲实拍操作手册。",
              "Productietarieven & Europese Draaiboeken."
            )}
          </h1>
          <p className="text-sm md:text-base text-[#F2F0EA]/70 font-light leading-relaxed max-w-3xl">
            {t(
              "Everything transparent in one place: starting B2B video brackets (excl. 21% BTW), Amsterdam Ring A10 crew rates, our 90-minute European expo blueprint, EU GDPR/RF audio guardrails, and the 3-minute emergency rescue triage checklist.",
              "把所有需要决策参考的工具集中在这里：透明起步价（不含 21% BTW）、阿姆斯特丹 A10 环线内免差旅纯拍档期、欧洲参展 90 分钟 5 问清单、GDPR 与无线麦避坑备忘，以及 24 小时急救 3 分钟自检指南。",
              "Alles overzichtelijk op één plek: vaste vanaf-prijzen (excl. 21% BTW), dagtarieven binnen Ring A10, het 90-minuten beursdraaiboek, AVG/GDPR-richtlijnen en onze 3-minuten spoedcheck."
            )}
          </p>
        </EditorialBlock>

        {/* Core 4 Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {packages.map((pkg) => (
            <div
              key={pkg.num}
              className="bg-[#121211] border border-white/12 hover:border-[#E54B2B]/70 transition-colors flex flex-col justify-between p-7 md:p-8"
            >
              <div>
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#E54B2B] block mb-1.5">
                      {pkg.num} · {pkg.tag}
                    </span>
                    <h2 className="text-xl md:text-2xl font-display font-medium text-white leading-snug">
                      {pkg.title}
                    </h2>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-2xl font-display font-semibold text-white tabular-nums">
                      {pkg.price}
                    </div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#F2F0EA]/50 mt-1">
                      {pkg.vat}
                    </div>
                  </div>
                </div>

                <p className="text-xs md:text-sm text-[#F2F0EA]/70 font-light leading-relaxed my-5">
                  {pkg.desc}
                </p>

                <ul className="space-y-2.5 mb-7">
                  {pkg.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-[#F2F0EA]/80 font-light">
                      <CheckCircle2 size={14} className="text-[#E54B2B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:info@yeah-amsterdam.nl?subject=${encodeURIComponent(pkg.subject)}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#E54B2B] hover:bg-white text-white hover:text-[#0B0B0A] font-mono text-xs uppercase tracking-widest transition-colors font-medium whitespace-nowrap"
                >
                  <Mail size={13} />
                  <span>{t("Email This Package", "邮件咨询此套餐", "Mail Dit Pakket")}</span>
                </a>
                {onOpenContact && (
                  <button
                    type="button"
                    onClick={() => onOpenContact("video-production", pkg.subject)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-white/5 hover:bg-white/15 border border-white/15 text-[#F2F0EA] font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{t("Online Form", "在线填表", "Formulier")}</span>
                    <ArrowRight size={13} />
                  </button>
                )}
                <a
                  href={`https://wa.me/31613939949?text=${encodeURIComponent(
                    `${t("Hi YEAH Agency, I would like to inquire about:", "你好 YEAH Agency，我想咨询以下套餐：", "Hallo YEAH Agency, ik heb interesse in:")} ${pkg.subject}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 bg-white/5 hover:bg-white/15 border border-white/15 text-[#F2F0EA]/85 font-mono text-xs uppercase tracking-wider transition-colors whitespace-nowrap"
                >
                  <MessageCircle size={13} className="text-[#E54B2B]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Fast-Turnaround Specialty Shoots */}
        <div className="bg-[#121211] border border-white/12 p-6 md:p-8 mb-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-6 border-b border-white/10">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#E54B2B] block mb-1">
                {t("Fast-Turnaround Specialty Shoots", "高频细分专项快约", "Direct Beschikbare Specialisaties")}
              </span>
              <h2 className="text-xl md:text-2xl font-display font-medium text-white">
                {t(
                  "Proposals, Store Openings, Bol.com Products & RAI Shows",
                  "求婚旅拍、餐饮新店探店、Bol.com 电商与热门展会",
                  "Aanzoeken, Horeca TikToks, Bol.com & RAI Beurzen"
                )}
              </h2>
            </div>
            <span className="text-[11px] font-mono text-[#F2F0EA]/50">
              {t("Excl. 21% BTW · €0 Travel Ring A10", "不含 21% BTW · A10 环线内免车费", "Excl. 21% BTW · €0 Reiskosten A10")}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {fastBookingNiches.map((niche, idx) => (
              <div
                key={idx}
                className="bg-[#0B0B0A] border border-white/10 hover:border-[#E54B2B]/60 p-5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#E54B2B] block mb-1.5">
                    {niche.badge}
                  </span>
                  <h3 className="text-base font-display font-medium text-white leading-snug mb-2">
                    {niche.title}
                  </h3>
                  <p className="text-xs text-[#F2F0EA]/65 font-light leading-relaxed mb-4">
                    {niche.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-semibold text-white tabular-nums">
                    {niche.price}
                  </span>
                  <a
                    href={`mailto:info@yeah-amsterdam.nl?subject=${encodeURIComponent(niche.subject)}`}
                    className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-[#E54B2B] hover:text-white transition-colors"
                  >
                    <span>{t("Inquire", "预约咨询", "Vraag Aan")}</span>
                    <ArrowRight size={12} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* European Expo 90-Min Blueprint & GDPR/RF Audio Memo */}
        <section id="expo-field-playbook" className="bg-[#121211] border border-white/12 p-6 md:p-8 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 mb-6 border-b border-white/10">
            <div className="max-w-2xl">
              <span className="text-[11px] font-mono uppercase tracking-[0.26em] text-[#E54B2B] block mb-1.5">
                {t(
                  "For B2B Marketing Managers & Overseas Exhibitors",
                  "欧洲参展市场经理实用工具 · 直接抄作业",
                  "Voor B2B Marketingmanagers & Exposanten"
                )}
              </span>
              <h2 className="text-2xl md:text-3xl font-display font-medium text-white">
                {t(
                  "90-Minute European Expo Shoot Blueprint & GDPR / RF Compliance Memo",
                  "《欧洲参展 90 分钟高效率素材清单》与《GDPR / 无线麦避坑备忘》",
                  "90-Minuten Beurs Blueprint & AVG / GDPR Filmgids"
                )}
              </h2>
            </div>
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#0B0B0A] border border-white/12 self-start lg:self-auto">
              <button
                type="button"
                onClick={() => setActiveExpoTab("blueprint")}
                className={cn(
                  "px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer",
                  activeExpoTab === "blueprint"
                    ? "bg-[#E54B2B] text-white font-medium"
                    : "text-[#F2F0EA]/65 hover:text-white"
                )}
              >
                {t("01 · 90-Min Shoot Checklist", "01 · 90 分钟 5 问素材清单", "01 · 90-Min Blueprint")}
              </button>
              <button
                type="button"
                onClick={() => setActiveExpoTab("gdpr")}
                className={cn(
                  "px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer",
                  activeExpoTab === "gdpr"
                    ? "bg-[#E54B2B] text-white font-medium"
                    : "text-[#F2F0EA]/65 hover:text-white"
                )}
              >
                {t("02 · GDPR & RF Audio Memo", "02 · GDPR 肖像权与频段避坑", "02 · GDPR & Audio Memo")}
              </button>
            </div>
          </div>

          {activeExpoTab === "blueprint" ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs md:text-sm text-[#F2F0EA]/75 font-light leading-relaxed">
                  {t(
                    "Exhibiting at Amsterdam RAI, Hannover Messe, Intersolar Munich, or MWC Barcelona? You do NOT need to halt booth sales for 8 hours. Block just 90 quiet minutes to ask 3 visiting European clients these 5 questions + 20 min hardware B-roll — yielding enough proof clips for 2 full months of LinkedIn B2B trust posts:",
                    "来荷兰 RAI、德国汉诺威、慕尼黑 Intersolar 或巴塞罗那 MWC 参展，不需要停工配合拍摄一整天。只要按这套 5 个问题模板在展位抓 3 位海外客户聊 90 分钟，再配 20 分钟展品特写，就能直接剪出未来 2 个月在 LinkedIn 用的真实客户背书视频，轻松向老板交代参展 ROI：",
                    "Geen hele beursdag blokkeren op RAI, Hannover Messe of MWC: volg deze 5 interviewvragen met 3 bezoekende klanten in 90 minuten voor 2 maanden aan LinkedIn B2B-bewijsmateriaal:"
                  )}
                </p>
                <ol className="space-y-2.5 text-xs text-[#F2F0EA]/85 font-light">
                  <li className="p-3 bg-[#0B0B0A] border border-white/10">
                    <strong className="font-mono text-[#E54B2B] mr-2">Q1.</strong>
                    {t(
                      '"What operational bottleneck made your team look for a European supplier/solution like ours this year?"',
                      "「是什么具体业务卡点，让您团队今年来展会寻找这类新方案？」",
                      '"Welk concreet knelpunt bracht jullie dit jaar naar een oplossing zoals de onze?"'
                    )}
                  </li>
                  <li className="p-3 bg-[#0B0B0A] border border-white/10">
                    <strong className="font-mono text-[#E54B2B] mr-2">Q2.</strong>
                    {t(
                      '"Which compliance spec, lead time, or live demo detail stood out most when testing at the booth?"',
                      "「刚才在展台上手看演示后，哪个技术规格、欧盟合规细节或交付周期最打动您？」",
                      '"Welke technische specificatie of demo viel vandaag het meeste op?"'
                    )}
                  </li>
                  <li className="p-3 bg-[#0B0B0A] border border-white/10">
                    <strong className="font-mono text-[#E54B2B] mr-2">Q3.</strong>
                    {t(
                      '"What changed in daily downtime or unit cost after deploying our hardware/software?"',
                      "「上线或试样后，你们现场效率或维护成本最直观的变化是什么？」",
                      '"Wat is het merkbare verschil in efficiëntie of kosten sinds de uitrol?"'
                    )}
                  </li>
                  <li className="p-3 bg-[#0B0B0A] border border-white/10">
                    <strong className="font-mono text-[#E54B2B] mr-2">Q4.</strong>
                    {t(
                      '"What would you tell an industry peer who is hesitant to switch vendors across Europe?"',
                      "「如果同行还在犹豫要不要从传统欧系/旧方案切换过来，您会给他们什么真实建议？」",
                      '"Wat zou u een branchegenoot adviseren die nog twijfelt om over te stappen?"'
                    )}
                  </li>
                  <li className="p-3 bg-[#0B0B0A] border border-white/10">
                    <strong className="font-mono text-[#E54B2B] mr-2">Q5.</strong>
                    {t(
                      '"Looking ahead 12 months, what milestone are our two teams scaling next in Europe?"',
                      "「展望未来 12 个月，两家团队在欧洲下一阶段最期待共同落地的里程碑是什么？」",
                      '"Welke mijlpaal gaan onze teams de komende 12 maanden samen in Europa realiseren?"'
                    )}
                  </li>
                </ol>
              </div>
              <div className="lg:col-span-5 p-6 bg-[#0B0B0A] border border-white/10 space-y-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#E54B2B] block">
                  {t("90-Minute Schedule Allocation", "90 分钟现场时间分配表", "90-Minuten Tijdschema")}
                </span>
                <div className="space-y-2.5 text-xs font-mono text-[#F2F0EA]/80 tabular-nums">
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                    <span className="shrink-0">00–15 min</span>
                    <span className="font-sans font-light text-right">{t("Mic check + booth framing away from aisle glare", "选角避光 + 双频段无线麦测试", "Geluidstest + rustig standhoekje")}</span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                    <span className="shrink-0">15–60 min</span>
                    <span className="font-sans font-light text-right">{t("3× 12-min overseas client / partner interviews", "连续拍摄 3 位海外客户/渠道商快访", "3× 12-min korte klantinterviews")}</span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                    <span className="shrink-0">60–80 min</span>
                    <span className="font-sans font-light text-right">{t("Product macro hands-on + crowd energy B-roll", "硬件屏幕操作特写 + 展台洽谈空镜", "Productdetail shots + standdrukte")}</span>
                  </div>
                  <div className="flex justify-between gap-4 pb-1">
                    <span className="shrink-0">80–90 min</span>
                    <span className="font-sans font-light text-right">{t("Country Lead 30s LinkedIn intro & wrap", "欧洲区负责人 30 秒总结与双备份", "30s Directie intro & back-up")}</span>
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
                  className="w-full py-2.5 px-4 bg-[#E54B2B] hover:bg-white text-white hover:text-[#0B0B0A] font-mono text-[11px] uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs font-light leading-relaxed text-[#F2F0EA]/75">
              <div className="p-5 bg-[#0B0B0A] border border-white/10">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#E54B2B] mb-2">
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
              <div className="p-5 bg-[#0B0B0A] border border-white/10">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#E54B2B] mb-2">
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
              <div className="p-5 bg-[#0B0B0A] border border-white/10">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#E54B2B] mb-2">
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
        </section>

        {/* 24h Emergency Rescue + 3-Minute Triage Self-Check */}
        <section id="rescue-triage" className="bg-[#121211] border border-white/15 p-6 md:p-10 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.26em] text-[#E54B2B] mb-2">
                <Zap size={13} className="fill-current" />
                <span>
                  {t("24h Emergency Video Rescue · Same-Day Dispatch", "24 小时影视急救 · 临时救火与废片抢救", "24-Uurs Video Spoedservice")}
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-display font-medium text-white mb-2">
                {t(
                  "Last-Minute Event Crew (€1,000+/4h) or Broken Footage Rescue (€1,100+)",
                  "临时活动缺人救场（€1,000+ 起）或废片 24 小时抢救剪辑（€1,100+ 起）",
                  "Last-Minute Cameraman (€1.000+/4u) of 24u Spoedmontage (€1.100+)"
                )}
              </h2>
              <p className="text-xs md:text-sm text-[#F2F0EA]/70 font-light leading-relaxed">
                {t(
                  "2× standard crew/post rate for overnight priority rescue across Amsterdam, RAI, Utrecht, Rotterdam, and remote Frame.io/Drive timelines.",
                  "按常规拍摄与后期档期 2 倍加急计费，1–2 小时内确认响应。",
                  "Exact 2× het reguliere tarief bij directe spoedinzet in Nederland of online bestandsherstel."
                )}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="mailto:info@yeah-amsterdam.nl?subject=URGENT%2024h%20Video%20Rescue"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#E54B2B] hover:bg-white text-white hover:text-[#0B0B0A] font-mono text-xs uppercase tracking-widest transition-colors font-medium"
              >
                <Mail size={13} />
                <span>{t("Email 24h SOS", "紧急邮件求助", "E-mail Spoed")}</span>
              </a>
              <a
                href="https://wa.me/31613939949"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-white/5 hover:bg-white/15 border border-white/15 text-white font-mono text-xs uppercase tracking-widest transition-colors"
              >
                <Clock size={13} className="text-[#E54B2B]" />
                <span>WhatsApp +31 06 13939949</span>
              </a>
            </div>
          </div>

          <div className="pt-7">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#E54B2B] block mb-1.5">
              {t("3-Minute Self-Diagnostic · Check Before Panic-Reshooting", "《素材抢救 3 分钟自检指南》· 先别急着全部重拍", "3-Minuten Zelfcheck")}
            </span>
            <h3 className="text-lg md:text-xl font-display font-medium text-white mb-5">
              {t(
                "Can Your Damaged Footage Still Be Saved Tonight?",
                "对照这 3 条临界标准，判断手里的废片能不能今晚直接保住：",
                "Is Uw Beschadigde Materiaal Vannacht Nog te Redden?"
              )}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-light leading-relaxed text-[#F2F0EA]/75">
              <div className="p-5 bg-[#0B0B0A] border border-white/10">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#E54B2B] mb-1.5">
                  01 · {t("Audio Echo & Hall Noise Limit", "声音底噪与回声临界线", "Audio-Ruis & Galmgrens")}
                </div>
                <p>
                  {t(
                    "If voices aren't clipped at 0 dBFS, spectral isolation cleans loud RAI hall echo. Total dropout? Lock clean B-roll to a calm 10-min smartphone VO.",
                    "只要人声没到 0 dBFS 方波削波爆音，展馆混响与空调底噪通常可用 AI 频谱人声分离保住；彻底没录进声音时，保留空镜并在酒店 10 分钟补录干净旁白即可配平。",
                    "Zolang stemmen niet geclipt zijn op 0 dBFS, haalt spectrale spraakisolatie veel beurslawaai weg."
                  )}
                </p>
              </div>
              <div className="p-5 bg-[#0B0B0A] border border-white/10">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#E54B2B] mb-1.5">
                  02 · {t("LOG Overexposure Tolerance", "LOG 灰片过曝拉回极限", "LOG Overbelichting Limiet")}
                </div>
                <p>
                  {t(
                    "10-bit LOG (S-Log3 / C-Log / LogC) safely pulls back +2 to +3 stops cleanly. Only 8-bit 255 white holds zero sky data.",
                    "10-bit 灰片（S-Log3 / C-Log）过曝 2–3 档以内仍可稳妥拉回肤色；仅当普通 8-bit 死白至 255 时需穿插空镜与特写切走。",
                    "10-bit LOG herstelt tot +2 à +3 stops overbelichting. Alleen geclipt 8-bit wit vereist slimme B-roll cuts."
                  )}
                </p>
              </div>
              <div className="p-5 bg-[#0B0B0A] border border-white/10">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#E54B2B] mb-1.5">
                  03 · {t("Final 12h Shoot Triage Priority", "撤展前 12 小时保命 3 镜", "Laatste 12u: Welke 3 Shots Eerst")}
                </div>
                <p>
                  {t(
                    "(1) Lead's 30s booth thesis; (2) 1 overseas buyer's 20s verdict; (3) 1 wide booth shot + product macro. Guaranteed publishable.",
                    "只剩最后 12 小时按此顺序抢救：① 负责人站展位讲 30 秒结论；② 1 位海外买家聊 20 秒评价；③ 1 条展台全景 + 产品特写，保住交差。",
                    "Film eerst: (1) Directie 30s, (2) 1 klantquote 20s, (3) Standtotaal + productdetail."
                  )}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* AI Commercial Video Dual Reference Storyboards */}
        {motorsportCase && holidayCase && (
          <section id="ai-video-service" className="bg-[#121211] border border-white/12 p-6 md:p-10 mb-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-white/10">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.25em] text-[#E54B2B] mb-2">
                  <Sparkles size={13} />
                  <span>
                    {t(
                      "AI Commercial Video Production · 3–5 Business Days",
                      "AI 商业视频制片 · 3–5 工作日交付",
                      "AI Commerciële Videoproductie · 3–5 Werkdagen"
                    )}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-display font-medium text-white mb-2">
                  {t(
                    "AI Motorsport & Seasonal Festival Concept Cases (€850 – €1,800+)",
                    "AI 商业视频参考：极夜赛车（6 镜连贯）与冰雪节日（1-1 至 1-5）",
                    "AI Conceptcases: Motorsport (6 Shots) & Feestdagen (1-1 t/m 1-5)"
                  )}
                </h2>
                <p className="text-xs md:text-sm text-[#F2F0EA]/70 font-light leading-relaxed">
                  {t(
                    "Director-led storyboarding, locked vehicle/character continuity, spatial audio, and DaVinci Resolve grading.",
                    "由导演团队统筹分镜与一致性锁定，结合达芬奇调色与空间声效混音，无需封路实拍。",
                    "Regiegestuurde AI-campagnes met vaste voertuigcontinuïteit, sound design en DaVinci grading."
                  )}
                </p>
              </div>
              <a
                href="mailto:info@yeah-amsterdam.nl?subject=AI%20Commercial%20Video%20Inquiry"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#E54B2B] hover:bg-white text-white hover:text-[#0B0B0A] font-mono text-xs uppercase tracking-widest transition-colors font-medium shrink-0 self-start lg:self-auto"
              >
                <Mail size={13} />
                <span>{t("Commission AI Film", "定制 AI 商业片", "Boek AI Video")}</span>
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[
                {
                  caseItem: motorsportCase,
                  badgeLabel: t("CASE 01 · MOTORSPORT (6 SHOTS)", "AI 案例 01 · 蓝色 F1 赛车（6 镜）", "CASE 01 · MOTORSPORT (6 SHOTS)"),
                  activeFrameIdx: motorsportFrame,
                  setActiveFrameIdx: setMotorsportFrame,
                  ctaLabel: t("Open 6-Shot Storyboard", "全屏查看 6 镜分镜", "Open 6-Shot Storyboard"),
                },
                {
                  caseItem: holidayCase,
                  badgeLabel: t("CASE 02 · FESTIVAL (1-1 TO 1-5)", "AI 案例 02 · 冬季节日盛典（1-1 至 1-5）", "CASE 02 · FEESTDAGEN (1-1 T/M 1-5)"),
                  activeFrameIdx: holidayFrame,
                  setActiveFrameIdx: setHolidayFrame,
                  ctaLabel: t("Open 1-1 to 1-5 Sequence", "全屏浏览 1-1 至 1-5 剧情", "Open 1-1 t/m 1-5 Reeks"),
                },
              ].map(({ caseItem, badgeLabel, activeFrameIdx, setActiveFrameIdx, ctaLabel }) => {
                const frames = caseItem.galleryImages || [];
                const activeFrame = frames[activeFrameIdx] || frames[0];
                return (
                  <div key={caseItem.id} className="bg-[#0B0B0A] border border-white/12 flex flex-col justify-between overflow-hidden">
                    <div>
                      <div className="relative aspect-[16/9] bg-black overflow-hidden group">
                        {activeFrame && (
                          <img
                            src={activeFrame.src}
                            alt={activeFrame.caption || caseItem.title}
                            className="w-full h-full object-cover"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35 pointer-events-none" />
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                          <span className="bg-black/80 text-white px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider border border-white/15">
                            {badgeLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => setActiveStoryboardModal({ cs: caseItem, frame: activeFrameIdx })}
                            className="inline-flex items-center gap-1.5 bg-[#E54B2B] hover:bg-white text-white hover:text-black px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer"
                          >
                            <Maximize2 size={11} />
                            <span>{t("Zoom", "大图", "Vergroot")}</span>
                          </button>
                        </div>
                        {activeFrame?.caption && (
                          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3 text-white pointer-events-none">
                            <p className="text-[11px] font-light line-clamp-2">{activeFrame.caption}</p>
                            <span className="text-[10px] font-mono text-[#E54B2B] bg-black/85 px-2 py-0.5 shrink-0 tabular-nums border border-white/10">
                              {String(activeFrameIdx + 1).padStart(2, "0")} / {String(frames.length).padStart(2, "0")}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="p-2.5 bg-[#121211] border-y border-white/10 flex items-center gap-2 overflow-x-auto">
                        {frames.map((frame, fIdx) => (
                          <button
                            key={frame.src}
                            type="button"
                            onClick={() => setActiveFrameIdx(fIdx)}
                            className={cn(
                              "relative shrink-0 w-20 aspect-video overflow-hidden border transition-all cursor-pointer",
                              fIdx === activeFrameIdx
                                ? "border-[#E54B2B] opacity-100"
                                : "border-white/15 opacity-50 hover:opacity-95"
                            )}
                          >
                            <img src={frame.src} alt={frame.label || `Frame ${fIdx + 1}`} className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>

                      <div className="p-5">
                        <h3 className="text-lg font-display font-medium text-white mb-1.5">{caseItem.title}</h3>
                        <p className="text-xs text-[#F2F0EA]/65 font-light leading-relaxed">{caseItem.summary}</p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveStoryboardModal({ cs: caseItem, frame: activeFrameIdx })}
                        className="inline-flex items-center gap-2 px-3.5 py-2 bg-white/10 hover:bg-[#E54B2B] text-white font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        <Layers size={12} />
                        <span>{ctaLabel}</span>
                      </button>
                      <a
                        href={`mailto:info@yeah-amsterdam.nl?subject=${encodeURIComponent(caseItem.title)}`}
                        className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-[#E54B2B] hover:text-white transition-colors"
                      >
                        <span>{t("Commission Similar", "定制同款", "Bestel Vergelijkbaar")}</span>
                        <ArrowUpRight size={12} />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Cross-Border Corridors & Nationwide NL Coverage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-[#121211] border border-white/12 p-7 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.24em] text-[#E54B2B] mb-2">
                <Globe size={13} />
                <span>{t("Pan-Europe, USA & China Fixer Network", "全欧洲、美国及中国协拍网络", "Europa, VS & China Netwerk")}</span>
              </div>
              <h3 className="text-xl font-display font-medium text-white mb-2">
                {t("Switzerland, France, UK, Hungary, Germany, Spain, USA & China", "瑞士 · 法国 · 英国 · 匈牙利 · 德国 · 西班牙 · 美国 · 中国影视协会协拍", "CH · FR · VK · HU · DE · ES · VS & China")}
              </h3>
              <p className="text-xs text-[#F2F0EA]/70 font-light leading-relaxed">
                {t(
                  "One Amsterdam KvK invoice across European expos (MWC, Intersolar, IFA, Hannover Messe, MEDICA, VivaTech), US shoots, and Mainland China line production with Film/TV Association permit support.",
                  "统一阿姆斯特丹 KvK 开票覆盖欧洲大展与多国联拍，并为欧美来华摄制组提供地方电影电视剧协会协拍审批与 ARRI/RED 器材统筹。",
                  "Eén Nederlandse KVK-factuur voor internationale opnames door Europa, de VS en China met lokale vergunningondersteuning."
                )}
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-3 border-t border-white/10 text-xs font-mono">
              <Link to="/guides/europe-usa-video-production" className="text-[#E54B2B] hover:text-white transition-colors">
                {t("Europe & USA Dossier →", "欧洲与美国指南 →", "Europa & VS Gids →")}
              </Link>
              <Link to="/guides/china-film-production-fixer" className="text-[#F2F0EA]/75 hover:text-white transition-colors">
                {t("China Fixer Dossier →", "中国来华协拍 →", "China Fixer →")}
              </Link>
              <Link to="/guides/crowdfunding-b2b-video-europe-china" className="text-[#F2F0EA]/75 hover:text-white transition-colors">
                {t("Kickstarter & B2B →", "众筹与 B2B →", "Crowdfunding & B2B →")}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#121211] border border-white/12 p-7 flex flex-col justify-between gap-5">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#E54B2B] block mb-2">
                {t("All 12 Dutch Provinces · €0 Travel Ring A10", "荷兰 12 省全境覆盖 · A10 环线免车费", "Alle 12 Provincies · €0 Reiskosten Ring A10")}
              </span>
              <h3 className="text-xl font-display font-medium text-white mb-2">
                {t("Amsterdam · Rotterdam · The Hague · Utrecht · Eindhoven", "阿姆斯特丹 · 鹿特丹 · 海牙 · 乌得勒支 · 埃因霍温", "Randstad & Heel Nederland")}
              </h3>
              <p className="text-xs text-[#F2F0EA]/70 font-light leading-relaxed">
                {t(
                  "Direct dispatch to RAI Amsterdam, Zuidas, Rotterdam Port & Ahoy, The Hague World Forum, Utrecht Jaarbeurs / Woerden, Eindhoven Brainport, Haarlem, Leiden, Delft, Maastricht MECC, and Groningen (€0.23–€0.35/km outside Ring A10).",
                  "覆盖阿姆斯特丹 RAI / Zuidas、鹿特丹港 / Ahoy、海牙、乌得勒支、埃因霍温科技园、代尔夫特、莱顿、哈勒姆、马斯特里赫特与格罗宁根，环外 €0.23–€0.35/公里透明计费。",
                  "Direct inzetbaar vanuit Amsterdam naar Rotterdam, Den Haag, Utrecht, Eindhoven, Haarlem, Leiden, Delft, Maastricht en Groningen (€0,23–€0,35/km buiten A10)."
                )}
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-3 border-t border-white/10 text-xs font-mono">
              <Link to="/services/creative-agency" className="text-[#E54B2B] hover:text-white transition-colors">
                {t("Equipment & Full Portfolio →", "全部设备与作品档案 →", "Apparatuur & Portfolio →")}
              </Link>
              <Link to="/guides/netherlands-video-production-zh" className="text-[#F2F0EA]/75 hover:text-white transition-colors">
                {t("CN Full Guide →", "中文完整攻略 →", "ZH Gids →")}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <CaseVideoPlayerModal
        activeCase={activeStoryboardModal?.cs ?? null}
        initialFrameIndex={activeStoryboardModal?.frame ?? 0}
        playableCases={allInteractiveCases}
        onSelectCase={(nextCase) => setActiveStoryboardModal({ cs: nextCase, frame: 0 })}
        onClose={() => setActiveStoryboardModal(null)}
      />
    </div>
  );
};
