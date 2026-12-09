import type { ServiceLocalization, CaseLocalization } from "./zhContent";

export const SERVICE_NL_CONTENT: Record<string, ServiceLocalization> = {
  "creative-agency": {
    title: "Storytelling & Content",
    subBrand: "YEAH Agency Cinema & Content Studio",
    badge: "BRAND STORYTELLING · COMMERCIËLE CONTENT · BROADCAST",
    tagline:
      "High-end videoproductie studio & video agency in Amsterdam voor merkverhalen, business comms, YouTube-series, events en bruiloftsfilms.",
    desc: "De in-house high-end videoproductie studio van YEAH Agency Amsterdam voor bedrijfsfilms, business comms video’s, YouTube-podcasts, Amsterdam RAI beurs-aftermovies, commercials en ‘Tram Dating’.",
    longOverview:
      "Sinds 2020 actief in Amsterdam slaat onze high-end videoproductie studio de brug tussen cinematische visuele verhalen, corporate business comms, YouTube-series en broadcastkwaliteit. Uitgerust met cinema-camerasystemen (ARRI, RED, Sony Cinema Line), gecertificeerde drones en eigen DaVinci Resolve kleurcorrectie leveren wij videocontent met internationale impact.",
    featuredSpotlight: {
      title: "YEAH Agency High-End Videoproductie Studio — Amsterdam",
      subtitle: "Amsterdams Video Agency voor Merkverhalen, Business Comms & YouTube-Series",
      description:
        "In-house content- en videoproductieteam gevestigd in Amsterdam. Uitgelicht werk omvat o.a. de bruiloftsfilm in Woerden, Amsterdam RAI beurs-aftermovies, Aspadz Fatbike Amsterdam, Hanshow Boedapest B2B-interviews, Ymoas, Eindhoven Ramen en de realityserie ‘Tram Dating’.",
      badge: "IN-HOUSE CONTENT & STORYTELLING STUDIO · AMSTERDAM",
      stats: [
        { label: "Opgericht", value: "2020 (AMS)" },
        { label: "Bereik", value: "Europa · VS · China" },
        { label: "Camerastandaard", value: "ARRI / RED 6K" },
      ],
    },
    metrics: [
      { value: "4K / 6K", label: "Cinema-kwaliteit camerapakketten" },
      { value: "Miljoenen", label: "Weergaven via TV & digitale campagnes" },
      { value: "Full-Cycle", label: "Concept, regie, geluid & DaVinci grading" },
    ],
    scopeList: [
      {
        title: "Commerciële Bedrijfsfilms & Merkcampagnes",
        desc: "Bioscoopwaardige commercials, digitale campagnes, visuele storytelling en productvideo’s met hoge conversie.",
      },
      {
        title: "Televisie- & Realityserie Productie",
        desc: "Originele realityformats (zoals ‘Tram Dating’), gesynchroniseerde mobiele multi-cam opstellingen en snelle dagelijkse montage.",
      },
      {
        title: "Luxe & Destination Bruiloftsfilms",
        desc: "Cinematische trouwfilms in Woerden, langs de Amsterdamse grachten, op landgoederen en door heel Europa.",
      },
      {
        title: "Nederlandse & Europese Vakbeurzen (RAI, Ahoy, Duitsland, Spanje, Frankrijk)",
        desc: "Beurs-aftermovies, standinterviews en 48-uurs recaps op Amsterdam RAI (IBC, Money20/20, GreenTech, METSTRADE, PLMA, Interclean, HLTH Europe), Breakbulk Europe, MWC/ISE Barcelona, Intersolar München, IFA Berlijn, Hannover Messe, MEDICA, EuroShop & VivaTech Parijs.",
      },
      {
        title: "AI Commerciële Videoproductie & Conceptfilms",
        desc: "Regiegestuurde AI-campagnes met consequente voertuig- en karaktercontinuïteit, sound design en DaVinci Resolve afwerking binnen 3–5 werkdagen.",
      },
      {
        title: "DaVinci Resolve Color Grading & Sound Design",
        desc: "Nauwkeurige HDR-kleurbewerking, ruimtelijke audiomixage, gelicenseerde muziek en meertalige ondertiteling.",
      },
      {
        title: "Pan-Europa & VS Productie · China Film- & TV-Netwerk",
        desc: "Bewezen opname-ervaring in Zwitserland, Frankrijk, Hongarije, het VK en de VS — plus directe lokale apparatuur, line-producers en Film- & TV-Vereniging ondersteuning voor Europese teams die in China filmen.",
      },
      {
        title: "Crowdfunding, Executive IP, Micro-Drama's & B-Roll Abonnementen",
        desc: "Kickstarter/Indiegogo hardware-lanceringen (€1.800+), China-EU B2B klantcases, 2-uurs Executive Travel IP-opnames (€950+), NL-vestiging visuele startpakketten (€1.500+), Europese micro-drama's en B-Roll abonnementen (€500+).",
      },
    ],
    methodologySteps: [
      {
        step: "01",
        title: "Script, Concept & Vergunningen",
        desc: "Vertaling van merkdoelen, eventdraaiboeken of trouwverhalen naar een strak storyboard en lokale filmlocatie-afstemming.",
      },
      {
        step: "02",
        title: "Multi-Camera Cinematografie op Locatie",
        desc: "Inzet van ARRI Alexa, RED en Sony Cine camera’s met draadloze audiosets, lichtopstelling en gecertificeerde drone-opnamen.",
      },
      {
        step: "03",
        title: "Montage & DaVinci Color Mastering",
        desc: "Ritmische storytelling-montage, kleurwetenschap in DaVinci Resolve, audio-nabewerking en gelicenseerde muziek.",
      },
      {
        step: "04",
        title: "Broadcast & Multi-Platform Oplevering",
        desc: "Oplevering van 4K masters, breedbeeld bedrijfsfilms en verticale Reels/TikTok-edits binnen 7 werkdagen.",
      },
    ],
    rateCard: {
      eyebrow: "Transparante Tarieven · Amsterdam & Benelux",
      title: "Vanaf-prijzen per Project & Dagtarieven",
      subtitle:
        "Heldere B2B-richtprijzen (Vanaf / Starting from) inclusief voorbespreking, opname en basismontage — opgebouwd rond tastbare resultaten in plaats van camera-jargon.",
      taxNote: "Alle genoemde tarieven zijn vanaf-prijzen (excl. 21% BTW)",
      tiers: [
        {
          category: "Social Media & Commerciële Shorts (Reels / TikTok / Ads)",
          price: "Vanaf €850 – €1.500+",
          vatNote: "excl. 21% BTW",
          deliverables:
            "Halve draaidag (~4 uur) met één camera, basislicht en audio; oplevering van 1–3 verticale video’s (15–60 sec), kleurcorrectie en muzieklicentie.",
        },
        {
          category: "Evenement & Beurs Aftermovie",
          price: "Vanaf €950 – €1.800+",
          vatNote: "excl. 21% BTW",
          deliverables:
            "Halve tot hele draaidag op locatie (bijv. Amsterdam RAI); oplevering van 1 energieke aftermovie (60–90 sec) plus korte social clips.",
        },
        {
          category: "Bedrijfsfilm & Klanttestimonial",
          price: "Vanaf €1.800 – €3.500+",
          vatNote: "excl. 21% BTW",
          deliverables:
            "Inclusief creatief concept, dual-camera interview met belichting/audio, B-roll opnamen en een 2–3 minuten merk- of klantverhaal.",
        },
        {
          category: "Video Podcast & Maandelijkse Contentserie",
          price: "Vanaf €1.500 – €2.500+ / sessie",
          vatNote: "excl. 21% BTW",
          deliverables:
            "Multi-cam opname in studio of op kantoor; volledige hoofdaflevering plus 3–5 korte social highlights (ideaal als maandelijks pakket).",
        },
        {
          category: "AI Commerciële Video & Conceptfilms (AI Video Production)",
          price: "Vanaf €850 – €1.800+",
          vatNote: "excl. 21% BTW",
          deliverables:
            "Snelle oplevering binnen 3–5 werkdagen: creatief storyboard, consistente multi-shot continuïteit, DaVinci Resolve grading, sound design, 16:9 & 9:16 cutdowns en 2 revisierondes.",
        },
        {
          category: "24-Uurs Video Spoedservice (Last-Minute Cameraman / Montage Redding)",
          price: "2× Spoedtarief · €1.000+/4u (Crew) · Vanaf €1.100+ (Montage)",
          vatNote: "excl. 21% BTW · 2× Regulier Tarief",
          deliverables:
            "Stand-by cameraman bij plotselinge uitval of spoedevent in Nederland (€1.000+/4u · €1.700+/8u), of complete redding binnen 24 uur van vastgelopen, onscherp of slecht opgenomen beeldmateriaal (vanaf €1.100+).",
        },
      ],
      dayRatesTitle: "Alleen Camera / Crew Dagtarieven & Post-Productie (Voor Agencies)",
      dayRatesSubtitle:
        "Voor bureaus of marketingteams met eigen editors die een ervaren Amsterdamse cameraman/DoP met apparatuur of losse montagecapaciteit zoeken.",
      dayRates: [
        {
          label: "Halve Draaidag (t/m 4 uur)",
          rate: "€500 – €750 (excl. 21% BTW)",
          detail: "Inclusief cinema/systeemcamera, kernlenzen en professionele audio-opname.",
        },
        {
          label: "Hele Draaidag (t/m 8 uur)",
          rate: "€850 – €1.300 (excl. 21% BTW)",
          detail: "Standaard dagtarief senior cameraman/DoP in Amsterdam (grote lichtsets of special rigs op aanvraag).",
        },
        {
          label: "Montage & Kleurcorrectie",
          rate: "€75 – €110 / uur of €550 – €800 / dag",
          detail: "Montage, DaVinci Resolve color grading, audiomix en meertalige ondertiteling (excl. 21% BTW).",
        },
      ],
      includedGuarantees: [
        {
          title: "2 Revisierondes Inbegrepen",
          detail: "Elke projectopdracht bevat standaard 2 gestructureerde feedback- en correctierondes.",
        },
        {
          title: "Commerciële Muzieklicentie",
          detail: "Vooraf vrijgegeven muziekrechten voor website, YouTube en betaalde social campagnes.",
        },
        {
          title: "Levering Binnen 7 Werkdagen",
          detail: "Betrouwbare oplevering binnen 7 werkdagen na afronding van de draaidag.",
        },
      ],
      travelPolicy: {
        label: "Reiskosten binnen Amsterdam (Ring A10)",
        detail:
          "Geen reiskosten binnen Amsterdam en de Ring A10 (€0 toeslag). Buiten de Ring A10 rekenen wij transparant €0,23 – €0,35 per km.",
      },
    },
    faqs: [
      {
        q: "Wat kost het laten maken van een bedrijfsfilm of eventvideo in Amsterdam?",
        a: "Onze B2B vanaf-prijzen (excl. 21% BTW) zijn: Social Media & Commerciële Shorts (halve dag, 1–3 video’s) vanaf €850 – €1.500; Evenement & Beurs Aftermovies vanaf €950 – €1.800; Bedrijfsfilms & Testimonials vanaf €1.800 – €3.500; en Video Podcasts vanaf €1.500 – €2.500+ per sessie. Standaard inbegrepen: 2 revisierondes, commerciële muzieklicentie, levering binnen 7 werkdagen en €0 reiskosten binnen Amsterdam Ring A10 (€0,23–€0,35/km daarbuiten). Losse crew-tarieven starten op €500 – €750 (halve dag) en €850 – €1.300 (hele dag).",
      },
      {
        q: "Welke voorbeelden heeft YEAH Agency in Nederland geproduceerd?",
        a: "Onder meer onze bruiloftsfilm in Woerden, beurs-aftermovies in Amsterdam RAI, commercials voor Aspadz Fatbike, Ymoas en Eindhoven Ramen, Europese B2B-interviews voor Hanshow in Boedapest en de realityserie Tram Dating.",
      },
      {
        q: "Wat houdt het project ‘Tram Dating’ in?",
        a: "‘Tram Dating’ is een originele reality-datingserie die momenteel in Nederland wordt geproduceerd, waarbij Aziatische singles elkaar ontmoeten aan boord van historische en moderne trams door Amsterdam.",
      },
      {
        q: "Wat zit er in een bruiloftsvideo-pakket in Nederland of Europa?",
        a: "Voorbespreking, opnamen in Woerden, Amsterdam of op Europese kastelen met meerdere 4K cinema-camera’s, gecertificeerde dronebeelden, een snelle social teaser binnen 48 uur en een complete film op maat.",
      },
      {
        q: "Leveren jullie ook AI commerciële videoproducties met voorbeelden?",
        a: "Ja. Wij combineren gerichte creatieve art-direction, multi-shot continuïteit, DaVinci Resolve color grading en sound design om high-concept visuals in 3–5 werkdagen op te leveren — bekijk onze referentiecases: Case 01 (Blauwe F1 Nachtrace Commercial in 6 shots) en Case 02 (Winter Feestdagen & Nieuwjaarscampagne, scènes 1-1 t/m 1-5). Prijzen starten vanaf €850 – €1.800+ excl. 21% BTW.",
      },
      {
        q: "Bieden jullie een 24-uurs spoedservice voor last-minute events of vastgelopen ruw materiaal?",
        a: "Ja. Onze 24-uurs spoedservice dekt twee urgente situaties: (1) directe inzet van een stand-by cameraman in Amsterdam en heel Nederland als een event morgen plaatsvindt of een freelancer uitvalt; en (2) 24-uurs herstel van lastig of chaotisch ruw materiaal — wij herstellen ruisende audio, stabiliseren schokkerige beelden, matchen kleurprofielen en leveren binnen 24 uur een strakke eindmontage op.",
      },
      {
        q: "Filmen jullie ook in heel Europa (Zwitserland, Frankrijk, Hongarije, VK) en de VS — én kunnen jullie Europese merken in China helpen filmen?",
        a: "Ja. Ons team heeft ervaring in Zwitserland, Frankrijk, Hongarije, het Verenigd Koninkrijk, Nederland en de Verenigde Staten. Daarnaast beschikken wij in China over een uitgebreid netwerk van lokale line-producers, verhuurhuizen (ARRI/RED) en nauwe samenwerkingen met lokale Film- en Televisieverenigingen om vergunningen en complexe producties in China soepel op te lossen.",
      },
      {
        q: "Leveren jullie ook Kickstarter-video's, Executive Travel IP-pakketten, NL-vestigingsvideo's of micro-drama coproducties?",
        a: "Ja. Wij combineren Europese draailocaties met Chinese maakindustrie en ‘Tram Dating’ broadcast-ervaring voor Kickstarter hardware-lanceringen (€1.800+), 2-uurs Executive IP-sessies tijdens RAI/zakenreizen (€950+), NL-entree visuele startpakketten (€1.500+), Europese micro-drama coproducties en maandelijkse B-Roll / AI seizoenscampagnes.",
      },
      {
        q: "Werken jullie naast Amsterdam ook voor videoproductie in Rotterdam, Den Haag, Utrecht, Eindhoven en andere steden in Nederland?",
        a: "Ja, wij filmen door alle 12 provincies van Nederland: onder meer in Amsterdam (RAI & Zuidas), Rotterdam (Haven & Ahoy), Den Haag (World Forum & Scheveningen), Utrecht (Jaarbeurs & Woerden), Eindhoven (Brainport & High Tech Campus), Haarlem, Leiden, Delft, Amstelveen, Almere, Maastricht (MECC), Groningen, Tilburg, Breda, 's-Hertogenbosch, Arnhem, Nijmegen, Amersfoort, Enschede en Zwolle. Binnen Ring A10 Amsterdam rekenen wij €0 reiskosten (€0,23–€0,35/km daarbuiten).",
      },
    ],
  },
  "business-consulting": {
    title: "Corporate Consulting",
    subBrand: "NL Vestiging, Immigratie & Batterij-Compliance",
    badge: "NL VESTIGING & BV · IMMIGRATIE · BATTERIJ-COMPLIANCE",
    tagline:
      "Begeleiding voor internationale bedrijven bij het openen van een Nederlands filiaal of BV, kennismigrantenvisums en EU-regelgeving voor nieuwe-energiebatterijen & EPR.",
    desc: "Directe operationele uitvoering in Nederland voor buitenlandse ondernemingen: oprichting van een Nederlands filiaal (Bijkantoor) of BV-dochter, IND-immigratie en kennismigrantenvisums, plus volledige naleving van de EU Batterijverordening (2023/1542) en EPR.",
    longOverview:
      "Nederland is dé Europese toegangspoort dankzij hoogwaardige logistiek, fiscale verdragen en heldere regelgeving. YEAH treedt op als uw vaste uitvoeringspartner in Amsterdam voor buitenlandse ondernemingen: wij richten Nederlandse filialen (Bijkantoor) en BV’s in met KvK-registratie, verzorgen zakelijke immigratie en werkvergunningen (IND Erkend Referent, ~21 werkdagen EOR-kennismigranten & 30%-regeling), en begeleiden producenten van energieopslag (ESS) en lithiumbatterijen bij de EU Batterijverordening (2023/1542), Stibat-registratie en Verpact/WEEE EPR-compliance.",
    externalUrlLabel: "Bekijk Dossier Nederlandse Markttoetreding",
    externalUrlDescription:
      "Bekijk ons visuele overzicht over het oprichten van een Nederlands filiaal, bedrijfs-immigratie en wet- en regelgeving.",
    metrics: [
      { value: "2–4 Wkn", label: "Oprichting NL Filiaal / BV & KvK" },
      { value: "~21 Dagen", label: "IND Kennismigrant Visum & Dispatch" },
      { value: "EU 2023/1542", label: "Batterijverordening & EPR Compliance" },
    ],
    scopeList: [
      {
        title: "Nederlands Filiaal (Bijkantoor) & BV voor Buitenlandse Bedrijven",
        desc: "Volledige ondersteuning voor internationale bedrijven bij vestiging in Nederland: apostille-documentatie, KvK-inschrijving, BTW-nummer en EU EORI-douanenummer.",
      },
      {
        title: "Bedrijfsimmigratie, IND Erkend Referent & Kennismigranten",
        desc: "Aanvraag van IND Erkend Referentschap of snelle plaatsing via EOR (~21 werkdagen) voor kennismigrantenvisums, ICT-vergunningen en gezinshereniging.",
      },
      {
        title: "EPR Registratie Nederland (Verpact, WEEE) & EU Batterijverordening (2023/1542)",
        desc: "Complete EPR registratie en naleving voor verpakkingen (Verpact / Afvalfonds), elektronica (WEEE / Stichting OPEN) en EV-, e-bike-, energieopslag (ESS)- en lithiumbatterijen (Stichting Stibat Services & Batterijpaspoort).",
      },
      {
        title: "Fiscale Structuur, Belastingdienst & 30%-Regeling",
        desc: "BTW, Vennootschapsbelasting (VPB), Artikel 23 import-BTW verlegging en aanvraag van de 30%-regeling voor ingevlogen internationaal talent.",
      },
      {
        title: "Zakelijke Bankrekeningen & AML/UBO-Onboarding",
        desc: "Voorbereiding van Europese AML- en UBO-dossiers voor vlotte opening van Nederlandse en SEPA zakelijke bankrekeningen.",
      },
    ],
    methodologySteps: [
      {
        step: "01",
        title: "Structuur-, Immigratie- & Compliance-Blauwdruk",
        desc: "Keuze tussen Nederlands filiaal (Bijkantoor) of BV-dochter, immigratietraject en batterij-/EPR-verplichtingen.",
      },
      {
        step: "02",
        title: "Apostille, Notaris & KvK-Registratie",
        desc: "Op afstand coördineren van gelegaliseerde moederdocumenten en volmachten voor uw KvK-nummer en belastingregistraties.",
      },
      {
        step: "03",
        title: "Batterij- / EPR-Aangiftes & Zakelijk Bankieren",
        desc: "Registratie bij Stibat, Verpact en Stichting OPEN plus begeleiding bij het openen van een Europese bedrijfsrekening.",
      },
      {
        step: "04",
        title: "Werkvergunningen & Operationele Start",
        desc: "Afronding van IND-kennismigrantenvisums, BSN-inschrijvingen en 30%-regeling zodat uw team direct aan de slag kan.",
      },
    ],
    faqs: [
      {
        q: "Hoe kan een buitenlands bedrijf een Nederlands filiaal (Bijkantoor) of BV openen zonder fysiek bezoek?",
        a: "Een Bijkantoor kan binnen 2–4 weken op afstand worden geopend zonder minimumkapitaal, met geapostilleerde moederdocumenten, een volmacht en een KvK-waardig zakelijk adres in Amsterdam. Voor een aparte BV met beperkte aansprakelijkheid regelen wij notariële oprichting op afstand binnen 3–5 weken.",
      },
      {
        q: "Hoe regelen jullie werkvergunningen en kennismigranten voor expats?",
        a: "Wij ondersteunen zowel directe IND Erkend Referent-aanvragen voor uw Nederlandse entiteit als snelle EOR-detachering wanneer u direct wilt schakelen — met goedgekeurde kennismigrantenvisums in circa 21 werkdagen inclusief partnerwerkvergunning.",
      },
      {
        q: "Welke regels gelden in Nederland en de EU voor nieuwe-energiebatterijen en energieopslag (ESS)?",
        a: "Onder de EU Batterijverordening (EU 2023/1542) en Nederlandse producentenverantwoordelijkheid (EPR) moeten aanbieders van EV-batterijen, thuis/industriële energieopslag en lithiumbatterijen zich registreren bij Stibat, zo nodig een gevolmachtigde aanstellen, gewichten rapporteren en voldoen aan Batterijpaspoort-, Verpact- en WEEE-eisen.",
      },
      {
        q: "Wat levert de Nederlandse 30%-regeling op voor internationale specialisten?",
        a: "Kwalificerende werknemers die vanuit het buitenland worden aangetrokken met een kennismigrantenstatus kunnen tot 30% van hun brutosalaris belastingvrij ontvangen (conform de geldende wettelijke normen).",
      },
    ],
  },
  "custom-it-services": {
    title: "Technology",
    subBrand: "Digitale Platforms & DriveViewer iOS",
    badge: "ENTERPRISE TECHNOLOGIE & EIGEN SOFTWAREPLATFORMS",
    tagline: "Schaalbare cloudtechnologie, strikte AVG/GDPR-compliance en eigen digitale producten.",
    desc: "Ontwikkeling van maatwerk bedrijfstechnologie, Europese cloudarchitecturen en eigen softwareproducten — waaronder DriveViewer, ons rijschoolplatform live in de Apple App Store.",
    longOverview:
      "Het bouwen van digitale platforms in Europa vereist waterdichte AVG/GDPR-gegevensbescherming, lage netwerklatentie en doordachte gebruikservaring. YEAH Technology ontwikkelt hoogwaardige bedrijfssystemen én eigen softwareproducten: van onze eigen App Store-app DriveViewer tot geautomatiseerde Douane EDI-handelsplatformen.",
    externalUrlLabel: "Bekijk DriveViewer in de Apple App Store",
    externalUrlDescription:
      "Onze eigen iOS-applicatie voor moderne rijscholen en instructeurs in Nederland, direct beschikbaar in de App Store.",
    featuredSpotlight: {
      title: "DriveViewer — Modern iOS Platform voor Rijscholen",
      subtitle: "Eigen Technologieproduct Live in de Apple App Store",
      description:
        "Volledig ontwikkeld in Amsterdam door het engineering-team van YEAH: DriveViewer is dé specialistische iOS-app voor Nederlandse en Europese rijscholen, instructeurs en leerlingen — met realtime lesplanning, 46 officiële CBR-beoordelingspunten, agenda-overzichten en eigen rijschoolbranding.",
      badge: "LIVE IN DE APPLE APP STORE · DRIVEVIEWER",
      stats: [
        { label: "Platform", value: "iOS / iPadOS" },
        { label: "Beoordeling", value: "46 CBR Punten" },
        { label: "App Store", value: "Zakelijk" },
      ],
      linkLabel: "App Store Pagina",
    },
    metrics: [
      { value: "99,99%", label: "Beschikbaarheid & SLA-garantie" },
      { value: "< 200ms", label: "Intercontinentale datasynchronisatie" },
      { value: "AVG / GDPR", label: "100% Europese datacompliance" },
    ],
    scopeList: [
      {
        title: "DriveViewer & Eigen Mobiele Productontwikkeling",
        desc: "Ontwerp en bouw van native iOS/Android bedrijfsapplicaties, zoals DriveViewer met realtime lesboeking en CBR-voortgangsregistratie.",
      },
      {
        title: "Maatwerk ERP & Nederlandse Douane EDI-Koppelingen",
        desc: "Multi-valuta afwikkeling, directe koppeling met Nederlandse Douane (EDI) en geautomatiseerd voorraadbeheer.",
      },
      {
        title: "Europese AVG / GDPR-Privacy & Encryptie",
        desc: "End-to-end versleuteling, dataopslag uitsluitend binnen EU-regio’s (Amsterdam/Frankfurt) en waterdichte auditlogs.",
      },
      {
        title: "Multi-Regio Cloudinfrastructuur (AWS / GCP / Azure)",
        desc: "Hoogbeschikbare Kubernetes-clusters met automatische failover en snelle synchronisatie tussen Europa en Azië.",
      },
      {
        title: "Enterprise AI-Workflows & API-Middleware",
        desc: "Veilige AI-documentverwerking voor handelsstromen en stabiele REST/GraphQL-koppelingen op bestaande ERP-systemen.",
      },
    ],
    methodologySteps: [
      {
        step: "01",
        title: "Architectuur & AVG/GDPR-Audit",
        desc: "Analyse van datastromen, Europese privacygrenzen, prestatie-eisen en externe koppelingen.",
      },
      {
        step: "02",
        title: "Prototyping & Databasemodellering",
        desc: "Opzetten van API-contracten, versleutelde PostgreSQL-structuren en event-driven synchronisatie.",
      },
      {
        step: "03",
        title: "Iteratieve Bouw & Belastingtests",
        desc: "Geautomatiseerde CI/CD-pipelines, uitgebreide tests en simulaties onder hoge gelijktijdige belasting.",
      },
      {
        step: "04",
        title: "Zero-Downtime Livegang & 24/7 Beheer",
        desc: "Naadloze ingebruikname zonder bedrijfsstilstand, realtime monitoring en vaste SLA-ondersteuning.",
      },
    ],
    faqs: [
      {
        q: "Wat is DriveViewer en wat zegt het over de technische expertise van YEAH?",
        a: "DriveViewer is onze eigen native iOS-applicatie in de Apple App Store, gebouwd voor Nederlandse rijscholen en instructeurs met realtime planning, 46 officiële CBR-lesonderdelen en white-label rijschoolbranding.",
      },
      {
        q: "Hoe garandeert YEAH AVG/GDPR-compliance voor internationale bedrijven?",
        a: "Wij scheiden persoonsgegevens al in de architectuurfase en slaan Europese data geïsoleerd op in EU-cloudregio’s (Amsterdam of Frankfurt), met versleuteling en geautomatiseerde bewaartermijnen.",
      },
      {
        q: "Kunnen jullie maatwerksoftware koppelen aan bestaande ERP’s en de Douane?",
        a: "Ja. Wij bouwen snelle API-middleware die legacy-systemen feilloos verbindt met moderne web/mobiele portals en Nederlandse Douane (EDI)-aangiftes.",
      },
    ],
  },
};

export const CASE_NL_CONTENT: Record<string, CaseLocalization> = {
  "case-wedding-woerden": {
    title: "Bruiloft in Woerden — Documentaire Trouwfilm",
    clientCategory: "Bruidsparen & Trouwcinematografie · Woerden, Nederland",
    serviceName: "Storytelling & Content",
    tag: "03 · TROUWFILM · WOERDEN",
    summary:
      "Intieme documentaire trouwfilm opgenomen in Woerden, waarin spontane geloften, warm daglicht en oprechte emoties tijdloos zijn vastgelegd.",
    challenge:
      "Alle emotionele momenten onopvallend vastleggen tussen historische binnenlocaties en het open Nederlandse buitenlandschap.",
    solution:
      "Gebruik van compacte full-frame cinemacamera’s met lichtsterke prime-lenzen en discrete draadloze audio tijdens de ceremonie.",
    deliverables: [
      "Cinematische trouw-highlight film op maat",
      "Volledige integratie van geloften en live ceremonie-audio",
      "Warme redactionele DaVinci Resolve kleurgrading",
      "Kwaliteitsmasters voor zowel smartphone als groot scherm",
    ],
    outcome:
      "Een emotionele, tijdloze herinnering aan een onvergetelijke trouwdag in het hart van Nederland.",
    externalLinkLabel: "Bekijk op YouTube",
  },
  "case-event-rai-amsterdam": {
    title: "Amsterdam RAI & Europese Vakbeurzen — Event Aftermovie",
    clientCategory: "B2B Beurs- & Evenementenproductie · Amsterdam RAI & Europa",
    serviceName: "Storytelling & Content",
    tag: "02 · BEURSPRODUCTIE · AMSTERDAM RAI & EUROPA",
    summary:
      "Dynamische beursregistratie en zakelijke aftermovie opgenomen in de Amsterdam RAI, met keynotes, standinteractie en live productdemo’s — inzetbaar op IBC, Money20/20, GreenTech, METSTRADE, PLMA, Interclean, Breakbulk Europe, MWC/ISE Barcelona, Intersolar München, IFA Berlijn, Hannover Messe, MEDICA, EuroShop & VivaTech.",
    challenge:
      "Snel navigeren door drukke internationale beurshallen met krappe deadlines en heldere spraakopnamen midden in beursrumoer.",
    solution:
      "Inzet van een wendbare gimbal-cinema-unit met richtingsgevoelige draadloze microfoons en directe montage voor snelle B2B-publicatie.",
    deliverables: [
      "Officiële Amsterdam RAI conferentie- & beurs-aftermovie",
      "Directie-interviews op de beursvloer en sfeervolle B-roll",
      "Snelle LinkedIn- en social media-edits voor direct na de beurs",
      "Professionele audio-egalisatie en uniforme kleurbewerking",
    ],
    outcome:
      "Zette de energie en schaal van de deelname in Amsterdam RAI direct om in krachtige online B2B-marketingcontent.",
    externalLinkLabel: "Bekijk op YouTube",
  },
  "case-aspadz-fatbike": {
    title: "Aspadz Fatbike Amsterdam — Stedelijke E-Mobility Commercial",
    clientCategory: "Elektrische Mobiliteit & Lifestyle · Amsterdam",
    serviceName: "Storytelling & Content",
    tag: "01 · COMMERCIAL · ASPADZ AMSTERDAM",
    summary:
      "Energieke e-bike commercial gefilmd door de straten en langs de grachten van Amsterdam voor Aspadz Fatbike.",
    challenge:
      "Snelle tracking shots langs drukke Amsterdamse fietspaden en klinkerbruggen scherp en stabiel in beeld brengen.",
    solution:
      "Gestabiliseerde camera-tracking gecombineerd met ritmisch sound design en een krachtige urban kleurgrade.",
    deliverables: [
      "Hoofdcommercial (0:57 master edit)",
      "Dynamische tracking- en productdetailopnamen in Amsterdam",
      "Social-formaten voor Meta, TikTok & YouTube campagnes",
      "Custom sound design en DaVinci Resolve color grading",
    ],
    outcome:
      "Hoogwaardige lanceringscampagne voor Aspadz in het hart van de Europese fietsstad.",
    externalLinkLabel: "Bekijk op Vimeo",
  },
  "case-hanshow-budapest": {
    title: "Hanshow Boedapest — Europees B2B Klantinterview & Retail Tech Film",
    clientCategory: "Smart Retail IoT · Boedapest, Hongarije",
    serviceName: "Storytelling & Content",
    tag: "04 · KLANTINTERVIEW · HANSHOW EUROPA",
    summary:
      "Pan-Europese B2B klanttestimonial op locatie in Boedapest voor wereldmarktleider Hanshow over digitale schaplabels in actieve supermarkten.",
    challenge:
      "Strakke interviews filmen in een draaiende winkelomgeving onder gemengd TL-licht zonder het winkelpubliek te storen.",
    solution:
      "Compact Europees reisteam met gecontroleerde interviewverlichting, draadloze audio en macro-opnamen van hardware.",
    deliverables: [
      "B2B klantcase & executive interview (3:19 master)",
      "Praktijkopnamen van retail-workflows in Boedapest",
      "Broadcast-zuivere audio en meertalige ondertiteling",
      "Sales- & beursedit voor Europese retailconferenties",
    ],
    outcome:
      "Sterk overtuigingsmateriaal voor het Europese salesteam van Hanshow op internationale vakbeurzen.",
    externalLinkLabel: "Bekijk op Vimeo",
  },
  "case-ymoas-pet-commercial": {
    title: "Ymoas Pet Supplies — E-Commerce Merk- & Productcommercial",
    clientCategory: "Consumentenproducten Huisdieren · D2C Commercial",
    serviceName: "Storytelling & Content",
    tag: "05 · PRODUCTCOMMERCIAL · YMOAS PET",
    summary:
      "Speelse, tastbare productcommercial voor Ymoas waarin duurzaam hondenspeelgoed en vrolijke interactie centraal staan.",
    challenge:
      "Onvoorspelbare hondenactie regisseren en producttextuur overtuigend tonen binnen een strakke commercial van 22 seconden.",
    solution:
      "High-frame-rate actiebeelden bij helder daglicht met vlotte montage, geoptimaliseerd voor Amazon EU en webshops.",
    deliverables: [
      "Conversiegerichte productcommercial (0:22 ad spot)",
      "Slow-motion actiebeelden en macro-opnamen van materiaal",
      "Frisse lifestyle-belichting en heldere kleurcorrectie",
      "Meerdere uitsnedes voor marktplaatsen en betaalde ads",
    ],
    outcome:
      "Verhoogt merkvertrouwen en conversie op Europese e-commercekanalen.",
    externalLinkLabel: "Bekijk op Vimeo",
  },
  "case-eindhoven-ramen": {
    title: "Eindhoven Ramen — Culinaire & Open-Keuken Commercial",
    clientCategory: "Japans Culinair Merk · Eindhoven, Nederland",
    serviceName: "Storytelling & Content",
    tag: "06 · HORECA COMMERCIAL · EINDHOVEN",
    summary:
      "Zintuigprikkelende horecapromotie gefilmd in Eindhoven, met focus op langzaam getrokken bouillon, open-keuken vakmanschap en gastvrijheid.",
    challenge:
      "Filmen in een compacte, warme keuken met stoom terwijl textuur en contrast van de gerechten haarscherp blijven.",
    solution:
      "Lichtsterke macrolenzen, compacte accentverlichting en meeslepende ASMR-keukengeluiden.",
    deliverables: [
      "Hoofdvideo voor het restaurant en online campagnes",
      "High-frame-rate macrobeelden van noedels, bouillon en chefs",
      "Ritmisch keukengeluid en warme cinematische grading",
      "Social media-formaten voor lokale zichtbaarheid",
    ],
    outcome:
      "Sfeervolle merkfilm die de digitale uitstraling van het restaurant in Eindhoven naar een hoger niveau tilt.",
    externalLinkLabel: "Bekijk op YouTube",
  },
  "case-chinese-restaurant-trailer": {
    title: "Chinese Restaurant Documentaire — Concept Trailer",
    clientCategory: "Culinaire & Culturele Documentaire · Eigen Productie",
    serviceName: "Storytelling & Content",
    tag: "07 · DOCUMENTAIRE TRAILER · CULINAIR",
    summary:
      "Sfeervolle concepttrailer over de culinaire traditie, keukenambacht en familieverhalen achter Chinese restaurants in Europa.",
    challenge:
      "Generaties aan verhalen en het tempo van de wokkeuken samenbrengen in een emotionele trailer van 74 seconden.",
    solution:
      "Observerende keukencinematografie gecombineerd met authentieke kookgeluiden en strakke dramatische montage.",
    deliverables: [
      "Documentaire pitch- & concepttrailer (1:14 master)",
      "Observerende cinematografie achter de schermen",
      "Sfeervol sound design en ritmische montage",
      "Visuele presentatie voor zenders en festivals",
    ],
    outcome:
      "Legde de visuele stijl en emotionele toon vast voor de volledige documentairereeks.",
    externalLinkLabel: "Bekijk op Vimeo",
  },
  "case-chinese-restaurant-intro": {
    title: "Amazing Chinese Restaurants — Titelsequentie & Openingsmontage",
    clientCategory: "Culinaire Documentaireserie · Opening Montage",
    serviceName: "Storytelling & Content",
    tag: "08 · DOCUMENTAIRE INTRO · TITELMONTAGE",
    summary:
      "Karakteristieke opening van 49 seconden voor ‘Amazing Chinese Restaurants’, met een krachtige match-cut montage van vuur, snijwerk en chefs.",
    challenge:
      "Binnen de eerste 45 seconden direct een herkenbare visuele identiteit en dynamiek neerzetten.",
    solution:
      "Strakke ritmische match-cuts gekoppeld aan warme cinema-kleurcorrectie en titelintegratie.",
    deliverables: [
      "Seriematige openingssequentie & intro (0:49 master)",
      "Ritmische match-cut montage en geluidsovergangen",
      "Breedbeeld cinema-mastering met titeltypografie",
      "Uniforme kleurlook over meerdere locaties",
    ],
    outcome:
      "Het vaste visuele uithangbord aan het begin van elke aflevering.",
    externalLinkLabel: "Bekijk op Vimeo",
  },
  "case-ai-motorsport-blue": {
    title: "AI Motorsport Commercial — Blauwe Nachtcircuit Visuele Film (Case 01)",
    clientCategory: "AI Commerciële Videoproductie · Automotive & Sportcampagne",
    serviceName: "Storytelling & Content",
    tag: "09 · AI VIDEO CASE 01 · MOTORSPORT",
    summary:
      "Kobaltblauwe Formule-nachtracecommercial geregisseerd en geproduceerd via YEAH Agency’s AI-cinemaworkflow — met strakke continuïteit in chassis, nat asfalt, helmreflecties en dynamische camerabeweging over 6 aaneengesloten shots zonder tonnen aan circuitafsluiting.",
    challenge:
      "Het filmen van regenachtige F1-nachtraces vanuit laag wegdek, cockpit-POV en coureur close-ups vraagt normaal gesproken om afgesloten stratencircuits, camera-auto’s en zescijferige productiebudgetten.",
    solution:
      "Een strak geregisseerde AI-productiereeks van 6 opeenvolgende shots waarin kleurstelling, natte reflecties, vizierdetail en kobaltblauwe grading naadloos op elkaar aansluiten — opgeleverd in 3–5 werkdagen.",
    deliverables: [
      "6-shot consistente AI commerciële mastersequentie (16:9 breedbeeld & 9:16 social cutdowns)",
      "Identieke voertuig-livery, natte straatreflecties en coureurcontinuïteit door elke cut",
      "Anamorfische blauwe kleurgrading, motor- & regenaudio en titelintegratie",
      "Oplevering binnen 3–5 werkdagen voor merkcampagnes, pitch visuals & digitale ads",
    ],
    outcome:
      "Toont bioscoopwaardige consistentie over 6 verschillende cameralenzen en perspectieven tegen een fractie van traditionele draaikosten.",
    galleryCaptions: [
      "Shot 01 — Extreme macro oogreflectie achter het beslagen kobaltblauwe racevizier.",
      "Shot 02 — Cockpit halo medium close-up met regenstrepen en elektrische lichtsporen.",
      "Shot 03 — Volledige zijdelingse tracking shot van de blauwe Formule-auto op het natte nachtcircuit.",
      "Shot 04 — Ultralaag groothoekshot van voorvleugel en wielophanging vlak boven het natte asfalt.",
      "Shot 05 — Sfeervolle paddock-walk van de coureur richting de dampende racewagen onder schijnwerpers.",
      "Shot 06 — First-person stuurwiel-POV in volle acceleratie langs blauwe neonbarrières.",
    ],
    metrics: [
      { label: "Continuïteit", value: "6 Shots Locked" },
      { label: "Levertijd", value: "3–5 Werkdagen" },
    ],
  },
  "case-ai-winter-festival": {
    title: "Winter Wonderland Nieuwjaar — Feestdagen AI Campagne (Case 02)",
    clientCategory: "AI Commerciële Videoproductie · Feestdagen, Retail & Eventcampagne",
    serviceName: "Storytelling & Content",
    tag: "10 · AI VIDEO CASE 02 · FEESTDAGEN",
    summary:
      "Poëtische vijfdelige feestdagencampagne ('1-1' t/m '1-5') die naadloos verloopt van een klassiek marmeren beeld met een lichtgevende witte vlinder in een besneeuwd dennenbos naar een spiegelglad wintermeer met noorderlichtringen en een 3D 'HAPPY NEW YEAR'-finale.",
    challenge:
      "Magische wintercampagnes met sculpturaal detail, lichteffecten, bosdieren en 3D-feesttypografie kosten via traditionele CGI vaak 6–8 weken en hoge VFX-budgetten.",
    solution:
      "Vijf volledig op elkaar afgestemde AI-scènes (1-1 t/m 1-5) met identiek lichtpalet, optische scherptediepte en aanpasbare 3D-eindtitel voor winkelcentra, retail, horeca en eindejaarsevents.",
    deliverables: [
      "5-scène samenhangend feestdagen-storyboard en geanimeerde AI-commercial (1-1 t/m 1-5)",
      "Consistente marmertextuur, witte vlinder-continuïteit en sneeuwsfeer",
      "Maatwerk 3D eindonthulling ('HAPPY NEW YEAR' of eigen merkboodschap)",
      "Direct bruikbare formaten voor DOOH LED-schermen, Reels & LinkedIn",
    ],
    outcome:
      "Stelt retail-, hospitality- en lifestylemerken in staat om binnen enkele dagen een eigen eindejaars- of eventcampagne te lanceren.",
    galleryCaptions: [
      "Scène 1-1 — Klassiek marmeren beeld in vallende sneeuw terwijl een witte vlinder op haar hand rust.",
      "Scène 1-2 — Macro-opname met geringe scherptediepte terwijl de witte vlinder opstijgt.",
      "Scène 1-3 — Door zonlicht beschenen tracking shot van de vlinder door het winterse dennenbos.",
      "Scène 1-4 — Kleurrijke noorderlichtringen over het wintermeer met versierde bomen en bosdieren.",
      "Scène 1-5 — Grandiose bevroren 3D ‘HAPPY NEW YEAR’-finale boven het spiegelgladde wintermeer.",
    ],
    metrics: [
      { label: "Verhaallijn", value: "Scènes 1-1 t/m 1-5" },
      { label: "Levertijd", value: "3–5 Werkdagen" },
    ],
  },
  "case-tram-dating": {
    title: "Tram Dating — Reality Datingserie (In Productie)",
    clientCategory: "Originele Realityserie · Nederland",
    serviceName: "Storytelling & Content",
    tag: "REALITYSERIE · IN PRODUCTIE",
    summary:
      "Hoofdopnamen en technische realisatie voor ‘Tram Dating’, een originele reality-datingserie waarin singles elkaar ontmoeten in historische Nederlandse trams.",
    challenge:
      "Trillingsvrije multi-camera cinema-rigs in rijdende trams bouwen bij wisselend daglicht en authentieke omgevingsaudio.",
    solution:
      "YEAH ontwikkelde gedempte trammounts, meerkanaals draadloze audiosets en straatopnamen in samenwerking met lokale vervoerders.",
    deliverables: [
      "Maatwerk multi-cam mobiele tramrig en draadloze audio",
      "Opnamen in Amsterdam en op historische tramlijnen",
      "Dagelijkse montage en verhaallijn-structurering",
      "DaVinci Resolve kleurbewerking en broadcast-oplevering",
    ],
    outcome:
      "Momenteel in actieve productie; brengt authentieke ontmoetingen tot leven tegen het decor van historische grachten en trams.",
  },
  "case-tech-landing": {
    title: "Nederlands Filiaal & Europees Hoofdkantoor (BV) voor Buitenlandse Onderneming",
    clientCategory: "Internationale Technologie- & Productiegroep",
    serviceName: "Corporate Consulting",
    tag: "NL FILIAAL · BV OPRICHTING · KVK",
    summary:
      "Oprichting van het Nederlandse filiaal (Bijkantoor) en Europese BV-hoofdkantoor, inclusief apostilles, KvK-inschrijving, BTW/EORI en opening in Amsterdam.",
    challenge:
      "Het buitenlandse moederbedrijf moest binnen 6 weken over een volwaardige EU-entiteit, zakelijke bankrekening en lokale contracten beschikken voor een €10M+ Europese aanbesteding.",
    solution:
      "YEAH regelde apostille-legalisatie, KvK-inschrijving, notariële BV-oprichting, BTW/VPB/EORI-nummers en Europese bank-onboarding.",
    deliverables: [
      "Officieel Nederlands Filiaal (Bijkantoor) & BV geregistreerd bij de KvK",
      "Zakelijke bankrekening met SEPA/SWIFT afwikkeling",
      "BTW-, EORI-douanenummer & Artikel 23-verleggingsregeling",
      "Amsterdams zakelijk vestigingsadres & arbeidscontracten",
    ],
    outcome:
      "Sleutelklare entiteit op tijd opgeleverd; 12 specialistenvergunningen geregeld; klant won de Europese aanbesteding van €10M+.",
    metrics: [
      { label: "Doorlooptijd", value: "2–6 Weken" },
      { label: "Contractwaarde", value: "€10M+" },
    ],
  },
  "case-corporate-immigration": {
    title: "Bedrijfsimmigratie, IND Erkend Referent & 30%-Regeling",
    clientCategory: "Internationale Directie & Ingezetenen Specialisten",
    serviceName: "Corporate Consulting",
    tag: "IMMIGRATIE · IND REFERENT · VISUMS",
    summary:
      "Volledig immigratietraject: status van IND Erkend Referent behaald en 8 internationale gezinnen succesvol naar Amsterdam verhuisd met kennismigrantenvisums en de 30%-regeling.",
    challenge:
      "Strenge financiële solvabiliteitstoetsing bij de IND voor een pas opgerichte buitenlandse dochteronderneming en snelle gezinshereniging.",
    solution:
      "Volledig economisch substantiedossier opgesteld, IND Erkend Referentschap verkregen, kennismigrantenvisums versneld geregeld en BSN-inschrijvingen begeleid.",
    deliverables: [
      "IND Erkend Referentschap officieel toegekend",
      "8 kennismigranten-verblijfsvergunningen en BSN-registraties",
      "Goedgekeurde 30%-regeling belastingvoordelen voor specialisten",
      "Werkvergunningen voor partners en verhuisbegeleiding",
    ],
    outcome:
      "100% slagingspercentage; alle 8 directie- en specialistengezinnen tijdig en compliant in Amsterdam gevestigd.",
  },
  "case-corporate-epr-dispatch": {
    title: "EU Batterijverordening (2023/1542), Nederlandse EPR & Ingenieurs-Detachering",
    clientCategory: "Energieopslag (ESS) & Lithiumbatterij Producent",
    serviceName: "Corporate Consulting",
    tag: "BATTERIJ-COMPLIANCE · STIBAT · IMMIGRATIE",
    summary:
      "Volledige EU Batterijverordening (2023/1542) en Stibat/EPR-registratie afgerond voor een internationale batterijproducent, gecombineerd met plaatsing van 6 ingenieurs binnen 21 werkdagen.",
    challenge:
      "Toetreding tot de EU met lithiumbatterijen en energieopslag vereiste strikte batterij-, Stibat- en WEEE/verpakkings-EPR-compliance plus directe inzet van eigen engineers op locatie.",
    solution:
      "YEAH richtte de compliance-structuur in bij Stichting Stibat Services, Verpact en Stichting OPEN (WEEE), stelde Batterijpaspoort-documentatie op en regelde 6 kennismigrantenvisums in 21 werkdagen.",
    deliverables: [
      "EU Batterijverordening (2023/1542) audit & Stibat batterijregistratie",
      "Wettelijke EPR-certificaten via Verpact & Stichting OPEN (WEEE)",
      "Batterijpaspoort-inrichting & periodieke gewichtsrapportage",
      "6 kennismigranten-werkvergunningen & BSN binnen 21 werkdagen",
    ],
    outcome:
      "100% douane- en markttoegang in de EU voor nieuwe-energiebatterijen, met 6 ingenieurs binnen 3 weken legaal operationeel in Nederland.",
    metrics: [
      { label: "Batterij & EPR", value: "EU 2023/1542" },
      { label: "Ingenieursvisums", value: "21 Werkdagen" },
    ],
  },
  "case-driveviewer-ios": {
    title: "DriveViewer — Modern Platform voor Rijscholen & Instructeurs",
    clientCategory: "Eigen Softwareproduct · Live in de Apple App Store",
    serviceName: "Technology",
    tag: "LIVE IN APPLE APP STORE · DRIVEVIEWER",
    summary:
      "Eigen native iOS-platform ontwikkeld en gelanceerd in de App Store voor moderne Nederlandse en Europese rijscholen (Rijscholen), instructeurs en leerlingen.",
    challenge:
      "Papieren leskaarten en rommelige WhatsApp-planningen vervangen door één realtime app die voldoet aan CBR-richtlijnen en Europese AVG/GDPR.",
    solution:
      "Native iOS-app gebouwd met directe lesboekingen, interactieve beoordeling op basis van 46 officiële CBR-lespunten, live agenda’s en eigen rijschoolbranding.",
    deliverables: [
      "Native iOS-applicatie beschikbaar in de Apple App Store",
      "Interactieve 46-punts CBR-beoordeling en leerlingfeedback",
      "Realtime instructeursagenda met dag- en weekoverzichten",
      "White-label branding voor rijscholen (logo en kleurstelling)",
      "Volledige AVG/GDPR-compliance met versleutelde opslag",
    ],
    outcome:
      "Live in de Apple App Store; ondersteunt rijscholen en zelfstandige instructeurs met directe planning en inzichtelijke voortgang.",
    externalLinkLabel: "Download in de Apple App Store",
    metrics: [
      { label: "App Store", value: "Zakelijk" },
      { label: "CBR Criteria", value: "46 Punten" },
      { label: "Platform", value: "iOS / iPadOS" },
    ],
  },
  "case-cross-border-it": {
    title: "Multi-Regio Datasync-Backbone & AVG/GDPR-Isolatie",
    clientCategory: "Internationale Productie- & Handelsgroep",
    serviceName: "Technology",
    tag: "ENTERPRISE CLOUD · AVG/GDPR ARCHITECTUUR",
    summary:
      "Ontwerp en bouw van een event-driven gedistribueerde cloud-backbone voor realtime synchronisatie tussen productielocaties in Azië en het Europese hoofdkantoor.",
    challenge:
      "Bestaande systemen kenden 4 uur vertraging en voorraadconflicten, met grote AVG/GDPR-risico’s bij grensoverschrijdend dataverkeer.",
    solution:
      "Kafka- en Kubernetes-microservices geïmplementeerd op nodes in Frankfurt en Singapore met automatische AVG-pseudonimisering.",
    deliverables: [
      "Gedistribueerde event-driven microservices op Apache Kafka",
      "AVG-conforme EU-dataopslag met automatische pseudonimisering",
      "Realtime replicatie < 200ms tussen Europa en Azië",
      "Zero-downtime failover en continue APM-monitoring",
    ],
    outcome:
      "99,995% uptime SLA behaald; synchronisatietijd verlaagd van 4 uur naar < 200ms; onafhankelijke AVG-audit succesvol doorstaan.",
  },
  "case-custom-erp": {
    title: "Rotterdam Haven Douane EDI & Geautomatiseerd Handels-ERP",
    clientCategory: "Internationale Import-Export Onderneming",
    serviceName: "Technology",
    tag: "MAATWERK ERP · DOUANE EDI KOPPELING",
    summary:
      "Cloud-native handels-ERP gekoppeld aan de Nederlandse Douane (EDI) voor goederenstromen via de haven van Rotterdam.",
    challenge:
      "Handmatige papierafhandeling in Rotterdam leidde tot vertraging, valutarisico’s en foutgevoelige grensoverschrijdende BTW-administratie.",
    solution:
      "Modern web-ERP gebouwd met directe Douane EDI API-koppeling, dynamische FX-berekeningen en geautomatiseerde EU-BTW afhandeling.",
    deliverables: [
      "Maatwerk zakelijk web-ERP met rolgebaseerde beveiliging",
      "Directe API-integratie met Nederlandse Douane (EDI)",
      "Geautomatiseerde EU-BTW en invoerrechten-engine",
      "Realtime containertracking en waterdicht auditspoor",
    ],
    outcome:
      "Verwerkt ruim €45M aan jaarlijks handelsvolume; verkortte douanedoorlooptijd met 65% en elimineerde rekenfouten.",
  },
};
