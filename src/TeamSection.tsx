import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage, type SiteLanguage } from "./i18n";
import { EditorialBlock, EDITORIAL_EASE } from "./CreativeEffects";

import founderPortrait from "./assets/images/team_founder_director_1796316781450.jpg";
import yixinBusinessPortrait from "./assets/images/team_yixin_ye_1796319639775.jpg";
import productionHeadPortrait from "./assets/images/team_head_production_1796316781462.jpg";
import creativeDirectorPortrait from "./assets/images/team_creative_director_1796316782780.jpg";
import clientManagerPortrait from "./assets/images/team_client_manager_1796316783847.jpg";
import lightingUnitPortrait from "./assets/images/team_compliance_manager_1796316782815.jpg";
import postColoristPortrait from "./assets/images/team_tech_architect_1796316783237.jpg";

type DepartmentKey = "all" | "business" | "direction" | "production" | "post";

interface TeamMemberCopy {
  name: string;
  role: string;
  division: string;
  bio: string;
  tenure: string;
  languages: string;
  alt: string;
}

interface TeamMember {
  id: string;
  index: string;
  initials: string;
  department: Exclude<DepartmentKey, "all">;
  image: string;
  copy: Record<SiteLanguage, TeamMemberCopy>;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "bram-verhoeven",
    index: "01",
    initials: "BV",
    department: "direction",
    image: founderPortrait,
    copy: {
      en: {
        name: "Bram Verhoeven",
        role: "Founder & Executive Producer",
        division: "Studio Leadership",
        bio: "Founded YEAH Agency Amsterdam in 2020. Oversees commercial studio direction, major European brand accounts, and multi-crew production quality across the Benelux.",
        tenure: "Amsterdam · Est. 2020",
        languages: "NL · EN",
        alt: "Portrait of Bram Verhoeven, Founder and Executive Producer at YEAH Agency Amsterdam",
      },
      zh: {
        name: "Bram Verhoeven",
        role: "创始人兼监制",
        division: "工作室管理层",
        bio: "2020 年在阿姆斯特丹创立 YEAH Agency，负责商业广告全案监制、欧洲品牌大客户统筹及多机位摄制团队交付质量。",
        tenure: "阿姆斯特丹 · 始于 2020",
        languages: "荷兰语 · 英语",
        alt: "YEAH Agency Amsterdam 创始人兼监制 Bram Verhoeven 肖像",
      },
      nl: {
        name: "Bram Verhoeven",
        role: "Oprichter & Executive Producer",
        division: "Studio Directie",
        bio: "Richtte YEAH Agency Amsterdam op in 2020. Stuurt de commerciële lijn, Europese merkcampagnes en productiekwaliteit binnen de Benelux aan.",
        tenure: "Amsterdam · Sinds 2020",
        languages: "NL · EN",
        alt: "Portret van Bram Verhoeven, oprichter en executive producer van YEAH Agency Amsterdam",
      },
    },
  },
  {
    id: "yixin-ye",
    index: "02",
    initials: "YY",
    department: "business",
    image: yixinBusinessPortrait,
    copy: {
      en: {
        name: "Yixin Ye",
        role: "Head of Business Development & Client Partnerships",
        division: "Commercial & Partnerships",
        bio: "Leads commercial client partnerships, studio shoot scoping, bilingual project briefs, and European brand & exhibition collaborations in Amsterdam.",
        tenure: "Amsterdam · Business Lead",
        languages: "ZH · EN · NL",
        alt: "Portrait of Yixin Ye, Head of Business Development at YEAH Agency Amsterdam",
      },
      zh: {
        name: "Yixin Ye",
        role: "商务总监 / 商业合作负责人",
        division: "商务拓展与客户合作",
        bio: "负责阿姆斯特丹工作室商业客户拓展、品牌与展会拍摄方案策划、中荷英三语商务沟通及欧洲商业项目落地对接。",
        tenure: "阿姆斯特丹 · 商务负责人",
        languages: "中文 · 英语 · 荷兰语",
        alt: "YEAH Agency Amsterdam 商务总监 Yixin Ye 肖像",
      },
      nl: {
        name: "Yixin Ye",
        role: "Head of Business Development & Partnerships",
        division: "Commercieel & Partnerships",
        bio: "Verantwoordelijk voor zakelijke klantrelaties, projectoffertes, meertalige briefings en merk- en beurssamenwerkingen vanuit Amsterdam.",
        tenure: "Amsterdam · Business Lead",
        languages: "ZH · EN · NL",
        alt: "Portret van Yixin Ye, Head of Business Development bij YEAH Agency Amsterdam",
      },
    },
  },
  {
    id: "linnea-bakker",
    index: "03",
    initials: "LB",
    department: "production",
    image: productionHeadPortrait,
    copy: {
      en: {
        name: "Linnea Bakker",
        role: "Head of Production & Senior Producer",
        division: "Production & Exhibitions",
        bio: "Leads commercial shoot schedules, Amsterdam RAI trade show crews, location permitting, and guaranteed 7-business-day delivery timelines.",
        tenure: "Amsterdam · Line Production",
        languages: "NL · EN · DE",
        alt: "Portrait of Linnea Bakker, Head of Production and Senior Producer",
      },
      zh: {
        name: "Linnea Bakker",
        role: "制片总监 / 高级制片人",
        division: "制片与国际会展部",
        bio: "统筹商业拍摄排期、阿姆斯特丹 RAI 展会摄制组现场调度、场地拍摄许可与 7 个工作日准时交片承诺。",
        tenure: "阿姆斯特丹 · 制片总监",
        languages: "荷兰语 · 英语 · 德语",
        alt: "YEAH Agency 制片总监兼高级制片人 Linnea Bakker 肖像",
      },
      nl: {
        name: "Linnea Bakker",
        role: "Head of Production & Senior Producer",
        division: "Productie & Beurzen",
        bio: "Leidt draaischema’s, RAI Amsterdam beursteams, locatievergunningen en de vaste levertijd van 7 werkdagen.",
        tenure: "Amsterdam · Productieleiding",
        languages: "NL · EN · DE",
        alt: "Portret van Linnea Bakker, Head of Production en Senior Producer",
      },
    },
  },
  {
    id: "joris-van-der-linden",
    index: "04",
    initials: "JL",
    department: "direction",
    image: creativeDirectorPortrait,
    copy: {
      en: {
        name: "Joris van der Linden",
        role: "Creative Director & Lead Cinematographer (DoP)",
        division: "Camera & Visual Direction",
        bio: "Directs hero brand spots, e-mobility tracking commercials, and corporate films using ARRI Alexa, RED, and Sony Cinema Line camera packages.",
        tenure: "Amsterdam · Lead DoP",
        languages: "NL · EN",
        alt: "Portrait of Joris van der Linden, Creative Director and Director of Photography",
      },
      zh: {
        name: "Joris van der Linden",
        role: "创意总监 / 首席摄影指导 (DoP)",
        division: "摄影与视觉导演",
        bio: "执导品牌主广告片、动态跟拍商业短片与企业宣传片，擅长 ARRI Alexa、RED 及 Sony Cinema Line 电影机系统实拍。",
        tenure: "阿姆斯特丹 · 首席摄影指导",
        languages: "荷兰语 · 英语",
        alt: "YEAH Agency 创意总监兼首席摄影指导 Joris van der Linden 肖像",
      },
      nl: {
        name: "Joris van der Linden",
        role: "Creative Director & Director of Photography",
        division: "Camera & Regie",
        bio: "Regisseert merkfilms, snelle tracking-commercials en bedrijfsfilms met ARRI Alexa-, RED- en Sony Cinema Line-camera’s.",
        tenure: "Amsterdam · Hoofdcameraman",
        languages: "NL · EN",
        alt: "Portret van Joris van der Linden, Creative Director en DoP",
      },
    },
  },
  {
    id: "yueying-zhou",
    index: "05",
    initials: "YZ",
    department: "production",
    image: clientManagerPortrait,
    copy: {
      en: {
        name: "Yueying Zhou",
        role: "Client Operations Manager & Bilingual Producer",
        division: "Client Management · APAC–EU",
        bio: "Acts as single point of contact for international exhibitors and Asia-Europe brand teams filming across Amsterdam RAI, Utrecht, and Central Europe.",
        tenure: "Amsterdam · Client Lead",
        languages: "ZH · EN · NL",
        alt: "Portrait of Yueying Zhou, Client Operations Manager and Bilingual Producer",
      },
      zh: {
        name: "周月影 Yueying Zhou",
        role: "客户运营经理 / 双语制片人",
        division: "亚欧客户制片对接",
        bio: "担任出海品牌与参展商的专属对接人，统筹阿姆斯特丹 RAI 展台拍摄、欧洲高管专访脚本及中英双语现场执行。",
        tenure: "阿姆斯特丹 · 客户运营经理",
        languages: "中文 · 英语 · 荷兰语",
        alt: "YEAH Agency 客户运营经理兼双语制片人周月影肖像",
      },
      nl: {
        name: "Yueying Zhou",
        role: "Client Operations Manager & Producer",
        division: "Klantoperatie · APAC–EU",
        bio: "Vast aanspreekpunt voor internationale exposanten en Europese merkcampagnes in Amsterdam RAI, Utrecht en Centraal-Europa.",
        tenure: "Amsterdam · Klantbeheer",
        languages: "ZH · EN · NL",
        alt: "Portret van Yueying Zhou, Client Operations Manager en Producer",
      },
    },
  },
  {
    id: "sander-vermeulen",
    index: "06",
    initials: "SV",
    department: "production",
    image: lightingUnitPortrait,
    copy: {
      en: {
        name: "Sander Vermeulen",
        role: "Senior Lighting Gaffer & Live Event Unit Lead",
        division: "Lighting & Event Sound",
        bio: "Designs crisp executive interview lighting setups in active trade halls and offices, paired with broadcast wireless audio isolation.",
        tenure: "Amsterdam · Lighting & Audio",
        languages: "NL · EN",
        alt: "Portrait of Sander Vermeulen, Senior Lighting Gaffer and Live Event Unit Lead",
      },
      zh: {
        name: "Sander Vermeulen",
        role: "高级灯光指导 / 展会现场摄制组长",
        division: "灯光与现场同期声",
        bio: "负责嘈杂展会现场与实景办公室内的电影级布光设计及广播级无线人声收音，保证高管专访画面干净、人声清晰。",
        tenure: "阿姆斯特丹 · 灯光与收音负责人",
        languages: "荷兰语 · 英语",
        alt: "YEAH Agency 高级灯光指导兼展会摄制组长 Sander Vermeulen 肖像",
      },
      nl: {
        name: "Sander Vermeulen",
        role: "Senior Lichttechnicus & Event Unit Lead",
        division: "Belichting & Geluid",
        bio: "Verzorgt interviewbelichting in drukke beurshallen en op kantoorlocaties met storingsvrije draadloze audio-opname.",
        tenure: "Amsterdam · Licht & Audio",
        languages: "NL · EN",
        alt: "Portret van Sander Vermeulen, Senior Lichttechnicus en Event Unit Lead",
      },
    },
  },
  {
    id: "koenraad-visser",
    index: "07",
    initials: "KV",
    department: "post",
    image: postColoristPortrait,
    copy: {
      en: {
        name: "Koenraad Visser",
        role: "Lead Editor & DaVinci Colorist",
        division: "Post-Production & Mastering",
        bio: "Heads offline/online editorial pacing, custom sound mixing, and calibrated DaVinci Resolve color grading for 4K masters and social cutdowns.",
        tenure: "Amsterdam · Post-Production",
        languages: "NL · EN",
        alt: "Portrait of Koenraad Visser, Lead Editor and DaVinci Colorist",
      },
      zh: {
        name: "Koenraad Visser",
        role: "首席剪辑师 / 达芬奇调色师",
        division: "后期剪辑与调色部",
        bio: "主导商业广告与展会回顾片叙事节奏剪辑、商业声效混音及 DaVinci Resolve 色彩校准，交付多比例 4K 广告母带。",
        tenure: "阿姆斯特丹 · 后期总监",
        languages: "荷兰语 · 英语",
        alt: "YEAH Agency 首席剪辑师兼达芬奇调色师 Koenraad Visser 肖像",
      },
      nl: {
        name: "Koenraad Visser",
        role: "Lead Editor & DaVinci Colorist",
        division: "Post-Productie & Grading",
        bio: "Verantwoordelijk voor ritmische montage, sound design en DaVinci Resolve kleurgrading voor 4K-masters en social media.",
        tenure: "Amsterdam · Post-Productie",
        languages: "NL · EN",
        alt: "Portret van Koenraad Visser, Lead Editor en DaVinci Colorist",
      },
    },
  },
];

const PortraitImage = ({
  src,
  alt,
  initials,
}: {
  src: string;
  alt: string;
  initials: string;
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#EAE5DA] to-[#DDD5C7] text-[#141413]">
        <span className="font-serif text-4xl tracking-tight">{initials}</span>
        <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-[#141413]/55">
          YEAH · Amsterdam
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  );
};

export const TeamSection = ({
  onOpenContact,
}: {
  onOpenContact?: (practiceId?: string) => void;
}) => {
  const { lang, t } = useLanguage();
  const [activeDept, setActiveDept] = useState<DepartmentKey>("all");

  const filterTabs: { id: DepartmentKey; label: string }[] = [
    { id: "all", label: t("All Crew (7)", "全部主创团队 (7)", "Alle Leden (7)") },
    { id: "business", label: t("Business & Clients", "商务与客户", "Commercieel & Klanten") },
    { id: "direction", label: t("Direction & Camera", "导演与摄影", "Regie & Camera") },
    { id: "production", label: t("Production & Events", "制片与现场", "Productie & Events") },
    { id: "post", label: t("Post & Color", "剪辑与调色", "Montage & Grading") },
  ];

  const visibleMembers =
    activeDept === "all"
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((member) => member.department === activeDept);

  return (
    <section
      id="team"
      className="py-24 md:py-32 px-6 md:px-12 bg-[#EFECE5] border-b border-[#141413]/10"
    >
      <div className="max-w-7xl mx-auto">
        <EditorialBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#D94E28] block mb-3">
              {t(
                "In-House Amsterdam Crew",
                "阿姆斯特丹直营主创班底",
                "Eigen Filmcrew in Amsterdam"
              )}
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#141413] leading-tight text-balance">
              {t(
                "One Dedicated Crew From Pre-Production to Color.",
                "从前期策划、现场拍摄到后期调色，全程自有班底直接交付。",
                "Eén Vast Productieteam Van Concept Tot Oplevering."
              )}
            </h2>
            <p className="mt-4 text-sm md:text-base text-[#141413]/70 font-light leading-relaxed max-w-xl">
              {t(
                "Every project is executed by our senior producers, DoP, lighting lead, and in-house DaVinci colorist—no anonymous subcontracting or middleman delays.",
                "每个商业拍摄与展会项目均由自营监制、摄影指导、灯光组长及调色师直接跟进，杜绝外包转包与层层沟通损耗。",
                "Elk project wordt uitgevoerd door onze eigen producers, DoP, lichtspecialist en colorist — zonder uitbesteding of tussenpersonen."
              )}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t("Filter crew by role", "按工种筛选主创团队", "Filter crew op afdeling")}
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#E5E0D5] border border-[#141413]/10 self-start lg:self-end"
          >
            {filterTabs.map((tab) => {
              const isActive = activeDept === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveDept(tab.id)}
                  className={`px-3.5 py-2 text-xs font-mono transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? "bg-[#141413] text-[#F6F4EF]"
                      : "text-[#141413]/70 hover:text-[#141413]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </EditorialBlock>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {visibleMembers.map((member, idx) => {
            const c = member.copy[lang];
            return (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25), ease: EDITORIAL_EASE }}
                className="group flex flex-col"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#E5E0D5] border border-[#141413]/12 mb-5">
                  <PortraitImage src={member.image} alt={c.alt} initials={member.initials} />
                </div>

                <div className="flex items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.18em] text-[#D94E28] mb-2">
                  <span>
                    {member.index} · {c.division}
                  </span>
                </div>

                <h3 className="text-2xl font-serif text-[#141413] leading-snug">
                  {c.name}
                </h3>
                <p className="text-sm font-medium text-[#141413]/75 mt-1 mb-3">
                  {c.role}
                </p>

                <p className="text-xs md:text-sm text-[#141413]/65 font-light leading-relaxed mb-5 flex-1">
                  {c.bio}
                </p>

                <div className="pt-3.5 border-t border-[#141413]/10 flex items-center justify-between gap-4 text-[11px] font-mono text-[#141413]/55">
                  <span>{c.tenure}</span>
                  <span>{c.languages}</span>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-14 pt-8 border-t border-[#141413]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs md:text-sm text-[#141413]/65 font-light">
            {t(
              "Backed by EASA-certified drone pilots, Steadicam operators, and multilingual on-set fixers across Europe.",
              "另配备持证 EASA 航拍飞手、斯坦尼康摄影师及覆盖欧洲各国的多语种外景制片协助支持。",
              "Aangevuld met EASA-gecertificeerde dronepiloten en meertalige opnameleiders in heel Europa."
            )}
          </p>
          {onOpenContact && (
            <button
              type="button"
              onClick={() => onOpenContact("video-production")}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#141413] hover:bg-[#D94E28] text-[#F6F4EF] font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              {t("Book Crew & Availability", "预约档期与主创团队", "Boek Team & Datum")}
              <ArrowUpRight size={14} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
