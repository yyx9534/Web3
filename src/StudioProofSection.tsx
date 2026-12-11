import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Play,
  Camera,
  Mic,
  Compass,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  MessageCircle,
  ArrowUpRight,
  Film,
  Globe,
  Mail,
} from "lucide-react";
import { useLanguage } from "./i18n";
import { VIDEO_PRODUCTION_CASES, type CaseStudy } from "./videoCasesData";
import { getLocalizedCase } from "./zhContent";
import { CaseVideoPlayerModal } from "./CaseVideoPlayerModal";
import { EditorialBlock } from "./CreativeEffects";
import founderPortrait from "./assets/images/team_yixin_ye_1796319639775.jpg";

interface StudioProofSectionProps {
  onOpenContact?: (practiceId?: string, defaultSubject?: string) => void;
}

export const StudioProofSection: React.FC<StudioProofSectionProps> = ({ onOpenContact }) => {
  const { lang, t } = useLanguage();
  const [activeVideoCase, setActiveVideoCase] = useState<CaseStudy | null>(null);

  const playableCases = VIDEO_PRODUCTION_CASES.filter((c) =>
    Boolean(c.embedUrl || c.galleryImages?.length)
  ).map((c) => getLocalizedCase(c, lang));

  const clientRoster = [
    {
      brand: "Aspadz Fatbike",
      scope: t("Urban E-Mobility Commercial · Amsterdam", "阿姆斯特丹城市电动车商业广告", "E-Mobility Commercial · Amsterdam"),
      caseId: "case-aspadz-fatbike",
      format: "0:57 TVC · Vimeo",
    },
    {
      brand: "Hanshow Europe",
      scope: t("Smart Retail B2B Customer Film · Budapest", "布达佩斯智能零售 B2B 客户采访", "B2B Klantfilm · Boedapest"),
      caseId: "case-hanshow-budapest",
      format: "3:19 B2B · Vimeo",
    },
    {
      brand: "Amsterdam RAI",
      scope: t("International Trade Expo Aftermovie", "阿姆斯特丹 RAI 国际展会官方回顾", "Beurs Aftermovie · RAI"),
      caseId: "case-event-rai-amsterdam",
      format: "Expo Cut · YouTube",
    },
    {
      brand: "Ymoas Pet",
      scope: t("D2C E-Commerce Product Spot · EU", "欧洲跨境宠物产品广告短片", "D2C Productvideo · EU"),
      caseId: "case-ymoas-pet-commercial",
      format: "0:22 Ad · Vimeo",
    },
    {
      brand: "Eindhoven Ramen",
      scope: t("Hospitality & Kitchen Brand Film · Brabant", "埃因霍温日料餐饮视觉宣传片", "Horeca Merkfilm · Eindhoven"),
      caseId: "case-eindhoven-ramen",
      format: "Brand Film · YouTube",
    },
    {
      brand: "Tram Dating",
      scope: t("Original Multi-Cam Reality Series · NL", "荷兰移动有轨电车原创恋爱真人秀", "Originele Realityserie · NL"),
      caseId: "case-tram-dating",
      format: t("Active Production", "制片制作中", "In Productie"),
    },
  ];

  const verifiedProjectOutcomes = [
    {
      caseId: "case-hanshow-budapest",
      clientTag: "HANSHOW EUROPE · BUDAPEST",
      title: t(
        "Enterprise Retail Tech Proof Across Active Supermarket Aisles",
        "汉朔 Hanshow 欧洲商超实景部署 B2B 客户背书片",
        "Enterprise Retail-Tech Bewijs in Actieve Supermarkten"
      ),
      outcome: t(
        "Dispatched our lean European cinema unit to Budapest to capture clean executive interviews and macro ESL hardware demos under mixed store lighting — equipping Hanshow's EU sales team for global retail expos.",
        "跨国派遣欧洲摄制组前往匈牙利布达佩斯，在正常营业的连锁超市复杂混合光线下完成稳定高管访谈与电子价签特写，成为品牌欧洲参展与企业级客户拓展的直接背书素材。",
        "Ons Europese camerateam vloog naar Boedapest voor strakke directie-interviews en macro-opnames van digitale schaplabels tijdens reguliere winkelopening."
      ),
      deliverable: t("3:19 Master · Dual-Cam Interview + Store B-Roll", "3分19秒主片 · 双机位采访 + 门店实景", "3:19 Master · Dual-Cam Interview + Winkel B-Roll"),
    },
    {
      caseId: "case-aspadz-fatbike",
      clientTag: "ASPADZ FATBIKE · AMSTERDAM",
      title: t(
        "Dynamic Canal & Cobblestone Tracking Spot for Urban Launch",
        "Aspadz 电动胖胎车阿姆斯特丹运河街头动感广告片",
        "Dynamische Straat- & Grachtencampagne voor Stedelijke Lancering"
      ),
      outcome: t(
        "Executed high-speed gimbal tracking through busy Amsterdam bike lanes and canal bridges, paired with rhythmic commercial sound design and multi-ratio cuts built for Meta, TikTok, and retail launch screens.",
        "使用稳定器与车载追踪机位穿越阿姆斯特丹忙碌自行车道与石板运河桥，结合节奏感商业音效与多比例画面剪辑，直接支持 Meta、TikTok 与线下门店轮播。",
        "Stabiele gimbal-tracking door Amsterdamse straten en over grachtenbruggen, afgemonteerd met ritmisch sound design voor Meta, TikTok en retaildisplays."
      ),
      deliverable: t("0:57 Brand Spot · Multi-Ratio Ad Cuts", "57秒商业主片 · 16:9 + 9:16 投放切片", "0:57 Brand Spot · Multi-Ratio Social Cuts"),
    },
    {
      caseId: "case-event-rai-amsterdam",
      clientTag: "AMSTERDAM RAI · TRADE EXPO",
      title: t(
        "Same-Week Exhibition Aftermovie & Live Booth Interviews",
        "阿姆斯特丹 RAI 国际展会现场跟拍与快速回顾短片",
        "Beurs-Aftermovie & Directie-Interviews op Amsterdam RAI"
      ),
      outcome: t(
        "Navigated international convention floor traffic with a compact cinema rig and wireless directional mics to isolate crisp executive booth interviews and keynote energy for immediate post-show LinkedIn momentum.",
        "在人流密集的 RAI 国际展馆内依托轻量化电影机与无线指向麦完成清晰干练的展位采访与开幕氛围捕捉，确保展后黄金时间即刻发布 LinkedIn 传播。",
        "Wendbare cinema-unit met richtmicrofoons op de beursvloer van Amsterdam RAI voor heldere interviews en directe post-event LinkedIn-inzet."
      ),
      deliverable: t("Expo Aftermovie · Clear Booth Audio + Keynote B-Roll", "展会回顾成片 · 高清展位收音 + 演讲实景", "Beurs-Aftermovie · Heldere Audio + Sfeerbeelden"),
    },
  ];

  const equipmentSpecs = [
    {
      icon: Camera,
      label: "01 · CINEMA BODIES",
      title: t("ARRI · RED · Sony Cinema Line", "ARRI / RED / Sony 电影机序列", "ARRI · RED · Sony Cinema"),
      detail: t(
        "ARRI Alexa Mini LF, RED V-Raptor 8K VV, and Sony FX6 / FX9 dual-camera kits with fast cinema primes and 16+ stops dynamic range.",
        "配备 ARRI Alexa Mini LF、RED V-Raptor 8K VV 及 Sony FX6 / FX9 双机位电影机组合，搭配大光圈电影定焦镜头组。",
        "ARRI Alexa Mini LF, RED V-Raptor 8K VV en Sony FX6 / FX9 dual-cam sets met snelle cinema-primes."
      ),
    },
    {
      icon: Compass,
      label: "02 · MOTION & VEHICLE",
      title: t("Ronin 2 · Hydra Car Rig · EasyRig", "车载吸盘摇臂 · 陀螺仪 · 穿戴减震", "Ronin 2 · Autorig · EasyRig"),
      detail: t(
        "DJI Ronin 2, Tilta Hydra Alien suction car mounts, and EasyRig Vario 5 engineered for cobblestone canals, moving trams, and automotive tracking.",
        "DJI Ronin 2 三轴稳定器、Tilta 车载减震吸盘与 EasyRig，专为欧洲石板路、电车内及电动车高速跟拍稳定打造。",
        "DJI Ronin 2, Tilta Hydra Alien car-mounts en EasyRig Vario 5 voor klinkers, trams en rijdende tracking-shots."
      ),
    },
    {
      icon: Mic,
      label: "03 · AUDIO & LIVE FEED",
      title: t("Wireless Lavs · 32-Bit · Live SRT", "双通道无线麦 · 32位浮点 · 远程监看", "Draadloze Audio · 32-Bit · Live Feed"),
      detail: t(
        "Broadcast directional booms, hidden dual wireless lavaliers, 32-bit float field recording (clip-proof), and encrypted Zoom/SRT remote client monitoring.",
        "专业广播枪麦、双通道隐藏式无线领夹麦、防爆音 32 位浮点录音，以及支持中美欧客户远程实时监看的加密推流。",
        "Richtmicrofoons, draadloze zendersets, 32-bit float audiorecorders en live SRT/Zoom-meekijkverbinding."
      ),
    },
    {
      icon: Sparkles,
      label: "04 · DRONE & POST",
      title: t("RDW / EASA Drones · DaVinci Resolve", "欧盟持证航拍 · 达芬奇 HDR 调色", "RDW Drones · DaVinci Resolve"),
      detail: t(
        "Certified EASA / ILenT / RDW commercial drone pilots, Gemeente Amsterdam permits, DaVinci Resolve color grading, and commercial music clearance.",
        "具备欧盟 EASA/RDW 商业航拍执照并可代办市政拍摄许可，全流程达芬奇工业级调色与正版商用音乐授权。",
        "Gecertificeerde RDW/EASA drone-operaties, gemeentevergunningen, DaVinci Resolve kleurcorrectie en muzieklicenties."
      ),
    },
  ];

  const handleOpenCase = (caseId: string) => {
    const found = playableCases.find((c) => c.id === caseId);
    if (found) {
      setActiveVideoCase(found);
    }
  };

  return (
    <section className="py-20 md:py-28 px-6 md:px-12 bg-[#F6F4EF] border-b border-[#141413]/12">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Part 1: Verified Client & Venue Roster Wall */}
        <div>
          <EditorialBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-2">
                {t("Client Roster & Verifiable Productions", "合作品牌与真实成片索引", "Opdrachtgevers & Zichtbare Producties")}
              </span>
              <h2 className="text-2xl md:text-4xl font-serif text-[#141413]">
                {t(
                  "Selected Brands, Expos & Productions Filmed",
                  "公开可查的商业客户、展会与影视制片档案",
                  "Geselecteerde Merken, Beurzen & Producties"
                )}
              </h2>
            </div>
            <Link
              to="/services/creative-agency"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#141413] hover:text-[#D94E28] transition-colors shrink-0"
            >
              <span>{t("Open Full Film Archive", "查看完整作品案例库", "Bekijk Volledig Portfolio")}</span>
              <ArrowUpRight size={14} />
            </Link>
          </EditorialBlock>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {clientRoster.map((item) => {
              const isPlayable = playableCases.some((c) => c.id === item.caseId);
              return (
                <button
                  key={item.caseId}
                  type="button"
                  onClick={() => isPlayable && handleOpenCase(item.caseId)}
                  className={`p-5 bg-white border border-[#141413]/12 text-left transition-all flex items-center justify-between gap-4 group ${
                    isPlayable
                      ? "hover:border-[#D94E28] cursor-pointer"
                      : "opacity-90 cursor-default"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-serif text-lg text-[#141413] group-hover:text-[#D94E28] transition-colors truncate">
                      {item.brand}
                    </div>
                    <div className="text-xs text-[#141413]/65 font-light mt-0.5 truncate">
                      {item.scope}
                    </div>
                  </div>
                  <div className="shrink-0 flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 bg-[#F6F4EF] border border-[#141413]/10 text-[#141413]/80 group-hover:bg-[#D94E28] group-hover:text-white group-hover:border-[#D94E28] transition-colors">
                    {isPlayable ? <Play size={9} className="fill-current" /> : <Film size={9} />}
                    <span>{item.format}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Part 2: Factual Production Proof & Delivery Outcomes */}
        <div>
          <EditorialBlock className="mb-8">
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-2">
              {t("Factual Case Outcomes", "实拍交付成果与执行复盘", "Bewezen Productieresultaten")}
            </span>
            <h3 className="text-2xl md:text-3xl font-serif text-[#141413]">
              {t(
                "How Our Crew Delivers on Commercial & Exhibition Sets",
                "每一部公开作品背后的现场执行与交付实录",
                "Hoe Ons Team Presteert op Commerciële Sets & Beursvloeren"
              )}
            </h3>
          </EditorialBlock>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {verifiedProjectOutcomes.map((card) => (
              <article
                key={card.caseId}
                className="bg-white border border-[#141413]/12 p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] block mb-2">
                    {card.clientTag}
                  </span>
                  <h4 className="text-lg font-serif text-[#141413] mb-3 leading-snug">
                    {card.title}
                  </h4>
                  <p className="text-xs text-[#141413]/75 font-light leading-relaxed">
                    {card.outcome}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#141413]/10 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-mono text-[#141413]/60 truncate">
                    {card.deliverable}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleOpenCase(card.caseId)}
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#D94E28] hover:text-[#141413] shrink-0 cursor-pointer"
                  >
                    <Play size={10} className="fill-current" />
                    <span>{t("Watch Film", "观看成片", "Bekijk Film")}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Part 3: Founder Profile & In-House Cinema Kit Specification */}
        <div className="bg-white border border-[#141413]/15 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Founder Card */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-6 items-start">
              <div className="w-full sm:w-44 lg:w-full aspect-[4/3] lg:aspect-[5/4] overflow-hidden bg-[#ECE8DF] border border-[#141413]/10">
                <img
                  src={founderPortrait}
                  alt="Yixin Ye — Founder & Executive Producer at YEAH Agency Amsterdam"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>

              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#D94E28]">
                  <Globe size={12} />
                  <span>{t("Founder & Bilingual Lead Producer", "创始人 · 制片与导演", "Oprichter & Lead Producer")}</span>
                </div>
                <h3 className="text-2xl font-serif text-[#141413]">
                  Yixin Ye <span className="text-sm font-mono font-normal text-[#141413]/55">· Amsterdam</span>
                </h3>
                <p className="text-xs text-[#141413]/75 font-light leading-relaxed">
                  {t(
                    "Leading YEAH Agency Amsterdam (KVK 76958663) since 2020. Direct bilingual (EN / 中文 / NL) point of contact from treatment and permit clearance to final DaVinci Resolve delivery — zero middleman agency markup.",
                    "自 2020 年在荷兰阿姆斯特丹创办并主理 YEAH Agency Amsterdam（KVK 76958663）。精通中、英、荷三语工作流，从策划、市政许可到现场执导与后期调色由主创团队直接对接交付，无层层转包差价。",
                    "Leidt YEAH Agency Amsterdam (KVK 76958663) sinds 2020. Direct aanspreekpunt van script en gemeentevergunning tot DaVinci Resolve oplevering — drietalig (NL / EN / ZH) en zonder tussenpersonen."
                  )}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <a
                    href="mailto:info@yeah-amsterdam.nl"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#D94E28] hover:bg-[#141413] text-white font-mono text-[11px] uppercase tracking-wider transition-colors"
                  >
                    <Mail size={12} />
                    <span>{t("Email", "发邮件", "E-mail")}</span>
                  </a>
                  <a
                    href="https://wa.me/31613939949"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#141413] hover:bg-[#D94E28] text-white font-mono text-[11px] uppercase tracking-wider transition-colors"
                  >
                    <MessageCircle size={12} />
                    <span>WhatsApp</span>
                  </a>
                  {onOpenContact && (
                    <button
                      type="button"
                      onClick={() => onOpenContact("video-production", "Production Crew & Kit Availability")}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F6F4EF] hover:bg-[#ECE8DF] border border-[#141413]/15 text-[#141413] font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <span>{t("Book Crew Direct", "直连预约档期", "Boek Direct")}</span>
                    </button>
                  )}
                  <Link
                    to="/terms"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-[#141413]/60 hover:text-[#D94E28] underline underline-offset-4 ml-1"
                  >
                    <ShieldCheck size={12} className="text-[#D94E28]" />
                    <span>{t("B2B Terms & SLA", "交付条款与 SLA", "Voorwaarden")}</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* In-House Equipment Spec */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#D94E28] block mb-2">
                  {t("In-House Technical Specification", "自有电影级摄制硬件与后期规格", "Eigen Camera-, Geluids- & Montagesets")}
                </span>
                <h4 className="text-2xl font-serif text-[#141413]">
                  {t(
                    "Production Kit Ready Inside Amsterdam Ring A10",
                    "阿姆斯特丹 Ring A10 常备电影级摄制器材清单",
                    "Bioscoopkwaliteit Apparatuur Direct Inzetbaar Vanuit Amsterdam"
                  )}
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {equipmentSpecs.map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={spec.label}
                      className="p-5 bg-[#F6F4EF] border border-[#141413]/10 space-y-2"
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#D94E28]">
                        <span>{spec.label}</span>
                        <Icon size={14} />
                      </div>
                      <div className="text-base font-serif text-[#141413]">{spec.title}</div>
                      <p className="text-xs text-[#141413]/70 font-light leading-relaxed">
                        {spec.detail}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-[#141413]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-mono text-[#141413]/70">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={12} className="text-[#D94E28]" />
                  {t("GDPR / AVG NDA Ready", "支持签署 GDPR NDA", "AVG / GDPR NDA Mogelijk")}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={12} className="text-[#D94E28]" />
                  {t("€0 Travel in Amsterdam Ring A10", "A10 环线内免交通费", "€0 Reiskosten Ring A10")}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={12} className="text-[#D94E28]" />
                  {t("21% BTW Official Dutch Invoice", "荷兰正规 21% BTW 发票", "21% BTW Factuur")}
                </span>
              </div>
            </div>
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
