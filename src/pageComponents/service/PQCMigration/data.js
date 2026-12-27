export const PQC_CHECKLIST_CONFIG = {
  title: "QRA Readiness Checklist & Framework",
  description:
    "Enter your details to unlock the NITI Aayog & DSCI Quantum Risk Assessment Framework PDF (December 2026, 116 pages).",
  downloadUrl: "/assets/whitepaper/Check%20List.pdf",
  downloadFileName: "NITI-Aayog-DSCI-QRA-Framework-Dec-2026.pdf",
  downloadSizeLabel: "PDF, 33.2 MB, 116 pages",
};

export const heroBadges = [
  "NITI Aayog QRA-S Aligned",
  "NIST FIPS 203 / 204 / 205",
  "Hybrid Classical + PQC",
  "Built for RBI, SEBI, IRDAI and PFRDA Regulated Entities",
];

export const riskRegisterBars = [
  {
    id: "cat-1",
    label: "Category I",
    sublabel: "Immediate action",
    range: "78.0 – 100",
    widthPercent: 92,
    barClass: "bg-red-500",
    pillClass: "bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30",
  },
  {
    id: "cat-2",
    label: "Category II",
    sublabel: "Planned action",
    range: "45.0 – 77.9",
    widthPercent: 68,
    barClass: "bg-orange-500",
    pillClass: "bg-orange-500/15 text-orange-600 dark:text-orange-400 border-orange-500/30",
  },
  {
    id: "cat-3",
    label: "Category III",
    sublabel: "Lifecycle remediation",
    range: "20.0 – 44.9",
    widthPercent: 38,
    barClass: "bg-amber-500",
    pillClass: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  },
  {
    id: "cat-4",
    label: "Category IV",
    sublabel: "Monitoring",
    range: "< 20.0",
    widthPercent: 18,
    barClass: "bg-tertiary",
    pillClass: "bg-tertiary/15 text-emerald-700 dark:text-tertiary border-tertiary/30",
  },
];

export const riskRegisterRows = [
  {
    system: "Retail Net Banking",
    score: 84.2,
    category: "Category I",
    barClass: "bg-red-500",
    scoreClass: "text-red-600 dark:text-red-400",
  },
  {
    system: "Partner API Gateway",
    score: 71.5,
    category: "Category II",
    barClass: "bg-orange-500",
    scoreClass: "text-orange-600 dark:text-orange-400",
  },
  {
    system: "Internal MIS",
    score: 13.0,
    category: "Category IV",
    barClass: "bg-tertiary",
    scoreClass: "text-emerald-700 dark:text-tertiary",
  },
];

export const riskRegisterTags = ["CBOM Ready", "Hybrid TLS", "Planning Year 2029"];

export const urgencyPoints = [
  {
    tag: "HARVEST NOW, DECRYPT LATER",
    title: "Your data is being stolen now, to be read later",
    body: "Nobody needs a quantum computer today to hurt you with one tomorrow. They copy your encrypted traffic and sit on it. KYC documents, loan files and account histories still matter ten years from now. If they were intercepted this morning, they're already exposed. You just won't find out until later.",
  },
  {
    tag: "NATIONAL ROADMAP",
    title: "India has established national quantum-resilience targets",
    body: "The national roadmap, Quantum-Safe Ecosystem in India, outlines quantum-resilience targets for Critical Information Infrastructure by 2029 and enterprise-wide adoption by 2033. The NITI Aayog Quantum Risk Assessment Framework adopts 2029 as a planning reference for assessing quantum risk in the financial sector. These targets highlight the importance of starting PQC migration planning early.",
  },
  {
    tag: "DSCI GUIDANCE",
    title: "And 2029 might be generous",
    body: "Near the end of the framework, DSCI says something worth reading twice. Advances in AI are speeding up attacks on the maths behind public-key cryptography, and quantum hardware isn't keeping pace with that. Their advice: treat your Category I and II systems with more urgency than 2029 alone would suggest. Build things so a broken algorithm can be swapped out in weeks rather than years.",
  },
];

export const challenges = [
  {
    number: "01",
    title: "You can't see most of your cryptography",
    body: "Ask a typical bank for its cryptographic inventory and you'll get a certificate list, maybe a spreadsheet. The framework committee found that real discovery turns up several times more dependencies than existing records show.",
  },
  {
    number: "02",
    title: "Someone else holds the fix",
    body: "Your core banking, card switch and HSMs probably come from vendors. If they haven't published a dated roadmap for quantum resilience, your timeline is really theirs.",
  },
  {
    number: "03",
    title: "Some keys live in hardware",
    body: "Debit cards, ATMs, POS terminals and HSMs keep keys in hardware. You can't patch those. You replace them, usually on a refresh cycle you planned years ago.",
  },
  {
    number: "04",
    title: "Everything is connected to everything",
    body: "A shared PKI or an API gateway might serve forty applications. Upgrade it carelessly and payments stop. Order matters a lot more than people expect.",
  },
  {
    number: "05",
    title: "Your board wants numbers, not opinions",
    body: '"We think net banking is most exposed" won\'t get a budget approved. A score that two assessors would independently arrive at will.',
  },
];

export const qraFactors = [
  {
    group: "REVEAL",
    weight: "40%",
    factor: "Exposure",
    question: "How exposed is it?",
    body: "Route, endurance, value, existing exposure, application of cryptography and lead time. Put simply: does the traffic cross the internet, and how long must the data stay secret?",
  },
  {
    group: "CHANGE",
    weight: "20%",
    factor: "Remediation",
    question: "How hard is it to fix?",
    body: "Control of the fix, hardware and key material, agility, network of dependents, governance of change and external readiness. Who makes the change, and how painful is it?",
  },
  {
    group: "DAMAGE",
    weight: "40%",
    factor: "Severity",
    question: "What happens if it breaks?",
    body: "Data and customers, amount at risk, market and systemic role, accountability, going concern and enforceability. The fallout, basically.",
  },
];

export const priorityCategories = [
  {
    category: "Category I: Immediate action",
    range: "78.0 to 100",
    indication: "Start a quantum resiliency programme within the current quarter",
    dotClass: "bg-red-500",
    badgeClass: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/30",
  },
  {
    category: "Category II: Planned action",
    range: "45.0 to 77.9",
    indication: "Build quantum resilience in the next annual plan",
    dotClass: "bg-orange-500",
    badgeClass: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/30",
  },
  {
    category: "Category III: Lifecycle remediation",
    range: "20.0 to 44.9",
    indication: "Apply your crypto-agility standard at the next scheduled upgrade",
    dotClass: "bg-amber-500",
    badgeClass: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30",
  },
  {
    category: "Category IV: Monitoring",
    range: "Below 20.0",
    indication: "Record and reassess annually or on any change",
    dotClass: "bg-tertiary",
    badgeClass: "bg-tertiary/10 text-emerald-700 dark:text-tertiary border-tertiary/30",
  },
];

export const processSteps = [
  {
    step: "Step 1",
    title: "Build your cryptographic inventory and CBOM",
    paragraphs: [
      "We go through every assessment unit: applications, shared cryptographic services, load balancers, data-centre links. For each one we record what public-key cryptography is doing there and what depends on it. The result is a Cryptography Bill of Materials (CBOM) that lists algorithms, keys, certificates, libraries and protocols.",
      "We usually find a few things on day one that are already weak by today's standards, like RSA keys under 2048 bits, SHA-1 signatures, or TLS 1.0 and 1.1 still switched on somewhere. Those go straight to your cyber risk team as control gaps. They shouldn't wait for the quantum programme.",
    ],
  },
  {
    step: "Step 2",
    title: "Score every system with QRA-S",
    paragraphs: [
      "We sit down with your application, business and vendor owners and work through the 18 parameters. Every answer gets graded on how good the evidence is. The framework is strict about this, and we think that's right. If an owner can't answer, the parameter scores 100 until evidence turns up. An unsupported estimate (Grade C) is raised by 20 points, up to a maximum of 100. So when you don't know something, the system moves up the list. Nothing risky stays hidden in a gap.",
    ],
  },
  {
    step: "Step 3",
    title: "Turn scores into a PQC migration roadmap",
    paragraphs: [
      "Scores become Priority Categories. We test the ranking against both planning years, 2029 and 2033, so you can see what changes if the threat moves. The roadmap feeds your existing risk register and board reports. You don't need a new committee or another reporting line.",
    ],
  },
  {
    step: "Step 4",
    title: "Remediate with hybrid cryptography",
    paragraphs: [
      "Category I and II systems move to NIST's standardised algorithms. That's ML-KEM (FIPS 203) for key establishment, and ML-DSA (FIPS 204) or SLH-DSA (FIPS 205) for signatures. We run them in hybrid mode alongside classical algorithms, so a counterparty who hasn't upgraded yet can still connect. Before anything reaches production, we test latency. Post-quantum keys and signatures are bigger, and a payment switch notices every millisecond.",
    ],
  },
  {
    step: "Step 5",
    title: "Put vendor commitments in writing",
    paragraphs: [
      "Every new contract or renewal is a chance to fix the vendor problem. We help procurement add the framework's Annexure B clauses: a CBOM with every major release, a dated quantum-resilience roadmap, crypto-agility service levels, the right to verify, key custody disclosure, compromise notification and certification status, end-of-life notification, interoperability testing and continued support commitments. Vendors who can't commit become a known risk in your PQC migration, not a surprise.",
    ],
  },
  {
    step: "Step 6",
    title: "Keep your PQC migration agile",
    paragraphs: [
      "The assessment isn't a one-off report. We rescore when systems change, vendors ship releases or threat estimates move. Algorithms are set through configuration, not hard-coded. The goal, in line with DSCI's advice, is to swap a weakened algorithm in weeks rather than years.",
    ],
  },
];

export const deliverables = [
  "A full cryptographic inventory and machine-readable CBOM",
  "A QRA-S score and Priority Category for every system we assess",
  "A control-gap register for classically weak cryptography",
  "A board-ready PQC migration roadmap mapped to 2029 and 2033",
  "Hybrid post-quantum remediation for your highest-priority systems",
  "A vendor readiness tracker and an Annexure B clause pack for procurement",
  "Quarterly rescoring and crypto-agility reporting",
];

export const products = [
  {
    name: "PQCSuite",
    href: "/post-quantum-cryptography-platform",
    badge: "PQC Platform",
    description:
      "Most of the PQC migration work runs on SecureDApp's PQCSuite. It includes a PQC API service, SDKs for web, mobile, server and device workloads, PQC-ready signing and PKI workflows, and hybrid VPN tunnels that combine post-quantum and classical ciphers at the edge.",
    cta: "Explore PQCSuite",
  },
  {
    name: "QuantumVault",
    href: "/enterprise-hsm-key-management-platform",
    badge: "Enterprise HSM & KMS",
    description:
      "New keys need somewhere safe to live. QuantumVault, our enterprise HSM key management platform, handles key generation, storage, rotation and lifecycle across on-prem and multi-cloud environments.",
    cta: "Explore QuantumVault",
  },
];

export const sectors = [
  {
    title: "Banks of every size",
    body: "Commercial, cooperative, regional rural, small finance and payments banks. The biggest risks usually sit in net banking, hosted cores and the card estate. Smaller banks may face additional vendor dependencies, making vendor readiness an important consideration when planning PQC migration.",
  },
  {
    title: "Capital markets and market infrastructure",
    body: "Exchanges, clearing corporations, depositories and brokers. When one fails, others follow, so systemic role weighs heavily in the score.",
  },
  {
    title: "Insurers, NBFCs and housing finance companies",
    body: "Policies and loan agreements stay valid for decades, and so do their signatures. A PQC migration here protects documents you'll still be enforcing in 2040.",
  },
  {
    title: "Payment system operators and fintechs",
    body: "Partner API gateways and internet-facing delivery controllers carry huge volumes. They're often where a PQC migration gets its earliest wins.",
  },
];

export const comparisonColumns = [
  "SecureDApp PQC Migration as a Service",
  "In-House Programme",
  "Discovery Tool Only",
];

export const comparisonRows = [
  { capability: "Cryptographic inventory and CBOM", values: [true, "Partial", true] },
  { capability: "NITI Aayog QRA-S scoring", values: [true, "Manual effort", false] },
  { capability: "Board-ready prioritised roadmap", values: [true, "Depends on team", false] },
  { capability: "Hybrid PQC remediation", values: [true, "Needs specialists", false] },
  { capability: "Vendor and contract governance", values: [true, "Ad hoc", false] },
  { capability: "Continuous rescoring and crypto-agility", values: [true, "Rarely sustained", "Partial"] },
];

export const triggers = [
  "Your regulator has asked about quantum risk, or you expect it to",
  "You keep customer or transaction data that must stay private beyond 2029",
  "Your core banking, card or HSM systems come from vendors",
  "You're signing contracts that run past the planning year",
  'Someone on your board has asked, "Are we quantum-ready?" and nobody had a clear answer',
];

export const engagementModels = [
  {
    name: "Quantum Risk Sprint",
    popular: false,
    description:
      "Best if you're just starting. We build your cryptographic inventory, score your critical systems with QRA-S, and hand over a prioritised roadmap.",
    cta: "Get Started",
  },
  {
    name: "Migration Programme",
    popular: true,
    badge: "Most Popular",
    description:
      "Best if you're ready to act. Everything in the Sprint, plus hybrid remediation of your Category I and II systems and vendor governance.",
    cta: "Get Started",
  },
  {
    name: "Managed Crypto-Agility",
    popular: false,
    description:
      "Best for large or systemic institutions. Migration across your whole estate, continuous rescoring, readiness for the upcoming QRA-C level, and ongoing crypto-agility operations.",
    cta: "Get a Custom Quote",
  },
];

export const faqsData = [
  {
    question: "What is PQC migration as a service?",
    answer:
      "It's a managed engagement where a specialist team handles your whole move to post-quantum cryptography, from inventory and risk scoring to hybrid deployment and crypto-agility. At SecureDApp, every step follows the NITI Aayog Quantum Risk Assessment Framework.",
  },
  {
    question: "What is the NITI Aayog Quantum Risk Assessment Framework?",
    answer:
      "It's a national method for ranking systems by quantum risk. NITI Aayog published it in December 2026, with DSCI as knowledge partner. The first level, QRA-S, scores each application on 18 parameters to produce a Quantum Risk Score on a scale of 1 to 100 and place it in one of four Priority Categories. A more detailed level, QRA-C, is due later for the highest-risk systems.",
  },
  {
    question: "Is the Quantum Risk Assessment Framework mandatory for Indian banks?",
    answer:
      "Not on its own. It's a way to set priorities, and it doesn't create any regulatory obligation or completion date. NITI Aayog has stated its intention to share the framework with RBI, SEBI and TRAI for use by their regulated entities. Financial institutions should monitor applicable directions and guidance issued by their respective sector regulators regarding quantum resilience and post-quantum cryptography migration. Where a regulator issues such directions, they take precedence.",
  },
  {
    question: "Why does post-quantum cryptography migration start with a cryptographic inventory?",
    answer:
      "You can't migrate what you can't find. A cryptographic inventory shows every algorithm, key, certificate and protocol in use, and which systems rely on them. Without one, the framework scores your unknowns at the worst case, which leaves your list of urgent systems longer than it needs to be.",
  },
  {
    question: "How long does a PQC migration take?",
    answer:
      "For most institutions, the full PQC migration takes several years. The financial sector is planning around 2029, and enterprise-wide adoption is targeted for 2033. The first useful output comes much sooner, though. Because QRA-S starts from information you already hold, you get a ranked list early and then refine it.",
  },
  {
    question: "Can we adopt post-quantum cryptography without replacing our existing systems?",
    answer:
      "Mostly, yes. Hybrid modes run classical and post-quantum algorithms together, so partners who haven't upgraded can still connect. The exception is keys locked in hardware, like cards, terminals and older HSMs. We plan those around your existing refresh cycles.",
  },
];

export const pqcMigrationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://securedapp.io/pqc-migration-as-a-service#webpage",
      url: "https://securedapp.io/pqc-migration-as-a-service",
      name: "PQC Migration as a Service | NITI Aayog QRA-S Aligned | SecureDApp",
      description:
        "End-to-end post-quantum cryptography migration for Indian banks and regulated entities. CBOM discovery, NITI Aayog QRA-S scoring, hybrid NIST FIPS 203/204/205 remediation, and ongoing crypto-agility.",
      inLanguage: "en-IN",
      breadcrumb: {
        "@id": "https://securedapp.io/pqc-migration-as-a-service#bc",
      },
      dateModified: "2026-12-26",
    },
    {
      "@type": "Service",
      name: "PQC Migration as a Service",
      serviceType: "Post-Quantum Cryptography Migration",
      url: "https://securedapp.io/pqc-migration-as-a-service",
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
        name: "RBI, SEBI, IRDAI and PFRDA Regulated Entities",
      },
      description:
        "Managed post-quantum cryptography migration covering cryptographic inventory (CBOM), NITI Aayog QRA-S risk scoring, roadmap design, hybrid NIST FIPS 203/204/205 remediation, vendor Annexure B clauses, and crypto-agility operations.",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://securedapp.io/pqc-migration-as-a-service#bc",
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
  title: "PQC Migration as a Service | NITI Aayog QRA-S Aligned | SecureDApp",
  desc: "End-to-end post-quantum cryptography migration aligned with the NITI Aayog Quantum Risk Assessment Framework. Build your CBOM, score systems with QRA-S, and deploy hybrid NIST FIPS 203/204/205 controls.",
  keywords:
    "PQC migration as a service, post-quantum cryptography migration India, NITI Aayog Quantum Risk Assessment Framework, QRA-S, CBOM, NIST FIPS 203, FIPS 204, FIPS 205, ML-KEM, ML-DSA, RBI quantum resilience, crypto-agility",
  url: "https://securedapp.io/pqc-migration-as-a-service",
  image: "/assets/images/ProductPages/ss/hero.webp",
  ogType: "website",
  customSchema: pqcMigrationSchema,
};
