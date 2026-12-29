// Set downloadUrl when the Data Encryption Checklist PDF is uploaded to public/assets/whitepaper/.
export const EAAS_CHECKLIST_CONFIG = {
  title: "Data Encryption Checklist",
  description:
    "Enter your details and our security team will send you the Data Encryption Checklist.",
  downloadUrl: null,
  downloadFileName: "data-encryption-checklist.pdf",
  downloadSizeLabel: "",
};

export const heroBadges = [
  "HSM-Backed Keys",
  "Keys Stay in India",
  "REST API and SDKs",
  "Quantum-Safe Option",
  "Built for RBI, SEBI and DPDP Requirements",
];

export const heroKeyCards = [
  {
    name: "customer-pii-v4",
    status: "Active",
    meta: "Field-level · AES-256-GCM",
    tone: "active",
  },
  {
    name: "kyc-docs-v2",
    status: "Rotating",
    meta: "Envelope key · Zero-downtime",
    tone: "rotating",
  },
  {
    name: "card-vault-v7",
    status: "Active",
    meta: "Format-preserving token vault",
    tone: "active",
  },
];

export const whyNowReasons = [
  {
    title: "Attackers walk in through the front door",
    body: "Disk encryption protects a stolen hard drive. It does very little when someone logs in with valid database credentials, because the database decrypts everything for them. That's how most data leaks actually happen. Application-level encryption keeps sensitive fields scrambled until a permitted service asks for them, so stolen credentials only get an attacker ciphertext.",
  },
  {
    title: "Regulators now ask how, not whether",
    body: "RBI has barred merchants and payment aggregators from storing actual card data, which pushed the whole payments industry towards tokenization. SEBI's cybersecurity framework expects regulated entities to protect data and keys with strong controls. CERT-In's 2022 directions require logs to be kept within India for 180 days. The DPDP Rules also list encryption among the reasonable security safeguards for personal data.",
  },
  {
    title: "Engineering time is expensive",
    body: "Building key storage, rotation, access policies and audit logs in-house takes months of senior engineering time. Then someone has to maintain it, patch it and explain it to every new auditor. When that person leaves, the knowledge often leaves with them. Most teams would rather spend that time shipping product, and encryption as a service lets them do exactly that.",
  },
];

export const challenges = [
  {
    number: "01",
    title: "Keys end up in strange places",
    body: "We've found keys in environment files, Git history, CI variables and, once, a Slack thread. A key stored next to the data it guards isn't guarding much.",
  },
  {
    number: "02",
    title: "Every team does it differently",
    body: "One service uses AES-GCM properly. Another copied an outdated mode from an old blog post. A third skipped encryption because the sprint ran out. Auditors spot this fast.",
  },
  {
    number: "03",
    title: "Rotation keeps getting postponed",
    body: "Rotating a key by hand means re-encrypting records, updating configs and hoping nothing breaks at 2 a.m. So it quietly slides to next quarter, every quarter.",
  },
  {
    number: "04",
    title: "Nobody can say who decrypted what",
    body: "When an auditor or regulator asks for evidence, you need a record of every decryption: which service, which key, what time. Homegrown setups rarely keep one.",
  },
  {
    number: "05",
    title: "Data localisation is hard to prove",
    body: "Some cloud key services replicate or manage keys in ways that are difficult to explain to an Indian regulator. Knowing exactly where your keys live, and being able to show it on paper, is part of the job.",
  },
];

export const workflowSteps = [
  {
    step: "Step 1",
    title: "Map your sensitive data",
    body: "We sit down with your engineering and risk teams and list what needs protecting. Usually that's Aadhaar numbers, PAN, phone numbers, bank details, KYC scans, health records and card data. Each field gets a method: encryption, tokenization or masking.",
  },
  {
    step: "Step 2",
    title: "Create keys and policies",
    bodyPrefix:
      "We set up a dedicated key for each data class, such as customer-pii or kyc-docs. Policies decide which services can encrypt, which can decrypt and which only ever see masked values. Keys are generated and stored on HSM-backed infrastructure through ",
    linkText: "QuantumVault",
    linkHref: "/enterprise-hsm-key-management-platform",
    bodySuffix: ".",
  },
  {
    step: "Step 3",
    title: "Connect the encryption API",
    body: "Your developers call a REST endpoint or use our SDK. They pass a value and a key name and receive ciphertext. Decryption works the same way in reverse, and only for services the policy allows. Most teams protect their first field within a day.",
  },
  {
    step: "Step 4",
    title: "Rotate without downtime",
    body: "Every key is versioned. New data uses the latest version, and older ciphertext still decrypts with its original one. Old records can be rewrapped in the background, so rotation becomes a schedule instead of a project.",
  },
  {
    step: "Step 5",
    title: "Log every call",
    body: "Each encrypt and decrypt request is recorded with the caller, key, time and result. Logs stream to your SIEM and are retained for as long as your regulator expects.",
  },
];

export const capabilities = [
  {
    title: "Application and field-level encryption",
    body: "Encrypt single columns, JSON fields or whole files before they reach your database or object storage. Even someone with full database access only sees ciphertext.",
  },
  {
    title: "Tokenization as a service",
    body: "Swap card numbers, account numbers or Aadhaar numbers for tokens that keep the original format. Your systems keep running, and the real values stay in a protected vault.",
  },
  {
    title: "Data masking",
    body: "Support agents see XXXX-XXXX-4417, not the full number. Masking rules live in policy instead of being scattered through front-end code.",
  },
  {
    title: "Envelope encryption for large files",
    body: "For KYC scans, statements and backups, we create data keys on demand and wrap them with your master key. Large files stay quick to encrypt.",
  },
  {
    title: "Bring your own key (BYOK) and hold your own key (HYOK)",
    body: "Already have keys or an HSM? Bring them along. For your most sensitive workloads, master keys can stay entirely on your premises while you still use our API.",
  },
  {
    title: "Central encryption key management service",
    body: "Key generation, storage, rotation, expiry and revocation all happen in one console, with role-based access and approval steps for risky actions.",
  },
];

export const differentiators = [
  {
    title: "Built around Indian requirements",
    body: "Key classes, log retention and data residency are set up for what Indian regulators actually ask, from RBI card rules to CERT-In log storage. We didn't add India as an afterthought.",
  },
  {
    title: "An API your developers will like",
    body: "A good encryption API should take an afternoon to learn. Ours has plain endpoints, readable errors and SDKs for the languages your team already writes. If your engineers find it painful, we treat that as our bug.",
  },
  {
    title: "Real hardware behind the keys",
    body: "The keys behind our encryption as a service sit on HSM-backed infrastructure, not in a database table with a strong password. That difference decides whether a breach leaks ciphertext or everything.",
  },
  {
    title: "Ready for life after RSA",
    body: "Quantum-safe modes are already part of the platform. When your board asks about post-quantum risk, you won't need a second vendor.",
  },
  {
    title: "Engineers you can actually reach",
    body: "You work with people who understand cryptography and Indian regulation. No faceless ticket queue.",
  },
];

export const deliverables = [
  "A sensitive data map showing every protected field and its method",
  "Dedicated keys and access policies for each data class",
  "Encryption API access, SDKs and hands-on integration support",
  "Tokenization and masking rules for card, Aadhaar and account data",
  "Versioned keys with scheduled, zero-downtime rotation",
  "Complete audit logs streamed to your SIEM",
  "An evidence pack your auditors and board can review",
];

export const complianceRows = [
  {
    requirement: "RBI card-on-file rules",
    asksFor: "No storage of actual card data by merchants and aggregators",
    howWeHelp: "Format-preserving tokenization and vaulting",
  },
  {
    requirement: "SEBI CSCRF",
    asksFor: "Strong data protection and key controls",
    howWeHelp: "HSM-backed keys, separation of duties, rotation",
  },
  {
    requirement: "CERT-In 2022 directions",
    asksFor: "Logs kept within India for 180 days",
    howWeHelp: "Key usage logs stored in India, exportable to your SIEM",
  },
  {
    requirement: "Aadhaar Data Vault (UIDAI)",
    asksFor: "Encrypted Aadhaar storage with HSM-protected keys",
    howWeHelp: "Dedicated Aadhaar key class and tokenized references",
  },
  {
    requirement: "DPDP Rules",
    asksFor: "Reasonable security safeguards for personal data",
    howWeHelp: "Encryption, masking, tokenization and access logs",
  },
];

export const sectors = [
  {
    title: "Banks, NBFCs and fintechs",
    body: "KYC files, account data and card details are the obvious targets. Tokenization keeps payments flowing while the real values stay locked away.",
  },
  {
    title: "Insurers and healthtech platforms",
    body: "Policy documents and health records stay sensitive for decades. Field-level encryption limits how much any single breach can expose.",
  },
  {
    title: "SaaS and consumer apps",
    body: "If you store data for lakhs of users, enterprise customers will ask how you protect it. An encryption API lets a small team give a strong answer.",
  },
  {
    title: "Web3 and digital asset platforms",
    body: "Exchanges and wallet providers handle KYC data next to private keys. We help keep the two apart, and protect both.",
  },
];

export const comparisonColumns = [
  "SecureDApp Encryption as a Service",
  "DIY Encryption Libraries",
  "Cloud-Native KMS Only",
];

export const comparisonRows = [
  { capability: "Application-level encryption API", values: [true, "Build it yourself", "Partial"] },
  { capability: "Tokenization and masking", values: [true, false, false] },
  { capability: "HSM-backed keys", values: [true, false, "Depends on tier"] },
  { capability: "Keys provably in India", values: [true, "Depends", "Depends on setup"] },
  { capability: "One audit trail across clouds", values: [true, false, "Per cloud"] },
  { capability: "Quantum-safe option", values: [true, false, "Limited"] },
  { capability: "Managed rotation and policies", values: [true, "Manual", "Partial"] },
];

export const triggers = [
  "Aadhaar, PAN, bank or health data sits in plain database columns",
  "Encryption keys live in config files or environment variables",
  "Different teams encrypt data differently, or not at all",
  "Nobody can tell you who decrypted a customer record last month",
  "An enterprise client or auditor has asked about key management and the answer was vague",
];

export const engagementModels = [
  {
    name: "Starter",
    popular: false,
    description:
      "Best for startups and single products. Encryption API, SDKs, managed keys and audit logs for your core data fields.",
    cta: "Get Started",
  },
  {
    name: "Professional",
    popular: true,
    badge: "Most Popular",
    description:
      "Best for growing regulated businesses. Everything in Starter, plus tokenization, masking, BYOK and SIEM integration.",
    cta: "Get Started",
  },
  {
    name: "Enterprise",
    popular: false,
    description:
      "Best for banks and large platforms. Dedicated HSM capacity, HYOK, on-premises or hybrid deployment, quantum-safe modes and a named security team.",
    cta: "Get a Custom Quote",
  },
];

export const faqsData = [
  {
    question: "What is encryption as a service?",
    answer:
      "It's a managed way to encrypt data. Your applications call an API to encrypt and decrypt, and a specialist provider stores and manages the keys. You get strong cryptography, rotation and audit logs without building the key infrastructure yourself.",
  },
  {
    question: "How is encryption as a service different from a KMS?",
    answer:
      "A key management service mainly stores and controls keys. Encryption as a service adds the layer developers actually use: an API for field-level encryption, tokenization, masking and policies. Our service includes key management, so you get both.",
  },
  {
    question: "Where are the encryption keys stored?",
    answer:
      "Keys are generated and stored on HSM-backed infrastructure and can stay entirely within India. Enterprise customers can also keep master keys on their own premises through HYOK.",
  },
  {
    question: "Does encryption as a service help with the DPDP Act?",
    answer:
      "It helps with the security side. The DPDP Rules list encryption, masking and tokenization among reasonable security safeguards, and our service covers those controls. The rest of the Act, such as consent and breach reporting, needs separate processes.",
  },
  {
    question: "Will encryption slow down our application?",
    answer:
      "For most workloads, each call adds a few milliseconds. Envelope encryption keeps large files fast, and caching helps high-volume services. We test latency with you before anything goes live.",
  },
  {
    question: "Is SecureDApp's encryption quantum-safe?",
    answer:
      "It can be. Hybrid modes pair classical algorithms with NIST post-quantum standards such as ML-KEM, so data encrypted today holds up against future quantum attacks.",
  },
  {
    question: "How long does it take to set up encryption as a service?",
    answer:
      "Your first protected field can go live within days. A full rollout across several applications usually takes a few weeks, depending on how many systems touch sensitive data.",
  },
  {
    question: "Can we use it with AWS, Azure or Google Cloud?",
    answer:
      "Yes. The API behaves the same wherever your apps run, including multiple clouds and on-premises servers. You get one key policy and one audit trail instead of separate setups per cloud.",
  },
  {
    question: "What happens to our data if we stop using the service?",
    answer:
      "Your data stays in your own databases and storage. Before you leave, we help you decrypt it or re-encrypt it under keys you control, so you're never locked in.",
  },
];

export const eaasSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://securedapp.io/encryption-as-a-service#webpage",
      url: "https://securedapp.io/encryption-as-a-service",
      name: "Encryption as a Service (EaaS) in India | HSM-Backed & Quantum-Safe | SecureDApp",
      description:
        "One API for field-level encryption, tokenization, masking and HSM-backed key rotation. Keys stay in India with optional ML-KEM post-quantum hybrid mode.",
      inLanguage: "en-IN",
      breadcrumb: {
        "@id": "https://securedapp.io/encryption-as-a-service#bc",
      },
      dateModified: "2026-12-26",
    },
    {
      "@type": "Service",
      name: "Encryption as a Service",
      serviceType: "Managed Encryption and Key Management",
      url: "https://securedapp.io/encryption-as-a-service",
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
        name: "Banks, NBFCs, Fintechs, Insurers, Healthtech and SaaS in India",
      },
      description:
        "Managed encryption as a service providing application and field-level encryption APIs, tokenization, masking, envelope encryption, BYOK/HYOK, SIEM audit logs, and optional ML-KEM hybrid quantum-safe protection.",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://securedapp.io/encryption-as-a-service#bc",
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
          name: "Encryption as a Service",
          item: "https://securedapp.io/encryption-as-a-service",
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
  title: "Encryption as a Service (EaaS) in India | HSM-Backed & Quantum-Safe | SecureDApp",
  desc: "One API for field-level encryption, tokenization, masking and managed key rotation. HSM-backed keys stay in India, built for RBI, SEBI, CERT-In, UIDAI and DPDP requirements.",
  keywords:
    "encryption as a service India, EaaS, field-level encryption API, tokenization as a service, data masking, HSM key management India, BYOK, HYOK, DPDP encryption, RBI card tokenization, ML-KEM hybrid encryption",
  url: "https://securedapp.io/encryption-as-a-service",
  image: "/assets/images/ProductPages/ss/hero.webp",
  ogType: "website",
  customSchema: eaasSchema,
};
