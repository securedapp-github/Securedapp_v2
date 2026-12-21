export const BOOK_MEETING_URL = "https://calendar.app.google/DwaR8QDDAotwnafu5";

export const faqsData = [
  {
    q: "What is self-sovereign identity?",
    a: "Self-sovereign identity is a model where people and organisations keep their own identity credentials in a digital wallet rather than in a company's database. They choose what to share, with whom and for how long. Verifiers check the issuer's digital signature, so trust never depends on one central authority holding everyone's personal data.",
  },
  {
    q: "What is the difference between SSI and DID?",
    a: "DID is the technology: decentralized identifiers and verifiable credentials that can be checked cryptographically. SSI is the principle that the user stays in control of their own identity. In short, DID explains how it works and SSI explains who is in charge. A good self-sovereign identity platform needs both.",
  },
  {
    q: "Can DID work with our existing systems?",
    a: "Yes. Our self-sovereign identity platform connects to your current IAM, KYC and onboarding systems through APIs, so nothing has to be replaced on day one. Most enterprises start with a single flow, such as repeat KYC or employee onboarding, run a short pilot and then add more credential types once that first flow is stable.",
  },
  {
    q: "How does decentralized identity work?",
    a: "An issuer, such as a bank or university, signs a verifiable credential and sends it to the holder's identity wallet. When the holder needs to prove something, they share only the required attribute. The verifier then checks the issuer's signature using public keys linked to a decentralized identifier, without contacting the issuer at all.",
  },
  {
    q: "How does SecureDApp support clients with DID implementation?",
    a: "Our team guides your self-sovereign identity platform rollout from the first use case to go-live. We help define credential schemas, map the flow into your existing systems, set up issuance and verification, and run a pilot with clear metrics. After launch, we support expansion to new credential types, partners and business units.",
  },
];

export const metaData = {
  title: "Self Sovereign Identity Platform for Enterprises | SecureX-DID",
  desc: "SecureX-DID is the W3C-compliant self-sovereign identity (SSI) and decentralized identity (DID) platform from SecureDApp for Indian enterprises. Issue verifiable credentials, verify in seconds, and stop hoarding copies of customer documents.",
  keywords:
    "self-sovereign identity platform, decentralized identity, DID platform India, verifiable credentials, SecureX-DID, W3C DID v1.0, W3C Verifiable Credentials Data Model v2.0, selective disclosure, zero-knowledge proofs, Aadhaar OVSE, UIDAI, DPDP Act",
  url: "https://securedapp.io/self-sovereign-identity",
  image: "/assets/images/ServicePages/s10-hero.webp",
  ogType: "website",
  customSchema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://securedapp.io/self-sovereign-identity#webpage",
        url: "https://securedapp.io/self-sovereign-identity",
        name: "Self Sovereign Identity Platform for Enterprises | SecureX-DID",
        dateModified: "2026-12-14",
        author: {
          "@type": "Person",
          name: "Kunal Chowdhury",
          jobTitle: "Assistant Manager",
          worksFor: {
            "@type": "Organization",
            name: "SecureDApp",
            url: "https://securedapp.io",
          },
        },
        about: {
          "@type": "SoftwareApplication",
          name: "SecureX-DID",
          applicationCategory: "SecurityApplication",
        },
        citation: [
          "https://www.w3.org/TR/did-core/",
          "https://www.w3.org/TR/vc-data-model-2.0/",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqsData.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  },
};

export const didRoles = [
  {
    role: "Issuer",
    icon: "Building2",
    description:
      "The organisation that vouches for a fact. A bank confirms KYC, a university confirms a degree, an employer confirms a designation.",
  },
  {
    role: "Holder",
    icon: "Wallet",
    description:
      "The person or business that receives the credential and keeps it in an identity wallet.",
  },
  {
    role: "Verifier",
    icon: "ShieldCheck",
    description:
      "The organisation that needs proof. It checks the issuer's signature and gets its answer without phoning or emailing the issuer.",
  },
];

export const ssiVsDidRows = [
  {
    aspect: "What it is",
    did: "A technology stack",
    ssi: "A principle and operating model",
  },
  {
    aspect: "Core question",
    did: "How is identity proven?",
    ssi: "Who controls the identity?",
  },
  {
    aspect: "Main parts",
    did: "Decentralized identifiers, verifiable credentials, signatures, a trust registry",
    ssi: "Wallet ownership, user consent, selective disclosure, portability",
  },
  {
    aspect: "Can exist alone?",
    did: "Yes, but a company can still end up controlling the user's data",
    ssi: "No, it depends on DID-style technology",
  },
];

export const buildingBlocks = [
  {
    number: "01",
    title: "Decentralized Identity Wallets",
    icon: "Wallet",
    description:
      "A secure, tamper-resistant and portable place to keep credentials. The wallet goes wherever the user goes, across apps and service providers, much like the wallet in your back pocket goes from shop to shop.",
  },
  {
    number: "02",
    title: "Decentralized Identifiers",
    icon: "Fingerprint",
    description:
      "User-controlled cryptographic identifiers. A DID looks a bit like a web address. However, it carries no personal information at all. It simply points to the public keys needed to check a signature.",
  },
  {
    number: "03",
    title: "Blockchain Identity",
    icon: "Network",
    description:
      "A shared trust layer where issuer keys and credential status can be looked up. This is what lets a self-sovereign identity platform verify a credential instantly, without contacting the issuer each time. To be very clear: personal data never goes on the chain.",
  },
  {
    number: "04",
    title: "Verifiable Credentials",
    icon: "BadgeCheck",
    description:
      "Digitally signed versions of the credentials we already carry, such as degrees, licences, KYC confirmations and employee IDs. If anyone edits even one character, the signature breaks and the credential fails.",
  },
];

export const lifecycleSteps = [
  {
    step: "01",
    title: "Issue",
    icon: "FileSignature",
    description:
      'Your organisation signs a verifiable credential with its private key. For instance, "KYC completed on 3 March, risk category low".',
  },
  {
    step: "02",
    title: "Store",
    icon: "Wallet",
    description:
      "The credential lands in the holder's identity wallet. Your servers no longer need to keep the underlying documents for every future check.",
  },
  {
    step: "03",
    title: "Present",
    icon: "SlidersHorizontal",
    description:
      "When a verifier asks for proof, the holder shares only the attributes requested. This is called selective disclosure.",
  },
  {
    step: "04",
    title: "Verify",
    icon: "ShieldCheck",
    description:
      "The verifier checks the signature against the issuer's public key, which is published through a decentralized identifier. If it matches, the claim is genuine.",
  },
  {
    step: "05",
    title: "Revoke",
    icon: "Ban",
    description:
      "When something changes, say a policy lapses or an employee leaves, the issuer revokes the credential. Verifiers see the new status on their very next check.",
  },
];

export const platformCapabilities = [
  {
    title: "Credential issuance and verification",
    icon: "FileCheck2",
    description:
      "Issue W3C-compliant verifiable credentials to customers, employees, partners or students. Verify credentials from any trusted issuer through the same flow.",
  },
  {
    title: "Enterprise identity wallets",
    icon: "Wallet",
    description:
      "Give employees and customers a wallet for their credentials, so one verified identity can be reused across services.",
  },
  {
    title: "Selective disclosure and zero-knowledge proofs",
    icon: "EyeOff",
    description:
      "Ask for the exact attribute you need and nothing more. Your data footprint stays small by design, not by policy.",
  },
  {
    title: "Aadhaar offline verification",
    icon: "Landmark",
    badge: "UIDAI OVSE",
    description:
      "SecureX-DID is registered with UIDAI as an Offline Verification Seeking Entity (OVSE). As a result, you can bring Aadhaar-based checks into an SSI flow without building a separate pipeline.",
  },
  {
    title: "Revocation and status checks",
    icon: "RefreshCw",
    description:
      "Suspend or revoke a credential instantly. Verifiers always see the current status, never a stale one.",
  },
  {
    title: "Verification logs without data hoarding",
    icon: "ScrollText",
    description:
      "Keep a record that a check happened and what the outcome was. The personal data behind it does not need to sit in your logs.",
  },
];

export const benefitsData = {
  organisations: [
    {
      label: "Data security",
      detail: "fewer copies of sensitive documents means a smaller attack surface.",
    },
    {
      label: "Fraud detection",
      detail: "forged certificates and edited PDFs fail signature checks straight away.",
    },
    {
      label: "Faster identity verification",
      detail: "onboarding that took two or three days can come down to one wallet interaction.",
    },
    {
      label: "Regulatory readiness",
      detail: "data minimisation is part of the architecture, not something bolted on before an audit.",
    },
  ],
  developers: [
    {
      label: "A user-centric model",
      detail: "users hold their own data, so your application does not turn into a document warehouse.",
    },
    {
      label: "Better user experience",
      detail: "fewer forms, fewer uploads and fewer drop-offs during signup.",
    },
    {
      label: "Safer data requests",
      detail: "you ask for a specific claim and receive a signed answer, not a scanned file.",
    },
    {
      label: "Fraud-resistant information",
      detail: "every credential carries cryptographic proof of where it came from.",
    },
  ],
};

export const useCases = [
  {
    sector: "Banking and financial services",
    icon: "Landmark",
    description:
      "A customer completes KYC once with the parent bank. Later, the group's insurance arm, broking arm and lending partner can verify that KYC credential directly, instead of asking for every document from scratch. Consequently, account opening and loan processing both move faster.",
  },
  {
    sector: "Healthcare",
    icon: "HeartPulse",
    description:
      "A hospital front desk checks that a patient's insurance is active and their identity is verified. It does not need the full medical history to do that, so the full file never changes hands.",
  },
  {
    sector: "Education",
    icon: "GraduationCap",
    description:
      "Universities issue degrees and mark sheets as verifiable credentials. An HR team in Bengaluru can then confirm a graduate's degree in a couple of clicks rather than writing to the registrar and waiting weeks.",
  },
  {
    sector: "Workforce and HR",
    icon: "Users",
    description:
      "Background verification, employee onboarding and access credentials. When an employee leaves, the issuer revokes the credential and access stops along with it.",
  },
  {
    sector: "Government services",
    icon: "Building",
    description:
      "Citizen credentials for scheme eligibility, licences and permits, verified without repeated paperwork at every counter.",
  },
  {
    sector: "Supply chain",
    icon: "Truck",
    description:
      "Verified supplier and product credentials that hold up across partners and borders.",
  },
  {
    sector: "Digital platforms and communities",
    icon: "Globe",
    description:
      "Verified profiles that cut down bots and fake accounts, without the platform storing everyone's ID cards.",
  },
];

export const rolloutSteps = [
  {
    step: "01",
    title: "Pick one flow",
    description:
      "Repeat KYC, employee onboarding and certificate verification are the usual first choices.",
  },
  {
    step: "02",
    title: "Connect through APIs",
    description:
      "The self sovereign identity platform sits alongside your current systems and issues or verifies credentials at the right step of the journey.",
  },
  {
    step: "03",
    title: "Run a pilot",
    description:
      "Track drop-offs, time to verify and the number of documents you no longer have to store.",
  },
  {
    step: "04",
    title: "Expand",
    description:
      "Add more credential types, business units and partners once the first flow is stable.",
  },
];

export const whySecureDApp = [
  {
    title: "Blockchain expertise",
    icon: "Blocks",
    description:
      "A trust layer designed for verification, never for storing personal data.",
  },
  {
    title: "Applied cryptography",
    icon: "KeyRound",
    description:
      "Signature schemes and proof systems chosen for enterprise-grade assurance.",
  },
  {
    title: "Open standards",
    icon: "Shield",
    description:
      "Built on W3C DID and Verifiable Credentials specifications, so you are not locked into a closed format.",
  },
  {
    title: "India-first design",
    icon: "MapPin",
    description:
      "OVSE registration with UIDAI and flows shaped around Indian KYC and DPDP realities.",
  },
  {
    title: "Configurable deployment",
    icon: "Settings2",
    description:
      "Credential schemas, wallet experience and integrations tailored to your sector.",
  },
];

export const relatedReading = [
  {
    label: "decentralised identifiers",
    url: "https://blog.securedapp.io/decentralised-identifiers-digital-trust/",
  },
  {
    label: "verifiable credentials",
    url: "https://blog.securedapp.io/verifiable-credentials-digital-identity-verification/",
  },
];
