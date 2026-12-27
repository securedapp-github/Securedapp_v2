"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldAlert, Layers, CheckCircle2 } from "lucide-react";
import { riskRegisterBars, riskRegisterRows, riskRegisterTags } from "./data";

export default function QuantumRiskRegisterMockup() {
  return (
    <div
      className="bg-white/80 dark:bg-white/5 backdrop-blur-2xl border border-gray-200 dark:border-white/15 rounded-3xl p-6 sm:p-7 shadow-[0_20px_60px_rgba(0,25,56,0.12)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.55)] flex flex-col gap-5"
      aria-label="Quantum Risk Register dashboard preview"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-gray-200 dark:border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-tertiary/15 border border-tertiary/30 text-tertiary flex items-center justify-center shrink-0">
            <ShieldAlert className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <div className="font-outfit font-bold text-sm sm:text-base text-secondary dark:text-white leading-tight">
              Quantum Risk Register
            </div>
            <div className="text-[11px] text-labelGray dark:text-gray-400 font-nunitoSans">
              NITI Aayog QRA-S Portfolio View
            </div>
          </div>
        </div>
        <span className="text-[10px] font-mono font-bold text-tertiary bg-tertiary/10 border border-tertiary/30 px-2.5 py-1 rounded-full shrink-0">
          ILLUSTRATIVE
        </span>
      </div>

      {/* Four color-coded Priority Category bars */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-[11px] font-poppins uppercase tracking-wider text-labelGray dark:text-gray-400">
          <span className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-tertiary" aria-hidden="true" />
            Priority Categories
          </span>
          <span className="font-mono">Score Band</span>
        </div>

        <div className="space-y-2.5">
          {riskRegisterBars.map((bar, idx) => (
            <div key={bar.id} className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-outfit font-semibold text-secondary dark:text-white shrink-0">
                    {bar.label}
                  </span>
                  <span className="text-labelGray dark:text-gray-400 font-nunitoSans truncate">
                    {bar.sublabel}
                  </span>
                </div>
                <span
                  className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md border shrink-0 ${bar.pillClass}`}
                >
                  {bar.range}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-gray-200/80 dark:bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.15 + idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ width: `${bar.widthPercent}%`, transformOrigin: "left" }}
                  className={`h-full rounded-full ${bar.barClass}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sample Scored Systems */}
      <div className="bg-gray-50/90 dark:bg-black/30 rounded-2xl p-4 border border-gray-200 dark:border-white/10 space-y-2.5">
        <div className="flex items-center justify-between text-[11px] font-poppins uppercase tracking-wider text-labelGray dark:text-gray-400 pb-1">
          <span>Sample Scored Systems</span>
          <span className="font-mono">QRA-S / 100</span>
        </div>

        {riskRegisterRows.map((row, idx) => (
          <div
            key={row.system}
            className="p-2.5 rounded-xl bg-white dark:bg-white/[0.04] border border-gray-200/80 dark:border-white/10 space-y-1.5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="font-outfit font-semibold text-xs sm:text-sm text-secondary dark:text-white truncate">
                  {row.system}
                </div>
                <div className="text-[10px] font-mono text-labelGray dark:text-gray-400">
                  {row.category}
                </div>
              </div>
              <span className={`font-mono font-bold text-sm sm:text-base shrink-0 ${row.scoreClass}`}>
                {row.score.toFixed(1)}
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-gray-200/80 dark:bg-white/10 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 0.65,
                  delay: 0.35 + idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ width: `${row.score}%`, transformOrigin: "left" }}
                className={`h-full rounded-full ${row.barClass}`}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Footer Tags */}
      <div className="flex flex-wrap items-center gap-2 pt-0.5">
        {riskRegisterTags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-secondary/5 dark:bg-white/[0.06] border border-gray-200 dark:border-white/15 text-secondary dark:text-gray-200"
          >
            <CheckCircle2 className="w-3 h-3 text-tertiary" aria-hidden="true" />
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
