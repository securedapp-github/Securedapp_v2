const BASE_URL = "https://securedapp.io/pqc-migration-as-a-service/insurance";

const checklistConfig = {
  title: "Insurance PQC Readiness Checklist & QRA Framework",
  description:
    "Enter your details to download the uploaded NITI Aayog & DSCI Quantum Risk Assessment Framework PDF (December 2026, 116 pages).",
  downloadUrl: "/assets/whitepaper/Check%20List.pdf",
  downloadFileName: "NITI-Aayog-DSCI-QRA-Framework-Dec-2026.pdf",
  downloadSizeLabel: "PDF, 33.2 MB, 116 pages",
};

const securityNoteConfig = {
  title: "Insurance PQC Security Note",
  description:
    "Enter your work email and our team will send the Insurance PQC Security Note covering batch e-policy signing throughput, silent-fallback testing, and MeitY-empanelled cloud deployment models.",
  downloadUrl: null,
  downloadFileName: "insurance-pqc-security-note.pdf",
  downloadSizeLabel: "Email delivery",
};

const faqsData = [
  {
    question: "What is PQC migration for insurance?",
    answer:
      "It's moving an insurer or intermediary off RSA and elliptic curve cryptography and onto NIST's post-quantum algorithms. It covers policy administration, e-policy signing, portals, partner APIs, claims links and archives. A full programme includes a cryptographic inventory, QRA-S scoring, hybrid rollout and ongoing crypto-agility.",
  },
  {
    question: "Does IRDAI require post-quantum cryptography?",
    answer:
      "Not as a migration deadline yet. But IRDAI's 2026 Information and Cyber Security Guidelines already ask insurers and intermediaries to keep an up-to-date inventory of cryptographic assets in preparation for a post-quantum environment. That inventory is the first step of PQC migration for insurance, and it's already auditable.",
  },
  {
    question: "Why are insurers more exposed than other financial firms?",
    answer:
      "Because of time. Life policies can run for 40 years, proposal forms hold health data, and e-policies must stay trustworthy for the whole term. The NITI Aayog framework gives insurers a \"long-life\" profile for this reason, and flags its life insurance example for both decrypt-later and forge-later risk.",
  },
  {
    question: "What is \"trust now, forge later\" for insurers?",
    answer:
      "It's the risk that a future quantum computer derives the private key behind today's policy signatures. Anyone with that key could produce endorsements or settlement letters that look validly signed. For policies relied on by nominees and courts decades later, that's a serious enforceability problem.",
  },
  {
    question: "Our policy administration system is a vendor product. What can we do?",
    answer:
      "Ask the vendor for its cryptographic bill of materials and a dated quantum roadmap, and write readiness clauses into the next renewal. IRDAI's tighter vendor oversight helps here. Meanwhile, PQC migration for insurance continues on what you control: signing keys, portals, partner APIs and archives.",
  },
  {
    question: "Will PQC slow down policy issuance?",
    answer:
      "It can affect high-volume signing batches, because PQC signatures are larger and HSMs work harder. Careful PQC migration for insurance means testing throughput on your actual pipelines and planning capacity before go-live.",
  },
  {
    question: "How long does PQC migration for insurance take?",
    answer:
      "A broker or insurtech can cover its main exposure in months. A large life insurer with a vendor PAS and decades of archives will likely take several years. An IRDAI-ready inventory and a scored priority list usually arrive within the first quarter.",
  },
  {
    question: "How does QuantumVault support PQC migration for insurance?",
    answer:
      "QuantumVault is our enterprise HSM and key management platform. It creates, stores and rotates PQC signing and encryption keys next to your classical ones, on-prem or across clouds. That lets you move one document class or system at a time, with central control and a full audit trail.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${BASE_URL}#webpage`,
      url: BASE_URL,
      name: "PQC Migration for Insurance in India | SecureDApp",
      description:
        "PQC migration for insurance in India. Protect 40-year policies, e-signed contracts and health data. Build the IRDAI crypto inventory and move to hybrid PQC.",
      inLanguage: "en-IN",
      breadcrumb: { "@id": `${BASE_URL}#bc` },
      dateModified: "2026-12-26",
    },
    {
      "@type": "Service",
      name: "PQC Migration for Insurance",
      serviceType: "Post-Quantum Cryptography Migration for Insurance",
      url: BASE_URL,
      provider: {
        "@type": "Organization",
        name: "SecureDApp",
        legalName: "Vettedcode Technologies India Pvt. Ltd.",
        url: "https://securedapp.io",
      },
      areaServed: { "@type": "Country", name: "India" },
      audience: { "@type": "BusinessAudience", name: "Insurers, Reinsurers, Brokers, TPAs and Insurtechs in India" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${BASE_URL}#bc`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://securedapp.io/" },
        { "@type": "ListItem", position: 2, name: "PQC Migration as a Service", item: "https://securedapp.io/pqc-migration-as-a-service" },
        { "@type": "ListItem", position: 3, name: "Insurance", item: BASE_URL },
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

export const insuranceConfig = {
  idPrefix: "pqc-ins",
  serviceOffering: "PQC Migration for Insurance",
  modalTitle: "Book an Insurance Quantum Risk Assessment",
  modalSubtitle: "IRDAI 2026 crypto inventory, policy signature risk & hybrid PQC scoping",
  modalSuccessNote: "Our insurance security team will reach out within 4 business hours.",
  focusOptions: [
    "Insurance Quantum Risk Assessment",
    "Full Insurance QRA-S Assessment",
    "IRDAI 2026 Crypto Inventory",
    "E-Policy Signing Migration",
    "QuantumVault Key Management",
  ],
  checklistConfig,
  securityNoteConfig,
  metaData: {
    title: "PQC Migration for Insurance in India | SecureDApp",
    desc: "PQC migration for insurance in India. Protect 40-year policies, e-signed contracts and health data. Build the IRDAI crypto inventory and move to hybrid PQC.",
    keywords: "PQC migration for insurance, post-quantum cryptography for insurers, IRDAI cyber security guidelines 2026, cryptographic asset inventory, e-policy PQC, TNFL insurance",
    url: BASE_URL,
    image: "/assets/images/ProductPages/ss/hero.webp",
    ogType: "website",
    customSchema: schema,
  },
  hero: {
    eyebrow: "Post-quantum security for insurers and intermediaries",
    title: "PQC Migration for Insurance",
    body: "A 32-year-old in Lucknow buys a term plan in 2026. The policy runs to 2066. It's issued as a digitally signed PDF, the proposal form holds her medical history, and her nominee may need to rely on that signature decades from now. Every piece of it rests on RSA. Quantum computers break RSA, and very few insurers will run a policy administration system for 40 years without one turning up. We run PQC migration for insurance companies and intermediaries: build the cryptographic asset inventory IRDAI now expects, score each system with NITI Aayog's Quantum Risk Assessment Framework, and move long-life policies and signatures to quantum-safe cryptography first.",
    countdown: {
      targetIso: "2027-12-31T00:00:00+05:30",
      label: "RBI Q-SAFE Phase 1 (BFSI)",
      dateLabel: "31 Dec 2027",
      fallbackDays: "369",
    },
    primaryCta: "Book an Insurance Quantum Risk Assessment",
    secondaryCta: "Download the Insurance PQC Readiness Checklist",
    panel: {
      title: "Insurer Quantum Risk Register",
      subtitle: "Indicative exposure across policies, portals & partner feeds",
      rightLabel: "Priority",
      rows: [
        { label: "E-Policy Signing", badge: "Forgery Exposure", tone: "cat1", barPercent: 90 },
        { label: "Agent and Customer Portals", badge: "Category I", tone: "cat1", barPercent: 80 },
        { label: "Policy Administration System", badge: "Category II", tone: "cat2", barPercent: 72 },
        { label: "Bancassurance Links", badge: "Category II", tone: "cat2", barPercent: 73 },
        { label: "Claims and TPA Feeds", badge: "Category II", tone: "cat2", barPercent: 73 },
        { label: "Internal MIS", badge: "Category IV", tone: "cat4", barPercent: 14 },
      ],
      tags: ["Crypto Inventory Live", "TNFL Flag", "Planning Year 2029"],
    },
    stats: [
      { value: "40 years", label: "Policy terms in the framework's own life insurance example" },
      { value: "72.3", label: "That example's Quantum Risk Score: Category II, flagged for decrypt-later and forge-later risk" },
      { value: "April 2026", label: "IRDAI guidelines asking for a crypto inventory with post-quantum readiness in mind" },
      { value: "2029", label: "National CII target for BFSI, insurance included" },
      { value: "Hybrid", label: "Classical plus PQC, so no agent, bank partner, TPA or reinsurer gets cut off" },
    ],
  },
  definition: {
    title: "What Is PQC Migration for Insurance?",
    paragraphs: [
      "PQC migration for insurance is the job of moving an insurer's cryptography off RSA and elliptic curves and onto algorithms built to resist quantum attacks. NIST published the replacements in August 2024. ML-KEM (FIPS 203) handles key exchange. ML-DSA (FIPS 204) and SLH-DSA (FIPS 205) handle digital signatures.",
      "What makes insurance unusual is time. A bank session key lives for minutes. A loan agreement might last 20 years. A life policy can outlast the people who sold it, the system that issued it and possibly the company's current name. So PQC migration for insurance has to protect two things at once: data that must stay private for decades, and signatures that must stay trustworthy for just as long.",
    ],
  },
  threat: {
    title: "Two Quantum Problems, One Policy Document",
    paragraphs: [
      "Harvest now, decrypt later. Someone records encrypted traffic today and decrypts it once quantum hardware catches up. Insurance traffic is full of things worth waiting for: proposal forms with medical disclosures, claims files, hospital bills, income proofs, nominee details. A diabetes declaration made in 2026 is still sensitive in 2046.",
      "Trust now, forge later. This one is sneakier. Your e-policies, endorsements and claim settlement letters carry digital signatures. Once a quantum computer can derive the private key behind them, someone can produce a \"genuine\" endorsement that raises a sum assured, swaps a nominee or backdates a rider. The policyholder, the nominee and eventually a court will all rely on that signature.",
      "The NITI Aayog framework flags both risks in its own life insurance example. It also scores enforceability at 94 out of 100, because policies are relied on by policyholders, nominees and courts. For most insurers, PQC migration for insurance starts with signatures and long-life records, not the website.",
    ],
    riskLaneTitle: "Today: Forgery Exposure Over 40 Years",
    riskFlow: [
      "E-policy signed with RSA (2026)",
      "Relied on until 2066",
      "Quantum computer derives signing key (future)",
      "Forged endorsement looks valid",
    ],
    safeLaneTitle: "With SecureDApp: Quantum-Safe Signatures",
    safeFlow: ["Policy signed with ML-DSA or SLH-DSA", "Forgery fails verification"],
  },
  difference: {
    title: "How PQC Migration for Insurance Differs From Banking",
    leftTitle: "Banking",
    leftParagraphs: [
      "We run this programme for banks, NBFCs, fintechs and hospitals as well. Insurance borrows a bit from each and then adds its own twist.",
      "Banks worry most about channels, card estates and payment rails. Their data is valuable, but much of it turns over quickly.",
    ],
    rightTitle: "Insurance",
    rightParagraphs: [
      "Insurers worry about time and partners. Policy terms run for decades. Proposal forms carry health data, much like a hospital's. And almost everything flows through someone else: agents, bancassurance partners, brokers, web aggregators, TPAs, hospitals, insurance repositories and reinsurers abroad. Most insurers also run a vendor-supplied policy administration system, so the fix often sits on someone else's roadmap.",
      "There's one more twist the framework calls out. In its life insurance example, the signature algorithm is fixed inside the policy document format. Changing it isn't a config tweak; it's a document format change that every downstream system must understand. That's why PQC migration for insurance needs more lead time than most people expect.",
    ],
    callout:
      "The NITI Aayog framework covers insurers regulated by IRDAI. It ranks what to fix and leaves algorithms and engineering to the institution. Our service covers that engineering. We use the framework's method; it doesn't endorse SecureDApp or any vendor.",
  },
  regulatory: {
    title: "What IRDAI and the 2026 Reports Mean for Insurers",
    intro: "Insurance is the one sector in this series where the regulator moved first. IRDAI put post-quantum readiness into its cyber guidelines in April 2026, months before the December wave of national reports.",
    cards: [
      { title: "IRDAI Already Wants a Crypto Inventory", body: "IRDAI's revised Information and Cyber Security Guidelines, issued on 6 April 2026 for insurers and intermediaries, ask regulated entities to keep an up-to-date inventory of cryptographic assets as preparation for a post-quantum environment. That's the first real step of PQC migration for insurance, and it's already an audit item." },
      { title: "The Same Guidelines Tighten Vendor Oversight", body: "The 2026 guidelines also push harder on outsourcing: audit rights, incident reporting by vendors and tighter oversight of cloud and outsourced partners. That gives you contractual leverage to ask your policy administration, claims and cloud vendors what cryptography they use and when it will change." },
      { title: "The Framework Uses an Insurer as a Worked Example", body: "NITI Aayog's framework includes insurers in its scope and scores a life insurer's policy administration system at 72.3, Category II. It adds extra weight for \"long-life\" institutions keeping records beyond seven years, and names insurers as the typical case. It also raises the weight on signatures for institutions that rely on electronic execution." },
      { title: "BFSI Is on the Faster National Track", body: "DST's national roadmap puts BFSI on the Critical Information Infrastructure track, targeting quantum resiliency by 2029 rather than 2033. RBI's Q-SAFE committee report echoes that 2029 target for the wider financial sector, even though insurers answer to IRDAI rather than RBI." },
      { title: "CERT-In Wants Action Now", body: "Advisory CIAD-2026-0063 asks organisations to inventory cryptography, assess harvest-now exposure, move to TLS 1.3 and run hybrid algorithms during the transition." },
      { title: "DPDP Raises the Stakes on Health Data", body: "Proposal forms and claims carry health information. Under the DPDP Act, failing to take reasonable security safeguards can draw penalties of up to ₹250 crore. Data meant to stay private for decades needs encryption that will last that long." },
    ],
    timelineTitle: "PQC Migration Timeline for Insurance",
    timelineColumns: ["Milestone", "What Insurers Should Aim For", "Driver"],
    timelineRows: [
      [{ mono: true, text: "Now" }, "Up-to-date cryptographic asset inventory with post-quantum readiness in view", "IRDAI Information and Cyber Security Guidelines, 2026"],
      [{ mono: true, text: "By December 2027" }, "Board-approved quantum policy, accountable executive, records classified by lifetime, baseline CBOM for policy, claims and partner systems", "DST CII track; Q-SAFE Phase 1 (for the wider financial sector)"],
      [{ mono: true, text: "By December 2028" }, "Customer and agent portals, partner links and e-policy signing on PQC; vendor clauses in place", "DST CII track; Q-SAFE Phase 2"],
      [{ mono: true, text: "By December 2029" }, "PQC across the estate, including policy administration, HSMs and signed archives", "DST CII target for BFSI"],
      [{ mono: true, text: "2033" }, "Enterprise-wide quantum-resilient cryptography", "DST national roadmap"],
    ],
    note: "Note: IRDAI hasn't published a PQC migration deadline yet. But the inventory requirement is live, BFSI sits on the national 2029 track, and policies issued this year run well past both dates. We plan PQC migration for insurance with 2029 as the outer limit.",
  },
  priority: {
    title: "Which Insurance Systems Need PQC First and Which Can Wait",
    intro: "The framework's life insurance example is the obvious anchor. Its other worked examples fill in the rest of a typical insurer's estate, and we use them all when planning PQC migration for insurance companies.",
    columns: ["Insurance System", "Quantum-Vulnerable Cryptography", "Closest Framework Reference", "What SecureDApp Does"],
    rows: [
      ["Policy administration system and e-policy issuance", "RSA signatures fixed in the policy format; encrypted records at rest", { badge: true, tone: "cat2", text: "72.3, Category II (HNDL & TNFL)" }, "ML-DSA or SLH-DSA signing path, format change plan, vendor roadmap"],
      ["Agent, POSP and customer portals and apps", "TLS with RSA or ECDHE, RS256 tokens, pinned certificates", { badge: true, tone: "cat1", text: "78.3, Category I" }, "Hybrid TLS at the edge, PQC-ready app SDK"],
      ["Bancassurance, broker and web aggregator APIs", "mTLS and signed API calls with many partners", { badge: true, tone: "cat2", text: "73.5, Category II" }, "Hybrid mTLS, partner onboarding kit, staged cutover"],
      ["Claims, TPA and hospital links", "Encrypted transfer of bills, discharge summaries and claim decisions", { badge: true, tone: "cat2", text: "73.5, Category II" }, "Hybrid transport and signed claim documents"],
      ["Insurance repository and e-insurance account feeds", "Signed and encrypted policy data exchanged with repositories", { badge: true, tone: "neutral", text: "Ecosystem-controlled" }, "Readiness tracking and test plan with the repository"],
      ["Reinsurance and cross-border feeds", "Data shared with reinsurers abroad over long-lived links", { badge: true, tone: "neutral", text: "Assessed per estate" }, "Hybrid tunnels and partner calendar"],
      ["Internet-facing load balancers", "TLS termination for portals and APIs", { badge: true, tone: "cat3", text: "59.7, quick win" }, "Firmware and config change, often weeks not years"],
      ["Internal MIS with short-lived data", "Internal TLS, no public route", { badge: true, tone: "cat4", text: "13.0, Category IV" }, "Log in the CBOM, reassess yearly"],
    ],
    controlTitle: "Who Controls the Fix: PAS Vendors, Banks, TPAs and Repositories",
    controlParagraphs: [
      "Insurers own less of their cryptography than almost anyone. The policy administration system is often a vendor product. Bancassurance flows depend on the bank's side. Claims run through TPAs and hospitals. E-insurance accounts sit with insurance repositories. Reinsurers run their own stacks in other countries.",
      "QRA-S calls this \"control of the fix,\" and in the life insurance example it scores 74 because the vendor has no dated roadmap. That's normal, not a failure. Where you own the system, you fix it. Where a vendor or partner owns it, you prepare, test and get a date in writing, ideally at the next renewal. The framework's example notes exactly this leverage point: a vendor renewal in 2027. We keep the two lists separate throughout PQC migration for insurance, so the board can see whose timeline every delay belongs to.",
    ],
  },
  segments: {
    title: "PQC Migration for Insurance Across the Sector",
    intro: "Same method. Very different weak spots.",
    items: [
      { title: "Life insurers", body: "Life insurers carry the longest tails: 30 to 40-year policies, digitally signed contracts and decades of archived proposals. Signatures and long-life records come first." },
      { title: "General and motor insurers", body: "General and motor insurers issue huge volumes of short-term policies through agents, dealers and aggregators. Partner APIs, portals and claims links are the priority, along with signed policy documents that may be relied on in disputes years later." },
      { title: "Standalone health insurers", body: "Standalone health insurers hold more medical data than many hospitals. Proposal and claims data, TPA links and hospital integrations need protection on the same lifetime logic as our healthcare programme." },
      { title: "Reinsurers", body: "Reinsurers exchange large, long-lived datasets across borders. Secure links with cedants and international partners matter most." },
      { title: "Intermediaries", body: "Intermediaries (brokers, web aggregators, corporate agents and TPAs) sit inside the IRDAI guidelines too. For them, PQC migration for insurance starts with an inventory, partner APIs and firm commitments from their own software vendors." },
      { title: "Insurtechs", body: "Insurtechs are cloud-native and quick to change, much like the fintechs in our fintech programme. Hybrid TLS and PQC-ready SDKs often land within weeks." },
    ],
  },
  hiddenCrypto: {
    title: "Where Quantum-Vulnerable Cryptography Hides in an Insurer",
    intro: "Ask for a crypto inventory and you might get the certificate list and the name of your signing provider. IRDAI wants more than that, and so do we. These are the corners we check first during PQC migration for insurance.",
    rows: [
      ["E-policy and endorsement signing", "RSA signatures on documents relied on for decades", "PQC signing path plus re-signing strategy for in-force policies"],
      ["Policy document format", "Signature algorithm fixed in the template or format spec", "Format change plan agreed with the PAS vendor and downstream systems"],
      ["Archived proposals and claims", "Years of health and financial data under RSA-wrapped keys", "Key re-wrapping with PQC keys in QuantumVault"],
      ["Agent and POSP apps", "Certificate pinning compiled in; agents on older phones", "Pinning strategy that supports hybrid certificates, device testing"],
      ["Bancassurance and broker APIs", "Partners authenticate with RSA certificates", "Hybrid mTLS and a partner rotation calendar"],
      ["TPA and hospital integrations", "Claims documents moving over a mix of old and new links", "Interface inventory and hybrid transport"],
      ["HSMs", "Signing keys in HSMs tuned for RSA", "Capacity testing and PQC key management"],
      ["Middle boxes", "Firewalls and load balancers may drop larger hybrid handshakes", "Middle-box test plan before cutover"],
      ["Vendor black boxes", "PAS, claims and CRM platforms hide their cryptography", "CBOM requests using the vendor clauses IRDAI now backs"],
    ],
  },
  delivery: {
    title: "How SecureDApp Runs PQC Migration for Insurance",
    intro: "Find it, rank it, fix it, keep watching it. That loop works for insurers, with a few extra pieces for long-life paper.",
    modules: [
      ["Cryptographic asset inventory", "Machine-readable CBOM across PAS, portals, partner APIs, HSMs and vendors, structured for IRDAI audit"],
      ["Records lifetime map", "Every policy and data class mapped by term, retention and sensitivity"],
      ["Signature risk register", "E-policies, endorsements and settlement letters mapped by reliance period and signing method"],
      ["QRA-S scoring", "Quantum Risk Score, HNDL and TNFL indicators and Priority Category per system"],
      ["Control-gap register", "Classically weak crypto flagged now, like SHA-1, short RSA keys or TLS 1.0"],
      ["Hybrid remediation", "ML-KEM plus classical key exchange, ML-DSA or SLH-DSA signatures"],
      ["Key management", "PQC key generation, storage and rotation in QuantumVault"],
      ["Vendor and partner governance", "Readiness tracker and clause pack for PAS, TPA, bank and cloud partners"],
      ["Continuous rescoring", "Quarterly updates as systems, partners and threats change"],
    ],
    principles: [
      { title: "An Inventory That Stands Up to IRDAI Audit", body: "We scan apps, servers, network gear and code, then interview system and vendor owners. Every finding lands in a CBOM with algorithm, key size, owner, dependents and data lifetime. It's built to answer an IRDAI auditor's questions, not just to look tidy." },
      { title: "Policy Term, Not Just System Age", body: "A one-year motor policy and a 40-year term plan may run on the same platform. Their quantum risk is completely different. We map risk by policy term and reliance period, so PQC migration for insurance protects the paper that has to last longest." },
      { title: "Signatures First, Then Transport", body: "For life insurers especially, we move e-policy and endorsement signing to ML-DSA or SLH-DSA early. Then hybrid TLS rolls out across portals, partner APIs and claims links. That order is where PQC migration for insurance differs most from a bank's." },
      { title: "Keys That Live Somewhere Safe", body: "New PQC keys go into QuantumVault, our enterprise HSM and key management platform. It generates, stores and rotates them on-prem or across clouds, next to the keys you already use." },
      { title: "Evidence for IRDAI and Your Board", body: "We log every score, decision and change. Reports drop into your existing ISRMC and board reporting, which is where IRDAI's guidelines already expect cyber risk to sit." },
    ],
  },
  integration: {
    title: "Integration With Insurance Platforms and Partners",
    intro: "If it disrupts issuance or claims, it won't last. PQC migration for insurance has to fit the systems your teams already run.",
    items: [
      { title: "Policy administration and core systems", body: "We map cryptography inside your PAS, rating engines and document generation, and plan changes around the vendor's release calendar." },
      { title: "Signing and HSMs", body: "QuantumVault holds PQC signing keys next to classical ones, so you can switch one document class at a time." },
      { title: "Partner APIs", body: "Hybrid mTLS and request signing for banks, brokers, aggregators, TPAs, hospitals and repositories, with an onboarding pack your partners can follow." },
      { title: "Agent and customer apps", body: "PQCSuite SDKs for web, Android and iOS add PQC-ready key exchange and signing to portals and field apps." },
    ],
  },
  performance: {
    title: "Performance and Security Notes for Insurance IT Teams",
    paragraphs: [
      "Sizes first. An ML-KEM-768 public key is 1,184 bytes. The X25519 key it often pairs with is 32. PQC signatures are larger again, which matters when you generate lakhs of signed policy PDFs in a month-end batch.",
      "So, as part of PQC migration for insurance, we test signing throughput on your HSMs and document pipelines before go-live, not after. Agents on older phones and patchy networks get tested too.",
      "The framework also warns about silent fallback. A middle box drops the bigger hybrid handshake, the system quietly falls back to classical crypto, and the transfer completes with no quantum protection at all. We test every path for this before cutover. We won't sign off PQC migration for insurance without it.",
    ],
    deployment: "On-premise, private cloud on MeitY-empanelled providers, or hybrid. Your keys stay under your control in every model.",
    buttonLabel: "Download the Insurance PQC Security Note",
  },
  roadmap: {
    title: "PQC Migration Roadmap for Insurance Before 2029",
    intro: "A rough sketch of how PQC migration for insurance runs with us. A small broker can get through the first three steps in a few weeks. A large life insurer will run several in parallel for a couple of years.",
    steps: [
      { title: "Set Up Governance and Ownership", body: "We help draft a board-approved quantum policy and settle who owns it, inside the governance structure IRDAI's guidelines already require." },
      { title: "Build the Crypto Inventory and Records Lifetime Map", body: "Systems, documents and data classes together, with policy terms and reliance periods attached. This also covers IRDAI's inventory expectation." },
      { title: "Score Every System With QRA-S", body: "We walk owners through the 18 parameters. Each system gets a score, its indicators and a Priority Category." },
      { title: "Turn Scores Into a Board-Ready Roadmap", body: "What moves by December 2027, 2028 and 2029, and what shifts if the planning year changes." },
      { title: "Remediate Signatures and High-Priority Systems", body: "E-policy signing, portals and partner APIs usually go first. The PAS follows the vendor's dated roadmap." },
      { title: "Lock In Vendors and Keep Rescoring", body: "Readiness clauses go into every renewal. We rescore quarterly so the plan doesn't go stale." },
    ],
  },
  whyUs: {
    title: "Why Insurers Choose SecureDApp for PQC Migration",
    intro: "Plenty of tools list certificates. Very few think in 40-year policy terms or know what a forged endorsement would cost.",
    columns: ["SecureDApp", "Discovery Tool Only", "Unplanned In-House Effort"],
    rows: [
      { capability: "Crypto inventory structured for IRDAI audit", values: [true, "Partial", "Partial"] },
      { capability: "Records lifetime and signature risk registers", values: [true, false, "Rarely"] },
      { capability: "NITI Aayog QRA-S scoring with TNFL flags", values: [true, false, "Manual"] },
      { capability: "Partner and vendor migration plan", values: [true, false, "Ad hoc"] },
      { capability: "Hybrid PQC remediation", values: [true, false, "Needs specialists"] },
      { capability: "PQC key management in an HSM platform", values: ["Yes (QuantumVault)", false, "Rarely"] },
      { capability: "Signing throughput and fallback testing", values: [true, false, "Often missed"] },
    ],
  },
  interactive: {
    title: "When Do Your Policies Cross the Quantum Line?",
    intro: "Pick a product, set its policy term and signing method, and see how much of its life falls after the 2029 and 2033 planning years. It's a quick way to explain PQC migration for insurance to a board that thinks quantum is a problem for later.",
  },
  resources: {
    title: "PQC Resources for Insurance",
    internal: [
      { label: "PQC Migration as a Service (parent page)", href: "/pqc-migration-as-a-service", internal: true },
      { label: "PQC Migration for Banks", href: "/pqc-migration-as-a-service/banking", internal: true },
      { label: "PQC Migration for NBFCs", href: "/pqc-migration-as-a-service/nbfc", internal: true },
      { label: "PQC Migration for Fintech", href: "/pqc-migration-as-a-service/fintech", internal: true },
      { label: "PQC Migration for Healthcare", href: "/pqc-migration-as-a-service/healthcare", internal: true },
      { label: "PQCSuite: post-quantum cryptography platform", href: "/post-quantum-cryptography-platform", internal: true },
      { label: "QuantumVault: enterprise HSM key management", href: "/enterprise-hsm-key-management-platform", internal: true },
    ],
    downloadLabel: "Insurance PQC Readiness Checklist (PDF, 33.2 MB)",
    official: [
      { label: "IRDAI: Information and Cyber Security Guidelines, 2026" },
      { label: "NITI Aayog: Quantum Risk Assessment Framework (December 2026)", href: "/assets/whitepaper/Check%20List.pdf" },
      { label: "Reserve Bank of India: Q-SAFE Expert Committee Report" },
      { label: "CERT-In: Advisory CIAD-2026-0063" },
      { label: "DST: Quantum-Safe Ecosystem in India (May 2026)" },
      { label: "NIST: FIPS 203 (ML-KEM)", href: "https://csrc.nist.gov/pubs/fips/203/final" },
      { label: "NIST: FIPS 204 (ML-DSA)", href: "https://csrc.nist.gov/pubs/fips/204/final" },
      { label: "NIST: FIPS 205 (SLH-DSA)", href: "https://csrc.nist.gov/pubs/fips/205/final" },
    ],
  },
  faqTitle: "Frequently Asked Questions About PQC Migration for Insurance",
  faqsData,
  closing: {
    title: "Start PQC Migration for Insurance Before Your Policies Outlive Their Signatures",
    body: "An insurance policy is a promise made today and honoured years, sometimes decades, later. The cryptography behind that promise won't last as long as the policy. IRDAI has already asked for the inventory, and BFSI sits on the national 2029 track. Book an assessment and we'll show you which policies and systems are most exposed within weeks, so your PQC migration for insurance starts this quarter.",
    primaryCta: "Book an Insurance Quantum Risk Assessment",
    secondaryCta: "Download the Insurance PQC Readiness Checklist",
  },
};
