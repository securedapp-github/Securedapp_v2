const BASE_URL = "https://securedapp.io/pqc-migration-as-a-service/fintech";

const checklistConfig = {
  title: "Fintech PQC Readiness Checklist & QRA Framework",
  description:
    "Enter your details to download the uploaded NITI Aayog & DSCI Quantum Risk Assessment Framework PDF (December 2026, 116 pages).",
  downloadUrl: "/assets/whitepaper/Check%20List.pdf",
  downloadFileName: "NITI-Aayog-DSCI-QRA-Framework-Dec-2026.pdf",
  downloadSizeLabel: "PDF, 33.2 MB, 116 pages",
};

const securityNoteConfig = {
  title: "Fintech PQC Security Note",
  description:
    "Enter your work email and our platform security team will send the Fintech PQC Security Note covering X25519MLKEM768 benchmarking, soundbox constraints, and CI/CD guardrails.",
  downloadUrl: null,
  downloadFileName: "fintech-pqc-security-note.pdf",
  downloadSizeLabel: "Email delivery",
};

const faqsData = [
  {
    question: "What is PQC migration for fintech?",
    answer:
      "It's moving a fintech's apps, APIs, cloud keys, signing workflows and devices off RSA and elliptic curve cryptography and onto NIST's post-quantum algorithms. A full programme covers a cryptographic inventory, QRA-S scoring, hybrid rollout, partner reporting and CI guardrails so new vulnerable crypto doesn't creep back.",
  },
  {
    question: "Does RBI's Q-SAFE roadmap apply to fintechs?",
    answer:
      "Not as a binding rule yet. The Q-SAFE report is a committee recommendation, and RBI still needs to issue directions. But the committee surveyed fintechs and payment aggregators, recommends a 2029 target, and asks technology suppliers to build quantum readiness into development and procurement. Bank partners are likely to pass these expectations down through contracts first.",
  },
  {
    question: "We're cloud-native. Aren't we already quantum-safe?",
    answer:
      "Partly, maybe. Many cloud edges and modern browsers already support hybrid key exchange, so some of your traffic may be protected. But your JWT signing keys, partner mTLS certificates, KMS keys, merchant SDKs and device fleets probably still rely on RSA or ECC. PQC migration for fintech closes those gaps and proves it.",
  },
  {
    question: "What will our bank partners ask for?",
    answer:
      "Typically a cryptographic inventory, a list of quantum-vulnerable algorithms in use, a dated migration roadmap and evidence of crypto-agility. We package all of that so you can answer once and reuse it across partners.",
  },
  {
    question: "Will post-quantum cryptography slow down our payment flows?",
    answer:
      "Usually not by much for server-to-server and app traffic. Constrained devices like soundboxes, weak mobile networks and very high-volume links need testing. Careful PQC migration for fintech means benchmarking real flows and rolling out hybrid configurations gradually.",
  },
  {
    question: "What about UPI and card flows we don't control?",
    answer:
      "NPCI, sponsor banks and card networks set those timelines. PQC migration for fintech covers everything around them: your app, your backend, your keys. Meanwhile, we track partner readiness and keep you ready to test as soon as they are.",
  },
  {
    question: "How long does PQC migration for fintech take?",
    answer:
      "A startup can cover most of its exposure in weeks. A large payment aggregator with device fleets and hundreds of partners will take a year or two. A scored priority list and a partner-ready CBOM usually arrive within the first month.",
  },
  {
    question: "How does QuantumVault support PQC migration for fintech?",
    answer:
      "QuantumVault is our enterprise HSM and key management platform. It generates, stores and rotates PQC keys for signing, token issuance and data encryption next to your existing keys, across clouds and on-prem, with a full audit trail your partners and auditors can review.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${BASE_URL}#webpage`,
      url: BASE_URL,
      name: "PQC Migration for Fintech in India | RBI Q-SAFE | SecureDApp",
      description:
        "PQC migration for fintech in India. Get quantum-safe before bank partners ask: CBOM, NITI Aayog QRA-S scoring and hybrid PQC for payment, UPI and lending APIs.",
      inLanguage: "en-IN",
      breadcrumb: { "@id": `${BASE_URL}#bc` },
      dateModified: "2026-12-26",
    },
    {
      "@type": "Service",
      name: "PQC Migration for Fintech",
      serviceType: "Post-Quantum Cryptography Migration for Fintech",
      url: BASE_URL,
      provider: {
        "@type": "Organization",
        name: "SecureDApp",
        legalName: "Vettedcode Technologies India Pvt. Ltd.",
        url: "https://securedapp.io",
      },
      areaServed: { "@type": "Country", name: "India" },
      audience: { "@type": "BusinessAudience", name: "Payment Aggregators, UPI Apps, Wallets, LSPs and Fintechs in India" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${BASE_URL}#bc`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://securedapp.io/" },
        { "@type": "ListItem", position: 2, name: "PQC Migration as a Service", item: "https://securedapp.io/pqc-migration-as-a-service" },
        { "@type": "ListItem", position: 3, name: "Fintech", item: BASE_URL },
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

export const fintechConfig = {
  idPrefix: "pqc-fintech",
  serviceOffering: "PQC Migration for Fintech",
  modalTitle: "Book a Fintech Quantum Risk Assessment",
  modalSubtitle: "Partner-ready CBOM, hybrid edge TLS & QRA-S scoring for payment and lending stacks",
  modalSuccessNote: "Our fintech security team will reach out within 4 business hours.",
  focusOptions: [
    "Fintech Quantum Risk Assessment",
    "Full Fintech QRA-S Assessment",
    "Partner-Ready CBOM Pack",
    "CI/CD Crypto Guardrails",
    "QuantumVault KMS & HSM",
  ],
  checklistConfig,
  securityNoteConfig,
  metaData: {
    title: "PQC Migration for Fintech in India | RBI Q-SAFE | SecureDApp",
    desc: "PQC migration for fintech in India. Get quantum-safe before bank partners ask: CBOM, NITI Aayog QRA-S scoring and hybrid PQC for payment, UPI and lending APIs.",
    keywords: "PQC migration for fintech, post-quantum cryptography for fintech, quantum-safe payments, RBI Q-SAFE roadmap, PCI DSS 12.3.3, X25519MLKEM768, fintech CBOM",
    url: BASE_URL,
    image: "/assets/images/ProductPages/ss/hero.webp",
    ogType: "website",
    customSchema: schema,
  },
  hero: {
    eyebrow: "Post-quantum security for payments, lending and wealth platforms",
    title: "PQC Migration for Fintech",
    body: "Your engineering team ships three times a week. Your bank partner ships twice a year. Guess whose quantum readiness the bank is about to ask about. RBI's Q-SAFE committee wants banks to put quantum-readiness clauses into vendor contracts, and for a lot of Indian banks, the vendor is you. Payment gateways, UPI apps, wallets, lending stacks, BaaS APIs. All of them lean on RSA and elliptic curve keys that a quantum computer will break. We run PQC migration for fintech teams end to end: build your crypto inventory, score each system with NITI Aayog's Quantum Risk Assessment Framework, and switch on hybrid post-quantum cryptography before your partners start sending questionnaires.",
    countdown: {
      targetIso: "2027-12-31T00:00:00+05:30",
      label: "RBI Q-SAFE Phase 1",
      dateLabel: "31 Dec 2027",
      fallbackDays: "369",
    },
    primaryCta: "Book a Fintech Quantum Risk Assessment",
    secondaryCta: "Download the Fintech PQC Readiness Checklist",
    panel: {
      title: "Fintech Quantum Risk Register",
      subtitle: "Indicative view across API, cloud & device surfaces",
      rightLabel: "Priority",
      rows: [
        { label: "Merchant Checkout API", badge: "Category I", tone: "cat1", barPercent: 84 },
        { label: "Consumer App", badge: "Category I", tone: "cat1", barPercent: 80 },
        { label: "Bank Partner mTLS Links", badge: "Category II", tone: "cat2", barPercent: 73 },
        { label: "Edge TLS (cloud)", badge: "Quick Win", tone: "cat3", barPercent: 59 },
        { label: "Soundbox Fleet", badge: "Device-bound", tone: "warn", barPercent: 75 },
        { label: "Internal Analytics", badge: "Category IV", tone: "cat4", barPercent: 14 },
      ],
      tags: ["CBOM Ready", "Partner Questionnaire Ready", "Hybrid TLS"],
    },
    stats: [
      { value: "84%", label: "Surveyed financial entities with no inventory of crypto in third-party apps and cloud services" },
      { value: "Dec 2029", label: "Q-SAFE target for quantum-safe payments, banks and fintechs" },
      { value: "12.3.3", label: "PCI DSS requirement for an annual review of cipher suites and protocols" },
      { value: "18", label: "QRA-S parameters scored per application" },
      { value: "Hybrid", label: "Classical plus PQC, so no bank, NPCI link or merchant gets cut off" },
    ],
  },
  definition: {
    title: "What Is PQC Migration for Fintech?",
    paragraphs: [
      "PQC migration for fintech is the work of replacing RSA and elliptic curve cryptography across your apps, APIs, cloud keys and devices with quantum-resistant algorithms. NIST published the standards in August 2024. ML-KEM (FIPS 203) does key exchange. ML-DSA (FIPS 204) and SLH-DSA (FIPS 205) do digital signatures.",
      "Here's the good news. PQC migration for fintech is usually easier than anywhere else in the financial system. Your stack is young, it lives in the cloud, and your team deploys daily. Much of your edge traffic may already be negotiating hybrid post-quantum key exchange without anyone having planned it.",
      "Here's the less good news. Easy to fix isn't the same as fixed. Your cryptography is spread across cloud KMS keys, JWT signing, partner mTLS, SDKs inside merchant apps, card vault integrations and maybe a fleet of payment soundboxes. And your bank partners will soon want proof, in writing, that you know where all of it is.",
    ],
  },
  threat: {
    title: "Your API Traffic Is Worth Recording Today",
    paragraphs: [
      "Nobody needs a quantum computer yet to attack you. They just need to record encrypted traffic and wait. That's \"harvest now, decrypt later,\" and fintech traffic is a rich target. Think KYC uploads, bank statements pulled for underwriting, card vault calls, PAN and Aadhaar-linked records, salary and spending data that tells someone exactly who a person is and what they're worth.",
      "Some of it stays valuable for years. A credit profile built in 2026 still says a lot about the same person in 2036.",
      "CERT-In's critical advisory of 4 December 2026 asked organisations to assess exactly this exposure and plan a phased move to PQC. For most teams, PQC migration for fintech starts at the public API edge, where all of that data comes and goes.",
    ],
    riskLaneTitle: "Today: Exposed Route",
    riskFlow: ["Customer app", "Internet", "API gateway (RSA / ECDHE)", "Attacker stores ciphertext", "Future quantum decryption"],
    safeLaneTitle: "With SecureDApp: Hybrid Protected Route",
    safeFlow: ["Customer app", "Hybrid ML-KEM + X25519", "API gateway", "Ciphertext stays useless"],
  },
  difference: {
    title: "How PQC Migration for Fintech Differs From a Bank's",
    leftTitle: "Banks",
    leftParagraphs: [
      "We run this programme for banks, NBFCs and hospitals too. Fintech is the odd one out, mostly in good ways.",
      "Banks run decades of legacy, mainframes, card estates and HSMs tuned for RSA. Changes move through quarterly release trains and vendor calendars.",
    ],
    rightTitle: "Fintech",
    rightParagraphs: [
      "Fintechs run modern, cloud-native stacks with CI/CD, managed TLS and cloud key management. You can change a cipher suite in an afternoon. But you also sit in the middle of everyone else's migration. Banks, NPCI, card networks, merchants and your own users all connect through you, often on different timelines. You're both a regulated entity and a vendor to other regulated entities.",
      "So PQC migration for fintech is less about digging out old cryptography and more about two things: proving what you have, and staying compatible while everyone around you moves at a different speed.",
    ],
    callout:
      "The NITI Aayog framework covers payment system operators and other RBI and SEBI regulated intermediaries. It ranks what to fix and leaves algorithms and engineering to the institution. Our service covers that engineering. We use the framework's method; it doesn't endorse SecureDApp or any vendor.",
  },
  regulatory: {
    title: "What December 2026 Changed for Fintechs",
    intro: "CERT-In's critical advisory on the 4th. RBI's Q-SAFE report on the 9th. NITI Aayog's framework on the 11th. For an industry used to moving faster than its regulators, that was a busy week of catching up to do.",
    cards: [
      { title: "Q-SAFE Names Fintechs Directly", body: "RBI's committee surveyed 80 entities, including fintech companies and payment aggregators. It recommends a phased move to PQC by December 2029 and asks fintechs and technology suppliers to build quantum readiness into software development, procurement and outsourcing. The dates are recommendations for now, pending RBI directions. The direction is clear, though." },
      { title: "Your Bank Partners Will Pass It Down", body: "From Phase 2, Q-SAFE wants quantum-readiness clauses in new and renewed vendor contracts. If you provide payment, lending, KYC or API services to a bank, expect a questionnaire asking for your cryptographic inventory and a dated roadmap. PQC migration for fintech done early turns that questionnaire into a sales asset instead of a blocker." },
      { title: "The Third-Party Gap Is the Big One", body: "The Q-SAFE survey found 84% of respondents had no inventory of cryptography inside third-party applications, vendor products and cloud services. Fintechs are those third parties. Fixing that gap on your side helps every bank you work with." },
      { title: "The Framework Covers Payment System Operators", body: "NITI Aayog's framework lists payment system operators and other RBI and SEBI regulated intermediaries in its scope. Payment aggregators, PPI issuers and brokers can use QRA-S to rank their own systems, and it's the language bank risk teams will speak." },
      { title: "PCI DSS Already Asks for a Crypto Review", body: "If you touch card data, PCI DSS v4.0.1 requirement 12.3.3 already asks for an annual review of the cipher suites and protocols you use. That's half a crypto inventory already. PQC migration for fintech builds on it rather than starting from scratch." },
      { title: "CERT-In Wants Action Now", body: "Advisory CIAD-2026-0063 asks for an inventory, an honest look at harvest-now exposure, TLS 1.3 and hybrid algorithms during the transition." },
    ],
    timelineTitle: "PQC Migration Timeline for Fintech",
    timelineColumns: ["Milestone", "What Fintechs Should Aim For", "Source"],
    timelineRows: [
      [{ mono: true, text: "Now to 2027" }, "Crypto inventory and CBOM, accountable owner, data classified by sensitivity and lifetime, TLS 1.3 everywhere", "CERT-In; RBI Q-SAFE Phase 1 (recommended)"],
      [{ mono: true, text: "2027 to 2028" }, "Hybrid PQC on public APIs, consumer apps and bank partner links; CBOM ready to share with partners", "RBI Q-SAFE Phase 2 (recommended); partner contracts"],
      [{ mono: true, text: "December 2029" }, "PQC across the stack, including signing keys, cloud KMS and device fleets", "RBI Q-SAFE Phase 3; DST target for Critical Information Infrastructure"],
      [{ mono: true, text: "2033" }, "Enterprise-wide quantum-resilient cryptography", "DST national roadmap"],
    ],
    note: "Note: None of this binds fintechs yet. RBI still has to issue directions and define coverage. But your partners won't wait for that, and the traffic you send today can be recorded today. Plan PQC migration for fintech against 2028, and treat 2029 as the outer limit.",
  },
  priority: {
    title: "Which Fintech Systems Need PQC First and Which Can Wait",
    intro: "The framework's worked examples map surprisingly well onto fintech architecture. We use them as reference points when planning PQC migration for fintech teams of every size.",
    columns: ["Fintech System", "Quantum-Vulnerable Cryptography", "Closest Framework Reference", "What SecureDApp Does"],
    rows: [
      ["Consumer app (UPI, wallet, lending, investing)", "TLS with RSA or ECDHE, RS256 tokens, pinned certificates", { badge: true, tone: "cat1", text: "78.3, Category I" }, "Hybrid TLS at the edge, PQC-ready app SDK, token signing plan"],
      ["Merchant and partner APIs", "mTLS, signed requests and API keys with hundreds of merchants and banks", { badge: true, tone: "cat2", text: "73.5, Category II" }, "Hybrid mTLS, merchant SDK update path, staged cutover"],
      ["Edge load balancers and CDN", "TLS termination at cloud edges", { badge: true, tone: "cat3", text: "59.7, quick win" }, "Turn on hybrid key exchange where your provider supports it, verify negotiation"],
      ["Bank, NPCI and card network links", "Sponsor bank mTLS, switch connectivity, ISO 8583 card messages", { badge: true, tone: "neutral", text: "Ecosystem-controlled" }, "Readiness tracking with partners, sandbox testing"],
      ["Cloud KMS and signing keys", "RSA and ECC keys for JWTs, webhooks, document and code signing", { badge: true, tone: "neutral", text: "Assessed per estate" }, "PQC key types and rotation plan in QuantumVault"],
      ["Card vault and tokenisation", "RSA-wrapped data keys, HSM-backed tokenisation", { badge: true, tone: "neutral", text: "Assessed per estate" }, "Key re-wrapping and HSM capacity testing"],
      ["Soundbox and POS fleet", "Device certificates, firmware signing, TLS on tiny chips", { badge: true, tone: "cat1", text: "76.0, Fleet" }, "Fleet register, refresh plan, firmware signing roadmap"],
      ["Internal analytics with short-lived data", "Internal TLS, no public route", { badge: true, tone: "cat4", text: "13.0, Category IV" }, "Log in the CBOM, reassess yearly"],
    ],
    controlTitle: "Who Controls the Fix: Sponsor Banks, NPCI, Card Networks and Your Cloud",
    controlParagraphs: [
      "You control more of your crypto than a bank does, but not all of it. UPI flows depend on NPCI and your sponsor PSP banks. Card flows follow network specs. Your cloud provider controls the TLS libraries at its managed edge and the key types its KMS supports. Merchants control the SDK version they've embedded.",
      "QRA-S calls this \"control of the fix,\" and we keep it front and centre in PQC migration for fintech. Where you own it, you ship the change. Where someone else owns it, you prepare, test in their sandbox and get a date in writing. Then, when a bank's risk team asks why one flow isn't quantum-safe yet, you can say exactly whose release you're waiting for.",
    ],
  },
  segments: {
    title: "PQC Migration for Fintech Across Segments",
    intro: "Same method. Very different hot spots.",
    items: [
      { title: "Payment aggregators and gateways", body: "Payment aggregators and gateways carry the most traffic and the most partners. Merchant APIs, bank links and card vaults come first, with PCI DSS evidence reused wherever possible." },
      { title: "UPI apps and PSP partners", body: "UPI apps and PSP partners live on mobile. The consumer app, device binding and backend-to-PSP links are the priority, along with readiness testing on NPCI-governed flows." },
      { title: "Wallets and PPI issuers", body: "Wallets and PPI issuers hold balances, KYC and transaction history. Consumer apps, KYC storage and the signing keys behind wallet transactions move early." },
      { title: "Digital lending platforms and LSPs", body: "Digital lending platforms and LSPs connect to several NBFCs and banks at once and handle eSigned agreements. Partner APIs and document signing get the first look, much like our NBFC programme." },
      { title: "Wealthtech and broking platforms", body: "Wealthtech and broking platforms sit under SEBI and handle orders, holdings and long-lived investor records. Order APIs and exchange connectivity come first." },
      { title: "BaaS and API infrastructure providers", body: "BaaS and API infrastructure providers are the vendor's vendor. A clean CBOM and a hybrid-ready API is your product feature, and PQC migration for fintech in this segment is mostly about being ready before your bank clients ask." },
    ],
  },
  hiddenCrypto: {
    title: "Where Quantum-Vulnerable Cryptography Hides in a Fintech Stack",
    intro: "Ask a fintech for its crypto inventory and you'll usually get \"we use TLS 1.3 and cloud KMS.\" True, and far from the whole story. These are the corners we check first during PQC migration for fintech.",
    rows: [
      ["JWT and session tokens", "RS256 or ES256 signing across dozens of microservices", "Central signing service with configurable algorithms"],
      ["Mobile apps", "Certificate pinning compiled in; changes need a store release", "Pinning strategy that supports hybrid certificates"],
      ["Merchant SDKs", "Old SDK versions live in merchant apps for years", "Versioned SDK roadmap and deprecation plan"],
      ["Partner mTLS", "Hundreds of client certificates issued with RSA", "Hybrid mTLS and a partner rotation calendar"],
      ["Cloud KMS", "Asymmetric keys for signing and key wrapping", "PQC key types and rotation in QuantumVault"],
      ["Webhooks and callbacks", "Signed payloads to and from merchants and banks", "Signature migration plan; symmetric HMAC reviewed separately"],
      ["Service mesh and internal TLS", "Sidecar proxies with fixed cipher configs", "Mesh-wide config update and testing"],
      ["Device fleets", "Soundboxes and POS terminals with tiny chips and fixed firmware", "Fleet register and firmware signing roadmap"],
      ["Third-party APIs", "KYC, bureau and verification vendors hide their crypto", "CBOM requests and contract clauses"],
    ],
  },
  delivery: {
    title: "How SecureDApp Runs PQC Migration for Fintech",
    intro: "Find it, rank it, fix it, keep watching it. For fintech teams, we wire most of that into the pipelines you already use.",
    modules: [
      ["Cryptographic discovery", "Machine-readable CBOM across code, cloud, apps, APIs, devices and vendors"],
      ["QRA-S scoring", "Quantum Risk Score and Priority Category for every service"],
      ["Partner-ready reporting", "CBOM and roadmap pack formatted for bank and NPCI questionnaires"],
      ["Control-gap register", "Classically weak crypto flagged now, like SHA-1, short RSA keys or TLS 1.0"],
      ["CI/CD checks", "Pipeline rules that stop new quantum-vulnerable crypto from shipping"],
      ["Hybrid remediation", "ML-KEM plus classical key exchange, ML-DSA or SLH-DSA signatures"],
      ["Key management", "PQC key generation, storage and rotation in QuantumVault"],
      ["Vendor governance", "Readiness tracker for KYC, bureau, cloud and device vendors"],
      ["Continuous rescoring", "Quarterly updates as services, partners and threats change"],
    ],
    principles: [
      { title: "Discovery That Reads Your Code, Not Just Your Certificates", body: "We scan repositories, infrastructure-as-code, cloud configs and dependency trees, not just live endpoints. That's how we find the payments microservice that still signs callbacks with a 2048-bit RSA key someone generated in 2019." },
      { title: "A CBOM Your Bank Partners Can Actually Use", body: "Most bank questionnaires ask the same things: what algorithms, where, which keys, what's the roadmap. We produce your CBOM and roadmap in a format their risk teams can read, so PQC migration for fintech helps you close deals instead of delaying them." },
      { title: "Guardrails in the Pipeline", body: "Once you've cleaned up, you don't want new RSA keys creeping back. We add CI checks that flag quantum-vulnerable algorithms in new code and configs before they reach production. That keeps PQC migration for fintech from turning into a yearly clean-up." },
      { title: "Hybrid First, So Nothing Breaks", body: "Post-quantum and classical algorithms run side by side. Old Android phones, legacy merchant SDKs and bank partners on older stacks all keep working, while your traffic picks up quantum protection." },
      { title: "Keys That Live Somewhere Safe", body: "New PQC keys go into QuantumVault, our enterprise HSM and key management platform. It works across clouds and on-prem, alongside the keys you already have." },
    ],
  },
  integration: {
    title: "Integration With Your Cloud and Partner Ecosystem",
    intro: "PQC migration for fintech has to fit how your team already ships.",
    items: [
      { title: "Cloud and edge", body: "We help you enable and verify hybrid key exchange (such as X25519MLKEM768) at your load balancers and edges, and confirm clients are really negotiating it." },
      { title: "Keys and signing", body: "QuantumVault manages PQC keys next to your existing cloud KMS and HSM keys, so you can move one key class at a time." },
      { title: "Partner APIs", body: "Hybrid mTLS and request signing for banks, merchants and data partners, with an onboarding pack your partners can follow." },
      { title: "Apps and SDKs", body: "PQCSuite SDKs for web, Android and iOS add PQC-ready key exchange and signing to consumer apps and merchant SDKs." },
    ],
  },
  performance: {
    title: "Performance Notes for Fintech Engineering Teams",
    paragraphs: [
      "Fintechs care about milliseconds, so let's talk numbers. An ML-KEM-768 public key is 1,184 bytes, compared with 32 bytes for X25519. Hybrid handshakes are a bit bigger and a bit slower. For most API traffic, the difference is barely measurable. For high-volume payment flows, constrained devices and mobile users on weak networks, it needs testing.",
      "The NITI Aayog framework flags one fintech-shaped problem in particular. Merchant soundboxes run on microcontrollers with very little RAM, and real-time payment links are tuned for tiny payloads. Bigger keys and signatures stress both. So we benchmark the real flows, not just a lab server.",
      "There's also the silent fallback. A middle box drops the bigger hybrid handshake, the client quietly falls back to classical crypto, the payment succeeds, and nobody gets an alert. We test every path for this before cutover. We won't sign off PQC migration for fintech without that check.",
    ],
    deployment: "Cloud, multi-cloud, on-premise or hybrid. Your keys stay under your control in every model.",
    buttonLabel: "Download the Fintech PQC Security Note",
  },
  roadmap: {
    title: "PQC Migration Roadmap for Fintech Before 2029",
    intro: "A rough sketch of how PQC migration for fintech runs with us. A seed-stage startup can get through the first four steps in a couple of weeks. A large payment aggregator will run several in parallel over a year or two.",
    steps: [
      { title: "Name an Owner", body: "Usually the CTO or CISO. We help write a short quantum policy your board can approve." },
      { title: "Build Your CBOM", body: "Code, cloud, apps, APIs, devices and vendors, all in one machine-readable inventory." },
      { title: "Score Every Service With QRA-S", body: "Every service gets a score and a Priority Category, with ecosystem-controlled flows clearly marked." },
      { title: "Package It for Partners", body: "CBOM, roadmap and priority list in a format your bank and NPCI contacts can review." },
      { title: "Ship Hybrid PQC", body: "Edge and consumer apps first, then partner APIs, then signing keys and device fleets." },
      { title: "Lock It In", body: "CI checks, vendor clauses and quarterly rescoring, so the stack stays quantum-safe as you grow." },
    ],
  },
  whyUs: {
    title: "Why Fintech Teams Choose SecureDApp for PQC Migration",
    intro: "A scanner can tell you which endpoints use TLS 1.3. It can't hand your bank partner a roadmap they'll sign off on.",
    columns: ["SecureDApp", "Discovery Tool Only", "Unplanned In-House Effort"],
    rows: [
      { capability: "CBOM across code, cloud, apps, APIs and vendors", values: [true, "Partial", "Partial"] },
      { capability: "NITI Aayog QRA-S scoring", values: [true, false, "Manual"] },
      { capability: "Partner-ready CBOM and roadmap pack", values: [true, false, "Ad hoc"] },
      { capability: "CI/CD guardrails for new crypto", values: [true, "Partial", "Rarely"] },
      { capability: "Hybrid PQC remediation", values: [true, false, "Needs specialists"] },
      { capability: "PQC key management in an HSM platform", values: ["Yes (QuantumVault)", false, "Rarely"] },
      { capability: "Fallback and device fleet testing", values: [true, false, "Often missed"] },
    ],
  },
  interactive: {
    title: "Is Your Edge Already Quantum-Safe?",
    intro: "Enter a public domain and we'll check which TLS version and key exchange groups it negotiates, including hybrid post-quantum groups. It takes seconds and it's a quick reality check before PQC migration for fintech starts properly. (Public endpoints only. We don't scan anything you haven't pointed us to.)",
  },
  resources: {
    title: "PQC Resources for Fintech",
    internal: [
      { label: "PQC Migration as a Service (parent page)", href: "/pqc-migration-as-a-service", internal: true },
      { label: "PQC Migration for Banks", href: "/pqc-migration-as-a-service/banking", internal: true },
      { label: "PQC Migration for NBFCs", href: "/pqc-migration-as-a-service/nbfc", internal: true },
      { label: "PQC Migration for Healthcare", href: "/pqc-migration-as-a-service/healthcare", internal: true },
      { label: "PQCSuite: post-quantum cryptography platform", href: "/post-quantum-cryptography-platform", internal: true },
      { label: "QuantumVault: enterprise HSM key management", href: "/enterprise-hsm-key-management-platform", internal: true },
      { label: "Blog: Multi-layered cybersecurity for NBFCs and fintech", href: "https://blog.securedapp.io/multi-layered-cybersecurity-web3-nbfc-fintech", internal: false },
    ],
    downloadLabel: "Fintech PQC Readiness Checklist (PDF, 33.2 MB)",
    official: [
      { label: "Reserve Bank of India: Q-SAFE Expert Committee Report (Press Release 2026-2027/1676)" },
      { label: "NITI Aayog: Quantum Risk Assessment Framework (December 2026)", href: "/assets/whitepaper/Check%20List.pdf" },
      { label: "CERT-In: Advisory CIAD-2026-0063" },
      { label: "PCI Security Standards Council: PCI DSS v4.0.1" },
      { label: "NIST: FIPS 203 (ML-KEM)", href: "https://csrc.nist.gov/pubs/fips/203/final" },
      { label: "NIST: FIPS 204 (ML-DSA)", href: "https://csrc.nist.gov/pubs/fips/204/final" },
      { label: "NIST: FIPS 205 (SLH-DSA)", href: "https://csrc.nist.gov/pubs/fips/205/final" },
    ],
  },
  faqTitle: "Frequently Asked Questions About PQC Migration for Fintech",
  faqsData,
  closing: {
    title: "Start PQC Migration for Fintech Before Your Partners Ask",
    body: "Fintechs built India's payment layer by moving faster than everyone else. Quantum readiness is a chance to do it again. The bank partners, payment networks and regulators around you are only starting to plan. You can be the one that already has the inventory, the roadmap and hybrid PQC running in production. Book an assessment and we'll hand you a partner-ready CBOM within weeks, so your PQC migration for fintech starts this quarter.",
    primaryCta: "Book a Fintech Quantum Risk Assessment",
    secondaryCta: "Download the Fintech PQC Readiness Checklist",
  },
};
