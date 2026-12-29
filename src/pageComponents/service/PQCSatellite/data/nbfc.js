const BASE_URL = "https://securedapp.io/pqc-migration-as-a-service/nbfc";

const checklistConfig = {
  title: "NBFC PQC Readiness Checklist & QRA Framework",
  description:
    "Enter your details to download the uploaded NITI Aayog & DSCI Quantum Risk Assessment Framework PDF (December 2026, 116 pages).",
  downloadUrl: "/assets/whitepaper/Check%20List.pdf",
  downloadFileName: "NITI-Aayog-DSCI-QRA-Framework-Dec-2026.pdf",
  downloadSizeLabel: "PDF, 33.2 MB, 116 pages",
};

const securityNoteConfig = {
  title: "NBFC PQC Security Note",
  description:
    "Enter your work email and our team will send the NBFC PQC Security Note covering ML-KEM-768 sizing on budget Android field devices, silent-fallback testing, and HSM deployment models.",
  downloadUrl: null,
  downloadFileName: "nbfc-pqc-security-note.pdf",
  downloadSizeLabel: "Email delivery",
};

const faqsData = [
  {
    question: "What is PQC migration for NBFCs?",
    answer:
      "It's moving a non-banking lender off RSA and elliptic curve cryptography and onto NIST's post-quantum algorithms. For NBFCs, that covers borrower apps, partner and co-lending APIs, hosted lending platforms and, most importantly, the digital signatures on loan agreements. A complete programme includes an inventory, QRA-S scoring, hybrid rollout and ongoing crypto-agility.",
  },
  {
    question: "Does the RBI Q-SAFE roadmap apply to NBFCs?",
    answer:
      "Not as a binding rule yet. Q-SAFE is a committee report, and it says RBI would still need to define which entities and systems are covered. The NITI Aayog framework, however, names NBFCs and housing finance companies in its scope. Most lenders we speak with are planning as though the 2029 direction will reach them.",
  },
  {
    question: "Why are eSigned loan agreements a quantum risk?",
    answer:
      "Because a quantum computer could one day derive the private key behind today's RSA-based signatures. Anyone holding that key could produce documents that look validly signed. The framework calls this \"trust now, forge later\" and places signatures with legal reliance in its highest exposure band. For long-tenure loans, that's a real enforceability problem, and it's why PQC migration for NBFCs treats signing as priority one.",
  },
  {
    question: "We use a SaaS loan management system. What can we actually do?",
    answer:
      "More than you'd think. Request the vendor's cryptographic bill of materials and a dated quantum roadmap, and add readiness clauses at renewal. Meanwhile, PQC migration for NBFCs continues on what you control: signing, your apps, your API gateway and your keys.",
  },
  {
    question: "Will post-quantum cryptography slow down our borrower and field apps?",
    answer:
      "It can on older phones and weak networks, because keys and signatures are larger. Lattice-based key exchange is generally manageable. We test on the actual devices your borrowers and agents use and run hybrid configurations before production.",
  },
  {
    question: "Do small base layer NBFCs need to bother?",
    answer:
      "Yes, though the work looks different. The framework's \"small\" profile recognises that hosted services leave little leverage over dates. For a base layer lender, PQC migration for NBFCs starts with an inventory, a signature register and firm vendor commitments. That's weeks of effort, not years.",
  },
  {
    question: "How long does PQC migration for NBFCs take?",
    answer:
      "A few years for a large estate, much less for a small one. Signed archives and vendor-controlled platforms tend to take longest. A scored priority list for critical systems usually arrives within the first quarter.",
  },
  {
    question: "How does QuantumVault support PQC migration for NBFCs?",
    answer:
      "QuantumVault is our enterprise HSM and key management platform. It creates, stores and rotates PQC signing and encryption keys next to your classical ones, on-prem or across clouds. That lets you move one agreement class or system at a time with central control and a full audit trail.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${BASE_URL}#webpage`,
      url: BASE_URL,
      name: "PQC Migration for NBFCs in India | TNFL & eSign Protection | SecureDApp",
      description:
        "Post-quantum cryptography migration for Indian NBFCs and HFCs. Protect eSigned loan agreements from trust-now-forge-later attacks, rank systems with QRA-S, and deploy hybrid PQC.",
      inLanguage: "en-IN",
      breadcrumb: { "@id": `${BASE_URL}#bc` },
      dateModified: "2026-12-26",
    },
    {
      "@type": "Service",
      name: "PQC Migration for NBFCs",
      serviceType: "Post-Quantum Cryptography Migration for NBFCs and HFCs",
      url: BASE_URL,
      provider: {
        "@type": "Organization",
        name: "SecureDApp",
        legalName: "Vettedcode Technologies India Pvt. Ltd.",
        url: "https://securedapp.io",
      },
      areaServed: { "@type": "Country", name: "India" },
      audience: { "@type": "BusinessAudience", name: "NBFCs and Housing Finance Companies in India" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${BASE_URL}#bc`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://securedapp.io/" },
        { "@type": "ListItem", position: 2, name: "PQC Migration as a Service", item: "https://securedapp.io/pqc-migration-as-a-service" },
        { "@type": "ListItem", position: 3, name: "NBFCs", item: BASE_URL },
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

export const nbfcConfig = {
  idPrefix: "pqc-nbfc",
  serviceOffering: "PQC Migration for NBFCs",
  modalTitle: "Book an NBFC Quantum Risk Assessment",
  modalSubtitle: "QRA-S scoring, signature forgery risk & hybrid PQC scoping for lenders",
  modalSuccessNote: "Our NBFC cryptography team will reach out within 4 business hours to schedule your walkthrough.",
  focusOptions: [
    "NBFC Quantum Risk Assessment",
    "Full QRA-S Assessment",
    "eSign & Signature Risk Register",
    "LSP & Co-Lending Hybrid mTLS",
    "QuantumVault Key Management",
  ],
  checklistConfig,
  securityNoteConfig,
  metaData: {
    title: "PQC Migration for NBFCs in India | TNFL & eSign Protection | SecureDApp",
    desc: "Protect eSigned loan agreements, co-lending APIs, borrower apps and hosted LMS systems from quantum forgery and decryption attacks.",
    keywords: "PQC migration for NBFCs, NBFC quantum risk assessment, trust now forge later, Aadhaar eSign PQC, NITI Aayog QRA-S NBFC, RBI Q-SAFE NBFC, housing finance PQC",
    url: BASE_URL,
    image: "/assets/images/ProductPages/ss/hero.webp",
    ogType: "website",
    customSchema: schema,
  },
  hero: {
    eyebrow: "Post-quantum security for non-banking lenders",
    title: "PQC Migration for NBFCs",
    body: "A borrower in Indore taps \"I agree\" on a two-wheeler loan, enters an Aadhaar OTP, and the agreement gets digitally signed in under a minute. That signature is supposed to hold up for the full tenure, and then some, if the loan ever lands in court. It rests on RSA. So does the API call your loan service provider just made, the eNACH mandate, the Account Aggregator fetch and the link to your co-lending bank. Quantum computers break RSA. We run PQC migration for NBFCs from discovery to live hybrid cryptography: find every key, score each system with NITI Aayog's Quantum Risk Assessment Framework, and protect the signatures and data that have to last longest.",
    countdown: {
      targetIso: "2027-12-31T00:00:00+05:30",
      label: "RBI Q-SAFE Phase 1",
      dateLabel: "31 Dec 2027",
      fallbackDays: "369",
    },
    primaryCta: "Book an NBFC Quantum Risk Assessment",
    secondaryCta: "Download the NBFC PQC Readiness Checklist",
    panel: {
      title: "NBFC Quantum Risk Register",
      subtitle: "Indicative portfolio exposure for Indian lenders",
      rightLabel: "Priority",
      rows: [
        { label: "Digital Loan Agreements (eSign)", badge: "Forgery Exposure", tone: "cat1", barPercent: 90 },
        { label: "Borrower App", badge: "Category I", tone: "cat1", barPercent: 80 },
        { label: "Co-lending and LSP API Gateway", badge: "Category II", tone: "cat2", barPercent: 72 },
        { label: "Internal MIS", badge: "Category IV", tone: "cat4", barPercent: 14 },
      ],
      tags: ["CBOM Live", "TNFL Flag", "Planning Year 2029"],
    },
    stats: [
      { value: "eSign", label: "Loan agreements that must stay unforgeable for the full tenure" },
      { value: "Category II", label: "Minimum priority for any system with forgery exposure under QRA-S" },
      { value: "7+ years", label: "Record retention that triggers the framework's \"long-life\" weighting" },
      { value: "18", label: "QRA-S parameters scored per application" },
      { value: "Hybrid", label: "Classical plus PQC, so no LSP or co-lending partner gets cut off" },
    ],
  },
  definition: {
    title: "What Is PQC Migration for NBFCs?",
    paragraphs: [
      "PQC migration for NBFCs is the job of moving a non-banking lender's cryptography off RSA and elliptic curves and onto quantum-resistant algorithms. NIST published the replacements in August 2024. ML-KEM (FIPS 203) covers key exchange. ML-DSA (FIPS 204) and SLH-DSA (FIPS 205) cover digital signatures, which, for a lender, is where the real exposure sits.",
      "Banks worry mostly about traffic being recorded and read later. PQC migration for NBFCs has to deal with that too. NBFCs share that worry, but they carry a second one that's arguably worse. Your business runs on signed documents. Sanction letters, loan agreements, mandates, consent artefacts. If those signatures can be forged one day, every agreement on your book becomes something a borrower or a fraudster can dispute.",
    ],
  },
  threat: {
    title: "Trust Now, Forge Later: The Lender's Version of the Quantum Problem",
    paragraphs: [
      "Everyone has heard of \"harvest now, decrypt later.\" The NITI Aayog framework names a cousin that hits lenders harder: \"trust now, forge later.\"",
      "Here's how it plays out. You sign a 20-year home loan agreement in 2026 using an RSA-based eSign certificate. Now say that around 2035, someone with a quantum computer derives the private key behind that certificate. Now they can produce a \"signed\" amendment that looks perfectly genuine. Change the rate. Change the guarantor. Change the collateral clause. Good luck explaining that to a civil court.",
      "The framework takes this seriously. Signatures with legal or financial reliance, eSign agreements included, sit in its highest exposure band, and any system flagged for forgery exposure is pushed to Category II at minimum. For a housing finance company holding 20-year paper, PQC migration for NBFCs starts here, not with the website.",
      "Harvest-now still matters in PQC migration for NBFCs, of course. KYC files, bank statements pulled through Account Aggregators and bureau reports all cross public networks, and plenty of it should stay private for a decade.",
    ],
    riskLaneTitle: "Today: Forgery Exposure Over 20 Years",
    riskFlow: [
      "Loan agreement signed with RSA eSign (2026)",
      "Signature trusted for 20 years",
      "Quantum computer derives key (future)",
      "Forged amendment looks valid",
    ],
    safeLaneTitle: "With SecureDApp: Quantum-Safe Signatures",
    safeFlow: ["Agreement re-signed with ML-DSA or SLH-DSA", "Forgery fails verification"],
  },
  difference: {
    title: "How PQC Migration for NBFCs Differs From a Bank's",
    leftTitle: "Banks",
    leftParagraphs: [
      "We also run the banking version of this programme, and the two look surprisingly different once you get into the estate.",
      "Banks are dominated by channels and rails. Card fleets, ATMs, payment switches, a huge mobile app. Their hardest problems are hardware refresh cycles and NPCI or card scheme timelines.",
    ],
    rightTitle: "NBFCs & Housing Finance",
    rightParagraphs: [
      "NBFCs are dominated by documents and partners. Loan agreements, mandates, consent artefacts, and a web of fintech LSPs, DSAs, co-lending banks and bureaus all hitting your APIs. Most of your stack is probably SaaS or hosted (the loan management system, the LOS, the collections tool) so a big share of the fix sits with vendors. And the long tenures of home and LAP loans mean signatures need to survive far longer than a session key ever does.",
      "So PQC migration for NBFCs puts signatures, partner APIs and vendor contracts at the top of the list, while banks start with channels and card estates.",
    ],
    callout:
      "The NITI Aayog framework stays vendor-neutral. It ranks what to fix and leaves algorithms and engineering to the institution. Our service covers that second half. We use the framework's method; it doesn't endorse SecureDApp or anyone else.",
  },
  regulatory: {
    title: "What December 2026 Changed for NBFCs",
    intro:
      "Three documents in eight days. CERT-In's critical advisory on the 4th. RBI's Q-SAFE committee report on the 9th, with feedback open until 22 December 2026. NITI Aayog's Quantum Risk Assessment Framework on the 11th. Add RBI's July 2026 cyber directions for NBFCs, and PQC migration for NBFCs suddenly has a regulatory frame around it.",
    cards: [
      {
        title: "Q-SAFE Sets the Direction",
        body: "The committee recommends a phased move to PQC across the financial sector by December 2029, with board-approved quantum policies, named executive owners and a cryptographic inventory. Its dates are recommendations for now. The report itself says RBI would still need to define which entities and systems are covered. Still, NBFCs were part of the conversation, and nobody expects them to be left out.",
      },
      {
        title: "The Framework Names NBFCs Directly",
        body: "NITI Aayog's framework lists non-banking financial companies and housing finance companies in its scope. It also adds extra weight for three profiles that fit many NBFCs: lenders that depend on electronic signatures, institutions keeping records beyond seven years, and small entities that rely on hosted services.",
      },
      {
        title: "Your Cyber Directions Already Tier the Work",
        body: "RBI's NBFC Cybersecurity, Technology: Risk, Resilience and Assurance Framework Directions, issued 31 July 2026, set different duties for base layer NBFCs below and above ₹500 crore and for middle, upper and top layer entities. Quantum governance will most likely slot into those same structures: board policy, IT risk management, inventory, audit.",
      },
      {
        title: "Signatures Get Special Treatment",
        body: "Under QRA-S, eSign agreements and other legally relied-on signatures score in the 81 to 100 exposure band. Any system tagged for forgery exposure can't fall below Category II.",
      },
      {
        title: "Vendors Must Commit in Writing",
        body: "Q-SAFE wants quantum-readiness clauses in new and renewed contracts. If your LMS provider, eSign service provider or HSM vendor can't show a dated roadmap, PQC migration for NBFCs stalls at their desk.",
      },
      {
        title: "CERT-In Wants an Inventory Now",
        body: "Advisory CIAD-2026-0063 asks organisations to inventory their cryptography, assess harvest-now exposure, move to TLS 1.3 and run hybrid algorithms during the transition.",
      },
    ],
    timelineTitle: "PQC Migration Timeline for NBFCs",
    timelineColumns: ["Milestone", "What NBFCs Should Aim For", "Source"],
    timelineRows: [
      [
        { mono: true, text: "Now to 2027" },
        "Board-approved quantum policy, accountable executive, data classified by retention, baseline CBOM for lending and partner systems",
        "RBI Q-SAFE Phase 1 (recommended)",
      ],
      [
        { mono: true, text: "December 2028" },
        "Customer channels, partner and co-lending APIs, and signing workflows on PQC; vendor clauses in place",
        "RBI Q-SAFE Phase 2 (recommended)",
      ],
      [
        { mono: true, text: "December 2029" },
        "PQC across the estate, including LMS, HSMs and archived signatures",
        "RBI Q-SAFE Phase 3; DST target for Critical Information Infrastructure",
      ],
      [
        { mono: true, text: "2033" },
        "Enterprise-wide quantum-resilient cryptography",
        "DST national roadmap",
      ],
    ],
    note: "Note: None of these dates bind NBFCs yet. They will once RBI issues directions. Our advice is simple: plan PQC migration for NBFCs as if 2029 is real, because the agreements you sign this year will still be enforceable long after it.",
  },
  priority: {
    title: "Which NBFC Systems Need PQC First and Which Can Wait",
    intro:
      "Some systems need work this year. Others can ride until their next upgrade. The framework includes worked examples, and while none is an NBFC exactly, several are close enough to anchor PQC migration for NBFCs.",
    columns: ["NBFC System", "Quantum-Vulnerable Cryptography", "Closest Framework Reference", "What SecureDApp Does"],
    rows: [
      ["Digitally signed loan agreements and sanction letters", "RSA eSign and DSC signatures relied on for the full tenure", { badge: true, tone: "cat2", text: "72.3 (HNDL & TNFL)" }, "ML-DSA or SLH-DSA signing, re-signing plan for live long-tenure loans"],
      ["Borrower app and web portal", "TLS with RSA or ECDHE, RS256 tokens, pinned certificates", { badge: true, tone: "cat1", text: "78.3, Category I" }, "Hybrid TLS at the gateway, PQC-ready app SDK"],
      ["LSP, DSA and co-lending API gateway", "Mutual TLS and signed API requests with dozens of partners", { badge: true, tone: "cat2", text: "73.5, Category II" }, "Hybrid mTLS, partner onboarding kit, staged cutover"],
      ["Account Aggregator and bureau integrations", "Signed requests, consent artefacts, encrypted data transfer", { badge: true, tone: "neutral", text: "Assessed per estate" }, "Hybrid transport plus signature migration in line with ecosystem specs"],
      ["eNACH and UPI AutoPay collections", "Mandate signing and API links via sponsor banks and NPCI", { badge: true, tone: "neutral", text: "Ecosystem-controlled" }, "Readiness tracking and test plan with sponsor bank"],
      ["Hosted LMS or LOS", "Vendor-controlled TLS, database encryption, key wrapping", { badge: true, tone: "cat1", text: "78.4, Category I" }, "Vendor CBOM request, contract clauses, hybrid tunnels"],
      ["Field agent apps (gold loan, MFI, vehicle)", "TLS from low-end Android devices over mobile data", { badge: true, tone: "neutral", text: "Assessed per estate" }, "Lightweight hybrid profile tested on real devices"],
      ["Internal MIS with short-lived data", "Internal TLS, no public route", { badge: true, tone: "cat4", text: "13.0, Category IV" }, "Log in the CBOM, reassess yearly"],
    ],
    controlTitle: "Who Controls the Fix: Sponsor Banks, NPCI, eSign Providers and the AA Network",
    controlParagraphs: [
      "An NBFC owns less of its cryptography than most people assume. eNACH and UPI AutoPay run through sponsor banks and NPCI. eSign rides on licensed eSign service providers and the CCA's certificate hierarchy. Account Aggregator flows follow ecosystem specifications. Co-lending links depend on the bank's side being ready too.",
      "The framework scores this as \"control of the fix.\" Where you own the system, you fix it. Where someone else owns it, you prepare, test and keep pushing for dates. Our roadmaps keep those two lists apart. So when the board asks why mandate signing isn't quantum-safe yet, you can point to exactly whose timeline you're waiting on.",
    ],
  },
  segments: {
    title: "PQC Migration for NBFCs at Every Layer",
    intro: "Scale-based regulation already treats a ₹200 crore microfinance lender differently from an upper layer housing finance giant. Quantum work should too.",
    items: [
      { title: "Base layer NBFCs", body: "Base layer NBFCs usually run hosted software with little leverage over vendors. The framework's \"small\" profile recognises that by raising the weight on vendor control and external readiness. For them, the first win is a clean inventory and firm vendor commitments, not a big engineering project." },
      { title: "Middle layer NBFCs", body: "Middle layer NBFCs tend to have their own apps, a growing partner API estate and real signing volumes. They need the full QRA-S pass and hybrid remediation on customer channels and partner links." },
      { title: "Upper and top layer NBFCs", body: "Upper and top layer NBFCs look a lot like mid-sized banks: in-house platforms, HSMs, internal PKI, crores of records and decades of signed paper. They need everything, run in parallel." },
    ],
    outro: "PQC migration for NBFCs follows the same method at every layer. The budgets and timelines just look very different.",
  },
  hiddenCrypto: {
    title: "Where Quantum-Vulnerable Cryptography Hides in an NBFC",
    intro: "Ask for a crypto inventory and you'll often get a list of website certificates and the eSign provider's name. Real discovery goes much deeper. These are the corners we check first during PQC migration for NBFCs.",
    rows: [
      ["eSign and DSC workflows", "RSA signatures on agreements that must hold for 15 to 30 years", "PQC signing path plus re-signing of long-tenure live loans"],
      ["Signed PDF archives", "Years of stored agreements whose signatures will become forgeable", "Archive timestamping and re-signing strategy"],
      ["Partner API gateway", "LSPs, DSAs and co-lenders authenticate with RSA certificates", "Hybrid mTLS and a partner migration calendar"],
      ["Borrower app", "Certificate pinning compiled in; changes need a store release", "Pinning strategy that supports hybrid certificates"],
      ["Field agent apps", "Older Android phones on patchy networks struggle with big handshakes", "Device testing and lightweight hybrid configuration"],
      ["Hosted LMS and LOS", "Vendor hides its cryptography behind a SaaS contract", "CBOM request and Annexure B contract clauses"],
      ["Database and backup encryption", "RSA-wrapped data keys protecting borrower records", "Key re-wrapping with PQC keys in QuantumVault"],
      ["HSMs", "Firmware tuned for RSA and ECC; PQC may slow signing throughput", "Capacity testing and PQC key management"],
      ["Middle boxes", "WAFs and load balancers may drop larger hybrid handshakes", "Middle-box test plan before cutover"],
    ],
  },
  delivery: {
    title: "How SecureDApp Runs PQC Migration for NBFCs",
    intro: "The framework's loop (find, rank, fix, keep watching) works as well for a lender as for a bank. Here's what sits inside it.",
    modules: [
      ["Cryptographic discovery", "Machine-readable CBOM across apps, APIs, signing workflows, HSMs and vendors"],
      ["QRA-S scoring", "Quantum Risk Score, indicators (HNDL, TNFL) and Priority Category per system"],
      ["Signature risk register", "Every live agreement class mapped by tenure, signing method and forgery exposure"],
      ["Control-gap register", "Classically weak crypto flagged now, like SHA-1, short RSA keys or TLS 1.0"],
      ["Roadmap builder", "Board-ready plan tested against planning years 2029 and 2033"],
      ["Hybrid remediation", "ML-KEM plus classical key exchange, ML-DSA or SLH-DSA signatures"],
      ["Key management", "PQC key generation, storage and rotation in QuantumVault"],
      ["Partner and vendor governance", "Readiness tracker for LSPs, co-lenders and SaaS vendors, plus a clause pack"],
      ["Continuous rescoring", "Quarterly updates as systems, partners and threats change"],
    ],
    principles: [
      { title: "Discovery That Reads the Contracts Too", body: "Scanners cover apps, APIs and servers. We add the bit most tools skip: which agreements were signed how, by whom, and for how long they must stay valid. A five-year vehicle loan and a 25-year home loan carry very different forgery risk, even when they share the same signing API." },
      { title: "Scores Your Board Can Defend", body: "Every answer gets an evidence grade. When nobody can answer a question, the framework scores it at 100 until proof turns up. Systems nobody understands rise to the top of your plan, which is uncomfortable but correct." },
      { title: "Signatures First, Then Transport", body: "For most lenders, we move long-tenure signing to ML-DSA or SLH-DSA early, often ahead of the website. Then hybrid TLS rolls out across the borrower app, partner gateway and field apps. That order is where PQC migration for NBFCs differs most from a bank's." },
      { title: "Keys That Live Somewhere Safe", body: "New PQC keys go into QuantumVault, our enterprise HSM and key management platform. It generates, stores and rotates them on-prem or across clouds, next to your existing keys." },
      { title: "Evidence for RBI and Your Auditors", body: "We log every score, decision and change. Reports drop into your existing IT risk register and board pack, which fits neatly with what the July 2026 directions already expect." },
    ],
  },
  integration: {
    title: "Integration With Lending Platforms and Partner Ecosystems",
    intro: "If it fights your stack, it won't survive the first steering meeting. PQC migration for NBFCs has to plug into what you already run.",
    items: [
      { title: "Loan origination and management systems", body: "We map cryptography inside your LOS and LMS, hosted or in-house, and plan changes around the vendor's release calendar." },
      { title: "Signing and HSMs", body: "QuantumVault holds PQC signing keys next to classical ones, so you can switch agreement classes one at a time." },
      { title: "Partner APIs", body: "Hybrid mTLS and request signing for LSPs, DSAs, co-lending banks, Account Aggregators and bureaus, with an onboarding pack your partners can actually follow." },
      { title: "Borrower and field apps", body: "PQCSuite SDKs for web, Android and iOS add PQC-ready key exchange and signing, tested on the cheap phones your field staff really carry." },
    ],
  },
  performance: {
    title: "Performance and Security Notes for NBFC IT Teams",
    paragraphs: [
      "Sizes first. An ML-KEM-768 public key is 1,184 bytes. The X25519 key it often pairs with is 32. PQC signatures are bigger again. On a collections agent's budget phone, on a 4G signal that keeps dropping to edge, that difference shows up.",
      "The framework also warns about a quieter failure. A firewall or load balancer drops the larger hybrid handshake, the app falls back to classical crypto, the request goes through and nobody notices. Zero quantum protection. We test for that fallback on every path before cutover, and we won't sign off PQC migration for NBFCs without it.",
    ],
    deployment: "On-premise, private cloud or hybrid. Your keys stay under your control in every model.",
    buttonLabel: "Download the NBFC PQC Security Note",
  },
  roadmap: {
    title: "PQC Migration Roadmap for NBFCs Before 2029",
    intro: "A rough sketch of how PQC migration for NBFCs runs with us. A base layer lender might finish the first three steps in a few weeks. An upper layer HFC will run several in parallel.",
    steps: [
      { title: "Set Up Governance and Ownership", body: "We help draft the board-approved quantum policy and settle who owns it, inside the IT governance structure your cyber directions already require." },
      { title: "Build the CBOM and the Signature Register", body: "Systems and agreements together. Every key, certificate, API and signed document class, with tenure attached." },
      { title: "Score Every System With QRA-S", body: "We walk owners through the 18 parameters. Each system gets a score, its indicators and a Priority Category." },
      { title: "Turn Scores Into a Board-Ready Roadmap", body: "What moves by December 2027, 2028 and 2029, and what shifts if the planning year changes." },
      { title: "Remediate Signatures and Category I and II Systems", body: "Long-tenure signing usually goes first, then the borrower app and partner gateway." },
      { title: "Lock In Vendors and Partners, Then Keep Rescoring", body: "Readiness clauses go into every renewal and partner agreement. We rescore quarterly so the plan doesn't go stale." },
    ],
  },
  whyUs: {
    title: "Why NBFCs Choose SecureDApp for PQC Migration",
    intro: "Lots of tools list certificates. Very few approach PQC migration for NBFCs knowing that a lender's biggest quantum risk sits in its signed loan book.",
    columns: ["SecureDApp", "Discovery Tool Only", "Unplanned In-House Effort"],
    rows: [
      { capability: "Full CBOM across apps, APIs, HSMs and vendors", values: [true, "Partial", "Partial"] },
      { capability: "Signature register by agreement tenure", values: [true, false, "Rarely"] },
      { capability: "NITI Aayog QRA-S scoring with TNFL flags", values: [true, false, "Manual"] },
      { capability: "Partner and co-lending migration plan", values: [true, false, "Ad hoc"] },
      { capability: "Hybrid PQC remediation", values: [true, false, "Needs specialists"] },
      { capability: "PQC key management in an HSM platform", values: ["Yes (QuantumVault)", false, "Rarely"] },
      { capability: "Fallback testing on field devices", values: [true, false, "Often missed"] },
    ],
  },
  interactive: {
    title: "Check Your Loan Book's Forgery Exposure",
    intro: "Pick a loan product, set its typical tenure and signing method, and see when its signatures cross into the framework's forgery-exposure zone against the 2029 and 2033 planning years. It's a quick gut check before PQC migration for NBFCs starts properly.",
  },
  resources: {
    title: "PQC Resources for NBFCs",
    internal: [
      { label: "PQC Migration as a Service (parent page)", href: "/pqc-migration-as-a-service", internal: true },
      { label: "PQC Migration for Banks", href: "/pqc-migration-as-a-service/banking", internal: true },
      { label: "PQCSuite: post-quantum cryptography platform", href: "/post-quantum-cryptography-platform", internal: true },
      { label: "QuantumVault: enterprise HSM key management", href: "/enterprise-hsm-key-management-platform", internal: true },
      { label: "Blog: RBI Q-SAFE roadmap and the 2029 deadline", href: "https://blog.securedapp.io", internal: false },
    ],
    downloadLabel: "NBFC PQC Readiness Checklist (PDF, 33.2 MB)",
    official: [
      { label: "Reserve Bank of India: Q-SAFE Expert Committee Report" },
      { label: "Reserve Bank of India: NBFC Cybersecurity, Technology: Risk, Resilience and Assurance Framework Directions, 2026" },
      { label: "NITI Aayog: Quantum Risk Assessment Framework (December 2026)", href: "/assets/whitepaper/Check%20List.pdf" },
      { label: "CERT-In: Advisory CIAD-2026-0063" },
      { label: "NIST: FIPS 203 (ML-KEM)", href: "https://csrc.nist.gov/pubs/fips/203/final" },
      { label: "NIST: FIPS 204 (ML-DSA)", href: "https://csrc.nist.gov/pubs/fips/204/final" },
      { label: "NIST: FIPS 205 (SLH-DSA)", href: "https://csrc.nist.gov/pubs/fips/205/final" },
    ],
  },
  faqTitle: "Frequently Asked Questions About PQC Migration for NBFCs",
  faqsData,
  closing: {
    title: "Start PQC Migration for NBFCs Before Your Signatures Expire",
    body: "Every loan you disburse this year comes with a promise: this agreement is genuine, and it will stay that way until the last EMI clears. Quantum computing quietly puts an expiry date on that promise. India now has a scoring method, a regulator's roadmap and a target year. What most lenders still need is a team to turn that into real changes in an order the board will approve. That's what we do. Book an assessment and we'll show you your highest-exposure agreements within weeks, so your PQC migration for NBFCs starts this quarter.",
    primaryCta: "Book an NBFC Quantum Risk Assessment",
    secondaryCta: "Download the NBFC PQC Readiness Checklist",
  },
};
