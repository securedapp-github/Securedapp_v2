# SecureDApp — PQC Satellite Pages Design System (`PQC_SATELLITE_DESIGN_SYSTEM.md`)

> **Scope:** Parent PQC Migration page (`/pqc-migration-as-a-service`), Encryption as a Service (`/encryption-as-a-service`), and all PQC industry satellite pages (`/pqc-migration-as-a-service/banking`, `/capital-markets`, `/insurance`, `/nbfc`, `/payments`, etc.)  
> **Brand Foundation:** `design.md` + `tailwind.config.js` + `.agents/rules/securedapp-ui-seo.md`  
> **Craft Standards:** `unslop-anything` + `impeccable` (`craft-floor.md`) + `ui-ux-pro-max`  
> **Companion Spec:** Distinct from `SATELLITE_PAGE_DESIGN_SYSTEM.md` (DPDP Consent Satellite System)

---

## 1. Visual Direction: Institutional Risk Ledger (Not Another Bento SaaS Page)

DPDP satellite pages use frosted glass cards, amber countdown pills, glowing hero halos, and symmetrical icon-tile grids. **PQC Migration satellite pages intentionally look different** — calmer, sharper, and closer to a **board-level banking risk register and cryptographic audit dossier**:

| Dimension | DPDP Satellites (`SATELLITE_PAGE_DESIGN_SYSTEM.md`) | PQC Satellites (This System) |
| :--- | :--- | :--- |
| **Visual Metaphor** | Consent governance console (glass cards + bento grid) | Institutional risk register & cryptographic ledger |
| **Surface Rhythm** | Light/dark frosted glass cards on soft glows | Alternating crisp Light editorial bands & deep `bg-secondary` navy ledger bands separated by hairline rules (`border-gray-200 dark:border-white/10`) |
| **List & Feature Layout** | Same-size icon-in-tinted-square cards | Hairline editorial rows (`divide-y`), clean typographic columns, and structured matrices — cards used *only* when grouping distinct interactive artifacts or pricing tiers |
| **Shadows & Depth** | Zero-offset emerald glow halos (`0 0 20px rgba(...)`) | Directional offset neutral shadows (`0 12px 32px -12px rgba(0,25,56,0.14)`) — **no colored zero-offset glow halos** |
| **Typography Signals** | Tracked uppercase eyebrows above sections, accent word inside H1 | Headings carry their own weight without decorative kicker spam; `tabular-nums` monospace reserved strictly for **scores, byte sizes, dates, and thresholds** |
| **Data Visualizations** | Channel sync pills & consent simulator | Proportional SVG/bar visuals grounded in real standards: QRA-S Risk Register bars, HNDL vs. Hybrid pipeline diagram, `ML-KEM-768` (1,184 B) vs. `X25519` (32 B) scale bar, and interactive QRA-S dial estimator |
| **Motion** | Multi-card staggered bounces & `animate-ping` dots | Restrained exponential ease-out (`[0.16, 1, 0.3, 1]`), `transition-colors` / `transition-transform` only, zero looping decorative pulses, `<MotionConfig reducedMotion="user">` everywhere |

---

## 2. Brand Tokens (Unchanged & Strictly Enforced)

We stay 100% inside SecureDApp's Tailwind tokens (`tailwind.config.js` & `design.md`) — **zero arbitrary dark hex overrides**:

| Token | Value | Usage in PQC Satellites |
| :--- | :--- | :--- |
| `primary` | `#FFFFFF` | Light mode canvas, inverse text on dark navy ledger bands |
| `secondary` | `#001938` | Dark mode canvas, light mode primary ink, alternating midnight navy ledger bands |
| `tertiary` | `#12D576` | Primary CTA fill (with `text-secondary` for **11.4:1** contrast), active focus rings, hybrid-protected route accents, Category IV monitoring bar |
| `labelGray` | `#52525B` | Secondary body copy on light backgrounds (`>= 4.5:1` contrast) |
| Risk Category I | `red-600` / `red-500` | Immediate action (`78.0–100`, or override-elevated systems) — always paired with text label |
| Risk Category II | `orange-600` / `orange-500` | Planned action (`45.0–77.9`) — always paired with text label |
| Risk Category III | `amber-700` / `amber-500` | Lifecycle remediation (`20.0–44.9`) — always paired with text label |
| Risk Category IV | `emerald-700` / `tertiary` | Monitoring (`< 20.0`) — always paired with text label |

### Font Discipline
- **Display & Headings (`font-outfit`):** Page H1 (`text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.025em] leading-[1.1]`), section H2 (`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] leading-[1.15]`). Balanced wrapping (`text-balance`).
- **Body & Tables (`font-nunitoSans`):** Minimum `16px` (`text-base`) prose on mobile and desktop, reading measure capped at `65–75ch` (`max-w-[68ch]`), line-height `1.65`.
- **Controls & Primary Metrics (`font-poppins`):** Button labels, tier names, category labels.
- **Measurements & Code (`font-mono tabular-nums`):** QRA-S scores (`78.3`, `13.0`), byte sizes (`1,184 B`, `32 B`), countdown digits, advisory IDs (`CIAD-2026-0063`), NIST FIPS references. Never monospace as decoration.

---

## 3. Anti-Slop & Craft Floor Checklist (Mandatory on All PQC Pages)

Rules synthesized from `unslop-anything`, `impeccable` (`craft-floor.md`), and `ui-ux-pro-max`:

### Hard Bans (Never Ship)
- **No one-sided accent stripes** (`border-l-4`, `border-t-4`, inset side bars) on rounded boxes. Use a full hairline border, subtle hue tint, or inline heading/icon instead.
- **No zero-offset colored glow shadows** (`shadow-[0_0_20px_rgba(...)]`). Use offset neutral shadows (`shadow-lg shadow-secondary/10` or `shadow-[0_12px_32px_-12px_rgba(0,25,56,0.16)]`).
- **No gradient text** (`bg-clip-text text-transparent`) or decorative blurred orbs behind every section.
- **No decorative icon-in-tinted-square grids** repeating across every row and card. Use clean inline icons (`w-4 h-4` / `w-5 h-5`, uniform stroke) or pure typographic hierarchy.
- **No fake urgency or decorative looping motion:** No `animate-ping` or `animate-pulse` on static/preview badges. Only animate actual live timers (digits update every 1s) or loading spinners.
- **No `transition-all` or `hover:scale` card bounces.** Use `transition-colors` / `transition-transform`.
- **No clickable `<div>` elements.** Every interactive trigger is a semantic `<button>` or `<Link>` / `<a>`.
- **No nested cards** (card inside card inside card). Use hairline dividers (`border-t` / `divide-y`) inside containers instead.
- **No decorative `01 / 02 / 03` numbering** on non-sequential lists. Keep numbers strictly for ordered steps (`1. Set Up Governance` → `6. Lock In Vendors`).
- **No tracked uppercase eyebrow/kicker spam** above every section H2. Let H2 headings speak directly.
- **No `emoji` or Unicode symbols standing in for icons.** Use `lucide-react` icons with `sr-only` text backups for table checks/crosses.
- **No middle-dot meta soup** or glued arrows in raw text strings (`"Get a Custom Quote →"` → text `"Get a Custom Quote"` + icon only where navigation warrants it).
- **No invented metrics, testimonials, or logos.** Every number must come from the provided brief, NITI Aayog QRA Framework, RBI Q-SAFE report, or CERT-In advisory (or be explicitly marked *Indicative*).

### Required Craft Details
- **Browser surfaces themed from palette:** `selection:bg-tertiary/25 selection:text-secondary dark:selection:text-white`, consistent `underline-offset-4` on inline links, styled accessible `<input type="range">` sliders.
- **Touch & keyboard accessibility:** Minimum `44px` hit height (`min-h-[44px]`) on buttons, toggles, accordion rows, and slider thumbs; visible `focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2` rings; full Escape-to-close on modals.
- **Responsive tables:** Always wrap multi-column tables in `overflow-x-auto` with a sensible `min-w-[640px]` and sticky left column optional for wide comparison tables. Never cause page-level horizontal overflow at `375px` / `390px`.
- **No color-only status:** Every Category I–IV indicator pairs colour with both its category name (`Category I`) and score band (`78.0–100`).
- **Contrast >= 4.5:1** for body, secondary, and placeholder text in both Light and Dark modes (never gray-on-colored-surface).
- **Hydration safety:** Live countdowns and ticking client previews render deterministic initial values on SSR and update inside `useEffect` (`suppressHydrationWarning` only on dynamic digits).

---

## 4. Structured Data & SEO Architecture

- **Single `FAQPage` rule (`.agents/rules/securedapp-ui-seo.md`):** Pass all page JSON-LD strictly through `MetaTags`'s `data.customSchema` prop (never alongside `<MetaTags />` inside `<Head>`).
- **Standard `@graph` per satellite page:**
  1. `WebPage` (canonical URL, `inLanguage: "en-IN"`, `dateModified`)
  2. `Service` (`provider: SecureDApp / Vettedcode Technologies India Pvt. Ltd.`, `areaServed: India`, sector `BusinessAudience`)
  3. `BreadcrumbList` (`Home` → `PQC Migration as a Service` → `[Sector]`)
  4. `FAQPage` derived programmatically from the visible `faqsData` array
- **One `<h1>` per page**, ordered `<h2>` → `<h3>` hierarchy with zero skipped levels.
- **Canonical URL pattern:** `/pqc-migration-as-a-service/<sector>` (lowercase, hyphenated, no trailing slash).

---

## 5. Applying This Standard to Existing Pages (Parity Rule)

When touching existing parent/sibling service pages (`/pqc-migration-as-a-service`, `/encryption-as-a-service`, `src/pageComponents/service/shared/*`), align them with Section 3:
1. Replace `glow-shadow` zero-offset emerald halos with directional offset shadows.
2. Replace clickable backdrop `<div>` elements in `ServiceLeadModals.jsx` with proper keyboard-accessible overlay handling.
3. Replace repeating `icon-tile` squares and decorative `01 / 02 / 03` badges on unordered challenge lists with crisp typographic rows / inline icons.
4. Remove `animate-ping` from static preview labels and remove glued arrow characters inside data strings.
5. Keep user-approved copy verbatim while improving visual restraint, scannability, contrast, and focus styling.

---

## 6. Verification Gate (Run Before Declaring Any PQC Page Done)

1. `node "<unslop-skill-dir>/scripts/detect.js" <page-dirs> --platform web --json` — triage every finding and fix all accessibility, motion, and genuine AI-slop hits.
2. `npm run build` — verify clean static prerender (`○`) of every route.
3. Compiled HTML check — exactly one `<h1>`, exact canonical URL, exactly one `FAQPage` with matching question count, zero duplicate schemas.
4. Light & Dark visual review at `390px`, `768px`, `1280px`, `1440px` with zero horizontal page overflow and clean keyboard Tab navigation.
