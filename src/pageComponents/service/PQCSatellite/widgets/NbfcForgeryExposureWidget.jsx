"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, CalendarRange, Layers } from "lucide-react";

const PRODUCTS = [
  { id: "home", label: "Home Loan", defaultTenure: 20 },
  { id: "lap", label: "LAP", defaultTenure: 15 },
  { id: "vehicle", label: "Vehicle", defaultTenure: 5 },
  { id: "personal", label: "Personal", defaultTenure: 4 },
  { id: "gold", label: "Gold", defaultTenure: 1 },
  { id: "mfi", label: "MFI", defaultTenure: 2 },
  { id: "msme", label: "MSME", defaultTenure: 7 },
];

const SIGNING_METHODS = [
  { id: "esign", label: "Aadhaar eSign", riskNote: "RSA-based legal reliance (TNFL flagged)" },
  { id: "dsc", label: "DSC", riskNote: "Class-3 RSA certificate (high forgery exposure)" },
  { id: "click", label: "Click-wrap", riskNote: "Verify audit trail and hash binding separately" },
];

const BASE_YEAR = 2026;
const MAX_YEAR = 2056;

export default function NbfcForgeryExposureWidget({ onBook }) {
  const [productId, setProductId] = useState("home");
  const [tenure, setTenure] = useState(20);
  const [signingId, setSigningId] = useState("esign");
  const [showBands, setShowBands] = useState(false);
  const [highlighted, setHighlighted] = useState(false);

  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
  const signing = SIGNING_METHODS.find((s) => s.id === signingId) || SIGNING_METHODS[0];
  const endYear = BASE_YEAR + tenure;

  const assessment = useMemo(() => {
    const past2029 = Math.max(0, endYear - 2029);
    const past2033 = Math.max(0, endYear - 2033);
    const isLongLife = tenure >= 7;
    const isForgable = signingId !== "click";
    if (isForgable && (endYear > 2033 || isLongLife)) {
      return {
        label: "High TNFL exposure (Category II minimum)",
        tone: "bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/30",
        bar: "bg-red-500",
        past2029,
        past2033,
      };
    }
    if (isForgable && endYear > 2029) {
      return {
        label: "Moderate TNFL exposure (Category II floor)",
        tone: "bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-500/30",
        bar: "bg-orange-500",
        past2029,
        past2033,
      };
    }
    return {
      label: "Lower forgery window (review audit logs)",
      tone: "bg-tertiary/10 text-emerald-800 dark:text-tertiary border-tertiary/30",
      bar: "bg-tertiary",
      past2029,
      past2033,
    };
  }, [endYear, tenure, signingId]);

  const spanPct = Math.min(100, ((endYear - BASE_YEAR) / (MAX_YEAR - BASE_YEAR)) * 100);
  const m2029Pct = ((2029 - BASE_YEAR) / (MAX_YEAR - BASE_YEAR)) * 100;
  const m2033Pct = ((2033 - BASE_YEAR) / (MAX_YEAR - BASE_YEAR)) * 100;

  return (
    <div className="bg-white dark:bg-secondary border border-gray-200 dark:border-white/15 rounded-2xl shadow-xl shadow-secondary/10 overflow-hidden">
      <div className="px-6 py-5 bg-gray-50 dark:bg-secondary border-b border-gray-200 dark:border-white/10 space-y-3">
        <div className="text-xs font-poppins font-semibold text-labelGray dark:text-gray-300">
          Loan product
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Loan products">
          {PRODUCTS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setProductId(p.id);
                setTenure(p.defaultTenure);
              }}
              className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-outfit font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary ${
                p.id === productId
                  ? "bg-secondary text-white border-secondary dark:bg-tertiary dark:text-secondary dark:border-tertiary"
                  : "bg-white dark:bg-white/[0.04] text-secondary dark:text-gray-200 border-gray-300 dark:border-white/15 hover:border-tertiary"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200 dark:divide-white/10">
        <div className="lg:col-span-6 p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="nbfc-tenure" className="font-outfit font-semibold text-sm text-secondary dark:text-white">
                Typical loan tenure
              </label>
              <span className="font-mono font-bold text-sm tabular-nums text-secondary dark:text-tertiary">
                {tenure} {tenure === 1 ? "year" : "years"} (to {endYear})
              </span>
            </div>
            <input
              id="nbfc-tenure"
              type="range"
              min={1}
              max={30}
              value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
              className="w-full h-2 rounded-full appearance-none cursor-pointer bg-gray-200 dark:bg-white/15 accent-tertiary"
            />
            <div className="flex justify-between text-[11px] font-mono text-labelGray dark:text-gray-400">
              <span>1 yr</span>
              <span>7 yrs (long-life trigger)</span>
              <span>30 yrs</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="font-outfit font-semibold text-sm text-secondary dark:text-white">
              Signing method
            </div>
            <div className="grid sm:grid-cols-3 gap-2">
              {SIGNING_METHODS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSigningId(s.id)}
                  className={`min-h-[44px] px-3 py-2 rounded-lg text-xs sm:text-sm font-outfit font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary ${
                    s.id === signingId
                      ? "bg-tertiary/15 border-tertiary text-secondary dark:text-white"
                      : "bg-white dark:bg-white/[0.04] border-gray-300 dark:border-white/15 text-labelGray dark:text-gray-300 hover:border-tertiary"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-labelGray dark:text-gray-400">{signing.riskNote}</p>
          </div>
        </div>

        <div
          className={`lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors ${
            highlighted ? "bg-tertiary/[0.06]" : "bg-gray-50/50 dark:bg-secondary/40"
          }`}
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-outfit font-bold text-base text-secondary dark:text-white">
                {product.label}: {BASE_YEAR} to {endYear}
              </span>
              <span className={`text-xs font-poppins font-semibold px-2.5 py-1 rounded border ${assessment.tone}`}>
                {assessment.label}
              </span>
            </div>

            {/* Timeline Chart with 2029 & 2033 markers */}
            <div className="space-y-2 pt-2">
              <div className="relative h-8 rounded-lg bg-gray-200 dark:bg-white/10 overflow-hidden">
                <div
                  className={`h-full w-full origin-left transition-transform duration-300 ${assessment.bar}`}
                  style={{ transform: `scaleX(${spanPct / 100})` }}
                />
                <div
                  className="absolute inset-y-0 w-0.5 bg-secondary dark:bg-white"
                  style={{ left: `${m2029Pct}%` }}
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-y-0 w-0.5 bg-secondary/70 dark:bg-white/70"
                  style={{ left: `${m2033Pct}%` }}
                  aria-hidden="true"
                />
              </div>
              <div className="relative h-5 font-mono text-[11px] tabular-nums text-labelGray dark:text-gray-300">
                <span className="absolute left-0">2026</span>
                <span className="absolute -translate-x-1/2 font-bold text-secondary dark:text-white" style={{ left: `${m2029Pct}%` }}>
                  2029
                </span>
                <span className="absolute -translate-x-1/2 font-bold text-secondary dark:text-white" style={{ left: `${m2033Pct}%` }}>
                  2033
                </span>
                <span className="absolute right-0">2056</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 font-mono tabular-nums">
              <div className="p-3 rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/10">
                <div className="text-[11px] font-nunitoSans text-labelGray dark:text-gray-400">
                  Years past 2029
                </div>
                <div className="text-xl font-bold text-secondary dark:text-white mt-0.5">
                  {assessment.past2029} yrs
                </div>
              </div>
              <div className="p-3 rounded-lg bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/10">
                <div className="text-[11px] font-nunitoSans text-labelGray dark:text-gray-400">
                  Years past 2033
                </div>
                <div className="text-xl font-bold text-secondary dark:text-white mt-0.5">
                  {assessment.past2033} yrs
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => {
                setHighlighted(true);
                window.setTimeout(() => setHighlighted(false), 600);
              }}
              className="min-h-[44px] px-4 py-2.5 bg-white dark:bg-white/[0.05] border border-gray-300 dark:border-white/20 text-secondary dark:text-white font-poppins font-semibold text-xs sm:text-sm rounded-lg hover:border-tertiary transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
            >
              <CalendarRange className="w-4 h-4 text-emerald-700 dark:text-tertiary" aria-hidden="true" />
              <span>Check Exposure</span>
            </button>
            <button
              type="button"
              onClick={() => setShowBands((v) => !v)}
              aria-expanded={showBands}
              className="min-h-[44px] px-4 py-2.5 bg-white dark:bg-white/[0.05] border border-gray-300 dark:border-white/20 text-secondary dark:text-white font-poppins font-semibold text-xs sm:text-sm rounded-lg hover:border-tertiary transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
            >
              <Layers className="w-4 h-4 text-emerald-700 dark:text-tertiary" aria-hidden="true" />
              <span>See Framework Bands</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onBook(
                  "Full QRA-S Assessment",
                  `NBFC Forgery Exposure Check: ${product.label}, ${tenure}-year tenure (to ${endYear}), signed via ${signing.label}. Result: ${assessment.label}.`
                )
              }
              className="min-h-[44px] px-5 py-2.5 bg-tertiary hover:opacity-95 text-secondary font-poppins font-bold text-xs sm:text-sm rounded-lg shadow-md shadow-secondary/15 transition-opacity flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
            >
              <span>Book a Full QRA-S Assessment</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {showBands && (
        <div className="px-6 py-4 border-t border-gray-200 dark:border-white/10 bg-white dark:bg-secondary/60 flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono tabular-nums text-labelGray dark:text-gray-300">
          <span>Category I: 78.0–100 (Immediate)</span>
          <span>Category II: 45.0–77.9 (TNFL minimum floor)</span>
          <span>Category III: 20.0–44.9 (Lifecycle)</span>
          <span>Category IV: &lt; 20.0 (Monitor)</span>
        </div>
      )}
    </div>
  );
}
