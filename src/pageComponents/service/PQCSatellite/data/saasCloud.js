const BASE_URL = "https://securedapp.io/pqc-migration-as-a-service/saas-cloud";

const checklistConfig = {
  title: "Vendor PQC Readiness Kit & QRA Framework",
  description:
    "Enter your details to download the uploaded NITI Aayog & DSCI Quantum Risk Assessment Framework PDF (December 2026, 116 pages, including Annexure B).",
  downloadUrl: "/assets/whitepaper/Check%20List.pdf",
  downloadFileName: "NITI-Aayog-DSCI-QRA-Framework-Dec-2026.pdf",
  downloadSizeLabel: "PDF, 33.2 MB, 116 pages",
};

const securityNoteConfig = {
  title: "SaaS PQC Security Note",
  description:
    "Enter your work email and our platform security team will send the SaaS PQC Security Note covering multi-tenant egress overhead, silent-fallback testing, and MeitY-empanelled cloud deployment.",
  downloadUrl: null,
  downloadFileName: "saas-pqc-security-note.pdf",
  downloadSizeLabel: "Email delivery",
};

const faqsData = [
  {
    question: "What is PQC migration for SaaS?",
    answer:
      "It's moving a software or cloud provider's platform off RSA and elliptic curve cryptography and onto NIST's post-quantum algorithms, then giving customers evidence they can verify. It covers edges, APIs, SSO, token and update signing, key management, agents and SDKs, plus a CBOM and a dated roadmap.",
  },
  {
    question: "We're not regulated by RBI or IRDAI. Why should we care?",
    answer:
      "Because your customers are. The NITI Aayog framework tells financial institutions to grade every vendor's quantum readiness, and it raises their risk score when vendors lag. RBI's Q-SAFE report and IRDAI's 2026 guidelines both push vendor oversight. Your deadlines will arrive through contracts and renewals.",
  },
  {
    question: "What are vendor readiness stages?",
    answer:
      "The framework grades vendors from stage 0 (no statement) through stage 1 (intent without dates), stage 2 (dated roadmap), stage 3 (hybrid or PQC support in a current release) and stage 4 (on by default). A stage the customer can't verify counts as stage 1.",
  },
  {
    question: "What's in Annexure B?",
    answer:
      "Ten contract clauses for vendors and partners: cryptographic inventory, dated roadmap, crypto-agility service level, right to verify, key custody and revocation, compromise notification, certification, end of life, interoperability testing and continued support. PQC migration for SaaS works best when you build answers for all ten at once.",
  },
  {
    question: "Our cloud provider already supports hybrid TLS. Are we done?",
    answer:
      "Probably not. Hybrid key exchange at the edge is a great start to PQC migration for SaaS, but SAML and OIDC signing, JWTs, update signing, BYOK import, agents, SDKs and private tunnels usually still rely on RSA or ECC. You also need to prove it to customers.",
  },
  {
    question: "Will PQC slow down our platform?",
    answer:
      "For most API traffic the impact is small. At multi-tenant scale, larger handshakes and signatures add load and egress cost, so careful PQC migration for SaaS means benchmarking your busiest paths and rolling out hybrid gradually.",
  },
  {
    question: "How long does PQC migration for SaaS take?",
    answer:
      "A startup can publish a CBOM and roadmap within weeks and reach stage 3 within months. A large platform with SSO, agents and BYOK may take a year or two to reach stage 4. A customer-ready evidence pack usually arrives within the first month.",
  },
  {
    question: "How does QuantumVault support PQC migration for SaaS?",
    answer:
      "QuantumVault is our enterprise HSM and key management platform. It generates, stores and rotates PQC keys for signing, token issuance and data protection across clouds and on-prem, alongside your existing keys, and supports customer-managed key models with a full audit trail.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${BASE_URL}#webpage`,
      url: BASE_URL,
      name: "PQC Migration for SaaS and Cloud Providers | SecureDApp",
      description:
        "PQC migration for SaaS and cloud providers. Reach vendor readiness stage 3, answer BFSI clauses with a CBOM, and ship hybrid PQC across APIs, SSO and keys.",
      inLanguage: "en-IN",
      breadcrumb: { "@id": `${BASE_URL}#bc` },
      dateModified: "2026-12-26",
    },
    {
      "@type": "Service",
      name: "PQC Migration for SaaS and Cloud Providers",
      serviceType: "Post-Quantum Cryptography Migration for Software and Cloud Vendors",
      url: BASE_URL,
      provider: {
        "@type": "Organization",
        name: "SecureDApp",
        legalName: "Vettedcode Technologies India Pvt. Ltd.",
        url: "https://securedapp.io",
      },
      areaServed: { "@type": "Country", name: "India" },
      audience: { "@type": "BusinessAudience", name: "SaaS Companies, Core Banking Vendors, Cloud and API Providers" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${BASE_URL}#bc`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://securedapp.io/" },
        { "@type": "ListItem", position: 2, name: "PQC Migration as a Service", item: "https://securedapp.io/pqc-migration-as-a-service" },
        { "@type": "ListItem", position: 3, name: "SaaS & Cloud", item: BASE_URL },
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

export const saasCloudConfig = {
  idPrefix: "pqc-saas",
  serviceOffering: "PQC Migration for SaaS and Cloud Providers",
  modalTitle: "Book a SaaS Quantum Readiness Assessment",
  modalSubtitle: "Vendor readiness stages 0–4, Annexure B response pack & hybrid PQC scoping",
  modalSuccessNote: "Our platform security team will reach out within 4 business hours.",
  focusOptions: [
    "SaaS Quantum Readiness Assessment",
    "Annexure B Response Pack & CBOM",
    "Stage 3 Hybrid PQC Release",
    "SSO, Token & Update Signing",
    "QuantumVault BYOK & KMS",
  ],
  checklistConfig,
  securityNoteConfig,
  metaData: {
    title: "PQC Migration for SaaS and Cloud Providers | SecureDApp",
    desc: "PQC migration for SaaS and cloud providers. Reach vendor readiness stage 3, answer BFSI clauses with a CBOM, and ship hybrid PQC across APIs, SSO and keys.",
    keywords: "PQC migration for SaaS, post-quantum cryptography for cloud providers, vendor quantum readiness, Annexure B clauses, CBOM pipeline, X25519MLKEM768",
    url: BASE_URL,
    image: "/assets/images/ProductPages/ss/hero.webp",
    ogType: "website",
    customSchema: schema,
  },
  hero: {
    eyebrow: "Post-quantum security for software and cloud vendors",
    title: "PQC Migration for SaaS and Cloud Providers",
    body: "PQC migration for SaaS just became a sales problem. Somewhere in a bank in Mumbai, a risk analyst is filling in a spreadsheet with your company's name on row 14, and one of the columns is new this year. It's headed \"quantum readiness stage,\" and right now your cell says 0. India's new Quantum Risk Assessment Framework tells banks, insurers and other financial firms to grade every vendor from stage 0 (no statement) to stage 4 (quantum-safe by default), and it scores their own risk higher when you're low. So your roadmap, or lack of one, now shows up in your customers' board reports. We run it end to end for SaaS companies and cloud providers: inventory your cryptography, ship hybrid post-quantum support, and hand your enterprise customers the evidence they need to move you up the scale.",
    countdown: {
      targetIso: "2027-12-31T00:00:00+05:30",
      label: "RBI Q-SAFE Phase 1 (customers)",
      dateLabel: "31 Dec 2027",
      fallbackDays: "369",
    },
    primaryCta: "Book a SaaS Quantum Readiness Assessment",
    secondaryCta: "Download the Vendor PQC Readiness Kit",
    panel: {
      title: "Vendor Readiness Scorecard",
      subtitle: "Indicative readiness across SaaS platform surfaces",
      rightLabel: "Stage",
      rows: [
        { label: "Public API", badge: "Stage 3 (hybrid)", tone: "cat4", barPercent: 75 },
        { label: "SSO Federation", badge: "Stage 2 (roadmap)", tone: "cat3", barPercent: 50 },
        { label: "BYOK Import", badge: "Stage 1", tone: "cat2", barPercent: 25 },
        { label: "Update Signing", badge: "Stage 2", tone: "cat3", barPercent: 50 },
        { label: "CBOM", badge: "Published", tone: "cat4", barPercent: 100 },
      ],
      tags: ["Annexure B Ready", "Hybrid TLS", "Planning Year 2029"],
    },
    stats: [
      { value: "Stage 0–4", label: "The framework's scale for grading every vendor's quantum readiness" },
      { value: "Stage 1", label: "What an unverified vendor claim counts as, whatever the vendor says" },
      { value: "10", label: "Contract clauses in the framework's Annexure B for vendors and partners" },
      { value: "84%", label: "Financial entities in RBI's survey with no inventory of crypto in vendor products and cloud services" },
      { value: "Hybrid", label: "Classical plus PQC, so no tenant, IdP or integration breaks" },
    ],
  },
  definition: {
    title: "What Is PQC Migration for SaaS?",
    paragraphs: [
      "PQC migration for SaaS is the work of replacing RSA and elliptic curve cryptography across a software or cloud provider's platform with quantum-resistant algorithms, then proving it to customers. NIST published the standards in August 2024. ML-KEM (FIPS 203) handles key exchange. ML-DSA (FIPS 204) and SLH-DSA (FIPS 205) handle digital signatures.",
      "For a SaaS company, the engineering is only half of it. The other half is trust. Your enterprise customers can't migrate the parts of their estate that run on your product until you do. They'll ask for a cryptographic bill of materials, a dated roadmap, hybrid support and the right to check that you really did it. In practice, PQC migration for SaaS is judged by your customers, not by you. If you can answer quickly, you win deals. If you can't, you become the risk line their board keeps asking about.",
    ],
  },
  threat: {
    title: "You Hold Everyone's Data, So You Are Everyone's Target",
    paragraphs: [
      "A bank's data sits in a bank. A SaaS provider's data sits next to hundreds of other companies' data, all crossing the same API edge and the same backbone. That makes you a very efficient target for \"harvest now, decrypt later.\" Record the traffic once, and you've captured many customers at the same time.",
      "Then there's the signing problem. Your software updates, container images, agents and SAML assertions are all signed. If a future quantum computer derives one of those signing keys, someone could push a \"genuine\" update to every customer at once. Few risks scale worse.",
      "CERT-In's critical advisory of 4 December 2026 asks organisations to assess this exposure and plan a phased move to PQC. For providers, PQC migration for SaaS starts at the public edge and the signing keys.",
    ],
    riskLaneTitle: "Today: Multi-Tenant Harvesting",
    riskFlow: ["Tenant traffic", "Shared API edge (RSA / ECDHE)", "Attacker records many tenants at once", "Future quantum decryption"],
    safeLaneTitle: "With SecureDApp: Hybrid Protected Edge",
    safeFlow: ["Tenant traffic", "Hybrid ML-KEM + X25519", "Shared API edge", "Ciphertext stays useless"],
  },
  difference: {
    title: "Your Readiness Stage Is Your Customer's Risk Score",
    intro: "This is the part most SaaS teams haven't noticed yet. The NITI Aayog framework has a parameter called External Readiness, and for any vendor-supplied system, the remediation date is your date. It grades you on five stages:",
    table: {
      columns: ["Stage", "What It Means", "What It Does to Your Customer's Score"],
      rows: [
        [{ badge: true, tone: "cat1", text: "Stage 0" }, "No statement on quantum resilience", "Pushes their system into the highest band for this parameter"],
        [{ badge: true, tone: "cat2", text: "Stage 1" }, "A statement of intent, no dates", "Still high risk; also what any unverifiable claim is treated as"],
        [{ badge: true, tone: "cat3", text: "Stage 2" }, "A published roadmap with a date for the product", "Middle band, better if they have contract leverage"],
        [{ badge: true, tone: "cat4", text: "Stage 3" }, "Quantum-resilient or hybrid support in a current release", "Low risk once they've verified it"],
        [{ badge: true, tone: "cat4", text: "Stage 4" }, "Quantum-resilient cryptography on by default in the version they use", "Lowest risk once verified"],
      ],
    },
    afterParagraphs: [
      "Two details matter a lot. First, a stage the customer can't verify counts as stage 1, regardless of what you say. Second, the framework adds extra weight to vendor readiness for \"vendor-heavy\" institutions, which it says covers most banks and insurers. So if you sell to Indian BFSI, PQC migration for SaaS is a sales and renewal issue as much as a security one.",
    ],
    callout:
      "The framework is product-neutral and doesn't evaluate or endorse quantum-safe products, ours included. It tells your customers how to rank risk. Our service helps you become a vendor that ranks well, with evidence they can check.",
  },
  regulatory: {
    title: "What Your Regulated Customers Will Ask For",
    intro: "You may not be regulated by RBI, IRDAI or SEBI. Your customers are, and in 2026 every one of those paths started pointing at vendors.",
    cards: [
      { title: "Annexure B Turns Into Contract Language", body: "The framework's Annexure B lists ten clauses for every new contract and renewal that involves public-key cryptography. Procurement teams will start pasting them in. We cover how to answer each one below." },
      { title: "RBI's Q-SAFE Report Brings Vendors Into the Plan", body: "The Q-SAFE committee wants banks to ask vendors for quantum-readiness roadmaps and to build quantum clauses into procurement and service agreements. It also asks technology suppliers to factor quantum readiness into development, procurement and outsourcing." },
      { title: "IRDAI Already Tightened Vendor Oversight", body: "IRDAI's 2026 Information and Cyber Security Guidelines require insurers to keep a cryptographic asset inventory with post-quantum readiness in mind, and tighten oversight of outsourced and cloud partners. Insurers can't finish that inventory without yours." },
      { title: "The Third-Party Gap Is Your Opportunity", body: "RBI's survey found that most financial entities had no inventory of cryptography inside vendor products and cloud services. A published, accurate CBOM closes that gap for every customer at once." },
      { title: "CERT-In Applies to You Directly", body: "Advisory CIAD-2026-0063 covers organisations broadly. It asks for an inventory, an assessment of harvest-now exposure, TLS 1.3 and hybrid algorithms during the transition." },
      { title: "The National Roadmap Sets the Outer Dates", body: "DST's roadmap targets 2029 for Critical Information Infrastructure, including BFSI, and 2033 for enterprise-wide adoption. If your customers are on the 2029 track, your product needs to be ready earlier." },
    ],
    timelineTitle: "PQC Migration Timeline for SaaS and Cloud",
    timelineColumns: ["Milestone", "What Providers Should Aim For", "Why"],
    timelineRows: [
      [{ mono: true, text: "Now to mid-2027" }, "Published CBOM, named owner, public statement of intent with dates (stage 2)", "Customers start Q-SAFE Phase 1 inventories and vendor questionnaires"],
      [{ mono: true, text: "2027" }, "Hybrid PQC available in a current release for edge, APIs and integrations (stage 3)", "Customers schedule high-priority migrations for 2028"],
      [{ mono: true, text: "2028" }, "PQC signing for updates, SSO and tokens; customer verification supported", "Annexure B \"right to verify\" and renewal cycles"],
      [{ mono: true, text: "2029" }, "Quantum-resilient crypto on by default (stage 4)", "BFSI customers on the national CII track"],
      [{ mono: true, text: "2033" }, "Enterprise-wide quantum-resilient cryptography across your estate", "DST national roadmap"],
    ],
    note: "Note: No Indian regulator governs SaaS vendors' PQC directly. Your deadlines come through customer contracts, and they'll arrive one renewal at a time. Plan PQC migration for SaaS so that you're at stage 3 before your biggest renewals come up.",
  },
  extraTable: {
    title: "How to Answer the Ten Annexure B Clauses",
    intro: "These are the clauses your BFSI customers can now include in every contract and renewal. Here's what each one asks and what we help you put in place.",
    columns: ["Clause", "What the Customer Asks", "What SecureDApp Builds With You"],
    rows: [
      ["Cryptographic inventory", "A CBOM for the product, updated with every major release", "Machine-readable CBOM generated from your pipeline"],
      ["Dated roadmap", "A dated quantum-resilience roadmap, with notice of changes", "Public roadmap tied to real engineering milestones"],
      ["Crypto-agility service level", "Algorithms set by configuration, hybrid support, PQC updates within standard support", "Configurable crypto layer and hybrid defaults"],
      ["Right to verify", "Testing PQC releases in their environment, observing negotiated algorithms, auditing key custody", "Verification guide, test tenant and negotiation logs"],
      ["Key custody and revocation", "Who holds the keys that authenticate you, and how they revoke them", "Key custody documentation and revocation runbooks"],
      ["Compromise notification", "Notice of any key, certificate or system compromise within a set period", "Incident notification process aligned to contract terms"],
      ["Certification", "Status of cryptographic modules and re-certification plans", "Module certification register and timeline"],
      ["End of life", "Notice of end of life long enough for their migration", "Product lifecycle policy with PQC in mind"],
      ["Interoperability", "Joining PQC interoperability tests with them and their networks", "Interop test plan and partner test schedule"],
      ["Continued support", "Support for the PQC release for the contract term", "Support commitments written into your standard terms"],
    ],
    outro: "Answer these once, properly, and you can reuse the pack for every customer. That alone makes PQC migration for SaaS pay for itself in shorter security reviews.",
  },
  priority: {
    title: "Which Parts of a SaaS Platform Need PQC First",
    intro: "The framework's worked examples map neatly onto SaaS architecture. We use them as reference points when planning PQC migration for SaaS and cloud teams.",
    columns: ["Platform Component", "Quantum-Vulnerable Cryptography", "Closest Framework Reference", "What SecureDApp Does"],
    rows: [
      ["Public web app and API edge", "TLS termination with RSA or ECDHE at load balancers and CDNs", { badge: true, tone: "cat3", text: "59.7, quick win" }, "Enable and verify hybrid key exchange (such as X25519MLKEM768)"],
      ["Customer integration APIs", "mTLS, signed requests and OAuth client credentials with many tenants", { badge: true, tone: "cat2", text: "73.5, Category II" }, "Hybrid mTLS, tenant migration calendar"],
      ["Tenant-facing apps and portals", "TLS, pinned certificates, RS256 tokens", { badge: true, tone: "cat1", text: "78.3, Category I" }, "Hybrid TLS, PQC-ready SDKs, token signing plan"],
      ["SSO and federation", "SAML assertions and OIDC tokens signed with RSA or ECDSA", { badge: true, tone: "neutral", text: "Partner-controlled" }, "Dual-algorithm signing roadmap with major IdPs"],
      ["Update, image and agent signing", "Code, container and package signatures", { badge: true, tone: "cat1", text: "High forgery exposure" }, "ML-DSA or SLH-DSA signing pipeline"],
      ["BYOK and customer-managed keys", "RSA-OAEP key import wrapping, asymmetric KMS keys", { badge: true, tone: "neutral", text: "Assessed per estate" }, "PQC key types and import paths in QuantumVault"],
      ["Private connectivity to customers", "IPsec or TLS tunnels to customer data centres", { badge: true, tone: "neutral", text: "Assessed per estate" }, "Hybrid PQC tunnels"],
      ["Internal telemetry with short-lived data", "Internal TLS, no public route", { badge: true, tone: "cat4", text: "13.0, Category IV" }, "Log in the CBOM, reassess yearly"],
    ],
    controlTitle: "Who Controls the Fix: Hyperscalers, IdPs and Your Customers",
    controlParagraphs: [
      "Even a cloud-native SaaS doesn't control all its crypto. Your cloud provider decides which key types its KMS supports and which TLS libraries run at its managed edge. Identity providers set SAML and OIDC algorithm support. Customers control their own clients, agents and network middle boxes.",
      "The framework calls this \"control of the fix.\" Where you own a layer, you ship the change. Where a hyperscaler or IdP owns it, you track their roadmap and publish yours around it. Keeping the two lists clear is a big part of PQC migration for SaaS, because your customers will ask exactly which delays are yours.",
    ],
  },
  segments: {
    title: "PQC Migration for SaaS Across Provider Types",
    intro: "Same method. Very different pressure points.",
    items: [
      { title: "Core platform vendors for banks and insurers", body: "Core banking, policy administration, LOS and LMS, and claims vendors feel this first. The framework's own examples name vendor-supplied cores with no dated roadmap as a key risk. A credible roadmap is now a competitive edge." },
      { title: "Horizontal B2B SaaS", body: "CRM, HR, collaboration and analytics vendors sell into regulated customers without being regulated themselves. Security reviews will add quantum questions to the standard questionnaire." },
      { title: "Identity, security and API platforms", body: "They sit in the trust path for everyone else, so PQC migration for SaaS in this group can't wait for customers to ask. SSO signing, token issuance and gateway TLS need hybrid support early." },
      { title: "Cloud, hosting and managed service providers", body: "They carry the edge, the network and the key management for their tenants. Hybrid TLS at the edge, PQC tunnels and PQC key types in managed KMS are the core work." },
      { title: "Healthcare and govtech SaaS", body: "They hold long-lived personal data, often for public bodies. Data lifetime decides priority, just as in our healthcare programme." },
      { title: "Developer tools and SDK vendors", body: "They ship code that runs inside customers' products. Your libraries need to support PQC before your customers can." },
    ],
  },
  hiddenCrypto: {
    title: "Where Quantum-Vulnerable Cryptography Hides in a SaaS Platform",
    intro: "Ask a SaaS team about its crypto and you'll hear \"TLS 1.3 everywhere and cloud KMS.\" Usually true, and usually not the whole story. These are the corners we check first during PQC migration for SaaS.",
    rows: [
      ["SAML and OIDC signing", "RSA signing certificates shared with hundreds of customer IdPs", "Dual-signing roadmap and staged certificate rollover"],
      ["JWTs and session tokens", "RS256 or ES256 signing across microservices", "Central signing service with configurable algorithms"],
      ["BYOK import", "Customer keys wrapped with RSA-OAEP on the way in", "PQC import path and customer guidance"],
      ["Update and image signing", "Release, container and agent signatures relied on by every tenant", "PQC signing pipeline and key ceremony"],
      ["Service mesh and Kubernetes PKI", "Internal certificates issued with RSA or ECDSA by default", "Mesh and cluster CA migration plan"],
      ["Signed webhooks", "Some payloads signed asymmetrically (HMAC-only ones need review, not migration)", "Signature algorithm audit and upgrade"],
      ["On-prem agents and connectors", "Old agent versions running in customer networks for years", "Versioned upgrade path and deprecation policy"],
      ["Customer SDKs", "Libraries embedded in customer apps with fixed crypto", "PQC-capable SDK releases via PQCSuite"],
      ["Sub-processors", "Your own vendors hide their cryptography", "CBOM requests and Annexure B clauses passed down"],
    ],
    note: "A quick note on symmetric crypto. AES-256 and modern hashes aren't the urgent problem. The framework treats their weakening as a matter for review, not remediation. The urgent work in PQC migration for SaaS is public-key cryptography.",
  },
  delivery: {
    title: "How SecureDApp Runs PQC Migration for SaaS and Cloud",
    intro: "Find it, rank it, fix it, prove it. For providers, the last step matters as much as the first three.",
    modules: [
      ["Cryptographic discovery", "CBOM across code, infrastructure-as-code, cloud configs, edges, agents and sub-processors"],
      ["Customer-impact scoring", "QRA-S-style score per component, weighted by how many tenants depend on it"],
      ["Readiness stage plan", "A path from your current stage to stage 3 and 4, with dates you can publish"],
      ["Annexure B response pack", "Reusable answers, CBOM and roadmap for security reviews"],
      ["CI/CD guardrails", "Pipeline checks that block new quantum-vulnerable crypto"],
      ["Hybrid remediation", "ML-KEM plus classical key exchange, ML-DSA or SLH-DSA signatures"],
      ["Key management", "PQC key types, rotation and BYOK paths in QuantumVault"],
      ["Verification kit", "Test tenant, negotiation logs and guides so customers can verify you"],
      ["Continuous rescoring", "Quarterly updates as releases, providers and threats change"],
    ],
    principles: [
      { title: "Discovery From Code to Edge", body: "We scan repositories, dependency trees, infrastructure-as-code and live endpoints, then talk to your platform and security teams. That's how we find the forgotten service still signing exports with a 2048-bit RSA key from 2019." },
      { title: "A CBOM That Ships With Every Release", body: "Annexure B asks for a CBOM with every major release. So we generate it from your build pipeline, not a spreadsheet someone updates by hand." },
      { title: "Proof Customers Can Check", body: "A claim your customer can't verify counts as stage 1. So we build the verification kit with you: a test tenant, documented algorithms and logs that show what's negotiated. That's the step that moves you up the scale in their scoring, and the one most PQC migration for SaaS plans forget." },
      { title: "Hybrid First, So Nothing Breaks", body: "Post-quantum and classical algorithms run side by side. Tenants on older clients, IdPs that haven't upgraded and middle boxes in customer networks keep working." },
      { title: "Keys That Live Somewhere Safe", body: "New PQC keys go into QuantumVault, our enterprise HSM and key management platform. It works across clouds and on-prem, alongside your existing KMS and HSM keys, and supports customer-managed key models." },
    ],
  },
  integration: {
    title: "Integration With Your Cloud Stack and Customer Ecosystem",
    intro: "PQC migration for SaaS has to fit how your team already builds and ships.",
    items: [
      { title: "Edge and networking", body: "We enable and verify hybrid key exchange at your load balancers, CDNs and gateways, and confirm clients are really negotiating it." },
      { title: "Keys and KMS", body: "QuantumVault manages PQC keys next to your cloud KMS and HSM keys, including BYOK and customer-managed key flows." },
      { title: "Identity", body: "A staged plan for SAML and OIDC signing that works with the IdPs your customers actually use." },
      { title: "SDKs and agents", body: "PQCSuite SDKs for web, mobile, server and device workloads bring PQC-ready key exchange and signing into what you ship to customers." },
    ],
  },
  performance: {
    title: "Performance Notes for Platform Teams",
    paragraphs: [
      "Numbers first. An ML-KEM-768 public key is 1,184 bytes; an X25519 key is 32. Hybrid handshakes are a little larger and slower, which most API traffic barely notices. At multi-tenant scale, though, a few extra milliseconds and kilobytes per handshake add up on your load balancers and egress bill. PQC signatures are larger again, which matters for high-volume token issuance and signed webhooks.",
      "Then there's silent fallback. A middle box in a customer's network drops the bigger hybrid handshake, the client falls back to classical crypto, and the request succeeds with no quantum protection. Your customer's auditor will want to see that you test for this. We test every path before rollout, and we won't sign off PQC migration for SaaS without it.",
    ],
    deployment: "Single cloud, multi-cloud, on-premise or hybrid, including MeitY-empanelled clouds. Your keys stay under your control in every model.",
    buttonLabel: "Download the SaaS PQC Security Note",
  },
  roadmap: {
    title: "PQC Migration Roadmap for SaaS Before 2029",
    intro: "A rough sketch of how PQC migration for SaaS runs with us. A focused startup can reach stage 2 in a few weeks. A large platform with SSO, agents and BYOK will take a year or two to reach stage 4.",
    steps: [
      { title: "Name an Owner and Publish Intent", body: "Usually the CTO or CISO. A short public statement gets you from stage 0 to stage 1 straight away. It's the cheapest win in PQC migration for SaaS." },
      { title: "Build the CBOM", body: "Code, infrastructure, edges, identity, agents and sub-processors, all in one machine-readable inventory." },
      { title: "Publish a Dated Roadmap", body: "Real dates tied to real milestones. That's stage 2, and it's what most procurement teams want first." },
      { title: "Ship Hybrid Support", body: "Edge and APIs first, then integrations, SSO and signing. Once hybrid is in a current release, you're at stage 3, which is the milestone that matters most in PQC migration for SaaS." },
      { title: "Make It Verifiable", body: "Test tenant, logs and documentation, so customers can confirm your stage instead of marking you down to stage 1." },
      { title: "Turn It On by Default and Keep Rescoring", body: "Quantum-resilient defaults get you to stage 4. CI guardrails and quarterly rescoring keep you there." },
    ],
  },
  whyUs: {
    title: "Why SaaS and Cloud Teams Choose SecureDApp for PQC Migration",
    intro: "A scanner tells you which endpoints use TLS 1.3. It won't help you pass a bank's vendor review.",
    columns: ["SecureDApp", "Discovery Tool Only", "Unplanned In-House Effort"],
    rows: [
      { capability: "CBOM from code, cloud and pipeline", values: [true, "Partial", "Partial"] },
      { capability: "Readiness stage plan mapped to the NITI Aayog framework", values: [true, false, "Rarely"] },
      { capability: "Annexure B response pack", values: [true, false, "Ad hoc"] },
      { capability: "Customer verification kit", values: [true, false, "Rarely"] },
      { capability: "Hybrid PQC remediation including SSO and signing", values: [true, false, "Needs specialists"] },
      { capability: "PQC key management with BYOK support", values: ["Yes (QuantumVault)", false, "Rarely"] },
      { capability: "CI/CD guardrails and fallback testing", values: [true, "Partial", "Often missed"] },
    ],
  },
  interactive: {
    title: "What Stage Would Your Customers Give You?",
    intro: "Answer five quick questions about your public statements, roadmap, current releases, defaults and verification support, and see the readiness stage a bank's risk team would likely record for you. It's a fast way to see where PQC migration for SaaS should start on your platform.",
  },
  resources: {
    title: "PQC Resources for SaaS and Cloud Providers",
    internal: [
      { label: "PQC Migration as a Service (parent page)", href: "/pqc-migration-as-a-service", internal: true },
      { label: "PQC Migration for Banks", href: "/pqc-migration-as-a-service/banking", internal: true },
      { label: "PQC Migration for NBFCs", href: "/pqc-migration-as-a-service/nbfc", internal: true },
      { label: "PQC Migration for Fintech", href: "/pqc-migration-as-a-service/fintech", internal: true },
      { label: "PQC Migration for Insurance", href: "/pqc-migration-as-a-service/insurance", internal: true },
      { label: "PQC Migration for Healthcare", href: "/pqc-migration-as-a-service/healthcare", internal: true },
      { label: "PQCSuite: post-quantum cryptography platform", href: "/post-quantum-cryptography-platform", internal: true },
      { label: "QuantumVault: enterprise HSM key management", href: "/enterprise-hsm-key-management-platform", internal: true },
    ],
    downloadLabel: "Vendor PQC Readiness Kit (PDF, 33.2 MB)",
    official: [
      { label: "NITI Aayog: Quantum Risk Assessment Framework (December 2026), External Readiness and Annexure B", href: "/assets/whitepaper/Check%20List.pdf" },
      { label: "Reserve Bank of India: Q-SAFE Expert Committee Report" },
      { label: "IRDAI: Information and Cyber Security Guidelines, 2026" },
      { label: "CERT-In: Advisory CIAD-2026-0063" },
      { label: "DST: Quantum-Safe Ecosystem in India (May 2026)" },
      { label: "NIST: FIPS 203 (ML-KEM)", href: "https://csrc.nist.gov/pubs/fips/203/final" },
      { label: "NIST: FIPS 204 (ML-DSA)", href: "https://csrc.nist.gov/pubs/fips/204/final" },
      { label: "NIST: FIPS 205 (SLH-DSA)", href: "https://csrc.nist.gov/pubs/fips/205/final" },
    ],
  },
  faqTitle: "Frequently Asked Questions About PQC Migration for SaaS",
  faqsData,
  closing: {
    title: "Start PQC Migration for SaaS Before the Questionnaires Arrive",
    body: "Every bank, insurer and hospital in this series has the same problem: a big chunk of its estate runs on someone else's software. That someone is you. The vendors who show up with a CBOM, a dated roadmap and hybrid PQC already running will win the renewals. The rest will spend 2027 explaining a stage 0 cell to procurement. Book an assessment and we'll give you a readiness stage plan and a customer-ready evidence pack within weeks, so your PQC migration for SaaS starts this quarter.",
    primaryCta: "Book a SaaS Quantum Readiness Assessment",
    secondaryCta: "Download the Vendor PQC Readiness Kit",
  },
};
