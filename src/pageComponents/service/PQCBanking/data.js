export const BANK_PQC_CHECKLIST_CONFIG = {
  title: "Bank PQC Readiness Checklist & QRA Framework",
  description:
    "Enter your details to download the uploaded NITI Aayog & DSCI Quantum Risk Assessment Framework PDF (December 2026, 116 pages).",
  downloadUrl: "/assets/whitepaper/Check%20List.pdf",
  downloadFileName: "NITI-Aayog-DSCI-QRA-Framework-Dec-2026.pdf",
  downloadSizeLabel: "PDF, 33.2 MB, 116 pages",
};

export const BANK_SECURITY_NOTE_CONFIG = {
  title: "Bank PQC Security Note",
  description:
    "Enter your work email and our banking cryptography team will send you the Bank PQC Security Note covering hybrid handshake sizing, middle-box testing, and HSM deployment models.",
  downloadUrl: null,
  downloadFileName: "bank-pqc-security-note.pdf",
  downloadSizeLabel: "Email delivery",
};

export const heroStats = [
  { value: "Dec 2027", label: "Board policy and baseline CBOM due" },
  { value: "16%", label: "Surveyed financial entities with a formal quantum risk assessment" },
  { value: "18", label: "QRA-S parameters scored per application" },
  { value: "2/3", label: "Share of a typical bank's estate that is vendor-supplied" },
  { value: "Hybrid", label: "Classical plus PQC, so no counterparty gets cut off" },
];

export const heroRegisterRows = [
  { system: "Net Banking", score: 78.3, category: "Category I", tone: "cat1" },
  { system: "Card and ATM Estate", score: 76.0, category: "Category I*", tone: "cat1" },
  { system: "Partner API Gateway", score: 73.5, category: "Category II", tone: "cat2" },
  { system: "Internal MIS", score: 13.0, category: "Category IV", tone: "cat4" },
];

export const heroRegisterTags = ["CBOM Live", "Hybrid TLS", "Planning Year 2029"];

export const regulatoryCards = [
  {
    title: "Board-Approved Quantum Policy",
    body: "The committee expects a quantum policy that the board itself approves, and a named senior executive answerable for it. It sits with credit and liquidity risk now, not buried in an IT sub-committee.",
  },
  {
    title: "A Cryptographic Bill of Materials",
    body: "A CBOM is basically a parts list for your encryption. Algorithms, keys, certificates, libraries, protocols. Do the critical systems first and keep updating it, because without one, every later call in your PQC migration for banks is guesswork dressed up as a plan.",
  },
  {
    title: "Phased Migration, Not a Big Bang",
    body: "Three phases, closing in December 2027, 2028 and 2029. Channels and payment links early. Core banking, ATMs and HSMs at the end, mainly because they're the hardest to touch.",
  },
  {
    title: "Vendor Clauses in Every Contract",
    body: 'Phase 2 wants quantum-readiness clauses in new and renewed contracts. Your CBS provider, card processor and HSM supplier each owe you a roadmap with actual dates, not "we\'re monitoring the space". No dates from them means PQC migration for banks gets stuck at their gate.',
  },
  {
    title: "CERT-In's Critical Advisory",
    body: "CIAD-2026-0063 asks for a crypto inventory, an honest look at harvest-now exposure and a phased move to standard PQC. It also recommends TLS 1.3 and hybrid operation while you transition.",
  },
  {
    title: "A Common Scoring Method",
    body: "QRA-S scores each application out of 100 across 18 parameters, and NITI Aayog plans to ask RBI, SEBI and TRAI to have their regulated entities use it.",
  },
];

export const migrationTimeline = [
  {
    milestone: "December 2027",
    deliverable:
      "Board-approved quantum strategy, accountable executive, data classified by sensitivity and retention, baseline CBOM for critical systems",
    source: "RBI Q-SAFE, Phase 1",
  },
  {
    milestone: "December 2028",
    deliverable:
      "Payment networks, digital banking channels and interbank links on PQC; crypto-agile design; vendor clauses in place",
    source: "RBI Q-SAFE, Phase 2",
  },
  {
    milestone: "December 2029",
    deliverable:
      "PQC adopted across the bank, including core banking, ATMs and HSMs",
    source: "RBI Q-SAFE, Phase 3; DST target for Critical Information Infrastructure",
  },
  {
    milestone: "2033",
    deliverable: "Enterprise-wide quantum-resilient cryptography",
    source: "DST national roadmap",
  },
];

export const prioritySystems = [
  {
    system: "Retail net and mobile banking",
    crypto: "TLS with RSA or ECDHE, RS256 session tokens, pinned certificates",
    score: "78.3, Category I",
    tone: "cat1",
    action: "Hybrid TLS at the gateway, PQC-ready app SDK, token re-signing plan",
  },
  {
    system: "Hosted core banking with branch VPNs",
    crypto: "VPN tunnels over the public internet",
    score: "78.4, Category I",
    tone: "cat1",
    action: "Hybrid PQC tunnels between branches and the hosted core",
  },
  {
    system: "ATM, POS and card estate",
    crypto: "Remote key loading, chip authentication, device TLS",
    score: "76.0, Category I*",
    tone: "cat1",
    action: "Fleet plan tied to card reissue and terminal refresh cycles",
  },
  {
    system: "Partner API gateway",
    crypto: "Mutual TLS and API signatures with fintech partners",
    score: "73.5, Category II",
    tone: "cat2",
    action: "Hybrid mTLS, partner onboarding kit, phased cutover",
  },
  {
    system: "Internet-facing delivery controllers",
    crypto: "TLS termination on load balancers and ADCs",
    score: "59.7, Category II (quick win)",
    tone: "cat2",
    action: "Firmware and config change, often weeks not years",
  },
  {
    system: "HSMs and internal PKI",
    crypto: "RSA and ECC root keys, code signing, document signing",
    score: "Assessed per estate",
    tone: "neutral",
    action: "Key migration into QuantumVault with PQC key types",
  },
  {
    system: "Long-term signed records",
    crypto: "Loan agreements and guarantees signed with RSA",
    score: "Assessed per estate",
    tone: "neutral",
    action: "ML-DSA or SLH-DSA re-signing for records that outlive 2029",
  },
  {
    system: "Internal MIS with short-lived data",
    crypto: "Internal TLS, no public route",
    score: "13.0, Category IV",
    tone: "cat4",
    action: "Log in the CBOM, reassess yearly",
  },
];

export const hiddenCryptoRows = [
  {
    location: "Mobile banking app",
    problem: "Certificate pinning compiled into the app; changing it needs a store release",
    fix: "Pinning strategy that supports hybrid certificates, staged across releases",
  },
  {
    location: "Session tokens",
    problem: "JWTs signed with RS256 across many services",
    fix: "Token signing service with configurable algorithms",
  },
  {
    location: "Shared identity service",
    problem: "One OTP and device-binding service serves app, wallet and contact centre",
    fix: "Single upgrade point, tested against every dependent channel",
  },
  {
    location: "Branch connectivity",
    problem: "IPsec or SSL VPNs over the public internet",
    fix: "Hybrid PQC VPN tunnels at the edge",
  },
  {
    location: "Middle boxes",
    problem: "WAFs, firewalls and SSL offloaders may drop larger hybrid handshakes",
    fix: "Middle-box test plan before any cutover",
  },
  {
    location: "HSMs",
    problem: "Firmware tuned for RSA and ECC; PQC can slow throughput",
    fix: "Capacity testing and PQC key management in QuantumVault",
  },
  {
    location: "Card networks",
    problem: "Fixed-length ISO 8583 messages leave little room for bigger keys",
    fix: "Message impact analysis and scheme engagement plan",
  },
  {
    location: "Digital signatures",
    problem: "Loan and guarantee documents signed for decades",
    fix: "Long-term signature migration to ML-DSA or SLH-DSA",
  },
  {
    location: "Vendor black boxes",
    problem: "Core banking and switch products hide their cryptography",
    fix: "CBOM requests and Annexure B contract clauses",
  },
];

export const bankModules = [
  { module: "Cryptographic discovery", delivers: "Machine-readable CBOM across apps, devices, HSMs and vendors" },
  { module: "QRA-S scoring", delivers: "Quantum Risk Score and Priority Category for every assessment unit" },
  { module: "Control-gap register", delivers: "Classically weak crypto flagged now, such as SHA-1, short RSA keys or TLS 1.0" },
  { module: "Roadmap builder", delivers: "Board-ready plan tested against planning years 2029 and 2033" },
  { module: "Hybrid remediation", delivers: "ML-KEM plus classical key exchange, PQC signatures, PQC VPN tunnels" },
  { module: "Key management", delivers: "PQC key generation, storage and rotation in QuantumVault" },
  { module: "Vendor governance", delivers: "Readiness tracker and contract clause pack" },
  { module: "Performance lab", delivers: "Latency and throughput tests before production" },
  { module: "Continuous rescoring", delivers: "Quarterly updates as systems, vendors and threats change" },
];

export const engineeringPrinciples = [
  {
    title: "Discovery That Goes Past the Certificate List",
    body: "Scanners get you maybe half the picture. We run them over apps, network kit, HSMs and source code, and then we go and talk to whoever owns each system. No scanner knows about the 2011 batch job that still signs settlement files with a 1024-bit key. The owner usually does, once you ask. Everything lands in the CBOM with algorithm, key size, owner and dependents.",
  },
  {
    title: "Scores Your Board Can Trust",
    body: 'Every answer carries an evidence grade, so "I\'m fairly sure" weighs less than a config file. When nobody can answer at all, the framework scores that question at 100 until proof turns up. Owners grumble about this. We like it, because the systems nobody understands float to the top, where they should have been all along.',
  },
  {
    title: "Hybrid First, So Nothing Breaks",
    body: "Post-quantum and classical algorithms run side by side. Your customer on a five-year-old Android phone still logs in. The fintech partner on an older stack still connects. Quantum protection gets added underneath, and PQC migration for banks clears day one without a flood of complaints on social media.",
  },
  {
    title: "Keys That Live Somewhere Safe",
    body: "New PQC keys need a proper home, and QuantumVault, our enterprise HSM and key management platform, is it. Generation, storage, rotation, retirement. On-prem or across clouds, sitting next to your current keys.",
  },
  {
    title: "Evidence for RBI and Your Auditors",
    body: "Scores, decisions, changes: all logged. Your risk team gets reports that slot into the existing register and board pack, so nobody has to invent a new committee.",
  },
];

export const integrationLayers = [
  {
    title: "Core banking systems",
    body: "We map the crypto inside your CBS, whether it's hosted or in your own data centre, and schedule changes around the vendor's release calendar.",
  },
  {
    title: "HSMs and key management",
    body: "QuantumVault keeps PQC keys beside the classical ones. You migrate key class by key class instead of all at once.",
  },
  {
    title: "Payment switches and API gateways",
    body: "Hybrid TLS and mTLS at the edge, checked against UPI, IMPS and card switch latency budgets before anything goes live.",
  },
  {
    title: "Mobile and web channels",
    body: "PQCSuite SDKs for web, Android and iOS bring PQC-ready key exchange and signing into your apps.",
  },
];

export const roadmapSteps = [
  {
    title: "Set Up Governance and Ownership",
    body: "We help write the board-approved quantum policy and agree on who owns it. That covers a decent slice of RBI's Phase 1 expectations straight away.",
  },
  {
    title: "Build Your Cryptographic Inventory and CBOM",
    body: "Narrow first (channels, payments, core banking, HSMs), wide later.",
  },
  {
    title: "Score Every System With QRA-S",
    body: "We walk your application and vendor owners through the 18 parameters, and each system lands in one of four Priority Categories.",
  },
  {
    title: "Turn Scores Into a Board-Ready Roadmap",
    body: "What moves by December 2027, 2028 and 2029, and what changes if the planning year slides.",
  },
  {
    title: "Remediate Category I and II Systems With Hybrid PQC",
    body: "Net banking, branch links and partner APIs tend to go first. Cards follow the reissue cycle, because nobody is replacing three crore cards a year early.",
  },
  {
    title: "Lock In Vendors and Keep Rescoring",
    body: "Readiness clauses go into every renewal, and we rescore quarterly so the plan doesn't rot as standards change.",
  },
];

export const comparisonColumns = [
  "SecureDApp",
  "Discovery Tool Only",
  "Unplanned In-House Effort",
];

export const comparisonRows = [
  { capability: "Full CBOM across apps, HSMs and vendors", values: [true, "Partial", "Partial"] },
  { capability: "NITI Aayog QRA-S scoring", values: [true, false, "Manual"] },
  { capability: "Mapping to RBI Q-SAFE phases", values: [true, false, "Depends on team"] },
  { capability: "Hybrid PQC remediation", values: [true, false, "Needs specialists"] },
  { capability: "PQC key management in an HSM platform", values: ["Yes (QuantumVault)", false, "Rarely"] },
  { capability: "Middle-box and fallback testing", values: [true, false, "Often missed"] },
  { capability: "Vendor contract governance", values: [true, false, "Ad hoc"] },
];

export const estimatorPresets = [
  {
    id: "net-banking",
    label: "Net Banking",
    values: { route: 90, retention: 80, control: 45, leadTime: 62, impact: 88, hardware: 60 },
  },
  {
    id: "upi-switch",
    label: "UPI Switch",
    values: { route: 82, retention: 76, control: 82, leadTime: 66, impact: 94, hardware: 68 },
  },
  {
    id: "card-estate",
    label: "Card Estate",
    values: { route: 68, retention: 68, control: 88, leadTime: 96, impact: 80, hardware: 92 },
  },
  {
    id: "branch-vpn",
    label: "Branch VPN",
    values: { route: 92, retention: 82, control: 60, leadTime: 68, impact: 84, hardware: 48 },
  },
  {
    id: "partner-api",
    label: "Partner API",
    values: { route: 84, retention: 72, control: 52, leadTime: 50, impact: 82, hardware: 52 },
  },
  {
    id: "internal-mis",
    label: "Internal MIS",
    values: { route: 10, retention: 15, control: 18, leadTime: 18, impact: 12, hardware: 18 },
  },
];

export const frameworkAnchors = [
  { name: "Hosted Core Banking VPN", score: 78.4, category: "Category I" },
  { name: "Retail Net Banking", score: 78.3, category: "Category I" },
  { name: "ATM, POS & Card Estate", score: 76.0, category: "Category I*" },
  { name: "Partner API Gateway", score: 73.5, category: "Category II" },
  { name: "Internet Delivery Controllers", score: 59.7, category: "Category II" },
  { name: "Internal MIS", score: 13.0, category: "Category IV" },
];

export const securedappResources = [
  { label: "PQC Migration as a Service (parent page)", href: "/pqc-migration-as-a-service", internal: true },
  { label: "PQC Migration for NBFCs", href: "/pqc-migration-as-a-service/nbfc", internal: true },
  { label: "PQC Migration for Fintech", href: "/pqc-migration-as-a-service/fintech", internal: true },
  { label: "PQC Migration for Insurance", href: "/pqc-migration-as-a-service/insurance", internal: true },
  { label: "PQC Migration for Healthcare", href: "/pqc-migration-as-a-service/healthcare", internal: true },
  { label: "PQC Migration for SaaS and Cloud Providers", href: "/pqc-migration-as-a-service/saas-cloud", internal: true },
  { label: "PQCSuite: post-quantum cryptography platform", href: "/post-quantum-cryptography-platform", internal: true },
  { label: "QuantumVault: enterprise HSM key management", href: "/enterprise-hsm-key-management-platform", internal: true },
  { label: "Blog: RBI Q-SAFE roadmap and the 2029 deadline", href: "https://blog.securedapp.io", internal: false },
  { label: "Blog: What the NSA's PQC push means for Indian institutions", href: "https://blog.securedapp.io", internal: false },
];

export const officialSources = [
  { label: "Reserve Bank of India: Q-SAFE Expert Committee Report (9 Dec 2026)", href: null },
  { label: "NITI Aayog & DSCI: Quantum Risk Assessment Framework (Dec 2026 PDF)", href: "/assets/whitepaper/Check%20List.pdf", internal: false, isAsset: true },
  { label: "CERT-In: Critical Advisory CIAD-2026-0063 (4 Dec 2026)", href: null },
  { label: "DST: Quantum-Safe Ecosystem in India", href: null },
  { label: "NIST: FIPS 203 (ML-KEM)", href: "https://csrc.nist.gov/pubs/fips/203/final", internal: false },
  { label: "NIST: FIPS 204 (ML-DSA)", href: "https://csrc.nist.gov/pubs/fips/204/final", internal: false },
  { label: "NIST: FIPS 205 (SLH-DSA)", href: "https://csrc.nist.gov/pubs/fips/205/final", internal: false },
];

export const faqsData = [
  {
    question: "What is PQC migration for banks?",
    answer:
      "Moving a bank off RSA and elliptic curve cryptography and onto the post-quantum algorithms NIST has standardised. It reaches channels, payment links, cards, HSMs, PKI and signed documents. A complete job includes an inventory, a ranked list, a hybrid rollout and the ability to swap algorithms again later. For Indian banks, it now follows the RBI Q-SAFE phases ending in 2027, 2028 and 2029.",
  },
  {
    question: "Is PQC migration for banks mandatory in India?",
    answer:
      "Not as a final rule yet. RBI's Q-SAFE report is still open for comment and the NITI Aayog framework is a recommendation. But CERT-In has issued a critical advisory, and DST already counts BFSI as Critical Information Infrastructure with a 2029 target. Most banks we speak with are planning as though the dates are fixed.",
  },
  {
    question: "Which banking systems should move to post-quantum cryptography first?",
    answer:
      "Anything carrying long-lived customer data over public networks. Typically that's net and mobile banking, branch VPNs into a hosted core, and partner API gateways. NITI Aayog's own example puts retail net banking at 78.3, Category I. An internal MIS with short-lived data scores 13.0 and can wait its turn, which is how sensible PQC migration for banks should run.",
  },
  {
    question: "Will post-quantum cryptography slow down UPI and card payments?",
    answer:
      "If rushed, yes. Keys and signatures get bigger, handshakes grow, HSMs work harder. Lattice-based key exchange is generally manageable; signatures need more care. Careful PQC migration for banks means benchmarking each payment path and running hybrid well before production.",
  },
  {
    question: "What is hybrid cryptography and why do banks need it?",
    answer:
      "One classical algorithm and one post-quantum algorithm in the same handshake. If either holds, the session holds. Banks need it because customers, fintech partners and bodies like NPCI won't all upgrade on the same Monday.",
  },
  {
    question: "How long does PQC migration for banks take?",
    answer:
      "Several years for the full estate. Cards and HSMs take longest, since physical hardware has to change. Value shows up much earlier, though: a scored priority list for your critical systems usually arrives within the first quarter.",
  },
  {
    question: "What happens if a vendor has no quantum-readiness roadmap?",
    answer:
      "Your timeline quietly becomes theirs. The framework scores that risk directly, so the system climbs your list. We help you ask for a CBOM and a dated roadmap and write readiness clauses into the renewal. If the vendor still won't commit, at least you find out in 2027 rather than 2029, and PQC migration for banks keeps moving on everything you do control.",
  },
  {
    question: "How does QuantumVault support PQC migration for banks?",
    answer:
      "QuantumVault is our enterprise HSM and key management platform. It creates, stores and rotates PQC keys next to your classical ones, on-prem or across clouds, so you can migrate one key class at a time with central control and a full audit trail for RBI.",
  },
];

export const pqcBankingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://securedapp.io/pqc-migration-as-a-service/banking#webpage",
      url: "https://securedapp.io/pqc-migration-as-a-service/banking",
      name: "PQC Migration for Banks in India | RBI Q-SAFE & NITI Aayog QRA-S | SecureDApp",
      description:
        "Post-quantum cryptography migration for Indian banks aligned with RBI Q-SAFE (2027, 2028, 2029), NITI Aayog QRA-S, and CERT-In CIAD-2026-0063. CBOM discovery, hybrid TLS, HSM key migration and vendor governance.",
      inLanguage: "en-IN",
      breadcrumb: {
        "@id": "https://securedapp.io/pqc-migration-as-a-service/banking#bc",
      },
      dateModified: "2026-12-26",
    },
    {
      "@type": "Service",
      name: "PQC Migration for Banks",
      serviceType: "Post-Quantum Cryptography Migration for Banking",
      url: "https://securedapp.io/pqc-migration-as-a-service/banking",
      provider: {
        "@type": "Organization",
        name: "SecureDApp",
        legalName: "Vettedcode Technologies India Pvt. Ltd.",
        url: "https://securedapp.io",
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      audience: {
        "@type": "BusinessAudience",
        name: "Commercial, Cooperative, Regional Rural, Small Finance and Payments Banks in India",
      },
      description:
        "End-to-end PQC migration for Indian banks covering CBOM inventory, NITI Aayog QRA-S scoring, RBI Q-SAFE roadmap alignment, hybrid ML-KEM/ML-DSA/SLH-DSA deployment, middle-box fallback testing, and QuantumVault HSM key management.",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://securedapp.io/pqc-migration-as-a-service/banking#bc",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://securedapp.io/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "PQC Migration as a Service",
          item: "https://securedapp.io/pqc-migration-as-a-service",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Banks",
          item: "https://securedapp.io/pqc-migration-as-a-service/banking",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqsData.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export const metaData = {
  title: "PQC Migration for Banks in India | RBI Q-SAFE & NITI Aayog QRA-S | SecureDApp",
  desc: "Migrate net banking, UPI links, branch VPNs, cards and HSMs to post-quantum cryptography before 2029. Aligned with RBI Q-SAFE phases, NITI Aayog QRA-S, and CERT-In CIAD-2026-0063.",
  keywords:
    "PQC migration for banks, RBI Q-SAFE, SETU framework, post-quantum cryptography banking India, NITI Aayog QRA-S, CERT-In CIAD-2026-0063, bank CBOM, hybrid ML-KEM TLS, QuantumVault HSM",
  url: "https://securedapp.io/pqc-migration-as-a-service/banking",
  image: "/assets/images/ProductPages/ss/hero.webp",
  ogType: "website",
  customSchema: pqcBankingSchema,
};
