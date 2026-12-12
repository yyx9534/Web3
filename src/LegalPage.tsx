import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck, FileText, Scale, Lock, Clock, MessageCircle, Mail } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "./i18n";
import { useDomainRealm } from "./domainRealm";

export type LegalDocType = "privacy" | "terms";

interface LegalPageProps {
  type: LegalDocType;
  onOpenContact?: (practiceId?: string, defaultSubject?: string) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ type, onOpenContact }) => {
  const { lang, t } = useLanguage();
  const { realm } = useDomainRealm();
  const isDark = realm === "studio";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });

    const canonicalUrl =
      type === "privacy"
        ? "https://yeah-amsterdam.nl/privacy-policy"
        : "https://yeah-amsterdam.nl/terms";

    document.title =
      type === "privacy"
        ? t(
            "Privacy Policy (AVG / GDPR) | YEAH Agency Amsterdam",
            "隐私政策与 GDPR 合规声明 | YEAH Agency Amsterdam",
            "Privacyverklaring (AVG / GDPR) | YEAH Agency Amsterdam"
          )
        : t(
            "Terms & Conditions (Algemene Voorwaarden) | YEAH Agency Amsterdam",
            "商业拍摄与制片通用条款 | YEAH Agency Amsterdam",
            "Algemene Voorwaarden | YEAH Agency Amsterdam"
          );

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        type === "privacy"
          ? "EU GDPR & Dutch AVG Privacy Policy for YEAH Agency Amsterdam (KVK 76958663): inquiry data handling, NDA discreet production confidentiality, and retention rights."
          : "Commercial video production Terms & Conditions (Algemene Voorwaarden) for YEAH Agency Amsterdam (KVK 76958663): 21% BTW invoicing, deposits, weather rescheduling, revisions & IP rights."
      );
    }

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute("href", canonicalUrl);
    }
  }, [type, lang, t]);

  const privacySections = [
    {
      num: "01",
      title: t(
        "Data Controller & Company Identification",
        "数据控制方与荷兰公司注册信息",
        "Verwerkingsverantwoordelijke & Bedrijfsgegevens"
      ),
      body: t(
        "YEAH Agency Amsterdam (registered in Amsterdam, Noord-Holland, The Netherlands under Chamber of Commerce KVK-nummer: 76958663) is the data controller responsible for personal data processed via yeah-amsterdam.nl and our client intake workflows. Official EU VAT (BTW) identification and full street correspondence details are stated on all formal proposals and 21% BTW invoices.",
        "YEAH Agency Amsterdam（注册于荷兰北荷兰省阿姆斯特丹，荷兰商会 KVK-nummer: 76958663）为本网站（yeah-amsterdam.nl）及客户咨询流程的数据控制方。正式增值税号（BTW-identificatienummer）及完整公司通讯地址均列明于每一份正式报价单与 21% BTW 发票之中。",
        "YEAH Agency Amsterdam (gevestigd te Amsterdam, Noord-Holland, ingeschreven bij de Kamer van Koophandel onder KVK-nummer: 76958663) is de verwerkingsverantwoordelijke voor persoonsgegevens via yeah-amsterdam.nl. Het officiële BTW-identificatienummer en volledige factuuradres staan vermeld op iedere offerte en 21% BTW-factuur."
      ),
    },
    {
      num: "02",
      title: t(
        "Personal Data Collected & Legal Basis (Art. 6 GDPR)",
        "收集的数据范围与欧盟 GDPR 合法性依据",
        "Welke Gegevens Wij Verwerken & Wettelijke Grondslag"
      ),
      body: t(
        "When you submit an inquiry via our booking form, budget estimator, email, WhatsApp, or WeChat, we collect only the details you voluntarily provide: name or company name, reply contact (email, WhatsApp, or WeChat ID), selected service scope, and project brief. We process this exclusively to prepare quotes and execute client agreements (GDPR Art. 6(1)(b) pre-contractual / contractual necessity). For aggregate traffic measurement we use privacy-first, cookie-free Vercel Web Analytics without cross-site profiling or third-party advertising cookies.",
        "当您通过网站预约表单、预算测算器、电子邮件、WhatsApp 或微信联系我们时，我们仅收集您主动填写的资料：您的称呼或公司名称、回复联系方式（邮箱/WhatsApp/微信）、意向业务类型及项目简述。上述信息仅用于为您提供拍摄报价与执行合同（依据 GDPR 第 6(1)(b) 条履约及缔约前必要处理）。网站仅使用无 Cookie 的隐私友好型匿名流量统计，绝不部署任何第三方广告追踪 Cookie。",
        "Wanneer u contact opneemt via het aanvraagformulier, de prijscalculator, e-mail, WhatsApp of WeChat, verwerken wij uitsluitend de door u verstrekte gegevens (naam/bedrijfsnaam, contactgegevens, gekozen discipline en projectomschrijving). Verwerking vindt plaats voor het uitbrengen van een offerte en uitvoering van de overeenkomst (AVG art. 6 lid 1 sub b). Voor anonieme websitestatistieken gebruiken wij uitsluitend cookievrije Vercel Web Analytics zonder tracking- of advertentiecookies."
      ),
    },
    {
      num: "03",
      title: t(
        "NDA, Private & Discreet Filming Confidentiality",
        "私密定制拍摄与 NDA 保密协议保护机制",
        "Geheimhouding, NDA & Besloten Producties (AVG)"
      ),
      body: t(
        "For confidential corporate R&D shoots, pre-launch Kickstarter hardware, memorial livestreams, Dutch Notaris-companion Video Wills, remote property inspections, and EU AVG/GDPR medical or dental clinic filming, YEAH Agency operates under strict NDA-first confidentiality. Private deliverables are hosted on password-protected or encrypted unlisted transfer links and never published in our public portfolio without explicit written consent. Upon written request, raw rushes can be permanently purged 30 to 90 days after final delivery.",
        "针对涉密企业研发拍摄、未上市众筹硬件、私人追思直播、荷兰公证处配合视频遗嘱、跨国验房取证及欧盟医疗/牙科诊所拍摄，我们执行严格的 NDA 保密优先机制。私密成片仅通过加密私密链接或密码保护网盘交付，未经客户书面明确授权，绝不放入任何公开案例或社交媒体展示；客户可要求在交付后 30–90 天内彻底销毁原始拍摄母带。",
        "Voor vertrouwelijke R&D-opnames, niet-uitgebrachte Kickstarter-hardware, besloten uitvaartstreams, videowilsverklaringen, vastgoedinspecties en medische kliniekproducties werken wij strikt onder NDA. Privémateriaal wordt versleuteld en niet-openbaar geleverd en nooit zonder schriftelijke toestemming in ons portfolio geplaatst. Ruwe opnames kunnen op verzoek binnen 30 tot 90 dagen na oplevering definitief worden gewist."
      ),
    },
    {
      num: "04",
      title: t(
        "Third-Party Processors & Retention Periods",
        "第三方数据处理与信息留存期限",
        "Verwerkers & Bewaartermijnen"
      ),
      body: t(
        "Online form inquiries are transmitted via TLS-encrypted HTTPS through our Vercel serverless gateway and Formspree/email mail servers solely to deliver your message to info@yeah-amsterdam.nl. Project correspondence is retained only as long as necessary to service your request, while executed contracts and official 21% BTW invoices are archived for 7 years as required by Dutch Tax Authority (Belastingdienst) statutory law.",
        "在线表单提交经由 HTTPS TLS 加密通道通过我们的服务端与邮件服务转发至 info@yeah-amsterdam.nl，仅用于接收并回复您的需求。项目沟通记录仅在业务所需期间保留；正式合同与 21% BTW 增值税发票将依法按荷兰税务局（Belastingdienst）要求归档保存 7 年。",
        "Online aanvragen worden via versleutelde HTTPS-verbindingen afgeleverd bij info@yeah-amsterdam.nl. Offerte-aanvragen worden niet langer bewaard dan noodzakelijk is voor communicatie en projectuitvoering; facturen en contracten worden conform de wettelijke bewaarplicht van de Belastingdienst 7 jaar gearchiveerd."
      ),
    },
    {
      num: "05",
      title: t(
        "Your Rights Under EU GDPR / Dutch AVG",
        "您在欧盟 GDPR / 荷兰 AVG 下的合法权利",
        "Uw Rechten Onder de AVG / GDPR"
      ),
      body: t(
        "You have the right to request access, correction, portability, restriction, or complete erasure of your personal data at any time by writing to info@yeah-amsterdam.nl. We respond to privacy requests within 14 calendar days. You also retain the right to lodge a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens).",
        "您随时有权向 info@yeah-amsterdam.nl 发送邮件，要求查阅、更正、导出、限制处理或彻底删除您的个人联系数据，我们将在 14 个自然日内回复处理。您同时依法享有向荷兰个人数据保护局（Autoriteit Persoonsgegevens）申诉的权利。",
        "U heeft te allen tijde recht op inzage, correctie, overdracht, beperking of verwijdering van uw persoonsgegevens via info@yeah-amsterdam.nl (reactie binnen 14 kalenderdagen). Daarnaast kunt u een klacht indienen bij de Autoriteit Persoonsgegevens."
      ),
    },
  ];

  const termsSections = [
    {
      num: "01",
      title: t(
        "Quotes, 21% BTW Invoicing & Amsterdam Travel Policy",
        "报价有效期、21% 增值税（BTW）与差旅政策",
        "Offertes, 21% BTW & Reiskostenregeling"
      ),
      body: t(
        "All published starting fees and day rates are stated in EUR excluding 21% Dutch VAT (BTW). Written project quotes remain valid for 14 calendar days. On-location travel inside the Amsterdam Ring A10 motorway perimeter is €0; locations elsewhere in the Netherlands are billed transparently at €0.23–€0.35/km (or actual NS/flight/hotel expenses for multi-country European, US, or China shoots agreed in advance).",
        "官网公示的参考起步价及日薪基准均以欧元计价且不含 21% 荷兰增值税（Excl. 21% BTW）。正式书面报价单有效期为 14 个自然日。阿姆斯特丹 Ring A10 环线以内拍摄免交通费（€0）；荷兰其他城市按 €0.23–€0.35/公里透明计费；欧洲跨国、美国或中国拍摄的差旅及住宿实报实销并在开机前书面确认。",
        "Alle genoemde tarieven zijn in euro's exclusief 21% Nederlandse BTW. Offertes zijn 14 kalenderdagen geldig. Reiskosten binnen de Ring A10 in Amsterdam bedragen €0; daarbuiten in Nederland wordt €0,23–€0,35 per km gerekend (buitenlandse reis- en verblijfkosten worden vooraf overeengekomen)."
      ),
    },
    {
      num: "02",
      title: t(
        "Booking Confirmation, Deposits & Payment Terms",
        "档期锁定定金、付款节点与加急费用",
        "Boeking, Aanbetaling & Betalingstermijn"
      ),
      body: t(
        "Production dates are locked upon written confirmation and a 50% booking deposit (or approved corporate Purchase Order for qualifying enterprise accounts). The remaining 50% balance is invoiced upon master delivery with a standard 14-day payment term via bank transfer (IBAN) on an official KvK/BTW invoice. 24-Hour Emergency Video Rescue dispatches and same-day backup crews are billed at 2× the standard unit rate due to priority stand-by allocation.",
        "拍摄档期需在双方书面确认并支付 50% 项目定金（或大型企业客户签发正式 PO 采购单）后正式锁定；其余 50% 尾款在成片交付时凭正式 KVK/BTW 发票结算（标准账期 14 天，银行 IBAN 转账）。24 小时临时救场与素材抢救服务因需紧急抽调机位与夜班后期，统一按标准单价 2 倍执行。",
        "Draaidagen worden definitief vastgelegd na schriftelijke bevestiging en een aanbetaling van 50% (of goedgekeurde PO voor zakelijke accounts). De resterende 50% wordt gefactureerd bij oplevering van de master met een betalingstermijn van 14 dagen. 24-uurs spoedopdrachten en last-minute crewvervanging worden uitgevoerd tegen 2× het reguliere tarief."
      ),
    },
    {
      num: "03",
      title: t(
        "Rescheduling, Dutch Weather Policy & Cancellations",
        "改期、荷兰天气改期与取消规则",
        "Verplaatsing, Weerbeleid & Annulering"
      ),
      body: t(
        "For exterior shoots in the Netherlands, one weather-related reschedule due to severe rain or high wind warnings is included free of charge when requested at least 24 hours before call time. Client cancellations made 48–24 hours prior to call time incur 50% of crew fees plus non-refundable third-party rentals/permits; cancellations under 24 hours incur 100% of booked crew and rental commitments.",
        "针对荷兰户外拍摄，如遇大雨或强风预警，在开拍前至少 24 小时提出可免费无损改期一次。客户若在开拍前 48–24 小时内取消拍摄，需承担 50% 剧组档期费及已产生的第三方租赁/许可实费；开拍前 24 小时内临时取消需支付 100% 已预定剧组与器材费用。",
        "Voor buitenopnames in Nederland is één kosteloze weersverplaatsing (bij zware regen of wind) inbegrepen mits minimaal 24 uur voor aanvang gemeld. Bij annulering tussen 48 en 24 uur voor aanvang wordt 50% van het crew-tarief en eventuele derdenkosten in rekening gebracht; binnen 24 uur is 100% verschuldigd."
      ),
    },
    {
      num: "04",
      title: t(
        "Turnaround SLA, Revisions & Music Licensing",
        "交付周期保障、修改轮次与商用音乐版权",
        "Oplevertijd, Revisies & Muzieklicenties"
      ),
      body: t(
        "Turnkey commercial packages include master delivery within 7 business days after final shoot day (3–5 business days for AI Commercial campaigns; optional 48h rush delivery for RAI/trade expos), 2 structured revision rounds, and cleared commercial music licensing for digital/web/event playback. Additional out-of-scope structural re-edits or extra animation beyond the 2 included rounds are billed at €75–€110/hr or €550–€800/day.",
        "标准全流程制片套餐均在杀青后 7 个工作日内交付成片（AI 商业短片 3–5 个工作日，RAI 展会可选 48 小时加急回放），包含 2 轮集中修改及合法商用背景音乐授权（涵盖官网、社媒及展会屏幕）。超出约定范围的额外重构剪辑按 €75–€110/小时或 €550–€800/天计费。",
        "Standaard producties worden binnen 7 werkdagen opgeleverd (AI-commercials 3–5 werkdagen; optionele 48-uurs beursspoed beschikbaar), inclusief 2 gestructureerde revisierondes en commerciële muzieklicenties voor online en beursgebruik. Meerwerk buiten de 2 revisierondes wordt gefactureerd tegen €75–€110/uur."
      ),
    },
    {
      num: "05",
      title: t(
        "Copyright, Usage Rights & Dutch Governing Law",
        "成片版权归属、原始素材交付与荷兰法律管辖",
        "Auteursrecht, Gebruiksrechten & Toepasselijk Recht"
      ),
      body: t(
        "Upon full settlement of the final invoice, global commercial digital, web, social media, and trade exhibition usage rights for the delivered master films transfer to the client. Unedited raw camera originals (RAW/LOG rushes) remain studio archive material unless a raw-footage buyout or Shoot-Only Crew package was agreed in writing. All agreements are governed exclusively by the laws of the Netherlands, with competent jurisdiction in Amsterdam.",
        "在结清全部合同尾款后，客户即获得交付成片在全球互联网、社交媒体、官网及线下展会的完整商业使用权。未剪辑的原始相机 LOG/RAW 素材默认由工作室留档，除非双方签订了“纯拍/原始素材买断”协议。本条款受荷兰王国法律专属管辖，任何争议提交阿姆斯特丹主管法院裁决。",
        "Na volledige betaling van de eindfactuur verkrijgt de opdrachtgever het volledige commerciële gebruiksrecht op de opgeleverde masterfilms voor web, social media en beurzen. Ruw beeldmateriaal (RAW/LOG) blijft in eigendom van de studio, tenzij schriftelijk anders overeengekomen (zoals bij Shoot-Only Crew). Nederlands recht is exclusief van toepassing (rechtbank Amsterdam)."
      ),
    },
  ];

  const sections = type === "privacy" ? privacySections : termsSections;

  const accentText = isDark ? "text-[#E54B2B]" : "text-[#D94E28]";
  const borderCls = isDark ? "border-white/10" : "border-[#141413]/12";

  return (
    <div
      className={cn(
        "min-h-screen pt-28 pb-24 px-6 md:px-12",
        isDark ? "bg-[#0B0B0A] text-[#F2F0EA]" : "bg-[#F6F4EF] text-[#141413]"
      )}
    >
      <div className="max-w-4xl mx-auto">
        <div className={cn("flex flex-wrap items-center justify-between gap-4 pb-8 border-b mb-10", borderCls)}>
          <Link
            to="/"
            className={cn(
              "inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest transition-colors",
              isDark ? "text-[#F2F0EA]/65 hover:text-[#E54B2B]" : "text-[#141413]/65 hover:text-[#D94E28]"
            )}
          >
            <ArrowLeft size={13} />
            <span>{t("Back to Studio Overview", "返回工作室主页", "Terug naar Overzicht")}</span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              to="/privacy-policy"
              className={cn(
                "px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-wider border transition-colors",
                type === "privacy"
                  ? isDark
                    ? "bg-[#E54B2B] text-white border-[#E54B2B]"
                    : "bg-[#141413] text-[#F6F4EF] border-[#141413]"
                  : isDark
                  ? "bg-[#131311] text-[#F2F0EA]/75 border-white/15 hover:border-[#E54B2B]"
                  : "bg-white text-[#141413]/75 border-[#141413]/15 hover:border-[#D94E28]"
              )}
            >
              {t("Privacy (GDPR / AVG)", "隐私政策 (GDPR)", "Privacyverklaring")}
            </Link>
            <Link
              to="/terms"
              className={cn(
                "px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-wider border transition-colors",
                type === "terms"
                  ? isDark
                    ? "bg-[#E54B2B] text-white border-[#E54B2B]"
                    : "bg-[#141413] text-[#F6F4EF] border-[#141413]"
                  : isDark
                  ? "bg-[#131311] text-[#F2F0EA]/75 border-white/15 hover:border-[#E54B2B]"
                  : "bg-white text-[#141413]/75 border-[#141413]/15 hover:border-[#D94E28]"
              )}
            >
              {t("Terms & Conditions", "商业条款 (Algemene Voorwaarden)", "Algemene Voorwaarden")}
            </Link>
          </div>
        </div>

        {/* Header */}
        <div className="mb-12">
          <div className={cn("inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] mb-3", accentText)}>
            {type === "privacy" ? <Lock size={13} /> : <Scale size={13} />}
            <span>
              {type === "privacy"
                ? t("EU GDPR · Dutch AVG Compliance", "欧盟 GDPR & 荷兰 AVG 合规声明", "AVG / GDPR Privacyverklaring")
                : t("Dutch B2B Production Terms", "荷兰商业拍摄与交付通用条款", "Algemene Voorwaarden · Nederland")}
            </span>
          </div>

          <h1
            className={cn(
              "text-3xl sm:text-5xl leading-tight mb-4",
              isDark ? "font-display font-semibold tracking-tight text-white" : "font-serif font-normal text-[#141413]"
            )}
          >
            {type === "privacy"
              ? t("Privacy Policy & Confidentiality Notice", "隐私政策与客户数据保密声明", "Privacyverklaring & Geheimhouding")
              : t("Terms & Conditions (Algemene Voorwaarden)", "商业制片服务通用条款与交付协议", "Algemene Voorwaarden")}
          </h1>

          <div className={cn("flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono pt-2", isDark ? "text-[#F2F0EA]/65" : "text-[#141413]/65")}>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={13} className={accentText} />
              YEAH Agency Amsterdam · KVK-nummer: 76958663
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FileText size={13} className={accentText} />
              {t("21% BTW Invoicing · Amsterdam, NL", "21% BTW 正规发票 · 荷兰阿姆斯特丹", "21% BTW Facturatie · Amsterdam, NL")}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} className={accentText} />
              {t("Effective: December 2026", "生效更新：2026 年 12 月", "Bijgewerkt: december 2026")}
            </span>
          </div>
        </div>

        {/* Clause List */}
        <div className="space-y-6 mb-14">
          {sections.map((sec) => (
            <section
              key={sec.num}
              className={cn(
                "border p-6 sm:p-8",
                isDark ? "bg-[#131311] border-white/10" : "bg-white border-[#141413]/12"
              )}
            >
              <div className={cn("text-[11px] font-mono uppercase tracking-widest mb-2", accentText)}>
                {t("Article", "条款", "Artikel")} {sec.num}
              </div>
              <h2 className={cn("text-xl sm:text-2xl mb-3", isDark ? "font-display font-semibold text-white" : "font-serif text-[#141413]")}>
                {sec.title}
              </h2>
              <p className={cn("text-sm font-light leading-relaxed", isDark ? "text-[#F2F0EA]/80" : "text-[#141413]/80")}>
                {sec.body}
              </p>
            </section>
          ))}
        </div>

        {/* Bottom Corporate Contact Card */}
        <div
          className={cn(
            "p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6",
            isDark ? "bg-[#131311] border border-white/12 text-[#F2F0EA]" : "bg-[#161514] text-[#F6F4EF]"
          )}
        >
          <div>
            <span className={cn("text-[11px] font-mono uppercase tracking-widest block mb-1.5", accentText)}>
              {t("Corporate Compliance Desk", "法务与企业合规对接", "Juridisch & Zakelijk Contact")}
            </span>
            <p className="text-sm text-[#F2F0EA]/85 font-light max-w-xl">
              {t(
                "Need a countersigned NDA, formal PDF quote with our full street address & EU VAT (BTW) number, or vendor onboarding packet? Contact our Amsterdam desk directly.",
                "如需签署双语 NDA 保密协议、开具带完整街道地址与欧盟 BTW 税号的正式 PDF 报价单或供应商准入资料，请直接联系我们。",
                "Een ondertekende NDA, offerte met volledig vestigingsadres & BTW-nummer of leveranciersformulier nodig? Neem direct contact op."
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="mailto:info@yeah-amsterdam.nl"
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2.5 text-white font-mono text-xs uppercase tracking-wider transition-colors",
                isDark ? "bg-[#E54B2B] hover:bg-white hover:text-[#0B0B0A]" : "bg-[#D94E28] hover:bg-white hover:text-[#141413]"
              )}
            >
              <Mail size={13} /> info@yeah-amsterdam.nl
            </a>
            {onOpenContact && (
              <button
                type="button"
                onClick={() =>
                  onOpenContact(
                    "video-production",
                    type === "privacy" ? "NDA / GDPR Privacy Request" : "Formal Quote & B2B Terms Request"
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white hover:text-[#0B0B0A] text-white font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                <Mail size={13} /> {t("Request Packet", "索取书面文件", "Document Aanvragen")}
              </button>
            )}
            <a
              href="https://wa.me/31613939949"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white hover:text-[#0B0B0A] text-white font-mono text-xs uppercase tracking-wider transition-colors"
            >
              <MessageCircle size={13} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
