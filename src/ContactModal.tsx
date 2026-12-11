import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Copy,
  Check,
  Send,
  MessageCircle,
  MessageSquare,
  Sparkles,
  Clock,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
  Mail,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useLanguage } from "./i18n";
import { useDomainRealm, getDefaultPracticeForRealm, type DomainRealm } from "./domainRealm";
import { submitInquiryOnline } from "./lib/submitInquiry";
import { trackSiteEvent } from "./lib/analytics";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSubject?: string;
  defaultPractice?: string;
  realmOverride?: DomainRealm;
}

const WHATSAPP_DISPLAY = "+31 06 13939949";
const WHATSAPP_URL = "https://wa.me/31613939949";
const WECHAT_ID = "yyx9534";
const EMAIL_ADDRESS = "info@yeah-amsterdam.nl";
const KVK_NUMBER = "KVK-nummer: 76958663";

const normalizePractice = (raw?: string): string => {
  if (!raw) return "video-production";
  if (raw === "creative-agency" || raw === "video-production") return "video-production";
  if (raw === "video-rescue") return "video-rescue";
  if (raw === "business-consulting" || raw === "corporate-consulting") return "corporate-consulting";
  if (raw === "custom-it-services" || raw === "software") return "software";
  if (raw === "wedding") return "wedding";
  return raw;
};

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  defaultSubject,
  defaultPractice,
  realmOverride,
}) => {
  const { t } = useLanguage();
  const { realm: detectedRealm } = useDomainRealm();
  const realm = realmOverride ?? detectedRealm;
  const [copiedField, setCopiedField] = useState<"email" | "wechat" | "brief" | null>(null);
  const defaultTopicLabel = t("General Inquiry", "项目咨询需求", "Algemene Aanvraag");
  const initialPractice = defaultPractice
    ? normalizePractice(defaultPractice)
    : getDefaultPracticeForRealm(realm);
  const [practice, setPractice] = useState(initialPractice);
  const [subject, setSubject] = useState(defaultSubject || defaultTopicLabel);
  const [senderName, setSenderName] = useState("");
  const [senderContact, setSenderContact] = useState("");
  const [message, setMessage] = useState("");
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorDetail, setErrorDetail] = useState("");

  useEffect(() => {
    if (isOpen) {
      setPractice(
        defaultPractice
          ? normalizePractice(defaultPractice)
          : getDefaultPracticeForRealm(realm)
      );
      setSubject(defaultSubject || defaultTopicLabel);
      setSubmitState("idle");
      setErrorDetail("");
    }
  }, [isOpen, defaultPractice, defaultSubject, realm]);

  const handleCopy = (value: string, field: "email" | "wechat" | "brief") => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2500);
    if (field === "wechat") {
      trackSiteEvent("WeChat Copy", { source: "contact_modal", realm });
    } else if (field === "email") {
      trackSiteEvent("Email Copy", { source: "contact_modal", realm });
    }
  };

  const formattedBrief = `【YEAH Agency Amsterdam Inquiry】
Practice: ${practice}
Subject: ${subject}
Name / Company: ${senderName || "Not provided"}
Reply Contact (Email / WhatsApp / WeChat): ${senderContact || "Not provided"}

Message:
${message}`;

  const whatsappPrefilledUrl = `${WHATSAPP_URL}?text=${encodeURIComponent(formattedBrief)}`;
  const mailtoPrefilledUrl = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
    `[YEAH Agency] ${subject || practice}`
  )}&body=${encodeURIComponent(formattedBrief)}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderContact.trim() || !message.trim()) {
      setSubmitState("error");
      setErrorDetail(
        t(
          "Please provide your Email / WhatsApp / WeChat and a brief message.",
          "请填写您的邮箱 / WhatsApp / 微信号以及需求简述。",
          "Vul uw e-mailadres, WhatsApp of WeChat en een korte toelichting in."
        )
      );
      return;
    }

    setSubmitState("submitting");
    setErrorDetail("");

    try {
      const res = await submitInquiryOnline({
        practice,
        subject: subject || practice,
        name: senderName || "Website Visitor",
        contact: senderContact,
        message,
        source: typeof window !== "undefined" ? window.location.href : "yeah-amsterdam.nl",
      });

      trackSiteEvent("Inquiry Submitted", { practice, realm, provider: res.provider });
      setSubmitState("success");
    } catch {
      setSubmitState("error");
      setErrorDetail(
        t(
          "Our automated email gateway is busy right now — your brief is preserved below! Click Email App or WhatsApp below for 1-click pre-filled sending.",
          "在线邮件中继通道暂忙，您的需求已自动保存在下方！请优先点击下方「一键打开邮箱发送」或转至 WhatsApp (+31 06 13939949) 发送，无需重写。",
          "De automatische e-mailgateway is even bezet — uw bericht is hieronder bewaard! Verstuur met 1 klik via uw E-mailapp of WhatsApp."
        )
      );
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
          className="fixed inset-0 bg-[#141413]/50 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          className="relative w-full max-w-2xl bg-[#F6F4EF] border border-[#141413]/15 rounded-sm p-6 sm:p-8 text-[#141413] shadow-2xl z-10 my-8"
        >
          {/* Header */}
          <div className="flex items-start justify-between pb-5 border-b border-[#141413]/10 mb-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#D94E28] uppercase tracking-widest mb-1.5">
                <Sparkles size={13} /> {t("Direct Contact & Online Inquiry", "直接联络与在线提交需求", "Direct Contact & Online Aanvraag")}
              </div>
              <h3 className="font-serif text-2xl text-[#141413]">
                {realm === "advisory"
                  ? t("Contact YEAH Corporate Advisory · Amsterdam", "联系 YEAH 企业落地与合规咨询", "Contact YEAH Bedrijfsadvies Amsterdam")
                  : realm === "tech"
                  ? t("Contact YEAH Technology · Amsterdam", "联系 YEAH 软件与技术工程", "Contact YEAH Technologie Amsterdam")
                  : realm === "wedding"
                  ? t("Contact YEAH Wedding Cinema · Amsterdam", "预约 YEAH 欧洲婚礼电影与摄影", "Contact YEAH Trouwfilms Amsterdam")
                  : t("Book Your Shoot · YEAH Video Studio", "预约商业拍摄 · YEAH 影视工作室", "Boek Uw Productie · YEAH Studio")}
              </h3>
              <p className="text-xs text-[#141413]/65 mt-1 font-light">
                {t(
                  "Submit your inquiry below, email info@yeah-amsterdam.nl, or message us via WhatsApp / WeChat.",
                  "优先推荐提交在线需求或发邮件至 info@yeah-amsterdam.nl，也可通过 WhatsApp / 微信即时沟通。",
                  "Stuur een e-mail naar info@yeah-amsterdam.nl, gebruik het formulier, of chat via WhatsApp / WeChat."
                )}
              </p>
            </div>
            <button
              onClick={onClose}
              aria-label="Close contact dialog"
              className="p-1.5 text-[#141413]/50 hover:text-[#141413] rounded hover:bg-[#141413]/5 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          {/* Direct Contact Channels (Priority: Email -> WhatsApp -> WeChat) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            {/* 1. Email (Primary) */}
            <a
              href={`mailto:${EMAIL_ADDRESS}`}
              onClick={() => handleCopy(EMAIL_ADDRESS, "email")}
              className="p-3.5 bg-white hover:bg-[#ECE8DF] border border-[#D94E28]/35 hover:border-[#D94E28] rounded-sm transition-colors flex flex-col justify-between gap-2 text-left cursor-pointer group"
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] flex items-center gap-1.5">
                  <Mail size={12} /> {t("Email · Preferred", "优先 · 官方邮箱", "E-mail · Voorkeur")}
                </span>
                {copiedField === "email" ? (
                  <Check size={12} className="text-[#D94E28]" />
                ) : (
                  <Copy size={12} className="text-[#141413]/40 group-hover:text-[#D94E28]" />
                )}
              </div>
              <div>
                <div className="font-mono text-xs font-semibold text-[#141413] truncate select-all">
                  {EMAIL_ADDRESS}
                </div>
                <div className="text-[10px] text-[#141413]/55 mt-0.5">
                  {copiedField === "email"
                    ? t("Email copied!", "邮箱已复制！", "E-mail gekopieerd!")
                    : t("Click to email & copy", "点击写信并复制邮箱", "Klik om te mailen")}
                </div>
              </div>
            </a>

            {/* 2. WhatsApp */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSiteEvent("WhatsApp Click", { source: "contact_modal", realm })}
              className="p-3.5 bg-white hover:bg-[#ECE8DF] border border-[#141413]/12 hover:border-[#D94E28] rounded-sm transition-colors flex flex-col justify-between gap-2 group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] flex items-center gap-1.5">
                  <MessageCircle size={12} /> WhatsApp
                </span>
                <ExternalLink size={12} className="text-[#141413]/40 group-hover:text-[#D94E28]" />
              </div>
              <div>
                <div className="font-mono text-xs font-semibold text-[#141413]">{WHATSAPP_DISPLAY}</div>
                <div className="text-[10px] text-[#141413]/55 mt-0.5">{t("Tap to chat instantly", "点击发起 WhatsApp 对话", "Tik om direct te chatten")}</div>
              </div>
            </a>

            {/* 3. WeChat */}
            <button
              type="button"
              onClick={() => handleCopy(WECHAT_ID, "wechat")}
              className="p-3.5 bg-white hover:bg-[#ECE8DF] border border-[#141413]/12 hover:border-[#D94E28] rounded-sm transition-colors flex flex-col justify-between gap-2 text-left cursor-pointer group"
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#141413]/65 flex items-center gap-1.5">
                  <MessageSquare size={12} className="text-[#D94E28]" /> {t("WeChat · 微信", "微信咨询", "WeChat · 微信")}
                </span>
                {copiedField === "wechat" ? (
                  <Check size={12} className="text-[#D94E28]" />
                ) : (
                  <Copy size={12} className="text-[#141413]/40 group-hover:text-[#D94E28]" />
                )}
              </div>
              <div>
                <div className="font-mono text-xs font-semibold text-[#141413] select-all">{WECHAT_ID}</div>
                <div className="text-[10px] text-[#141413]/55 mt-0.5">
                  {copiedField === "wechat"
                    ? t("Copied to clipboard!", "已复制微信号！", "Gekopieerd!")
                    : t("Click to copy WeChat ID", "点击复制微信号", "Klik om WeChat-ID te kopiëren")}
                </div>
              </div>
            </button>
          </div>

          {/* Direct Online Inquiry Form (No mailto hijack) */}
          {submitState === "success" ? (
            <div className="p-6 bg-white border border-[#D94E28]/35 rounded-sm space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 size={20} className="text-[#D94E28] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-lg text-[#141413]">
                    {t("Inquiry Sent to Amsterdam Partners", "您的咨询已直达阿姆斯特丹合伙人", "Aanvraag verzonden naar Amsterdam")}
                  </h4>
                  <p className="text-xs text-[#141413]/70 font-light mt-1 leading-relaxed">
                    {t(
                      "Thank you. Your inquiry has been transmitted directly to our Amsterdam practice desk without leaving this page. We respond within 24 business hours (CET).",
                      "感谢您的信任！需求已直接发送至阿姆斯特丹业务团队，我们会在荷兰工作时间 24 小时内给您回复。",
                      "Bedankt. Uw aanvraag is rechtstreeks naar ons team in Amsterdam verzonden. Wij reageren binnen 24 uur op werkdagen (CET)."
                    )}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#141413]/10">
                <a
                  href={whatsappPrefilledUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#D94E28] hover:bg-[#141413] text-white font-mono text-xs uppercase tracking-wider rounded-sm transition-colors"
                >
                  <MessageCircle size={13} /> {t("Also Message on WhatsApp", "同时在 WhatsApp 发送", "Ook via WhatsApp sturen")}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMessage("");
                    setSubmitState("idle");
                  }}
                  className="px-4 py-2 bg-[#ECE8DF] hover:bg-[#141413] hover:text-white text-[#141413] font-mono text-xs uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
                >
                  {t("Send Another Inquiry", "再发送一条需求", "Nieuwe aanvraag sturen")}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-mono text-[#141413]/60 hover:text-[#141413] cursor-pointer ml-auto"
                >
                  {t("Close", "关闭", "Sluiten")}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 pt-4 border-t border-[#141413]/10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-mono text-[#141413]/65 uppercase tracking-wider block mb-1">
                    {t("Practice of Interest", "咨询业务板块", "Gewenste Discipline")}
                  </label>
                  <select
                    value={practice}
                    onChange={(e) => setPractice(e.target.value)}
                    className="w-full bg-white border border-[#141413]/15 px-3 py-2 text-xs text-[#141413] rounded-sm focus:border-[#D94E28] outline-none font-mono"
                  >
                    {realm === "advisory" ? (
                      <>
                        <option value="corporate-consulting">{t("Dutch Branch Office (Bijkantoor) & BV Setup", "荷兰开分公司 (Bijkantoor) / BV 设立", "Bijkantoor & BV Oprichting")}</option>
                        <option value="corporate-immigration">{t("IND Kennismigrant Visas & EOR Dispatch", "荷兰高技术移民工签与合规派遣", "Kennismigrant & EOR Detachering")}</option>
                        <option value="battery-epr">{t("EU Battery (2023/1542 / Stibat) & Verpact EPR", "欧盟新能源电池与荷兰 EPR 合规", "Batterij & EPR Compliance")}</option>
                      </>
                    ) : realm === "tech" ? (
                      <>
                        <option value="software">{t("DriveViewer iOS & Driving School Platform", "DriveViewer iOS 应用合作", "DriveViewer iOS Platform")}</option>
                        <option value="enterprise-cloud">{t("GDPR EU Cloud & Dutch Customs EDI ERP", "GDPR 欧洲云架构与海关 ERP", "GDPR Cloud & Douane EDI")}</option>
                        <option value="custom-app">{t("Custom Mobile & Web Software Engineering", "定制软件与移动端系统开发", "Maatwerk Software & Apps")}</option>
                      </>
                    ) : realm === "wedding" ? (
                      <>
                        <option value="wedding">{t("Full-Day Wedding Cinema & Photography", "全天婚礼电影与纪实摄影", "Volledige Bruiloftsfilm & Fotografie")}</option>
                        <option value="wedding-elopement">{t("Amsterdam Canal & Castle Elopement", "阿姆斯特丹运河/城堡轻旅拍", "Amsterdam Elopement & Pre-Wedding")}</option>
                        <option value="wedding-europe">{t("Multi-Day European Destination (Paris / Alps)", "巴黎 / 瑞士 / 科莫湖欧洲旅拍", "Destination Wedding Europa")}</option>
                      </>
                    ) : (
                      <>
                        <option value="video-production">{t("Brand Commercial & Product Film (€1,800+)", "品牌商业广告片与产品片 (€1,800+)", "Merkcommercial & Productfilm (€1.800+)")}</option>
                        <option value="ai-video">{t("AI Commercial Video & Visual Concept Film (€850+)", "AI 商业视频与视觉概念短片 (€850+)", "AI Commerciële Video & Conceptfilm (€850+)")}</option>
                        <option value="event-rai">{t("RAI Expo · IBC / Money20/20 / GreenTech (€950+)", "RAI 展会 · IBC / GreenTech / Money20/20 (€950+)", "RAI Beurs · IBC / Money20/20 / GreenTech (€950+)")}</option>
                        <option value="europe-usa-shoot">{t("Pan-Europe & USA Shoot (CH / FR / UK / HU / US)", "欧洲多国及美国跨国拍摄（瑞士/法/英/匈/美）", "Europa & VS Productie (CH / FR / UK / HU / VS)")}</option>
                        <option value="china-fixer">{t("Filming in China (EU/US Crew Support & Gear Fixer)", "欧美团队来华拍摄统筹（器材/制片/协拍协会支持）", "Filmen in China (Crew, Apparatuur & Vergunningen)")}</option>
                        <option value="crowdfunding-b2b">{t("Kickstarter / China–EU B2B Dual-Site & AI Remix (€1,800+)", "Kickstarter 众筹 / 中欧双端背书 / AI换季返单 (€1,800+)", "Kickstarter / Dual-Site B2B & AI Remix (€1.800+)")}</option>
                        <option value="executive-ip">{t("2h Executive Travel IP / EU Entry Launch Pack (€950+)", "高管赴欧2小时IP包 / 荷兰分公司落地视觉包 (€950+)", "2u Executive Travel IP / NL Vestigingspakket (€950+)")}</option>
                        <option value="microdrama-broll">{t("EU Micro-Drama Co-Production / Remote B-Roll Sub (€500+)", "海外微短剧欧洲承制 / 实景B-Roll代采包月 (€500+)", "EU Micro-Drama Coproductie / B-Roll Abonnement (€500+)")}</option>
                        <option value="social-reels">{t("Horeca Opening, TikTok / Reels & Bol.com Video (€850+)", "餐饮新店探店 / TikTok / Bol.com 电商短片 (€850+)", "Horeca, TikTok / Reels & Bol.com Productvideo (€850+)")}</option>
                        <option value="surprise-proposal">{t("Amsterdam Surprise Proposal & Couple Reel (€550+)", "阿姆斯特丹秘密求婚偷拍 & 情侣旅拍短片 (€550+)", "Verrassingsaanzoek & Koppel Film Amsterdam (€550+)")}</option>
                        <option value="crew-hire">{t("Local Production Fixer, B-Roll & Remote Interview (€500+/4h)", "本地代采 / 高管远程采访 / B-Roll 纯拍 (€500+/半天)", "Lokale Fixer, B-Roll & Remote Interview (€500+/4u)")}</option>
                        <option value="video-rescue">{t("24h Emergency Shoot / Edit Rescue (2× Rate: €1,000+ / €1,100+)", "24h 影视急救：临时补拍 €1,000+ / 素材抢救 €1,100+（2 倍加急）", "24u Spoed Crew €1.000+ / Montage €1.100+ (2× Tarief)")}</option>
                        {practice === "discreet-bespoke" && (
                          <option value="discreet-bespoke">{t("Private & Discreet Bespoke Filming (Memorial / Inspection / Heritage)", "私密专项定制拍摄（追思传承 / 远程验房存证 / 匠人医疗）", "Privé & Besloten Maatwerkfilm (Afscheid / Inspectie / Erfgoed)")}</option>
                        )}
                      </>
                    )}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-mono text-[#141413]/65 uppercase tracking-wider block mb-1">
                    {t("Name / Company", "您的称呼 / 公司名称", "Naam / Bedrijfsnaam")}
                  </label>
                  <input
                    type="text"
                    placeholder={t("Your name or organization", "例如：张先生 / 某科技公司", "Uw naam of organisatie")}
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full bg-white border border-[#141413]/15 px-3 py-2 text-xs text-[#141413] rounded-sm focus:border-[#D94E28] outline-none font-mono placeholder:text-[#141413]/35"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-mono text-[#141413]/65 uppercase tracking-wider block mb-1">
                    {t("Your Email / WhatsApp / WeChat *", "您的邮箱 / WhatsApp / 微信号 *", "Uw E-mail / WhatsApp / WeChat *")}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={t("name@company.com or WhatsApp / WeChat", "优先填写邮箱，或填写 WhatsApp / 微信号", "naam@bedrijf.nl of WhatsApp-nummer")}
                    value={senderContact}
                    onChange={(e) => setSenderContact(e.target.value)}
                    className="w-full bg-white border border-[#141413]/15 px-3 py-2 text-xs text-[#141413] rounded-sm focus:border-[#D94E28] outline-none font-mono placeholder:text-[#141413]/35"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono text-[#141413]/65 uppercase tracking-wider block mb-1">
                    {t("Subject / Topic", "咨询主题", "Onderwerp")}
                  </label>
                  <input
                    type="text"
                    placeholder={t("Inquiry topic", "需求主题", "Onderwerp van aanvraag")}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-white border border-[#141413]/15 px-3 py-2 text-xs text-[#141413] rounded-sm focus:border-[#D94E28] outline-none font-mono placeholder:text-[#141413]/35"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-mono text-[#141413]/65 uppercase tracking-wider block mb-1">
                  {t("Message or Project Brief *", "需求或项目简述 *", "Bericht of Projectomschrijving *")}
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder={
                    realm === "advisory"
                      ? t("Briefly share your parent company entity, Dutch setup goals, or EPR/visa timeline...", "请简述母公司情况、荷兰设点目标或 EPR / 工签办理计划...", "Beschrijf kort uw plannen voor vestiging, BV of compliance in Nederland...")
                      : realm === "tech"
                      ? t("Briefly describe your platform requirements, cloud stack, or DriveViewer inquiry...", "请简述您的软件开发需求、系统集成目标或 DriveViewer 合作意向...", "Beschrijf kort uw softwarewensen of DriveViewer-aanvraag...")
                      : realm === "wedding"
                      ? t("Share your wedding/elopement date, city or castle venue, and photography/film preferences...", "请留下你们的婚期、预计拍摄城市或古堡，以及照片/视频偏好...", "Deel jullie trouwdatum, locatie en wensen voor fotografie of film...")
                      : t("Briefly describe your shoot date, location in NL, video deliverables, and budget...", "请简述拍摄日期、荷兰城市（如阿姆斯特丹 RAI）、成片需求与预算...", "Beschrijf kort uw draaidatum, locatie en gewenste video-oplevering...")
                  }
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white border border-[#141413]/15 p-3 text-xs text-[#141413] rounded-sm focus:border-[#D94E28] outline-none font-light placeholder:text-[#141413]/35 resize-none"
                />
              </div>

              {submitState === "error" && (
                <div className="p-3.5 bg-[#D94E28]/10 border border-[#D94E28]/35 rounded-sm space-y-2.5">
                  <div className="flex items-start gap-2 text-xs text-[#141413]">
                    <AlertCircle size={15} className="text-[#D94E28] shrink-0 mt-0.5" />
                    <span>{errorDetail}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={mailtoPrefilledUrl}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#D94E28] text-white text-[11px] font-mono uppercase tracking-wider rounded-sm"
                    >
                      <Mail size={12} /> {t("Open Email App", "一键打开邮箱发送", "Open E-mailapp")}
                    </a>
                    <a
                      href={whatsappPrefilledUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#141413] text-white text-[11px] font-mono uppercase tracking-wider rounded-sm"
                    >
                      <MessageCircle size={12} /> {t("Send via WhatsApp", "一键转至 WhatsApp 发送", "Verstuur via WhatsApp")}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(formattedBrief, "brief")}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#141413]/15 text-[#141413] text-[11px] font-mono uppercase tracking-wider rounded-sm cursor-pointer"
                    >
                      {copiedField === "brief" ? <Check size={12} /> : <Copy size={12} />}
                      {copiedField === "brief" ? t("Brief Copied", "内容已复制", "Tekst gekopieerd") : t("Copy Brief", "复制以上内容", "Kopieer bericht")}
                    </button>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2 text-[11px] font-mono text-[#141413]/60">
                  <Clock size={12} className="text-[#D94E28]" />
                  <span>{t("Response within 24 business hours (CET)", "阿姆斯特丹工作时间 24 小时内回复", "Reactie binnen 24 uur op werkdagen (CET)")}</span>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-xs font-mono text-[#141413]/60 hover:text-[#141413] transition-colors cursor-pointer"
                  >
                    {t("Close", "关闭", "Sluiten")}
                  </button>
                  <button
                    type="submit"
                    disabled={submitState === "submitting"}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#D94E28] hover:bg-[#141413] disabled:opacity-60 text-white font-mono text-xs uppercase tracking-wider font-semibold rounded-sm transition-colors cursor-pointer"
                  >
                    {submitState === "submitting" ? (
                      <>
                        <Loader2 size={13} className="animate-spin" /> {t("Sending...", "发送中...", "Verzenden...")}
                      </>
                    ) : (
                      <>
                        <Send size={12} /> {t("Send Online Inquiry", "在线发送需求", "Verstuur Aanvraag")}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Footer note */}
          <div className="mt-5 pt-3 border-t border-[#141413]/10 text-[10px] font-mono text-[#141413]/60 flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-1.5">
              <MapPin size={11} className="text-[#D94E28]" /> {t("Amsterdam, Noord-Holland, NL", "荷兰阿姆斯特丹", "Amsterdam, Nederland")}
            </span>
            <span className="flex items-center gap-1.5 text-[#141413]">
              <ShieldCheck size={11} className="text-[#D94E28]" /> {KVK_NUMBER}
            </span>
            <span className="flex items-center gap-3">
              <Link
                to="/privacy-policy"
                onClick={onClose}
                className="hover:text-[#D94E28] underline underline-offset-4"
              >
                {t("GDPR Privacy Policy", "隐私政策", "Privacyverklaring")}
              </Link>
              <Link
                to="/terms"
                onClick={onClose}
                className="hover:text-[#D94E28] underline underline-offset-4"
              >
                {t("Terms", "服务条款", "Voorwaarden")}
              </Link>
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
