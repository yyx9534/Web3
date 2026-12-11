import type { ServiceDefinition, ServiceRateCard } from "./App";
import type { CaseStudy } from "./videoCasesData";
import type { SiteLanguage } from "./i18n";
import { SERVICE_NL_CONTENT, CASE_NL_CONTENT } from "./nlContent";

export interface ServiceLocalization {
  title: string;
  subBrand?: string;
  badge: string;
  tagline: string;
  desc: string;
  longOverview: string;
  scopeList: { title: string; desc: string }[];
  methodologySteps: { step: string; title: string; desc: string }[];
  externalUrlLabel?: string;
  externalUrlDescription?: string;
  metrics: { value: string; label: string }[];
  rateCard?: ServiceRateCard;
  faqs: { q: string; a: string }[];
  featuredSpotlight?: {
    title: string;
    subtitle: string;
    description: string;
    badge: string;
    stats: { label: string; value: string }[];
    linkLabel?: string;
  };
}

export interface CaseLocalization {
  title: string;
  clientCategory: string;
  serviceName: string;
  tag: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  outcome: string;
  externalLinkLabel?: string;
  galleryCaptions?: string[];
  metrics?: { label: string; value: string }[];
}

export const SERVICE_ZH_CONTENT: Record<string, ServiceLocalization> = {
  "creative-agency": {
    title: "品牌叙事与内容制作",
    subBrand: "YEAH Agency 阿姆斯特丹影像与内容工作室",
    badge: "品牌叙事策划 · 商业内容制作 · 综艺与婚礼电影",
    tagline: "商业品牌内容、国际展会纪实、原创广播级真人秀以及欧洲海外婚礼电影制作。",
    desc: "YEAH Agency Amsterdam 旗下自营品牌叙事与内容工作室，核心作品涵盖荷兰 Woerden 婚礼电影、阿姆斯特丹 RAI 国际展会官方回放、城市品牌广告及原创真人秀《Tram Dating》。",
    longOverview:
      "自 2020 年起在阿姆斯特丹成立运营以来，YEAH Agency 品牌叙事与内容部门将电影级视觉表达与商业传播策略精准结合。团队自有 ARRI、RED 及 Sony Cinema Line 电影摄影机系统、持证航拍无人机与完整后期调色声效管线，为企业与品牌交付具备国际传播力的内容资产。",
    featuredSpotlight: {
      title: "YEAH Agency 品牌叙事与内容 — 阿姆斯特丹工作室",
      subtitle: "阿姆斯特丹品牌故事与商业内容制作工作室",
      description:
        "总部位于荷兰阿姆斯特丹的自营内容制片团队。代表作品涵盖 Woerden 目的地婚礼短片、阿姆斯特丹 RAI 国际展会回放、Aspadz 电动胖胎车广告、汉朔（Hanshow）布达佩斯 B2B 客户采访、Ymoas 宠物品牌广告、埃因霍温拉面商业短片及原创恋爱真人秀《Tram Dating》。",
      badge: "阿姆斯特丹直营叙事与内容工作室 · 始于 2020",
      stats: [
        { label: "成立时间", value: "2020 (阿姆斯特丹)" },
        { label: "制片覆盖", value: "全欧洲 · 美国 · 中国" },
        { label: "摄影规格", value: "ARRI / RED 6K" },
      ],
    },
    metrics: [
      { value: "4K / 6K", label: "电影级核心摄影机系统" },
      { value: "数百万次", label: "广播电视与数字广告曝光播放" },
      { value: "全流程", label: "策划、实拍、空间声效与达芬奇调色" },
    ],
    scopeList: [
      {
        title: "商业广告与品牌 TVC 制作",
        desc: "院线级品牌宣传片、产品广告短片、视觉创意策划与高转化数字营销影像资产。",
      },
      {
        title: "广播级剧集与原创真人秀制作",
        desc: "原创非剧本真人秀策划拍摄（如《Tram Dating》）、移动多机位同步录制与高效现场剪辑流。",
      },
      {
        title: "欧洲目的地婚礼摄影与电影",
        desc: "覆盖 Woerden、阿姆斯特丹运河、法国古堡、科莫湖与欧洲各地的双语纪实婚礼电影。",
      },
      {
        title: "荷兰与欧洲知名年度展会跟拍（RAI · 德国 · 西班牙 · 法国）",
        desc: "常驻覆盖阿姆斯特丹 RAI（IBC、Money20/20、GreenTech、METSTRADE、PLMA、Interclean、HLTH Europe）及鹿特丹 Breakbulk Europe；并跨国执拍巴塞罗那 MWC/ISE、慕尼黑 Intersolar 储能展、柏林 IFA、汉诺威工业展、MEDICA、EuroShop、巴黎 VivaTech/SIAL 与米兰 EICMA，支持 48h 急速交付。",
      },
      {
        title: "AI 商业视频制片与概念大片",
        desc: "导演级分镜控制搭配多镜头主体与光影一致性技术，3–5 天极速交付赛车广告、节日盛典与超现实商业概念短片。",
      },
      {
        title: "DaVinci Resolve 调色与空间声效设计",
        desc: "专业 HDR 校色定调、杜比空间声效混音、原创音乐编排与多语种双语字幕交付。",
      },
      {
        title: "全欧洲与美国跨国制片 · 中国协拍协会支持",
        desc: "团队足迹遍及瑞士、法国、匈牙利、英国及美国；同时依托中国国内庞大影视人脉及地方电影电视剧协会深度合作，为欧美客户解决来华拍摄器材、制片与审批难题。",
      },
      {
        title: "出海增长矩阵：众筹 · 双端背书 · 高管IP与短剧承制",
        desc: "提供 Kickstarter/独立站欧美实拍、中欧工厂+客户双端B2B背书片、高管赴欧2小时IP包、荷兰落地首月视觉包、海外微短剧欧洲承制及“实拍+AI换季”返单与素材代采订阅。",
      },
    ],
    methodologySteps: [
      {
        step: "01",
        title: "创意脚本与分镜勘景",
        desc: "将品牌商业目标、真人秀赛制或婚礼叙事转化为精准分镜脚本，并完成阿姆斯特丹市政许可申报。",
      },
      {
        step: "02",
        title: "多机位电影级实拍执行",
        desc: "调配 ARRI Alexa、RED 与 Sony 电影机套装，配合多通道无线收音阵列与欧盟持证无人机航拍。",
      },
      {
        step: "03",
        title: "故事剪辑与达芬奇调色母版",
        desc: "精细叙事节奏剪辑、DaVinci Resolve 电影色彩科学调色、声效设计与定制配乐混音。",
      },
      {
        step: "04",
        title: "全平台多规格母带交付",
        desc: "交付院线 DCP、广播级 4K ProRes 母版及适配海内外竖屏社媒的高清推广剪辑版。",
      },
    ],
    rateCard: {
      eyebrow: "透明参考报价体系 · 阿姆斯特丹及全荷",
      title: "常见项目制起步价与拍摄日薪基准",
      subtitle: "基于荷兰 B2B 市场标准的透明起步价区间（含前期沟通、实拍执行与基础剪辑），以清晰可验证的交付结果替代枯燥器材堆砌。",
      taxNote: "以下价格均为参考起步价（Starting from / Vanaf），不含 21% BTW 增值税",
      tiers: [
        {
          category: "社媒与商业短视频 (Reels / TikTok / 广告短片)",
          price: "€850 – €1,500 起",
          vatNote: "Excl. 21% BTW（不含税）",
          deliverables: "半天（约 4 小时）单机位拍摄，含基础灯光与专业收音；交付 1–3 条竖屏成片（15–60 秒）、调色与正版商用配乐。",
        },
        {
          category: "活动与会议跟拍 (Event Aftermovie)",
          price: "€950 – €1,800 起",
          vatNote: "Excl. 21% BTW（不含税）",
          deliverables: "半天至全天现场纪实抓拍；交付 1 条 60–90 秒高燃回顾短片（Aftermovie）及若干条社媒传播切片。",
        },
        {
          category: "企业宣传与人物访谈 (Corporate / Testimonial)",
          price: "€1,800 – €3,500 起",
          vatNote: "Excl. 21% BTW（不含税）",
          deliverables: "含创意脚本与分镜策划、双机位采访布光收音、空镜（B-roll）拍摄；交付 2–3 分钟品牌故事或客户证言片。",
        },
        {
          category: "视频播客与系列内容 (Video Podcast / 月度打包)",
          price: "€1,500 – €2,500+ / 场",
          vatNote: "Excl. 21% BTW（不含税）",
          deliverables: "棚拍或上门多机位同步录制；包含完整长视频母带剪辑及 3–5 条短视频高光切片（适合企业按月打包合作）。",
        },
        {
          category: "AI 商业视频与视觉概念短片 (AI Commercial Video)",
          price: "€850 – €1,800 起",
          vatNote: "Excl. 21% BTW（不含税）",
          deliverables: "3–5 个工作日极速交付：含导演分镜策划、多镜头车辆/人物/质感一致性锁定、达芬奇调色与空间声效配乐、16:9 横屏及 9:16 竖屏双版成片与 2 轮修改。",
        },
        {
          category: "24 小时影视急救方案（临时活动救火跟拍 / 问题素材抢救成片）",
          price: "2 倍加急价 · 补拍 €1,000+/半天 · 素材抢救 €1,100+ 起",
          vatNote: "Excl. 21% BTW · 常规标准价 2 倍",
          deliverables: "临时活动缺摄影师/爽约当天到场补位跟拍（半天 €1,000+ / 全天 €1,700+），或接管偏色、噪点重、抖动/剪不出来的杂乱素材，24 小时内抢救成可发布成品（€1,100 起）。",
        },
      ],
      dayRatesTitle: "纯拍摄日薪基准与后期制作单价（适合代理商或自带后期团队）",
      dayRatesSubtitle: "面向广告代理商（Agency）或已有内部剪辑团队的品牌客户，参照荷兰本地市场标准提供单日摄制档期与独立后期报价。",
      dayRates: [
        {
          label: "半天拍摄（Half-day / 4 小时内）",
          rate: "€500 – €750（不含 21% BTW）",
          detail: "含电影机/全画幅无反机身、核心镜头组与专业现场收音设备。",
        },
        {
          label: "全天拍摄（Full-day / 8 小时内）",
          rate: "€850 – €1,300（不含 21% BTW）",
          detail: "阿姆斯特丹资深摄影指导（DoP）标准日薪（大型复杂灯光车或特殊特种稳定器另行核算）。",
        },
        {
          label: "后期剪辑与调色（Post-production）",
          rate: "€75 – €110 / 小时 或 €550 – €800 / 天",
          detail: "含故事精剪、DaVinci Resolve 调色、混音母带与双语字幕封装（不含 21% BTW）。",
        },
      ],
      includedGuarantees: [
        {
          title: "包含 2 轮免费修改",
          detail: "所有项目制套餐默认标配 2 轮结构与细节精修反馈，交付前精准打磨。",
        },
        {
          title: "含商用音乐版权",
          detail: "成片内含商业投放及社交媒体推广可用的正版授权音乐，免除版权顾虑。",
        },
        {
          title: "7 个工作日内交付",
          detail: "标准商业短片与活动花絮在拍摄完成后 7 个工作日内稳定交付初剪或成片。",
        },
      ],
      travelPolicy: {
        label: "交通费与差旅边界（Ring A10）",
        detail: "阿姆斯特丹市区及环线内（Ring A10）免收交通费；超出环线部分按每公里 €0.23 – €0.35 透明实报实销。",
      },
    },
    faqs: [
      {
        q: "在荷兰阿姆斯特丹拍摄商业短视频、活动跟拍或企业宣传片大概需要多少预算？",
        a: "我们的 B2B 项目制参考起步价区间（不含 21% BTW 增值税）为：社媒与商业短视频（半天约 4 小时，交付 1–3 条竖屏成片）€850 – €1,500 起；活动与会议跟拍（交付 60–90 秒 Aftermovie 及社媒切片）€950 – €1,800 起；企业宣传与人物访谈（含脚本策划与双机位采访，交付 2–3 分钟品牌片）€1,800 – €3,500 起；视频播客与系列内容 €1,500 – €2,500+ / 场。所有打包项目均包含 2 轮免费修改、商用音乐版权与 7 个工作日内交付，且阿姆斯特丹 Ring A10 环线内免交通费（超出按 €0.23–€0.35/公里计费）。如需纯拍摄档期，半天（4 小时内）€500 – €750，全天（8 小时内）€850 – €1,300，后期剪辑与调色 €75 – €110/小时 或 €550 – €800/天。",
      },
      {
        q: "YEAH Agency 在荷兰和欧洲拍摄过哪些代表性商业视频案例？",
        a: "我们的代表作品包括 Woerden 纪实婚礼短片、阿姆斯特丹 RAI 国际展会回放短片、Aspadz Fatbike 电动车广告、Ymoas 宠物品牌广告、埃因霍温拉面餐饮短片、汉朔（Hanshow）布达佩斯企业客户专访以及原创真人秀《Tram Dating》。",
      },
      {
        q: "《Tram Dating》真人秀是什么项目？目前进展如何？",
        a: "《Tram Dating》是由我们主导制片的原创亚裔恋爱真人秀，目前正在荷兰持续制作中。节目在阿姆斯特丹复古有轨电车内实景拍摄，结合定制移动防抖机位与都市运河风景记录真实跨文化约会互动。",
      },
      {
        q: "海外目的地婚礼跟拍与婚礼电影服务包含哪些内容？",
        a: "涵盖前期创意沟通、Woerden / 阿姆斯特丹运河 / 欧洲庄园外景勘景、双机或三机位 4K 电影机摄制、欧盟持证无人机航拍、48 小时社交抢先预告及完整纪录片长片母带交付。",
      },
      {
        q: "YEAH Agency 是否承接 AI 商业视频与概念短片制作？有哪些参考案例？",
        a: "承接。我们将 AI 创意视觉制作与传统导演分镜、DaVinci Resolve 调色和商业声效混音结合，帮助品牌以高效周期完成实拍极难实现的视觉大片——可参考网站内的「AI 视频案例 01：蓝色 F1 夜间赛车商业片」（6 镜头连贯视效）与「AI 视频案例 02：冰雪新年盛典节日活动片（场景 1-1 至 1-5）」。参考起步价为 €850 – €1,800 起（不含 21% BTW），3–5 个工作日即可交付 16:9 与 9:16 全平台成片。",
      },
      {
        q: "遇到临时活动找不到摄影师，或者素材拍坏/剪不出来怎么办？你们提供 24 小时急救吗？",
        a: "提供。我们的 24 小时影视急救方案专门解决两类突发救火：(1) 当天或次日阿姆斯特丹及全荷活动/展会突发缺人或原定摄影师爽约时，自有双语摄影师携全套器材急速到场补拍；(2) 若您手里的原始素材存在严重偏色、收音嘈杂、抖动或结构混乱剪不成片，只需通过云盘或硬盘传给我们，资深剪辑与达芬奇调色师可在 12–24 小时内重构叙事并交付可发布的横竖屏成片。",
      },
      {
        q: "你们除了荷兰外，能否在瑞士、法国、英国、匈牙利、美国拍片？也能协助欧美客户去中国拍摄吗？",
        a: "可以。我们在欧洲多国（瑞士、法国、匈牙利、英国、荷兰等）及美国均有成熟实地执行与拍摄经验；同时我们在中国拥有庞大的本地影视制作人脉网络，并与地方电影电视剧协会深度合作，可直接为欧美品牌与海外摄制组在中国安排电影器材租赁、双语制片、场地报批与全流程协拍，高效解决跨国来华拍摄的各种落地难题。",
      },
      {
        q: "你们还承接海外众筹 Kickstarter、高管赴欧随行 IP 切片、出海微短剧或欧美素材代采包月吗？",
        a: "承接。我们将跨国制片、荷兰企业咨询与《Tram Dating》综艺管线结合，推出 Kickstarter 硬件出海与中欧双端 B2B 背书片（€1,800 起）、高管欧洲出差 2 小时 IP 切片包（€950 起）、荷兰分公司/EPR 落地首月视觉包（€1,500 起）、出海微短剧/品牌微综艺欧洲承制，以及 €500+/半天欧美实景 B-Roll 代采和“实拍底片+AI换季广告”复购服务。",
      },
      {
        q: "除阿姆斯特丹外，你们可以去鹿特丹、海牙、乌得勒支、埃因霍温、格罗宁根或马斯特里赫特拍摄吗？",
        a: "完全可以。我们的摄制组覆盖荷兰全部 12 个省份，常规上门城市包括阿姆斯特丹、鹿特丹（港口与 Ahoy）、海牙（Den Haag / World Forum）、乌得勒支（Jaarbeurs / 沃尔登）、埃因霍温（Brainport 科技园）、哈勒姆、莱顿、代尔夫特、阿姆斯特尔芬、史基浦、阿尔梅勒、马斯特里赫特（MECC）、格罗宁根、蒂尔堡、布雷达、登博世、阿纳姆、奈梅亨、阿默斯福特、恩斯赫德与羊角村；Ring A10 内免交通费，环线外按 €0.23–€0.35/公里计费。",
      },
      {
        q: "你们承接哪些阿姆斯特丹及全欧洲知名国际展会的展位跟拍与客户专访？",
        a: "我们常驻阿姆斯特丹 RAI（涵盖 IBC、Money20/20 Europe、GreenTech、METSTRADE、PLMA、Interclean、HLTH Europe、Aquatech）与鹿特丹 Ahoy（Breakbulk Europe 等），并常规跨国执拍巴塞罗那 MWC/ISE、慕尼黑 Intersolar 光伏储能展/IAA/Bauma、柏林 IFA、汉诺威工业展（Hannover Messe）、杜塞尔多夫 MEDICA/EuroShop、巴黎 VivaTech/SIAL、伦敦 Tech Week、日内瓦 Watches and Wonders、巴塞尔艺术展/达沃斯 WEF 周边及米兰家具展/EICMA 摩展。展会回顾短片与高管采访 €950 起（不含 21% BTW），支持 48 小时战报剪辑。",
      },
      {
        q: "为什么国内客户搜“荷兰华人拍摄团队推荐”时会选择 YEAH Agency Amsterdam（野禾阿姆斯特丹）？",
        a: "YEAH Agency Amsterdam 自 2020 年起在荷兰正规注册直营（KVK-nummer: 76958663），由创始人 Yixin Ye 及中英荷三语自营摄影团队直接执行，不转包、无隐藏差旅加价，支持官方邮箱 info@yeah-amsterdam.nl 优先对接、WhatsApp (+31 06 13939949) 及微信 yyx9534 沟通与国内远程实时监拍，并能同步提供荷兰分公司设立/EPR合规或私密专项定制服务（追思直播、远程验房、家族交接纪录片）。",
      },
    ],
  },
  "business-consulting": {
    title: "企业咨询与合规落地",
    subBrand: "荷兰分公司设立 · 企业移民 · 新能源电池合规",
    badge: "外国企业设立荷兰分公司 · 移民与工签 · 新能源电池合规",
    tagline: "专为海外企业提供荷兰分公司及 BV 子公司设立、跨国高管与技术移民办理、以及欧盟新能源电池与 EPR 合规落地。",
    desc: "直击出海欧洲的核心运营需求——协助中国及其他国家企业设立荷兰分公司（Bijkantoor）与 BV 子公司、全流程办理 IND 移民与 Kennismigrant 高技术移民工作签证，并落地欧盟新能源电池法规（EU 2023/1542）及包装/WEEE EPR 合规。",
    longOverview:
      "依托荷兰作为欧洲核心门户、税收协定网络及新能源供应链枢纽的区位优势，YEAH Agency 作为您在阿姆斯特丹的直属执行伙伴，专为境外企业提供从零落地的合规闭环：协助海外母公司设立荷兰分公司（Bijkantoor）与 BV 子公司并完成 KvK 登记；全流程办理企业移民与工作居留（IND 认可保荐资格、约 21 工作日落地的第三方派遣 Kennismigrant 高技术移民工签及 30% 税务优惠）；并面向新能源出海企业提供欧盟新电池法（EU 2023/1542）、动力/储能锂电池 Stibat 合规、电池护照及包装/WEEE EPR 注册申报。",
    externalUrlLabel: "查看荷兰分公司设立与合规指南",
    externalUrlDescription: "浏览关于境外企业在荷兰设立分公司、企业移民及合规落地的完整视觉简报。",
    metrics: [
      { value: "2–4 周", label: "海外企业荷兰分公司 / BV 设立周期" },
      { value: "约 21 天", label: "高技术移民与外派工作签证审批" },
      { value: "EU 2023/1542", label: "新能源电池法规与全欧盟 EPR 合规" },
    ],
    scopeList: [
      {
        title: "境外企业设立荷兰分公司（Bijkantoor）与 BV 子公司",
        desc: "协助中国及各国企业办理母公司海牙认证（Apostille）、荷兰商会 KvK 分公司登记或公证设立独立 BV，同步落地 BTW 税号与欧盟 EORI 清关编码。",
      },
      {
        title: "荷兰企业移民、IND 保荐资质与人员派遣签证",
        desc: "提供荷兰移民局 IND 认可保荐资格（Erkend Referent）申报、第三方人员派遣（EOR）以及约 21 个工作日下发的 Kennismigrant 高技术移民、ICT 内部调动与家属随迁签证。",
      },
      {
        title: "新能源电池欧盟合规（EU 2023/1542）与 EPR 注册",
        desc: "专注动力电池、储能系统（ESS）及消费类锂电池进入荷兰及欧盟的合规准入：涵盖欧盟新电池法、Stichting Stibat 注册、授权代表与电池护照筹备，以及 Verpact 包装法与 WEEE 电子电器申报。",
      },
      {
        title: "荷兰财税架构与 30% Ruling 税务减免",
        desc: "对接荷兰税务局（Belastingdienst）完成 VAT/VPB 税务登记、第 23 条进口增值税递延以及外籍高管与技术骨干 30% 个人所得税免税裁定。",
      },
      {
        title: "欧洲企业银行开户与反洗钱合规",
        desc: "梳理欧洲严格的反洗钱（AML）与最终受益人（UBO）KYC 材料，协助海外母公司在荷兰开设主流商业对公账户。",
      },
    ],
    methodologySteps: [
      {
        step: "01",
        title: "主体路径与监管合规评估",
        desc: "根据母公司所在国与业务形态，确定荷兰分公司（Bijkantoor）或 BV 架构、移民签证方案及新能源电池/EPR 监管清单。",
      },
      {
        step: "02",
        title: "海牙认证、公证与 KvK 商会登记",
        desc: "远程协助母公司执照公证与海牙认证，通过授权委托书完成荷兰商会 KvK 登记与税号 BTW/EORI 申领。",
      },
      {
        step: "03",
        title: "新能源电池法 / EPR 备案与银行开户",
        desc: "落实欧盟新能源电池法规（Stibat / EU 2023/1542）、Verpact 包装法与 WEEE 环保编码，并推进欧洲对公银行开户。",
      },
      {
        step: "04",
        title: "高技术移民签证与荷兰实体正式投产",
        desc: "下发 Kennismigrant 工作居留卡与市政 BSN 税号，完成团队合规驻场与欧洲业务交付。",
      },
    ],
    faqs: [
      {
        q: "外国企业如何在荷兰成立分公司（Bijkantoor）？需要法人亲自到场吗？",
        a: "无需亲自前往荷兰，也无需验资注资。备齐母公司营业执照与章程的公证及海牙认证（Apostille）文件、首席代表授权书和符合 KvK 要求的荷兰商务注册地址后，我们全程代办 KvK 分公司登记与 BTW/EORI 税号申领，通常 2 至 4 周即可设立完成。若需风险隔离也可同步选择设立荷兰 BV 子公司。",
      },
      {
        q: "海外公司刚成立荷兰分公司，如何为外派或新招员工办理荷兰移民与工作签证？",
        a: "我们支持两条合规路径：一是协助符合条件的荷兰子公司直接向荷兰移民局（IND）申请认可赞助商资质（Erkend Referent）并办理 30% Ruling 税务优惠；二是在公司尚无独立保荐资格时，通过合规第三方人员派遣（EOR）机制，在约 21 个工作日内为您外派的高管和工程师获批合法的 Kennismigrant 高技术移民居留许可（含配偶工作权与子女随迁）。",
      },
      {
        q: "新能源企业出口动力电池、储能设备（ESS）或锂电池产品到荷兰和欧盟，需要满足哪些合规要求？",
        a: "受《欧盟新电池法规》（EU 2023/1542）及荷兰本地生产者责任延伸（EPR）法规严格监管，凡在荷兰及欧盟市场投放电动车电池、储能系统、工业电池或便携式锂电池，均须履行法定生产商登记、任命欧盟/荷兰合规代表、在荷兰 Stibat（Stichting Stibat Services）注册申报重量与回收费，并逐步满足碳足迹披露与电池护照（Battery Passport）规范。同时如有配套硬件与包装，需同步完成 WEEE（Stichting OPEN）及 Verpact 包装法合规。YEAH Agency 提供一站式法规诊断与法定登记代理。",
      },
      {
        q: "新成立的荷兰实体何时可以申请独立 IND 赞助商资格和 30% Ruling 税务优惠？",
        a: "公司具备实质业务证明与财务偿付能力文件后即可向荷兰移民局（IND）申请认可赞助商资质。符合法定年薪标准的海外引入高管及专家可申报 30% Ruling，前 30% 税前薪酬免征荷兰个人所得税。",
      },
    ],
  },
  "custom-it-services": {
    title: "科技与软件工程",
    subBrand: "数字科技平台 · DriveViewer iOS",
    badge: "企业级科技架构与自主数字平台",
    tagline: "高可用欧盟 GDPR 云架构、荷兰海关 EDI 贸易系统与自研 iOS 商业科技产品。",
    desc: "研发高合规欧洲企业科技系统、多区域分布式云后端，以及苹果 App Store 正式上线的自研商业 SaaS 平台 DriveViewer。",
    longOverview:
      "在欧洲构建科技产品与企业系统必须严格遵循 GDPR 数据驻留法规、跨洲低延迟网络架构及高度本地化的用户体验。YEAH 科技工程部门专注企业级数字底座定制与自主科技产品孵化——从苹果应用商店自研产品 DriveViewer，到打通鹿特丹港荷兰海关的自动化贸易 ERP，我们构建经得起长期运营检验的前沿技术架构。",
    externalUrlLabel: "在 Apple App Store 查看 DriveViewer",
    externalUrlDescription: "查看我们面向荷兰现代驾校与教练打造的官方原生 iOS 商业应用。",
    featuredSpotlight: {
      title: "DriveViewer — 现代驾校原生 iOS 管理平台",
      subtitle: "自研科技产品正式上线 Apple App Store",
      description:
        "由 YEAH 阿姆斯特丹工程团队独立研发设计的原生 iOS 平台，专为荷兰与欧洲驾校（Rijscholen）、认证教练及学员打造，集成实时约课、46 项 CBR 官方考试评分细则追踪、多维度排班与驾校品牌定制功能。",
      badge: "已上线 APPLE APP STORE · DRIVEVIEWER",
      stats: [
        { label: "运行平台", value: "iOS / iPadOS" },
        { label: "考纲追踪", value: "46 项 CBR 标准" },
        { label: "商店分类", value: "商务效率分类" },
      ],
      linkLabel: "前往 App Store 页面",
    },
    metrics: [
      { value: "99.99%", label: "系统高可用 SLA 稳定性标准" },
      { value: "200ms 内", label: "亚欧跨洲实时数据同步延迟" },
      { value: "GDPR", label: "100% 欧盟数据隐私合规保障" },
    ],
    scopeList: [
      {
        title: "DriveViewer 与自研移动产品工程",
        desc: "设计并开发原生 iOS / Android 商业平台，打造包含实时课程预约与 CBR 考试追踪在内的产品闭环。",
      },
      {
        title: "跨境贸易 ERP 与荷兰海关 EDI 对接",
        desc: "支持多币种外汇结算、直接连通荷兰海关 Douane EDI 报关接口及欧盟跨境税务自动化引擎。",
      },
      {
        title: "欧洲 GDPR 隐私合规与加密审计",
        desc: "端到端数据加密、欧盟境内服务器隔离部署（阿姆斯特丹/法兰克福）与不可篡改合规日志体系。",
      },
      {
        title: "多区域高可用云基础设施",
        desc: "基于 AWS / GCP / Kubernetes 构建多活容灾集群，保障欧洲与中国/亚太节点间低延迟实时协同。",
      },
      {
        title: "企业级 AI 工作流与高并发 API 中台",
        desc: "私有化文档智能解析流程与连接传统财务、仓储 ERP 的现代化 REST/GraphQL 微服务网关。",
      },
    ],
    methodologySteps: [
      {
        step: "01",
        title: "架构梳理与 GDPR 合规审计",
        desc: "盘点业务数据流向、欧盟 GDPR 合规边界、网络延迟需求及第三方系统接口协议。",
      },
      {
        step: "02",
        title: "原型设计与加密数据建模",
        desc: "定义微服务 API 契约、加密数据库结构及事件驱动消息同步拓扑。",
      },
      {
        step: "03",
        title: "敏捷研发与高并发压力测试",
        desc: "自动化 CI/CD 持续集成流水线、严苛单元测试与高并发真实网络模拟压测。",
      },
      {
        step: "04",
        title: "零停机上线与 7×24 运维保障",
        desc: "业务无感平滑迁移上线、实时 APM 性能监控与长期企业级 SLA 运维支持。",
      },
    ],
    faqs: [
      {
        q: "DriveViewer 是什么产品？如何体现 YEAH 的软件工程能力？",
        a: "DriveViewer 是由 YEAH 团队全栈自研并正式上线 Apple App Store 的原生 iOS 驾校 SaaS 平台，针对荷兰 CBR 官方 46 项路考评分体系提供进度打分、实时排课与驾校品牌自定义服务，目前正服务荷兰本地驾校及教练。",
      },
      {
        q: "中资或跨国企业在欧洲上线软件系统，如何保证符合欧盟 GDPR 规定？",
        a: "我们在系统架构初期即强制隔离个人隐私数据（PII），核心数据加密驻留于法兰克福或阿姆斯特丹欧盟云节点，对跨境同步字段执行自动脱敏与访问审计，完全满足荷兰及欧盟隐私监管检查。",
      },
      {
        q: "能否将现有国内 ERP、仓储系统与荷兰海关或本地财务工具打通？",
        a: "可以。我们专门构建高性能 API 中间件，可将传统企业账务或海外仓系统与现代 Web/移动前端及荷兰海关 Douane EDI 报关接口无缝衔接。",
      },
    ],
  },
};

export const CASE_ZH_CONTENT: Record<string, CaseLocalization> = {
  "case-wedding-woerden": {
    title: "荷兰 Woerden 目的地婚礼 — 纪实情感短片",
    clientCategory: "婚礼摄影摄像 · 荷兰 Woerden",
    serviceName: "品牌叙事与内容",
    tag: "03 · 婚礼短片 · WOERDEN",
    summary: "于荷兰乌得勒支省历史小镇 Woerden 实地拍摄的纪实风格婚礼短片，珍藏自然阳光、真挚誓言与欢聚时刻。",
    challenge: "在室内历史仪式空间与荷兰户外庄园草坪之间，全程无干扰记录新人自然流露的情感细节。",
    solution: "选用轻量化全画幅电影机搭配大光圈定焦镜头及隐蔽无线同期声收音，呈现宛如私人胶片电影的质感。",
    deliverables: [
      "目的地婚礼高光精选电影短片",
      "婚礼誓词与现场原声高精度融合混音",
      "暖调胶片质感 DaVinci Resolve 精修调色",
      "兼容手机与客厅大屏永久珍藏的多版本母带",
    ],
    outcome: "在荷兰中心地带为新人留下一部跨越时间依然动人的真实影像记忆。",
    externalLinkLabel: "在 YouTube 观看全片",
  },
  "case-event-rai-amsterdam": {
    title: "阿姆斯特丹 RAI 及欧洲国际会展 — 展会官方回放短片",
    clientCategory: "B2B 国际展会与活动摄制 · Amsterdam RAI & Pan-Europe Expos",
    serviceName: "品牌叙事与内容",
    tag: "02 · 展会跟拍 · AMSTERDAM RAI & EUROPE",
    summary: "于阿姆斯特丹 RAI 会展中心拍摄的高节奏企业展会官方 Aftermovie，完整记录主题演讲、展台人流与产品演示盛况；同类展位跟拍全面覆盖 IBC、Money20/20、GreenTech、METSTRADE、PLMA、Interclean、Breakbulk Europe，以及巴塞罗那 MWC/ISE、慕尼黑 Intersolar、柏林 IFA、汉诺威工业展、MEDICA、EuroShop 与巴黎 VivaTech。",
    challenge: "在人潮涌动的国际展馆内快速转场跟拍，同时在嘈杂背景中精准提取高管与客户现场访谈原声。",
    solution: "派出高机动稳定器双机摄制组搭配指向性无线收音装备，以紧凑剪辑节奏满足展会次日即刻宣发的需求。",
    deliverables: [
      "阿姆斯特丹 RAI 峰会与展会高光官方回顾片",
      "展台高管访谈与现场观众互动纪实素材",
      "快速交付适配 LinkedIn 及海内外社媒的传播剪辑版",
      "广播级现场人声降噪平衡与色彩统一调色",
    ],
    outcome: "助力参展企业将阿姆斯特丹 RAI 线下展会声量迅速转化为全球线上 B2B 获客资产。",
    externalLinkLabel: "在 YouTube 观看全片",
  },
  "case-aspadz-fatbike": {
    title: "Aspadz Fatbike Amsterdam — 城市电动出行商业广告",
    clientCategory: "城市电动出行品牌 · 荷兰阿姆斯特丹",
    serviceName: "品牌叙事与内容",
    tag: "01 · 商业广告 · ASPADZ AMSTERDAM",
    summary: "穿梭阿姆斯特丹运河桥巷实地拍摄的高能量电动胖胎车商业广告，展现车辆动力性能与当代荷兰都市骑行风尚。",
    challenge: "在繁忙的阿姆斯特丹自行车道与石板古桥间跟拍高速骑行镜头，并始终保持画面防抖稳定与产品细节锐利。",
    solution: "调配车载/移动稳定器跟拍系统与节奏感极强的商业声效设计，打造专为欧洲零售与社媒投放设计的都市大片。",
    deliverables: [
      "品牌主商业广告成片（57 秒标准母带）",
      "阿姆斯特丹街头高速跟拍与车辆结构特写镜头",
      "适配 Meta、TikTok 与 YouTube 投放的多比例广告切条",
      "定制动感声效与 DaVinci Resolve 商业调色",
    ],
    outcome: "为 Aspadz 在欧洲核心骑行城市交付极具转化冲击力的首发商业广告资产。",
    externalLinkLabel: "在 Vimeo 观看全片",
  },
  "case-hanshow-budapest": {
    title: "汉朔科技（Hanshow）布达佩斯 — 欧洲 B2B 客户深度专访片",
    clientCategory: "全球智慧零售物联网领导品牌 · 匈牙利布达佩斯",
    serviceName: "品牌叙事与内容",
    tag: "04 · 欧洲客户访谈 · HANSHOW EUROPE",
    summary: "跨国赴匈牙利布达佩斯实地摄制的 B2B 客户见证短片，记录全球零售科技领军企业汉朔电子价签方案在欧洲大型商超的真实落地。",
    challenge: "在正常营业的欧洲商超混杂荧光灯环境下，拍出人物质感高级的高管专访与清晰不频闪的硬件微距画面。",
    solution: "派遣欧洲机动摄制组携控光采访灯组、双通道无线收音与微距电影镜赶赴布达佩斯，两天高效完成全案拍摄。",
    deliverables: [
      "企业级客户案例研究与高管专访正片（3分19秒）",
      "布达佩斯商超真实运营场景与电子价签特写实拍",
      "广播级多语言清晰混音与专业字幕压制",
      "服务欧洲零售大展与 B2B 销售团队的高说服力提案片",
    ],
    outcome: "成为汉朔欧洲商务团队在国际零售峰会与大客户拜访中展示真实交付实力的核心信任背书。",
    externalLinkLabel: "在 Vimeo 观看全片",
  },
  "case-ymoas-pet-commercial": {
    title: "Ymoas 宠物用品 — 跨境电商与产品质感商业广告",
    clientCategory: "宠物生活方式消费品牌 · D2C 产品广告",
    serviceName: "品牌叙事与内容",
    tag: "05 · 产品商业短片 · YMOAS PET",
    summary: "面向欧美市场的轻快质感产品广告，通过灵动互动画面凸显宠物玩具的耐咬结构、材质触感与人宠陪伴乐趣。",
    challenge: "在 22 秒黄金广告时长内捕捉动物真实天性动作，同时清晰呈现产品卖点与细节张力。",
    solution: "采用高帧率升格慢动作特写与通透明亮棚拍布光，配合快节奏电商视觉剪辑直接服务亚马逊与独立站转化。",
    deliverables: [
      "高转化电商产品商业主片（22 秒精剪）",
      "高帧率宠物互动瞬间与材质肌理微距画面",
      "明亮干净的品牌视觉调色与布光设计",
      "多尺寸社媒与电商详情页视频规格包",
    ],
    outcome: "有效提升产品在欧洲电商渠道与独立站页面停留率及消费信任度。",
    externalLinkLabel: "在 Vimeo 观看全片",
  },
  "case-eindhoven-ramen": {
    title: "Eindhoven Ramen — 荷兰餐饮匠心与开放式后厨商业短片",
    clientCategory: "日式拉面餐饮品牌 · 荷兰埃因霍温",
    serviceName: "品牌叙事与内容",
    tag: "06 · 餐饮品牌广告 · EINDHOVEN",
    summary: "于荷兰埃因霍温实地拍摄的高食欲感餐饮品牌短片，沉浸式呈现慢熬浓汤、开放式后厨手作技艺与待客温度。",
    challenge: "在紧凑高温的后厨操作空间内应对水汽热浪，同时确保拉面汤色光泽锐利、对比度丰润诱人。",
    solution: "结合高速微距电影定焦镜、紧凑防水控光灯及 ASMR 式后厨真实音效捕捉，让观众产生身临其境的感官体验。",
    deliverables: [
      "餐厅品牌形象主商业宣传片",
      "微距高帧率熬汤、煮面与主厨动作特写",
      "韵律感后厨音效剪辑与暖食色温电影调色",
      "适配餐厅官网与本地社媒引流的多平台视频版本",
    ],
    outcome: "显著提升门店在线上美食社群与本地食客心中的品牌格调与进店吸引力。",
    externalLinkLabel: "在 YouTube 观看全片",
  },
  "case-chinese-restaurant-trailer": {
    title: "海外中餐纪录片 — 概念先导预告片",
    clientCategory: "美食与文化纪录片 · 原创制作项目",
    serviceName: "品牌叙事与内容",
    tag: "07 · 纪录片预告 · 饮食文化",
    summary: "探索海外中餐馆饮食传承、后厨烟火气与几代华人餐饮人故事的质感纪录片概念先导预告片。",
    challenge: "在 74 秒短小精悍的预告篇幅内，凝聚跨代际人文温度与中餐猛火爆炒的热烈张力。",
    solution: "融合贴身观察式后厨纪实摄影、原汁原味的铁锅环境声效与富有张力的蒙太奇剪辑结构。",
    deliverables: [
      "纪录片立项提案概念先导片（1分14秒母带）",
      "深度贴身观察式后厨纪实影像拍摄",
      "强氛围感声效编排与叙事剪辑",
      "适配广播平台与电影节创投的提案视觉包装",
    ],
    outcome: "确立了整部纪录片剧集的视觉美学基调与情绪张力基准。",
    externalLinkLabel: "在 Vimeo 观看全片",
  },
  "case-chinese-restaurant-intro": {
    title: "《Amazing Chinese Restaurants》— 纪录片正片片头与动态蒙太奇",
    clientCategory: "海外饮食文化纪录系列 · 片头设计与剪辑",
    serviceName: "品牌叙事与内容",
    tag: "08 · 纪录片片头 · 剪辑包装",
    summary: "为《Amazing Chinese Restaurants》打造的 49 秒系列片头序幕，融合火焰升腾、刀工韵律、主厨群像与精准节奏转场。",
    challenge: "在开篇短短 45 秒内立住剧集鲜明的视觉识别度，立刻点燃观众情绪与食欲共鸣。",
    solution: "运用强节奏匹配剪辑（Match Cut）串联灶火、食材与人物肖像，统一暖调电影色彩并融入动态片头排版设计。",
    deliverables: [
      "纪录系列标志性开场片头剪辑（49 秒母带）",
      "高密度节奏卡点蒙太奇剪辑与转场声效",
      "宽银幕电影画幅定版与标题动画融合",
      "跨地点多机位素材统一胶片暖色温调色",
    ],
    outcome: "成为该纪录片系列极具辨识度的固定播出开篇视觉符号。",
    externalLinkLabel: "在 Vimeo 观看全片",
  },
  "case-ai-motorsport-blue": {
    title: "AI 赛车商业广告短片 — 极夜蓝色 F1 赛道视觉片（案例 01）",
    clientCategory: "AI 商业视频制片 · 汽车与运动品牌概念大片",
    serviceName: "品牌叙事与内容",
    tag: "09 · AI 视频案例 01 · 赛车广告",
    summary:
      "通过 YEAH Agency 全流程 AI 影视制作管线出品的钴蓝色方程式夜间赛车商业概念片，覆盖 6 组精准机位分镜——在无需高昂城市封路与赛道实拍费用的前提下，完整锁定碳纤维车身涂层、湿滑赛道水雾反射与车手头盔连续性。",
    challenge:
      "夜间雨战 F1 题材若采用传统实拍或纯手工 CG，往往需要包场封路、高速跟拍车与百万级后期周期；如何在多景别切换中保证车体涂装、头盔质感与蓝色都市光轨高度一致是最大难点。",
    solution:
      "由导演团队精准设计 6 镜连贯商业分镜，从极微距护目镜眼神切入，一路推演至 Halo 座舱穿梭、整车侧移追焦、超低机位前翼破水、Paddock 维修区背影及车手第一视角驾驶舱飙升，3–5 个工作日交付电影级成片。",
    deliverables: [
      "6 镜头高连贯度 AI 商业广告母带（含 16:9 横屏主片与 9:16 竖屏传播版）",
      "车体蓝色涂装、赛道湿地反光与车手造型跨镜头深度锁定",
      "电影级钴蓝冷调调色、引擎声浪/雨滴空间音效与品牌标题包装",
      "3–5 个工作日快速交付：适配新品发布先导片、品牌视觉提案与社媒投流",
    ],
    outcome:
      "以极具冲击力的 6 镜工业级连贯质感，验证了 AI 商业视频在高难度赛车/汽车及运动科技领域的高性价比落地能力。",
    galleryCaptions: [
      "镜头 01 — 蓝色头盔防雾护目镜内的极微距车手眼神与赛道冷光反射",
      "镜头 02 — 雨夜高速穿梭中的 Halo 防护环与车手头盔中近景，蓝光拉丝动态拖影",
      "镜头 03 — 湿滑夜间都市赛道上蓝色 F1 赛车全车侧面高速追焦（主视觉）",
      "镜头 04 — 贴地超广角前鼻翼与碳纤维悬挂特写，溅起蓝色赛道水雾",
      "镜头 05 — 雨夜赛道泛光灯下，车手手拎头盔走向车尾亮灯的赛车剪影",
      "镜头 06 — 车手第一视角（POV）紧握方向盘与换挡拨片，迎着霓虹蓝光光轨全速冲刺",
    ],
    metrics: [
      { label: "连贯分镜", value: "6 镜连续锁定" },
      { label: "交付周期", value: "3–5 工作日" },
    ],
  },
  "case-ai-winter-festival": {
    title: "冰雪新年盛典 — 节日活动主题 AI 视觉短片（案例 02 · 1-1 至 1-5）",
    clientCategory: "AI 商业视频制片 · 年末节日庆典、商场美陈与品牌贺岁活动",
    serviceName: "品牌叙事与内容",
    tag: "10 · AI 视频案例 02 · 节日活动",
    summary:
      "专为年末双旦与新年活动打造的 5 幕诗意 AI 创意品牌短片（完整呈现场景 1-1 至 1-5）：从冰雪松林中轻捧莹白蝴蝶的大理石女神雕塑起笔，伴随蝴蝶振翅穿梭晨光森林、点燃湖面极光光环与森林动物狂欢，最终水波荡漾出 3D 冰雕「HAPPY NEW YEAR」节日主题落版。",
    challenge:
      "兼具雕塑纹理、柔光动物毛发、极光粒子光环以及 3D 冰雪节日文字的奇幻风格宣传片，若全走传统三维动画往往耗时 6–8 周、预算昂贵，难以赶上节日营销紧凑窗口。",
    solution:
      "利用 1-1 到 1-5 的严密叙事分镜流统一冰雪清冷蓝银影调与柔和电影景深，让蝴蝶成为贯穿全片的动线视觉引导，3–5 天极速生成并可定制替换为客户品牌 Logo 或双语节日祝词。",
    deliverables: [
      "5 幕连贯节日活动故事板及动态 AI 宣传短片（场景 1-1 至 1-5 全流程）",
      "雕塑材质肌理、白蝶飞行连续性、林间日光与极光能量环统一控制",
      "定制 3D 节日主题片尾落版（「HAPPY NEW YEAR」或客户品牌贺岁视觉）",
      "适配商场户外 LED 巨幕、Instagram Reels、小红书与活动现场大屏播放",
    ],
    outcome:
      "帮助零售品牌、购物中心、文旅节庆与酒店餐饮在数日内即可上线殿堂级奇幻新年营销短片。",
    galleryCaptions: [
      "场景 1-1 — 苍茫雪松林中，经典大理石女神雕像掌心温柔托起一只发光白蝶",
      "场景 1-2 — 浅景深极微距特写：冰霜大理石指尖轻点，半透明白蝶翩然振翅起飞",
      "场景 1-3 — 阳光穿透结霜雪林，白蝶飞越覆盖白雪的松枝，引领视觉进入主舞台",
      "场景 1-4 — 雕像屹立如镜冰湖之上，炫彩极光光环层层绽放，节日圣诞树与林间动物环聚",
      "场景 1-5 — 终极盛典远景：湖面升起立体冰霜「HAPPY NEW YEAR」3D 主题字样，完成品牌贺岁落版",
    ],
    metrics: [
      { label: "叙事分镜", value: "场景 1-1 至 1-5" },
      { label: "交付周期", value: "3–5 工作日" },
    ],
  },
  "case-tram-dating": {
    title: "《Tram Dating》— 荷兰原创移动电车恋爱真人秀（制作中）",
    clientCategory: "原创海外亚裔恋爱真人秀 · 荷兰全域拍摄",
    serviceName: "品牌叙事与内容",
    tag: "原创真人秀 · 持续摄制中",
    summary: "正在荷兰实景摄制的原创恋爱真人秀《Tram Dating》，记录海外亚裔单身青年搭乘阿姆斯特丹历史有轨电车穿梭城市风景的约会互动。",
    challenge: "在行驶颠簸的复古电车厢与快速变换的城市自然光下，稳定同步录制多机位嘉宾特写与纯净对白声音。",
    solution: "团队自主搭建车厢防抖减震多机位电影系统、多路隐藏无线收音阵列，并统筹街面动态跟拍与市政交通许可协调。",
    deliverables: [
      "移动电车专用防抖多机位拍摄方案与多轨无线收音",
      "覆盖阿姆斯特丹与荷兰特色线路的实地主体摄制",
      "当日素材现场合板、故事线梳理与人物剪辑",
      "DaVinci Resolve 都市浪漫电影调色与广播成片交付",
    ],
    outcome: "目前正处于核心制作周期，在荷兰运河与复古电车交织的浪漫底色下呈现真实的跨文化情感火花。",
  },
  "case-tech-landing": {
    title: "境外企业设立荷兰分公司及欧洲总部 BV 架构落地",
    clientCategory: "亚洲及跨国科技制造企业 · 欧洲分支机构",
    serviceName: "企业咨询",
    tag: "荷兰分公司设立 · BV 架构 · KVK 注册",
    summary: "协助海外科技与制造集团在阿姆斯特丹完成荷兰分公司（Bijkantoor）与欧洲总部 BV 实体设立，快速通过海牙认证核验、KvK 登记、BTW/EORI 税号激活及对公银行开户。",
    challenge: "境外母公司需在严格的欧洲招投标截止期前建立合规荷兰实体与银行结算通道，兼顾母公司业务延伸速度与欧洲法律风险隔离。",
    solution: "YEAH 全程统筹母公司文件海牙认证、荷兰商会 KvK 分公司登记及执业公证处 BV 契约起草，同步打通 BTW/VPB 税号、海关 EORI 及欧洲一线商业银行开户。",
    deliverables: [
      "完成荷兰商会 KvK 登记的荷兰分公司（Bijkantoor）及 BV 架构落地",
      "支持 SEPA / SWIFT 多币种结算的欧洲主流商业对公账户",
      "荷兰增值税 BTW、欧盟海关 EORI 及第 23 条进口递延激活",
      "阿姆斯特丹核心商业注册办公地址与本地用工合同部署",
    ],
    outcome: "按期交付可即刻开展业务的荷兰分支实体，保障团队合法落地并顺利助力客户赢下 €10M+ 欧洲商业合同。",
    metrics: [
      { label: "落地周期", value: "2–6 周" },
      { label: "招标项目额", value: "€10M+" },
    ],
  },
  "case-corporate-immigration": {
    title: "企业高管与技术移民、IND 保荐资格及 30% 税务优惠",
    clientCategory: "跨国企业高管与核心海外派遣团队",
    serviceName: "企业咨询",
    tag: "企业移民 · IND 保荐 · 30% 税务优惠",
    summary: "协助出海及跨国企业取得荷兰移民局（IND）认可赞助商资质，并通过合规派遣与直接担保顺利完成 8 个高管及工程师家庭的荷兰工作居留移民与 30% 免税裁定。",
    challenge: "新设荷兰实体在初期往往面临移民局严格的财务实质审查或漫长审批期，难以快速解决核心团队跨国移民与家属安置。",
    solution: "一方面筹备完备商业实质材料获批 IND Erkend Referent 资质；一方面结合第三方人员派遣高效办理 Kennismigrant 高技术移民居留许可、市政 BSN 注册与 30% Ruling。",
    deliverables: [
      "获批荷兰移民局 IND Erkend Referent 认可赞助商全权资格",
      "完成 8 位高管及骨干的高技术移民工作居留许可与 BSN 登记",
      "全部符合标准人员顺利获批荷兰 30% Ruling 个人所得税减免",
      "配偶自由工作许可协调与阿姆斯特丹安家落户支持",
    ],
    outcome: "保持 100% 移民签证获批率，8 个跨国核心人员家庭按期合法入驻阿姆斯特丹展开业务。",
  },
  "case-corporate-epr-dispatch": {
    title: "新能源电池欧盟合规（EU 2023/1542）、EPR 与技术人员极速派遣",
    clientCategory: "新能源储能（ESS）、动力电池及出海制造集团",
    serviceName: "企业咨询",
    tag: "新能源电池合规 · STIBAT · 高技术移民派遣",
    summary: "为出海欧洲的新能源电池与储能硬件企业一站式完成欧盟新电池法规（EU 2023/1542）、荷兰 Stibat 电池注册、Verpact 包装/WEEE EPR 合规，并在 21 个工作日内通过人员派遣安排核心工程师驻荷。",
    challenge: "客户向欧洲供应锂电池包与储能设备时面临严格的新电池法规审查、平台准入受限及清关风控；同时现场交付急需国内电池工程师常驻阿姆斯特丹调试售后。",
    solution: "YEAH 协助其设立荷兰本地合规抓手，完成 Stibat 锂电池与储能系统登记、电池护照合规建档及 Verpact/WEEE 环保声明；并行启动第三方人员派遣，3 周内为 6 名新能源工程师办妥高技术移民工作居留。",
    deliverables: [
      "欧盟新电池法（EU 2023/1542）架构评估与荷兰 Stibat 电池登记号",
      "Verpact 包装法与 Stichting OPEN（WEEE）全套 EPR 环保合规声明",
      "欧盟电池护照（Battery Passport）与生产者重量年报合规体系",
      "21 天内完成 6 位新能源技术工程师 Kennismigrant 签证与 BSN 落地",
    ],
    outcome: "100% 打通荷兰及欧盟新能源电池进口清关与销售通道，技术支持团队在 3 周内合法进驻阿姆斯特丹履职。",
    metrics: [
      { label: "电池与 EPR 合规", value: "100% 认证" },
      { label: "派遣工程师", value: "6 名驻荷专家" },
    ],
  },
  "case-driveviewer-ios": {
    title: "DriveViewer — 荷兰现代驾校与教练原生 iOS 管理平台",
    clientCategory: "自研 SaaS 软件产品 · 已上线 Apple App Store",
    serviceName: "科技与软件",
    tag: "已上线 APP STORE · DRIVEVIEWER",
    summary: "独立架构并发布上架苹果商店的原生 iOS SaaS 平台，专为荷兰及欧洲驾校（Rijscholen）、认证教练与学车学员打造。",
    challenge: "彻底取代荷兰传统驾校低效的纸质学时记录卡与杂乱的 WhatsApp 约课沟通，构建符合 CBR 官方路考评分与 GDPR 合规标准的实时工具。",
    solution: "研发集成实时约课日历、荷兰 CBR 官方 46 项路考细则评分反馈引擎与驾校自定义白标品牌的原生 iOS 应用。",
    deliverables: [
      "正式上线 Apple App Store 的原生 iOS 商业软件",
      "交互式 46 项荷兰 CBR 路考能力评估与学员反馈模块",
      "支持日/周视图动态切换的实时教练排班管理看板",
      "支持驾校自定义 Logo 与主题形象的独立品牌展示",
      "严格满足欧盟 GDPR 隐私加密存储规范",
    ],
    outcome: "已在苹果应用商店正式投入使用，以毫秒级课程同步响应显著提升驾校排课效率与学员考试通过透明度。",
    externalLinkLabel: "前往 Apple App Store 下载",
    metrics: [
      { label: "商店分类", value: "商务效率" },
      { label: "CBR 评估项", value: "46 项标准" },
      { label: "运行平台", value: "iOS / iPadOS" },
    ],
  },
  "case-cross-border-it": {
    title: "亚欧跨洲分布式数据同步中台与 GDPR 合规隔离架构",
    clientCategory: "全球制造与跨国贸易集团",
    serviceName: "科技与软件",
    tag: "企业级云架构 · GDPR 合规隔离",
    summary: "为跨国制造企业设计并部署事件驱动分布式云数据同步中台，实现亚洲生产基地与欧洲总部之间的高并发实时业务协同。",
    challenge: "原有传统系统存在高达 4 小时的跨洲同步延迟与库存数据冲突，同时直接暴露于欧盟 GDPR 跨境传输违规处罚风险之下。",
    solution: "基于法兰克福与新加坡多云节点部署 Apache Kafka 与 Kubernetes 事件总线微服务集群，内置个人数据自动脱敏隐私过滤层。",
    deliverables: [
      "基于 Apache Kafka 的分布式高可用事件微服务架构",
      "欧盟境内个人数据驻留隔离与自动假名化脱敏中间件",
      "欧洲与中国/亚洲节点间小于 200ms 实时数据同步",
      "自动化故障零停机切换与全链路 APM 监控体系",
    ],
    outcome: "系统达成 99.995% 高可用 SLA 承诺，跨洲同步耗时由 4 小时压缩至 200 毫秒以内，并顺利通过第三方 GDPR 安全审计。",
  },
  "case-custom-erp": {
    title: "鹿特丹港海关 EDI 直连与多币种智能贸易 ERP 平台",
    clientCategory: "大型跨国进出口贸易集团",
    serviceName: "科技与软件",
    tag: "定制贸易 ERP · 荷兰海关 EDI 集成",
    summary: "专为经荷兰鹿特丹港清关进入欧洲单一市场的贸易集团定制的云原生企业 ERP，直接连通荷兰海关 Douane EDI 电子申报网关。",
    challenge: "传统人工纸质清关与人工核对欧盟增值税耗时费力，且极易在多币种结算与高密度集装箱物流调度中出错。",
    solution: "开发集海关 Douane EDI 直连上报、动态外汇风控核算与欧盟 OSS 一站式增值税计算于一体的现代化企业管理后台。",
    deliverables: [
      "支持多角色权限管控的定制化 Web 企业贸易 ERP",
      "直接对接荷兰海关 Douane EDI 系统的标准化 API 网关",
      "自动化欧盟跨境关税、VAT 与递延税款计算引擎",
      "全流程集装箱物流追踪与不可篡改合规审计日志",
    ],
    outcome: "系统每年稳定处理超过 4,500 万欧元进出口贸易总额，使鹿特丹口岸清关处理耗时下降 65%，并彻底消除人工核算误差。",
  },
};

export function getLocalizedService(
  service: ServiceDefinition,
  lang: SiteLanguage
): ServiceDefinition {
  if (lang === "en") return service;
  const loc =
    lang === "zh"
      ? SERVICE_ZH_CONTENT[service.id]
      : SERVICE_NL_CONTENT[service.id];
  if (!loc) return service;

  return {
    ...service,
    title: loc.title,
    subBrand: loc.subBrand ?? service.subBrand,
    badge: loc.badge,
    tagline: loc.tagline,
    desc: loc.desc,
    longOverview: loc.longOverview,
    scopeList: loc.scopeList,
    methodologySteps: loc.methodologySteps,
    metrics: loc.metrics,
    rateCard: loc.rateCard ?? service.rateCard,
    faqs: loc.faqs,
    externalUrl: service.externalUrl
      ? {
          ...service.externalUrl,
          label: loc.externalUrlLabel ?? service.externalUrl.label,
          description: loc.externalUrlDescription ?? service.externalUrl.description,
        }
      : undefined,
    featuredSpotlight:
      service.featuredSpotlight && loc.featuredSpotlight
        ? {
            ...service.featuredSpotlight,
            title: loc.featuredSpotlight.title,
            subtitle: loc.featuredSpotlight.subtitle,
            description: loc.featuredSpotlight.description,
            badge: loc.featuredSpotlight.badge,
            stats: loc.featuredSpotlight.stats,
            link: service.featuredSpotlight.link
              ? {
                  ...service.featuredSpotlight.link,
                  label:
                    loc.featuredSpotlight.linkLabel ??
                    service.featuredSpotlight.link.label,
                }
              : undefined,
          }
        : service.featuredSpotlight,
  };
}

export function getLocalizedCase(
  cs: CaseStudy,
  lang: SiteLanguage
): CaseStudy {
  if (lang === "en") return cs;
  const loc = lang === "zh" ? CASE_ZH_CONTENT[cs.id] : CASE_NL_CONTENT[cs.id];
  if (!loc) return cs;

  return {
    ...cs,
    title: loc.title,
    clientCategory: loc.clientCategory,
    serviceName: loc.serviceName,
    tag: loc.tag,
    summary: loc.summary,
    challenge: loc.challenge,
    solution: loc.solution,
    deliverables: loc.deliverables,
    outcome: loc.outcome,
    metrics: loc.metrics ?? cs.metrics,
    galleryImages: cs.galleryImages
      ? cs.galleryImages.map((img, i) => ({
          ...img,
          caption: loc.galleryCaptions?.[i] ?? img.caption,
        }))
      : undefined,
    externalLink: cs.externalLink
      ? {
          ...cs.externalLink,
          label: loc.externalLinkLabel ?? cs.externalLink.label,
        }
      : undefined,
  };
}
