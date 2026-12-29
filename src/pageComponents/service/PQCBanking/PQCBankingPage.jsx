"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  ExternalLink,
  AlertTriangle,
  ShieldCheck,
  FileText,
  KeyRound,
  PenTool,
  Layers,
  Building2,
  Network,
  Radar,
  Scale,
  KeySquare,
  FileCheck2,
  Cpu,
} from "lucide-react";
import Navbar from "../../../components/navbar/Navbar";
import Footer from "../../../components/footer/footer";
import MetaTags from "../../../components/common/MetaTags";
import BookMeetCta from "../../../components/common/bookMeetCta";
import { ScrollProgressBar, Reveal } from "../../../components/common/ScrollMotion";
import ServiceComparisonTable from "../shared/ServiceComparisonTable";
import ServiceFaqAccordion from "../shared/ServiceFaqAccordion";
import {
  ServiceConsultationModal,
  ChecklistLeadModal,
} from "../shared/ServiceLeadModals";
import QSafeCountdownTimer from "./QSafeCountdownTimer";
import BankRiskRegisterMockup from "./BankRiskRegisterMockup";
import BankQraEstimator from "./BankQraEstimator";
import GsapPinnedRoadmapStack from "../PQCSatellite/GsapPinnedRoadmapStack";
import GsapKeySizeScale from "../PQCSatellite/GsapKeySizeScale";
import ChapterRuleDivider from "../PQCSatellite/slides/ChapterRuleDivider";
import {
  CursorFollowerRing,
  AmbientGridSpotlight,
  SpotlightCard,
  TiltSheenFrame,
  MagneticWrap,
} from "../PQCSatellite/CursorLiveLayer";
import {
  metaData,
  BANK_PQC_CHECKLIST_CONFIG,
  BANK_SECURITY_NOTE_CONFIG,
  heroStats,
  regulatoryCards,
  migrationTimeline,
  prioritySystems,
  hiddenCryptoRows,
  bankModules,
  engineeringPrinciples,
  integrationLayers,
  roadmapSteps,
  comparisonColumns,
  comparisonRows,
  securedappResources,
  officialSources,
  faqsData,
} from "./data";

function scoreToneClass(tone) {
  if (tone === "cat1") {
    return "bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/25";
  }
  if (tone === "cat2") {
    return "bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-500/25";
  }
  if (tone === "cat4") {
    return "bg-tertiary/10 text-emerald-800 dark:text-tertiary border-tertiary/30";
  }
  return "bg-gray-100 dark:bg-white/[0.06] text-secondary dark:text-gray-200 border-gray-200 dark:border-white/15";
}

const focusOptions = [
  "Banking Quantum Risk Assessment",
  "Full QRA-S Assessment (18 Parameters)",
  "RBI Q-SAFE Phase 1 Readiness",
  "Hybrid TLS & Payment Path Benchmarking",
  "QuantumVault HSM & Key Migration",
];

export default function PQCBankingPage() {
  const [isConsultOpen, setIsConsultOpen] = useState(false);
  const [consultFocus, setConsultFocus] = useState(focusOptions[0]);
  const [prefillMessage, setPrefillMessage] = useState("");
  const [resourceModal, setResourceModal] = useState(null); // "checklist" | "security-note" | null

  const openConsultation = (focus = focusOptions[0], note = "") => {
    setConsultFocus(focus);
    setPrefillMessage(note);
    setIsConsultOpen(true);
  };

  const handleBookFromEstimator = (systemLabel, score, categoryShort) => {
    openConsultation(
      "Full QRA-S Assessment (18 Parameters)",
      `Indicative Estimator Result: ${systemLabel} scored ${score.toFixed(1)} (${categoryShort}). Requesting a full 18-parameter QRA-S assessment.`
    );
  };

  const activeResource =
    resourceModal === "security-note" ? BANK_SECURITY_NOTE_CONFIG : BANK_PQC_CHECKLIST_CONFIG;

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-primary dark:bg-secondary font-nunitoSans text-secondary dark:text-white selection:bg-tertiary/25 selection:text-secondary dark:selection:text-white transition-colors duration-200 min-h-screen overflow-x-clip">
        <MetaTags data={metaData} />
        <CursorFollowerRing />
        <ScrollProgressBar />
        <Navbar />

        <main>
          {/* SECTION 1: HERO — Central Bank Broadsheet Masthead & Risk Desk */}
          <AmbientGridSpotlight className="pt-28 pb-16 sm:pb-20 bg-primary dark:bg-secondary bg-grid border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              {/* Full-width Broadsheet Masthead with Double Hairline Rule */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="border-t-2 border-b border-secondary dark:border-white/30 py-6 sm:py-8 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-200 dark:border-white/10 text-[11px] font-mono uppercase tracking-[0.14em] text-labelGray dark:text-gray-300">
                  <span className="font-semibold text-emerald-800 dark:text-tertiary">
                    Post-quantum security for Indian banks
                  </span>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums">
                    <span>EDITION: QRA-S / RBI Q-SAFE</span>
                    <span aria-hidden="true" className="text-gray-300 dark:text-white/20">|</span>
                    <span>HORIZON: DEC 2027 – DEC 2029</span>
                  </div>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[3.75rem] font-bold font-outfit leading-[1.05] tracking-[-0.025em] text-secondary dark:text-white text-balance">
                  PQC Migration for Banks
                </h1>
              </motion.div>

              {/* Horizontal 5-Metric Broadsheet Ticker Strip */}
              <div className="border-b border-gray-200 dark:border-white/10 pb-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-gray-200 dark:divide-white/10">
                {heroStats.map((stat) => (
                  <SpotlightCard
                    key={stat.value}
                    className="py-4 sm:px-5 first:sm:pl-0 last:sm:pr-0 rounded-md border border-transparent"
                  >
                    <div className="font-mono font-bold text-2xl sm:text-3xl tabular-nums text-secondary dark:text-white tracking-tight">
                      {stat.value}
                    </div>
                    <p className="text-xs sm:text-sm text-labelGray dark:text-gray-300 leading-snug mt-1.5">
                      {stat.label}
                    </p>
                  </SpotlightCard>
                ))}
              </div>

              {/* Asymmetric 12-Col Risk Desk */}
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start pt-2">
                {/* Left Editorial Column */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-7 space-y-6"
                >
                  <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-[1.65] max-w-[66ch]">
                    Log in to any Indian bank&apos;s app. In the half second before your balance shows up, your phone and the bank&apos;s server quietly agree on a secret key, and nine times out of ten they do it with RSA or elliptic curve maths. UPI works the same way. So does the VPN from a branch in Nashik to the data centre in Navi Mumbai, and the chip on your debit card. A large enough quantum computer would walk straight through all of that. We handle PQC migration for banks from the first scan to the last cutover: find every key, rank every system with NITI Aayog&apos;s Quantum Risk Assessment Framework, fix the frightening ones before the boring ones. RBI&apos;s Q-SAFE dates (December 2027, 2028, 2029) set the pace.
                  </p>

                  <div className="pt-1">
                    <QSafeCountdownTimer />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                    <MagneticWrap className="w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={() => openConsultation("Banking Quantum Risk Assessment")}
                        className="w-full min-h-[48px] px-7 py-3.5 rounded-xl bg-tertiary text-secondary font-poppins font-semibold text-sm sm:text-base hover:brightness-110 transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2"
                      >
                        <span>Book a Banking Quantum Risk Assessment</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </button>
                    </MagneticWrap>

                    <button
                      type="button"
                      onClick={() => setResourceModal("checklist")}
                      className="min-h-[48px] px-6 py-3.5 rounded-xl bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-secondary dark:text-white font-poppins font-semibold text-sm sm:text-base hover:border-tertiary transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2"
                    >
                      <Download className="w-4 h-4 text-emerald-700 dark:text-tertiary shrink-0" aria-hidden="true" />
                      <span>Download the Bank PQC Readiness Checklist</span>
                    </button>
                  </div>
                </motion.div>

                {/* Right Register Panel */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-5"
                >
                  <TiltSheenFrame>
                    <BankRiskRegisterMockup />
                  </TiltSheenFrame>
                </motion.div>
              </div>
            </div>
          </AmbientGridSpotlight>

          {/* SECTION 2: DEFINITION */}
          <AmbientGridSpotlight className="py-20 sm:py-24 bg-primary dark:bg-secondary bg-grid border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <Reveal className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold font-outfit tracking-[-0.02em] leading-[1.12] text-secondary dark:text-white text-balance">
                    What Is PQC Migration for Banks?
                  </h2>

                  {/* Visual Anchor: NIST August 2024 Standards Trio */}
                  <div className="divide-y divide-gray-200 dark:divide-white/10 border border-gray-200 dark:border-white/15 rounded-2xl overflow-hidden bg-white/80 dark:bg-white/[0.04]">
                    {[
                      {
                        icon: KeyRound,
                        code: "FIPS 203",
                        alg: "ML-KEM",
                        role: "Key exchange",
                      },
                      {
                        icon: PenTool,
                        code: "FIPS 204",
                        alg: "ML-DSA",
                        role: "Digital signatures",
                      },
                      {
                        icon: ShieldCheck,
                        code: "FIPS 205",
                        alg: "SLH-DSA",
                        role: "Hash-based signatures",
                      },
                    ].map((std) => {
                      const Icon = std.icon;
                      return (
                        <SpotlightCard
                          key={std.code}
                          className="px-5 py-4 flex items-center justify-between gap-4 border-transparent"
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <Icon
                              className="w-5 h-5 text-emerald-700 dark:text-tertiary shrink-0"
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <div className="font-outfit font-bold text-base text-secondary dark:text-white leading-tight">
                                {std.alg}
                              </div>
                              <div className="text-xs font-nunitoSans text-labelGray dark:text-gray-300 mt-0.5">
                                {std.role}
                              </div>
                            </div>
                          </div>
                          <span className="font-mono font-semibold text-xs tabular-nums px-2.5 py-1 rounded bg-tertiary/10 border border-tertiary/30 text-emerald-800 dark:text-tertiary shrink-0">
                            {std.code}
                          </span>
                        </SpotlightCard>
                      );
                    })}
                  </div>
                </div>

                <SpotlightCard className="lg:col-span-7 p-7 sm:p-9 rounded-2xl bg-white/85 dark:bg-white/[0.04] border border-gray-200 dark:border-white/15 shadow-lg shadow-secondary/5 dark:shadow-black/25">
                  <div className="space-y-4 text-base sm:text-lg font-nunitoSans text-labelGray dark:text-gray-300 leading-[1.72] max-w-[68ch]">
                    <p>
                      PQC migration for banks means retiring RSA and ECC wherever your bank uses them and putting quantum-resistant algorithms in their place. The replacements already exist. NIST finished the first three standards in August 2024: ML-KEM (FIPS 203) for key exchange, ML-DSA (FIPS 204) and SLH-DSA (FIPS 205) for signatures.
                    </p>
                    <p className="font-outfit font-semibold text-secondary dark:text-white">
                      So the algorithm question is settled. Annoyingly, that was the small question.
                    </p>
                    <p>
                      The big one is where all this cryptography actually lives inside a bank that has been bolting on systems since the nineties. Then you have to decide what goes first. And then you change a handshake inside a UPI flow that has a couple of hundred milliseconds to complete, without a single customer seeing &ldquo;transaction declined&rdquo;. Most of the effort goes there, plus the paperwork that convinces your board and RBI you did it properly.
                    </p>
                  </div>
                </SpotlightCard>
              </Reveal>
            </div>
          </AmbientGridSpotlight>

          {/* SECTION 3: HNDL BLOCK — Midnight Navy Ledger Band */}
          <AmbientGridSpotlight livingBand darkSurface className="py-20 sm:py-24 bg-secondary text-white border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <Reveal className="max-w-3xl space-y-4">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit tracking-[-0.02em] leading-[1.12] text-white text-balance">
                  Your Customer Data Is Already Being Harvested
                </h2>
                <p className="text-base sm:text-lg text-gray-200 leading-[1.7]">
                  The attack doesn&apos;t wait for the quantum computer. It only needs disk space.
                </p>
                <p className="text-base sm:text-lg text-gray-300 leading-[1.7]">
                  Someone records your encrypted traffic today, stores it cheaply, and decrypts it whenever the hardware catches up. The industry nickname is &ldquo;harvest now, decrypt later.&rdquo; It sounds like a thriller plot until you list what crosses a bank&apos;s network on an ordinary Tuesday: Aadhaar-linked KYC, home loan files, salary credits, a decade of statements for crores of customers.
                </p>
                <p className="text-base sm:text-lg text-gray-300 leading-[1.7]">
                  A lot of that still needs to be private in 2036. Copied last week? Then for all practical purposes it&apos;s already gone. Nobody will tell you, of course.
                </p>
                <p className="text-base sm:text-lg text-gray-200 leading-[1.7]">
                  CERT-In flagged exactly this in its critical advisory of <span className="font-mono">4 December 2026</span>, and it&apos;s why we start PQC migration for banks with long-lived data travelling over public routes.
                </p>
              </Reveal>

              {/* Two-Lane Route Flow Diagram */}
              <Reveal delay={0.05}>
                <div className="rounded-2xl border border-white/15 bg-black/20 divide-y divide-white/10 overflow-hidden">
                  {/* Lane 1: Today */}
                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="flex items-center gap-2 text-sm font-outfit font-bold text-red-300">
                      <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Today: Exposed Route</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs sm:text-sm">
                      {[
                        "Customer device",
                        "Internet",
                        "API gateway (RSA / ECDHE today)",
                        "Attacker stores ciphertext",
                        "Future quantum decryption",
                      ].map((step, i, arr) => (
                        <React.Fragment key={step}>
                          <span
                            className={`px-3 py-2 rounded-lg border ${
                              i >= 3
                                ? "bg-red-500/15 border-red-400/40 text-red-200"
                                : "bg-white/[0.06] border-white/15 text-gray-100"
                            }`}
                          >
                            {step}
                          </span>
                          {i < arr.length - 1 && (
                            <ArrowRight className="w-4 h-4 text-gray-400 shrink-0" aria-hidden="true" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Lane 2: With SecureDApp */}
                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="flex items-center gap-2 text-sm font-outfit font-bold text-tertiary">
                      <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>With SecureDApp: Hybrid Protected Route</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs sm:text-sm">
                      {[
                        "Customer device",
                        "Hybrid ML-KEM + ECDHE",
                        "API gateway",
                        "Ciphertext stays useless",
                      ].map((step, i, arr) => (
                        <React.Fragment key={step}>
                          <span
                            className={`px-3 py-2 rounded-lg border ${
                              i === arr.length - 1
                                ? "bg-tertiary/15 border-tertiary/45 text-tertiary"
                                : "bg-white/[0.06] border-white/15 text-gray-100"
                            }`}
                          >
                            {step}
                          </span>
                          {i < arr.length - 1 && (
                            <ArrowRight className="w-4 h-4 text-tertiary shrink-0" aria-hidden="true" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </AmbientGridSpotlight>

          {/* SECTION 4: ROUTINE UPGRADE COMPARISON */}
          <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <Reveal className="max-w-3xl">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit tracking-[-0.02em] leading-[1.12] text-secondary dark:text-white text-balance">
                  How PQC Migration Differs From a Routine Crypto Upgrade
                </h2>
              </Reveal>

              <Reveal className="grid md:grid-cols-2 gap-6">
                <SpotlightCard className="p-7 sm:p-8 rounded-2xl bg-gray-50/80 dark:bg-white/[0.03] border border-gray-200 dark:border-white/15 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-outfit font-bold text-xl text-secondary dark:text-white">
                        A routine upgrade
                      </h3>
                      <span className="font-mono text-xs tabular-nums px-2.5 py-1 rounded border border-gray-300 dark:border-white/15 text-labelGray dark:text-gray-300 shrink-0">
                        1 layer
                      </span>
                    </div>
                    <p className="text-base text-labelGray dark:text-gray-300 leading-[1.7]">
                      You might be thinking, &ldquo;We&apos;ve done this before.&rdquo; True enough. Banks buried SSL 3.0, got rid of SHA-1, dragged everyone onto TLS 1.2. Painful weekends, but survivable.
                    </p>
                    <p className="text-base text-labelGray dark:text-gray-300 leading-[1.7]">
                      A routine upgrade sits in one layer. Vendor ships a patch, your team tests it, change window, done.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-200 dark:border-white/10 flex flex-wrap gap-2">
                    {["SSL 3.0", "SHA-1", "TLS 1.2 patch"].map((chip) => (
                      <span
                        key={chip}
                        className="text-xs font-mono px-2.5 py-1 rounded bg-white dark:bg-white/[0.05] border border-gray-200 dark:border-white/10 text-labelGray dark:text-gray-300"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>

                <SpotlightCard className="p-7 sm:p-8 rounded-2xl bg-white dark:bg-secondary border border-tertiary/40 shadow-lg shadow-secondary/5 dark:shadow-black/25 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Layers className="w-5 h-5 text-emerald-700 dark:text-tertiary shrink-0" aria-hidden="true" />
                        <h3 className="font-outfit font-bold text-xl text-secondary dark:text-white">
                          PQC migration for banks
                        </h3>
                      </div>
                      <span className="font-mono font-semibold text-xs tabular-nums px-2.5 py-1 rounded bg-tertiary/10 border border-tertiary/35 text-emerald-800 dark:text-tertiary shrink-0">
                        6+ layers
                      </span>
                    </div>
                    <p className="text-base text-labelGray dark:text-gray-300 leading-[1.7]">
                      PQC migration for banks is a different animal because it lands on every layer at once: channels, cards, HSMs, interbank messaging, fintech APIs, and that internal PKI nobody has dared to touch since 2014. Keys grow, so firewalls and load balancers start misbehaving. Some of the fixes belong to NPCI, the card schemes or SWIFT, who move at their own speed. And it never really closes, because the standards will shift again. Budget for a multi-year programme. Skip the go-live party.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-200 dark:border-white/10 flex flex-wrap gap-2">
                    {["Channels", "Cards", "HSMs", "Interbank", "Fintech APIs", "Internal PKI"].map(
                      (chip) => (
                        <span
                          key={chip}
                          className="text-xs font-mono px-2.5 py-1 rounded bg-tertiary/10 border border-tertiary/30 text-emerald-800 dark:text-tertiary"
                        >
                          {chip}
                        </span>
                      )
                    )}
                  </div>
                </SpotlightCard>
              </Reveal>

              <Reveal>
                <div className="p-6 rounded-xl bg-tertiary/[0.05] border border-tertiary/30 text-sm sm:text-base text-secondary dark:text-gray-200 leading-relaxed max-w-4xl">
                  The NITI Aayog framework is vendor-neutral on purpose. It ranks what to fix and leaves algorithms and engineering to each bank. Our service picks up from there. We use its method; it doesn&apos;t endorse us or anybody else.
                </div>
              </Reveal>
            </div>
          </section>

          <ChapterRuleDivider label="REGULATORY & PRIORITY LEDGER" />

          {/* SECTION 5: RBI Q-SAFE ROADMAP */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
              <Reveal className="max-w-3xl space-y-4">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit tracking-[-0.02em] leading-[1.12] text-secondary dark:text-white text-balance">
                  What the RBI Q-SAFE Roadmap Changes for Banks
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-[1.7]">
                  December 2026 moved fast. On the 9th, RBI published its Q-SAFE expert committee report for public comment, with 21 recommendations grouped under something called SETU and a target of a quantum-safe financial sector by 2029. Two days later NITI Aayog and DSCI released the Quantum Risk Assessment Framework. Before that month, PQC migration for banks was conference talk. Now there&apos;s a calendar.
                </p>
              </Reveal>

              {/* Hairline Editorial Grid (no rounded card boxes) */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-gray-200 dark:border-white/10">
                {regulatoryCards.map((item) => (
                  <SpotlightCard
                    key={item.title}
                    className="p-7 border-r border-b border-gray-200 dark:border-white/10 bg-white/70 dark:bg-transparent space-y-3"
                  >
                    <h3 className="text-lg sm:text-xl font-bold font-outfit text-secondary dark:text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-labelGray dark:text-gray-300 leading-[1.65] mt-3">
                      {item.body}
                    </p>
                  </SpotlightCard>
                ))}
              </div>

              {/* Timeline Table */}
              <Reveal className="space-y-4">
                <h3 className="text-2xl sm:text-3xl font-bold font-outfit text-secondary dark:text-white">
                  PQC Migration Timeline for Banks
                </h3>
                <div className="md:hidden space-y-3">
                  {migrationTimeline.map((row) => (
                    <div
                      key={row.milestone}
                      className="p-4 rounded-xl bg-white dark:bg-secondary border border-gray-200 dark:border-white/15 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-bold tabular-nums text-sm text-secondary dark:text-tertiary">
                          {row.milestone}
                        </span>
                        <span className="text-xs font-medium text-labelGray dark:text-gray-400">
                          {row.source}
                        </span>
                      </div>
                      <p className="text-sm text-labelGray dark:text-gray-200 leading-relaxed">
                        {row.deliverable}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="hidden md:block bg-white dark:bg-secondary border border-gray-200 dark:border-white/15 rounded-2xl overflow-hidden shadow-md shadow-secondary/5">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left border-collapse">
                      <thead>
                        <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-secondary">
                          <th className="py-4 px-6 font-outfit font-bold text-sm text-secondary dark:text-white">
                            Milestone
                          </th>
                          <th className="py-4 px-6 font-outfit font-bold text-sm text-secondary dark:text-white">
                            What Banks Should Have Done
                          </th>
                          <th className="py-4 px-6 font-outfit font-bold text-sm text-secondary dark:text-white">
                            Source
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 dark:divide-white/10">
                        {migrationTimeline.map((row) => (
                          <tr key={row.milestone}>
                            <td className="py-4 px-6 font-mono font-bold tabular-nums text-sm text-secondary dark:text-tertiary whitespace-nowrap align-top">
                              {row.milestone}
                            </td>
                            <td className="py-4 px-6 text-sm sm:text-base text-labelGray dark:text-gray-200 leading-relaxed">
                              {row.deliverable}
                            </td>
                            <td className="py-4 px-6 text-sm font-medium text-secondary dark:text-gray-300 align-top">
                              {row.source}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <p className="text-sm text-labelGray dark:text-gray-400 leading-relaxed max-w-5xl">
                  Note: Q-SAFE is a committee report out for consultation, not yet a circular. Still, its dates mirror DST&apos;s national roadmap, which already classes BFSI as Critical Information Infrastructure, and on 2 December 2026 the US NSA told national security systems to move to PQC immediately. We treat 2029 as the last acceptable date in PQC migration for banks. Earlier is better.
                </p>
              </Reveal>
            </div>
          </section>

          {/* SECTION 6: PRIORITY TABLE */}
          <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <Reveal className="max-w-3xl space-y-4">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit tracking-[-0.02em] leading-[1.12] text-secondary dark:text-white text-balance">
                  Which Banking Systems Need PQC First and Which Can Wait
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-[1.7]">
                  Some systems need attention this quarter. Others can sit tight until their next refresh. Helpfully, the NITI Aayog framework scores a handful of Indian banking examples, and we use those numbers as anchors when planning PQC migration for banks of any size.
                </p>
              </Reveal>

              <Reveal>
                <div className="md:hidden space-y-3">
                  {prioritySystems.map((row) => (
                    <div
                      key={row.system}
                      className="p-4 rounded-xl bg-white dark:bg-secondary border border-gray-200 dark:border-white/15 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-outfit font-semibold text-base text-secondary dark:text-white">
                          {row.system}
                        </span>
                        <span
                          className={`inline-block font-mono font-semibold tabular-nums text-xs px-2.5 py-1 rounded border ${scoreToneClass(
                            row.tone
                          )}`}
                        >
                          {row.score}
                        </span>
                      </div>
                      <p className="text-xs text-labelGray dark:text-gray-300 leading-relaxed">
                        <span className="font-semibold text-secondary dark:text-white">Crypto: </span>
                        {row.crypto}
                      </p>
                      <p className="text-xs text-secondary dark:text-gray-200 leading-relaxed">
                        <span className="font-semibold">Action: </span>
                        {row.action}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="hidden md:block bg-white dark:bg-secondary border border-gray-200 dark:border-white/15 rounded-2xl overflow-hidden shadow-md shadow-secondary/5">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[780px] text-left border-collapse">
                      <thead>
                        <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-secondary">
                          <th className="py-4 px-5 font-outfit font-bold text-sm text-secondary dark:text-white">
                            Banking System
                          </th>
                          <th className="py-4 px-5 font-outfit font-bold text-sm text-secondary dark:text-white">
                            Quantum-Vulnerable Cryptography
                          </th>
                          <th className="py-4 px-5 font-outfit font-bold text-sm text-secondary dark:text-white">
                            Framework Reference Score
                          </th>
                          <th className="py-4 px-5 font-outfit font-bold text-sm text-secondary dark:text-white">
                            What SecureDApp Does
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 dark:divide-white/10">
                        {prioritySystems.map((row) => (
                          <tr key={row.system}>
                            <td className="py-4 px-5 font-outfit font-semibold text-sm sm:text-base text-secondary dark:text-white align-top">
                              {row.system}
                            </td>
                            <td className="py-4 px-5 text-sm text-labelGray dark:text-gray-300 align-top">
                              {row.crypto}
                            </td>
                            <td className="py-4 px-5 align-top whitespace-nowrap">
                              <span
                                className={`inline-block font-mono font-semibold tabular-nums text-xs px-2.5 py-1 rounded border ${scoreToneClass(
                                  row.tone
                                )}`}
                              >
                                {row.score}
                              </span>
                            </td>
                            <td className="py-4 px-5 text-sm text-secondary dark:text-gray-200 align-top">
                              {row.action}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <p className="text-xs text-labelGray dark:text-gray-400 mt-3">
                  *Override rules and timing gates in the QRA-S methodology can lift a hardware-locked system below 78.0 into Category I.
                </p>
              </Reveal>

              <Reveal>
                <div className="p-7 sm:p-8 rounded-2xl bg-gray-50/80 dark:bg-white/[0.03] border border-gray-200 dark:border-white/15 space-y-6">
                  <h3 className="text-xl sm:text-2xl font-bold font-outfit text-secondary dark:text-white">
                    Who Controls the Fix: When NPCI, Card Schemes or SWIFT Own the Timeline
                  </h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <SpotlightCard className="p-5 rounded-xl bg-white dark:bg-secondary border border-tertiary/35 space-y-2">
                      <div className="flex items-center gap-2 font-outfit font-bold text-sm text-emerald-800 dark:text-tertiary">
                        <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Bank-Owned (Fix Directly)</span>
                      </div>
                      <p className="text-xs font-nunitoSans text-labelGray dark:text-gray-300">
                        Channels, gateways, branch VPNs, APIs, internal PKI, HSM estate
                      </p>
                    </SpotlightCard>

                    <SpotlightCard className="p-5 rounded-xl bg-white dark:bg-secondary border border-gray-200 dark:border-white/15 space-y-2">
                      <div className="flex items-center gap-2 font-outfit font-bold text-sm text-secondary dark:text-white">
                        <Network className="w-4 h-4 text-emerald-700 dark:text-tertiary shrink-0" aria-hidden="true" />
                        <span>Shared Rails (Prepare &amp; Track Dates)</span>
                      </div>
                      <p className="text-xs font-nunitoSans text-labelGray dark:text-gray-300">
                        NPCI (UPI), card scheme specs, SWIFT &amp; RBI interbank rails
                      </p>
                    </SpotlightCard>
                  </div>

                  <div className="space-y-3 text-base text-labelGray dark:text-gray-300 leading-[1.7] max-w-[75ch]">
                    <p>
                      Plenty of your riskiest plumbing isn&apos;t really yours. Card crypto follows the scheme spec. UPI runs through NPCI. Interbank messaging leans on SWIFT and RBI&apos;s rails. The framework gives this its own parameter, &ldquo;control of the fix,&rdquo; and it ends up shaping the whole plan.
                    </p>
                    <p>
                      Where you own the system, you fix it. Where somebody else owns it, you prepare, test in a sandbox and keep chasing them for dates. We put those two lists next to each other, so a board member can tell at a glance whether a delay is the bank&apos;s fault or NPCI&apos;s. That alone can save you an uncomfortable meeting. It&apos;s also the reason PQC migration for banks behaves so differently from, say, a hospital chain&apos;s: half the estate rides on shared rails.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* SECTION 7: WHERE CRYPTO HIDES */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <Reveal className="max-w-3xl space-y-4">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit tracking-[-0.02em] leading-[1.12] text-secondary dark:text-white text-balance">
                  Where Quantum-Vulnerable Cryptography Hides in a Bank
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-[1.7]">
                  Request a crypto inventory and what usually arrives is a spreadsheet of SSL certificates, maybe forty rows long. Real discovery finds several times that. These are the corners we poke into first during PQC migration for banks.
                </p>
              </Reveal>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {hiddenCryptoRows.map((row) => (
                  <SpotlightCard
                    key={row.location}
                    className="p-6 rounded-2xl bg-white dark:bg-secondary border border-gray-200 dark:border-white/15 flex flex-col justify-between gap-4 shadow-sm shadow-secondary/5"
                  >
                    <div className="space-y-3">
                      <h3 className="font-outfit font-bold text-lg text-secondary dark:text-white leading-snug">
                        {row.location}
                      </h3>
                      <p className="text-sm font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                        {row.problem}
                      </p>
                    </div>
                    <div className="pt-3.5 border-t border-gray-200 dark:border-white/10 space-y-1">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-emerald-800 dark:text-tertiary">
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Our Fix</span>
                      </span>
                      <p className="text-sm font-nunitoSans font-medium text-secondary dark:text-gray-100 leading-relaxed">
                        {row.fix}
                      </p>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 8: HOW WE HANDLE IT */}
          <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
              <Reveal className="max-w-3xl space-y-4">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit tracking-[-0.02em] leading-[1.12] text-secondary dark:text-white text-balance">
                  How SecureDApp Runs PQC Migration for Banks
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-[1.7]">
                  We kept the framework&apos;s loop (find, rank, fix, keep watching) because, frankly, it&apos;s the right loop. Inside a bank, it breaks down into these modules.
                </p>
              </Reveal>

              <Reveal>
                <div className="md:hidden space-y-3">
                  {bankModules.map((row) => (
                    <div
                      key={row.module}
                      className="p-4 rounded-xl bg-white dark:bg-secondary border border-gray-200 dark:border-white/15 space-y-1.5"
                    >
                      <div className="font-outfit font-semibold text-sm text-secondary dark:text-white">
                        {row.module}
                      </div>
                      <p className="text-xs text-labelGray dark:text-gray-300 leading-relaxed">
                        {row.delivers}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="hidden md:block bg-white dark:bg-secondary border border-gray-200 dark:border-white/15 rounded-2xl overflow-hidden shadow-md shadow-secondary/5">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px] text-left border-collapse">
                      <thead>
                        <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-secondary">
                          <th className="py-4 px-6 font-outfit font-bold text-sm text-secondary dark:text-white w-1/3">
                            Module
                          </th>
                          <th className="py-4 px-6 font-outfit font-bold text-sm text-secondary dark:text-white">
                            What It Delivers
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 dark:divide-white/10">
                        {bankModules.map((row) => (
                          <tr key={row.module}>
                            <td className="py-4 px-6 font-outfit font-semibold text-sm sm:text-base text-secondary dark:text-white">
                              {row.module}
                            </td>
                            <td className="py-4 px-6 text-sm sm:text-base text-labelGray dark:text-gray-300">
                              {row.delivers}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </Reveal>

              {/* Bento Spotlight Grid for the 5 engineering principles */}
              <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-5">
                {engineeringPrinciples.map((item, idx) => {
                  const icons = [Radar, Scale, ShieldCheck, KeySquare, FileCheck2];
                  const Icon = icons[idx % icons.length];
                  const colSpan = idx < 2 ? "lg:col-span-3" : "lg:col-span-2";
                  return (
                    <SpotlightCard
                      key={item.title}
                      className={`${colSpan} p-6 sm:p-7 rounded-2xl bg-white/80 dark:bg-white/[0.04] border border-gray-200 dark:border-white/15 space-y-3`}
                    >
                      <Icon
                        className="w-5 h-5 text-emerald-700 dark:text-tertiary shrink-0"
                        aria-hidden="true"
                      />
                      <h3 className="text-lg sm:text-xl font-bold font-outfit text-secondary dark:text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base font-nunitoSans text-labelGray dark:text-gray-300 leading-[1.68]">
                        {item.body}
                      </p>
                    </SpotlightCard>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SECTION 9: INTEGRATION */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <Reveal className="max-w-3xl space-y-4">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit tracking-[-0.02em] leading-[1.12] text-secondary dark:text-white text-balance">
                  Integration With Core Banking and Bank Infrastructure
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-[1.7]">
                  Anything that fights your existing stack dies in a steering meeting. So our approach to PQC migration for banks plugs into four layers you already run.
                </p>
              </Reveal>

              <div className="grid md:grid-cols-2 border-t border-l border-gray-200 dark:border-white/10">
                {integrationLayers.map((layer) => (
                  <SpotlightCard
                    key={layer.title}
                    className="p-7 sm:p-8 border-r border-b border-gray-200 dark:border-white/10 bg-white/70 dark:bg-transparent"
                  >
                    <h3 className="text-xl font-bold font-outfit text-secondary dark:text-white">
                      {layer.title}
                    </h3>
                    <p className="text-base text-labelGray dark:text-gray-300 leading-[1.65] mt-2.5">
                      {layer.body}
                    </p>
                  </SpotlightCard>
                ))}
              </div>

              <Reveal>
                <SpotlightCard className="p-7 sm:p-8 rounded-2xl bg-white dark:bg-secondary border border-gray-200 dark:border-white/15 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <Cpu className="w-5 h-5 text-emerald-700 dark:text-tertiary shrink-0" aria-hidden="true" />
                    <h3 className="text-lg sm:text-xl font-bold font-outfit text-secondary dark:text-white">
                      Specialised Banking Systems We Cover
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {[
                      "Treasury & Dealing",
                      "Trade Finance",
                      "LOS & e-Signing",
                      "Internal PKI",
                      "Code Signing",
                      "Primary ↔ DR Pipe",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono font-medium px-2.5 py-1 rounded bg-tertiary/10 border border-tertiary/30 text-emerald-800 dark:text-tertiary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-base font-nunitoSans text-labelGray dark:text-gray-300 leading-[1.7] max-w-[75ch]">
                    Treasury and dealing. Trade finance. Loan origination and e-signing. Internal PKI and code signing. The pipe between your primary site and DR. None of them get a slide in the average quantum presentation, yet a few hold data that must stay secret well past 2029, so they&apos;re in scope.
                  </p>
                </SpotlightCard>
              </Reveal>
            </div>
          </section>

          {/* SECTION 10: PERFORMANCE, SECURITY & KEY SIZE SCALE */}
          <AmbientGridSpotlight livingBand darkSurface className="py-20 sm:py-24 bg-secondary text-white border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                <Reveal className="lg:col-span-7 space-y-5">
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit tracking-[-0.02em] leading-[1.12] text-white text-balance">
                    Performance, Security and Deployment for Bank IT and Risk Teams
                  </h2>
                  <p className="text-base sm:text-lg text-gray-200 leading-[1.7]">
                    Start with size. An ML-KEM-768 public key weighs <span className="font-mono text-white font-semibold">1,184 bytes</span>; the X25519 key it often pairs with weighs <span className="font-mono text-white font-semibold">32 bytes</span>. Bigger handshakes can spill over several packets, and some older firewalls and load balancers simply drop them.
                  </p>
                  <p className="text-base sm:text-lg text-gray-300 leading-[1.7]">
                    The framework describes a worse failure. A middle box silently drops the hybrid handshake, the app falls back to classical encryption, the payment succeeds, and nobody gets an alert. That transaction just went out with no quantum protection at all. We test for this on every path before cutover, and we won&apos;t sign off PQC migration for banks without it.
                  </p>
                  <p className="text-base sm:text-lg text-gray-300 leading-[1.7]">
                    HSMs get load-tested too, since they were tuned for RSA and ECC and PQC maths can slow them. Payment flows get measured hop by hop for latency.
                  </p>
                  <p className="text-base text-gray-200 leading-[1.7]">
                    <strong className="text-white">Deployment models:</strong> On-premise in your data centre, private cloud, or a mix of both. Your keys stay under your control in every model.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setResourceModal("security-note")}
                      className="min-h-[44px] px-6 py-3 bg-white/10 hover:bg-white/15 border border-white/25 text-white font-poppins font-semibold text-sm rounded-xl transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                    >
                      <FileText className="w-4 h-4 text-tertiary" aria-hidden="true" />
                      <span>Download the Bank PQC Security Note</span>
                    </button>
                  </div>
                </Reveal>

                {/* Proportional 37:1 Public Key Size Visual (GSAP scrubbed) */}
                <Reveal delay={0.08} className="lg:col-span-5">
                  <GsapKeySizeScale subtitle="Why older firewalls and ADCs fragment or drop hybrid handshakes" />
                </Reveal>
              </div>
            </div>
          </AmbientGridSpotlight>

          {/* SECTION 11: ROADMAP TO 2029 (GSAP Pinned Stacking Cards on desktop, vertical timeline on mobile) */}
          <GsapPinnedRoadmapStack
            title="PQC Migration Roadmap for Banks Before 2029"
            intro="A rough sketch of how PQC migration for banks runs with us. A small cooperative bank might clear some steps in a few weeks; a large private bank will run three or four of them in parallel."
            steps={roadmapSteps}
            magneticSteps
          />

          {/* SECTION 12: WHY US */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <Reveal className="max-w-3xl space-y-4">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit tracking-[-0.02em] leading-[1.12] text-secondary dark:text-white text-balance">
                  Why Banks Choose SecureDApp for PQC Migration
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-[1.7]">
                  Finding certificates is the easy part; a dozen tools do it. Carrying PQC migration for banks through to live, tested fixes is where most options stop.
                </p>
              </Reveal>

              <Reveal>
                <ServiceComparisonTable columns={comparisonColumns} rows={comparisonRows} />
              </Reveal>
            </div>
          </section>

          {/* SECTION 13: INTERACTIVE ESTIMATOR */}
          <section id="estimator" className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10 scroll-mt-24">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <Reveal className="max-w-3xl space-y-4">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit tracking-[-0.02em] leading-[1.12] text-secondary dark:text-white text-balance">
                  Estimate Your Bank&apos;s Quantum Risk Score
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-[1.7]">
                  Pick a system and answer six questions: does traffic cross the internet, how long must the data stay private, who controls the fix, how long would remediation take. Out comes a rough QRA-S category. Not a substitute for a real assessment, obviously, but a useful gut check before PQC migration for banks begins in earnest.
                </p>
              </Reveal>

              <BankQraEstimator onBookAssessment={handleBookFromEstimator} />
            </div>
          </section>

          {/* SECTION 14: RESOURCES */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <Reveal>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit tracking-[-0.02em] leading-[1.12] text-secondary dark:text-white">
                  PQC Resources for Banks
                </h2>
              </Reveal>

              <div className="grid md:grid-cols-2 border border-gray-200 dark:border-white/15 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-gray-200 dark:divide-white/15 bg-white dark:bg-secondary">
                <div className="p-7 sm:p-8 space-y-4">
                  <h3 className="font-outfit font-bold text-lg text-secondary dark:text-white">
                    From SecureDApp
                  </h3>
                  <ul className="divide-y divide-gray-200 dark:divide-white/10">
                    {securedappResources.map((res) => (
                      <li key={res.label} className="py-3 first:pt-0 last:pb-0">
                        {res.internal ? (
                          <Link
                            href={res.href}
                            className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-secondary dark:text-gray-200 hover:text-emerald-700 dark:hover:text-tertiary underline underline-offset-4 decoration-gray-300 dark:decoration-white/25 hover:decoration-tertiary transition-colors"
                          >
                            <span>{res.label}</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </Link>
                        ) : (
                          <a
                            href={res.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-secondary dark:text-gray-200 hover:text-emerald-700 dark:hover:text-tertiary underline underline-offset-4 decoration-gray-300 dark:decoration-white/25 hover:decoration-tertiary transition-colors"
                          >
                            <span>{res.label}</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        )}
                      </li>
                    ))}
                    <li className="py-3 last:pb-0">
                      <button
                        type="button"
                        onClick={() => setResourceModal("checklist")}
                        className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-emerald-700 dark:text-tertiary underline underline-offset-4 decoration-tertiary/60 hover:decoration-tertiary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary rounded"
                      >
                        <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Bank PQC Readiness Checklist (PDF, 33.2 MB)</span>
                      </button>
                    </li>
                  </ul>
                </div>

                <div className="p-7 sm:p-8 space-y-4">
                  <h3 className="font-outfit font-bold text-lg text-secondary dark:text-white">
                    Official sources
                  </h3>
                  <ul className="divide-y divide-gray-200 dark:divide-white/10">
                    {officialSources.map((src) => (
                      <li key={src.label} className="py-3 first:pt-0 last:pb-0">
                        {src.href ? (
                          <a
                            href={src.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm sm:text-base text-labelGray dark:text-gray-200 hover:text-emerald-700 dark:hover:text-tertiary underline underline-offset-4 decoration-gray-300 dark:decoration-white/25 hover:decoration-tertiary transition-colors"
                          >
                            <span>{src.label}</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="text-sm sm:text-base text-labelGray dark:text-gray-300">
                            {src.label}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 15: FAQ */}
          <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <Reveal>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit tracking-[-0.02em] leading-[1.12] text-secondary dark:text-white text-center text-balance">
                  Frequently Asked Questions About PQC Migration for Banks
                </h2>
              </Reveal>
              <ServiceFaqAccordion faqs={faqsData} idPrefix="pqc-bank-faq" />
            </div>
          </section>

          {/* SECTION 16: CLOSING CTA */}
          <AmbientGridSpotlight livingBand darkSurface className="py-20 sm:py-24 bg-secondary text-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
              <Reveal className="space-y-4">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit tracking-[-0.02em] leading-[1.12] text-white text-balance">
                  Start PQC Migration for Banks Before the Data Leaves
                </h2>
                <p className="text-base sm:text-lg text-gray-200 leading-[1.7] max-w-[65ch] mx-auto">
                  Twelve months ago, quantum risk in Indian banking was a slide with a question mark on it. Today there&apos;s a scoring method, a regulator&apos;s roadmap and one year everyone keeps circling: 2029. What most banks still don&apos;t have is a team to turn all of that into real changes, in an order the board will sign. That&apos;s our job. Book an assessment and we&apos;ll point to your first Category I system within weeks, so your PQC migration for banks starts this quarter rather than next year.
                </p>
              </Reveal>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <MagneticWrap>
                  <button
                    type="button"
                    onClick={() => openConsultation("Banking Quantum Risk Assessment")}
                    className="min-h-[48px] px-7 py-3.5 bg-tertiary hover:brightness-110 text-secondary font-poppins font-semibold text-sm sm:text-base rounded-xl shadow-md shadow-black/25 transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                  >
                    <span>Book a Banking Quantum Risk Assessment</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </MagneticWrap>
                <button
                  type="button"
                  onClick={() => setResourceModal("checklist")}
                  className="min-h-[48px] px-6 py-3.5 bg-white/10 hover:bg-white/15 border border-white/25 text-white font-poppins font-semibold text-sm sm:text-base rounded-xl transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                >
                  <Download className="w-4 h-4 text-tertiary shrink-0" aria-hidden="true" />
                  <span>Download the Bank PQC Readiness Checklist</span>
                </button>
                <Link
                  href="/post-quantum-cryptography-platform"
                  className="min-h-[48px] px-6 py-3.5 bg-transparent hover:border-tertiary border border-white/25 text-white font-poppins font-semibold text-sm sm:text-base rounded-xl transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                >
                  <span>Explore PQCSuite</span>
                  <ArrowRight className="w-4 h-4 text-tertiary shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </AmbientGridSpotlight>
        </main>

        <Footer />
        <BookMeetCta />

        <ServiceConsultationModal
          isOpen={isConsultOpen}
          onClose={() => setIsConsultOpen(false)}
          serviceOffering="PQC Migration for Banks"
          title="Book a Banking Quantum Risk Assessment"
          subtitle="RBI Q-SAFE & NITI Aayog QRA-S scoping for Indian banks"
          focusOptions={focusOptions}
          defaultTier={consultFocus}
          prefillMessage={prefillMessage}
          successNote="Our banking PQC team will reach out within 4 business hours to confirm your assessment scope."
        />

        <ChecklistLeadModal
          isOpen={Boolean(resourceModal)}
          onClose={() => setResourceModal(null)}
          serviceOffering="PQC Migration for Banks"
          resourceTitle={activeResource.title}
          resourceDescription={activeResource.description}
          downloadUrl={activeResource.downloadUrl}
          downloadFileName={activeResource.downloadFileName}
          downloadSizeLabel={activeResource.downloadSizeLabel}
        />
      </div>
    </MotionConfig>
  );
}
