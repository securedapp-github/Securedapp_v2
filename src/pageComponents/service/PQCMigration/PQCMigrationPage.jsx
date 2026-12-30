"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  ShieldCheck,
  Clock,
  AlertTriangle,
  EyeOff,
  Users,
  Cpu,
  Network,
  BarChart3,
  KeyRound,
  Landmark,
  TrendingUp,
  FileText,
  Zap,
  Lock,
  Sparkles,
  Info,
  Scale,
} from "lucide-react";
import Navbar from "../../../components/navbar/Navbar";
import Footer from "../../../components/footer/footer";
import MetaTags from "../../../components/common/MetaTags";
import BookMeetCta from "../../../components/common/bookMeetCta";
import {
  ScrollProgressBar,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "../../../components/common/ScrollMotion";
import ServiceComparisonTable from "../shared/ServiceComparisonTable";
import ServiceFaqAccordion from "../shared/ServiceFaqAccordion";
import {
  ServiceConsultationModal,
  ChecklistLeadModal,
} from "../shared/ServiceLeadModals";
import QuantumRiskRegisterMockup from "./QuantumRiskRegisterMockup";
import {
  metaData,
  PQC_CHECKLIST_CONFIG,
  heroBadges,
  urgencyPoints,
  challenges,
  qraFactors,
  priorityCategories,
  processSteps,
  deliverables,
  products,
  sectors,
  comparisonColumns,
  comparisonRows,
  triggers,
  engagementModels,
  faqsData,
} from "./data";

const challengeIcons = [EyeOff, Users, Cpu, Network, BarChart3];
const urgencyIcons = [Lock, Clock, AlertTriangle];
const sectorIcons = [Landmark, TrendingUp, FileText, Zap];

const tierFocusOptions = [
  "Quantum Risk Sprint",
  "Migration Programme (Most Popular)",
  "Managed Crypto-Agility",
  "Free Quantum Risk Consultation",
  "Talk to a PQC Expert",
];

export default function PQCMigrationPage() {
  const [isConsultOpen, setIsConsultOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState("Free Quantum Risk Consultation");
  const [isChecklistOpen, setIsChecklistOpen] = useState(false);

  const openConsultation = (tier = "Free Quantum Risk Consultation") => {
    setSelectedTier(tier);
    setIsConsultOpen(true);
  };

  const scrollToProcess = (e) => {
    e.preventDefault();
    const el = document.getElementById("how-it-works");
    if (!el) return;
    const offset = 95;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
    if (window.history?.pushState) {
      window.history.pushState(null, "", "#how-it-works");
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-primary dark:bg-secondary font-nunitoSans text-secondary dark:text-white transition-colors duration-200 min-h-screen overflow-x-clip">
        <MetaTags data={metaData} />
        <ScrollProgressBar />
        <Navbar />

        <main>
          {/* SECTION 1: HERO */}
          <section className="relative min-h-[88vh] pt-28 pb-20 flex items-center bg-grid dark:bg-secondary border-b border-gray-200 dark:border-white/10 overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[820px] h-[420px] bg-tertiary/10 blur-[140px] rounded-full pointer-events-none"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
              <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
                {/* Left Copy */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-7 flex flex-col gap-6"
                >
                  <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-tertiary/10 border border-tertiary/30 text-emerald-700 dark:text-tertiary text-xs font-poppins font-bold tracking-widest uppercase">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    QUANTUM-SAFE TRANSFORMATION
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-outfit leading-[1.12] tracking-tight text-secondary dark:text-white">
                    PQC Migration as a <span className="text-tertiary">Service</span>
                  </h1>

                  <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-relaxed max-w-2xl">
                    Almost everything your bank signs or encrypts today leans on RSA or elliptic curve cryptography. Net banking logins, UPI handshakes, the VPN tunnels between your branches and your core. A cryptographically relevant quantum computer could compromise widely used public-key cryptographic systems such as RSA and elliptic curve cryptography. We run your PQC migration for you, start to finish: we find where your cryptography actually lives, score each system using the NITI Aayog Quantum Risk Assessment Framework, and fix the riskiest ones first.
                  </p>

                  <p className="text-base sm:text-lg font-medium text-secondary dark:text-gray-100 leading-relaxed max-w-2xl">
                    You don&apos;t need a cryptography team of your own to get started. You need a list of what to fix, in the right order. That&apos;s what we build.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                    <button
                      type="button"
                      onClick={() => openConsultation("Free Quantum Risk Consultation")}
                      className="px-7 py-4 bg-tertiary hover:opacity-95 text-secondary font-bold font-poppins rounded-xl shadow-md shadow-secondary/15 transition-opacity flex items-center justify-center gap-2 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2"
                    >
                      <span>Book a Free Quantum Risk Consultation</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>

                    <a
                      href="#how-it-works"
                      onClick={scrollToProcess}
                      className="px-7 py-4 bg-secondary/5 dark:bg-white/5 border border-secondary/20 dark:border-white/15 text-secondary dark:text-white font-semibold font-poppins rounded-xl hover:border-tertiary transition-colors flex items-center justify-center gap-2 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                    >
                      <span>See How It Works</span>
                      <ArrowRight className="w-4 h-4 text-tertiary shrink-0" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {heroBadges.map((badge) => (
                      <span
                        key={badge}
                        className="inline-flex items-center gap-1.5 text-xs font-outfit font-medium px-3 py-1.5 rounded-full bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-secondary dark:text-gray-200"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-tertiary shrink-0" aria-hidden="true" />
                        {badge}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Right Hero Dashboard Mockup */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-5"
                >
                  <QuantumRiskRegisterMockup />
                </motion.div>
              </div>
            </div>
          </section>

          {/* SECTION 2: DEFINITION (Featured Snippet Block) */}
          <section className="py-20 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="bg-tertiary/[0.04] dark:bg-tertiary/[0.05] backdrop-blur-md border border-tertiary/30 rounded-3xl p-8 sm:p-10 shadow-[0_10px_30px_-10px_rgba(0,25,56,0.08)]">
                  <div className="inline-flex items-center gap-2 text-xs font-poppins font-bold uppercase tracking-widest text-tertiary mb-3">
                    <Info className="w-3.5 h-3.5" aria-hidden="true" />
                    Definition
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-outfit text-secondary dark:text-white mb-5">
                    What Is PQC Migration as a Service?
                  </h2>
                  <div className="space-y-4 text-base sm:text-lg text-labelGray dark:text-gray-300 leading-relaxed">
                    <p>
                      PQC migration as a service means handing the whole move to post-quantum cryptography to a specialist team. That team replaces quantum-vulnerable algorithms like RSA and ECC with ones NIST has standardised to resist quantum attacks. The work covers your cryptographic inventory, quantum risk scoring, a migration roadmap, hybrid deployment and the crypto-agility to keep changing algorithms later.
                    </p>
                    <p>
                      Our assessment methodology is aligned with the Quantum Risk Assessment Framework published by NITI Aayog, with DSCI as its knowledge partner. This provides a structured approach to documenting quantum risk, prioritising remediation and supporting internal risk governance.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* SECTION 3: URGENCY */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="max-w-3xl mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight mb-4">
                  Why PQC Migration Can&apos;t Wait for Q-Day
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-relaxed">
                  People still ask us, &ldquo;Isn&apos;t this a 2035 problem?&rdquo; Honestly, it hasn&apos;t been for a while.
                </p>
              </Reveal>

              <StaggerGrid className="grid md:grid-cols-3 gap-6">
                {urgencyPoints.map((item, idx) => {
                  const Icon = urgencyIcons[idx];
                  return (
                    <StaggerItem key={item.title} className="h-full">
                      <div className="h-full bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-7 flex flex-col gap-4 transition-colors hover:border-tertiary/50">
                        <div className="w-12 h-12 rounded-2xl bg-tertiary/15 border border-tertiary/25 text-tertiary flex items-center justify-center">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="text-[11px] font-poppins font-bold tracking-widest uppercase text-amber-700 dark:text-amber-300">
                          {item.tag}
                        </span>
                        <h3 className="text-xl font-bold font-outfit text-secondary dark:text-white leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-sm sm:text-base text-labelGray dark:text-gray-300 leading-relaxed">
                          {item.body}
                        </p>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerGrid>

              <Reveal delay={0.1}>
                <div className="mt-10 p-6 sm:p-7 rounded-2xl bg-tertiary/10 border border-tertiary/30 text-center">
                  <p className="text-base sm:text-lg font-outfit font-semibold text-secondary dark:text-white">
                    We&apos;d put it more simply. Whether to start a PQC migration is no longer the question. Picking the first system is.
                  </p>
                </div>
              </Reveal>
            </div>
          </section>

          {/* SECTION 4: CHALLENGES */}
          <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="max-w-3xl mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight mb-4">
                  What Makes Post-Quantum Cryptography Migration Hard
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-relaxed">
                  Swapping one algorithm for another isn&apos;t the difficult bit. Here&apos;s what really slows a PQC migration down.
                </p>
              </Reveal>

              <StaggerGrid className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {challenges.map((item, idx) => {
                  const Icon = challengeIcons[idx];
                  return (
                    <StaggerItem key={item.number} className="h-full">
                      <div className="h-full bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-7 flex flex-col gap-4 transition-colors hover:border-tertiary/50">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 rounded-xl bg-tertiary/15 text-tertiary flex items-center justify-center">
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <span className="font-mono text-xs font-bold text-labelGray dark:text-gray-400">
                            {item.number}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold font-outfit text-secondary dark:text-white leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-sm sm:text-base text-labelGray dark:text-gray-300 leading-relaxed">
                          {item.body}
                        </p>
                      </div>
                    </StaggerItem>
                  );
                })}
                <StaggerItem className="h-full">
                  <div className="h-full bg-secondary text-white border border-tertiary/40 rounded-3xl p-7 flex flex-col justify-center gap-3">
                    <span className="text-xs font-poppins font-bold uppercase tracking-widest text-tertiary">
                      Our Starting Point
                    </span>
                    <p className="text-lg font-outfit font-semibold leading-relaxed">
                      That&apos;s why we never start a post-quantum cryptography migration by picking algorithms. We start by finding out what you have and ranking it.
                    </p>
                  </div>
                </StaggerItem>
              </StaggerGrid>
            </div>
          </section>

          {/* SECTION 5: FRAMEWORK (QRA-S) */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
              <Reveal className="max-w-3xl">
                <div className="inline-flex items-center gap-2 text-xs font-poppins font-bold uppercase tracking-widest text-tertiary mb-3">
                  <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                  NITI Aayog &amp; DSCI Methodology
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight mb-4">
                  How We Use the NITI Aayog Quantum Risk Assessment Framework
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-relaxed">
                  The Quantum Risk Assessment Framework provides Indian financial institutions with a common methodology to assess quantum exposure and prioritise remediation. The first level, QRA-S, evaluates each system across 18 parameters and produces a Quantum Risk Score on a scale of 1 to 100. Those 18 parameters fall into three groups.
                </p>
              </Reveal>

              {/* REVEAL / CHANGE / DAMAGE cards */}
              <StaggerGrid className="grid md:grid-cols-3 gap-6">
                {qraFactors.map((item) => (
                  <StaggerItem key={item.group} className="h-full">
                    <div className="h-full bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-7 flex flex-col gap-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-poppins font-bold text-xs tracking-widest uppercase px-3 py-1 rounded-full bg-tertiary/15 text-emerald-700 dark:text-tertiary border border-tertiary/30">
                          {item.group}
                        </span>
                        <span className="font-mono font-bold text-xl text-secondary dark:text-white">
                          {item.weight}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold font-outfit text-secondary dark:text-white">
                          {item.group}: {item.question}
                        </h3>
                        <p className="text-xs font-mono text-labelGray dark:text-gray-400 mt-1">
                          Factor: {item.factor} ({item.weight} weight)
                        </p>
                      </div>
                      <p className="text-sm sm:text-base text-labelGray dark:text-gray-300 leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>

              <Reveal>
                <div className="p-6 rounded-2xl bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm sm:text-base text-labelGray dark:text-gray-300 leading-relaxed">
                  The Quantum Risk Score is calculated using a weighted geometric mean of three factors: <strong className="text-secondary dark:text-white">Exposure</strong>, <strong className="text-secondary dark:text-white">Remediation</strong> and <strong className="text-secondary dark:text-white">Severity</strong>, with respective weights of <strong className="text-tertiary font-mono">40%</strong>, <strong className="text-tertiary font-mono">20%</strong> and <strong className="text-tertiary font-mono">40%</strong>. The framework also incorporates evidence grading, boundary conditions, override rules and timing gates to determine the final priority category.
                </div>
              </Reveal>

              {/* Four Priority Categories Table */}
              <Reveal>
                <div className="space-y-4">
                  <h3 className="text-2xl sm:text-3xl font-bold font-outfit text-secondary dark:text-white">
                    Four categories that tell you what to do next
                  </h3>
                  <div className="bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl overflow-hidden shadow-[0_10px_30px_-10px_rgba(0,25,56,0.08)]">
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[640px] text-left border-collapse">
                        <thead>
                          <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50/90 dark:bg-white/[0.04]">
                            <th className="py-4 px-6 font-outfit font-bold text-sm sm:text-base text-secondary dark:text-white">
                              Priority Category
                            </th>
                            <th className="py-4 px-6 font-outfit font-bold text-sm sm:text-base text-secondary dark:text-white">
                              Quantum Risk Score
                            </th>
                            <th className="py-4 px-6 font-outfit font-bold text-sm sm:text-base text-secondary dark:text-white">
                              What the Framework Indicates
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200/80 dark:divide-white/10">
                          {priorityCategories.map((row) => (
                            <tr
                              key={row.category}
                              className="transition-colors hover:bg-gray-50/60 dark:hover:bg-white/[0.03]"
                            >
                              <td className="py-4 px-6 font-outfit font-semibold text-sm sm:text-base text-secondary dark:text-white">
                                <span className="inline-flex items-center gap-2.5">
                                  <span
                                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${row.dotClass}`}
                                    aria-hidden="true"
                                  />
                                  {row.category}
                                </span>
                              </td>
                              <td className="py-4 px-6">
                                <span
                                  className={`inline-block font-mono font-bold text-xs sm:text-sm px-2.5 py-1 rounded-lg border ${row.badgeClass}`}
                                >
                                  {row.range}
                                </span>
                              </td>
                              <td className="py-4 px-6 text-sm sm:text-base text-labelGray dark:text-gray-300">
                                {row.indication}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="space-y-1.5 text-sm text-labelGray dark:text-gray-400">
                    <p>
                      Priority classification also considers the framework&apos;s timing gates and applicable override rules. A low score should not automatically be interpreted as the absence of quantum risk.
                    </p>
                    <p>
                      The framework says these thresholds are provisional and will be calibrated through pilot assessments.
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* Worked Example */}
              <Reveal>
                <div className="space-y-5">
                  <h3 className="text-2xl sm:text-3xl font-bold font-outfit text-secondary dark:text-white">
                    What this looks like in practice
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white/80 dark:bg-white/5 border border-red-500/30 rounded-3xl p-7 flex flex-col gap-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-poppins font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-red-500/15 text-red-600 dark:text-red-400 border border-red-500/30">
                          Category I
                        </span>
                        <span className="font-mono font-bold text-3xl text-red-600 dark:text-red-400">
                          78.4
                        </span>
                      </div>
                      <h4 className="text-lg font-bold font-outfit text-secondary dark:text-white">
                        District Cooperative Bank — Hosted Core Banking
                      </h4>
                      <p className="text-sm sm:text-base text-labelGray dark:text-gray-300 leading-relaxed">
                        The framework includes worked examples, and one of them could describe a lot of Indian banks. A district cooperative bank serves about 8 lakh customers on a core banking system hosted by a provider. Its sixty branches reach that core over the public internet through VPN tunnels. The provider has said nothing about quantum resilience, and remediation is expected to take six years. That runs to 2032, three years past the planning year. The result is a score of 78.4, which puts it in Category I.
                      </p>
                    </div>

                    <div className="bg-white/80 dark:bg-white/5 border border-tertiary/35 rounded-3xl p-7 flex flex-col gap-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-poppins font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-tertiary/15 text-emerald-700 dark:text-tertiary border border-tertiary/30">
                          Category IV
                        </span>
                        <span className="font-mono font-bold text-3xl text-emerald-700 dark:text-tertiary">
                          13.0
                        </span>
                      </div>
                      <h4 className="text-lg font-bold font-outfit text-secondary dark:text-white">
                        Internal MIS — Short-Lived Data
                      </h4>
                      <p className="text-sm sm:text-base text-labelGray dark:text-gray-300 leading-relaxed">
                        An internal MIS holding short-lived data, by contrast, scores 13.0. Category IV. Same bank, very different urgency.
                      </p>
                      <div className="mt-auto pt-4 border-t border-gray-200 dark:border-white/10">
                        <div className="flex justify-between text-xs font-mono text-labelGray dark:text-gray-400 mb-1.5">
                          <span>Internal MIS (13.0)</span>
                          <span>Hosted Core (78.4)</span>
                        </div>
                        <div className="relative h-2.5 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                          <div className="absolute inset-y-0 left-0 w-[78.4%] bg-red-500/35 rounded-full" />
                          <div className="absolute inset-y-0 left-0 w-[13%] bg-tertiary rounded-full" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Gap callout */}
              <Reveal>
                <div className="bg-secondary text-white rounded-3xl p-8 sm:p-10 border border-white/10 space-y-4">
                  <h3 className="text-2xl sm:text-3xl font-bold font-outfit text-white">
                    The part the framework leaves to you
                  </h3>
                  <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-4xl">
                    This is where we come in. The framework is deliberately narrow. It tells you what to fix first, but it doesn&apos;t prescribe remediation techniques, algorithm choices or crypto-agility architecture. Those are left to separate guidance. Our PQC migration service covers that gap. We run the assessment alongside your system owners, then do the remediation the framework doesn&apos;t cover.
                  </p>
                  <p className="text-xs sm:text-sm text-gray-300/90 border-t border-white/10 pt-4">
                    A note on accuracy: our method is aligned with the published framework. The framework itself is product-neutral and does not endorse any vendor, including us.
                  </p>
                </div>
              </Reveal>
            </div>
          </section>

          {/* SECTION 6: PROCESS */}
          <section id="how-it-works" className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10 scroll-mt-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="max-w-3xl mb-12">
                <span className="text-xs font-poppins font-bold uppercase tracking-widest text-tertiary">
                  6-Step Execution Loop
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight mt-2 mb-4">
                  How Our PQC Migration Process Works
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-relaxed">
                  We follow the framework&apos;s own loop: identify and discover, quantify and prioritise, mitigate and remediate, govern and monitor. Here&apos;s what each step involves for your teams.
                </p>
              </Reveal>

              <StaggerGrid className="grid md:grid-cols-2 gap-6">
                {processSteps.map((item) => (
                  <StaggerItem key={item.step} className="h-full">
                    <div className="h-full bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-7 flex flex-col gap-4 transition-colors hover:border-tertiary/50">
                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 rounded-full bg-tertiary text-secondary font-poppins font-bold text-xs">
                          {item.step}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold font-outfit text-secondary dark:text-white leading-snug">
                        {item.title}
                      </h3>
                      <div className="space-y-3 text-sm sm:text-base text-labelGray dark:text-gray-300 leading-relaxed">
                        {item.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </section>

          {/* SECTION 7: DELIVERABLES */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="mb-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight">
                  What You Get From Our PQC Migration Service
                </h2>
              </Reveal>

              <StaggerGrid className="grid sm:grid-cols-2 gap-4">
                {deliverables.map((item) => (
                  <StaggerItem key={item}>
                    <div className="h-full bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-5 flex items-start gap-3.5 transition-colors hover:border-tertiary/50">
                      <CheckCircle2 className="w-5 h-5 text-tertiary shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="font-outfit font-medium text-base text-secondary dark:text-white">
                        {item}
                      </span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </section>

          {/* SECTION 8: TECHNOLOGY */}
          <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="max-w-3xl mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight">
                  The Products Doing the Heavy Lifting
                </h2>
              </Reveal>

              <div className="grid md:grid-cols-2 gap-6">
                {products.map((prod, idx) => (
                  <Reveal key={prod.name} delay={idx * 0.08} className="h-full">
                    <div className="h-full bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-8 flex flex-col gap-5 transition-colors hover:border-tertiary/50">
                      <div className="flex items-center justify-between gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-tertiary/15 border border-tertiary/30 text-tertiary flex items-center justify-center">
                          {idx === 0 ? (
                            <Sparkles className="w-5 h-5" aria-hidden="true" />
                          ) : (
                            <KeyRound className="w-5 h-5" aria-hidden="true" />
                          )}
                        </div>
                        <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-secondary/5 dark:bg-white/10 text-secondary dark:text-gray-200 border border-gray-200 dark:border-white/10">
                          {prod.badge}
                        </span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold font-outfit text-secondary dark:text-white">
                        {prod.name}
                      </h3>
                      <p className="text-sm sm:text-base text-labelGray dark:text-gray-300 leading-relaxed flex-1">
                        {prod.description}
                      </p>
                      <Link
                        href={prod.href}
                        className="inline-flex items-center gap-2 font-poppins font-semibold text-sm text-emerald-700 dark:text-tertiary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary rounded"
                      >
                        <span>{prod.cta}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 9: SECTORS */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="max-w-3xl mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight">
                  PQC Migration Across India&apos;s Financial Sector
                </h2>
              </Reveal>

              <StaggerGrid className="grid md:grid-cols-2 gap-6">
                {sectors.map((sector, idx) => {
                  const Icon = sectorIcons[idx];
                  return (
                    <StaggerItem key={sector.title} className="h-full">
                      <div className="h-full bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-7 flex flex-col gap-4 transition-colors hover:border-tertiary/50">
                        <div className="w-11 h-11 rounded-xl bg-tertiary/15 text-tertiary flex items-center justify-center">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <h3 className="text-xl font-bold font-outfit text-secondary dark:text-white">
                          {sector.title}
                        </h3>
                        <p className="text-sm sm:text-base text-labelGray dark:text-gray-300 leading-relaxed flex-1">
                          {sector.body}
                        </p>
                        {idx === 0 && (
                          <Link
                            href="/pqc-migration-as-a-service/banking"
                            className="inline-flex items-center gap-2 font-poppins font-semibold text-sm text-emerald-700 dark:text-tertiary underline underline-offset-4 decoration-tertiary/60 hover:decoration-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary rounded"
                          >
                            <span>Explore PQC Migration for Banks</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </Link>
                        )}
                        {idx === 2 && (
                          <div className="flex flex-wrap gap-x-5 gap-y-2">
                            <Link
                              href="/pqc-migration-as-a-service/nbfc"
                              className="inline-flex items-center gap-1.5 font-poppins font-semibold text-sm text-emerald-700 dark:text-tertiary underline underline-offset-4 decoration-tertiary/60 hover:decoration-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary rounded"
                            >
                              <span>PQC for NBFCs</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                            <Link
                              href="/pqc-migration-as-a-service/insurance"
                              className="inline-flex items-center gap-1.5 font-poppins font-semibold text-sm text-emerald-700 dark:text-tertiary underline underline-offset-4 decoration-tertiary/60 hover:decoration-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary rounded"
                            >
                              <span>PQC for Insurance</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        )}
                        {idx === 3 && (
                          <Link
                            href="/pqc-migration-as-a-service/fintech"
                            className="inline-flex items-center gap-2 font-poppins font-semibold text-sm text-emerald-700 dark:text-tertiary underline underline-offset-4 decoration-tertiary/60 hover:decoration-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary rounded"
                          >
                            <span>Explore PQC Migration for Fintech</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerGrid>

              <Reveal delay={0.08}>
                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-white/10 flex flex-wrap items-center gap-3">
                  <span className="text-sm font-outfit font-semibold text-secondary dark:text-white mr-1">
                    Sector guides:
                  </span>
                  {[
                    { label: "Banks", href: "/pqc-migration-as-a-service/banking" },
                    { label: "NBFCs", href: "/pqc-migration-as-a-service/nbfc" },
                    { label: "Healthcare", href: "/pqc-migration-as-a-service/healthcare" },
                    { label: "Fintech", href: "/pqc-migration-as-a-service/fintech" },
                    { label: "Insurance", href: "/pqc-migration-as-a-service/insurance" },
                    { label: "SaaS & Cloud", href: "/pqc-migration-as-a-service/saas-cloud" },
                    { label: "Telecom", href: "/pqc-migration-as-a-service/telecom" },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="min-h-[38px] inline-flex items-center px-3.5 py-1.5 rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/15 text-xs sm:text-sm font-outfit font-semibold text-secondary dark:text-gray-200 hover:border-tertiary hover:text-emerald-700 dark:hover:text-tertiary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </Reveal>
            </div>
          </section>

          {/* SECTION 10: COMPARISON */}
          <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="max-w-3xl mb-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight mb-4">
                  Doing It Yourself vs. Doing It With Us
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-relaxed">
                  You can run a PQC migration in-house. Some institutions will. Here&apos;s an honest comparison.
                </p>
              </Reveal>

              <Reveal delay={0.05}>
                <ServiceComparisonTable columns={comparisonColumns} rows={comparisonRows} />
              </Reveal>
            </div>
          </section>

          {/* SECTION 11: TRIGGERS */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="mb-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight">
                  Signs It&apos;s Time to Start
                </h2>
              </Reveal>

              <StaggerGrid className="space-y-3">
                {triggers.map((item) => (
                  <StaggerItem key={item}>
                    <div className="bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-5 flex items-start gap-3.5 transition-colors hover:border-tertiary/50">
                      <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="font-outfit font-medium text-base sm:text-lg text-secondary dark:text-white">
                        {item}
                      </span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </section>

          {/* SECTION 12: ENGAGEMENT MODELS */}
          <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="text-center max-w-3xl mx-auto mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight">
                  Ways to Work With Us
                </h2>
              </Reveal>

              <StaggerGrid className="grid md:grid-cols-3 gap-6">
                {engagementModels.map((tier) => (
                  <StaggerItem key={tier.name} className="h-full">
                    <div
                      className={`h-full rounded-3xl p-8 flex flex-col gap-5 border transition-colors ${
                        tier.popular
                          ? "bg-secondary text-white border-tertiary shadow-xl shadow-secondary/20"
                          : "bg-white/80 dark:bg-white/5 border-gray-200 dark:border-white/10 text-secondary dark:text-white"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 min-h-[28px]">
                        <h3
                          className={`text-2xl font-bold font-outfit ${
                            tier.popular ? "text-white" : "text-secondary dark:text-white"
                          }`}
                        >
                          {tier.name}
                        </h3>
                        {tier.badge && (
                          <span className="text-[11px] font-poppins font-bold px-2.5 py-1 rounded-full bg-tertiary text-secondary shrink-0">
                            {tier.badge}
                          </span>
                        )}
                      </div>
                      <p
                        className={`text-sm sm:text-base leading-relaxed flex-1 ${
                          tier.popular ? "text-gray-200" : "text-labelGray dark:text-gray-300"
                        }`}
                      >
                        {tier.description}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          openConsultation(
                            tier.popular ? `${tier.name} (Most Popular)` : tier.name
                          )
                        }
                        className={`w-full py-3.5 px-5 rounded-xl font-poppins font-bold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary ${
                          tier.popular
                            ? "bg-tertiary text-secondary hover:opacity-95"
                            : "bg-secondary/5 dark:bg-white/10 border border-gray-200 dark:border-white/15 text-secondary dark:text-white hover:border-tertiary"
                        }`}
                      >
                        {tier.cta}
                      </button>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </section>

          {/* SECTION 13: CTA BAND */}
          <section className="py-20 sm:py-24 bg-secondary text-white border-b border-white/10 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-grid opacity-40 pointer-events-none"
            />
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
              <Reveal>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-white leading-tight mb-4">
                  Start Your PQC Migration This Quarter
                </h2>
                <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-3xl mx-auto">
                  You don&apos;t need perfect data to begin. QRA-S was built to start from what your system owners already know, and the picture gets sharper as evidence comes in. Book a call and we&apos;ll walk through how your first ranked list would look.
                </p>
              </Reveal>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => openConsultation("Free Quantum Risk Consultation")}
                  className="px-7 py-3.5 bg-tertiary hover:opacity-95 text-secondary font-bold font-poppins rounded-xl shadow-md shadow-secondary/15 transition-opacity flex items-center gap-2 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                >
                  <span>Book a Free Quantum Risk Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => openConsultation("Talk to a PQC Expert")}
                  className="px-6 py-3.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold font-poppins rounded-xl transition-colors text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                >
                  Talk to a PQC Expert
                </button>
                <button
                  type="button"
                  onClick={() => setIsChecklistOpen(true)}
                  className="px-6 py-3.5 bg-white/5 hover:border-tertiary border border-white/20 text-white font-semibold font-poppins rounded-xl transition-colors flex items-center gap-2 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                >
                  <Download className="w-4 h-4 text-tertiary" aria-hidden="true" />
                  <span>Download the QRA Readiness Checklist</span>
                  <span className="text-[10px] font-mono text-gray-300 hidden sm:inline">
                    (PDF, 33 MB)
                  </span>
                </button>
              </div>
            </div>
          </section>

          {/* SECTION 14: FAQ */}
          <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight">
                  Frequently Asked Questions
                </h2>
              </Reveal>
              <ServiceFaqAccordion faqs={faqsData} idPrefix="pqc-faq" />
            </div>
          </section>

          {/* SECTION 15: CLOSING */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
              <Reveal>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight mb-4">
                  A PQC Migration Plan You Can Defend
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-relaxed">
                  Quantum risk used to be hard to put a number on. Not anymore. India has a shared framework, a planning year and regulators paying attention. What most institutions lack is someone to turn that framework into real changes, in an order the board can sign off on. That&apos;s the job we take on. Ready to begin your PQC migration? Let&apos;s find your first Category I system together.
                </p>
              </Reveal>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => openConsultation("Free Quantum Risk Consultation")}
                  className="px-7 py-4 bg-tertiary hover:opacity-95 text-secondary font-bold font-poppins rounded-xl shadow-md shadow-secondary/15 transition-opacity flex items-center gap-2 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                >
                  <span>Book a Free Quantum Risk Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <Link
                  href="/post-quantum-cryptography-platform"
                  className="px-7 py-4 bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/15 text-secondary dark:text-white font-semibold font-poppins rounded-xl hover:border-tertiary transition-colors flex items-center gap-2 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                >
                  <span>Explore PQCSuite</span>
                  <ArrowRight className="w-4 h-4 text-tertiary" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        </main>

        <Footer />
        <BookMeetCta />

        <ServiceConsultationModal
          isOpen={isConsultOpen}
          onClose={() => setIsConsultOpen(false)}
          serviceOffering="PQC Migration as a Service"
          title="Book a Free Quantum Risk Consultation"
          subtitle="NITI Aayog QRA-S aligned assessment & PQC migration scoping"
          focusOptions={tierFocusOptions}
          defaultTier={selectedTier}
          successNote="Our PQC migration team will reach out within 4 business hours to schedule your walkthrough."
        />

        <ChecklistLeadModal
          isOpen={isChecklistOpen}
          onClose={() => setIsChecklistOpen(false)}
          serviceOffering="PQC Migration as a Service"
          resourceTitle={PQC_CHECKLIST_CONFIG.title}
          resourceDescription={PQC_CHECKLIST_CONFIG.description}
          downloadUrl={PQC_CHECKLIST_CONFIG.downloadUrl}
          downloadFileName={PQC_CHECKLIST_CONFIG.downloadFileName}
          downloadSizeLabel={PQC_CHECKLIST_CONFIG.downloadSizeLabel}
        />
      </div>
    </MotionConfig>
  );
}
