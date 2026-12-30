"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Ban,
  Blocks,
  Building,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Code2,
  ExternalLink,
  EyeOff,
  FileCheck2,
  FileSignature,
  Fingerprint,
  Globe,
  GraduationCap,
  HeartPulse,
  Info,
  KeyRound,
  Landmark,
  MapPin,
  Network,
  RefreshCw,
  Scale,
  ScrollText,
  Settings2,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Truck,
  Users,
  Wallet,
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
import { setIsRequestModalOpen } from "../../../redux/slices/main/homeSlice";
import {
  BOOK_MEETING_URL,
  metaData,
  didRoles,
  ssiVsDidRows,
  buildingBlocks,
  lifecycleSteps,
  platformCapabilities,
  benefitsData,
  useCases,
  rolloutSteps,
  whySecureDApp,
  relatedReading,
  faqsData,
} from "./data";

const ICONS = {
  BadgeCheck,
  Ban,
  Blocks,
  Building,
  Building2,
  EyeOff,
  FileCheck2,
  FileSignature,
  Fingerprint,
  Globe,
  GraduationCap,
  HeartPulse,
  KeyRound,
  Landmark,
  MapPin,
  Network,
  RefreshCw,
  ScrollText,
  Settings2,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Truck,
  Users,
  Wallet,
};

function RenderIcon({ name, className = "w-5 h-5" }) {
  const Icon = ICONS[name] || ShieldCheck;
  return <Icon className={className} aria-hidden="true" />;
}

const cardClass =
  "rounded-2xl bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-tertiary/50 backdrop-blur-md transition-colors duration-200";

function DecentralizedIdentity() {
  const dispatch = useDispatch();
  const [openFaq, setOpenFaq] = useState(0);

  const handleGetStarted = () => {
    dispatch(setIsRequestModalOpen(true));
  };

  const handleBookMeeting = () => {
    window.open(BOOK_MEETING_URL, "_blank", "noopener,noreferrer");
  };

  const toggleFaq = (idx) => {
    setOpenFaq((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-primary dark:bg-secondary text-secondary dark:text-white font-nunitoSans">
        <MetaTags data={metaData} />
        <ScrollProgressBar />
        <Navbar />

        <main id="main-content" className="pt-20">
          {/* ── Hero Section ─────────────────────────────────────────────── */}
          <section className="relative overflow-hidden border-b border-gray-200 dark:border-white/10 bg-grid">
            <div
              className="pointer-events-none absolute -top-24 right-0 h-[380px] w-[420px] rounded-full bg-tertiary/10 dark:bg-tertiary/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-7 space-y-6"
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-tertiary/30 dark:border-tertiary/50 bg-tertiary/10 dark:bg-tertiary/20 px-4 py-1.5 text-xs font-semibold font-poppins tracking-wide text-emerald-700 dark:text-tertiary">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>SecureX-DID &middot; W3C Open Standards</span>
                  </div>

                  <h1 className="font-outfit text-3xl sm:text-5xl font-bold leading-[1.15] tracking-tight text-secondary dark:text-white">
                    Decentralized Identity (DID) and{" "}
                    <span className="text-emerald-700 dark:text-tertiary">
                      Self-Sovereign Identity
                    </span>{" "}
                    Platform for Enterprises
                  </h1>

                  <div className="space-y-4 text-base sm:text-lg leading-relaxed text-labelGray dark:text-gray-300 max-w-2xl">
                    <p>
                      Self-sovereign identity (SSI) means a person or business keeps their own
                      verified credentials in a digital wallet and shares only what a service
                      actually needs. Decentralized identity (DID) is the technology underneath:
                      identifiers and digitally signed credentials that anyone can check without
                      going back to a central database.
                    </p>
                    <p>
                      SecureX-DID is the self-sovereign identity platform from SecureDApp, built
                      for banks, NBFCs, insurers, hospitals, universities and government
                      departments in India. You issue credentials, verify them in seconds and stop
                      holding copies of documents you never really needed in the first place.
                    </p>
                    <p>
                      Nothing about this self-sovereign identity platform is proprietary. It
                      follows the{" "}
                      <a
                        href="https://www.w3.org/TR/did-core/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-emerald-700 dark:text-tertiary underline decoration-emerald-700/50 dark:decoration-tertiary/50 underline-offset-4 hover:decoration-emerald-700 dark:hover:decoration-tertiary"
                      >
                        W3C Decentralized Identifiers (DID) v1.0
                      </a>{" "}
                      specification and the{" "}
                      <a
                        href="https://www.w3.org/TR/vc-data-model-2.0/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-emerald-700 dark:text-tertiary underline decoration-emerald-700/50 dark:decoration-tertiary/50 underline-offset-4 hover:decoration-emerald-700 dark:hover:decoration-tertiary"
                      >
                        W3C Verifiable Credentials Data Model v2.0
                      </a>
                      , so your credentials stay readable outside our ecosystem too.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={handleBookMeeting}
                      className="min-h-[44px] cursor-pointer inline-flex items-center justify-center gap-2 rounded-full bg-tertiary hover:brightness-110 px-7 py-3.5 text-sm font-semibold font-poppins text-secondary shadow-sm transition-[filter,transform] duration-200 hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary dark:focus-visible:ring-tertiary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-secondary"
                    >
                      <Calendar className="w-4 h-4" aria-hidden="true" />
                      <span>Book a Meeting</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleGetStarted}
                      className="min-h-[44px] cursor-pointer inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 dark:border-white/10 px-7 py-3.5 text-sm font-semibold font-poppins text-secondary dark:text-white transition-colors duration-200 hover:border-tertiary dark:hover:border-tertiary active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary dark:focus-visible:ring-tertiary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-secondary"
                    >
                      <span>Get Started</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <p className="inline-flex items-center gap-2 text-sm font-semibold font-poppins text-labelGray dark:text-gray-300 pt-1">
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-700 dark:text-tertiary"
                      aria-hidden="true"
                    />
                    <span>Trusted by 120+ companies.</span>
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-5"
                >
                  <div className="relative mx-auto max-w-md lg:max-w-none overflow-hidden rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-3 backdrop-blur-md">
                    <Image
                      src="/assets/images/ServicePages/s10-hero.webp"
                      alt="SecureX-DID Self-Sovereign Identity Platform architecture illustration"
                      width={640}
                      height={520}
                      priority
                      className="w-full h-auto rounded-2xl object-cover"
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* ── Problem Statement ────────────────────────────────────────── */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <span className="text-sm font-medium text-emerald-700 dark:text-tertiary">
                  Why Change Now
                </span>
                <h2 className="mt-2 font-outfit text-2xl sm:text-4xl font-semibold tracking-tight text-secondary dark:text-white leading-tight">
                  The Problem With How India Verifies People Today
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-4 text-base leading-relaxed text-labelGray dark:text-gray-300">
                <p>
                  Ask anyone who opened a demat account, took a home loan and changed jobs in the
                  same year. Aadhaar, PAN, selfie, address proof. Then the same thing again. And
                  again.
                </p>
                <p>
                  It is one person with one set of documents. Yet by the end of that year, five
                  different companies are sitting on five separate copies of it.
                </p>
                <p>
                  For the person, this is irritating. For the company, it is a real risk. Every
                  copy has to be encrypted, access-controlled, retained for the right period and
                  finally deleted. If even one of those servers leaks, the customer does not blame
                  &ldquo;the system&rdquo;. They blame you.
                </p>
                <p>
                  Here is the part most teams quietly agree with once you ask. You rarely need the
                  full document. A lender needs to know the borrower is an adult with a verified
                  identity. A hospital needs to know the insurance policy is active. Neither of
                  them needs the date of birth, home address and photograph bundled together.
                </p>
                <div className="rounded-2xl border border-tertiary/30 dark:border-tertiary/50 bg-tertiary/10 dark:bg-tertiary/20 p-5 text-secondary dark:text-white font-medium">
                  That gap is exactly what a self-sovereign identity platform closes. You receive
                  proof of the one fact you asked about, and everything else stays in the
                  user&rsquo;s wallet.
                </div>
              </div>
            </Reveal>
          </section>

          {/* ── What Is SSI & What Is DID ────────────────────────────────── */}
          <section className="border-y border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.02]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-14">
              <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5">
                  <span className="text-sm font-medium text-emerald-700 dark:text-tertiary">
                    Core Model
                  </span>
                  <h2 className="mt-2 font-outfit text-2xl sm:text-4xl font-semibold tracking-tight text-secondary dark:text-white">
                    What Is Self-Sovereign Identity?
                  </h2>
                </div>
                <div className="lg:col-span-7 space-y-4 text-base leading-relaxed text-labelGray dark:text-gray-300">
                  <p>
                    Self-sovereign identity is a model in which the individual or organisation,
                    not a company&rsquo;s database, holds the identity credentials. They decide
                    what to share, with whom and for how long.
                  </p>
                  <p>
                    Trust does not come from a central authority keeping everyone&rsquo;s records.
                    Instead, it comes from two things: the reputation of whoever issued the
                    credential, and the cryptographic signature that proves the credential has not
                    been changed since.
                  </p>
                </div>
              </Reveal>

              <div className="pt-8 border-t border-gray-200 dark:border-white/10 space-y-8">
                <Reveal className="max-w-3xl space-y-3">
                  <h2 className="font-outfit text-2xl sm:text-4xl font-semibold tracking-tight text-secondary dark:text-white">
                    What Is Decentralized Identity (DID)?
                  </h2>
                  <p className="text-base leading-relaxed text-labelGray dark:text-gray-300">
                    Decentralized identity is the set of technologies that makes SSI, and any self
                    sovereign identity platform, work in practice. It lets people, organisations
                    and even devices prove who they are without a central party sitting in the
                    middle of every check. Three roles keep the whole thing running:
                  </p>
                </Reveal>

                <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {didRoles.map((item) => (
                    <StaggerItem key={item.role}>
                      <div className={`h-full p-6 ${cardClass}`}>
                        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-tertiary/10 dark:bg-tertiary/25 text-emerald-700 dark:text-tertiary">
                          <RenderIcon name={item.icon} className="w-5 h-5" />
                        </div>
                        <h3 className="font-outfit text-xl font-semibold text-secondary dark:text-white">
                          {item.role}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-labelGray dark:text-gray-300">
                          {item.description}
                        </p>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGrid>

                <Reveal>
                  <p className="max-w-3xl text-base leading-relaxed text-labelGray dark:text-gray-300">
                    Since sensitive data is not pooled in one place, there is no single honeypot
                    for attackers to target. For most security teams, that one change alters the
                    entire risk picture.
                  </p>
                </Reveal>
              </div>
            </div>
          </section>

          {/* ── SSI vs DID Comparison Table ──────────────────────────────── */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <Reveal className="max-w-3xl mb-8 space-y-3">
              <span className="text-sm font-medium text-emerald-700 dark:text-tertiary">
                Key Distinction
              </span>
              <h2 className="font-outfit text-2xl sm:text-4xl font-semibold tracking-tight text-secondary dark:text-white">
                SSI vs DID: What Is the Difference?
              </h2>
              <p className="text-base leading-relaxed text-labelGray dark:text-gray-300">
                People use the two terms as if they mean the same thing, and in casual
                conversation that is fine. But if you are evaluating a vendor, the difference
                matters.
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10">
                <table className="w-full min-w-[600px] text-left border-collapse">
                  <thead>
                    <tr className="bg-white dark:bg-white/5 border-b border-gray-200 dark:border-white/10">
                      <th
                        scope="col"
                        className="py-4 px-6 text-xs font-semibold font-poppins uppercase tracking-wider text-labelGray dark:text-gray-300 w-1/4"
                      >
                        Dimension
                      </th>
                      <th
                        scope="col"
                        className="py-4 px-6 font-outfit text-sm font-semibold text-secondary dark:text-white w-[37.5%]"
                      >
                        Decentralized Identity (DID)
                      </th>
                      <th
                        scope="col"
                        className="py-4 px-6 font-outfit text-sm font-semibold text-emerald-700 dark:text-tertiary w-[37.5%]"
                      >
                        Self-Sovereign Identity (SSI)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-white/10 bg-primary dark:bg-secondary/40">
                    {ssiVsDidRows.map((row) => (
                      <tr key={row.aspect}>
                        <th
                          scope="row"
                          className="py-4 px-6 text-sm font-semibold font-outfit text-secondary dark:text-white align-top"
                        >
                          {row.aspect}
                        </th>
                        <td className="py-4 px-6 text-sm leading-relaxed text-labelGray dark:text-gray-300 align-top">
                          {row.did}
                        </td>
                        <td className="py-4 px-6 text-sm leading-relaxed text-secondary dark:text-slate-200 align-top">
                          {row.ssi}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>

            <Reveal>
              <p className="mt-6 max-w-3xl text-base leading-relaxed text-labelGray dark:text-gray-300">
                Put simply, DID is how it works and SSI is who is in charge. A serious self
                sovereign identity platform has to deliver both. Otherwise you end up with
                decentralized technology that still behaves like a central database.
              </p>
            </Reveal>
          </section>

          {/* ── Four Building Blocks ─────────────────────────────────────── */}
          <section className="border-y border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.02]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
              <Reveal className="max-w-3xl mb-10">
                <span className="text-sm font-medium text-emerald-700 dark:text-tertiary">
                  Architecture
                </span>
                <h2 className="mt-2 font-outfit text-2xl sm:text-4xl font-semibold tracking-tight text-secondary dark:text-white">
                  The Four Building Blocks of a Self Sovereign Identity Platform
                </h2>
              </Reveal>

              <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {buildingBlocks.map((block) => (
                  <StaggerItem key={block.number}>
                    <div className={`h-full p-7 flex flex-col gap-3 ${cardClass}`}>
                      <div className="flex items-center justify-between">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-tertiary/10 dark:bg-tertiary/25 text-emerald-700 dark:text-tertiary">
                          <RenderIcon name={block.icon} className="w-5 h-5" />
                        </div>
                        <span className="font-poppins text-xs font-semibold tracking-widest text-labelGray dark:text-gray-300">
                          {block.number}
                        </span>
                      </div>
                      <h3 className="font-outfit text-xl font-semibold text-secondary dark:text-white">
                        {block.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-labelGray dark:text-gray-300">
                        {block.description}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </section>

          {/* ── How SecureX-DID Works ────────────────────────────────────── */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <Reveal className="max-w-3xl mb-10 space-y-3">
              <span className="text-sm font-medium text-emerald-700 dark:text-tertiary">
                Lifecycle
              </span>
              <h2 className="font-outfit text-2xl sm:text-4xl font-semibold tracking-tight text-secondary dark:text-white">
                How the SecureX-DID Self-Sovereign Identity Platform Works
              </h2>
              <p className="text-base leading-relaxed text-labelGray dark:text-gray-300">
                Here is the full lifecycle, step by step, without the jargon.
              </p>
            </Reveal>

            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {lifecycleSteps.map((item) => (
                <StaggerItem key={item.step}>
                  <div className={`h-full p-5 flex flex-col gap-3 ${cardClass}`}>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-tertiary/10 dark:bg-tertiary/25 text-emerald-700 dark:text-tertiary">
                        <RenderIcon name={item.icon} className="w-4 h-4" />
                      </span>
                      <span className="font-poppins text-xs font-bold text-emerald-700 dark:text-tertiary">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-outfit text-lg font-semibold text-secondary dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-labelGray dark:text-gray-300">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>

            <Reveal delay={0.05}>
              <div className="mt-8 flex items-start gap-4 rounded-2xl border border-tertiary/30 dark:border-tertiary/50 bg-tertiary/10 dark:bg-tertiary/20 p-6">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tertiary/15 dark:bg-tertiary/20 text-emerald-700 dark:text-tertiary">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-secondary dark:text-slate-100">
                  Where the use case calls for it, our self sovereign identity platform also
                  supports <strong>zero-knowledge proofs</strong>. With these, a user can prove
                  &ldquo;I am above 18&rdquo; without ever revealing the actual date of birth.
                </p>
              </div>
            </Reveal>
          </section>

          {/* ── What You Get With SecureX-DID ────────────────────────────── */}
          <section className="border-y border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.02]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
              <Reveal className="max-w-3xl mb-10 space-y-3">
                <span className="text-sm font-medium text-emerald-700 dark:text-tertiary">
                  Platform Capabilities
                </span>
                <h2 className="font-outfit text-2xl sm:text-4xl font-semibold tracking-tight text-secondary dark:text-white">
                  What You Get With SecureX-DID
                </h2>
                <p className="text-base leading-relaxed text-labelGray dark:text-gray-300">
                  We built SecureX-DID as a self sovereign identity platform for regulated Indian
                  businesses. The idea is simple: get the benefits of SSI without tearing out
                  systems that already work.
                </p>
              </Reveal>

              <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {platformCapabilities.map((cap) => (
                  <StaggerItem key={cap.title}>
                    <div className={`h-full p-6 flex flex-col gap-3 ${cardClass}`}>
                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-tertiary/10 dark:bg-tertiary/25 text-emerald-700 dark:text-tertiary">
                          <RenderIcon name={cap.icon} className="w-5 h-5" />
                        </div>
                        {cap.badge && (
                          <span className="rounded-full border border-tertiary/30 dark:border-tertiary/50 bg-tertiary/10 dark:bg-tertiary/20 px-3 py-0.5 text-[11px] font-semibold font-poppins text-emerald-700 dark:text-tertiary">
                            {cap.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="font-outfit text-lg font-semibold text-secondary dark:text-white">
                        {cap.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-labelGray dark:text-gray-300">
                        {cap.description}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </section>

          {/* ── Benefits of DID Technology ───────────────────────────────── */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <Reveal className="max-w-3xl mb-10 space-y-3">
              <span className="text-sm font-medium text-emerald-700 dark:text-tertiary">
                Value
              </span>
              <h2 className="font-outfit text-2xl sm:text-4xl font-semibold tracking-tight text-secondary dark:text-white">
                Benefits of DID Technology
              </h2>
              <p className="text-base leading-relaxed text-labelGray dark:text-gray-300">
                Here is what actually changes once a self sovereign identity platform goes live.
              </p>
            </Reveal>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <StaggerItem>
                <div className={`h-full p-7 ${cardClass}`}>
                  <div className="mb-5 inline-flex items-center gap-3 font-outfit text-xl font-semibold text-secondary dark:text-white">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-tertiary/10 dark:bg-tertiary/25 text-emerald-700 dark:text-tertiary">
                      <Building2 className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span>For Organisations</span>
                  </div>
                  <ul className="space-y-4">
                    {benefitsData.organisations.map((item) => (
                      <li key={item.label} className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-tertiary"
                          aria-hidden="true"
                        />
                        <span className="text-sm leading-relaxed text-labelGray dark:text-gray-300">
                          <strong className="text-secondary dark:text-white">
                            {item.label}:
                          </strong>{" "}
                          {item.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className={`h-full p-7 ${cardClass}`}>
                  <div className="mb-5 inline-flex items-center gap-3 font-outfit text-xl font-semibold text-secondary dark:text-white">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-tertiary/10 dark:bg-tertiary/25 text-emerald-700 dark:text-tertiary">
                      <Code2 className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span>For Developers</span>
                  </div>
                  <ul className="space-y-4">
                    {benefitsData.developers.map((item) => (
                      <li key={item.label} className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-tertiary"
                          aria-hidden="true"
                        />
                        <span className="text-sm leading-relaxed text-labelGray dark:text-gray-300">
                          <strong className="text-secondary dark:text-white">
                            {item.label}:
                          </strong>{" "}
                          {item.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            </StaggerGrid>
          </section>

          {/* ── Use Cases ────────────────────────────────────────────────── */}
          <section className="border-y border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.02]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
              <Reveal className="max-w-3xl mb-10 space-y-3">
                <span className="text-sm font-medium text-emerald-700 dark:text-tertiary">
                  Industries
                </span>
                <h2 className="font-outfit text-2xl sm:text-4xl font-semibold tracking-tight text-secondary dark:text-white">
                  Where a Self-Sovereign Identity Platform Makes the Biggest Difference
                </h2>
                <p className="text-base leading-relaxed text-labelGray dark:text-gray-300">
                  SSI is useful anywhere trust has to travel from one organisation to another. A
                  few examples we see most often:
                </p>
              </Reveal>

              <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {useCases.map((uc) => (
                  <StaggerItem key={uc.sector}>
                    <div className={`h-full p-6 flex flex-col gap-3 ${cardClass}`}>
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-tertiary/10 dark:bg-tertiary/25 text-emerald-700 dark:text-tertiary">
                        <RenderIcon name={uc.icon} className="w-5 h-5" />
                      </div>
                      <h3 className="font-outfit text-lg font-semibold text-secondary dark:text-white">
                        {uc.sector}
                      </h3>
                      <p className="text-sm leading-relaxed text-labelGray dark:text-gray-300">
                        {uc.description}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </section>

          {/* ── Existing Systems & Honest Fit ────────────────────────────── */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-12">
            <div>
              <Reveal className="max-w-3xl mb-8 space-y-3">
                <span className="text-sm font-medium text-emerald-700 dark:text-tertiary">
                  Integration
                </span>
                <h2 className="font-outfit text-2xl sm:text-4xl font-semibold tracking-tight text-secondary dark:text-white">
                  Can SecureX-DID Work With Your Existing Systems?
                </h2>
                <p className="text-base leading-relaxed text-labelGray dark:text-gray-300">
                  Yes, and honestly, that is usually where we begin the conversation. Most
                  enterprises already run an IAM stack, a KYC vendor and a core banking or HRMS
                  system. Replacing all of it at once is neither realistic nor necessary. A
                  typical rollout looks like this:
                </p>
              </Reveal>

              <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {rolloutSteps.map((s) => (
                  <StaggerItem key={s.step}>
                    <div className={`h-full p-6 ${cardClass}`}>
                      <span className="font-poppins text-xs font-bold tracking-widest text-emerald-700 dark:text-tertiary">
                        STEP {s.step}
                      </span>
                      <h3 className="mt-2 font-outfit text-lg font-semibold text-secondary dark:text-white">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-labelGray dark:text-gray-300">
                        {s.description}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>

              <Reveal>
                <p className="mt-6 max-w-3xl text-base leading-relaxed text-labelGray dark:text-gray-300">
                  Your existing login and access controls keep working as they do today. The self
                  sovereign identity platform only takes over the steps where documents were being
                  copied, emailed and checked again.
                </p>
              </Reveal>
            </div>

            <StaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <StaggerItem>
                <div className="h-full rounded-2xl border border-amber-300/60 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-500/5 p-7 space-y-4">
                  <div className="inline-flex items-center gap-2 text-amber-800 dark:text-amber-300 font-outfit text-xl font-semibold">
                    <Info className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <h2>When SSI Is Not the Right Fit (Yet)</h2>
                  </div>
                  <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    <p>
                      We would rather say this upfront than discover it in month three of a
                      project.
                    </p>
                    <p>
                      If your identity checks happen entirely inside one application and no other
                      organisation ever relies on them, a self sovereign identity platform adds
                      only modest value. The real value shows up when a credential issued by one
                      party is reused by others: group companies, partners, regulators or the
                      wider industry.
                    </p>
                    <p>
                      Similarly, SSI needs some change management. Users have to get comfortable
                      with a wallet, and partners have to agree to accept credentials. A narrow,
                      well-chosen pilot makes that far easier than a big-bang launch.
                    </p>
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className={`h-full p-7 space-y-4 ${cardClass}`}>
                  <div className="inline-flex items-center gap-2 text-secondary dark:text-white font-outfit text-xl font-semibold">
                    <Scale
                      className="w-5 h-5 shrink-0 text-emerald-700 dark:text-tertiary"
                      aria-hidden="true"
                    />
                    <h2>SSI and the DPDP Act: Aligned, But Not a Shortcut</h2>
                  </div>
                  <div className="space-y-3 text-sm leading-relaxed text-labelGray dark:text-gray-300">
                    <p>
                      Let us be clear here, because a lot of messaging online blurs the point. The
                      Digital Personal Data Protection Act, 2023 does not name self-sovereign
                      identity as a compliance mechanism. SSI is not a DPDP checkbox.
                    </p>
                    <p>
                      What a self sovereign identity platform does is match the principles the Act
                      rests on. Purpose limitation, data minimisation and user control are native
                      to how verifiable credentials work. When you collect less, you have less to
                      protect, less to erase and less to explain during an audit.
                    </p>
                    <p>
                      DPDP enforcement is phased, and the substantive obligations for data
                      fiduciaries apply from <strong>May 2027</strong>. That gives enterprises a
                      practical window to redesign onboarding flows around a self sovereign
                      identity platform now, instead of scrambling at the last minute.
                    </p>
                  </div>
                </div>
              </StaggerItem>
            </StaggerGrid>
          </section>

          {/* ── Why Choose SecureDApp ────────────────────────────────────── */}
          <section className="border-y border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.02]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
              <Reveal className="max-w-3xl mb-10 space-y-3">
                <span className="text-sm font-medium text-emerald-700 dark:text-tertiary">
                  Why SecureDApp
                </span>
                <h2 className="font-outfit text-2xl sm:text-4xl font-semibold tracking-tight text-secondary dark:text-white">
                  Why Choose SecureDApp for Your Self Sovereign Identity Platform
                </h2>
                <p className="text-base leading-relaxed text-labelGray dark:text-gray-300">
                  SecureDApp has spent years building security infrastructure on blockchain and
                  applied cryptography. That background shaped every design decision in
                  SecureX-DID.
                </p>
              </Reveal>

              <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                {whySecureDApp.map((item) => (
                  <StaggerItem key={item.title}>
                    <div className={`h-full p-5 flex flex-col gap-3 ${cardClass}`}>
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-tertiary/10 dark:bg-tertiary/25 text-emerald-700 dark:text-tertiary">
                        <RenderIcon name={item.icon} className="w-5 h-5" />
                      </div>
                      <h3 className="font-outfit text-base font-semibold text-secondary dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-labelGray dark:text-gray-300">
                        {item.description}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </section>

          {/* ── Related Reading ──────────────────────────────────────────── */}
          {relatedReading.length > 0 && (
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
              <Reveal>
                <h2 className="font-outfit text-xl sm:text-2xl font-semibold tracking-tight text-secondary dark:text-white mb-5">
                  Related Reading
                </h2>
                <div className="flex flex-wrap gap-3">
                  {relatedReading.map((post) => (
                    <a
                      key={post.url}
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-2 text-sm font-semibold font-poppins text-secondary dark:text-slate-200 transition-colors duration-200 hover:border-tertiary dark:hover:border-tertiary hover:text-emerald-700 dark:hover:text-tertiary"
                    >
                      <span>{post.label}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </Reveal>
            </section>
          )}

          {/* ── Frequently Asked Questions ───────────────────────────────── */}
          <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <Reveal className="text-center mb-10">
              <span className="text-sm font-medium text-emerald-700 dark:text-tertiary">
                FAQs
              </span>
              <h2 className="mt-2 font-outfit text-2xl sm:text-4xl font-semibold tracking-tight text-secondary dark:text-white">
                Frequently Asked Questions
              </h2>
            </Reveal>

            <div className="space-y-3">
              {faqsData.map((faq, idx) => {
                const isOpen = openFaq === idx;
                const panelId = `did-faq-panel-${idx}`;
                const btnId = `did-faq-btn-${idx}`;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${isOpen
                      ? "border-tertiary/60 dark:border-tertiary/60 bg-white dark:bg-white/5 shadow-sm"
                      : "border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 hover:border-tertiary/40 dark:border-tertiary/40"
                      }`}
                  >
                    <h3>
                      <button
                        id={btnId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleFaq(idx)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-outfit text-base sm:text-lg font-semibold text-secondary dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-tertiary dark:focus-visible:ring-tertiary"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-emerald-700 dark:text-tertiary transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                            }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={btnId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-5 text-sm sm:text-base leading-relaxed text-labelGray dark:text-gray-300">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ── Final CTA Band ───────────────────────────────────────────── */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl bg-secondary dark:bg-white/5 border border-white/10 px-6 py-12 sm:px-12 sm:py-16 text-center text-white">
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(18,213,118,0.18),transparent_50%)]"
                  aria-hidden="true"
                />
                <div className="relative max-w-2xl mx-auto space-y-5">
                  <h2 className="font-outfit text-2xl sm:text-4xl font-bold tracking-tight">
                    Ready to Stop Collecting{" "}
                    <span className="text-tertiary">Data You Don&rsquo;t Need?</span>
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-200">
                    Every document you store is one more document you have to protect. SecureX-DID
                    helps you verify what matters and leave the rest with the user, on a
                    self-sovereign identity platform built for Indian enterprises and global open
                    standards.
                  </p>
                  <p className="text-sm sm:text-base text-slate-300">
                    Tell us about your first use case. We will show you how it fits into the stack
                    you already run.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
                    <button
                      type="button"
                      onClick={handleBookMeeting}
                      className="min-h-[44px] cursor-pointer inline-flex items-center justify-center gap-2 rounded-full bg-tertiary hover:brightness-110 px-7 py-3.5 text-sm font-semibold font-poppins text-secondary shadow-sm transition-[filter,transform] duration-200 hover:brightness-105 active:scale-[0.98]"
                    >
                      <Calendar className="w-4 h-4" aria-hidden="true" />
                      <span>Book a Meeting</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleGetStarted}
                      className="min-h-[44px] cursor-pointer inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold font-poppins text-white transition-colors duration-200 hover:border-tertiary dark:hover:border-tertiary hover:text-tertiary active:scale-[0.98]"
                    >
                      <span>Get Started</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>
        </main>

        <Footer />
        <BookMeetCta />
      </div>
    </MotionConfig>
  );
}

export default DecentralizedIdentity;
