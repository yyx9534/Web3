export type ChinaFixerLocaleCode = "en" | "fr" | "de" | "es" | "nl" | "ja" | "ko";

export interface ChinaFixerLocaleConfig {
  code: ChinaFixerLocaleCode;
  hreflang: string;
  htmlLang: string;
  label: string;
  nativeName: string;
  routePath: string;
  canonicalUrl: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  badge: string;
  title: string;
  subtitle: string;
  introduction: string;
  ctaHeading: string;
  ctaBody: string;
  faqs: { q: string; a: string }[];
}

export const CHINA_FIXER_LOCALE_LIST: ChinaFixerLocaleConfig[] = [
  {
    code: "en",
    hreflang: "en",
    htmlLang: "en",
    label: "EN",
    nativeName: "English",
    routePath: "/guides/china-film-production-fixer",
    canonicalUrl: "https://yeah-amsterdam.nl/guides/china-film-production-fixer",
    metaTitle: "Film Production Fixer in China for EU, US & Global Crews | YEAH",
    metaDescription:
      "Trusted China film fixer & line producer for foreign crews: local ARRI/RED rentals, bilingual crews & deep China Film & TV Association permit support in Shanghai, Beijing & Shenzhen.",
    keywords:
      "film fixer China, film production China, video production fixer China, production company China for foreign brands, line producer China, China filming permit foreign crew, China Film and Television Association production support, shoot commercial in China, hire camera crew Shanghai, Beijing video production crew, Shenzhen factory film production, Chengdu Chongqing Hangzhou Guangzhou Hong Kong film fixer, rent ARRI Alexa 35 RED V-Raptor China, bilingual DoP gaffer China, China documentary fixer, remote commercial shoot China live feed, ATA Carnet China camera gear alternative, Chinese film crew for European US UK Australian brands, 中国制片协拍, 欧美团队来华拍摄, 电影电视剧协会合作协拍",
    badge: "CHINA PRODUCTION NETWORK · FILM & TV ASSOCIATION PARTNER",
    title:
      "Filming in China for Foreign Producers & Brands: Local Line Producer, Cinema Gear & Film/TV Association Support",
    subtitle:
      "Planning a commercial, documentary, or factory shoot in Shanghai, Beijing, Shenzhen, Chengdu, or Hong Kong? Access YEAH Agency's Mainland China crew network, local ARRI/RED cinema packages, and deep Film & TV Association partnerships to solve permits and logistics fast.",
    introduction:
      "For European, American, British, Australian, Japanese, and Korean producers and directors, filming in Mainland China requires navigating municipal location permits, ATA Carnet customs bonds, bilingual HOD workflows, and regional media regulations. YEAH Agency Amsterdam bridges global agencies and Mainland China's primary filming hubs—backed by institutional cooperation with local Film & Television Associations (地方电影电视剧协会) to streamline permits, cinema equipment rentals, studio soundstages, and vetted bilingual crews under one clean Amsterdam KvK contract (KVK 76958663).",
    ctaHeading: "Commission a China Production Fixer or Line Producer",
    ctaBody:
      "Contract seamlessly with our Amsterdam studio (KVK 76958663) while executing locally across Shanghai, Beijing, Shenzhen, Chengdu, and Hong Kong.",
    faqs: [],
  },
  {
    code: "fr",
    hreflang: "fr",
    htmlLang: "fr",
    label: "FR",
    nativeName: "Français",
    routePath: "/tournage-chine-fixer",
    canonicalUrl: "https://yeah-amsterdam.nl/tournage-chine-fixer",
    metaTitle: "Fixer & Producteur Exécutif en Chine (Shanghai, Pékin) | YEAH",
    metaDescription:
      "Société de production & fixer en Chine pour équipes françaises et européennes : autorisations de tournage via les Associations Cinéma/TV, caméras ARRI/RED et équipes bilingues.",
    keywords:
      "fixer tournage Chine, producteur exécutif Chine, société de production audiovisuelle Chine, autorisation de tournage Chine équipe étrangère, tournage film publicitaire Chine, équipe de tournage bilingue Shanghai Pékin Shenzhen Chengdu, location caméra cinéma ARRI RED Chine, tournage usine Chine marque française, production exécutive Chine contrat européen, YEAH Agency Amsterdam",
    badge: "PRODUCTION EXÉCUTIVE EN CHINE · PARTENAIRE ASSOCIATIONS CINÉMA & TV",
    title:
      "Tournage en Chine pour Producteurs & Marques Francophones : Fixer Local, Matériel Cinéma & Autorisations",
    subtitle:
      "Vous préparez un film publicitaire, documentaire ou tournage industriel à Shanghai, Pékin, Shenzhen, Chengdu ou Hong Kong ? Bénéficiez de notre réseau en Chine et de notre coopération avec les Associations locales du Cinéma et de la Télévision.",
    introduction:
      "Pour les maisons de production françaises, belges, suisses ou canadiennes, tourner en Chine continentale exige des autorisations municipales fiables, des chefs de poste bilingues (anglais/français/mandarin) et un accès local aux loueurs ARRI et RED sans lourdeur douanière. YEAH Agency Amsterdam (KVK 76958663) coordonne votre tournage de bout en bout sous contrat européen unique, en partenariat étroit avec les Associations locales du Cinéma et de la Télévision en Chine.",
    ctaHeading: "Lancer un Tournage en Chine avec Contrat Européen",
    ctaBody:
      "Devis rapide en français ou anglais, facturation européenne KvK et exécution locale à Shanghai, Pékin, Shenzhen et Chengdu.",
    faqs: [
      {
        q: "Comment obtenir les autorisations de tournage en Chine pour une équipe française ou européenne ?",
        a: "Grâce à notre collaboration directe avec les Associations locales du Cinéma et de la Télévision en Chine, nous gérons les demandes de tournage municipales, l'accès aux sites industriels, musées et studios de Shanghai, Pékin ou Shenzhen, évitant tout blocage sur place.",
      },
      {
        q: "Faut-il transporter nos caméras depuis la France ou louer sur place en Chine ?",
        a: "Il est nettement plus simple et économique de louer localement. Notre bureau chinois réserve directement des kits ARRI Alexa 35 / Mini LF, RED V-Raptor, optiques Cooke/Zeiss et camions lumière à Shanghai, Pékin ou Shenzhen, vous évitant les cautions douanières Carnet ATA.",
      },
      {
        q: "Pouvons-nous diriger le tournage à distance depuis Paris, Genève ou Bruxelles ?",
        a: "Oui. Nous mettons en place un retour vidéo live crypté à faible latence (Teradek / QTake) permettant au réalisateur et à l'agence en Europe de valider chaque prise en temps réel, avec rushes synchronisés le lendemain matin.",
      },
    ],
  },
  {
    code: "de",
    hreflang: "de",
    htmlLang: "de",
    label: "DE",
    nativeName: "Deutsch",
    routePath: "/filmproduktion-china-fixer",
    canonicalUrl: "https://yeah-amsterdam.nl/filmproduktion-china-fixer",
    metaTitle: "Filmproduktion & Fixer in China (Shanghai, Peking) | YEAH Agency",
    metaDescription:
      "Line Producer & Fixer in China für deutsche, österreichische und schweizer Teams: Drehgenehmigungen durch Film-/TV-Verbände, ARRI/RED-Verleih & zweisprachige Crews.",
    keywords:
      "Filmproduktion China Fixer, Drehgenehmigung China beantragen, Line Producer China, Kamerateam China buchen Shanghai Peking Shenzhen, Filmproduktion China für deutsche Unternehmen, Industriefilm Fabrikdreh China, Kameraequipment mieten China ARRI RED, Dokumentarfilm Fixer China, Produktionsfirma China Vertrag EU, YEAH Agency Amsterdam",
    badge: "FILMPRODUKTION & FIXER IN CHINA · KOOPERATION MIT FILM- & TV-VERBÄNDEN",
    title:
      "Dreharbeiten in China für Deutsche & Europäische Produktionen: Line Producer, Equipment & Drehgenehmigungen",
    subtitle:
      "Werbefilm, Unternehmensporträt, Werkdokumentation oder Messefilm in Shanghai, Peking, Shenzhen, Chengdu oder Hongkong geplant? Nutzen Sie unser chinesisches Produktionsnetzwerk inklusive lokaler Film- und Fernsehverbände.",
    introduction:
      "Für Produktionsfirmen, Agenturen und Industriekunden aus Deutschland, Österreich und der Schweiz scheitern Drehs in China oft an unklaren Genehmigungen, ATA-Carnet-Zollhürden oder Sprachbarrieren am Set. YEAH Agency Amsterdam (KVK 76958663) bietet eine rechtssichere europäische Vertragsabwicklung bei gleichzeitiger Ausführung durch langjährige Partner in China – gestützt durch enge Kooperationen mit lokalen Film- und Fernsehverbänden für schnelle Drehgenehmigungen, Studios und erstklassige ARRI/RED-Technik.",
    ctaHeading: "China-Dreh mit EU-Vertrag & lokalem Fixer anfragen",
    ctaBody:
      "Zuverlässige Drehgenehmigungen, deutsche/englische Projektkoordination und erfahrene Teams in Shanghai, Peking, Shenzhen und Suzhou.",
    faqs: [
      {
        q: "Wie helfen lokale Film- und Fernsehverbände in China bei Drehgenehmigungen?",
        a: "Unsere direkte Partnerschaft mit lokalen Film- und Fernsehverbänden beschleunigt behördliche Drehgenehmigungen für öffentliche Plätze, Industrieanlagen, Häfen sowie große Filmstudios in Shanghai, Peking, Shenzhen und Hengdian.",
      },
      {
        q: "Müssen wir eigenes Kameraequipment aus Deutschland nach China einfliegen?",
        a: "Nein. Wir mieten ARRI Alexa 35 / Mini LF, RED V-Raptor, Zeiss/Cooke-Objektive sowie komplette Licht-LKW direkt bei zertifizierten Verleihern in China – ohne Carnet-ATA-Kaution und Luftfrachtrisiko.",
      },
      {
        q: "Können deutsche Kunden oder Regisseure einen Fabrikdreh in China remote begleiten?",
        a: "Ja. Über unseren Live-Video-Stream (Teradek / QTake) schalten sich Regie und Marketingteam aus München, Berlin, Frankfurt oder Zürich direkt in Echtzeit auf den Set-Monitor.",
      },
    ],
  },
  {
    code: "es",
    hreflang: "es",
    htmlLang: "es",
    label: "ES",
    nativeName: "Español",
    routePath: "/rodaje-china-fixer",
    canonicalUrl: "https://yeah-amsterdam.nl/rodaje-china-fixer",
    metaTitle: "Productora Audiovisual & Fixer en China (Shanghái, Pekín) | YEAH",
    metaDescription:
      "Fixer y producción ejecutiva en China para marcas y productoras hispanohablantes: permisos con Asociaciones de Cine/TV, alquiler ARRI/RED y equipo bilingüe.",
    keywords:
      "productora audiovisual China fixer, permiso de rodaje en China, productor ejecutivo China, equipo de rodaje bilingüe Shanghái Pekín Shenzhen, alquiler cámara cine China ARRI RED, grabación comercial fábrica China, fixer documental China, servicios de producción audiovisual en China, rodaje en China desde España Latinoamérica, YEAH Agency Amsterdam",
    badge: "PRODUCCIÓN AUDIOVISUAL EN CHINA · ASOCIACIONES DE CINE Y TELEVISIÓN",
    title:
      "Rodajes en China para Productoras y Directores Hispanohablantes: Fixer Local, Cámaras y Permisos",
    subtitle:
      "¿Necesita rodar un spot comercial, documental o video corporativo en Shanghái, Pekín, Shenzhen, Chengdu o Hong Kong? Acceda a nuestra red china de alquiler de cámaras ARRI/RED, equipos bilingües y apoyo de Asociaciones locales de Cine y TV.",
    introduction:
      "Para agencias y marcas de España, México, Latinoamérica y EE. UU., organizar un rodaje en China continental implica gestionar permisos municipales, aduanas ATA Carnet y dirección técnica bilingüe. YEAH Agency Amsterdam (KVK 76958663) conecta su producción internacional bajo contrato europeo transparente con nuestra extensa red local en China, respaldada por cooperación directa con Asociaciones de Cine y Televisión para resolver locaciones, platós y logística sin contratiempos.",
    ctaHeading: "Solicitar Presupuesto de Fixer y Rodaje en China",
    ctaBody:
      "Coordinación en español, inglés y mandarín con facturación europea y ejecución directa en Shanghái, Pekín, Shenzhen y Cantón.",
    faqs: [
      {
        q: "¿Cómo gestionan los permisos de rodaje en China para equipos extranjeros?",
        a: "Trabajamos directamente junto a Asociaciones locales de Cine y Televisión en China para tramitar permisos municipales, acceso a fábricas, centros urbanos y estudios profesionales en Shanghái, Pekín y Shenzhen.",
      },
      {
        q: "¿Conviene llevar cámaras propias o alquilar equipo en China?",
        a: "Alquilar en China ahorra tiempo y trámites aduaneros. Suministramos paquetes locales de ARRI Alexa, RED V-Raptor, ópticas de cine, iluminación y vehículos de producción con técnicos bilingües.",
      },
      {
        q: "¿Podemos supervisar el rodaje en directo desde Madrid, Ciudad de México o Miami?",
        a: "Sí. Enviamos señal de monitor en tiempo real (Teradek / QTake) con baja latencia y entregamos copias proxy sincronizadas en Frame.io a la mañana siguiente.",
      },
    ],
  },
  {
    code: "nl",
    hreflang: "nl",
    htmlLang: "nl",
    label: "NL",
    nativeName: "Nederlands",
    routePath: "/china-productie-fixer",
    canonicalUrl: "https://yeah-amsterdam.nl/china-productie-fixer",
    metaTitle: "Filmproductie & Fixer in China voor NL Bedrijven | YEAH Agency",
    metaDescription:
      "Cameraploeg, line producer of filmfixer nodig in Shanghai, Beijing of Shenzhen? Nederlandse KVK-facturatie, ARRI/RED-verhuur & vergunningen via Chinese Film-/TV-verenigingen.",
    keywords:
      "filmproductie China fixer, cameraploeg huren China, filmvergunning China regelen, line producer China Shanghai Beijing Shenzhen, bedrijfsvideo fabriek opname China, ARRI RED camera huren China, videoproductie China Nederlands bedrijf, lokale producer China, verre opnames China livestream, YEAH Agency Amsterdam KVK 76958663",
    badge: "CHINA PRODUCTIENETWERK · SAMENWERKING FILM- & TELEVISIEVERENIGINGEN",
    title:
      "Filmen in China voor Nederlandse & Belgische Teams: Lokale Fixer, Apparatuur & Vergunningen",
    subtitle:
      "Een commercial, fabrieksfilm of klantcase opnemen in Shanghai, Beijing, Shenzhen, Chengdu of Hongkong? Profiteer van Nederlands aanspreekpunt en facturatie (KVK 76958663) plus lokaal Chinees productienetwerk.",
    introduction:
      "Voor Nederlandse en Vlaamse bedrijven of productiebureaus is filmen in China vaak complex door vergunningen, taalbarrières en kostbaar ATA Carnet-vervoer van camera's. YEAH Agency Amsterdam combineert direct Nederlands/Engels projectmanagement en een Nederlandse KVK-overeenkomst met ons uitgebreide netwerk in China — ondersteund door nauwe samenwerking met lokale Film- en Televisieverenigingen voor vergunningen, studioruimtes, ARRI/RED-verhuur en ervaren crews.",
    ctaHeading: "Vraag Offerte Aan voor Opnames in China",
    ctaBody:
      "Gewoon factureren via Amsterdam (KVK 76958663), geen gedoe met internationale bankoverboekingen of Chinese douane.",
    faqs: [
      {
        q: "Hoe regelen jullie filmvergunningen en locaties in China voor Nederlandse bedrijven?",
        a: "Via onze diepgaande samenwerking met lokale Chinese Film- en Televisieverenigingen regelen wij vlot gemeentelijke vergunningen, fabriekstoegang en professionele studio's in onder meer Shanghai, Beijing en Shenzhen.",
      },
      {
        q: "Kunnen wij een fabrieksvideo of interview in China op afstand vanuit Nederland regisseren?",
        a: "Zeker. Wij streamen het camerabeeld live met minimale vertraging naar uw vergaderkamer in Amsterdam of Rotterdam, terwijl onze tweetalige regisseur en DoP op de vloer in China het team aansturen.",
      },
      {
        q: "Zijn er lokale ARRI-, RED- of Sony FX9-camera's en belichting beschikbaar in China?",
        a: "Ja, via onze verhuurpartners in Shanghai, Beijing, Shenzhen en Guangzhou huren wij complete cinema-pakketten ter plaatse, waardoor u geen vliegtuigvracht of ATA Carnet nodig heeft.",
      },
    ],
  },
  {
    code: "ja",
    hreflang: "ja",
    htmlLang: "ja",
    label: "JA",
    nativeName: "日本語",
    routePath: "/ja-china-film-fixer",
    canonicalUrl: "https://yeah-amsterdam.nl/ja-china-film-fixer",
    metaTitle: "中国撮影コーディネート・ロケ許可・クルー手配（上海・北京・深圳）| YEAH",
    metaDescription:
      "海外制作会社・日系企業向けの中国撮影フィクサー・ラインプロデューサー手配。中国各地の映画・テレビ協会との深い連携により撮影許可、ARRI/RED機材レンタル、通訳・バイリンガルクルーを一括手配。",
    keywords:
      "中国 撮影 コーディネート, 中国 ロケ コーディネーター, 中国 撮影許可 申請, 上海 ロケ 撮影チーム 手配, 北京 CM 撮影 コーディネーター, 深圳 工場 動画撮影, 中国 映画テレビ協会 撮影協力, 中国 撮影機材レンタル ARRI RED, 海外クルー 中国撮影 フィクサー, リモート撮影 中国 ライブ配信, YEAH Agency Amsterdam",
    badge: "中国ロケ・撮影コーディネート · 現地映画テレビ協会との公式連携",
    title:
      "中国でのCM・企業VP・ドキュメンタリー撮影コーディネート：撮影許可・現地機材・バイリンガルクルー手配",
    subtitle:
      "上海・北京・深圳・広州・成都・香港での撮影をお考えの海外制作会社・監督・企業様へ。中国の現地映画テレビ協会との強固なパートナーシップにより、撮影許可、ARRI/RED機材手配、通訳・制作進行をワンストップで解決します。",
    introduction:
      "日本・欧米の制作会社や企業にとって、中国本土でのロケ撮影は撮影許可の取得、機材のカルネ通関（ATA Carnet）、現地スタッフとの言語・商習慣の違いなど多くのハードルが伴います。YEAH Agency Amsterdamは上海・北京・深圳など主要都市のベテラン制作ネットワークに加え、中国各地の映画・テレビ協会（電影電視劇協会）と深く提携。複雑な行政許可・スタジオ手配・最新シネマ機材レンタルをワンストップで実現します。",
    ctaHeading: "中国撮影コーディネート・お見積り相談",
    ctaBody:
      "企画書やロケ地をご共有いただければ、現地スタッフ手配・撮影許可・機材リストを含めた概算見積りを迅速にご案内いたします。",
    faqs: [
      {
        q: "中国での撮影許可（道路・施設・工場・商業施設など）はどのように取得できますか？",
        a: "中国各地の映画・テレビ協会との深い協力関係を活用し、現地の行政・公安・施設管理窓口への撮影許可申請からスタジオ手配まで合法かつスムーズに調整いたします。",
      },
      {
        q: "日本やヨーロッパからカメラ機材を持ち込む必要はありますか？",
        a: "原則不要です。上海・北京・深圳・広州の提携レンタルハウスにてARRI Alexa 35 / Mini LF、RED V-Raptor、Sony FX9、シネマレンズ、特機・照明トラックを現地手配できるため、ATAカルネ手続きや超過手荷物コストを大幅に削減できます。",
      },
      {
        q: "日本や海外オフィスからリモートで中国現地の撮影に立ち会うことはできますか？",
        a: "はい。低遅延モニターライブ配信（Teradek / QTake）とFrame.ioによる翌日朝のプレビュー共有により、海外からリアルタイムで画角や演技をご確認いただけます。",
      },
    ],
  },
  {
    code: "ko",
    hreflang: "ko",
    htmlLang: "ko",
    label: "KO",
    nativeName: "한국어",
    routePath: "/ko-china-film-fixer",
    canonicalUrl: "https://yeah-amsterdam.nl/ko-china-film-fixer",
    metaTitle: "중국 촬영 코디네이터·로케이션 픽서·장비 렌탈 (상하이·베이징·심천) | YEAH",
    metaDescription:
      "해외 감독·제작사·기업을 위한 중국 현지 촬영 코디네이터 및 라인 프로듀서 서비스. 중국 현지 영화·TV 협회와의 긴밀한 협력으로 촬영 허가, ARRI/RED 장비 렌탈, 이중언어 스태프를 원스톱 지원합니다.",
    keywords:
      "중국 촬영 코디네이터, 중국 로케이션 픽서, 중국 촬영 허가 대행, 상하이 광고 촬영 팀, 베이징 다큐멘터리 촬영 코디네이터, 심천 공장 홍보영상 촬영, 중국 영화드라마협회 촬영 협력, 중국 현지 촬영장비 렌탈 ARRI RED, 중국 원격 촬영 라이브 모니터링, 해외 제작사 중국 촬영 대행, YEAH Agency Amsterdam",
    badge: "중국 로케이션 프로덕션 · 현지 영화·TV 협회 공식 협력 네트워크",
    title:
      "해외 감독 및 브랜드를 위한 중국 현지 촬영 코디네이터·장비·인허가 원스톱 솔루션",
    subtitle:
      "상하이, 베이징, 심천, 광저우, 청두, 홍콩에서 광고·다큐멘터리·공장 홍보영상을 촬영하시나요? 중국 현지 영화·드라마 협회와의 깊은 협력 네트워크로 촬영 허가, ARRI/RED 시네마 장비, 이중언어 스태프를 즉시 배치합니다.",
    introduction:
      "한국, 유럽, 미국 제작사 및 브랜드가 중국 본토에서 직접 촬영을 진행하려면 복잡한 지자체 촬영 허가, ATA 까르네 통관, 현지 장비 조달 및 언어 소통 문제를 해결해야 합니다. YEAH Agency Amsterdam은 중국 주요 도시의 베테랑 제작 네트워크와 지역 영화·TV 협회와의 긴밀한 파트너십을 바탕으로 촬영 인허가, 스튜디오 대관, 시네마 장비 렌탈, 이중언어 스태프 구성을 하나의 투명한 계약으로 제공합니다.",
    ctaHeading: "중국 현지 촬영 픽서 및 견적 문의",
    ctaBody:
      "촬영 도시와 일정, 필요 장비 규모를 알려주시면 24시간 내에 맞춤형 프로덕션 플랜과 견적을 회신해 드립니다.",
    faqs: [
      {
        q: "중국 현지 영화·드라마 협회와의 협력이 촬영에 어떤 도움이 되나요?",
        a: "지역 영화·TV 협회와의 직접적인 파트너십을 통해 상하이·베이징·심천·헝뎬 등 주요 도시의 야외 로케이션 허가, 산업단지 및 랜드마크 촬영 승인, 대형 스튜디오 예약을 신속하고 안정적으로 처리할 수 있습니다.",
      },
      {
        q: "한국이나 유럽에서 촬영 장비를 직접 가지고 들어가야 하나요?",
        a: "아닙니다. 중국 현지 파트너 렌탈 하우스를 통해 ARRI Alexa 35 / Mini LF, RED V-Raptor, Sony FX9, 시네마 렌즈 및 조명 차량을 현지에서 바로 조달하므로 ATA 까르네 보증금과 항공 화물 비용을 절감할 수 있습니다.",
      },
      {
        q: "서울이나 해외 본사에서 원격으로 중국 현장 촬영을 디렉팅할 수 있나요?",
        a: "네, 가능합니다. 초저지연 라이브 모니터링(Teradek / QTake)으로 현장을 실시간 송출하며, 촬영 다음 날 오전 9시까지 Frame.io를 통해 동기화된 데일리즈 프록시 파일을 받아보실 수 있습니다.",
      },
    ],
  },
];

export const CHINA_FIXER_LOCALES_MAP: Record<ChinaFixerLocaleCode, ChinaFixerLocaleConfig> =
  CHINA_FIXER_LOCALE_LIST.reduce((acc, item) => {
    acc[item.code] = item;
    return acc;
  }, {} as Record<ChinaFixerLocaleCode, ChinaFixerLocaleConfig>);
