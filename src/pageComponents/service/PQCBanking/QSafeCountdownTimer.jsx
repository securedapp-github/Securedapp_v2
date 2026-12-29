"use client";

import React, { useEffect, useState } from "react";
import { CalendarClock } from "lucide-react";

const QSAFE_PHASE_1_MS = new Date("2027-12-31T00:00:00+05:30").getTime();

function computeTimeLeft(nowMs) {
  const diff = Math.max(0, QSAFE_PHASE_1_MS - nowMs);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  return {
    days: String(days),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}

// Deterministic SSR snapshot (Dec 26, 2026 -> Dec 31, 2027 = 370 days) to prevent hydration mismatches.
const INITIAL_TIME = { days: "369", hours: "00", minutes: "00", seconds: "00" };

export default function QSafeCountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);

  useEffect(() => {
    const update = () => setTimeLeft(computeTimeLeft(Date.now()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hrs" },
    { value: timeLeft.minutes, label: "Min" },
    { value: timeLeft.seconds, label: "Sec" },
  ];

  return (
    <div
      className="inline-flex w-full sm:w-auto flex-wrap items-center gap-2.5 sm:gap-4 rounded-xl bg-secondary text-white border border-white/15 px-3.5 sm:px-4 py-2.5 sm:py-3 shadow-md shadow-secondary/10 max-w-full"
      aria-label="Countdown to RBI Q-SAFE Phase 1 on 31 December 2027"
    >
      <div className="flex items-center gap-2 text-xs sm:text-sm font-outfit font-medium text-gray-200">
        <CalendarClock className="w-4 h-4 text-tertiary shrink-0" aria-hidden="true" />
        <span>
          RBI Q-SAFE Phase 1 <span className="text-gray-400 font-mono">(31 Dec 2027)</span>
        </span>
      </div>

      <div className="h-5 w-px bg-white/15 hidden sm:block" aria-hidden="true" />

      <div
        suppressHydrationWarning
        className="flex items-center gap-1.5 sm:gap-2 font-mono tabular-nums"
      >
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex items-baseline gap-1 px-2 py-1 rounded-md bg-white/[0.06] border border-white/10"
          >
            <span
              suppressHydrationWarning
              className="text-sm sm:text-base font-bold text-white"
            >
              {unit.value}
            </span>
            <span className="text-[10px] text-gray-300 font-nunitoSans">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
