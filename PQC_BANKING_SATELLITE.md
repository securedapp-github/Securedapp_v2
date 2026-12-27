# Satellite Page Blueprint: PQC Migration for Banks (`PQC_BANKING_SATELLITE.md`)

> **Satellite Page Specification & Production Runbook**  
> **Parent Hub:** [PQC Migration as a Service](https://securedapp.io/pqc-migration-as-a-service) (`/pqc-migration-as-a-service`)  
> **Canonical Satellite URL:** `https://securedapp.io/pqc-migration-as-a-service/banking`  
> **Design System:** [PQC_SATELLITE_DESIGN_SYSTEM.md](./PQC_SATELLITE_DESIGN_SYSTEM.md) *(Institutional Risk Ledger — intentionally distinct from DPDP satellite pages)*  
> **Source Brief:** `PQC Migration Stallalite pages.pdf` (12 pages, 16 sections)  
> **Last Updated:** 2026-12-26  

---

## 1. Strategic Purpose & Target Audience

High-intent regulatory landing page tailored to **Indian Scheduled Commercial Banks (SCBs), Cooperative Banks, Regional Rural Banks (RRBs), Small Finance Banks (SFBs), and Payments Banks** planning post-quantum cryptography migration ahead of RBI's **Q-SAFE** phases and DST's **2029** Critical Information Infrastructure target.

### Key Regulatory & Technical Anchors (From Source Brief)
- **RBI Q-SAFE Expert Committee Report** (9 December 2026, public consultation): 21 recommendations grouped under **SETU**, phased across:
  - **Phase 1 — 31 December 2027:** Board-approved quantum strategy, accountable senior executive, data classified by sensitivity/retention, baseline CBOM for critical systems.
  - **Phase 2 — December 2028:** Payment networks, digital banking channels & interbank links on PQC; crypto-agile design; vendor readiness clauses.
  - **Phase 3 — December 2029:** Bank-wide PQC adoption including core banking, ATMs, and HSMs.
- **NITI Aayog & DSCI Quantum Risk Assessment Framework** (11 December 2026): 18-parameter QRA-S score (1–100), vendor-neutral prioritisation.
- **CERT-In Critical Advisory `CIAD-2026-0063`** (4 December 2026): Crypto inventory, HNDL exposure assessment, TLS 1.3 + hybrid transition.
- **DST National Roadmap (*Quantum-Safe Ecosystem in India*):** BFSI classed as Critical Information Infrastructure (`2029` target; `2033` enterprise-wide).
- **NIST PQC Standards (August 2024):** `ML-KEM` (FIPS 203), `ML-DSA` (FIPS 204), `SLH-DSA` (FIPS 205).
- **US NSA Push** (2 December 2026): Immediate transition signal for national security systems.

> **Threshold Note:** Provisional QRA-S bands list Category I at `78.0–100`. The banking brief cites *ATM, POS and card estate* at `76.0, Category I`. Keep the exact source value (`76.0, Category I`) and include a footnote explaining that QRA-S override rules and timing gates can elevate a system above its raw score band.

---

## 2. Visual Differentiation vs. DPDP Banking Satellite

To avoid looking like a clone of `/dpdp-compliance-platform/banking`:
- **Hero Layout:** Asymmetric editorial split featuring a crisp **horizontal 5-metric hairline ledger strip** (`Dec 2027`, `16%`, `18`, `2/3`, `Hybrid`) beneath a clean **RBI Q-SAFE Phase 1 countdown bar** (`31 Dec 2027`), paired with the sharp, flat-bordered **Bank Quantum Risk Register** tabular panel (no glowing blobs or floating orbs).
- **Alternating Band Cadence:** Crisp Light editorial bands (`bg-primary`) alternating with structured Midnight Navy (`bg-secondary`) ledger bands for technical artifacts (*HNDL vs. Hybrid Flow*, *ML-KEM-768 Byte-Size Scale*, *Closing CTA*).
- **Real Quantitative Diagrams:**
  1. **HNDL vs. Hybrid ML-KEM Flow Diagram** (two-lane route diagram, clean SVG connectors)
  2. **Key-Size Scale Bar** (`ML-KEM-768` 1,184 B vs. `X25519` 32 B — proportional **37:1** visual bar explaining middle-box packet fragmentation & silent fallback risk)
  3. **Interactive QRA-S Estimator** (6 presets, 6 range sliders, SVG Category I–IV dial, framework-example comparison bars)
- **Zero AI-Slop Tells:** No side-tab `border-l-4` stripes, no zero-offset emerald glow shadows, no repeating icon-in-tinted-square rows, no decorative `01/02/03` on non-sequential lists, no `animate-ping` on non-live labels.

---

## 3. Complete 16-Section Architecture

| # | Section | Surface Style | Core Elements |
| :---: | :--- | :--- | :--- |
| 1 | **Hero** | Light/Dark grid | H1 (`PQC Migration for Banks`), `QSafeCountdownTimer` (31 Dec 2027), 5-stat hairline ledger, 2 CTAs, `BankRiskRegisterMockup` (`78.3`, `76.0`, `73.5`, `13.0`) |
| 2 | **Definition** | Clean editorial band | *What Is PQC Migration for Banks?* (2 concise paragraphs, max `68ch` measure) |
| 3 | **HNDL Block** | Navy ledger (`bg-secondary`) | *Your Customer Data Is Already Being Harvested* + two-lane **Today vs. With SecureDApp (Hybrid ML-KEM + ECDHE)** flow diagram |
| 4 | **Routine Upgrade Diff** | Editorial 2-column split | *How PQC Migration Differs From a Routine Crypto Upgrade* + neutral vendor-neutral framework notice |
| 5 | **RBI Q-SAFE Roadmap** | Editorial hairline grid + table | 6 regulatory pillars + 4-row **Timeline Table** (`Dec 2027`, `Dec 2028`, `Dec 2029`, `2033`) + consultation note |
| 6 | **Priority Systems Table** | Clean full-width ledger table | 8-row **Banking Systems & Reference Scores** table + *"Who Controls the Fix: NPCI, Card Schemes or SWIFT"* panel |
| 7 | **Where Crypto Hides** | Structured hairline table | 9-row *Location / The Problem / Our Fix* audit table |
| 8 | **How We Handle It** | Module table + editorial notes | 9-row module table + 5 concise engineering principle blocks (*Discovery*, *Scores*, *Hybrid First*, *QuantumVault*, *RBI Evidence*) |
| 9 | **Core Banking Integration** | 2x2 hairline ledger + strip | CBS, HSMs (`QuantumVault`), Payment Switches/API Gateways, Mobile/Web (`PQCSuite` SDKs) + specialised systems band |
| 10 | **Performance & Security** | Navy ledger (`bg-secondary`) | **1,184 B vs. 32 B** proportional scale visual, silent-fallback warning, HSM load-testing, deployment models + *Download the Bank PQC Security Note* button |
| 11 | **Roadmap to 2029** | Ordered vertical timeline (`<ol>`) | 6 sequential phases with hairline rail (semantic ordered steps) |
| 12 | **Why Banks Choose Us** | Reused `ServiceComparisonTable` | 7-row matrix (*SecureDApp* vs. *Discovery Tool Only* vs. *Unplanned In-House Effort*) |
| 13 | **Interactive Estimator** | Interactive workbench | `BankQraEstimator`: 6 system presets, 6 accessible sliders, SVG Category I–IV dial, *Compare With Framework Examples* toggle, pre-filled CRM booking |
| 14 | **Resources** | 2-column link ledger | SecureDApp resources + official RBI, NITI Aayog, CERT-In, DST & NIST citations |
| 15 | **FAQ** | Reused `ServiceFaqAccordion` | 8 Q&As verbatim — drives `FAQPage` JSON-LD directly |
| 16 | **Closing CTA** | Navy ledger (`bg-secondary`) | *Start PQC Migration for Banks Before the Data Leaves* + 3 actions |

---

## 4. Component & File Map

```
src/
├── pages/pqc-migration-as-a-service/
│   └── banking.js                          # Route wrapper
└── pageComponents/service/PQCBanking/
    ├── data.js                             # All copy, tables, presets, FAQs, schema, metaData
    ├── QSafeCountdownTimer.jsx             # SSR-safe live timer to 31 Dec 2027 (IST)
    ├── BankRiskRegisterMockup.jsx          # Tabular hero ledger (78.3 / 76.0 / 73.5 / 13.0)
    ├── BankQraEstimator.jsx                # 6-slider indicative QRA-S estimator + SVG dial
    └── PQCBankingPage.jsx                  # 16-section page composer
```

**Reused Shared Components:**
- `src/pageComponents/service/shared/ServiceLeadModals.jsx` (add optional `prefillMessage` prop for estimator handoff)
- `src/pageComponents/service/shared/ServiceFaqAccordion.jsx`
- `src/pageComponents/service/shared/ServiceComparisonTable.jsx`
- `src/components/common/ScrollMotion.jsx`
- `src/components/common/MetaTags.js`

---

## 5. Interactive Estimator Spec (`BankQraEstimator.jsx`)

- **System Presets:**
  - `Net Banking` → targets ~`78.3` (Category I)
  - `UPI Switch` → targets ~`77–81` (high systemic & public-route exposure)
  - `Card Estate` → targets ~`76.0` (hardware/refresh lock-in)
  - `Branch VPN` → targets ~`78.4` (hosted core over public internet)
  - `Partner API` → targets ~`73.5` (Category II)
  - `Internal MIS` → targets ~`13.0` (Category IV)
- **Six Accessible Sliders (`<input type="range">`):**
  1. Traffic crosses public internet (`Route Exposure`)
  2. Data secrecy / retention horizon (`1–15+ yrs`)
  3. Who controls the fix (`Bank` → `Vendor / NPCI / Scheme`)
  4. Expected remediation lead time (`0.5–8 yrs`)
  5. Customers & systemic role (`Impact`)
  6. Hardware lock-in & evidence gaps (`Remediation Friction`)
- **Weighted Scoring Model:** Mirrors the published QRA-S group weights (`Exposure 40%`, `Remediation 20%`, `Severity 40%`) via a weighted geometric mean clamped to `1–100`, rounded to 1 decimal place — clearly labelled *Indicative estimate, not a substitute for a formal QRA-S assessment*.
- **Actions:** `Calculate Indicative Score` (focuses/highlights result readout), `Compare With Framework Examples` (reveals bar comparison against published anchors `78.4`, `78.3`, `76.0`, `73.5`, `59.7`, `13.0`), `Book a Full QRA-S Assessment` (opens `ServiceConsultationModal` pre-filled with selected system & score).

---

## 6. Resource & Download Config

| Asset | Config Key | Current Target |
| :--- | :--- | :--- |
| Bank PQC Readiness Checklist | `BANK_PQC_CHECKLIST_CONFIG` | `/assets/whitepaper/Check%20List.pdf` (NITI Aayog QRA Framework, Dec 2026 — PDF, 33.2 MB) until a bank-specific checklist PDF is supplied |
| Bank PQC Security Note | `BANK_SECURITY_NOTE_CONFIG` | `null` (CRM-gated email request until PDF is supplied) |
| Consultation Booking | `GOOGLE_CALENDAR_URL` | CRM (`sendInquiryToCRM`) → `https://calendar.app.google/DwaR8QDDAotwnafu5` |
| Blog Links (Sec 14) | Internal/external | Link to `https://blog.securedapp.io` until specific article slugs are confirmed |

---

## 7. Structured Data (`data.customSchema`)

- `@graph`: `WebPage` + `Service` + 3-level `BreadcrumbList` (`Home` → `PQC Migration as a Service` → `Banks`) + `FAQPage` mapped from the 8-item visible `faqsData` array.
- Passed exclusively via `MetaTags`'s `data.customSchema` prop (zero duplicate `FAQPage`).

---

## 8. Parent, Navigation & Sitemap Wiring

- **Parent Cross-Link:** Link *"Banks of every size"* card inside `PQCMigrationPage.jsx` to `/pqc-migration-as-a-service/banking`.
- **Sitemap:** Add `https://securedapp.io/pqc-migration-as-a-service/banking` to `public/sitemap.xml` (`priority: 0.91`, `changefreq: weekly`).
- **Navbar / Footer:** Add optional link under **Services → Security** once confirmed.
