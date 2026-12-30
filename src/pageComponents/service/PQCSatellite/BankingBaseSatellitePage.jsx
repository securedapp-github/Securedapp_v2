"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  ExternalLink,
  AlertTriangle,
  FileText,
  Radar,
  Scale,
  ShieldCheck,
  KeySquare,
  FileCheck2,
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
import MilestoneCountdownTimer from "./MilestoneCountdownTimer";
import SatelliteRiskPanel from "./SatelliteRiskPanel";
import GsapKeySizeScale from "./GsapKeySizeScale";
import ChapterRuleDivider from "./slides/ChapterRuleDivider";
import HiddenCryptoSlideDeck from "./slides/HiddenCryptoSlides";
import RoadmapSlideDeck from "./slides/RoadmapSlides";
import {
  CursorFollowerRing,
  AmbientGridSpotlight,
  SpotlightCard,
  TiltSheenFrame,
  MagneticWrap,
} from "./CursorLiveLayer";

function badgeToneClass(tone) {
  if (tone === "cat1" || tone === "high") {
    return "bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/25";
  }
  if (tone === "cat2" || tone === "medium") {
    return "bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-500/25";
  }
  if (tone === "cat3" || tone === "warn") {
    return "bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/25";
  }
  if (tone === "cat4" || tone === "low") {
    return "bg-tertiary/10 text-emerald-800 dark:text-tertiary border-tertiary/30";
  }
  return "bg-gray-100 dark:bg-white/[0.06] text-secondary dark:text-gray-200 border-gray-200 dark:border-white/15";
}

function SimpleTable({ columns = [], rows = [], minWidth = "min-w-[680px]" }) {
  return (
    <>
      {/* Mobile stacked ledger cards */}
      <div className="md:hidden space-y-3">
        {rows.map((cells, rIdx) => (
          <div
            key={`mob-${cells[0]?.text || cells[0]}-${rIdx}`}
            className="p-4 rounded-xl bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-2.5"
          >
            {cells.map((cell, cIdx) => {
              const colLabel = columns[cIdx];
              const isFirst = cIdx === 0;
              if (cell && typeof cell === "object" && cell.badge) {
                return (
                  <div key={cIdx} className="flex flex-wrap items-center justify-between gap-2">
                    {colLabel && (
                      <span className="text-[11px] font-mono uppercase tracking-wider text-labelGray dark:text-gray-400">
                        {colLabel}
                      </span>
                    )}
                    <span
                      className={`inline-block font-poppins font-semibold tabular-nums text-xs px-2.5 py-1 rounded border ${badgeToneClass(
                        cell.tone
                      )}`}
                    >
                      {cell.text}
                    </span>
                  </div>
                );
              }
              if (cell && typeof cell === "object" && cell.mono) {
                return (
                  <div key={cIdx} className="flex flex-wrap items-center justify-between gap-2">
                    {colLabel && (
                      <span className="text-[11px] font-mono uppercase tracking-wider text-labelGray dark:text-gray-400">
                        {colLabel}
                      </span>
                    )}
                    <span className="font-mono font-bold tabular-nums text-sm text-secondary dark:text-tertiary">
                      {cell.text}
                    </span>
                  </div>
                );
              }
              return (
                <div key={cIdx} className={isFirst ? "pb-1 border-b border-gray-200 dark:border-white/10" : "space-y-0.5"}>
                  {!isFirst && colLabel && (
                    <div className="text-[11px] font-mono uppercase tracking-wider text-labelGray dark:text-gray-400">
                      {colLabel}
                    </div>
                  )}
                  <div
                    className={`text-sm leading-relaxed font-nunitoSans ${
                      isFirst
                        ? "font-outfit font-semibold text-secondary dark:text-white"
                        : "text-labelGray dark:text-gray-300"
                    }`}
                  >
                    {cell}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Desktop hairline table */}
      <div className="hidden md:block bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className={`w-full ${minWidth} text-left border-collapse`}>
            {columns.length > 0 && (
              <thead>
                <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-secondary">
                  {columns.map((col) => (
                    <th
                      key={col}
                      className="py-4 px-5 font-outfit font-bold text-sm text-secondary dark:text-white"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody className="divide-y divide-gray-200 dark:divide-white/10">
              {rows.map((cells, rIdx) => (
                <tr key={`${cells[0]?.text || cells[0]}-${rIdx}`}>
                  {cells.map((cell, cIdx) => {
                    if (cell && typeof cell === "object" && cell.badge) {
                      return (
                        <td key={cIdx} className="py-4 px-5 align-top whitespace-nowrap">
                          <span
                            className={`inline-block font-poppins font-semibold tabular-nums text-xs px-2.5 py-1 rounded border ${badgeToneClass(
                              cell.tone
                            )}`}
                          >
                            {cell.text}
                          </span>
                        </td>
                      );
                    }
                    if (cell && typeof cell === "object" && cell.mono) {
                      return (
                        <td
                          key={cIdx}
                          className="py-4 px-5 font-mono font-bold tabular-nums text-sm text-secondary dark:text-tertiary whitespace-nowrap align-top"
                        >
                          {cell.text}
                        </td>
                      );
                    }
                    return (
                      <td
                        key={cIdx}
                        className={`py-4 px-5 text-sm leading-relaxed align-top font-nunitoSans ${
                          cIdx === 0
                            ? "font-outfit font-semibold text-secondary dark:text-white"
                            : "text-labelGray dark:text-gray-300"
                        }`}
                      >
                        {cell}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default function BankingBaseSatellitePage({
  config,
  hiddenCryptoSlideMode = "rows",
  roadmapSlideMode = "pinned-stack",
  binderTitle,
  binderSummary,
  binderPoints = [],
  editionMeta = "EDITION: QRA-S / RBI Q-SAFE",
  horizonMeta = "HORIZON: DEC 2027 – DEC 2029",
  extraHeroStrip = null,
  renderInteractiveWidget = null,
  renderExtraSections = null,
}) {
  const [isConsultOpen, setIsConsultOpen] = useState(false);
  const [consultFocus, setConsultFocus] = useState(config.focusOptions[0]);
  const [prefillMessage, setPrefillMessage] = useState("");
  const [resourceModal, setResourceModal] = useState(null);

  const openConsultation = (focus = config.focusOptions[0], note = "") => {
    setConsultFocus(focus);
    setPrefillMessage(note);
    setIsConsultOpen(true);
  };

  const openChecklist = () => setResourceModal("checklist");
  const openSecurityNote = () => setResourceModal("security-note");

  const activeResource =
    resourceModal === "security-note" ? config.securityNoteConfig : config.checklistConfig;

  return (
    <MotionConfig reducedMotion="user">
      <CursorFollowerRing />
      <div className="bg-primary dark:bg-secondary font-nunitoSans text-secondary dark:text-white selection:bg-tertiary/25 selection:text-secondary dark:selection:text-white transition-colors duration-200 min-h-screen overflow-x-clip">
        <MetaTags data={config.metaData} />
        <ScrollProgressBar />
        <Navbar />

        <main>
          {/* SECTION 1: HERO — Broadsheet Masthead + 5-Metric Ticker + Asymmetric Risk Desk */}
          <AmbientGridSpotlight className="pt-28 pb-16 sm:pb-20 bg-primary dark:bg-secondary bg-grid border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              {/* Double-Hairline Broadsheet Masthead */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="border-t-2 border-b border-secondary dark:border-white/30 py-6 sm:py-8 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-200 dark:border-white/10 text-[11px] font-mono uppercase tracking-[0.14em] text-labelGray dark:text-gray-300">
                  <span className="font-semibold text-emerald-800 dark:text-tertiary">
                    {config.hero.eyebrow}
                  </span>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums">
                    <span>{editionMeta}</span>
                    <span aria-hidden="true" className="text-gray-300 dark:text-white/20">|</span>
                    <span>{horizonMeta}</span>
                  </div>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[3.75rem] font-bold font-outfit leading-[1.05] tracking-[-0.025em] text-secondary dark:text-white text-balance">
                  {config.hero.title}
                </h1>
              </motion.div>

              {/* Horizontal 5-Metric Ticker Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {config.hero.stats.map((stat) => (
                  <SpotlightCard key={stat.value} className="p-4 rounded-xl bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10">
                    <div className="font-poppins font-bold text-2xl sm:text-3xl tabular-nums text-secondary dark:text-white tracking-tight">
                      {stat.value}
                    </div>
                    <p className="text-xs sm:text-sm font-nunitoSans text-labelGray dark:text-gray-300 leading-snug mt-1.5">
                      {stat.label}
                    </p>
                  </SpotlightCard>
                ))}
              </div>

              {extraHeroStrip}

              {/* Asymmetric 12-Col Risk Desk */}
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start pt-2">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-7 space-y-6"
                >
                  <p className="text-base sm:text-lg font-nunitoSans text-labelGray dark:text-gray-300 leading-[1.65] max-w-[66ch]">
                    {config.hero.body}
                  </p>

                  {config.hero.countdown && (
                    <div className="pt-1">
                      <MilestoneCountdownTimer
                        targetIso={config.hero.countdown.targetIso}
                        label={config.hero.countdown.label}
                        dateLabel={config.hero.countdown.dateLabel}
                        fallbackDays={config.hero.countdown.fallbackDays}
                      />
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                    <MagneticWrap className="w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={() => openConsultation(config.focusOptions[0])}
                        className="w-full sm:w-auto text-center min-h-[48px] px-7 py-3.5 rounded-xl bg-tertiary text-secondary font-poppins font-semibold text-sm sm:text-base hover:brightness-110 transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2"
                      >
                        <span>{config.hero.primaryCta}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </button>
                    </MagneticWrap>

                    <button
                      type="button"
                      onClick={openChecklist}
                      className="w-full sm:w-auto text-center min-h-[48px] px-6 py-3.5 rounded-xl bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-secondary dark:text-white font-poppins font-semibold text-sm sm:text-base hover:border-tertiary transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2"
                    >
                      <Download className="w-4 h-4 text-emerald-700 dark:text-tertiary shrink-0" aria-hidden="true" />
                      <span>{config.hero.secondaryCta}</span>
                    </button>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-5"
                >
                  {config.hero.panel && (
                    <TiltSheenFrame>
                      <SatelliteRiskPanel {...config.hero.panel} />
                    </TiltSheenFrame>
                  )}
                </motion.div>
              </div>
            </div>
          </AmbientGridSpotlight>

          {/* SECTION 2: DEFINITION */}
          <AmbientGridSpotlight className="py-20 sm:py-24 bg-primary dark:bg-secondary bg-grid border-b border-gray-200 dark:border-white/10">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <Reveal className="grid md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-4 space-y-4">
                  <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] leading-[1.15] text-secondary dark:text-white text-balance">
                    {config.definition.title}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-mono px-2.5 py-1 rounded bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-secondary dark:text-tertiary">
                      ML-KEM · FIPS 203
                    </span>
                    <span className="text-xs font-mono px-2.5 py-1 rounded bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-secondary dark:text-tertiary">
                      ML-DSA · FIPS 204
                    </span>
                    <span className="text-xs font-mono px-2.5 py-1 rounded bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-secondary dark:text-tertiary">
                      SLH-DSA · FIPS 205
                    </span>
                  </div>
                </div>
                <SpotlightCard className="md:col-span-8 p-6 sm:p-8 rounded-xl bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-4 text-base sm:text-lg font-nunitoSans text-labelGray dark:text-gray-300 leading-[1.7] max-w-[68ch]">
                  {(config.definition.paragraphs || []).map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </SpotlightCard>
              </Reveal>
            </div>
          </AmbientGridSpotlight>

          {/* SECTION 3: THREAT BLOCK (HNDL / TNFL) */}
          <AmbientGridSpotlight livingBand darkSurface className="py-20 sm:py-24 bg-secondary text-white border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="grid lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-tertiary">
                    <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Quantum Threat Horizon</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] leading-[1.15] text-white text-balance">
                    {config.threat.title}
                  </h2>
                  <div className="space-y-4 text-base font-nunitoSans text-gray-300 leading-[1.7]">
                    {(config.threat.paragraphs || []).map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  {config.threat.riskFlow && (
                    <div className="p-5 rounded-lg border border-white/15 bg-white/[0.04] space-y-3">
                      <div className="text-xs font-mono uppercase tracking-wider text-red-300">
                        {config.threat.riskLaneTitle}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-gray-200">
                        {config.threat.riskFlow.map((step, idx) => (
                          <React.Fragment key={step}>
                            <span className="px-2.5 py-1 rounded bg-white/[0.06] border border-white/10">
                              {step}
                            </span>
                            {idx < config.threat.riskFlow.length - 1 && (
                              <span className="text-red-400" aria-hidden="true">→</span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  )}

                  {config.threat.safeFlow && (
                    <div className="p-5 rounded-lg border border-tertiary/30 bg-tertiary/10 space-y-3">
                      <div className="text-xs font-mono uppercase tracking-wider text-tertiary">
                        {config.threat.safeLaneTitle}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-white">
                        {config.threat.safeFlow.map((step, idx) => (
                          <React.Fragment key={step}>
                            <span className="px-2.5 py-1 rounded bg-white/[0.08] border border-tertiary/30">
                              {step}
                            </span>
                            {idx < config.threat.safeFlow.length - 1 && (
                              <span className="text-tertiary" aria-hidden="true">→</span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </AmbientGridSpotlight>

          {/* SECTION 4: DIFFERENCE */}
          <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <Reveal className="max-w-3xl">
                <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] text-secondary dark:text-white">
                  {config.difference.title}
                </h2>
              </Reveal>

              <div className="grid md:grid-cols-2 gap-6">
                <SpotlightCard className="p-7 sm:p-8 rounded-xl bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-3">
                  <span className="inline-block font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded bg-gray-100 dark:bg-white/10 text-secondary dark:text-gray-200">
                    Legacy Posture
                  </span>
                  <h3 className="font-outfit font-bold text-xl text-secondary dark:text-white">
                    {config.difference.leftTitle}
                  </h3>
                  {(config.difference.leftParagraphs || []).map((p, idx) => (
                    <p key={idx} className="text-sm sm:text-base font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                      {p}
                    </p>
                  ))}
                </SpotlightCard>
                <SpotlightCard className="p-7 sm:p-8 rounded-xl bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-3">
                  <span className="inline-block font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded bg-tertiary/10 border border-tertiary/30 text-emerald-800 dark:text-tertiary">
                    Quantum-Safe Target
                  </span>
                  <h3 className="font-outfit font-bold text-xl text-secondary dark:text-white">
                    {config.difference.rightTitle}
                  </h3>
                  {(config.difference.rightParagraphs || []).map((p, idx) => (
                    <p key={idx} className="text-sm sm:text-base font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                      {p}
                    </p>
                  ))}
                </SpotlightCard>
              </div>

              {config.difference.callout && (
                <p className="text-sm font-nunitoSans text-labelGray dark:text-gray-300 border-l-2 border-tertiary pl-4">
                  {config.difference.callout}
                </p>
              )}
            </div>
          </section>

          <ChapterRuleDivider label="REGULATORY & PRIORITY LEDGER" />

          {/* SECTION 5: REGULATORY CARDS & TIMELINE */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <Reveal className="max-w-3xl space-y-3">
                <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] text-secondary dark:text-white">
                  {config.regulatory.title}
                </h2>
                <p className="text-base sm:text-lg font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                  {config.regulatory.intro}
                </p>
              </Reveal>

              <div className="grid md:grid-cols-3 gap-6">
                {(config.regulatory.cards || []).map((card) => (
                  <SpotlightCard
                    key={card.title}
                    className="p-6 bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl space-y-3"
                  >
                    <h3 className="font-outfit font-bold text-xl text-secondary dark:text-white">
                      {card.title}
                    </h3>
                    <p className="text-sm font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                      {card.body}
                    </p>
                  </SpotlightCard>
                ))}
              </div>

              {config.regulatory.timelineRows && (
                <SimpleTable
                  columns={config.regulatory.timelineColumns || []}
                  rows={config.regulatory.timelineRows}
                />
              )}
            </div>
          </section>

          {/* OPTIONAL EXTRA TABLE (e.g. SaaS Annexure B) */}
          {config.extraTable && (
            <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                <Reveal className="max-w-3xl space-y-3">
                  <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] text-secondary dark:text-white">
                    {config.extraTable.title}
                  </h2>
                  {config.extraTable.intro && (
                    <p className="text-base sm:text-lg font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                      {config.extraTable.intro}
                    </p>
                  )}
                </Reveal>
                <SimpleTable
                  columns={config.extraTable.columns || []}
                  rows={config.extraTable.rows || []}
                />
              </div>
            </section>
          )}

          {/* SECTION 6: PRIORITY TABLE */}
          <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <Reveal className="max-w-3xl space-y-3">
                <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] text-secondary dark:text-white">
                  {config.priority.title}
                </h2>
                <p className="text-base sm:text-lg font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                  {config.priority.intro}
                </p>
              </Reveal>

              <SimpleTable columns={config.priority.columns || []} rows={config.priority.rows || []} />

              {config.priority.controlParagraphs && (
                <div className="space-y-4 pt-2">
                  <div className="grid md:grid-cols-2 gap-4">
                    <SpotlightCard className="p-5 rounded-xl bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-1.5">
                      <div className="font-mono text-xs uppercase tracking-wider text-emerald-800 dark:text-tertiary">
                        Direct Control
                      </div>
                      <p className="text-sm font-nunitoSans text-labelGray dark:text-gray-300">
                        Edges, internal APIs, signing pipelines, KMS/HSM keys, and customer portals you operate directly.
                      </p>
                    </SpotlightCard>
                    <SpotlightCard className="p-5 rounded-xl bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-1.5">
                      <div className="font-mono text-xs uppercase tracking-wider text-secondary dark:text-gray-200">
                        Ecosystem / Vendor-Controlled
                      </div>
                      <p className="text-sm font-nunitoSans text-labelGray dark:text-gray-300">
                        Third-party cores, payment rails, partner APIs, and SaaS dependencies governed by vendor roadmaps.
                      </p>
                    </SpotlightCard>
                  </div>
                  <div className="space-y-2 text-sm font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                    {config.priority.controlParagraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>
              )}

              {config.priority.callout && (
                <p className="text-sm font-nunitoSans text-labelGray dark:text-gray-300 border-l-2 border-tertiary pl-4">
                  {config.priority.callout}
                </p>
              )}
            </div>
          </section>

          {/* SECTION 7: OPTIONAL SEGMENTS */}
          {config.segments && (
            <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                <Reveal className="max-w-3xl space-y-3">
                  <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] text-secondary dark:text-white">
                    {config.segments.title}
                  </h2>
                  <p className="text-base sm:text-lg font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                    {config.segments.intro}
                  </p>
                </Reveal>
                <div className="grid md:grid-cols-3 gap-6">
                  {(config.segments.items || []).map((item) => (
                    <SpotlightCard
                      key={item.title}
                      className="p-6 bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl space-y-2.5"
                    >
                      <h3 className="font-outfit font-bold text-lg text-secondary dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                        {item.body}
                      </p>
                    </SpotlightCard>
                  ))}
                </div>
                {config.segments.outro && (
                  <p className="text-sm font-nunitoSans text-labelGray dark:text-gray-300">
                    {config.segments.outro}
                  </p>
                )}
              </div>
            </section>
          )}

          {/* SECTION 8: HIDDEN CRYPTO SLIDES */}
          <HiddenCryptoSlideDeck
            mode={hiddenCryptoSlideMode}
            title={config.hiddenCrypto.title}
            intro={config.hiddenCrypto.intro}
            columns={config.hiddenCrypto.columns || []}
            rows={config.hiddenCrypto.rows || []}
            footer={config.hiddenCrypto.footer}
          />

          <ChapterRuleDivider label="EXECUTION & ARCHITECTURE" />

          {/* SECTION 9: DELIVERY MODULES & PRINCIPLES */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <Reveal className="max-w-3xl space-y-3">
                <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] text-secondary dark:text-white">
                  {config.delivery.title}
                </h2>
                <p className="text-base sm:text-lg font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                  {config.delivery.intro}
                </p>
              </Reveal>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(config.delivery.modules || []).map(([title, body]) => (
                  <SpotlightCard
                    key={title}
                    className="p-6 bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl space-y-2.5"
                  >
                    <h3 className="font-outfit font-bold text-lg text-secondary dark:text-white">
                      {title}
                    </h3>
                    <p className="text-sm font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                      {body}
                    </p>
                  </SpotlightCard>
                ))}
              </div>

              {config.delivery.principles && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
                  {config.delivery.principles.map((item, idx) => {
                    const Icons = [Radar, Scale, ShieldCheck, KeySquare, FileCheck2];
                    const Icon = Icons[idx % Icons.length];
                    return (
                      <SpotlightCard
                        key={item.title}
                        className={`p-6 bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl space-y-2.5 ${
                          idx === 0 ? "lg:col-span-2" : ""
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className="w-5 h-5 text-emerald-700 dark:text-tertiary shrink-0" aria-hidden="true" />
                          <h3 className="font-outfit font-bold text-lg text-secondary dark:text-white">
                            {item.title}
                          </h3>
                        </div>
                        <p className="text-sm font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                          {item.body}
                        </p>
                      </SpotlightCard>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* SECTION 10: INTEGRATION */}
          <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <Reveal className="max-w-3xl space-y-3">
                <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] text-secondary dark:text-white">
                  {config.integration.title}
                </h2>
                <p className="text-base sm:text-lg font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                  {config.integration.intro}
                </p>
              </Reveal>

              <div className="grid md:grid-cols-2 gap-6">
                {(config.integration.items || []).map((item) => (
                  <SpotlightCard
                    key={item.title}
                    className="p-6 bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl space-y-2.5"
                  >
                    <h3 className="font-outfit font-bold text-lg text-secondary dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                      {item.body}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 11: PERFORMANCE & KEY SIZE SCALE */}
          <AmbientGridSpotlight livingBand darkSurface className="py-20 sm:py-24 bg-secondary text-white border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-6 space-y-6">
                  <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] text-white">
                    {config.performance.title}
                  </h2>
                  <div className="space-y-4 text-base font-nunitoSans text-gray-300 leading-[1.7]">
                    {(config.performance.paragraphs || []).map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                  {config.performance.deployment && (
                    <p className="text-sm font-mono text-tertiary">
                      {config.performance.deployment}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={openSecurityNote}
                    className="min-h-[48px] px-6 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white font-poppins font-semibold text-sm hover:border-tertiary transition-colors inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2"
                  >
                    <FileText className="w-4 h-4 text-tertiary" aria-hidden="true" />
                    <span>{config.performance.buttonLabel}</span>
                  </button>
                </div>

                <div className="lg:col-span-6">
                  <GsapKeySizeScale />
                </div>
              </div>
            </div>
          </AmbientGridSpotlight>

          {/* SECTION 12: ROADMAP SLIDES */}
          <RoadmapSlideDeck
            mode={roadmapSlideMode}
            title={config.roadmap.title}
            intro={config.roadmap.intro}
            steps={config.roadmap.steps || []}
            binderTitle={binderTitle}
            binderSummary={binderSummary}
            binderPoints={binderPoints}
          />

          {/* SECTION 13: WHY US */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <Reveal className="max-w-3xl space-y-3">
                <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] text-secondary dark:text-white">
                  {config.whyUs.title}
                </h2>
                <p className="text-base sm:text-lg font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                  {config.whyUs.intro}
                </p>
              </Reveal>
              <ServiceComparisonTable columns={config.whyUs.columns} rows={config.whyUs.rows} />
            </div>
          </section>

          {/* SECTION 14: INTERACTIVE WIDGET */}
          {renderInteractiveWidget && (
            <section id="interactive-tool" className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                <Reveal className="max-w-3xl space-y-3">
                  <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] text-secondary dark:text-white">
                    {config.interactive.title}
                  </h2>
                  <p className="text-base sm:text-lg font-nunitoSans text-labelGray dark:text-gray-300 leading-relaxed">
                    {config.interactive.intro}
                  </p>
                </Reveal>
                {renderInteractiveWidget({ openConsultation, openChecklist })}
              </div>
            </section>
          )}

          {/* OPTIONAL EXTRA SECTIONS (e.g. SaaS Sticky Annexure B 10-Clause Index) */}
          {renderExtraSections && renderExtraSections({ openConsultation, openChecklist })}

          {/* SECTION 15: RESOURCES */}
          <section className="py-20 sm:py-24 bg-gray-50/70 dark:bg-white/[0.02] border-b border-gray-200 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <Reveal className="max-w-3xl space-y-3">
                <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] text-secondary dark:text-white">
                  {config.resources.title}
                </h2>
              </Reveal>

              <div className="grid md:grid-cols-2 border border-gray-200 dark:border-white/10 rounded-lg overflow-hidden divide-y md:divide-y-0 md:divide-x divide-gray-200 dark:divide-white/10 bg-white/80 dark:bg-white/5">
                <div className="p-7 sm:p-8 space-y-5">
                  <h3 className="font-outfit font-bold text-xl text-secondary dark:text-white">
                    SecureDApp Resources
                  </h3>
                  <ul className="space-y-3">
                    {(config.resources.internal || []).map((item) => (
                      <li key={item.label}>
                        {item.internal ? (
                          <Link
                            href={item.href}
                            className="font-outfit font-semibold text-base text-emerald-800 dark:text-tertiary hover:underline inline-flex items-center gap-1.5 min-h-[44px]"
                          >
                            <span>{item.label}</span>
                            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                          </Link>
                        ) : (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-outfit font-semibold text-base text-emerald-800 dark:text-tertiary hover:underline inline-flex items-center gap-1.5 min-h-[44px]"
                          >
                            <span>{item.label}</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        )}
                      </li>
                    ))}
                    <li>
                      <button
                        type="button"
                        onClick={openChecklist}
                        className="font-outfit font-semibold text-base text-emerald-800 dark:text-tertiary hover:underline text-left inline-flex items-center gap-1.5 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary rounded"
                      >
                        <span>{config.resources.downloadLabel}</span>
                        <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </button>
                    </li>
                  </ul>
                </div>

                <div className="p-7 sm:p-8 space-y-5">
                  <h3 className="font-outfit font-bold text-xl text-secondary dark:text-white">
                    Official Standards &amp; Indian Regulators
                  </h3>
                  <ul className="space-y-3">
                    {(config.resources.official || []).map((src) => (
                      <li key={src.label}>
                        {src.href ? (
                          <a
                            href={src.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-outfit font-semibold text-base text-secondary dark:text-white hover:text-tertiary inline-flex items-center gap-1.5 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary rounded"
                          >
                            <span>{src.label}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-tertiary shrink-0" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="font-outfit font-semibold text-base text-secondary dark:text-white inline-flex items-center min-h-[44px]">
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

          {/* SECTION 16: FAQ */}
          <section className="py-20 sm:py-24 border-b border-gray-200 dark:border-white/10">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] text-secondary dark:text-white">
                {config.faqTitle}
              </h2>
              <ServiceFaqAccordion faqs={config.faqsData} idPrefix={`${config.idPrefix}-faq`} />
            </div>
          </section>

          {/* SECTION 17: CLOSING CTA */}
          <AmbientGridSpotlight livingBand darkSurface className="py-20 sm:py-24 bg-secondary text-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold font-outfit tracking-[-0.02em] text-white text-balance">
                {config.closing.title}
              </h2>
              <p className="text-base sm:text-lg font-nunitoSans text-gray-300 leading-relaxed max-w-2xl mx-auto">
                {config.closing.body}
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-3.5 pt-2">
                <MagneticWrap className="w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => openConsultation(config.focusOptions[0])}
                    className="w-full sm:w-auto text-center min-h-[48px] px-7 py-3.5 rounded-xl bg-tertiary text-secondary font-poppins font-semibold text-sm sm:text-base hover:brightness-110 transition-colors inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2"
                  >
                    <span>{config.closing.primaryCta}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </MagneticWrap>
                <button
                  type="button"
                  onClick={openChecklist}
                  className="w-full sm:w-auto text-center min-h-[48px] px-6 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white font-poppins font-semibold text-sm sm:text-base hover:border-tertiary transition-colors inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2"
                >
                  <Download className="w-4 h-4 text-tertiary shrink-0" aria-hidden="true" />
                  <span>{config.closing.secondaryCta}</span>
                </button>
              </div>

              <div className="pt-4">
                <BookMeetCta />
              </div>
            </div>
          </AmbientGridSpotlight>
        </main>

        <Footer />

        <ServiceConsultationModal
          isOpen={isConsultOpen}
          onClose={() => setIsConsultOpen(false)}
          serviceOffering={config.serviceOffering}
          title={config.modalTitle}
          subtitle={config.modalSubtitle}
          focusOptions={config.focusOptions}
          defaultTier={consultFocus}
          prefillMessage={prefillMessage}
          successNote={config.modalSuccessNote}
        />

        <ChecklistLeadModal
          isOpen={resourceModal !== null}
          onClose={() => setResourceModal(null)}
          serviceOffering={config.serviceOffering}
          resourceTitle={activeResource?.title}
          resourceDescription={activeResource?.description}
          downloadUrl={activeResource?.downloadUrl}
          downloadFileName={activeResource?.downloadFileName}
          downloadSizeLabel={activeResource?.downloadSizeLabel}
        />
      </div>
    </MotionConfig>
  );
}
