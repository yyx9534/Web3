import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Calculator, 
  Clock, 
  CheckCircle2, 
  Copy, 
  Check, 
  Sparkles,
  Building2,
  Video,
  Camera,
  Code2,
  Globe,
  Layers,
  MessageCircle,
  MessageSquare,
  Send,
  Loader2,
  Mail
} from "lucide-react";

import { useLanguage } from "./i18n";
import { useDomainRealm, getDefaultCalculatorCategoryForRealm } from "./domainRealm";
import { submitInquiryOnline } from "./lib/submitInquiry";
import { trackSiteEvent } from "./lib/analytics";

export type EstimatorLanguage = "en" | "nl" | "zh";

interface EstimateCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCategory?: "consulting" | "video" | "wedding" | "software";
}

type ServiceCategory = "consulting" | "video" | "wedding" | "software";

// --- Dictionaries for Multilingual UI ---

const I18N = {
  en: {
    modalTitle: "Project Scope & Feasibility Estimator",
    modalSubtitle: "YEAH Agency Amsterdam · Tailored Engagement & Production Planning",
    scopeTierLabel: "Engagement Tier & Scale",
    pricingModelLabel: "Pricing Structure",
    startingRateLabel: "Starting Rate (Excl. 21% BTW)",
    itemizedQuoteNote: "Itemized Quote on Brief Review",
    estimatedTimelineLabel: "Estimated Turnaround",
    crewAllocationLabel: "Team & Resource Allocation",
    deliverablesLabel: "Key Deliverables & Specifications",
    itemsUnit: "modules",
    copyButton: "Copy Project Brief",
    copiedButton: "Brief Copied!",
    whatsappButton: "Send on WhatsApp",
    wechatButton: "WeChat: yyx9534",
    wechatCopiedButton: "WeChat Copied: yyx9534",
    contactPlaceholder: "Your Email / WhatsApp / WeChat to receive quote",
    sendOnlineButton: "Send Brief Online",
    sentConfirmation: "Brief sent! Amsterdam partners will reply within 24h.",
    sendError: "Could not relay online — please email info@yeah-amsterdam.nl, use WhatsApp, or copy WeChat ID.",
    disclaimer: "* KVK-nummer: 76958663 · Formal line-item quotations are issued within 24 business hours.",
    tabs: {
      video: "01. Storytelling & Content",
      wedding: "02. European Wedding & Film",
      consulting: "03. NL Corporate & KvK",
      software: "04. Technology & Platforms"
    },
    consulting: {
      entityTypeTitle: "Legal Entity Form in the Netherlands",
      branchLabel: "Branch Office",
      branchSub: "Direct branch of foreign parent (KvK)",
      bvLabel: "Dutch BV Entity",
      bvSub: "Independent private limited company",
      liaisonLabel: "Representative Office",
      liaisonSub: "Non-commercial liaison presence",
      modulesTitle: "Legal & Operations Modules",
      addressLabel: "Amsterdam Commercial Registered Address",
      addressSub: "Zuidas / Canal Ring legal address with official KvK mail receipt",
      visaLabel: "IND Sponsor Accreditation & Executive Visas",
      visaSub: "Intra-company transfer (ICT) or highly skilled migrant visas",
      eprLabel: "New Energy Battery (EU 2023/1542) & EPR Compliance",
      eprSub: "EV/ESS lithium battery Stibat, Verpact packaging & WEEE compliance",
      urgencyTitle: "Project Urgency & Schedule",
      urgencyStandard: "Standard Schedule (2-4 Weeks)",
      urgencyUrgent: "Priority Fast-Track (1-2 Weeks)"
    },
    video: {
      typeTitle: "Production Format & Starting Tier (Excl. 21% BTW)",
      commercialLabel: "Social & Ad Shorts",
      commercialSub: "From €850–€1,500 (Reels/TikTok)",
      documentaryLabel: "Corporate & Testimonial",
      documentarySub: "From €1,800–€3,500 (2–3 min film)",
      eventLabel: "Event Aftermovie",
      eventSub: "From €950–€1,800 (60–90s highlight)",
      interviewLabel: "Video Podcast / Series",
      interviewSub: "From €1,500–€2,500+ / session",
      aiLabel: "AI Commercial Video",
      aiSub: "From €850–€1,800+ (3–5 days)",
      rescueLabel: "24h SOS Rescue",
      rescueSub: "2× Rate: €1,000+ crew / €1,100+ edit",
      daysTitle: "Principal Photography Duration",
      dayUnit: "Day(s) On-Set (Half-day €500–750 / Full-day €850–1,300)",
      addonsTitle: "Production Rig, Delivery & Travel Standards",
      cinemaGearLabel: "ARRI / RED Cinema Rig + Prime Lenses",
      cinemaGearSub: "Cinema prime glass vs. Sony FX/mirrorless core kit",
      droneLabel: "EASA Certified Aerial Drone Recording",
      droneSub: "Licensed European drone pilot with Amsterdam flight permits",
      colorGradingLabel: "DaVinci Resolve Color & Audio (€75–110/hr or €550–800/day)",
      colorGradingSub: "Includes 2 revision rounds, commercial music license & 7-day delivery"
    },
    wedding: {
      packageTitle: "Wedding & Elopement Collection",
      elopementLabel: "Intimate Canal Elopement",
      elopementSub: "Half/full day editorial couple stroll",
      fullDayLabel: "Full-Day Wedding Cinema",
      fullDaySub: "10-12 hours dual-cam narrative film",
      multiDayLabel: "Multi-Day European Destination",
      multiDaySub: "Amsterdam + Paris / Swiss Alps / Lake Como",
      locationTitle: "Shooting Geographic Scope",
      locAmsterdam: "Amsterdam Heritage & Canals",
      locNetherlands: "Netherlands Castles & Keukenhof",
      locEurope: "Pan-European Destination Tour",
      addonsTitle: "Cinematography & Analog Film Add-ons",
      droneWeddingLabel: "Certified Drone Cinematic Aerials",
      droneWeddingSub: "Sweeping views of Dutch castles and canals",
      filmPhotoLabel: "Kodak Portra Medium Format Analog Film",
      filmPhotoSub: "Authentic film grain and timeless optical tone"
    },
    software: {
      scopeTitle: "Engineering Scope & Architecture",
      mvpLabel: "Agile MVP Prototype",
      mvpSub: "Rapid launch in React/Next.js/Node",
      fullCustomLabel: "Enterprise Platform",
      fullCustomSub: "Custom backend, multi-role & RBAC",
      migrationLabel: "Cloud-Native Modernization",
      migrationSub: "Docker, microservices & SLA upgrade",
      scaleTitle: "SLA & Infrastructure Tier",
      smbLabel: "Growth Tier (Standard Cloud Hosting)",
      enterpriseLabel: "Enterprise High-Availability (24/7 SLA & Retainer)"
    }
  },
  nl: {
    modalTitle: "Project Scope & Haalbaarheidsestimator",
    modalSubtitle: "YEAH Agency Amsterdam · Maatwerk Productie- en Vestigingsplanning",
    scopeTierLabel: "Projectniveau & Schaal",
    pricingModelLabel: "Tarievenstructuur",
    startingRateLabel: "Vanaf-tarief (Excl. 21% BTW)",
    itemizedQuoteNote: "Gespecificeerde Offerte op Aanvraag",
    estimatedTimelineLabel: "Geschatte Doorlooptijd",
    crewAllocationLabel: "Team- & Middelenallocatie",
    deliverablesLabel: "Kernopleveringen & Specificaties",
    itemsUnit: "modules",
    copyButton: "Kopieer Projectbriefing",
    copiedButton: "Briefing Gekopieerd!",
    whatsappButton: "Stuur via WhatsApp",
    wechatButton: "WeChat: yyx9534",
    wechatCopiedButton: "WeChat Gekopieerd: yyx9534",
    contactPlaceholder: "Uw e-mail / WhatsApp / WeChat voor offerte",
    sendOnlineButton: "Verstuur Briefing Online",
    sentConfirmation: "Briefing verzonden! Wij reageren binnen 24 kantooruren.",
    sendError: "Online verzenden mislukt — mail naar info@yeah-amsterdam.nl, gebruik WhatsApp of kopieer WeChat.",
    disclaimer: "* KVK-nummer: 76958663 · Bindende offertes met uitsplitsing binnen 24 kantooruren.",
    tabs: {
      video: "01. Storytelling & Content",
      wedding: "02. Bruiloft & Elopement",
      consulting: "03. NL Vestiging & KvK",
      software: "04. Technology & Platformen"
    },
    consulting: {
      entityTypeTitle: "Rechtsvorm in Nederland",
      branchLabel: "Nevenvestiging",
      branchSub: "Filiaal van buitenlandse moeder (KvK)",
      bvLabel: "Nederlandse BV",
      bvSub: "Besloten vennootschap met beperkte aansprakelijkheid",
      liaisonLabel: "Vertegenwoordigingskantoor",
      liaisonSub: "Niet-commerciële liaison en marktverkenning",
      modulesTitle: "Juridische & Operationele Modules",
      addressLabel: "Statutair Vestigingsadres Amsterdam",
      addressSub: "Zuidas / Grachtengordel adres inclusief officiële postverwerking",
      visaLabel: "IND Erkend Referent & Expatsvisum",
      visaSub: "Kennismigrantenregeling & intra-concern overplaatsing",
      eprLabel: "Nieuwe Energie Batterijverordening (EU 2023/1542) & EPR",
      eprSub: "Stibat lithium-/EV-batterijregistratie, Verpact & WEEE-naleving",
      urgencyTitle: "Prioriteit & Planning",
      urgencyStandard: "Standaard Traject (2-4 Weken)",
      urgencyUrgent: "Prioriteit Spoedtraject (1-2 Weken)"
    },
    video: {
      typeTitle: "Productieformaat & Vanaf-prijs (Excl. 21% BTW)",
      commercialLabel: "Social & Ad Shorts",
      commercialSub: "Vanaf €850–€1.500 (Reels/TikTok)",
      documentaryLabel: "Bedrijfsfilm & Testimonial",
      documentarySub: "Vanaf €1.800–€3.500 (2–3 min film)",
      eventLabel: "Event Aftermovie",
      eventSub: "Vanaf €950–€1.800 (60–90s recap)",
      interviewLabel: "Video Podcast / Serie",
      interviewSub: "Vanaf €1.500–€2.500+ / sessie",
      aiLabel: "AI Commerciële Video",
      aiSub: "Vanaf €850–€1.800+ (3–5 dagen)",
      rescueLabel: "24u Spoed Rescue",
      rescueSub: "2× Tarief: €1.000+ crew / €1.100+ fix",
      daysTitle: "Aantal Draaidagen",
      dayUnit: "Draaidag(en) (Halve dag €500–750 / Hele dag €850–1.300)",
      addonsTitle: "Uitrusting, Levering & Reiskosten",
      cinemaGearLabel: "ARRI / RED Cinema Rig + Prime Lenzen",
      cinemaGearSub: "Cinema prime lenzen t.o.v. Sony FX basisset",
      droneLabel: "EASA Gecertificeerde Drone Luchtbeelden",
      droneSub: "Gelicentieerde piloot met Europese vluchtvergunning",
      colorGradingLabel: "DaVinci Resolve Montage & Kleur (€75–110/uur of €550–800/dag)",
      colorGradingSub: "Incl. 2 revisierondes, muzieklicentie & levering binnen 7 werkdagen"
    },
    wedding: {
      packageTitle: "Bruiloft & Elopement Collectie",
      elopementLabel: "Intieme Grachten Elopement",
      elopementSub: "Halve of hele dag redactionele wandeling",
      fullDayLabel: "Volledige Dag Bruiloftsfilm",
      fullDaySub: "10-12 uur verhalende dubbele cameraregistratie",
      multiDayLabel: "Meerdaagse Europese Bestemmingstour",
      multiDaySub: "Amsterdam + Parijs / Zwitserse Alpen / Comomeer",
      locationTitle: "Geografische Locatie",
      locAmsterdam: "Historisch Amsterdam & Grachten",
      locNetherlands: "Nederlandse Kastelen & Keukenhof",
      locEurope: "Pan-Europese Bestemmingstour",
      addonsTitle: "Cinematografie & Analoge Film Modules",
      droneWeddingLabel: "Gecertificeerde Drone Luchtopnamen",
      droneWeddingSub: "Overzicht van historische kastelen en landgoederen",
      filmPhotoLabel: "Kodak Portra Middenformaat Analoge Film",
      filmPhotoSub: "Klassieke filmkorrel en tijdloze optische kleuren"
    },
    software: {
      scopeTitle: "Ontwikkelingsomvang & Architectuur",
      mvpLabel: "Agile MVP Prototype",
      mvpSub: "Snelle livegang in React/Next.js/Node",
      fullCustomLabel: "Volledig Bedrijfsplatform",
      fullCustomSub: "Complexe backend, multi-rol & RBAC",
      migrationLabel: "Cloud-Native Modernisering",
      migrationSub: "Docker, microservices & SLA upgrade",
      scaleTitle: "SLA & Infrastructuur Tier",
      smbLabel: "Groeifase (Standaard Cloud Hosting)",
      enterpriseLabel: "Enterprise Hoge Beschikbaarheid (24/7 SLA & Beheer)"
    }
  },
  zh: {
    modalTitle: "业务交付范围与可行性评估器",
    modalSubtitle: "YEAH Agency Amsterdam · 荷兰出海方案与高端制作规划",
    scopeTierLabel: "项目定位与规模等级",
    pricingModelLabel: "报价核算模式",
    startingRateLabel: "参考起步价 (不含 21% BTW)",
    itemizedQuoteNote: "需求评估后出具明细核算单",
    estimatedTimelineLabel: "预估交付/办理周期",
    crewAllocationLabel: "专业团队与资源配置",
    deliverablesLabel: "核心交付成果与要点清单",
    itemsUnit: "项",
    copyButton: "复制方案简报",
    copiedButton: "方案已复制！",
    whatsappButton: "WhatsApp 发送",
    wechatButton: "微信: yyx9534",
    wechatCopiedButton: "已复制微信: yyx9534",
    contactPlaceholder: "优先填写您的邮箱，或 WhatsApp / 微信号接收报价",
    sendOnlineButton: "在线提交需求简报",
    sentConfirmation: "需求简报已直接送达阿姆斯特丹事务所！24 小时内响应。",
    sendError: "在线提交暂不可用，请优先发邮件至 info@yeah-amsterdam.nl，或使用 WhatsApp / 微信 yyx9534。",
    disclaimer: "* KVK-nummer: 76958663 · 收到简报后，阿姆斯特丹事务所将在 24 小时内出具明细报价。",
    tabs: {
      video: "01. 品牌叙事与内容制作",
      wedding: "02. 欧洲婚礼与电影",
      consulting: "03. 荷兰设立与 KvK",
      software: "04. 科技与企业系统"
    },
    consulting: {
      entityTypeTitle: "设立法律主体类型",
      branchLabel: "分公司",
      branchSub: "国内母公司直接境外分支 (KvK登记)",
      bvLabel: "荷兰 BV 有限公司",
      bvSub: "独立法人资格，欧洲主流投资实体",
      liaisonLabel: "联络代表处",
      liaisonSub: "非营业性质，用于前期商务联络",
      modulesTitle: "合规与运营模块增选",
      addressLabel: "阿姆斯特丹核心商务区合规法定注册地址",
      addressSub: "Zuidas / 运河商圈法定地址，含官方信函代收",
      visaLabel: "荷兰移民局 IND 担保资质 / 跨国派遣签证",
      visaSub: "高技术移民雇主资质认证及核心骨干签证",
      eprLabel: "欧盟新能源电池合规 (EU 2023/1542) 及 EPR 注册",
      eprSub: "储能/动力锂电池 Stibat 合规、荷兰包装法与 WEEE 法定备案",
      urgencyTitle: "办理优先级与排期",
      urgencyStandard: "标准推进流程 (2-4 周)",
      urgencyUrgent: "加急绿色通道 (1-2 周)"
    },
    video: {
      typeTitle: "拍摄形式与参考起步价 (不含 21% BTW)",
      commercialLabel: "社媒与商业短视频",
      commercialSub: "€850–€1,500 起 (半天拍 1–3 条竖屏)",
      documentaryLabel: "企业宣传与人物访谈",
      documentarySub: "€1,800–€3,500 起 (含策划/双机位 2–3 分钟)",
      eventLabel: "活动与会议跟拍",
      eventSub: "€950–€1,800 起 (60–90 秒 Aftermovie)",
      interviewLabel: "视频播客与系列",
      interviewSub: "€1,500–€2,500+ / 场 (长片+3–5 条切片)",
      aiLabel: "AI 商业视频制片",
      aiSub: "€850–€1,800 起 (3–5 天极速成片)",
      rescueLabel: "24h 影视急救",
      rescueSub: "2 倍加急：补拍 €1,000+ / 抢救剪辑 €1,100+",
      daysTitle: "现场拍摄天数（支持纯拍档期）",
      dayUnit: "天（纯拍参考：半天 €500–750 / 全天 €850–1,300）",
      addonsTitle: "摄影配置、交付保障与交通条款",
      cinemaGearLabel: "ARRI / RED 电影机系统 + 电影定焦镜头组",
      cinemaGearSub: "高阶电影定焦 vs. 索尼全画幅机动基础套装",
      droneLabel: "欧洲民航 EASA 认证专业航拍执飞",
      droneSub: "持证飞手与合法空域申报许可",
      colorGradingLabel: "后期剪辑与达芬奇调色 (€75–110/小时 或 €550–800/天)",
      colorGradingSub: "含 2 轮免费修改、正版商用音乐及 7 个工作日内交付"
    },
    wedding: {
      packageTitle: "婚礼与旅拍微电影套餐",
      elopementLabel: "双人私密漫步旅拍 (Elopement)",
      elopementSub: "半天/全天 阿姆斯特丹经典运河定制漫步",
      fullDayLabel: "全天定制婚礼电影 (Full Day)",
      fullDaySub: "10-12 小时双机位深度记录叙事长片",
      multiDayLabel: "跨国多日欧陆尊享旅拍 (Multi-Day)",
      multiDaySub: "阿姆斯特丹 + 巴黎 / 瑞士雪山 / 意大利科莫湖",
      locationTitle: "拍摄地理范围",
      locAmsterdam: "阿姆斯特丹经典运河老城",
      locNetherlands: "荷兰古典城堡与郁金香花海",
      locEurope: "欧洲跨国旅拍与异地协调",
      addonsTitle: "电影质感与艺术增配",
      droneWeddingLabel: "欧洲认证无人机全景航拍",
      droneWeddingSub: "庄园城堡宏大远景俯瞰记录",
      filmPhotoLabel: "柯达中画幅人文胶片 (Kodak Portra)",
      filmPhotoSub: "经典中画幅真实颗粒感与光学色调"
    },
    software: {
      scopeTitle: "系统研发范围与技术定位",
      mvpLabel: "敏捷验证 MVP",
      mvpSub: "极速交付核心可用产品 (React/Next/Node)",
      fullCustomLabel: "全功能定制业务中台",
      fullCustomSub: "前后端全套架构、复杂业务逻辑与多角色权限",
      migrationLabel: "云原生与微服务架构升级",
      migrationSub: "Docker 容器化改造与高并发优化",
      scaleTitle: "SLA 可用性与运维等级",
      smbLabel: "标准云端托管 (敏捷成长型)",
      enterpriseLabel: "企业级高可用 (7×24 SLA 响应与长期维保)"
    }
  }
};

export const EstimateCalculatorModal: React.FC<EstimateCalculatorModalProps> = ({
  isOpen,
  onClose,
  defaultCategory = "video",
}) => {
  const { lang: siteLang } = useLanguage();
  const { realm } = useDomainRealm();
  const realmCategory = getDefaultCalculatorCategoryForRealm(realm);
  const [lang, setLang] = useState<EstimatorLanguage>(siteLang);
  const [category, setCategory] = useState<ServiceCategory>(defaultCategory || realmCategory);

  const [copied, setCopied] = useState(false);
  const [wechatCopied, setWechatCopied] = useState(false);
  const [quickContact, setQuickContact] = useState("");
  const [sendingStatus, setSendingStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  // Consulting options
  const [entityType, setEntityType] = useState<"branch" | "bv" | "liaison">("branch");
  const [needAddress, setNeedAddress] = useState<boolean>(true);
  const [needVisa, setNeedVisa] = useState<boolean>(true);
  const [needEpr, setNeedEpr] = useState<boolean>(false);
  const [consultingUrgency, setConsultingUrgency] = useState<"standard" | "urgent">("standard");

  // Video options
  const [videoType, setVideoType] = useState<"commercial" | "documentary" | "event" | "interview" | "ai" | "rescue">("commercial");
  const [shootingDays, setShootingDays] = useState<number>(2);
  const [needCinemaGear, setNeedCinemaGear] = useState<boolean>(true);
  const [needDrone, setNeedDrone] = useState<boolean>(true);
  const [needColorGrading, setNeedColorGrading] = useState<boolean>(true);

  // Wedding options
  const [weddingPackage, setWeddingPackage] = useState<"elopement" | "full_day" | "multi_day">("full_day");
  const [weddingLocation, setWeddingLocation] = useState<"amsterdam" | "netherlands" | "europe">("amsterdam");
  const [needDroneWedding, setNeedDroneWedding] = useState<boolean>(true);
  const [needFilmPhotography, setNeedFilmPhotography] = useState<boolean>(false);

  // Software options
  const [softwareScope, setSoftwareScope] = useState<"mvp" | "full_custom" | "cloud_migration">("mvp");
  const [softwareScale, setSoftwareScale] = useState<"smb" | "enterprise">("smb");

  // Synchronize when defaultCategory, realm, or site language changes
  React.useEffect(() => {
    setCategory(realmCategory);
  }, [realmCategory, defaultCategory, isOpen]);

  React.useEffect(() => {
    setLang(siteLang);
  }, [siteLang]);

  const t = I18N[lang];

  // Dynamic calculations: qualitative scope tiers and deliverables (NO explicit price ranges)
  const calculation = useMemo(() => {
    let tierTitle = "";
    let complexityBadge = "";
    let tierDescription = "";
    let timelineText = "";
    let crewText = "";
    let checklist: string[] = [];

    if (category === "consulting") {
      if (lang === "en") {
        tierTitle = entityType === "branch" 
          ? "Dutch Branch Office Formation (KvK Filiaal)" 
          : entityType === "bv" 
          ? "Independent Dutch BV Corporate Structure" 
          : "Dutch Commercial Liaison Office";
        
        complexityBadge = consultingUrgency === "urgent" ? "Fast-Track Priority" : "Turnkey Corporate Tier";
        tierDescription = entityType === "branch"
          ? "Comprehensive overseas expansion structure preserving existing parent branding with direct KvK branch filing."
          : entityType === "bv"
          ? "Autonomous legal entity under Dutch corporate law, qualified for European enterprise agreements and banking."
          : "Streamlined non-trading representation for European market intelligence and vendor coordination.";

        timelineText = consultingUrgency === "urgent" ? "1 - 2 Weeks" : "2 - 4 Weeks";
        crewText = "Corporate Legal Specialist · Notary Liaison · KvK Registrar Agent";

        if (entityType === "branch") {
          checklist.push("Parent company articles & notarized Dutch/English Apostille coordination");
          checklist.push("Official Netherlands Chamber of Commerce (KvK) statutory registration");
        } else if (entityType === "bv") {
          checklist.push("Dutch Civil Law Notary deed drafting, execution & statutory validation");
          checklist.push("Shareholders registry, UBO declaration & managing director filings");
        } else {
          checklist.push("Representative office KvK dossier filing & administrative onboarding");
        }

        if (needAddress) {
          checklist.push("Amsterdam Prime Business Address (KvK compliant statutory registered office)");
        }
        if (needVisa) {
          checklist.push("IND recognized sponsor qualification & executive intra-company relocation permits");
        }
        if (needEpr) {
          checklist.push("EU New Energy Battery Regulation (2023/1542 / Stibat), Verpact packaging & WEEE compliance");
        }
        if (consultingUrgency === "urgent") {
          checklist.push("Priority fast-track processing with dedicated case manager");
        }
      } else if (lang === "nl") {
        tierTitle = entityType === "branch" 
          ? "Oprichting Nevenvestiging in Nederland (KvK Filiaal)" 
          : entityType === "bv" 
          ? "Zelfstandige Nederlandse BV Bedrijfsstructuur" 
          : "Nederlands Vertegenwoordigingskantoor";
        
        complexityBadge = consultingUrgency === "urgent" ? "Spoedtraject Prioriteit" : "Turnkey Ondernemingsniveau";
        tierDescription = entityType === "branch"
          ? "Volledige internationale uitbreiding met behoud van de bestaande merkidentiteit en directe KvK-inschrijving."
          : entityType === "bv"
          ? "Zelfstandige rechtspersoon naar Nederlands recht, geschikt voor Europese contracten en bankrelaties."
          : "Vereenvoudigde niet-commerciële aanwezigheid voor marktonderzoek en Europese partnerrelaties.";

        timelineText = consultingUrgency === "urgent" ? "1 - 2 Weken" : "2 - 4 Weken";
        crewText = "Bedrijfsjurist · Notaris Liaison · KvK Registratie-expert";

        if (entityType === "branch") {
          checklist.push("Statuten moederbedrijf, beëdigde vertaling & apostillering");
          checklist.push("Officiële Kamer van Koophandel (KvK) registratie nevenvestiging");
        } else if (entityType === "bv") {
          checklist.push("Oprichtingsakte door Nederlandse notaris & statutencontrole");
          checklist.push("Aandeelhoudersregister, UBO-registratie & bestuurdersaanwijzing");
        } else {
          checklist.push("Registratiedossier vertegenwoordigingskantoor bij de KvK");
        }

        if (needAddress) {
          checklist.push("Statutair vestigingsadres in Amsterdam met officiële postbehandeling");
        }
        if (needVisa) {
          checklist.push("IND erkend referentschap & kennismigranten visumaanvraag");
        }
        if (needEpr) {
          checklist.push("EU Batterijverordening (2023/1542 / Stibat), Verpact-verpakkingen & WEEE-registratie");
        }
        if (consultingUrgency === "urgent") {
          checklist.push("Geprioriteerde spoedbehandeling met vaste dossierbegeleider");
        }
      } else {
        tierTitle = entityType === "branch" 
          ? "荷兰分公司设立 (Branch Office)" 
          : entityType === "bv" 
          ? "荷兰有限责任公司 (Dutch BV) 架构" 
          : "荷兰商务代表联络处设立";
        
        complexityBadge = consultingUrgency === "urgent" ? "加急绿色通道" : "企业全周期交付级";
        tierDescription = entityType === "branch"
          ? "国内母公司直接境外分支，承载母公司海外商誉与资产，合规快速落地。"
          : entityType === "bv"
          ? "独立法人资格，欧洲主流商业架构，具备独立签署合同与开设欧洲银行账户能力。"
          : "非营业性联络驻点，适合前期欧洲市场考察、供应链联络及商机开拓。";

        timelineText = consultingUrgency === "urgent" ? "1 - 2 周" : "2 - 4 周";
        crewText = "荷兰出海合规顾问 · 执业公证人(Notaris)联络 · KvK商会法定代理人";

        if (entityType === "branch") {
          checklist.push("国内母公司营业执照中英文公证及海牙认证 (Apostille) 指引与核验");
          checklist.push("荷兰商会 KvK (Kamer van Koophandel) 分支机构法定登记备案");
        } else if (entityType === "bv") {
          checklist.push("荷兰执业公证人 (Notaris) 公司设立契约起草与法律公证");
          checklist.push("股东决议及法定代表人人选 UBO 登记备案与税号申请");
        } else {
          checklist.push("非营业性质联络处基础 KvK 登记与基础档案建档");
        }

        if (needAddress) {
          checklist.push("阿姆斯特丹核心商务区合规法定注册地址 (含信件收发与转寄服务)");
        }
        if (needVisa) {
          checklist.push("荷兰移民局 IND 担保资质认证申请 / 跨国派遣高管签证全套协同");
        }
        if (needEpr) {
          checklist.push("欧盟新能源电池法规 (EU 2023/1542 / Stibat)、Verpact 包装法与 WEEE 合规备案");
        }
        if (consultingUrgency === "urgent") {
          checklist.push("加急通道优先排期处理，专人专属对接全流程");
        }
      }

    } else if (category === "video") {
      if (lang === "en") {
        tierTitle = videoType === "commercial" 
          ? "Social & Commercial Shorts (Reels / TikTok)" 
          : videoType === "documentary" 
          ? "Corporate Film & Client Testimonial" 
          : videoType === "event" 
          ? "Event & Conference Aftermovie" 
          : videoType === "ai"
          ? "AI Commercial Video & Visual Concept Film"
          : videoType === "rescue"
          ? "24h Emergency Video Rescue (Crew Dispatch / Edit Fix)"
          : "Video Podcast & Retainer Series";

        const startingPrice = videoType === "commercial"
          ? "Starting from €850 – €1,500+ (excl. 21% BTW)"
          : videoType === "event"
          ? "Starting from €950 – €1,800+ (excl. 21% BTW)"
          : videoType === "documentary"
          ? "Starting from €1,800 – €3,500+ (excl. 21% BTW)"
          : videoType === "ai"
          ? "Starting from €850 – €1,800+ (excl. 21% BTW)"
          : videoType === "rescue"
          ? "2× Priority Rate · €1,000+/4h (Crew) · From €1,100+ (Edit Rescue)"
          : "Starting from €1,500 – €2,500+ / session (excl. 21% BTW)";

        complexityBadge = startingPrice;
        tierDescription = videoType === "rescue"
          ? "Rapid firefighting unit for same-day/next-day Amsterdam event crew shortages OR 24h emergency rescue of uneditable, shaky, or poorly recorded raw footage."
          : videoType === "ai"
          ? "End-to-end directed AI commercial cinema—delivering coherent multi-shot brand films (motorsport specs, holiday campaigns, CGI worlds) in 3–5 days without costly set closures."
          : `Turnkey production across Amsterdam & Benelux (${shootingDays} shoot day(s)). Shoot-only agency crew day rate: €500–€750 half-day / €850–€1,300 full-day (excl. 21% BTW).`;
        timelineText = videoType === "rescue"
          ? "12–24 Hours Express Priority Rescue"
          : videoType === "ai"
          ? "3–5 Business Days Express AI Production"
          : "Standard 7 Business Days (complex shoots 2–3 weeks)";
        crewText = videoType === "rescue"
          ? "On-Call Amsterdam DoP · Senior Rescue Editor · Audio & Color Engineer"
          : videoType === "ai"
          ? "AI Film Director · Storyboard Architect · Motion & DaVinci Finishing Lead"
          : `Director · Cinematographer (DoP) · Lighting & Audio · Post (€75–110/hr or €550–800/day)`;

        if (videoType === "rescue") {
          checklist.push("Same-day / next-morning emergency camera crew dispatch across Amsterdam, RAI & Randstad");
          checklist.push("24h raw footage recovery: story rebuild, shaky-cam stabilization & matched color profiles");
          checklist.push("Broadcast dialogue noise removal & clean commercial audio sweetening");
          checklist.push("Priority cloud delivery (Frame.io / WeTransfer) in 16:9 and 9:16 social formats");
        } else if (videoType === "ai") {
          checklist.push("Bespoke commercial script & consistent multi-frame AI storyboard treatment");
          checklist.push("Character, product, and vehicle continuity across 15–60s high-concept scenes");
          checklist.push("Cinema sound design, voiceover/licensed soundtrack & DaVinci Resolve color finish");
          checklist.push("Includes 2 revision rounds & 16:9 widescreen + 9:16 social ad cutdowns");
        } else {
          checklist.push(`${shootingDays} Day(s) on-set capture (${videoType === "commercial" ? "1–3 vertical cutdowns 15–60s" : videoType === "event" ? "60–90s Aftermovie + social highlights" : videoType === "documentary" ? "Script/storyboard + dual-cam 2–3 min brand story" : "Full multi-cam master + 3–5 highlight clips"})`);
          checklist.push("Includes 2 revision rounds, commercial music license & 7-business-day delivery");
          checklist.push("Free travel inside Amsterdam Ring A10 (€0.23–€0.35/km outside)");
          checklist.push(needCinemaGear ? "ARRI / RED cinema camera system with cinema prime lenses" : "Cinema/mirrorless full-frame kit with essential lighting & audio");
          if (needDrone) checklist.push("EASA certified commercial aerial drone filming with air permits");
          if (needColorGrading) checklist.push("DaVinci Resolve color grading & mastered commercial audio mix");
        }
      } else if (lang === "nl") {
        tierTitle = videoType === "commercial" 
          ? "Social & Commerciële Shorts (Reels / TikTok)" 
          : videoType === "documentary" 
          ? "Bedrijfsfilm & Klanttestimonial" 
          : videoType === "event" 
          ? "Event & Conferentie Aftermovie" 
          : videoType === "ai"
          ? "AI Commerciële Video & Visuele Conceptfilm"
          : videoType === "rescue"
          ? "24-Uurs Video Spoedservice (Crew / Montage Redding)"
          : "Video Podcast & Serie (Retainer)";

        const startingPrice = videoType === "commercial"
          ? "Vanaf €850 – €1.500+ (excl. 21% BTW)"
          : videoType === "event"
          ? "Vanaf €950 – €1.800+ (excl. 21% BTW)"
          : videoType === "documentary"
          ? "Vanaf €1.800 – €3.500+ (excl. 21% BTW)"
          : videoType === "ai"
          ? "Vanaf €850 – €1.800+ (excl. 21% BTW)"
          : videoType === "rescue"
          ? "2× Spoedtarief · €1.000+/4u (Crew) · Vanaf €1.100+ (Montage)"
          : "Vanaf €1.500 – €2.500+ / sessie (excl. 21% BTW)";

        complexityBadge = startingPrice;
        tierDescription = videoType === "rescue"
          ? "Directe brandweer-inzet bij uitval op uw event OF snelle redding van vastgelopen, schokkerig of slecht opgenomen ruw videomateriaal binnen 24 uur."
          : videoType === "ai"
          ? "Geregisseerde AI-commercials met consistente merkwerelden, voertuigen en karakters — opgeleverd binnen 3–5 werkdagen zonder kostbare locatieafzettingen."
          : `Turnkey videoproductie in Amsterdam & Nederland (${shootingDays} draaidag(en)). Dagtarief alleen filmen: €500–€750 halve dag / €850–€1.300 hele dag (excl. 21% BTW).`;
        timelineText = videoType === "rescue"
          ? "12–24 Uur Spoedlevering"
          : videoType === "ai"
          ? "3–5 Werkdagen Snelle AI-Productie"
          : "Standaard binnen 7 Werkdagen (uitgebreide campagnes 2–3 weken)";
        crewText = videoType === "rescue"
          ? "Stand-by Cameraman Amsterdam · Senior Montage & Audio/Kleur Specialist"
          : videoType === "ai"
          ? "AI Filmregisseur · Storyboard Architect · Motion & DaVinci Kleurspecialist"
          : `Regisseur · DoP / Cameraman · Geluid · Postproductie (€75–110/uur of €550–800/dag)`;

        if (videoType === "rescue") {
          checklist.push("Directe inzet van stand-by cameraman in Amsterdam, RAI en de Randstad");
          checklist.push("24-uurs redding van vastgelopen of onscherp ruw beeldmateriaal tot strak verhaal");
          checklist.push("Audio-ruisonderdrukking, kleurmatching en stabilisatie");
          checklist.push("Snelle digitale oplevering via Frame.io / WeTransfer in 16:9 en 9:16");
        } else if (videoType === "ai") {
          checklist.push("Commercieel script & consistent multi-frame AI storyboard ontwerp");
          checklist.push("Karakter-, product- en voertuigcontinuïteit over alle 15–60s scènes");
          checklist.push("Sound design, muzieklicentie & DaVinci Resolve kleurbewerking");
          checklist.push("Inclusief 2 revisierondes plus 16:9 & 9:16 social media-formaten");
        } else {
          checklist.push(`${shootingDays} Draaidag(en) op locatie (${videoType === "commercial" ? "1–3 verticale edits 15–60s" : videoType === "event" ? "60–90s Aftermovie + social clips" : videoType === "documentary" ? "Script + dual-cam 2–3 min bedrijfsfilm" : "Volledige uitzending + 3–5 short clips"})`);
          checklist.push("Inclusief 2 revisierondes, commerciële muzieklicentie & levering binnen 7 werkdagen");
          checklist.push("Geen reiskosten binnen Amsterdam Ring A10 (€0,23–€0,35/km daarbuiten)");
          checklist.push(needCinemaGear ? "ARRI / RED bioscoopcamerasysteem met prime lenzen" : "Full-frame camera met basis belichting & professionele audio");
          if (needDrone) checklist.push("EASA gecertificeerde commerciële drone-opnamen met vergunningen");
          if (needColorGrading) checklist.push("DaVinci Resolve kleurcorrectie & gemasterde audio mix");
        }
      } else {
        tierTitle = videoType === "commercial" 
          ? "社媒与商业短视频 (Reels / TikTok / 广告短片)" 
          : videoType === "documentary" 
          ? "企业宣传片与人物访谈 (Corporate / Testimonial)" 
          : videoType === "event" 
          ? "活动与会议跟拍 (Event Aftermovie)" 
          : videoType === "ai"
          ? "AI 商业视频与视觉概念大片 (赛车 / 节日创意 / 品牌短片)"
          : videoType === "rescue"
          ? "24 小时影视急救方案（临时活动救火派人 / 问题素材抢救成片）"
          : "视频播客与系列内容 (Video Podcast / Retainer)";

        const startingPrice = videoType === "commercial"
          ? "参考起步 €850 – €1,500+ (不含 21% BTW)"
          : videoType === "event"
          ? "参考起步 €950 – €1,800+ (不含 21% BTW)"
          : videoType === "documentary"
          ? "参考起步 €1,800 – €3,500+ (不含 21% BTW)"
          : videoType === "ai"
          ? "参考起步 €850 – €1,800+ (不含 21% BTW · 3–5 天极速交付)"
          : videoType === "rescue"
          ? "常规 2 倍加急：临时派人 €1,000+/半天 · 素材抢救 €1,100+ (不含 BTW)"
          : "参考起步 €1,500 – €2,500+ / 场 (不含 21% BTW)";

        complexityBadge = startingPrice;
        tierDescription = videoType === "rescue"
          ? "专为临时救火打造：应对活动缺摄影师/爽约当天补位，或接管偏色、噪点重、节奏乱剪不出来的素材，24 小时内抢救成可发布成品。"
          : videoType === "ai"
          ? "导演级全流程 AI 商业视频制片：无需封路、跨国转场或高昂特效成本，3–5 天内交付质感统一的赛车广告、节日主题大片或产品概念片。"
          : `含前期沟通、现场实拍（${shootingDays} 天）与基础成片剪辑。纯拍摄基准：半天(4h内) €500–€750 / 全天(8h内) €850–€1,300（不含 21% BTW）。`;
        timelineText = videoType === "rescue"
          ? "12–24 小时极速急救交付"
          : videoType === "ai"
          ? "3–5 个工作日 AI 商业成片交付"
          : "标准项目 7 个工作日内交付（复杂商业大片 2–3 周）";
        crewText = videoType === "rescue"
          ? "阿姆斯特丹机动摄影师 · 资深救火剪辑师 · 音频降噪与达芬奇调色师"
          : videoType === "ai"
          ? "AI 商业导演 · 视觉分镜架构师 · 动态合成与达芬奇调色总监"
          : `导演 · 资深摄影指导 (DoP) · 灯光收音 · 后期 (€75–110/小时 或 €550–800/天)`;

        if (videoType === "rescue") {
          checklist.push("阿姆斯特丹、RAI 展馆及全荷当天 / 次日紧急摄影师携带全套器材到场顶岗");
          checklist.push("问题素材 24 小时抢救剪辑：重构逻辑结构、画面防抖与多机位色彩统一");
          checklist.push("现场人声降噪修复、商用音乐重新踩点与字幕包装");
          checklist.push("Frame.io / WeTransfer 极速云端交付 16:9 横屏与 9:16 竖屏成片");
        } else if (videoType === "ai") {
          checklist.push("商业创意策划与多镜头高度统一的 AI 分镜设计（人物 / 车辆 / 场景锁定）");
          checklist.push("15–60 秒电影级 AI 商业视频生成、动态镜头运动控制与特效合成");
          checklist.push("专业声效设计、正版配乐剪辑、DaVinci Resolve 调色与品牌文字定版");
          checklist.push("包含 2 轮免费精修修改，交付 16:9 横版母带与 9:16 竖版社媒版本");
        } else {
          checklist.push(`${shootingDays} 天 现场双语摄制（${videoType === "commercial" ? "交付 1–3 条 15–60 秒竖屏成片" : videoType === "event" ? "交付 1 条 60–90 秒 Aftermovie 及社媒切片" : videoType === "documentary" ? "含脚本分镜、双机位采访，交付 2–3 分钟品牌片" : "含完整长视频剪辑 + 3–5 条短视频高光切片"}）`);
          checklist.push("默认包含：2 轮免费修改、商用音乐版权及 7 个工作日内交付");
          checklist.push("交通边界：阿姆斯特丹市区及 Ring A10 环线内免交通费，超出按 €0.23–€0.35/公里收取");
          checklist.push(needCinemaGear ? "RED / ARRI 电影机系统 + 电影定焦镜头组" : "全画幅摄影机、基础灯光与专业收音设备");
          if (needDrone) checklist.push("欧洲民航合规无人机航拍执飞许可与专业航拍摄影师");
          if (needColorGrading) checklist.push("DaVinci Resolve 达芬奇调色与正版配乐母带混音");
        }
      }

    } else if (category === "wedding") {
      if (lang === "en") {
        tierTitle = weddingPackage === "elopement"
          ? "Intimate Amsterdam Elopement & Canal Stroll"
          : weddingPackage === "full_day"
          ? "Full-Day European Wedding Cinema Film"
          : "Multi-Day European Destination Film & Photo";

        complexityBadge = weddingPackage === "multi_day" ? "Destination Flagship" : "Editorial Cinema Tier";
        tierDescription = "Timeless narrative storytelling capturing natural emotions across historical Dutch landmarks and Europe's iconic sceneries.";
        timelineText = weddingPackage === "elopement" ? "3 - 4 Weeks" : weddingPackage === "full_day" ? "4 - 6 Weeks" : "5 - 7 Weeks";
        crewText = "Lead Wedding Cinematographer · Master Photographer · Aerial Operator";

        if (weddingPackage === "elopement") {
          checklist.push("Curated Amsterdam canal ring & hidden garden bespoke route");
          checklist.push("4K Highlight Film (3-5 min) + 60+ fully retouched editorial photographs");
        } else if (weddingPackage === "full_day") {
          checklist.push("Full 10-12 hour dual-operator coverage (Lead Photographer + Filmmaker)");
          checklist.push("Cinematic Feature Film (15-20 min) + Teaser Trailer (2-3 min) + Complete color gallery");
        } else {
          checklist.push("Two-day multi-destination journey (Amsterdam, windmills, castle or Paris/Swiss Alps)");
          checklist.push("4-operator production team + comprehensive drone recording + express teaser delivery");
        }
        if (needDroneWedding) checklist.push("EASA certified aerial panorama of castles & waterways");
        if (needFilmPhotography) checklist.push("Kodak Portra medium format analog film rolls & laboratory optical scans");
      } else if (lang === "nl") {
        tierTitle = weddingPackage === "elopement"
          ? "Intieme Amsterdam Grachten Elopement"
          : weddingPackage === "full_day"
          ? "Volledige Dag Europese Bruiloftsfilm"
          : "Meerdaagse Europese Bestemmingstour";

        complexityBadge = weddingPackage === "multi_day" ? "Bestemming Vlaggenschip" : "Redactioneel Bioscoopniveau";
        tierDescription = "Tijdloze visuele verhalen die pure emoties vastleggen langs historische Nederlandse monumenten en Europese landschappen.";
        timelineText = weddingPackage === "elopement" ? "3 - 4 Weken" : weddingPackage === "full_day" ? "4 - 6 Weken" : "5 - 7 Weken";
        crewText = "Hoofd Bruidsfilmer · Master Fotograaf · Drone Operator";

        if (weddingPackage === "elopement") {
          checklist.push("Exclusieve route langs Amsterdamse grachten en hofjes");
          checklist.push("4K Highlight Film (3-5 min) + 60+ professioneel geretoucheerde foto's");
        } else if (weddingPackage === "full_day") {
          checklist.push("10-12 uur volledige dekking met dubbele operators (Fotograaf + Filmer)");
          checklist.push("Cinematic Speelfilm (15-20 min) + Teaser (2-3 min) + Volledige galerij");
        } else {
          checklist.push("Tweedagse bestemmingsreis (Amsterdam, molens, kasteel of Parijs/Alpen)");
          checklist.push("4-persoons productieteam + drone-opnamen + spoedteaser");
        }
        if (needDroneWedding) checklist.push("EASA gecertificeerde luchtpanorama's van kastelen en grachten");
        if (needFilmPhotography) checklist.push("Kodak Portra middenformaat analoge film & laboratoriumscans");
      } else {
        tierTitle = weddingPackage === "elopement"
          ? "双人私密漫步旅拍微电影 (Elopement)"
          : weddingPackage === "full_day"
          ? "全天定制欧陆婚礼电影 (Full Day)"
          : "跨国两日尊享旅拍微电影 (Multi-Day)";

        complexityBadge = weddingPackage === "multi_day" ? "跨国旗舰尊享级" : "电影级定制人文典藏";
        tierDescription = "光影交织的人文纪实叙事，阿姆斯特丹运河、欧洲古典城堡与自然风光真实情绪记录。";
        timelineText = weddingPackage === "elopement" ? "3 - 4 周" : weddingPackage === "full_day" ? "4 - 6 周" : "5 - 7 周";
        crewText = "主创电影摄像师 · 资深人文摄影师 · 航拍飞手";

        if (weddingPackage === "elopement") {
          checklist.push("半天/全天 阿姆斯特丹经典运河与老城街景专属定制路线");
          checklist.push("4K 电影级精修微电影 (3-5分钟) + 精修照片 60+ 张");
        } else if (weddingPackage === "full_day") {
          checklist.push("全天 10-12 小时双机位 (主创摄影师 + 电影摄像师) 深度记录");
          checklist.push("电影长片剪辑 (15-20分钟) + 预告片 (2-3分钟) + 全套调色底片云端交付");
        } else {
          checklist.push("两日跨城深度记录 (阿姆斯特丹 + 荷兰城堡/巴黎/瑞士雪山)");
          checklist.push("四机位影视团队 + 无人机全景航拍 + 预告片加急交付");
        }
        if (needDroneWedding) checklist.push("欧洲民航认证无人机全景航拍记录古堡与大远景");
        if (needFilmPhotography) checklist.push("柯达中画幅人文胶片 (Kodak Portra) 经典人文拍摄与专业冲扫");
      }

    } else {
      // software
      if (lang === "en") {
        tierTitle = softwareScope === "mvp"
          ? "Agile MVP & Rapid Prototype Sprint"
          : softwareScope === "full_custom"
          ? "Enterprise Custom Web & Backend Platform"
          : "Cloud-Native Architecture Modernization";

        complexityBadge = softwareScale === "enterprise" ? "Enterprise SLA Tier" : "Agile Engineering Tier";
        tierDescription = "Engineered on modern TypeScript, React, Next.js, and cloud-native architecture with GDPR compliance built-in.";
        timelineText = softwareScope === "mvp" ? "3 - 5 Weeks" : softwareScope === "full_custom" ? "6 - 10 Weeks" : "4 - 7 Weeks";
        crewText = "Lead Full-Stack Architect · UI/UX Designer · DevOps Engineer";

        if (softwareScope === "mvp") {
          checklist.push("Modern React/Next.js/Node.js responsive application architecture");
          checklist.push("Cloud deployment (GCP / AWS / Vercel) with CI/CD automation");
        } else if (softwareScope === "full_custom") {
          checklist.push("Full-stack engineering, scalable database schemas & multi-role RBAC");
          checklist.push("GDPR compliance hardening, audit logs & automated testing suite");
        } else {
          checklist.push("Containerization (Docker / K8s), zero-downtime data migration & observability");
        }
        if (softwareScale === "enterprise") {
          checklist.push("Enterprise High-Availability SLA architecture & 12-month maintenance retainer");
        }
      } else if (lang === "nl") {
        tierTitle = softwareScope === "mvp"
          ? "Agile MVP & Snelle Prototype Sprint"
          : softwareScope === "full_custom"
          ? "Enterprise Maatwerk Web & Backend Platform"
          : "Cloud-Native Architectuur Modernisering";

        complexityBadge = softwareScale === "enterprise" ? "Enterprise SLA Niveau" : "Agile Engineering Niveau";
        tierDescription = "Ontwikkeld in modern TypeScript, React, Next.js en cloud-native architecturen met ingebouwde AVG/GDPR-naleving.";
        timelineText = softwareScope === "mvp" ? "3 - 5 Weken" : softwareScope === "full_custom" ? "6 - 10 Weken" : "4 - 7 Weken";
        crewText = "Lead Full-Stack Architect · UI/UX Designer · DevOps Engineer";

        if (softwareScope === "mvp") {
          checklist.push("Moderne React/Next.js/Node.js responsieve applicatie-architectuur");
          checklist.push("Cloud deployment (GCP / AWS / Vercel) met geautomatiseerde CI/CD");
        } else if (softwareScope === "full_custom") {
          checklist.push("Full-stack engineering, schaalbare database & multi-rol RBAC autorisatie");
          checklist.push("AVG/GDPR privacy-beveiliging, audit logs & geautomatiseerde testsuite");
        } else {
          checklist.push("Containerisatie (Docker / K8s), datamigratie zonder downtime & monitoring");
        }
        if (softwareScale === "enterprise") {
          checklist.push("Enterprise High-Availability SLA & 12 maanden onderhoudscontract");
        }
      } else {
        tierTitle = softwareScope === "mvp"
          ? "核心原型与 MVP 敏捷极速验证"
          : softwareScope === "full_custom"
          ? "企业级全功能定制数字化中台系统"
          : "云原生与微服务架构升级改造";

        complexityBadge = softwareScale === "enterprise" ? "企业级高可用 SLA" : "敏捷工程级交付";
        tierDescription = "基于现代化 React, Next.js, Node.js 及云原生高可靠体系，原生符合欧洲 GDPR 数据合规要求。";
        timelineText = softwareScope === "mvp" ? "3 - 5 周" : softwareScope === "full_custom" ? "6 - 10 周" : "4 - 7 周";
        crewText = "全栈架构师 · UI/UX 设计师 · DevOps 云计算工程师";

        if (softwareScope === "mvp") {
          checklist.push("现代化 React/Next.js/Node.js 极速原型开发与响应式交互系统");
          checklist.push("云端部署 (GCP / AWS / Vercel) 与自动化 CI/CD 流水线");
        } else if (softwareScope === "full_custom") {
          checklist.push("前后端完整工程体系、高并发数据库架构设计与多角色 RBAC 权限系统");
          checklist.push("欧盟 GDPR 数据隐私安全加固、操作审计日志与自动化测试套件");
        } else {
          checklist.push("容器化改造 (Docker / K8s)、平滑无停机数据迁移与全链路监控系统");
        }
        if (softwareScale === "enterprise") {
          checklist.push("企业级高可用 SLA 架构设计与 12 个月技术维保支持保障");
        }
      }
    }

    return {
      tierTitle,
      complexityBadge,
      tierDescription,
      timelineText,
      crewText,
      checklist
    };
  }, [
    category,
    lang,
    entityType,
    needAddress,
    needVisa,
    needEpr,
    consultingUrgency,
    videoType,
    shootingDays,
    needCinemaGear,
    needDrone,
    needColorGrading,
    weddingPackage,
    weddingLocation,
    needDroneWedding,
    needFilmPhotography,
    softwareScope,
    softwareScale
  ]);

  // Multilingual Brief text generation with transparent starting price anchors
  const summaryBrief = useMemo(() => {
    if (lang === "en") {
      return `【YEAH Agency Amsterdam · Project Scope & Rate Reference】
Practice Domain: ${category.toUpperCase()} - ${calculation.tierTitle}
Starting Price Reference: ${calculation.complexityBadge}
Estimated Turnaround: ${calculation.timelineText}
Team & Resource Allocation: ${calculation.crewText}

Key Deliverables & Specifications:
${calculation.checklist.map((c, i) => `${i + 1}. ${c}`).join("\n")}

Client Action: Request itemized quote / Schedule introductory discussion
Source: YEAH Agency Amsterdam (yeah-amsterdam.nl)`;
    } else if (lang === "nl") {
      return `【YEAH Agency Amsterdam · Project Scope & Tariefindicatie】
Domein: ${category.toUpperCase()} - ${calculation.tierTitle}
Vanaf-prijsindicatie: ${calculation.complexityBadge}
Geschatte Doorlooptijd: ${calculation.timelineText}
Team- & Middelenallocatie: ${calculation.crewText}

Kernopleveringen & Specificaties:
${calculation.checklist.map((c, i) => `${i + 1}. ${c}`).join("\n")}

Klantvraag: Offerte op maat aanvragen / Kennismakingsgesprek inplannen
Bron: YEAH Agency Amsterdam (yeah-amsterdam.nl)`;
    } else {
      return `【YEAH Agency Amsterdam 业务需求与参考起步价简报】
业务领域: ${category.toUpperCase()} - ${calculation.tierTitle}
参考起步价区间: ${calculation.complexityBadge}
预估交付/办理周期: ${calculation.timelineText}
团队与资源配置: ${calculation.crewText}

包含核心交付与保障条款:
${calculation.checklist.map((c, i) => `${i + 1}. ${c}`).join("\n")}

客户意向: 获取明细报价单 / 预约前期沟通
来源: YEAH Agency Amsterdam (yeah-amsterdam.nl)`;
    }
  }, [calculation, category, lang]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(summaryBrief);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCopyWechat = () => {
    navigator.clipboard?.writeText("yyx9534");
    setWechatCopied(true);
    setTimeout(() => setWechatCopied(false), 2500);
    trackSiteEvent("WeChat Copy", { source: "estimator_modal", category });
  };

  const subjectText = lang === "en" 
    ? `[Project Inquiry] ${calculation.tierTitle}` 
    : lang === "nl" 
    ? `[Projectaanvraag] ${calculation.tierTitle}` 
    : `[业务咨询意向] ${calculation.tierTitle}`;

  const whatsappBriefUrl = `https://wa.me/31613939949?text=${encodeURIComponent(summaryBrief)}`;
  const mailtoBriefUrl = `mailto:info@yeah-amsterdam.nl?subject=${encodeURIComponent(
    subjectText
  )}&body=${encodeURIComponent(`Reply Contact: ${quickContact || "Not provided"}\n\n${summaryBrief}`)}`;

  const handleSendOnline = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickContact.trim()) return;
    setSendingStatus("sending");
    try {
      const res = await submitInquiryOnline({
        practice: `${category} · ${calculation.tierTitle}`,
        subject: subjectText,
        name: "Estimator Inquiry",
        contact: quickContact,
        message: summaryBrief,
        source: typeof window !== "undefined" ? `${window.location.href}#estimator` : "yeah-amsterdam.nl#estimator",
      });
      trackSiteEvent("Estimator Submitted", { category, tier: calculation.tierTitle, provider: res.provider });
      setSendingStatus("sent");
    } catch {
      setSendingStatus("error");
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#141413]/45 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-4xl bg-[#F6F4EF] border border-[#141413]/15 rounded-xl shadow-2xl overflow-hidden z-10 my-8 flex flex-col max-h-[90vh] text-[#141413]"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-[#141413]/10 flex items-center justify-between bg-white">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded bg-[#D94E28]/10 text-[#D94E28]">
                <Calculator size={18} />
              </div>
              <div>
                <h3 className="font-serif text-lg tracking-wide text-[#141413]">
                  {t.modalTitle}
                </h3>
                <p className="text-xs font-mono text-[#141413]/55">
                  {t.modalSubtitle}
                </p>
              </div>
            </div>

            {/* Language Switcher + Close */}
            <div className="flex items-center gap-3">
              {/* Multilingual Selector */}
              <div className="flex items-center bg-[#ECE8DF] border border-[#141413]/12 rounded-lg p-0.5 text-xs font-mono">
                <div className="px-1.5 py-0.5 text-[#141413]/55 flex items-center gap-1">
                  <Globe size={11} />
                </div>
                {(["en", "nl", "zh"] as EstimatorLanguage[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={`px-2 py-0.5 rounded transition-all text-[11px] font-medium cursor-pointer ${
                      lang === l 
                        ? "bg-[#141413] text-[#F6F4EF] font-semibold shadow-sm" 
                        : "text-[#141413]/65 hover:text-[#141413] hover:bg-white/60"
                    }`}
                  >
                    {l === "en" ? "EN" : l === "nl" ? "NL" : "中文"}
                  </button>
                ))}
              </div>

              <button 
                onClick={onClose}
                className="p-1.5 text-[#141413]/50 hover:text-[#141413] rounded-lg hover:bg-[#ECE8DF] transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Category Header Scoped Strictly to Active Realm */}
          <div className="flex border-b border-[#141413]/10 bg-[#ECE8DF]/50 overflow-x-auto text-xs font-mono">
            {[
              { id: "video", label: t.tabs.video, icon: Video },
              { id: "wedding", label: t.tabs.wedding, icon: Camera },
              { id: "consulting", label: t.tabs.consulting, icon: Building2 },
              { id: "software", label: t.tabs.software, icon: Code2 }
            ]
              .filter((tab) => tab.id === realmCategory)
              .map((tab) => {
                const Icon = tab.icon;
                return (
                  <div
                    key={tab.id}
                    className="flex-1 py-3 px-6 flex items-center justify-center gap-2 border-b-2 border-[#D94E28] text-[#141413] bg-[#F6F4EF] font-semibold whitespace-nowrap"
                  >
                    <Icon size={14} className="text-[#D94E28]" />
                    <span>{tab.label}</span>
                  </div>
                );
              })}
          </div>

          {/* Modal Body: Two Column Layout */}
          <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#141413]/10">
            
            {/* Left Controls Column */}
            <div className="lg:col-span-7 p-6 space-y-6">
              
              {/* Consulting Config */}
              {category === "consulting" && (
                <div className="space-y-5">
                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-[#141413]/75 block mb-2">
                      {t.consulting.entityTypeTitle}
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: "branch", label: t.consulting.branchLabel, sub: t.consulting.branchSub },
                        { id: "bv", label: t.consulting.bvLabel, sub: t.consulting.bvSub },
                        { id: "liaison", label: t.consulting.liaisonLabel, sub: t.consulting.liaisonSub },
                      ].map(item => (
                        <button
                          key={item.id}
                          onClick={() => setEntityType(item.id as any)}
                          className={`p-3 rounded text-left border transition-all cursor-pointer ${
                            entityType === item.id 
                              ? "border-[#D94E28] bg-white text-[#141413] shadow-sm" 
                              : "border-[#141413]/12 bg-white/50 text-[#141413]/70 hover:border-[#141413]/30"
                          }`}
                        >
                          <div className="text-sm font-medium">{item.label}</div>
                          <div className="text-[10px] text-[#141413]/55 font-mono mt-0.5 leading-snug">{item.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#141413]/75 block">
                      {t.consulting.modulesTitle}
                    </label>
                    
                    <label className="flex items-center justify-between p-3 rounded border border-[#141413]/12 bg-white cursor-pointer hover:border-[#D94E28]/50 transition-colors">
                      <div>
                        <div className="text-sm text-[#141413] font-medium">{t.consulting.addressLabel}</div>
                        <div className="text-xs text-[#141413]/60">{t.consulting.addressSub}</div>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={needAddress} 
                        onChange={e => setNeedAddress(e.target.checked)}
                        className="w-4 h-4 accent-[#D94E28] cursor-pointer"
                      />
                    </label>

                    <label className="flex items-center justify-between p-3 rounded border border-[#141413]/12 bg-white cursor-pointer hover:border-[#D94E28]/50 transition-colors">
                      <div>
                        <div className="text-sm text-[#141413] font-medium">{t.consulting.visaLabel}</div>
                        <div className="text-xs text-[#141413]/60">{t.consulting.visaSub}</div>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={needVisa} 
                        onChange={e => setNeedVisa(e.target.checked)}
                        className="w-4 h-4 accent-[#D94E28] cursor-pointer"
                      />
                    </label>

                    <label className="flex items-center justify-between p-3 rounded border border-[#141413]/12 bg-white cursor-pointer hover:border-[#D94E28]/50 transition-colors">
                      <div>
                        <div className="text-sm text-[#141413] font-medium">{t.consulting.eprLabel}</div>
                        <div className="text-xs text-[#141413]/60">{t.consulting.eprSub}</div>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={needEpr} 
                        onChange={e => setNeedEpr(e.target.checked)}
                        className="w-4 h-4 accent-[#D94E28] cursor-pointer"
                      />
                    </label>
                  </div>

                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-[#141413]/75 block mb-2">
                      {t.consulting.urgencyTitle}
                    </label>
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                      <button
                        onClick={() => setConsultingUrgency("standard")}
                        className={`p-2.5 rounded border text-left cursor-pointer transition-colors ${
                          consultingUrgency === "standard" 
                            ? "border-[#D94E28] bg-white text-[#141413] font-semibold shadow-sm" 
                            : "border-[#141413]/12 bg-white/50 text-[#141413]/65 hover:border-[#141413]/30"
                        }`}
                      >
                        {t.consulting.urgencyStandard}
                      </button>
                      <button
                        onClick={() => setConsultingUrgency("urgent")}
                        className={`p-2.5 rounded border text-left cursor-pointer transition-colors ${
                          consultingUrgency === "urgent" 
                            ? "border-[#D94E28] bg-white text-[#141413] font-semibold shadow-sm" 
                            : "border-[#141413]/12 bg-white/50 text-[#141413]/65 hover:border-[#141413]/30"
                        }`}
                      >
                        {t.consulting.urgencyUrgent}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Video Config */}
              {category === "video" && (
                <div className="space-y-5">
                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-[#141413]/75 block mb-2">
                      {t.video.typeTitle}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {[
                        { id: "commercial", label: t.video.commercialLabel, sub: t.video.commercialSub },
                        { id: "documentary", label: t.video.documentaryLabel, sub: t.video.documentarySub },
                        { id: "event", label: t.video.eventLabel, sub: t.video.eventSub },
                        { id: "interview", label: t.video.interviewLabel, sub: t.video.interviewSub },
                        { id: "ai", label: t.video.aiLabel, sub: t.video.aiSub },
                        { id: "rescue", label: t.video.rescueLabel, sub: t.video.rescueSub },
                      ].map(item => (
                        <button
                          key={item.id}
                          onClick={() => setVideoType(item.id as any)}
                          className={`p-3 rounded text-left border transition-all cursor-pointer ${
                            videoType === item.id 
                              ? "border-[#D94E28] bg-white text-[#141413] shadow-sm" 
                              : item.id === "rescue"
                              ? "border-[#D94E28]/35 bg-[#D94E28]/5 text-[#141413] hover:border-[#D94E28]"
                              : "border-[#141413]/12 bg-white/50 text-[#141413]/70 hover:border-[#141413]/30"
                          }`}
                        >
                          <div className="text-sm font-medium">{item.label}</div>
                          <div className="text-[10px] text-[#141413]/55 font-mono mt-0.5 leading-snug">{item.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-xs font-mono uppercase tracking-wider text-[#141413]/75">
                        {t.video.daysTitle}
                      </label>
                      <span className="text-xs font-mono text-[#D94E28] font-medium">
                        {shootingDays} {t.video.dayUnit}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      {[1, 2, 3, 5].map(days => (
                        <button
                          key={days}
                          onClick={() => setShootingDays(days)}
                          className={`flex-1 py-2 rounded text-xs font-mono border transition-all cursor-pointer ${
                            shootingDays === days 
                              ? "border-[#D94E28] bg-white text-[#141413] font-semibold shadow-sm" 
                              : "border-[#141413]/12 bg-white/50 text-[#141413]/65 hover:border-[#141413]/30"
                          }`}
                        >
                          {days} {lang === "en" ? "Day" : lang === "nl" ? "Dag" : "天"}{days > 1 && lang === "en" ? "s" : ""}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#141413]/75 block">
                      {t.video.addonsTitle}
                    </label>

                    <label className="flex items-center justify-between p-3 rounded border border-[#141413]/12 bg-white cursor-pointer hover:border-[#D94E28]/50 transition-colors">
                      <div>
                        <div className="text-sm text-[#141413] font-medium">{t.video.cinemaGearLabel}</div>
                        <div className="text-xs text-[#141413]/60">{t.video.cinemaGearSub}</div>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={needCinemaGear} 
                        onChange={e => setNeedCinemaGear(e.target.checked)}
                        className="w-4 h-4 accent-[#D94E28] cursor-pointer"
                      />
                    </label>

                    <label className="flex items-center justify-between p-3 rounded border border-[#141413]/12 bg-white cursor-pointer hover:border-[#D94E28]/50 transition-colors">
                      <div>
                        <div className="text-sm text-[#141413] font-medium">{t.video.droneLabel}</div>
                        <div className="text-xs text-[#141413]/60">{t.video.droneSub}</div>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={needDrone} 
                        onChange={e => setNeedDrone(e.target.checked)}
                        className="w-4 h-4 accent-[#D94E28] cursor-pointer"
                      />
                    </label>

                    <label className="flex items-center justify-between p-3 rounded border border-[#141413]/12 bg-white cursor-pointer hover:border-[#D94E28]/50 transition-colors">
                      <div>
                        <div className="text-sm text-[#141413] font-medium">{t.video.colorGradingLabel}</div>
                        <div className="text-xs text-[#141413]/60">{t.video.colorGradingSub}</div>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={needColorGrading} 
                        onChange={e => setNeedColorGrading(e.target.checked)}
                        className="w-4 h-4 accent-[#D94E28] cursor-pointer"
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* Wedding Config */}
              {category === "wedding" && (
                <div className="space-y-5">
                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-[#141413]/75 block mb-2">
                      {t.wedding.packageTitle}
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: "elopement", label: t.wedding.elopementLabel, sub: t.wedding.elopementSub },
                        { id: "full_day", label: t.wedding.fullDayLabel, sub: t.wedding.fullDaySub },
                        { id: "multi_day", label: t.wedding.multiDayLabel, sub: t.wedding.multiDaySub },
                      ].map(item => (
                        <button
                          key={item.id}
                          onClick={() => setWeddingPackage(item.id as any)}
                          className={`p-3 rounded text-left border transition-all cursor-pointer ${
                            weddingPackage === item.id 
                              ? "border-[#D94E28] bg-white text-[#141413] shadow-sm" 
                              : "border-[#141413]/12 bg-white/50 text-[#141413]/70 hover:border-[#141413]/30"
                          }`}
                        >
                          <div className="text-sm font-medium">{item.label}</div>
                          <div className="text-[10px] text-[#141413]/55 font-mono mt-0.5 leading-snug">{item.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-[#141413]/75 block mb-2">
                      {t.wedding.locationTitle}
                    </label>
                    <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                      {[
                        { id: "amsterdam", label: t.wedding.locAmsterdam },
                        { id: "netherlands", label: t.wedding.locNetherlands },
                        { id: "europe", label: t.wedding.locEurope },
                      ].map(loc => (
                        <button
                          key={loc.id}
                          onClick={() => setWeddingLocation(loc.id as any)}
                          className={`p-2.5 rounded border text-left cursor-pointer transition-colors ${
                            weddingLocation === loc.id 
                              ? "border-[#D94E28] bg-white text-[#141413] font-semibold shadow-sm" 
                              : "border-[#141413]/12 bg-white/50 text-[#141413]/65 hover:border-[#141413]/30"
                          }`}
                        >
                          {loc.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#141413]/75 block">
                      {t.wedding.addonsTitle}
                    </label>

                    <label className="flex items-center justify-between p-3 rounded border border-[#141413]/12 bg-white cursor-pointer hover:border-[#D94E28]/50 transition-colors">
                      <div>
                        <div className="text-sm text-[#141413] font-medium">{t.wedding.droneWeddingLabel}</div>
                        <div className="text-xs text-[#141413]/60">{t.wedding.droneWeddingSub}</div>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={needDroneWedding} 
                        onChange={e => setNeedDroneWedding(e.target.checked)}
                        className="w-4 h-4 accent-[#D94E28] cursor-pointer"
                      />
                    </label>

                    <label className="flex items-center justify-between p-3 rounded border border-[#141413]/12 bg-white cursor-pointer hover:border-[#D94E28]/50 transition-colors">
                      <div>
                        <div className="text-sm text-[#141413] font-medium">{t.wedding.filmPhotoLabel}</div>
                        <div className="text-xs text-[#141413]/60">{t.wedding.filmPhotoSub}</div>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={needFilmPhotography} 
                        onChange={e => setNeedFilmPhotography(e.target.checked)}
                        className="w-4 h-4 accent-[#D94E28] cursor-pointer"
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* Software Config */}
              {category === "software" && (
                <div className="space-y-5">
                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-[#141413]/75 block mb-2">
                      {t.software.scopeTitle}
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: "mvp", label: t.software.mvpLabel, sub: t.software.mvpSub },
                        { id: "full_custom", label: t.software.fullCustomLabel, sub: t.software.fullCustomSub },
                        { id: "cloud_migration", label: t.software.migrationLabel, sub: t.software.migrationSub },
                      ].map(item => (
                        <button
                          key={item.id}
                          onClick={() => setSoftwareScope(item.id as any)}
                          className={`p-3 rounded text-left border transition-all cursor-pointer ${
                            softwareScope === item.id 
                              ? "border-[#D94E28] bg-white text-[#141413] shadow-sm" 
                              : "border-[#141413]/12 bg-white/50 text-[#141413]/70 hover:border-[#141413]/30"
                          }`}
                        >
                          <div className="text-sm font-medium">{item.label}</div>
                          <div className="text-[10px] text-[#141413]/55 font-mono mt-0.5 leading-snug">{item.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-[#141413]/75 block mb-2">
                      {t.software.scaleTitle}
                    </label>
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                      <button
                        onClick={() => setSoftwareScale("smb")}
                        className={`p-3 rounded border text-left cursor-pointer transition-colors ${
                          softwareScale === "smb" 
                            ? "border-[#D94E28] bg-white text-[#141413] font-semibold shadow-sm" 
                            : "border-[#141413]/12 bg-white/50 text-[#141413]/65 hover:border-[#141413]/30"
                        }`}
                      >
                        {t.software.smbLabel}
                      </button>
                      <button
                        onClick={() => setSoftwareScale("enterprise")}
                        className={`p-3 rounded border text-left cursor-pointer transition-colors ${
                          softwareScale === "enterprise" 
                            ? "border-[#D94E28] bg-white text-[#141413] font-semibold shadow-sm" 
                            : "border-[#141413]/12 bg-white/50 text-[#141413]/65 hover:border-[#141413]/30"
                        }`}
                      >
                        {t.software.enterpriseLabel}
                      </button>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Right Result Column: Scope & Transparent Benchmark Display */}
            <div className="lg:col-span-5 p-6 bg-white flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] block mb-1">
                    {t.scopeTierLabel}
                  </span>
                  <h4 className="font-serif text-lg text-[#141413]">
                    {calculation.tierTitle}
                  </h4>
                </div>

                {/* Scope & Starting Rate Card */}
                <div className="p-4 rounded-lg bg-[#F6F4EF] border border-[#D94E28]/30 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#D94E28] font-semibold flex items-center gap-1.5">
                      <Sparkles size={13} />
                      {category === "video" ? t.startingRateLabel : t.scopeTierLabel}
                    </span>
                    {category !== "video" && (
                      <span className="text-[10px] font-mono text-[#141413] font-medium">
                        {calculation.complexityBadge}
                      </span>
                    )}
                  </div>
                  {category === "video" && (
                    <div className="font-serif text-base sm:text-lg text-[#141413] font-medium leading-snug">
                      {calculation.complexityBadge}
                    </div>
                  )}
                  <p className="text-xs text-[#141413]/75 leading-relaxed">
                    {calculation.tierDescription}
                  </p>
                  <div className="pt-2 border-t border-[#141413]/10 flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-[#141413]/55">{t.pricingModelLabel}:</span>
                    <span className="text-[#141413] font-medium text-right">
                      {t.itemizedQuoteNote}
                    </span>
                  </div>
                </div>

                {/* Turnaround Timeline */}
                <div className="flex items-center gap-3 p-3 rounded-lg bg-[#F6F4EF] border border-[#141413]/10">
                  <Clock size={16} className="text-[#D94E28] flex-shrink-0" />
                  <div className="text-xs font-mono">
                    <span className="text-[#141413]/60">{t.estimatedTimelineLabel}: </span>
                    <span className="text-[#141413] font-semibold tabular-nums">{calculation.timelineText}</span>
                  </div>
                </div>

                {/* Resource Allocation */}
                <div className="p-3 rounded-lg bg-[#F6F4EF] border border-[#141413]/10 space-y-1">
                  <div className="text-[11px] font-mono text-[#141413]/60 flex items-center gap-1.5">
                    <Layers size={13} className="text-[#D94E28] flex-shrink-0" />
                    <span>{t.crewAllocationLabel}</span>
                  </div>
                  <div className="text-xs text-[#141413] font-mono">
                    {calculation.crewText}
                  </div>
                </div>

                {/* Deliverables Checklist */}
                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#141413]/60 block">
                    {t.deliverablesLabel} ({calculation.checklist.length} {t.itemsUnit})
                  </span>
                  <ul className="space-y-2 max-h-36 overflow-y-auto pr-2 text-xs">
                    {calculation.checklist.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#141413]/85">
                        <CheckCircle2 size={13} className="text-[#D94E28] mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons (No forced mailto redirects) */}
              <div className="space-y-2.5 pt-4 border-t border-[#141413]/10">
                {/* Inline Online Brief Submit */}
                {sendingStatus === "sent" ? (
                  <div className="p-3 rounded bg-[#D94E28]/10 border border-[#D94E28]/35 text-xs text-[#141413] flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-[#D94E28] shrink-0" />
                    <span>{t.sentConfirmation}</span>
                  </div>
                ) : (
                  <form onSubmit={handleSendOnline} className="space-y-2">
                    <input
                      type="text"
                      required
                      value={quickContact}
                      onChange={(e) => setQuickContact(e.target.value)}
                      placeholder={t.contactPlaceholder}
                      className="w-full px-3 py-2 rounded text-xs font-mono bg-[#F6F4EF] border border-[#141413]/15 focus:border-[#D94E28] outline-none text-[#141413] placeholder:text-[#141413]/40"
                    />
                    <button
                      type="submit"
                      disabled={sendingStatus === "sending"}
                      className="w-full py-2.5 px-4 rounded text-xs font-mono uppercase tracking-wider bg-[#D94E28] hover:bg-[#141413] disabled:opacity-60 text-white transition-all font-medium flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {sendingStatus === "sending" ? (
                        <Loader2 size={13} className="animate-spin" />
                      ) : (
                        <Send size={13} />
                      )}
                      <span>{t.sendOnlineButton}</span>
                    </button>
                    {sendingStatus === "error" && (
                      <div className="p-2.5 rounded bg-[#D94E28]/10 border border-[#D94E28]/30 space-y-2">
                        <p className="text-[11px] text-[#D94E28] font-mono leading-relaxed">{t.sendError}</p>
                        <a
                          href={mailtoBriefUrl}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-[#141413] text-white text-[10px] font-mono uppercase tracking-wider hover:bg-[#D94E28] transition-colors"
                        >
                          <Mail size={11} />
                          <span>
                            {lang === "zh"
                              ? "用邮箱客户端发送"
                              : lang === "nl"
                              ? "Open in E-mailapp"
                              : "Open in Email App"}
                          </span>
                        </a>
                      </div>
                    )}
                  </form>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <a
                    href={mailtoBriefUrl}
                    className="py-2.5 px-3 rounded text-xs font-mono uppercase tracking-wider bg-[#141413] text-[#F6F4EF] hover:bg-[#D94E28] transition-all font-medium flex items-center justify-center gap-1.5 cursor-pointer text-center"
                  >
                    <Mail size={13} />
                    <span>{lang === "zh" ? "邮箱发送" : lang === "nl" ? "E-mail" : "Email Brief"}</span>
                  </a>

                  <a
                    href={whatsappBriefUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackSiteEvent("WhatsApp Click", { source: "estimator_modal", category })}
                    className="py-2.5 px-3 rounded text-xs font-mono uppercase tracking-wider bg-[#ECE8DF] hover:bg-[#141413] hover:text-white text-[#141413] border border-[#141413]/15 transition-all font-medium flex items-center justify-center gap-1.5 cursor-pointer text-center"
                  >
                    <MessageCircle size={13} />
                    <span>{t.whatsappButton}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyWechat}
                    className="py-2.5 px-3 rounded text-xs font-mono uppercase tracking-wider bg-white hover:bg-[#141413] hover:text-white text-[#141413] border border-[#141413]/15 transition-all flex items-center justify-center gap-1.5 cursor-pointer text-center"
                  >
                    {wechatCopied ? <Check size={13} className="text-[#D94E28]" /> : <MessageSquare size={13} />}
                    <span>{wechatCopied ? t.wechatCopiedButton : t.wechatButton}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="w-full py-2 px-4 rounded text-[11px] font-mono uppercase tracking-wider bg-white hover:bg-[#ECE8DF] text-[#141413]/75 border border-[#141413]/12 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check size={13} className="text-[#D94E28]" />
                      <span>{t.copiedButton}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>{t.copyButton}</span>
                    </>
                  )}
                </button>
                
                <div className="text-[10px] text-center font-mono text-[#141413]/55 leading-normal pt-1">
                  {t.disclaimer}
                </div>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
