"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, BarChart2, Calculator } from "lucide-react";
import { estimatorPresets, frameworkAnchors } from "./data";

const sliderMeta = [
  { key: "route", label: "Public internet exposure", low: "Internal only", high: "Public internet" },
  { key: "retention", label: "Data secrecy horizon", low: "< 1 year", high: "10+ years" },
  { key: "control", label: "Control of the fix", low: "Bank-owned", high: "Vendor / NPCI / Scheme" },
  { key: "leadTime", label: "Expected remediation lead time", low: "< 1 year", high: "6+ years" },
  { key: "impact", label: "Customer & systemic impact", low: "Low / internal", high: "High / systemic" },
  { key: "hardware", label: "Hardware lock-in & evidence gaps", low: "Software + CBOM", high: "HSM / card / unknown" },
];

function computeScore(v) {
  // Mirrors QRA-S factor weights: Exposure 40%, Remediation 20%, Severity 40%
  const exposure = Math.max(1, v.route * 0.55 + v.retention * 0.45);
  const remediation = Math.max(1, v.control * 0.35 + v.leadTime * 0.35 + v.hardware * 0.3);
  const severity = Math.max(1, v.impact * 0.75 + v.retention * 0.25);
  const raw = Math.pow(exposure, 0.4) * Math.pow(remediation, 0.2) * Math.pow(severity, 0.4);
  return Math.min(100, Math.max(1, Number(raw.toFixed(1))));
}

function getCategoryMeta(score) {
  if (score >= 78) {
    return {
      name: "Category I: Immediate action",
      short: "Category I",
      note: "Start a quantum resiliency programme within the current quarter.",
      strokeClass: "text-red-500",
      textClass: "text-red-700 dark:text-red-400",
      badgeClass: "bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/30",
      barClass: "bg-red-500",
    };
  }
  if (score >= 45) {
    return {
      name: "Category II: Planned action",
      short: "Category II",
      note: "Build quantum resilience into the next annual plan.",
      strokeClass: "text-orange-500",
      textClass: "text-orange-700 dark:text-orange-400",
      badgeClass: "bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-500/30",
      barClass: "bg-orange-500",
    };
  }
  if (score >= 20) {
    return {
      name: "Category III: Lifecycle remediation",
      short: "Category III",
      note: "Apply your crypto-agility standard at the next scheduled upgrade.",
      strokeClass: "text-amber-500",
      textClass: "text-amber-700 dark:text-amber-300",
      badgeClass: "bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/30",
      barClass: "bg-amber-500",
    };
  }
  return {
    name: "Category IV: Monitoring",
    short: "Category IV",
    note: "Record in the CBOM and reassess annually or on any change.",
    strokeClass: "text-tertiary",
    textClass: "text-emerald-700 dark:text-tertiary",
    badgeClass: "bg-tertiary/10 text-emerald-800 dark:text-tertiary border-tertiary/30",
    barClass: "bg-tertiary",
  };
}

export default function BankQraEstimator({ onBookAssessment }) {
  const [selectedId, setSelectedId] = useState(estimatorPresets[0].id);
  const [values, setValues] = useState(estimatorPresets[0].values);
  const [showCompare, setShowCompare] = useState(false);
  const [pulseResult, setPulseResult] = useState(false);

  const selectedSystem = estimatorPresets.find((p) => p.id === selectedId) || estimatorPresets[0];
  const score = useMemo(() => computeScore(values), [values]);
  const category = useMemo(() => getCategoryMeta(score), [score]);

  // Semi-circle SVG arc math (radius 86)
  const radius = 86;
  const circumference = Math.PI * radius;
  const dashOffset = circumference * (1 - score / 100);

  const selectPreset = (preset) => {
    setSelectedId(preset.id);
    setValues({ ...preset.values });
  };

  const handleCalculate = () => {
    setPulseResult(true);
    window.setTimeout(() => setPulseResult(false), 600);
  };

  return (
    <div className="bg-white dark:bg-secondary border border-gray-200 dark:border-white/15 rounded-lg shadow-xl shadow-secondary/10 dark:shadow-black/40 overflow-hidden">
      {/* System Selector Strip */}
      <div className="px-6 py-5 bg-gray-50 dark:bg-secondary border-b border-gray-200 dark:border-white/10">
        <div className="text-xs font-poppins font-semibold text-labelGray dark:text-gray-300 mb-3">
          Select a banking system preset
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Banking system presets">
          {estimatorPresets.map((preset) => {
            const active = preset.id === selectedId;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => selectPreset(preset)}
                className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-outfit font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary ${
                  active
                    ? "bg-secondary text-white border-secondary dark:bg-tertiary dark:text-secondary dark:border-tertiary"
                    : "bg-white dark:bg-white/[0.04] text-secondary dark:text-gray-200 border-gray-300 dark:border-white/15 hover:border-tertiary"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: 6 Sliders (Left) + Score Dial (Right) */}
      <div className="grid lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-200 dark:divide-white/10">
        {/* Sliders */}
        <div className="lg:col-span-7 p-6 sm:p-8 space-y-5">
          {sliderMeta.map((slider) => {
            const inputId = `qra-slider-${slider.key}`;
            const val = values[slider.key];
            return (
              <div key={slider.key} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor={inputId}
                    className="font-outfit font-semibold text-sm text-secondary dark:text-white"
                  >
                    {slider.label}
                  </label>
                  <span className="font-mono text-xs font-bold tabular-nums text-secondary dark:text-tertiary">
                    {val} / 100
                  </span>
                </div>
                <input
                  id={inputId}
                  type="range"
                  min={1}
                  max={100}
                  value={val}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, [slider.key]: Number(e.target.value) }))
                  }
                  className="w-full h-2 rounded-full appearance-none cursor-pointer bg-gray-200 dark:bg-white/15 accent-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2"
                />
                <div className="flex justify-between text-[11px] text-labelGray dark:text-gray-400 font-nunitoSans">
                  <span>{slider.low}</span>
                  <span>{slider.high}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Score Dial & Actions */}
        <div
          className={`lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors ${
            pulseResult ? "bg-tertiary/[0.06]" : "bg-gray-50/50 dark:bg-secondary/40"
          }`}
        >
          <div className="text-center space-y-3">
            <div className="text-xs font-poppins font-medium text-labelGray dark:text-gray-300">
              Indicative QRA-S Score for {selectedSystem.label}
            </div>

            <div className="relative w-56 h-32 mx-auto">
              <svg viewBox="0 0 200 112" className="w-full h-full overflow-visible" aria-hidden="true">
                {/* Background arc */}
                <path
                  d="M 14 100 A 86 86 0 0 1 186 100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="12"
                  strokeLinecap="round"
                  className="text-gray-200 dark:text-white/10"
                />
                {/* Active score arc */}
                <path
                  d="M 14 100 A 86 86 0 0 1 186 100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className={`transition-[stroke-dashoffset,color] duration-300 ${category.strokeClass}`}
                />
              </svg>
              <div className="absolute inset-x-0 bottom-0 text-center">
                <span className={`font-mono font-bold text-4xl tabular-nums ${category.textClass}`}>
                  {score.toFixed(1)}
                </span>
                <span className="font-mono text-xs text-labelGray dark:text-gray-400 ml-1">
                  / 100
                </span>
              </div>
            </div>

            <div className="flex justify-center">
              <span
                className={`text-xs font-poppins font-semibold px-3 py-1 rounded border ${category.badgeClass}`}
              >
                {category.name}
              </span>
            </div>

            <p className="text-sm text-labelGray dark:text-gray-300 font-nunitoSans leading-relaxed max-w-xs mx-auto">
              {category.note}
            </p>

            {/* Threshold legend */}
            <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 pt-1 text-[11px] font-mono tabular-nums text-labelGray dark:text-gray-400">
              <span>IV &lt; 20</span>
              <span>III 20–44.9</span>
              <span>II 45–77.9</span>
              <span>I 78–100</span>
            </div>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handleCalculate}
              className="w-full min-h-[44px] px-4 py-2.5 bg-white dark:bg-white/[0.05] border border-gray-300 dark:border-white/20 text-secondary dark:text-white font-poppins font-semibold text-sm rounded-lg hover:border-tertiary transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
            >
              <Calculator className="w-4 h-4 text-emerald-700 dark:text-tertiary" aria-hidden="true" />
              <span>Calculate Indicative Score</span>
            </button>

            <button
              type="button"
              onClick={() => setShowCompare((prev) => !prev)}
              aria-expanded={showCompare}
              className="w-full min-h-[44px] px-4 py-2.5 bg-white dark:bg-white/[0.05] border border-gray-300 dark:border-white/20 text-secondary dark:text-white font-poppins font-semibold text-sm rounded-lg hover:border-tertiary transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
            >
              <BarChart2 className="w-4 h-4 text-emerald-700 dark:text-tertiary" aria-hidden="true" />
              <span>
                {showCompare ? "Hide Framework Comparison" : "Compare With Framework Examples"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onBookAssessment(selectedSystem.label, score, category.short)}
              className="w-full min-h-[44px] px-4 py-3 bg-tertiary hover:opacity-95 text-secondary font-poppins font-bold text-sm rounded-lg shadow-md shadow-secondary/15 transition-opacity flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
            >
              <span>Book a Full QRA-S Assessment</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Comparison With Published Framework Examples */}
      {showCompare && (
        <div className="px-6 sm:px-8 py-6 border-t border-gray-200 dark:border-white/10 bg-white dark:bg-secondary/60 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-outfit font-bold text-base text-secondary dark:text-white">
              Your Estimate vs. NITI Aayog Framework Examples
            </h3>
            <span className="text-xs font-mono tabular-nums text-labelGray dark:text-gray-300">
              Your estimate: {score.toFixed(1)} ({category.short})
            </span>
          </div>

          <div className="space-y-3">
            {/* User estimate bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-outfit font-bold text-secondary dark:text-white">
                <span>Your Selection: {selectedSystem.label}</span>
                <span className={`font-mono tabular-nums ${category.textClass}`}>
                  {score.toFixed(1)}
                </span>
              </div>
              <div className="h-2 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                <div
                  className={`h-full w-full rounded-full origin-left transition-transform duration-300 ${category.barClass}`}
                  style={{ transform: `scaleX(${score / 100})` }}
                />
              </div>
            </div>

            {frameworkAnchors.map((anchor) => (
              <div key={anchor.name} className="space-y-1">
                <div className="flex justify-between text-xs font-nunitoSans text-labelGray dark:text-gray-300">
                  <span>
                    {anchor.name} ({anchor.category})
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-secondary dark:text-white">
                    {anchor.score.toFixed(1)}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-secondary/45 dark:bg-white/40"
                    style={{ width: `${anchor.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="px-6 py-3 bg-gray-50 dark:bg-secondary border-t border-gray-200 dark:border-white/10">
        <p className="text-[11px] text-labelGray dark:text-gray-400 font-nunitoSans">
          Indicative estimate using the published QRA-S group weights (Exposure 40%, Remediation 20%, Severity 40%). Not a substitute for a formal 18-parameter evidence-graded assessment.
        </p>
      </div>
    </div>
  );
}
