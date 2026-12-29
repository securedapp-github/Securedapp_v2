"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Lock,
  ShieldAlert,
  Scale,
  Clock,
  KeyRound,
  Layers,
  RefreshCw,
  FileSearch,
  MapPin,
  EyeOff,
  FileArchive,
  Database,
  Code2,
  Cpu,
  Sparkles,
  Headphones,
  Landmark,
  HeartPulse,
  Globe,
  Coins,
  AlertTriangle,
  Info,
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
import EncryptionActivityMockup from "./EncryptionActivityMockup";
import {
  metaData,
  EAAS_CHECKLIST_CONFIG,
  heroBadges,
  whyNowReasons,
  challenges,
  workflowSteps,
  capabilities,
  differentiators,
  deliverables,
  complianceRows,
  sectors,
  comparisonColumns,
  comparisonRows,
  triggers,
  engagementModels,
  faqsData,
} from "./data";

const whyNowIcons = [ShieldAlert, Scale, Clock];
const challengeIcons = [KeyRound, Layers, RefreshCw, FileSearch, MapPin];
const capabilityIcons = [Lock, KeyRound, EyeOff, FileArchive, Cpu, Database];
const diffIcons = [MapPin, Code2, Cpu, Sparkles, Headphones];
const sectorIcons = [Landmark, HeartPulse, Globe, Coins];

const tierFocusOptions = [
  "Starter",
  "Professional (Most Popular)",
  "Enterprise",
  "Free Encryption Consultation",
  "Talk to a Security Expert",
];

export default function EncryptionAsAServicePage() {
  const [isConsultOpen, setIsConsultOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState("Free Encryption Consultation");
  const [isChecklistOpen, setIsChecklistOpen] = useState(false);

  const openConsultation = (tier = "Free Encryption Consultation") => {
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
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    DATA PROTECTION, DELIVERED
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-outfit leading-[1.12] tracking-tight text-secondary dark:text-white">
                    Encryption as a <span className="text-tertiary">Service</span>
                  </h1>

                  <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-relaxed max-w-2xl">
                    Protecting a customer&apos;s phone number shouldn&apos;t need a cryptographer on every sprint. SecureDApp&apos;s encryption as a service gives your apps one API to encrypt and decrypt sensitive data. The keys never touch your code. They sit on HSM-backed storage in India, behind policies your security team sets once and can audit any time.
                  </p>

                  <p className="text-base sm:text-lg font-medium text-secondary dark:text-gray-100 leading-relaxed max-w-2xl">
                    Field-level encryption, tokenization, masking and key rotation, all handled for you. Your developers just make a call.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                    <button
                      type="button"
                      onClick={() => openConsultation("Free Encryption Consultation")}
                      className="px-7 py-4 bg-tertiary hover:opacity-95 text-secondary font-bold font-poppins rounded-xl shadow-md shadow-secondary/15 transition-opacity flex items-center justify-center gap-2 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2"
                    >
                      <span>Book a Free Encryption Consultation</span>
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

                {/* Right Dark Dashboard Mockup */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-5"
                >
                  <EncryptionActivityMockup />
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
                    What Is Encryption as a Service?
                  </h2>
                  <div className="space-y-4 text-base sm:text-lg text-labelGray dark:text-gray-300 leading-relaxed">
                    <p>
                      Encryption as a service (EaaS) is a managed model where a specialist provider runs encryption, decryption and key management on your behalf, usually through an API. Your application sends plaintext and gets ciphertext back. It never holds the encryption keys. The provider keeps those keys in hardened infrastructure, rotates them, logs every use and decides which services may call what.
                    </p>
                    <p>
                      In plain terms, you move cryptography out of dozens of codebases and into one service that your security team can actually watch.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* SECTION 3: WHY NOW */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="max-w-3xl mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight mb-4">
                  Why Indian Businesses Are Moving to Encryption as a Service
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-relaxed">
                  For a long time, &ldquo;we encrypt our data&rdquo; meant disk encryption and a TLS certificate. That answer doesn&apos;t hold up anymore, for three reasons.
                </p>
              </Reveal>

              <StaggerGrid className="grid md:grid-cols-3 gap-6">
                {whyNowReasons.map((item, idx) => {
                  const Icon = whyNowIcons[idx];
                  return (
                    <StaggerItem key={item.title} className="h-full">
                      <div className="h-full bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-7 flex flex-col gap-4 transition-colors hover:border-tertiary/50">
                        <div className="w-12 h-12 rounded-2xl bg-tertiary/15 border border-tertiary/25 text-tertiary flex items-center justify-center">
                          <Icon className="w-5 h-5" aria-hidden="true" />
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
              </StaggerGrid>
            </div>
          </section>

          {/* SECTION 4: CHALLENGES */}
          <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="max-w-3xl mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight mb-4">
                  Why Doing Encryption Yourself Gets Messy
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-relaxed">
                  Any developer can import an AES library. Everything around that library is where things go wrong.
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
                      One Platform
                    </span>
                    <p className="text-lg font-outfit font-semibold leading-relaxed">
                      Our encryption as a service closes these gaps with one place for keys, one way to encrypt and one audit trail.
                    </p>
                  </div>
                </StaggerItem>
              </StaggerGrid>
            </div>
          </section>

          {/* SECTION 5: HOW IT WORKS */}
          <section id="how-it-works" className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10 scroll-mt-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="max-w-3xl mb-12">
                <span className="text-xs font-poppins font-bold uppercase tracking-widest text-tertiary">
                  5-Step Workflow
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight mt-2 mb-4">
                  How Our Encryption as a Service Works
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-relaxed">
                  We keep the workflow simple on purpose. Simple is easier to secure.
                </p>
              </Reveal>

              <StaggerGrid className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {workflowSteps.map((item) => (
                  <StaggerItem key={item.step} className="h-full">
                    <div className="h-full bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-7 flex flex-col gap-4 transition-colors hover:border-tertiary/50">
                      <span className="self-start px-3 py-1 rounded-full bg-tertiary text-secondary font-poppins font-bold text-xs">
                        {item.step}
                      </span>
                      <h3 className="text-xl font-bold font-outfit text-secondary dark:text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-labelGray dark:text-gray-300 leading-relaxed">
                        {item.linkHref ? (
                          <>
                            {item.bodyPrefix}
                            <Link
                              href={item.linkHref}
                              className="text-emerald-700 dark:text-tertiary font-semibold underline decoration-tertiary/60 hover:decoration-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary rounded"
                            >
                              {item.linkText}
                            </Link>
                            {item.bodySuffix}
                          </>
                        ) : (
                          item.body
                        )}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </section>

          {/* SECTION 6: CAPABILITIES */}
          <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="max-w-3xl mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight">
                  What&apos;s Included in Our Encryption as a Service
                </h2>
              </Reveal>

              <StaggerGrid className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {capabilities.map((item, idx) => {
                  const Icon = capabilityIcons[idx];
                  return (
                    <StaggerItem key={item.title} className="h-full">
                      <div className="h-full bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-7 flex flex-col gap-4 transition-colors hover:border-tertiary/50">
                        <div className="w-11 h-11 rounded-xl bg-tertiary/15 text-tertiary flex items-center justify-center">
                          <Icon className="w-5 h-5" aria-hidden="true" />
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
              </StaggerGrid>
            </div>
          </section>

          {/* SECTION 7: DIFFERENTIATORS */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="max-w-3xl mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight mb-4">
                  Why Teams Pick SecureDApp for Encryption as a Service
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-relaxed">
                  Lots of vendors sell encryption. Here&apos;s where we&apos;re different.
                </p>
              </Reveal>

              <StaggerGrid className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {differentiators.map((item, idx) => {
                  const Icon = diffIcons[idx];
                  return (
                    <StaggerItem key={item.title} className="h-full">
                      <div className="h-full bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl p-7 flex flex-col gap-4 transition-colors hover:border-tertiary/50">
                        <div className="w-11 h-11 rounded-xl bg-tertiary/15 text-tertiary flex items-center justify-center">
                          <Icon className="w-5 h-5" aria-hidden="true" />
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
              </StaggerGrid>
            </div>
          </section>

          {/* SECTION 8: DELIVERABLES */}
          <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="mb-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight">
                  What You Get From Day One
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

          {/* SECTION 9: QUANTUM-SAFE */}
          <section className="py-20 sm:py-24 bg-secondary text-white border-b border-white/10 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-grid opacity-30 pointer-events-none"
            />
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <Reveal>
                <div className="rounded-3xl bg-white/[0.04] border border-tertiary/35 p-8 sm:p-10 space-y-5">
                  <div className="inline-flex items-center gap-2 text-xs font-poppins font-bold uppercase tracking-widest text-tertiary">
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    Post-Quantum Ready
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold font-outfit text-white leading-tight">
                    Quantum-Safe Encryption, Switched On When You&apos;re Ready
                  </h2>
                  <p className="text-base sm:text-lg text-gray-200 leading-relaxed">
                    Some of the data you encrypt today will still matter in 2035. Loan agreements, medical records and identity documents certainly will. Attackers know that, so they copy encrypted traffic now and wait for quantum computers to read it later.
                  </p>
                  <p className="text-base sm:text-lg text-gray-200 leading-relaxed">
                    Our encryption as a service supports hybrid modes that combine classical algorithms with NIST&apos;s post-quantum standards, including ML-KEM (FIPS 203). This runs on SecureDApp&apos;s{" "}
                    <Link
                      href="/post-quantum-cryptography-platform"
                      className="text-tertiary font-semibold underline decoration-tertiary/60 hover:decoration-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary rounded"
                    >
                      PQCSuite
                    </Link>
                    . Because algorithms are chosen in configuration, you can move a key class to quantum-safe protection without changing application code.
                  </p>
                  <p className="text-base sm:text-lg text-gray-200 leading-relaxed">
                    Planning a bigger move? Our{" "}
                    <Link
                      href="/pqc-migration-as-a-service"
                      className="text-tertiary font-semibold underline decoration-tertiary/60 hover:decoration-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary rounded"
                    >
                      PQC Migration as a Service
                    </Link>{" "}
                    team covers the rest of your estate.
                  </p>
                </div>
              </Reveal>
            </div>
          </section>

          {/* SECTION 10: COMPLIANCE MAPPING */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="max-w-3xl mb-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight">
                  How Encryption as a Service Supports Indian Regulations
                </h2>
              </Reveal>

              <Reveal>
                <div className="bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-3xl overflow-hidden shadow-[0_10px_30px_-10px_rgba(0,25,56,0.08)]">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[680px] text-left border-collapse">
                      <thead>
                        <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50/90 dark:bg-white/[0.04]">
                          <th className="py-4 px-6 font-outfit font-bold text-sm sm:text-base text-secondary dark:text-white">
                            Requirement
                          </th>
                          <th className="py-4 px-6 font-outfit font-bold text-sm sm:text-base text-secondary dark:text-white">
                            What It Asks For
                          </th>
                          <th className="py-4 px-6 font-outfit font-bold text-sm sm:text-base text-secondary dark:text-white bg-tertiary/10 border-l border-tertiary/25">
                            How We Help
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200/80 dark:divide-white/10">
                        {complianceRows.map((row) => (
                          <tr
                            key={row.requirement}
                            className="transition-colors hover:bg-gray-50/60 dark:hover:bg-white/[0.03]"
                          >
                            <td className="py-4 px-6 font-outfit font-semibold text-sm sm:text-base text-secondary dark:text-white">
                              {row.requirement}
                            </td>
                            <td className="py-4 px-6 text-sm sm:text-base text-labelGray dark:text-gray-300">
                              {row.asksFor}
                            </td>
                            <td className="py-4 px-6 text-sm sm:text-base text-secondary dark:text-gray-100 bg-tertiary/5 border-l border-tertiary/20 font-medium">
                              {row.howWeHelp}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <p className="text-sm text-labelGray dark:text-gray-400 mt-4 leading-relaxed">
                  Encryption is one control among many. It supports these requirements but doesn&apos;t satisfy any of them on its own, so your compliance team should confirm the full set that applies to you.
                </p>
              </Reveal>
            </div>
          </section>

          {/* SECTION 11: SECTORS */}
          <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="max-w-3xl mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight mb-4">
                  Who Uses Our Encryption as a Service
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-relaxed">
                  Any business holding sensitive data in India is a fit. Size matters less than what you store and who regulates you. A ten-person lending startup and a national bank face the same basic question: where are the keys, and who can use them?
                </p>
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
                        <p className="text-sm sm:text-base text-labelGray dark:text-gray-300 leading-relaxed">
                          {sector.body}
                        </p>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerGrid>
            </div>
          </section>

          {/* SECTION 12: COMPARISON */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="max-w-3xl mb-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight">
                  Encryption as a Service vs. the Alternatives
                </h2>
              </Reveal>

              <Reveal delay={0.05}>
                <ServiceComparisonTable columns={comparisonColumns} rows={comparisonRows} />
              </Reveal>
            </div>
          </section>

          {/* SECTION 13: TRIGGERS */}
          <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="mb-10 max-w-3xl">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight mb-4">
                  Signs You Need Encryption as a Service
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-relaxed">
                  If two or more of these sound familiar, encryption as a service will likely save your team months.
                </p>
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

          {/* SECTION 14: ENGAGEMENT MODELS */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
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

          {/* SECTION 15: CTA BAND */}
          <section className="py-20 sm:py-24 bg-secondary text-white border-b border-white/10 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-grid opacity-40 pointer-events-none"
            />
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
              <Reveal>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-white leading-tight mb-4">
                  Encrypt Your First Field This Week
                </h2>
                <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-3xl mx-auto">
                  You don&apos;t need to rebuild your stack. Pick one sensitive field, connect the API and watch it work. Once that first field is live, encryption as a service stops feeling like a big programme. We&apos;ll help you plan the rest from there.
                </p>
              </Reveal>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => openConsultation("Free Encryption Consultation")}
                  className="px-7 py-3.5 bg-tertiary hover:opacity-95 text-secondary font-bold font-poppins rounded-xl shadow-md shadow-secondary/15 transition-opacity flex items-center gap-2 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                >
                  <span>Book a Free Encryption Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => openConsultation("Talk to a Security Expert")}
                  className="px-6 py-3.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold font-poppins rounded-xl transition-colors text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                >
                  Talk to a Security Expert
                </button>
                <button
                  type="button"
                  onClick={() => setIsChecklistOpen(true)}
                  className="px-6 py-3.5 bg-white/5 hover:border-tertiary border border-white/20 text-white font-semibold font-poppins rounded-xl transition-colors flex items-center gap-2 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                >
                  <Download className="w-4 h-4 text-tertiary" aria-hidden="true" />
                  <span>Download the Data Encryption Checklist</span>
                </button>
              </div>
            </div>
          </section>

          {/* SECTION 16: FAQ */}
          <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight">
                  Frequently Asked Questions
                </h2>
              </Reveal>
              <ServiceFaqAccordion faqs={faqsData} idPrefix="eaas-faq" />
            </div>
          </section>

          {/* SECTION 17: CLOSING */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
              <Reveal>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-outfit text-secondary dark:text-white leading-tight mb-4">
                  Make Encryption the Easy Part
                </h2>
                <p className="text-base sm:text-lg text-labelGray dark:text-gray-300 leading-relaxed">
                  Most companies don&apos;t skip encryption on purpose. It slips because doing it well across every app and every team is genuinely hard. Encryption as a service fixes that by giving developers one simple API and giving your security team one place to watch. Your keys stay in India, your logs stay complete and your next audit gets a lot calmer. Ready to start? Let&apos;s encrypt your first field together.
                </p>
              </Reveal>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => openConsultation("Free Encryption Consultation")}
                  className="px-7 py-4 bg-tertiary hover:opacity-95 text-secondary font-bold font-poppins rounded-xl shadow-md shadow-secondary/15 transition-opacity flex items-center gap-2 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                >
                  <span>Book a Free Encryption Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <Link
                  href="/enterprise-hsm-key-management-platform"
                  className="px-7 py-4 bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/15 text-secondary dark:text-white font-semibold font-poppins rounded-xl hover:border-tertiary transition-colors flex items-center gap-2 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                >
                  <span>Explore QuantumVault</span>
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
          serviceOffering="Encryption as a Service"
          title="Book a Free Encryption Consultation"
          subtitle="Field-level encryption, tokenization, masking & HSM key strategy"
          focusOptions={tierFocusOptions}
          defaultTier={selectedTier}
          successNote="Our security engineering team will reach out within 4 business hours to help you scope your first protected field."
        />

        <ChecklistLeadModal
          isOpen={isChecklistOpen}
          onClose={() => setIsChecklistOpen(false)}
          serviceOffering="Encryption as a Service"
          resourceTitle={EAAS_CHECKLIST_CONFIG.title}
          resourceDescription={EAAS_CHECKLIST_CONFIG.description}
          downloadUrl={EAAS_CHECKLIST_CONFIG.downloadUrl}
          downloadFileName={EAAS_CHECKLIST_CONFIG.downloadFileName}
          downloadSizeLabel={EAAS_CHECKLIST_CONFIG.downloadSizeLabel}
        />
      </div>
    </MotionConfig>
  );
}
