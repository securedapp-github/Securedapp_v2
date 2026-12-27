"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Download } from "lucide-react";

const QUESTIONS = [
  { id: "statement", label: "Have you published a public statement on quantum resilience?" },
  { id: "roadmap", label: "Do you have a dated quantum-resilience roadmap for the product?" },
  { id: "hybrid", label: "Is hybrid or PQC support available in a current release?" },
  { id: "defaultOn", label: "Is quantum-resilient cryptography turned on by default?" },
  { id: "cbom", label: "Do you publish an updated CBOM with major releases?" },
];

const STAGE_COPY = [
  {
    name: "Stage 0: No statement",
    next: "Publish a concise public statement of intent and assign a named owner to move immediately to Stage 1.",
    tone: "bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/30",
    bar: "bg-red-500",
  },
  {
    name: "Stage 1: Intent only (or unverified claim)",
    next: "Build your pipeline CBOM, publish dated milestones (Stage 2), and prepare verification logs so customers do not cap you at Stage 1.",
    tone: "bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-500/30",
    bar: "bg-orange-500",
  },
  {
    name: "Stage 2: Dated roadmap",
    next: "Ship hybrid ML-KEM key exchange at your edge and APIs in a current release, and give customers a test tenant to verify it.",
    tone: "bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/30",
    bar: "bg-amber-500",
  },
  {
    name: "Stage 3: Hybrid / PQC available",
    next: "Complete SSO/token/update signing migration and switch quantum-resilient defaults on across tenants to reach Stage 4.",
    tone: "bg-tertiary/10 text-emerald-800 dark:text-tertiary border-tertiary/30",
    bar: "bg-tertiary",
  },
  {
    name: "Stage 4: Quantum-safe by default",
    next: "Maintain CI/CD guardrails, Annexure B evidence packs, and quarterly rescoring.",
    tone: "bg-tertiary/15 text-emerald-800 dark:text-tertiary border-tertiary/40",
    bar: "bg-tertiary",
  },
];

export default function SaasReadinessWidget({ onBook, onDownload }) {
  const [answers, setAnswers] = useState({
    statement: true,
    roadmap: true,
    hybrid: false,
    defaultOn: false,
    cbom: false,
  });
  const [verified, setVerified] = useState(true);
  const [highlighted, setHighlighted] = useState(false);

  const rawStage = useMemo(() => {
    if (answers.defaultOn && answers.hybrid && answers.roadmap && answers.statement) return 4;
    if (answers.hybrid && answers.roadmap && answers.statement) return 3;
    if (answers.roadmap && answers.statement) return 2;
    if (answers.statement) return 1;
    return 0;
  }, [answers]);

  const effectiveStage = !verified && rawStage > 1 ? 1 : rawStage;
  const info = STAGE_COPY[effectiveStage];

  return (
    <div className="bg-white dark:bg-secondary border border-gray-200 dark:border-white/15 rounded-2xl shadow-xl shadow-secondary/10 overflow-hidden">
      <div className="grid lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200 dark:divide-white/10">
        <div className="lg:col-span-7 p-6 sm:p-8 space-y-4">
          <div className="font-outfit font-bold text-base text-secondary dark:text-white">
            Answer five questions about your platform
          </div>
          <div className="divide-y divide-gray-200 dark:divide-white/10">
            {QUESTIONS.map((q) => {
              const checked = answers[q.id];
              return (
                <div key={q.id} className="py-3.5 flex items-center justify-between gap-4">
                  <span className="text-sm text-secondary dark:text-gray-200 font-nunitoSans">
                    {q.label}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setAnswers((p) => ({ ...p, [q.id]: true }))}
                      className={`min-h-[44px] px-3 py-1 rounded-md text-xs font-poppins font-semibold border transition-colors ${
                        checked
                          ? "bg-tertiary text-secondary border-tertiary"
                          : "bg-white dark:bg-white/[0.04] text-labelGray dark:text-gray-300 border-gray-300 dark:border-white/15"
                      }`}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnswers((p) => ({ ...p, [q.id]: false }))}
                      className={`min-h-[44px] px-3 py-1 rounded-md text-xs font-poppins font-semibold border transition-colors ${
                        !checked
                          ? "bg-secondary text-white border-secondary dark:bg-white/20 dark:text-white dark:border-white/25"
                          : "bg-white dark:bg-white/[0.04] text-labelGray dark:text-gray-300 border-gray-300 dark:border-white/15"
                      }`}
                    >
                      No
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 flex items-center justify-between gap-4 p-4 rounded-xl bg-gray-50 dark:bg-secondary/60 border border-gray-200 dark:border-white/10">
            <div>
              <div className="font-outfit font-semibold text-sm text-secondary dark:text-white">
                Can customers independently verify your claims?
              </div>
              <div className="text-xs text-labelGray dark:text-gray-400">
                Unverifiable claims are capped at Stage 1 under the NITI Aayog framework.
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={verified}
              aria-label="Toggle customer verifiability"
              onClick={() => setVerified((v) => !v)}
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary ${
                verified
                  ? "bg-tertiary border-tertiary"
                  : "bg-gray-300 dark:bg-white/15 border-gray-400 dark:border-white/25"
              }`}
            >
              <span
                className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${
                  verified ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>

        <div
          className={`lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors ${
            highlighted ? "bg-tertiary/[0.06]" : "bg-gray-50/50 dark:bg-secondary/40"
          }`}
        >
          <div className="space-y-4">
            <div className="text-xs font-poppins font-medium text-labelGray dark:text-gray-300">
              Customer-recorded vendor readiness stage
            </div>

            <div className="flex items-baseline gap-2 font-mono tabular-nums">
              <span className="text-5xl font-bold text-secondary dark:text-white">
                {effectiveStage}
              </span>
              <span className="text-sm text-labelGray dark:text-gray-400">/ 4</span>
            </div>

            <div className="grid grid-cols-5 gap-1.5" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((step) => (
                <div
                  key={step}
                  className={`h-2.5 rounded-full ${
                    step <= effectiveStage ? info.bar : "bg-gray-200 dark:bg-white/10"
                  }`}
                />
              ))}
            </div>

            <span className={`inline-block text-xs font-poppins font-semibold px-3 py-1 rounded border ${info.tone}`}>
              {info.name}
            </span>

            {!verified && rawStage > 1 && (
              <p className="text-xs text-amber-800 dark:text-amber-300 font-nunitoSans">
                Capped at Stage 1 because customers cannot verify your Stage {rawStage} claim.
              </p>
            )}

            <p className="text-sm text-labelGray dark:text-gray-300 leading-relaxed">
              <strong className="text-secondary dark:text-white">Next step:</strong> {info.next}
            </p>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => {
                setHighlighted(true);
                window.setTimeout(() => setHighlighted(false), 600);
              }}
              className="w-full min-h-[44px] px-4 py-2.5 bg-white dark:bg-white/[0.05] border border-gray-300 dark:border-white/20 text-secondary dark:text-white font-poppins font-semibold text-sm rounded-lg hover:border-tertiary transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-tertiary" aria-hidden="true" />
              <span>Check My Stage</span>
            </button>
            <button
              type="button"
              onClick={onDownload}
              className="w-full min-h-[44px] px-4 py-2.5 bg-white dark:bg-white/[0.05] border border-gray-300 dark:border-white/20 text-secondary dark:text-white font-poppins font-semibold text-sm rounded-lg hover:border-tertiary transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
            >
              <Download className="w-4 h-4 text-emerald-700 dark:text-tertiary" aria-hidden="true" />
              <span>Download the Vendor PQC Readiness Kit</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onBook(
                  "SaaS Quantum Readiness Assessment",
                  `Vendor Readiness Stage Check: Effective Stage ${effectiveStage} (raw Stage ${rawStage}, verified=${verified ? "Yes" : "No"}, CBOM=${answers.cbom ? "Yes" : "No"}).`
                )
              }
              className="w-full min-h-[44px] px-5 py-3 bg-tertiary hover:opacity-95 text-secondary font-poppins font-bold text-sm rounded-lg shadow-md shadow-secondary/15 transition-opacity flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
            >
              <span>Book a Full Assessment</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
