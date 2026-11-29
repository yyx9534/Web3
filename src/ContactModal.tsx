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
} from "lucide-react";

import { useLanguage } from "./i18n";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSubject?: string;
  defaultPractice?: string;
}

const WHATSAPP_DISPLAY = "+31 06 13939949";
const WHATSAPP_URL = "https://wa.me/31613939949";
const WECHAT_ID = "yyx9534";
const EMAIL_ADDRESS = "info@yeah-amsterdam.nl";
const KVK_NUMBER = "KVK-nummer: 76958663";

const normalizePractice = (raw?: string): string => {
  if (!raw) return "video-production";
  if (raw === "creative-agency" || raw === "video-production") return "video-production";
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
}) => {
  const { t } = useLanguage();
  const [copiedField, setCopiedField] = useState<"email" | "wechat" | "brief" | null>(null);
  const defaultTopicLabel = t("General Practice Inquiry", "业务咨询需求", "Algemene Aanvraag");
  const [practice, setPractice] = useState(normalizePractice(defaultPractice));
  const [subject, setSubject] = useState(defaultSubject || defaultTopicLabel);
  const [senderName, setSenderName] = useState("");
  const [senderContact, setSenderContact] = useState("");
  const [message, setMessage] = useState("");
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorDetail, setErrorDetail] = useState("");

  useEffect(() => {
    if (isOpen) {
      setPractice(normalizePractice(defaultPractice));
      setSubject(defaultSubject || defaultTopicLabel);
      setSubmitState("idle");
      setErrorDetail("");
    }
  }, [isOpen, defaultPractice, defaultSubject]);

  const handleCopy = (value: string, field: "email" | "wechat" | "brief") => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2500);
  };

  const formattedBrief = `【YEAH Agency Amsterdam Inquiry】
Practice: ${practice}
Subject: ${subject}
Name / Company: ${senderName || "Not provided"}
Reply Contact (Email / WeChat / WhatsApp): ${senderContact || "Not provided"}

Message:
${message}`;

  const whatsappPrefilledUrl = `${WHATSAPP_URL}?text=${encodeURIComponent(formattedBrief)}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderContact.trim() || !message.trim()) {
      setSubmitState("error");
      setErrorDetail(
        t(
          "Please provide your Email / WeChat / WhatsApp and a brief message.",
          "请填写您的邮箱 / 微信号 / WhatsApp 联系方式以及需求简述。",
          "Vul uw e-mailadres, WhatsApp of WeChat en een korte toelichting in."
        )
      );
      return;
    }

    setSubmitState("submitting");
    setErrorDetail("");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${EMAIL_ADDRESS}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `[YEAH Agency] ${subject || practice}`,
          _template: "table",
          _captcha: "false",
          practice,
          subject,
          name: senderName || "Website Visitor",
          contact: senderContact,
          message,
          source: "yeah-amsterdam.nl",
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data?.success === "false") {
        throw new Error(data?.message || "Submission service returned an error.");
      }

      setSubmitState("success");
    } catch {
      setSubmitState("error");
      setErrorDetail(
        t(
          "Online relay could not complete right now. Please chat directly on WhatsApp (+31 06 13939949) or copy WeChat ID (yyx9534).",
          "在线提交暂时未连接成功，请直接通过 WhatsApp (+31 06 13939949) 或复制微信号 (yyx9534) 联系我们。",
          "Het online formulier kon niet worden verstuurd. Stuur gerust direct een bericht via WhatsApp (+31 06 13939949) of WeChat (yyx9534)."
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
                {t("Contact YEAH Agency Amsterdam", "联系 YEAH Agency 阿姆斯特丹事务所", "Neem contact op met YEAH Agency Amsterdam")}
              </h3>
              <p className="text-xs text-[#141413]/65 mt-1 font-light">
                {t(
                  "Instant messaging via WhatsApp / WeChat or submit your inquiry directly online — no desktop email client required.",
                  "可通过 WhatsApp / 微信即时沟通，或直接在网页提交项目需求，无需跳转电脑邮件客户端。",
                  "Chat direct via WhatsApp / WeChat of verstuur uw aanvraag online — zonder extern e-mailprogramma."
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

          {/* Instant Messaging & Direct Contact Channels */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            {/* WhatsApp */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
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
                <div className="text-[10px] text-[#141413]/55 mt-0.5">{t("Tap to chat instantly", "点击立即发起对话", "Tik om direct te chatten")}</div>
              </div>
            </a>

            {/* WeChat */}
            <button
              type="button"
              onClick={() => handleCopy(WECHAT_ID, "wechat")}
              className="p-3.5 bg-white hover:bg-[#ECE8DF] border border-[#141413]/12 hover:border-[#D94E28] rounded-sm transition-colors flex flex-col justify-between gap-2 text-left cursor-pointer group"
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D94E28] flex items-center gap-1.5">
                  <MessageSquare size={12} /> {t("WeChat · 微信", "微信咨询", "WeChat · 微信")}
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
                    : t("Click to copy WeChat ID", "点击一键复制微信号", "Klik om WeChat-ID te kopiëren")}
                </div>
              </div>
            </button>

            {/* Copy Email */}
            <button
              type="button"
              onClick={() => handleCopy(EMAIL_ADDRESS, "email")}
              className="p-3.5 bg-white hover:bg-[#ECE8DF] border border-[#141413]/12 hover:border-[#D94E28] rounded-sm transition-colors flex flex-col justify-between gap-2 text-left cursor-pointer group"
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#141413]/60">
                  {t("Direct Email", "官方邮箱", "Directe E-mail")}
                </span>
                {copiedField === "email" ? (
                  <Check size={12} className="text-[#D94E28]" />
                ) : (
                  <Copy size={12} className="text-[#141413]/40 group-hover:text-[#D94E28]" />
                )}
              </div>
              <div>
                <div className="font-mono text-xs font-medium text-[#141413] truncate select-all">
                  {EMAIL_ADDRESS}
                </div>
                <div className="text-[10px] text-[#141413]/55 mt-0.5">
                  {copiedField === "email"
                    ? t("Email copied!", "邮箱已复制！", "E-mail gekopieerd!")
                    : t("Click to copy address", "点击复制邮箱地址", "Klik om adres te kopiëren")}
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
                    <option value="video-production">{t("01. Storytelling & Content (YEAH Amsterdam Studio)", "01. 品牌叙事与内容制作", "01. Storytelling & Content (Studio Amsterdam)")}</option>
                    <option value="corporate-consulting">{t("02. Corporate Consulting (Dutch BV / EPR)", "02. 企业咨询 (荷兰BV / EPR / 派遣)", "02. Corporate Consulting (NL Vestiging / BV / EPR)")}</option>
                    <option value="software">{t("03. Technology (DriveViewer & Enterprise Platforms)", "03. 科技与软件工程 (DriveViewer / 企业系统)", "03. Technology (DriveViewer & Enterprise Platforms)")}</option>
                    <option value="wedding">{t("Destination Wedding Cinema", "欧洲海外婚礼摄影与电影", "Bruiloftscinematografie")}</option>
                    <option value="general">{t("General Engagement", "综合合作咨询", "Algemene Aanvraag")}</option>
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
                    {t("Your Email / WeChat / WhatsApp *", "您的邮箱 / 微信号 / WhatsApp *", "Uw E-mail / WhatsApp / WeChat *")}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={t("name@company.com or WeChat / WhatsApp", "便于我们直接回复您的联系方式", "naam@bedrijf.nl of WhatsApp-nummer")}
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
                  placeholder={t(
                    "Briefly describe your objectives, timeline, or questions (English / 中文 / Nederlands)...",
                    "请简述您的拍摄需求、荷兰公司设立或软件开发计划与预期时间（支持中英文）...",
                    "Beschrijf kort uw wensen, planning of vragen (Nederlands / English / 中文)..."
                  )}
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
              <MapPin size={11} className="text-[#D94E28]" /> {t("Amsterdam, The Netherlands", "荷兰阿姆斯特丹", "Amsterdam, Nederland")}
            </span>
            <span className="flex items-center gap-1.5 text-[#141413]">
              <ShieldCheck size={11} className="text-[#D94E28]" /> {KVK_NUMBER}
            </span>
            <span>{t("GDPR Secure", "GDPR 隐私合规", "AVG / GDPR Veilig")}</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
