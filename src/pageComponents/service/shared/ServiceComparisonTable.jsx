"use client";

import React from "react";
import { CheckCircle2, XCircle } from "lucide-react";

function CellValue({ value, highlight = false }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center justify-center gap-1.5 text-tertiary font-semibold">
        <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
        <span className="sr-only">Yes</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center justify-center gap-1.5 text-gray-400 dark:text-gray-500">
        <XCircle className="w-5 h-5" aria-hidden="true" />
        <span className="sr-only">No</span>
      </span>
    );
  }
  return (
    <span
      className={`text-sm font-nunitoSans ${
        highlight
          ? "text-tertiary font-semibold"
          : "text-labelGray dark:text-gray-300"
      }`}
    >
      {value}
    </span>
  );
}

export default function ServiceComparisonTable({ columns = [], rows = [] }) {
  return (
    <div className="bg-white/80 dark:bg-white/5 backdrop-blur-md border border-gray-200 dark:border-white/10 rounded-3xl overflow-hidden shadow-[0_10px_30px_-10px_rgba(0,25,56,0.08)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50/90 dark:bg-white/[0.04]">
              <th className="py-4 px-6 font-outfit font-bold text-sm sm:text-base text-secondary dark:text-white">
                Capability
              </th>
              {columns.map((col, idx) => (
                <th
                  key={col}
                  className={`py-4 px-6 font-outfit font-bold text-sm sm:text-base text-center ${
                    idx === 0
                      ? "text-secondary dark:text-white bg-tertiary/10 border-x border-tertiary/25"
                      : "text-labelGray dark:text-gray-300"
                  }`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200/80 dark:divide-white/10">
            {rows.map((row) => (
              <tr
                key={row.capability}
                className="transition-colors hover:bg-gray-50/60 dark:hover:bg-white/[0.03]"
              >
                <td className="py-4 px-6 font-outfit font-medium text-sm sm:text-base text-secondary dark:text-white">
                  {row.capability}
                </td>
                {row.values.map((val, idx) => (
                  <td
                    key={`${row.capability}-${idx}`}
                    className={`py-4 px-6 text-center ${
                      idx === 0 ? "bg-tertiary/5 border-x border-tertiary/20" : ""
                    }`}
                  >
                    <CellValue value={val} highlight={idx === 0} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
