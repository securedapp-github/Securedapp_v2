"use client";

import React from "react";
import { motion } from "framer-motion";

function toneClasses(tone) {
  if (tone === "cat1" || tone === "high") {
    return {
      bar: "bg-red-500",
      pill: "bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/25",
    };
  }
  if (tone === "cat2" || tone === "medium") {
    return {
      bar: "bg-orange-500",
      pill: "bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-500/25",
    };
  }
  if (tone === "cat3" || tone === "warn") {
    return {
      bar: "bg-amber-500",
      pill: "bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/25",
    };
  }
  return {
    bar: "bg-tertiary",
    pill: "bg-tertiary/10 text-emerald-800 dark:text-tertiary border-tertiary/30",
  };
}

export default function SatelliteRiskPanel({
  title,
  subtitle,
  rightLabel = "Status",
  rows = [],
  tags = [],
  footnote = "",
}) {
  if (!title && rows.length === 0 && tags.length === 0) {
    return null;
  }

  return (
    <div
      className="bg-white dark:bg-secondary border border-gray-200 dark:border-white/15 rounded-2xl shadow-xl shadow-secondary/10 dark:shadow-black/40 overflow-hidden"
      aria-label={`${title} preview`}
    >
      <div className="px-4 sm:px-6 py-4 bg-gray-50 dark:bg-secondary border-b border-gray-200 dark:border-white/10 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-outfit font-bold text-base sm:text-lg text-secondary dark:text-white leading-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs text-labelGray dark:text-gray-300 font-nunitoSans mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
        <span className="font-mono text-xs text-labelGray dark:text-gray-300 shrink-0">
          {rightLabel}
        </span>
      </div>

      {rows.length > 0 && (
        <div className="divide-y divide-gray-200 dark:divide-white/10">
          {rows.map((row, idx) => {
            const styles = toneClasses(row.tone);
            const pct = typeof row.barPercent === "number" ? row.barPercent : 60;
            return (
              <div
                key={row.label}
                className="px-4 sm:px-6 py-3.5 space-y-2 group hover:bg-gray-50/80 dark:hover:bg-white/[0.03] active:bg-gray-50/90 dark:active:bg-white/[0.04] transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                  <span className="font-outfit font-semibold text-sm text-secondary dark:text-white min-w-0">
                    {row.label}
                  </span>
                  <span
                    className={`text-[11px] font-poppins font-medium px-2 py-0.5 rounded border shrink-0 ${styles.pill}`}
                  >
                    {row.badge}
                  </span>
                </div>
                <div className="relative w-full h-1.5 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08 + idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{ width: `${pct}%`, transformOrigin: "left" }}
                    className={`relative h-full rounded-full overflow-hidden ${styles.bar}`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full group-hover:translate-x-[220%] transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/45 to-transparent"
                    />
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {(tags.length > 0 || footnote) && (
        <div className="px-6 py-4 bg-gray-50 dark:bg-secondary/70 border-t border-gray-200 dark:border-white/10 space-y-2">
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono font-medium px-2.5 py-1 rounded bg-white dark:bg-white/[0.06] border border-gray-200 dark:border-white/15 text-secondary dark:text-gray-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          {footnote && (
            <p className="text-[11px] text-labelGray dark:text-gray-400 font-nunitoSans">
              {footnote}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
