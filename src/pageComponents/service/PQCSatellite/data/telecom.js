const BASE_URL = "https://securedapp.io/pqc-migration-as-a-service/telecom";

const checklistConfig = {
  title: "Telecom PQC Readiness Checklist & QRA Framework",
  description:
    "Enter your details to download the uploaded NITI Aayog & DSCI Quantum Risk Assessment Framework PDF (December 2026, 116 pages).",
  downloadUrl: "/assets/whitepaper/Check%20List.pdf",
  downloadFileName: "NITI-Aayog-DSCI-QRA-Framework-Dec-2026.pdf",
  downloadSizeLabel: "PDF, 33.2 MB, 116 pages",
};

const securityNoteConfig = {
  title: "Telecom PQC Security Note",
  description:
    "Enter your work email and our telecom cryptography team will send the Telecom PQC Security Note covering ML-KEM-768 IKE/TLS MTU fragmentation, silent-fallback testing, and HSM deployment models.",
  downloadUrl: null,
  downloadFileName: "telecom-pqc-security-note.pdf",
  downloadSizeLabel: "Email delivery",
};

const faqsData = [
  {
    question: "What is PQC migration for telecom?",
    answer:
      "It's moving an operator's network, IT and partner links off quantum-vulnerable public-key cryptography and onto NIST's post-quantum algorithms. It covers backhaul, core PKI, roaming, element management, SIM and eSIM, enterprise services and customer channels, plus a cryptographic inventory, risk scoring and ongoing crypto-agility.",
  },
  {
    question: "Is PQC mandatory for Indian telecom operators?",
    answer:
      "There's no TRAI direction yet. But telecom sits on DST's 2029 Critical Information Infrastructure track, CERT-In has issued a critical PQC advisory, and the Ministry of Communications has told its organisations to prioritise it. NITI Aayog also plans to ask TRAI to direct operators to use its risk framework.",
  },
  {
    question: "Isn't mobile authentication already quantum-safe?",
    answer:
      "Partly. The SIM's core authentication uses symmetric keys, which hold up well against quantum attacks, especially at 256 bits. But subscriber identifier concealment in 5G, core network TLS, roaming security, IPsec backhaul, eSIM certificates and management access all use public-key cryptography. That's where PQC migration for telecom focuses.",
  },
  {
    question: "What can operators fix before 3GPP and GSMA finish their work?",
    answer:
      "Quite a lot. PQC migration for telecom can start right away on customer portals, enterprise VPNs, O&M access, internal PKI, data at rest and any backhaul gateways that already support hybrid key exchange. Standards-controlled items like SUCI and eSIM certificates go on a tracked plan.",
  },
  {
    question: "Will PQC affect network performance?",
    answer:
      "It can. Larger keys and signatures increase handshake size, which may cause fragmentation on some links and load on gateways. Careful PQC migration for telecom means benchmarking on your traffic profile and testing for silent fallback before rollout.",
  },
  {
    question: "What about equipment that can't be upgraded?",
    answer:
      "Some older network elements and CPE will never support PQC. For those, PQC migration for telecom means isolation, compensating controls and replacement at the next refresh, with readiness clauses in every new purchase.",
  },
  {
    question: "How long does PQC migration for telecom take?",
    answer:
      "A regional ISP can cover its main exposure within months. A national operator will likely run through 2029 and beyond, mostly because of equipment cycles and standards timing. A scored priority list and fleet register usually arrive within the first quarter.",
  },
  {
    question: "How does QuantumVault support PQC migration for telecom?",
    answer:
      "QuantumVault is our enterprise HSM and key management platform. It generates, stores and rotates PQC keys for internal PKI, management access, data at rest and signing, alongside your classical keys, across data centres and clouds, with a full audit trail.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${BASE_URL}#webpage`,
      url: BASE_URL,
      name: "PQC Migration for Telecom Operators in India | SecureDApp",
      description:
        "PQC migration for telecom operators in India. Protect 5G core, roaming, backhaul, SIM and subscriber data with QRA-S scoring and hybrid PQC well before 2029.",
      inLanguage: "en-IN",
      breadcrumb: { "@id": `${BASE_URL}#bc` },
      dateModified: "2026-12-30",
    },
    {
      "@type": "Service",
      name: "PQC Migration for Telecom",
      serviceType: "Post-Quantum Cryptography Migration for Telecom Operators and ISPs",
      url: BASE_URL,
      provider: {
        "@type": "Organization",
        name: "SecureDApp",
        legalName: "Vettedcode Technologies India Pvt. Ltd.",
        url: "https://securedapp.io",
      },
      areaServed: { "@type": "Country", name: "India" },
      audience: {
        "@type": "BusinessAudience",
        name: "Telecom Operators, ISPs, Tower Companies and Network Equipment Vendors in India",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${BASE_URL}#bc`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://securedapp.io/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "PQC Migration as a Service",
          item: "https://securedapp.io/pqc-migration-as-a-service",
        },
        { "@type": "ListItem", position: 3, name: "Telecom", item: BASE_URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqsData.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export const telecomConfig = {
  idPrefix: "pqc-telecom",
  serviceOffering: "PQC Migration for Telecom",
  modalTitle: "Book a Telecom Quantum Risk Assessment",
  modalSubtitle: "QRA-S scoring, 5G core/backhaul/roaming CBOM & hybrid PQC scoping for operators",
  modalSuccessNote:
    "Our telecom cryptography team will reach out within 4 business hours to schedule your walkthrough.",
  focusOptions: [
    "Telecom Quantum Risk Assessment",
    "Full QRA-S Assessment",
    "CBOM & Equipment Fleet Register",
    "Roaming (SEPP) & IPsec Backhaul Hybrid PQC",
    "QuantumVault Key Management",
  ],
  checklistConfig,
  securityNoteConfig,
  metaData: {
    title: "PQC Migration for Telecom Operators in India | SecureDApp",
    desc: "PQC migration for telecom operators in India. Protect 5G core, roaming, backhaul, SIM and subscriber data with QRA-S scoring and hybrid PQC well before 2029.",
    keywords:
      "PQC migration for telecom, post-quantum cryptography for telecom operators, quantum-safe 5G, quantum-safe telecom networks, cryptographic bill of materials, SUCI, SEPP, N32, IPsec backhaul, eSIM, Telecom Cyber Security Rules 2024, TRAI, QRA-S",
    url: BASE_URL,
    image: "/assets/images/ProductPages/ss/hero.webp",
    ogType: "website",
    customSchema: schema,
  },
  hero: {
    eyebrow: "Post-quantum security for operators, ISPs and network providers",
    title: "PQC Migration for Telecom",
    body: "Every bank, hospital and fintech in India eventually runs over your network. When a UPI payment leaves a phone in Jaipur, it crosses your radio, your backhaul and your core before it reaches anyone else's cryptography. So when we talk about PQC migration for telecom, we're talking about the layer every other sector sits on. Your 5G core signs and encrypts with RSA and elliptic curves. So do your roaming links, IPsec backhaul, eSIM provisioning and the portals where crores of subscribers log in. A large quantum computer breaks those algorithms. We run the programme end to end: inventory your network and IT cryptography, score each system with NITI Aayog's Quantum Risk Assessment Framework, and roll out hybrid post-quantum protection without dropping a single call.",
    countdown: {
      targetIso: "2027-12-31T00:00:00+05:30",
      label: "National CII Foundations",
      dateLabel: "31 Dec 2027",
      fallbackDays: "366",
    },
    primaryCta: "Book a Telecom Quantum Risk Assessment",
    secondaryCta: "Download the Telecom PQC Readiness Checklist",
    panel: {
      title: "Operator Quantum Risk Register",
      subtitle: "Indicative exposure across core, transport & roaming estates",
      rightLabel: "Priority",
      rows: [
        { label: "Roaming Interconnect (SEPP)", badge: "Category I", tone: "cat1", barPercent: 86 },
        { label: "Subscriber Portal and App", badge: "Category I", tone: "cat1", barPercent: 80 },
        { label: "IPsec Backhaul", badge: "Category II", tone: "cat2", barPercent: 72 },
        { label: "O&M Access", badge: "Category II", tone: "cat2", barPercent: 68 },
        { label: "eSIM Provisioning", badge: "Ecosystem-controlled", tone: "cat3", barPercent: 58 },
        { label: "Internal Reporting", badge: "Category IV", tone: "cat4", barPercent: 14 },
      ],
      tags: ["CBOM Live", "Hybrid TLS", "Planning Year 2029"],
    },
    stats: [
      { value: "2029", label: "National target for quantum-safe Critical Information Infrastructure, telecom included" },
      { value: "2 years", label: "How long operators keep call and IP detail records under licence conditions" },
      { value: "10+ years", label: "Typical life of network equipment and IoT SIMs bought today" },
      { value: "18", label: "QRA-S parameters scored per system" },
      { value: "Hybrid", label: "Classical plus PQC, so no roaming partner, handset or enterprise customer gets cut off" },
    ],
  },
  definition: {
    title: "What Is PQC Migration for Telecom?",
    paragraphs: [
      "PQC migration for telecom is the move from quantum-vulnerable public-key cryptography to quantum-resistant algorithms across an operator's network, IT and partner links. NIST published the standards in August 2024. ML-KEM (FIPS 203) handles key exchange. ML-DSA (FIPS 204) and SLH-DSA (FIPS 205) handle digital signatures.",
      "Here's a detail that surprises people. The core of mobile authentication, the shared secret inside each SIM, is symmetric. That part holds up reasonably well against quantum attacks, especially with 256-bit keys. The trouble is everywhere around it. Subscriber identifier concealment in 5G, service-to-service TLS in the core, roaming security, IPsec backhaul, eSIM certificates, element management and every customer-facing portal all rely on public-key cryptography. That's what PQC migration for telecom has to find and fix.",
    ],
  },
  threat: {
    title: "Recording a Network Is Easier Than Recording a Bank",
    paragraphs: [
      "To harvest a bank's traffic, you have to get near the bank. To harvest a network's traffic, you just need to sit on a link it uses. Backhaul over leased fibre, international cables, satellite hops and roaming interconnects all carry huge volumes of encrypted traffic past points nobody fully controls.",
      "That's why \"harvest now, decrypt later\" hits telecom so hard. Record it today, decrypt it when quantum hardware arrives. Inside that traffic sit signalling, subscriber identifiers, enterprise VPNs, government communications and, carried within it, everyone else's data too. Some of it stays sensitive for decades.",
      "CERT-In's critical advisory of 4 December 2026 asked organisations to assess exactly this exposure. Eight days later, the Ministry of Communications told departments and organisations under it to prioritise those recommendations. PQC migration for telecom starts with the links that cross the most untrusted ground.",
    ],
    riskLaneTitle: "Today: Exposed Link Harvest",
    riskFlow: [
      "Signalling and user traffic",
      "Leased backhaul or roaming link (IKEv2 / TLS with RSA or ECDH)",
      "Attacker records at a tap point",
      "Future quantum decryption",
    ],
    safeLaneTitle: "With SecureDApp: Hybrid Protected Tunnel",
    safeFlow: ["Traffic", "Hybrid ML-KEM + ECDH tunnel", "Core", "Ciphertext stays useless"],
  },
  difference: {
    title: "How PQC Migration for Telecom Differs From Banking",
    leftTitle: "Banking",
    leftParagraphs: [
      "We run this programme for banks, insurers, fintechs and hospitals too. Telecom is the biggest and the most standards-bound.",
      "Banks control most of their estate and answer to one regulator with a published committee roadmap. Their hard parts are payment rails and card fleets.",
    ],
    rightTitle: "Telecom Operators",
    rightParagraphs: [
      "Operators run millions of devices across radio, transport and core, from many equipment vendors, governed by international standards bodies. A lot of the cryptography is defined by 3GPP and GSMA specifications, so you can't change it alone. Equipment lives for a decade or more. And downtime isn't a declined payment, it's a city losing service.",
      "So PQC migration for telecom is less about rewriting your own code and more about four things: knowing exactly where public-key crypto lives, protecting what you control now, holding vendors to dated roadmaps, and staying in step with the standards as they land.",
    ],
    callout:
      "NITI Aayog launched its Quantum Risk Assessment Framework for the finance and telecom sectors, and plans to ask TRAI to direct its regulated entities to use it. The framework's formal scope paragraph lists financial institutions, so telecom application will follow TRAI's direction. We adapt its scoring method for networks today. The framework doesn't endorse SecureDApp or any vendor.",
  },
  regulatory: {
    title: "What December 2026 Changed for Telecom",
    intro: "The month moved quickly for operators. Here's what matters.",
    cards: [
      {
        title: "Telecom Is on the 2029 Track",
        body: "DST's national roadmap puts Critical Information Infrastructure, including telecom, on an accelerated path: foundations by December 2027, high-priority migration by December 2028 and full PQC adoption by December 2029. Enterprise-wide adoption follows by 2033.",
      },
      {
        title: "The Ministry Has Already Acted",
        body: "On 12 December 2026, the Ministry of Communications issued an office memorandum directing departments and organisations to prioritise the measures in CERT-In's PQC advisory. For DoT-linked bodies, that's an instruction rather than a suggestion.",
      },
      {
        title: "CERT-In's Advisory Is Rated Critical",
        body: "Advisory CIAD-2026-0063 calls for a phased move to PQC, particularly for critical infrastructure and public-facing services. It asks for a crypto inventory, a harvest-now assessment, TLS 1.3 and hybrid operation, and includes checks on certificate chains using P-256 keys.",
      },
      {
        title: "TRAI Is Next in Line",
        body: "NITI Aayog has said it will send its framework to the TRAI Chairman and ask for directions to regulated entities. Expect QRA-S to become the common language for telecom quantum risk, and for PQC migration for telecom to be measured against it.",
      },
      {
        title: "The Industry Is Organising",
        body: "COAI and DoT held a workshop on 19 December titled \"Quantum-Safe Telecom: From Awareness to Readiness,\" covering PQC, equipment compatibility, interoperability, satellite and international connectivity. A coordinated, phased approach is clearly the direction.",
      },
      {
        title: "Your Existing Cyber Rules Give It a Home",
        body: "The Telecom Cyber Security Rules, 2024 already require security policies, a designated Chief Telecom Security Officer and fast incident reporting. Quantum governance fits inside that structure rather than beside it, which keeps PQC migration for telecom from becoming yet another parallel committee.",
      },
    ],
    timelineTitle: "PQC Migration Timeline for Telecom",
    timelineColumns: ["Milestone", "What Operators Should Aim For", "Source"],
    timelineRows: [
      [
        { mono: true, text: "Now" },
        "Act on CERT-In advisory: crypto inventory, harvest-now assessment, TLS 1.3, certificate review",
        "CERT-In CIAD-2026-0063; Ministry of Communications OM",
      ],
      [
        { mono: true, text: "December 2027" },
        "Quantum policy under the CTSO, CBOM for core, transport, roaming and IT; vendor roadmaps on file",
        "DST CII track, foundations",
      ],
      [
        { mono: true, text: "December 2028" },
        "Hybrid PQC on roaming, backhaul, O&M access and customer channels",
        "DST CII track, high-priority migration",
      ],
      [
        { mono: true, text: "December 2029" },
        "PQC across the network, including core PKI and new equipment",
        "DST CII target",
      ],
      [
        { mono: true, text: "2033" },
        "Enterprise-wide quantum-resilient cryptography, legacy equipment retired or isolated",
        "DST national roadmap",
      ],
    ],
    note: "Note: TRAI hasn't issued quantum directions yet, and some fixes depend on 3GPP and GSMA standards still in progress. That's no reason to wait. Plan PQC migration for telecom against the 2029 CII track, starting with what you control.",
  },
  priority: {
    title: "Which Telecom Systems Need PQC First and Which Can Wait",
    intro:
      "We rank network and IT systems on the same questions QRA-S asks: route, data lifetime, value, control of the fix and severity. The framework's worked examples come from finance, but several map cleanly onto operator systems.",
    columns: ["Telecom System", "Quantum-Vulnerable Cryptography", "Closest Framework Reference", "What SecureDApp Does"],
    rows: [
      [
        "Roaming interconnect (SEPP / N32, IPX links)",
        "TLS and signed messages between operators across borders",
        { badge: true, tone: "cat2", text: "73.5, Cat II + systemic" },
        "Hybrid TLS readiness, partner calendar aligned to GSMA guidance",
      ],
      [
        "IPsec backhaul and transport",
        "IKEv2 with Diffie-Hellman and RSA or ECDSA certificates",
        { badge: true, tone: "neutral", text: "DCI assessment units" },
        "Hybrid PQC key exchange on security gateways, certificate plan",
      ],
      [
        "5G core service-based interfaces",
        "mTLS between network functions, OAuth tokens, NF certificates",
        { badge: true, tone: "neutral", text: "Assessed per estate" },
        "Core PKI migration plan and hybrid mTLS where vendors support it",
      ],
      [
        "Subscriber portals and self-care apps",
        "TLS with RSA or ECDHE, RS256 tokens, pinned certificates",
        { badge: true, tone: "cat1", text: "78.3, Category I" },
        "Hybrid TLS at the edge, PQC-ready app SDK",
      ],
      [
        "Enterprise VPN, SD-WAN and managed security",
        "Customer tunnels and device certificates",
        { badge: true, tone: "cat2", text: "73.5, Category II" },
        "Hybrid PQC tunnels and customer migration offer",
      ],
      [
        "O&M and element management",
        "SSH, HTTPS and NETCONF to thousands of network elements",
        { badge: true, tone: "neutral", text: "Assessed per estate" },
        "Hybrid SSH and management PKI rollout",
      ],
      [
        "eSIM provisioning and SIM lifecycle",
        "Certificate-based remote provisioning; long-lived IoT SIMs",
        { badge: true, tone: "cat3", text: "Ecosystem-controlled" },
        "Readiness tracking with GSMA ecosystem and SIM vendors",
      ],
      [
        "5G subscriber concealment (SUCI)",
        "ECIES with X25519 or P-256",
        { badge: true, tone: "cat3", text: "Standards-controlled" },
        "Monitor 3GPP work, plan home network key transition",
      ],
      [
        "Internal reporting with short-lived data",
        "Internal TLS, no public route",
        { badge: true, tone: "cat4", text: "13.0, Category IV" },
        "Log in the CBOM, reassess yearly",
      ],
    ],
    controlTitle: "Who Controls the Fix: 3GPP, GSMA, Equipment Vendors and Roaming Partners",
    controlParagraphs: [
      "Operators control less of their cryptography than their size suggests. 3GPP defines how SUCI concealment, core interfaces and roaming security work. GSMA sets eSIM certificate hierarchies and roaming guidance. Equipment vendors decide when PQC lands in RAN, core and transport software. Roaming partners and IPX providers have to upgrade on their side of every link.",
      "QRA-S calls this \"control of the fix,\" and it shapes the whole plan. Where you own it (portals, enterprise services, O&M access, your own PKI), you fix it now. Where a standards body or vendor owns it, you prepare, test in the lab and push for dated commitments. That split keeps PQC migration for telecom honest, because the board can see which delays are yours and which belong to the ecosystem.",
    ],
  },
  segments: {
    title: "PQC Migration for Telecom Across the Sector",
    intro: "Same method. Very different estates.",
    items: [
      {
        title: "Mobile network operators",
        body: "Mobile network operators carry the full stack: RAN, transport, 5G and legacy cores, roaming, SIM and eSIM, and huge digital channels. Roaming, backhaul and O&M access usually come first, with core PKI planned around vendor releases.",
      },
      {
        title: "ISPs and fixed broadband providers",
        body: "ISPs and fixed broadband providers run large internet-facing estates and customer CPE fleets. Edge TLS, management access and CPE firmware signing are the main work.",
      },
      {
        title: "Enterprise connectivity providers",
        body: "Enterprise connectivity providers sell MPLS, SD-WAN and managed security to banks, insurers and government. For them, PQC migration for telecom is also a product opportunity: quantum-safe tunnels are something their BFSI customers will soon ask for.",
      },
      {
        title: "Tower, fibre and neutral-host companies",
        body: "Tower, fibre and neutral-host companies manage access control, monitoring and management networks across thousands of sites. Remote access and device identity matter most.",
      },
      {
        title: "Satellite and international gateway operators",
        body: "Satellite and international gateway operators carry traffic across the least controlled ground of all. Long-haul links and landing stations get early attention.",
      },
      {
        title: "Telecom equipment vendors and OEMs",
        body: "Telecom equipment vendors and OEMs need PQC-capable firmware signing, management interfaces and protocol support in products that operators will run into the 2030s. Your roadmap becomes your customers' risk score.",
      },
    ],
  },
  hiddenCrypto: {
    title: "Where Quantum-Vulnerable Cryptography Hides in a Telecom Network",
    intro:
      "Ask an operator for a crypto inventory and you'll often get a list of public certificates and VPN gateways. The real estate is far bigger. These are the corners we check first during PQC migration for telecom.",
    columns: ["Location", "The Problem", "Our Fix"],
    rows: [
      ["Security gateways", "IKEv2 tunnels for backhaul using classical key exchange", "Hybrid PQC key exchange where supported, upgrade plan where not"],
      ["Core network PKI", "NF certificates issued with RSA or ECDSA, often auto-renewed for years", "CA hierarchy migration plan and dual-certificate strategy"],
      ["SEPP and IPX links", "Roaming security tied to partner and hub readiness", "Partner readiness tracker and interop test plan"],
      ["Element management", "SSH keys and HTTPS certificates on thousands of devices", "Fleet register, hybrid SSH and staged key rotation"],
      ["eSIM and SIM", "Certificates baked into SIMs and eUICCs that live 10 years or more", "SIM vendor roadmap and refresh planning for IoT fleets"],
      ["Lawful intercept and mediation", "Sensitive handover interfaces and stored records", "Priority review and hybrid transport"],
      ["CDR and IPDR stores", "Two years of detail records under RSA-wrapped keys", "Key re-wrapping with PQC keys in QuantumVault"],
      ["Customer CPE and routers", "Firmware signing and remote management on cheap hardware", "Firmware signing roadmap and refresh plan"],
      ["Middle boxes", "Firewalls and DPI that may drop larger hybrid handshakes", "Middle-box test plan before any cutover"],
    ],
  },
  delivery: {
    title: "How SecureDApp Runs PQC Migration for Telecom",
    intro: "Find it, rank it, fix it, keep watching it. For operators, we split the work cleanly between network, IT and ecosystem.",
    modules: [
      ["Cryptographic discovery", "CBOM across RAN, transport, core, OSS/BSS, IT, portals and vendors"],
      ["Risk scoring", "QRA-S-style score and priority per system, with systemic weight for shared network functions"],
      ["Standards tracker", "3GPP, GSMA and TEC developments mapped to your affected systems"],
      ["Control-gap register", "Classically weak crypto flagged now, like SHA-1, short RSA keys or TLS 1.0"],
      ["Equipment fleet register", "Every element class with its crypto, vendor, software version and end of life"],
      ["Hybrid remediation", "ML-KEM plus classical key exchange, ML-DSA or SLH-DSA signatures"],
      ["Key management", "PQC key generation, storage and rotation in QuantumVault"],
      ["Vendor and partner governance", "Readiness tracker and contract clauses for equipment vendors and roaming partners"],
      ["Continuous rescoring", "Quarterly updates as releases, standards and threats change"],
    ],
    principles: [
      {
        title: "Discovery Across Network and IT",
        body: "Scanners cover IT servers and portals well. Network elements need a gentler approach, since nobody wants an aggressive scan hitting a live core. We combine passive traffic analysis, configuration exports and vendor documentation, then build the fleet register with your network teams.",
      },
      {
        title: "Standards-Aware Planning",
        body: "A lot of telecom crypto changes only when 3GPP or GSMA says so. We map each affected system to the standards work that governs it, so your roadmap shows what you can do now and what waits for a specification. Without that, PQC migration for telecom stalls on the items nobody can change yet.",
      },
      {
        title: "Hybrid First, So Nothing Breaks",
        body: "Post-quantum and classical algorithms run side by side. Older handsets, partner networks and enterprise devices keep working while your traffic gains quantum protection.",
      },
      {
        title: "Keys That Live Somewhere Safe",
        body: "New PQC keys go into QuantumVault, our enterprise HSM and key management platform. It works across data centres and clouds, alongside your existing PKI and HSM keys.",
      },
      {
        title: "Evidence for DoT, TRAI and Your Board",
        body: "We log every score, decision and change. Reports fit the governance your CTSO already runs under the Telecom Cyber Security Rules, so quantum risk shows up in the same place as the rest of your cyber risk.",
      },
    ],
  },
  integration: {
    title: "Integration With Network and IT Operations",
    intro: "If it risks an outage, it won't get approved. PQC migration for telecom has to fit the way your NOC and change boards already work.",
    items: [
      {
        title: "Transport and backhaul",
        body: "Hybrid key exchange on security gateways and transport encryptors, tested in your lab before field rollout.",
      },
      {
        title: "Core and PKI",
        body: "A migration plan for your core certificate hierarchy, sequenced with vendor releases and maintenance windows.",
      },
      {
        title: "IT and digital channels",
        body: "PQCSuite SDKs for web, Android and iOS add PQC-ready key exchange and signing to self-care apps and portals.",
      },
      {
        title: "Keys and HSMs",
        body: "QuantumVault manages PQC keys next to your classical ones, so you can move one key class at a time.",
      },
    ],
  },
  performance: {
    title: "Performance Notes for Network Engineering Teams",
    paragraphs: [
      "Sizes matter on a network. An ML-KEM-768 public key is 1,184 bytes, against 32 bytes for X25519. PQC signatures are larger again. Bigger handshakes can push IKE and TLS messages past a single packet, which brings fragmentation, MTU limits and older middle boxes into play.",
      "The framework warns about a quieter failure. A device drops the larger hybrid handshake, the session falls back to classical crypto, and traffic flows normally with no quantum protection. On a network carrying millions of sessions, nobody would notice. We test every path for fallback before rollout, and we won't sign off PQC migration for telecom without it.",
      "Signing and handshake load matter too, especially on security gateways terminating thousands of tunnels. We benchmark on your traffic profile, not a lab default.",
    ],
    deployment: "On-premise, private cloud or hybrid, within your security and lawful requirements. Your keys stay under your control in every model.",
    buttonLabel: "Download the Telecom PQC Security Note",
  },
  roadmap: {
    title: "PQC Migration Roadmap for Telecom Before 2029",
    intro: "A rough sketch of how PQC migration for telecom runs with us. A regional ISP can clear the first four steps in a few months. A national operator will run several in parallel through 2029.",
    steps: [
      {
        title: "Put It Under the CTSO",
        body: "Quantum risk gets an owner, a policy and a line in the existing cyber governance.",
      },
      {
        title: "Build the CBOM and Fleet Register",
        body: "Network, IT, partners and vendors, with every element class and its software version.",
      },
      {
        title: "Score and Prioritise",
        body: "Every system gets a score and priority, with standards-controlled items clearly marked.",
      },
      {
        title: "Turn Scores Into a Board-Ready Roadmap",
        body: "What moves by December 2027, 2028 and 2029, what waits for 3GPP or GSMA, and what retires with old equipment.",
      },
      {
        title: "Remediate What You Control With Hybrid PQC",
        body: "Portals, enterprise services, O&M access and backhaul usually go first.",
      },
      {
        title: "Lock In Vendors and Partners, Then Keep Rescoring",
        body: "Dated roadmaps from equipment vendors, interop plans with roaming partners and quarterly rescoring.",
      },
    ],
  },
  whyUs: {
    title: "Why Operators Choose SecureDApp for PQC Migration",
    intro: "A scanner can find certificates on your portals. It won't map your core PKI to 3GPP timelines or tell your board which delays belong to a roaming hub.",
    columns: ["SecureDApp", "Discovery Tool Only", "Unplanned In-House Effort"],
    rows: [
      { capability: "CBOM across network, IT and partners", values: [true, "Partial", "Partial"] },
      { capability: "Equipment fleet register with crypto and end of life", values: [true, false, "Ad hoc"] },
      { capability: "Standards tracker for 3GPP, GSMA and TEC", values: [true, false, "Rarely"] },
      { capability: "QRA-S-style scoring with systemic weight", values: [true, false, "Manual"] },
      { capability: "Hybrid PQC remediation on transport and access", values: [true, false, "Needs specialists"] },
      { capability: "PQC key management in an HSM platform", values: ["Yes (QuantumVault)", false, "Rarely"] },
      { capability: "Fragmentation and fallback testing", values: [true, false, "Often missed"] },
    ],
  },
  interactive: {
    title: "How Much of Your Network Can You Fix Today?",
    intro:
      "Pick your network layers, set your main equipment vendors' readiness and your roaming footprint, and see how your estate splits into \"fix now,\" \"wait for standards\" and \"replace at refresh.\" It's a quick way to frame PQC migration for telecom for a board that assumes it's all one big project.",
  },
  resources: {
    title: "PQC Resources for Telecom",
    internal: [
      { label: "PQC Migration as a Service (parent page)", href: "/pqc-migration-as-a-service", internal: true },
      { label: "PQC Migration for Banks", href: "/pqc-migration-as-a-service/banking", internal: true },
      { label: "PQC Migration for Fintech", href: "/pqc-migration-as-a-service/fintech", internal: true },
      { label: "PQC Migration for SaaS and Cloud", href: "/pqc-migration-as-a-service/saas-cloud", internal: true },
      { label: "PQCSuite: post-quantum cryptography platform", href: "/post-quantum-cryptography-platform", internal: true },
      { label: "QuantumVault: enterprise HSM key management", href: "/enterprise-hsm-key-management-platform", internal: true },
    ],
    downloadLabel: "Telecom PQC Readiness Checklist (PDF, 33.2 MB)",
    official: [
      { label: "NITI Aayog: Quantum Risk Assessment Framework (December 2026)", href: "/assets/whitepaper/Check%20List.pdf" },
      { label: "DST: Quantum-Safe Ecosystem in India (May 2026)" },
      { label: "CERT-In: Advisory CIAD-2026-0063 (4 December 2026)" },
      { label: "Ministry of Communications: Office Memorandum of 12 December 2026" },
      { label: "DoT: Telecommunications (Telecom Cyber Security) Rules, 2024" },
      { label: "NIST: FIPS 203 (ML-KEM)", href: "https://csrc.nist.gov/pubs/fips/203/final" },
      { label: "NIST: FIPS 204 (ML-DSA)", href: "https://csrc.nist.gov/pubs/fips/204/final" },
      { label: "NIST: FIPS 205 (SLH-DSA)", href: "https://csrc.nist.gov/pubs/fips/205/final" },
    ],
  },
  faqTitle: "Frequently Asked Questions About PQC Migration for Telecom",
  faqsData,
  closing: {
    title: "Start PQC Migration for Telecom Before Someone Records Your Backbone",
    body: "Every other sector's quantum plan assumes the network underneath it will be ready. That's a lot of trust resting on operators. The national 2029 track is set, CERT-In has spoken and the industry has started organising. Book an assessment and we'll show you what you can fix now, what waits for standards and what retires with old kit, so your PQC migration for telecom starts this quarter.",
    primaryCta: "Book a Telecom Quantum Risk Assessment",
    secondaryCta: "Download the Telecom PQC Readiness Checklist",
  },
};
