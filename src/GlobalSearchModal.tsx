import React, { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  X, 
  ArrowRight, 
  FileText, 
  Sparkles,
  HelpCircle,
  Briefcase
} from "lucide-react";
import { DETAILED_GUIDES } from "./guidesData";
import { SERVICES } from "./App";
import { useLanguage } from "./i18n";
import { getLocalizedService } from "./zhContent";
import { useDomainRealm, getGuideSlugsForRealm } from "./domainRealm";

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCalculator?: () => void;
}

interface SearchItem {
  id: string;
  type: "guide" | "service" | "tool" | "faq";
  title: string;
  subtitle: string;
  keywords: string[];
  url?: string;
  action?: () => void;
  badge: string;
  icon: any;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onOpenCalculator,
}) => {
  const { lang, t } = useLanguage();
  const { realm } = useDomainRealm();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          handleSelect(filteredItems[selectedIndex]);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  // Construct indexed search database
  const allItems: SearchItem[] = useMemo(() => {
    const items: SearchItem[] = [
      {
        id: "tool-calc",
        type: "tool",
        title: t(
          "⚡ Scope & Feasibility Estimator",
          "⚡ 智能方案与可行性评估器",
          "⚡ Prijs- & Projectcalculator"
        ),
        subtitle: t(
          "Scope Dutch BV setup, commercial film shoots, destination weddings, and custom software",
          "评估商业影视摄制、荷兰分公司设立、欧洲婚礼电影与定制软件的交付范围与周期",
          "Bereken indicaties voor videoproductie, NL vestiging/BV, bruiloften en maatwerksoftware"
        ),
        keywords: ["测算", "预算", "报价", "计算器", "费用", "周期", "多少钱", "calculator", "price", "estimator", "kosten", "offerte", "tarief"],
        badge: t("Interactive Tool", "交互工具", "Interactieve Tool"),
        action: () => {
          onClose();
          onOpenCalculator?.();
        },
        icon: Sparkles
      }
    ];

    const allowedServiceId =
      realm === "advisory"
        ? "business-consulting"
        : realm === "tech"
        ? "custom-it-services"
        : realm === "studio"
        ? "creative-agency"
        : null;
    const allowedGuideSlugs = getGuideSlugsForRealm(realm);

    // Services scoped to active realm
    SERVICES.filter((rawService) => rawService.id === allowedServiceId).forEach((rawService) => {
      const s = getLocalizedService(rawService, lang);
      items.push({
        id: `service-${s.id}`,
        type: "service",
        title: `${s.title}${s.subBrand ? ` (${s.subBrand})` : ""}`,
        subtitle: s.desc,
        keywords: [
          rawService.title,
          s.tagline,
          ...(s.scopeList.map(item => item.title)),
          ...(s.faqs.map(f => f.q))
        ],
        url: `/services/${s.id}`,
        badge: t("Overview", "业务详情", "Overzicht"),
        icon: s.icon
      });

      // Index FAQs as individual items
      s.faqs.forEach((faq, idx) => {
        items.push({
          id: `faq-${s.id}-${idx}`,
          type: "faq",
          title: faq.q,
          subtitle: faq.a.slice(0, 100) + "...",
          keywords: [s.title, rawService.title, "FAQ", "问答", "常见问题", "veelgestelde vragen"],
          url: `/services/${s.id}`,
          badge: t("FAQ Answer", "常见问题", "FAQ Antwoord"),
          icon: HelpCircle
        });
      });
    });

    // Guides scoped to active realm
    Object.values(DETAILED_GUIDES)
      .filter((g) => allowedGuideSlugs.includes(g.slug))
      .forEach((g) => {
        items.push({
          id: `guide-${g.slug}`,
          type: "guide",
          title: g.title,
          subtitle: `${g.readTime} · ${g.sections.length} ${t("chapters", "个实操章节深度剖析", "hoofdstukken")}`,
          keywords: [...g.keywords.split(","), ...(g.sections.map(s => s.title)), "指南", "实操", "白皮书", "深度", "gids"],
          url: `/guides/${g.slug}`,
          badge: t("Dossier", "实操指南", "Dossier"),
          icon: FileText
        });
      });

    return items;
  }, [lang, realm, onClose, onOpenCalculator]);

  // Filter items based on query
  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 8);

    return allItems.filter(item => {
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchSub = item.subtitle.toLowerCase().includes(q);
      const matchKeywords = item.keywords.some(k => k.toLowerCase().includes(q));
      return matchTitle || matchSub || matchKeywords;
    }).slice(0, 10);
  }, [allItems, query]);

  const handleSelect = (item: SearchItem) => {
    if (item.action) {
      item.action();
    } else if (item.url) {
      onClose();
      navigate(item.url);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 sm:pt-20">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#141413]/45 backdrop-blur-md"
        />

        {/* Search Modal */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.96, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          className="relative w-full max-w-2xl bg-[#F6F4EF] border border-[#141413]/15 rounded-xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[85vh]"
        >
          {/* Search Input Bar */}
          <div className="px-5 py-4 border-b border-[#141413]/10 flex items-center gap-3 bg-white">
            <Search size={18} className="text-[#D94E28] flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              placeholder={
                realm === "advisory"
                  ? t(
                      "Search Dutch BV, Branch Office, IND Kennismigrant, EPR battery compliance...",
                      "搜索荷兰开分公司、BV注册、高技术移民工签、欧盟电池与EPR合规...",
                      "Zoek op BV oprichting, Bijkantoor, Kennismigrant, Batterij & EPR..."
                    )
                  : realm === "tech"
                  ? t(
                      "Search DriveViewer iOS, GDPR cloud architecture, Dutch Customs EDI ERP...",
                      "搜索 DriveViewer iOS、GDPR 欧洲云架构、荷兰海关报关 ERP 系统...",
                      "Zoek op DriveViewer iOS, GDPR cloudarchitectuur, Douane EDI ERP..."
                    )
                  : realm === "wedding"
                  ? t(
                      "Search wedding cinema, Amsterdam canals, Kasteel De Haar, Paris elopement...",
                      "搜索阿姆斯特丹运河婚拍、荷兰城堡婚礼电影、巴黎旅拍...",
                      "Zoek op trouwfilm, Amsterdamse grachten, Kasteel De Haar, elopement..."
                    )
                  : t(
                      "Search commercials, Amsterdam RAI aftermovie, Social Reels, camera crew rates...",
                      "快速搜索商业广告片、阿姆斯特丹 RAI 展会跟拍、短视频 Reels 与摄像团队报价...",
                      "Zoek op bedrijfsfilm, Amsterdam RAI aftermovie, Reels, cameraman tarieven..."
                    )
              }
              className="w-full bg-transparent text-[#141413] placeholder-[#141413]/40 focus:outline-none text-sm font-sans"
            />
            {query && (
              <button 
                onClick={() => setQuery("")}
                className="text-[#141413]/40 hover:text-[#141413] p-1 cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
            <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-[#141413]/55 bg-[#ECE8DF] border border-[#141413]/12 rounded">
              ESC
            </kbd>
          </div>

          {/* Quick Filter Tags */}
          <div className="px-5 py-2.5 border-b border-[#141413]/10 bg-[#ECE8DF]/55 flex items-center gap-2 overflow-x-auto text-[11px] font-mono text-[#141413]/65">
            <span className="text-[#141413]/45 shrink-0">{t("Popular:", "热门搜索:", "Populair:")}</span>
            {(realm === "advisory"
              ? lang === "zh"
                ? ["荷兰开分公司", "BV", "EPR", "高技术移民", "电池"]
                : ["Dutch BV", "Branch Office", "EPR", "Kennismigrant", "Battery"]
              : realm === "tech"
              ? ["DriveViewer", "CBR", "GDPR", "Douane EDI", "iOS"]
              : realm === "wedding"
              ? ["Amsterdam", "Kasteel", "Elopement", "Portra", "4K"]
              : lang === "zh"
              ? ["商业广告", "Amsterdam RAI", "Reels", "摄像团队", "报价"]
              : ["Commercial", "Amsterdam RAI", "Reels", "Camera Crew", "Rates"]
            ).map(tag => (
              <button
                key={tag}
                onClick={() => {
                  setQuery(tag);
                  setSelectedIndex(0);
                }}
                className="px-2 py-0.5 rounded bg-white hover:bg-[#141413] hover:text-white border border-[#141413]/10 transition-colors cursor-pointer whitespace-nowrap"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Results List */}
          <div className="flex-1 overflow-y-auto p-2 divide-y divide-[#141413]/6 max-h-[460px]">
            {filteredItems.length === 0 ? (
              <div className="p-8 text-center text-[#141413]/55 text-xs font-mono">
                {t(
                  `No matches found for "${query}". Email info@yeah-amsterdam.nl, WhatsApp +31 06 13939949, or WeChat yyx9534.`,
                  `未找到与 "${query}" 相关的业务或指南，请优先发邮件至 info@yeah-amsterdam.nl，或联系 WhatsApp +31 06 13939949 / 微信 yyx9534。`,
                  `Geen resultaten voor "${query}". Mail naar info@yeah-amsterdam.nl of neem contact op via WhatsApp +31 06 13939949.`
                )}
              </div>
            ) : (
              filteredItems.map((item, index) => {
                const Icon = item.icon || Briefcase;
                const isSelected = index === selectedIndex;

                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`w-full p-3 rounded-lg text-left transition-all flex items-start justify-between gap-3 cursor-pointer ${
                      isSelected 
                        ? "bg-white text-[#141413] shadow-sm" 
                        : "text-[#141413]/80 hover:bg-white/60"
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className={`p-2 rounded mt-0.5 flex-shrink-0 ${
                        isSelected ? "bg-[#D94E28] text-white" : "bg-[#ECE8DF] text-[#141413]/65"
                      }`}>
                        <Icon size={16} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-sm font-medium text-[#141413] truncate">
                            {item.title}
                          </span>
                          <span className="text-[10px] font-mono text-[#D94E28] flex-shrink-0">
                            · {item.badge}
                          </span>
                        </div>
                        <p className="text-xs text-[#141413]/60 line-clamp-1 font-sans">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <ArrowRight size={14} className={`flex-shrink-0 mt-2 transition-transform ${isSelected ? "text-[#D94E28] translate-x-0.5" : "text-[#141413]/30"}`} />
                  </button>
                );
              })
            )}
          </div>

          {/* Footer Guide */}
          <div className="px-5 py-3 border-t border-[#141413]/10 bg-white flex items-center justify-between text-[11px] font-mono text-[#141413]/55">
            <div className="flex items-center gap-3">
              <span>{t("↑↓ Navigate", "↑↓ 切换", "↑↓ Navigeren")}</span>
              <span>{t("↵ Open", "↵ 确认跳转", "↵ Openen")}</span>
            </div>
            <div className="text-[#141413]/70">
              YEAH Agency Amsterdam · Global Index
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
