const BASE_URL = "https://securedapp.io/pqc-migration-as-a-service/healthcare";

const checklistConfig = {
  title: "Healthcare PQC Readiness Checklist & QRA Framework",
  description:
    "Enter your details to download the uploaded NITI Aayog & DSCI Quantum Risk Assessment Framework PDF (December 2026, 116 pages).",
  downloadUrl: "/assets/whitepaper/Check%20List.pdf",
  downloadFileName: "NITI-Aayog-DSCI-QRA-Framework-Dec-2026.pdf",
  downloadSizeLabel: "PDF, 33.2 MB, 116 pages",
};

const securityNoteConfig = {
  title: "Healthcare PQC Security Note",
  description:
    "Enter your work email and our security team will send the Healthcare PQC Security Note covering clinical change windows, bedside device constraints, and archive re-wrapping.",
  downloadUrl: null,
  downloadFileName: "healthcare-pqc-security-note.pdf",
  downloadSizeLabel: "Email delivery",
};

const faqsData = [
  {
    question: "What is PQC migration for healthcare?",
    answer:
      "It's moving hospitals, labs and health platforms off RSA and elliptic curve cryptography and onto NIST's post-quantum algorithms. It covers EMR and HIS links, ABDM integrations, patient apps, imaging transfers, archives and connected devices. A full programme includes an inventory, data lifetime classification, risk scoring, hybrid rollout and ongoing crypto-agility.",
  },
  {
    question: "Is PQC mandatory for Indian hospitals?",
    answer:
      "Not by a specific health regulation yet. But CERT-In has issued a critical advisory urging a phased move to PQC, the DPDP Act requires reasonable security safeguards with penalties of up to ₹250 crore, and the national roadmap targets enterprise-wide adoption by 2033. Most providers should plan as though a sector timeline will follow.",
  },
  {
    question: "Why is healthcare data especially exposed to quantum attacks?",
    answer:
      "Because it stays sensitive for life. Attackers can record encrypted traffic today and decrypt it once quantum computers mature. A diagnosis, genetic result or mental health record leaked in 2038 harms the patient just as much as one leaked today. That's why PQC migration for healthcare starts with long-lived records on public networks.",
  },
  {
    question: "Does ABDM's encryption protect us against quantum attacks?",
    answer:
      "Not fully. ABDM's health data transfers use ECDH key agreement on Curve25519 with AES-GCM. The AES part holds up well, but the elliptic curve step could be broken by a large quantum computer. Changes to that protocol are the National Health Authority's decision. Meanwhile, you can protect everything around it with hybrid transport and good key management.",
  },
  {
    question: "What about medical devices we can't update?",
    answer:
      "Many devices fix their cryptography at manufacture. For those, PQC migration for healthcare means a fleet register, network segmentation, and readiness clauses in the next procurement cycle. New device contracts signed today should require PQC-capable firmware signing and update channels.",
  },
  {
    question: "Will post-quantum cryptography slow down clinical systems?",
    answer:
      "On servers and modern apps, the overhead is usually small. On small bedside devices and large imaging transfers it needs testing. Careful PQC migration for healthcare means benchmarking real workflows and cutting over in agreed clinical windows with a rollback plan.",
  },
  {
    question: "How long does PQC migration for healthcare take?",
    answer:
      "A health-tech platform can cover its main exposure within months. A multi-site hospital chain with thousands of devices will likely take several years, mostly because of device refresh cycles. A scored priority list usually arrives within the first quarter.",
  },
  {
    question: "How does QuantumVault support PQC migration for healthcare?",
    answer:
      "QuantumVault is our enterprise HSM and key management platform. It creates, stores and rotates PQC keys for archives, backups, research datasets and signed reports, next to your classical keys, on-prem or across clouds. That gives your DPO one place to show how patient data keys are governed.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${BASE_URL}#webpage`,
      url: BASE_URL,
      name: "PQC Migration for Healthcare in India | SecureDApp",
      description:
        "PQC migration for healthcare in India. Protect lifelong patient data, ABDM health records, PACS images and medical devices from quantum attacks with hybrid PQC.",
      inLanguage: "en-IN",
      breadcrumb: { "@id": `${BASE_URL}#bc` },
      dateModified: "2026-12-26",
    },
    {
      "@type": "Service",
      name: "PQC Migration for Healthcare",
      serviceType: "Post-Quantum Cryptography Migration for Healthcare",
      url: BASE_URL,
      provider: {
        "@type": "Organization",
        name: "SecureDApp",
        legalName: "Vettedcode Technologies India Pvt. Ltd.",
        url: "https://securedapp.io",
      },
      areaServed: { "@type": "Country", name: "India" },
      audience: { "@type": "BusinessAudience", name: "Hospitals, Diagnostic Chains, Health-Tech Platforms and Medical Device Makers in India" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${BASE_URL}#bc`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://securedapp.io/" },
        { "@type": "ListItem", position: 2, name: "PQC Migration as a Service", item: "https://securedapp.io/pqc-migration-as-a-service" },
        { "@type": "ListItem", position: 3, name: "Healthcare", item: BASE_URL },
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

export const healthcareConfig = {
  idPrefix: "pqc-hc",
  serviceOffering: "PQC Migration for Healthcare",
  modalTitle: "Book a Healthcare Quantum Risk Assessment",
  modalSubtitle: "Lifetime patient data classification, ABDM readiness & hybrid PQC scoping",
  modalSuccessNote: "Our healthcare security team will contact you within 4 business hours to schedule your walkthrough.",
  focusOptions: [
    "Healthcare Quantum Risk Assessment",
    "Full Healthcare QRA Assessment",
    "ABDM & HIS Hybrid TLS Planning",
    "Medical Device Fleet Register",
    "QuantumVault Archive Key Migration",
  ],
  checklistConfig,
  securityNoteConfig,
  metaData: {
    title: "PQC Migration for Healthcare in India | SecureDApp",
    desc: "PQC migration for healthcare in India. Protect lifelong patient data, ABDM health records, PACS images and medical devices from quantum attacks with hybrid PQC.",
    keywords: "PQC migration for healthcare, post-quantum cryptography for healthcare, quantum-safe patient data, harvest now decrypt later healthcare, ABDM PQC, PACS DICOM TLS, IoMT PQC",
    url: BASE_URL,
    image: "/assets/images/ProductPages/ss/hero.webp",
    ogType: "website",
    customSchema: schema,
  },
  hero: {
    eyebrow: "Post-quantum security for hospitals and health platforms",
    title: "PQC Migration for Healthcare",
    body: "A woman in Pune gets a biopsy report through her hospital's app. The PDF travels over TLS, gets linked to her ABHA record, and later moves to a specialist in Bengaluru through ABDM's health data exchange. Every one of those hops is protected by RSA or elliptic curve keys. Fine for today. But a cancer diagnosis stays sensitive for the rest of her life, and a quantum computer could read anything recorded today well before then. We run PQC migration for healthcare providers and health-tech platforms: find every key, rank systems by how long their data must stay private, and move the most exposed records to quantum-safe cryptography first.",
    countdown: {
      targetIso: "2027-05-13T00:00:00+05:30",
      label: "DPDP substantive obligations",
      dateLabel: "13 May 2027",
      fallbackDays: "138",
    },
    primaryCta: "Book a Healthcare Quantum Risk Assessment",
    secondaryCta: "Download the Healthcare PQC Readiness Checklist",
    panel: {
      title: "Hospital Quantum Risk Register",
      subtitle: "Indicative exposure across clinical & connected estates",
      rightLabel: "Priority",
      rows: [
        { label: "EMR and HIS", badge: "High", tone: "high", barPercent: 86 },
        { label: "ABDM HIP Gateway", badge: "High", tone: "high", barPercent: 82 },
        { label: "PACS Archive", badge: "High", tone: "high", barPercent: 78 },
        { label: "Patient App", badge: "High", tone: "high", barPercent: 84 },
        { label: "Infusion Pump Fleet", badge: "Device-bound", tone: "warn", barPercent: 70 },
        { label: "Staff Rostering MIS", badge: "Low", tone: "low", barPercent: 14 },
      ],
      tags: ["CBOM Live", "Lifetime Data", "Hybrid TLS"],
    },
    stats: [
      { value: "Lifetime", label: "How long a diagnosis, HIV status or genome stays sensitive" },
      { value: "ECDH", label: "Elliptic curve key exchange behind ABDM health data transfers today" },
      { value: "₹250 crore", label: "Maximum DPDP penalty for failing to take reasonable security safeguards" },
      { value: "6%", label: "Connected medical devices with PQC-capable SSH in a 2026 study" },
      { value: "Hybrid", label: "Classical plus PQC, so no lab, insurer or HIU gets cut off" },
    ],
  },
  definition: {
    title: "What Is PQC Migration for Healthcare?",
    paragraphs: [
      "PQC migration for healthcare means taking every place a hospital, lab or health platform uses RSA or elliptic curve cryptography and moving it to algorithms that resist quantum attacks. NIST standardised the first set in August 2024. ML-KEM (FIPS 203) handles key exchange. ML-DSA (FIPS 204) and SLH-DSA (FIPS 205) handle digital signatures.",
      "In a bank, the hard part is speed and payment rails. In a hospital, it's something else entirely. You've got an EMR from one vendor, PACS from another, a lab system from a third, a few thousand connected devices that nobody is allowed to reboot during a shift, and a national health data network you don't control. Most of the work is finding the cryptography across that mess and changing it without ever putting patient care at risk.",
    ],
  },
  threat: {
    title: "Health Data Never Expires",
    paragraphs: [
      "Card numbers get reissued. Passwords get reset. A diagnosis doesn't.",
      "That's what makes \"harvest now, decrypt later\" so nasty in healthcare. Someone records encrypted traffic today (an MRI moving to a radiologist, a discharge summary going to an insurer, a genome report heading to a clinician) and simply waits. When a large enough quantum computer turns up, they decrypt it. The patient's HIV status, psychiatric history or BRCA result is just as damaging in 2038 as it is today. Arguably more, if it can be tied to their ABHA number and phone.",
      "CERT-In's critical advisory of 4 December 2026 asks organisations holding data that must stay confidential for years to plan their move to PQC now. Hospitals hold the clearest example of that data anywhere. So PQC migration for healthcare starts with the records that carry lifetime sensitivity across public networks.",
    ],
    riskLaneTitle: "Today: Exposed Route",
    riskFlow: ["Lab report", "Internet", "HIS gateway (RSA / ECDHE)", "Attacker stores ciphertext", "Decrypted years later, still sensitive"],
    safeLaneTitle: "With SecureDApp: Hybrid Protected Route",
    safeFlow: ["Lab report", "Hybrid ML-KEM + ECDHE", "HIS gateway", "Ciphertext stays useless"],
  },
  difference: {
    title: "How PQC Migration for Healthcare Differs From Banking",
    leftTitle: "Banking",
    leftParagraphs: [
      "We run this programme for banks and NBFCs too, and the hospital version is its own beast.",
      "Banks have regulators with dates. RBI's Q-SAFE committee proposed milestones through 2029. Banks also have a fairly tidy estate: channels, cards, HSMs, payment rails.",
    ],
    rightTitle: "Healthcare",
    rightParagraphs: [
      "Healthcare has no sector regulator setting a PQC timetable yet. What it does have is the longest-lived sensitive data of any industry, a sprawl of vendor systems, and medical devices that run for ten years or more on firmware the hospital can't touch. And there's a rule banks don't face in the same way. The change must never interrupt patient care. A failed handshake at a bank declines a payment; a failed handshake in an ICU can block a lab result.",
      "So PQC migration for healthcare is driven less by a regulator's calendar and more by data lifetime, device lifecycles and clinical safety.",
    ],
    callout:
      "NITI Aayog's Quantum Risk Assessment Framework was built for finance and telecom, and NITI Aayog has said its principles could be extended to other regulatory domains. We adapt its scoring method for hospitals: route, data lifetime, value, control of the fix and severity. Its published thresholds weren't calibrated for healthcare, and the framework doesn't endorse SecureDApp or any vendor.",
  },
  regulatory: {
    title: "What Applies to Healthcare Right Now",
    intro:
      "No single circular tells a hospital to adopt PQC by a given date. A handful of rules and advisories still add up to a pretty clear direction for PQC migration for healthcare.",
    cards: [
      { title: "The DPDP Act Puts a Price on Weak Safeguards", body: "Health data is personal data under the DPDP Act, and data fiduciaries have to take reasonable security safeguards, including encryption, under the DPDP Rules 2025. Failing to do so can draw a penalty of up to ₹250 crore. The law doesn't mention quantum computing. But once regulators, CERT-In and NIST all say current public-key crypto has a shelf life, \"we used RSA\" gets harder to defend as reasonable for data that must stay private for decades." },
      { title: "CERT-In Wants an Inventory Now", body: "Advisory CIAD-2026-0063 carries a critical rating. It asks organisations to inventory their cryptography, assess harvest-now exposure, move to TLS 1.3, and run hybrid algorithms during the transition. Healthcare fits the \"sensitive data that must stay confidential for years\" group it describes almost perfectly." },
      { title: "The National Roadmap Sets 2033 as the Floor", body: "DST's Quantum-Safe Ecosystem in India roadmap targets 2029 for Critical Information Infrastructure and 2033 for enterprise-wide adoption. Most hospitals and health platforms fall under the broader 2033 track, unless a system is designated as critical. Treat 2033 as the latest date, not the plan." },
      { title: "ABDM's Data Exchange Runs on Elliptic Curves", body: "When records move between a Health Information Provider and a Health Information User through ABDM, the payload is encrypted with ECDH key agreement on Curve25519, plus HKDF and AES-GCM. Forward secrecy is strong against classical attackers. Against a future quantum computer, the ECDH step is the weak link. Any change to that protocol is the National Health Authority's decision, not yours, but you can prepare everything around it." },
      { title: "Medical Device Lifecycles Set the Pace", body: "An infusion pump or patient monitor bought in 2026 may still be on the ward in 2036. If its firmware signing and network crypto can't be updated, the only real fix is your next procurement cycle. Readiness clauses belong in device contracts signed this year. This is the slowest part of PQC migration for healthcare, so it needs to start first." },
      { title: "Insurers and Payers Are Moving Earlier", body: "Health insurers sit inside BFSI, which the national roadmap puts on the faster 2029 track. Claims links, TPA integrations and pre-authorisation APIs will start meeting PQC requirements from the payer side sooner than hospitals expect. PQC migration for healthcare has to keep pace with those partners." },
    ],
    timelineTitle: "PQC Migration Timeline for Healthcare",
    timelineColumns: ["Milestone", "What Healthcare Organisations Should Aim For", "Driver"],
    timelineRows: [
      [{ mono: true, text: "Now to mid-2027" }, "Crypto inventory, data classified by sensitivity lifetime, board or trust-level owner named, TLS 1.3 everywhere possible", "CERT-In CIAD-2026-0063"],
      [{ mono: true, text: "13 May 2027" }, "Reasonable security safeguards documented for all personal data, including encryption choices", "DPDP Act and Rules"],
      [{ mono: true, text: "2027 to 2029" }, "Hybrid PQC on patient-facing channels, ABDM integrations, insurer links and imaging transfers", "Lifetime data exposure; payer timelines"],
      [{ mono: true, text: "2029" }, "Any system designated as critical infrastructure on PQC", "DST roadmap, CII track"],
      [{ mono: true, text: "2033" }, "Enterprise-wide quantum-resilient cryptography, including replaced device fleets", "DST roadmap"],
    ],
    note: "Note: These dates come from cross-sector rules, not a health regulator. That could change. Plan PQC migration for healthcare as if a sector timeline is coming, because the data you send today won't wait for one.",
  },
  priority: {
    title: "Which Healthcare Systems Need PQC First and Which Can Wait",
    intro: "We rank systems on the same questions QRA-S asks: does the data cross a public network, how long must it stay secret, how valuable is it, who controls the fix, and how bad is a breach. The priorities below are indicative. Your own scores will differ.",
    columns: ["Healthcare System", "Quantum-Vulnerable Cryptography", "Indicative Priority", "What SecureDApp Does"],
    rows: [
      ["EMR and hospital information system", "TLS between sites, RSA-wrapped database and backup keys", { badge: true, tone: "high", text: "High" }, "Hybrid TLS between sites, key re-wrapping in QuantumVault"],
      ["ABDM HIP and HIU integration", "ECDH key agreement for health data transfer; signed gateway calls", { badge: true, tone: "high", text: "High, ecosystem-controlled" }, "Hybrid transport around the exchange, readiness plan for NHA changes"],
      ["Patient app and telemedicine", "TLS with RSA or ECDHE, pinned certificates, video session keys", { badge: true, tone: "high", text: "High" }, "Hybrid TLS at the gateway, PQC-ready app SDK"],
      ["PACS and imaging transfers", "DICOM over TLS to remote radiologists and teleradiology partners", { badge: true, tone: "high", text: "High" }, "Hybrid tunnels for image routing, archive encryption review"],
      ["Lab and diagnostics portals", "Report delivery links, partner lab APIs, signed PDFs", { badge: true, tone: "high", text: "High" }, "Hybrid TLS, PQC signing for reports with legal reliance"],
      ["Insurer, TPA and claims links", "Mutual TLS and signed requests to payers", { badge: true, tone: "medium", text: "Medium to high, partner-paced" }, "Hybrid mTLS, partner calendar aligned to BFSI timelines"],
      ["Connected medical devices", "Firmware signing, device certificates, TLS to central stations", { badge: true, tone: "warn", text: "Device-bound" }, "Fleet plan tied to refresh cycles and procurement clauses"],
      ["Clinical research and genomics stores", "Encrypted datasets shared with sponsors and collaborators", { badge: true, tone: "high", text: "High, lifetime data" }, "PQC encryption at rest and in transit, key custody in QuantumVault"],
      ["Staff rostering and internal MIS", "Internal TLS, short-lived data", { badge: true, tone: "low", text: "Low" }, "Log in the CBOM, reassess yearly"],
    ],
    controlTitle: "Who Controls the Fix: NHA, Device Makers and Your Vendors",
    controlParagraphs: [
      "A hospital controls surprisingly little of its own cryptography. ABDM's exchange protocol belongs to the National Health Authority. Device crypto belongs to the OEM. The EMR, PACS and lab systems usually come from three different vendors, each with its own release cycle. Insurers set the terms of claims integrations.",
      "QRA-S scores this as \"control of the fix,\" and we keep it front and centre throughout PQC migration for healthcare. Where you own the system, you fix it. Where someone else owns it, you prepare, test and push for written dates. When your board or trust asks why the infusion pumps aren't quantum-safe, you'll have an answer with a vendor name and a contract clause attached.",
    ],
  },
  segments: {
    title: "PQC Migration for Healthcare Across the Sector",
    intro: "One method, very different starting points.",
    items: [
      { title: "Multi-city hospital chains", body: "Multi-city hospital chains run in-house integration teams, private data-centre links, big PACS archives and thousands of devices. They need the full programme: inventory, scoring, hybrid remediation across sites and a device fleet plan." },
      { title: "Standalone, trust and district hospitals", body: "Standalone, trust and district hospitals often rely on hosted HIS and a small IT team. For them, PQC migration for healthcare starts with a clean inventory, vendor commitments in writing and TLS 1.3 on everything public-facing." },
      { title: "Diagnostic and pathology chains", body: "Diagnostic and pathology chains move huge volumes of reports to patients, doctors and insurers every day. Report delivery and partner APIs come first, followed by long-term report archives." },
      { title: "Health-tech and telemedicine platforms", body: "Health-tech and telemedicine platforms are cloud-native and fast-moving, which makes them the easiest to fix and the most exposed to harvesting. Hybrid TLS and PQC-ready SDKs usually land within weeks." },
      { title: "Medical device makers", body: "Medical device makers face the longest tail. Firmware signing, device identity and update channels need PQC-capable designs now, for products customers will still run in the 2030s." },
      { title: "Pharma and CROs", body: "Pharma and CROs hold trial data and research IP that competitors and nation-states would love to read in ten years. Encryption at rest and partner data rooms come first." },
    ],
  },
  hiddenCrypto: {
    title: "Where Quantum-Vulnerable Cryptography Hides in a Hospital",
    intro: "Ask for a crypto inventory and you'll usually get the website certificate and the firewall VPN. Hospitals hide far more than that. These are the corners we check first during PQC migration for healthcare.",
    rows: [
      ["HIS and EMR integrations", "HL7 and FHIR interfaces between vendors, often over old TLS", "Interface inventory and hybrid TLS rollout"],
      ["ABDM gateway connectors", "ECDH-based data encryption and signed API calls", "Readiness plan and surrounding hybrid transport"],
      ["PACS and teleradiology", "Large DICOM transfers to outside radiologists", "Hybrid tunnels sized for large image payloads"],
      ["Backups and archives", "Years of records protected by RSA-wrapped keys", "Key re-wrapping with PQC keys in QuantumVault"],
      ["Medical devices", "Firmware signing and device certificates fixed at manufacture", "Fleet register, refresh plan and procurement clauses"],
      ["Patient app", "Certificate pinning compiled in; changes need a store release", "Pinning strategy that supports hybrid certificates"],
      ["Signed reports and prescriptions", "Digital signatures that must hold up medico-legally for years", "ML-DSA or SLH-DSA signing for long-reliance documents"],
      ["Middle boxes", "Firewalls and load balancers may drop larger hybrid handshakes", "Middle-box test plan before any cutover"],
      ["Vendor black boxes", "Hosted HIS, LIS and PACS hide their cryptography", "CBOM requests and readiness clauses at renewal"],
    ],
  },
  delivery: {
    title: "How SecureDApp Runs PQC Migration for Healthcare",
    intro: "Find it, rank it, fix it, keep watching it. The loop is the same as in finance. What changes is what we look for and how carefully we cut over.",
    modules: [
      ["Cryptographic discovery", "Machine-readable CBOM across HIS, PACS, LIS, apps, devices and vendors"],
      ["Data lifetime classification", "Records mapped by how long they stay sensitive, not just legal retention"],
      ["Risk scoring", "QRA-S-style score and priority for every system, adapted for clinical settings"],
      ["Control-gap register", "Classically weak crypto flagged now, like SHA-1, short RSA keys or TLS 1.0"],
      ["Device fleet register", "Every connected device class with its crypto, owner and refresh date"],
      ["Hybrid remediation", "ML-KEM plus classical key exchange, ML-DSA or SLH-DSA signatures"],
      ["Key management", "PQC key generation, storage and rotation in QuantumVault"],
      ["Vendor and OEM governance", "Readiness tracker and procurement clause pack"],
      ["Continuous rescoring", "Quarterly updates as systems, devices and threats change"],
    ],
    principles: [
      { title: "Discovery That Includes the Biomedical Team", body: "Scanners cover servers, apps and network gear. Medical devices need a different approach, because you can't run an aggressive scan against a ventilator. We work with your biomedical engineering team and device manuals instead, and build the fleet register by hand where we have to. No PQC migration for healthcare is complete without it." },
      { title: "Lifetime, Not Retention", body: "Legal retention rules tell you how long to keep a record. They don't tell you how long it stays sensitive. A three-year-old outpatient note about a skin rash and a three-year-old HIV test sit in the same database with very different risk. We classify by sensitivity lifetime, so PQC migration for healthcare protects the right records first." },
      { title: "Change Windows That Respect Clinical Work", body: "Nothing goes live during OT hours or peak OPD. In PQC migration for healthcare, patient care always outranks the project plan. Every cutover has a rollback plan, and we agree windows with clinical leads, not just IT." },
      { title: "Keys That Live Somewhere Safe", body: "New PQC keys go into QuantumVault, our enterprise HSM and key management platform. It generates, stores and rotates them on-prem or across clouds, alongside the keys you already use." },
      { title: "Evidence for Auditors and Your DPO", body: "Every decision and change is logged. Your DPO gets a clear record of which safeguards protect which data, which helps when DPDP questions arrive." },
    ],
  },
  integration: {
    title: "Integration With Hospital Systems and Health Networks",
    intro: "If it disrupts a ward, it won't last a week. PQC migration for healthcare has to fit what your teams already run.",
    items: [
      { title: "HIS, EMR and LIS", body: "We map cryptography across vendor interfaces and plan changes around each vendor's release cycle." },
      { title: "PACS and imaging", body: "Hybrid tunnels sized for heavy DICOM traffic to teleradiology partners and between sites." },
      { title: "ABDM and health networks", body: "Hybrid transport around HIP and HIU connectors today, with a readiness plan for future NHA protocol changes." },
      { title: "Patient and clinician apps & HSMs", body: "PQCSuite SDKs for web, Android and iOS add PQC-ready key exchange and signing, while QuantumVault manages PQC keys next to classical ones so archives move one key class at a time." },
    ],
  },
  performance: {
    title: "Performance and Clinical Safety Notes for Hospital IT",
    paragraphs: [
      "Size matters here. An ML-KEM-768 public key is 1,184 bytes, against 32 bytes for the X25519 key it often pairs with. PQC signatures are bigger still. On a busy server that's trivial. On a bedside device with a small processor and limited memory, it can be the difference between working and not.",
      "There's a quieter risk too. A firewall drops the larger hybrid handshake, the application falls back to classical encryption, the record still arrives, and nobody notices that it travelled without quantum protection. We test for that fallback on every path before cutover. We won't sign off PQC migration for healthcare without it.",
      "One 2026 study of internet-exposed healthcare systems found only about 31% supported TLS 1.3, the version standard PQC key exchange needs. So for many hospitals, step one is simply getting off old TLS.",
    ],
    deployment: "On-premise, private cloud or hybrid. Patient data and keys stay under your control in every model.",
    buttonLabel: "Download the Healthcare PQC Security Note",
  },
  roadmap: {
    title: "PQC Migration Roadmap for Healthcare Before 2033",
    intro: "A rough sketch of how PQC migration for healthcare runs with us. A telemedicine startup can finish the first four steps in weeks. A hospital chain with 20 sites will run several in parallel for a couple of years.",
    steps: [
      { title: "Name an Owner and Set Policy", body: "Someone at board or trust level owns quantum risk. We help write the policy and tie it into your existing information security and DPDP governance." },
      { title: "Build the CBOM, Data Lifetime Map and Device Register", body: "Systems, data and devices together. Every key, certificate, interface and device class, with sensitivity lifetime attached." },
      { title: "Score and Prioritise", body: "Every system gets a score and a priority, with control of the fix recorded so vendor-bound items are clearly marked." },
      { title: "Turn Scores Into a Board-Ready Roadmap", body: "What moves before DPDP enforcement in 2027, what moves by 2029, and what follows device refresh cycles to 2033." },
      { title: "Remediate High-Priority Systems With Hybrid PQC", body: "Patient-facing channels, ABDM connectors, imaging transfers and research data stores usually go first." },
      { title: "Write Readiness Into Every Contract and Keep Rescoring", body: "Device, HIS and cloud contracts get readiness clauses at renewal. We rescore quarterly so the plan stays current." },
    ],
  },
  whyUs: {
    title: "Why Healthcare Teams Choose SecureDApp for PQC Migration",
    intro: "Plenty of tools can list certificates. Far fewer understand device fleets, ABDM data flows and the rule that patient care comes first.",
    columns: ["SecureDApp", "Discovery Tool Only", "Unplanned In-House Effort"],
    rows: [
      { capability: "CBOM across HIS, PACS, LIS, apps and vendors", values: [true, "Partial", "Partial"] },
      { capability: "Data classification by sensitivity lifetime", values: [true, false, "Rarely"] },
      { capability: "Medical device fleet register and refresh plan", values: [true, false, "Ad hoc"] },
      { capability: "ABDM integration readiness", values: [true, false, "Depends on team"] },
      { capability: "Hybrid PQC remediation with clinical change windows", values: [true, false, "Needs specialists"] },
      { capability: "PQC key management in an HSM platform", values: ["Yes (QuantumVault)", false, "Rarely"] },
      { capability: "Fallback and middle-box testing", values: [true, false, "Often missed"] },
    ],
  },
  interactive: {
    title: "How Long Must Your Patient Data Stay Secret?",
    intro: "Pick a record type, set the patient's age and how the data travels, and see how far its sensitivity stretches past 2029 and 2033. It's a quick way to explain PQC migration for healthcare to a board that thinks quantum is a 2040 problem.",
  },
  resources: {
    title: "PQC Resources for Healthcare",
    internal: [
      { label: "PQC Migration as a Service (parent page)", href: "/pqc-migration-as-a-service", internal: true },
      { label: "PQC Migration for Banks", href: "/pqc-migration-as-a-service/banking", internal: true },
      { label: "PQC Migration for NBFCs", href: "/pqc-migration-as-a-service/nbfc", internal: true },
      { label: "PQCSuite: post-quantum cryptography platform", href: "/post-quantum-cryptography-platform", internal: true },
      { label: "QuantumVault: enterprise HSM key management", href: "/enterprise-hsm-key-management-platform", internal: true },
    ],
    downloadLabel: "Healthcare PQC Readiness Checklist (PDF, 33.2 MB)",
    official: [
      { label: "CERT-In: Advisory CIAD-2026-0063" },
      { label: "DST: Quantum-Safe Ecosystem in India (May 2026)" },
      { label: "MeitY: Digital Personal Data Protection Act 2023 and DPDP Rules 2025" },
      { label: "National Health Authority: ABDM documentation" },
      { label: "NITI Aayog: Quantum Risk Assessment Framework (December 2026)", href: "/assets/whitepaper/Check%20List.pdf" },
      { label: "NIST: FIPS 203 (ML-KEM)", href: "https://csrc.nist.gov/pubs/fips/203/final" },
      { label: "NIST: FIPS 204 (ML-DSA)", href: "https://csrc.nist.gov/pubs/fips/204/final" },
      { label: "NIST: FIPS 205 (SLH-DSA)", href: "https://csrc.nist.gov/pubs/fips/205/final" },
    ],
  },
  faqTitle: "Frequently Asked Questions About PQC Migration for Healthcare",
  faqsData,
  closing: {
    title: "Start PQC Migration for Healthcare Before the Records Leave",
    body: "Patients trust that what they tell their doctor stays private for good. Today's encryption can't keep that promise past the arrival of a large quantum computer, and records copied this year will still be readable then. There's no sector deadline forcing your hand yet. That's exactly why the hospitals that move first will be the ones with the least to explain later. Book an assessment and we'll show you which patient data is most exposed within weeks, so your PQC migration for healthcare starts this quarter.",
    primaryCta: "Book a Healthcare Quantum Risk Assessment",
    secondaryCta: "Download the Healthcare PQC Readiness Checklist",
  },
};
