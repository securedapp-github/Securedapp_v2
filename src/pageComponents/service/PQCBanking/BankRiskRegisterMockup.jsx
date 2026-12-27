"use client";

import React from "react";
import { motion } from "framer-motion";
import { heroRegisterRows, heroRegisterTags } from "./data";

function toneClasses(tone) {
  if (tone === "cat1") {
    return {
      bar: "bg-red-500",
      score: "text-red-700 dark:text-red-400",
      pill: "bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/25",
    };
  }
  if (tone === "cat2") {
    return {
      bar: "bg-orange-500",
      score: "text-orange-700 dark:text-orange-400",
      pill: "bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-500/25",
    };
  }
  return {
    bar: "bg-tertiary",
    score: "text-emerald-700 dark:text-tertiary",
    pill: "bg-tertiary/10 text-emerald-800 dark:text-tertiary border-tertiary/30",
  };
}

export default function BankRiskRegisterMockup() {
  return (
    <div
      className="bg-white dark:bg-secondary border border-gray-200 dark:border-white/15 rounded-lg shadow-xl shadow-secondary/10 dark:shadow-black/40 overflow-hidden"
      aria-label="Bank Quantum Risk Register ledger preview"
    >
      {/* Ledger Header */}
      <div className="px-6 py-4 bg-gray-50 dark:bg-secondary border-b border-gray-200 dark:border-white/10 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-outfit font-bold text-base sm:text-lg text-secondary dark:text-white leading-tight">
            Bank Quantum Risk Register
          </h2>
          <p className="text-xs text-labelGray dark:text-gray-300 font-nunitoSans mt-0.5">
            Reference QRA-S scores from the December 2026 framework
          </p>
        </div>
        <span className="font-mono text-xs tabular-nums text-labelGray dark:text-gray-300 shrink-0">
          / 100
        </span>
      </div>

      {/* Hairline Ledger Rows (no nested cards) */}
      <div className="divide-y divide-gray-200 dark:divide-white/10">
        {heroRegisterRows.map((row, idx) => {
          const styles = toneClasses(row.tone);
          return (
            <div
              key={row.system}
              className="group px-4 sm:px-6 py-4 space-y-2.5 transition-colors duration-200 hover:bg-gray-50/90 dark:hover:bg-white/[0.03] active:bg-gray-50/90 dark:active:bg-white/[0.04]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                <div className="min-w-0">
                  <div className="font-outfit font-semibold text-sm sm:text-base text-secondary dark:text-white">
                    {row.system}
                  </div>
                  <span
                    className={`inline-block mt-1 text-[11px] font-poppins font-medium px-2 py-0.5 rounded border ${styles.pill}`}
                  >
                    {row.category}
                  </span>
                </div>
                <span className={`font-mono font-bold text-xl tabular-nums shrink-0 ${styles.score}`}>
                  {row.score.toFixed(1)}
                </span>
              </div>

              <div className="relative w-full h-1.5 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.1 + idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ width: `${row.score}%`, transformOrigin: "left" }}
                  className={`relative h-full rounded-full overflow-hidden ${styles.bar}`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-full w-full bg-white/45 transition-transform duration-500 ease-out group-hover:translate-x-[220%]"
                  />
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Tags + Override footnote */}
      <div className="px-6 py-4 bg-gray-50 dark:bg-secondary/70 border-t border-gray-200 dark:border-white/10 space-y-2.5">
        <div className="flex flex-wrap gap-2">
          {heroRegisterTags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono font-medium px-2.5 py-1 rounded bg-white dark:bg-white/[0.06] border border-gray-200 dark:border-white/15 text-secondary dark:text-gray-200"
            >
              {tag}
            </span>
          ))}
        </div>
        <p className="text-[11px] text-labelGray dark:text-gray-400 font-nunitoSans">
          *Framework override rules and timing gates can place systems below 78.0 in Category I.
        </p>
      </div>
    </div>
  );
}
